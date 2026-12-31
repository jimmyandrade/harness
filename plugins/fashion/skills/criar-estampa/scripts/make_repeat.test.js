// @ts-check
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import assert from "node:assert/strict";
import { planPlacements, wrapCopies, assertFits, measureSpread, chooseSeed, tileCorners, mergeLayers, assignMotifs, readPlacements } from "./make_repeat.js";

const options = { width: 600, height: 400, count: 12, motifs: 2, seed: 7 };
const hasMagick = spawnSync("magick", ["-version"]).status === 0;

test("the same seed gives the same placements", () => {
  assert.deepEqual(planPlacements(options), planPlacements(options));
  assert.notDeepEqual(planPlacements(options), planPlacements({ ...options, seed: 8 }));
});

test("every placement stays in the tile and varies scale and angle", () => {
  const placements = planPlacements(options);
  assert.equal(placements.length, 12);
  for (const { x, y } of placements) {
    assert.ok(x >= 0 && x < 600 && y >= 0 && y < 400);
  }
  assert.ok(new Set(placements.map((p) => p.scale)).size > 1);
  assert.ok(new Set(placements.map((p) => p.angle)).size > 1);
  assert.deepEqual([...new Set(placements.map((p) => p.motif))].sort(), [0, 1]);
});

test("a repeat copies each placement to the nine neighbor positions", () => {
  const copies = wrapCopies({ x: 10, y: 20 }, 600, 400);
  assert.equal(copies.length, 9);
  assert.ok(copies.some((c) => c.x === -590 && c.y === -380));
  assert.ok(copies.some((c) => c.x === 610 && c.y === 420));
});

test("a motif larger than the tile is refused", () => {
  assert.throws(() => assertFits({ width: 500, height: 100 }, 1, 600, 400), /larger than the tile/);
});

test("what leaves one edge enters on the opposite one", { skip: !hasMagick }, () => {
  const folder = mkdtempSync(join(tmpdir(), "repeat-"));
  const motif = join(folder, "motif.png");
  const tile = join(folder, "tile.png");
  execFileSync("magick", ["-size", "200x200", "xc:red", motif]);
  const script = new URL("./make_repeat.js", import.meta.url).pathname;
  const output = execFileSync("node", [script, "--width", "300", "--height", "300", "--count", "1", "--seed", "3", "--rotation", "0", "--scale", "1,1", "--out", tile, motif]);
  const [{ x, y }] = JSON.parse(String(output)).layers[0].placements;
  const alpha = (/** @type {number} */ px, /** @type {number} */ py) =>
    String(execFileSync("magick", [tile, "-format", `%[fx:p{${(px + 300) % 300},${(py + 300) % 300}}.a]`, "info:"]));
  for (const dx of [-95, 95]) {
    for (const dy of [-95, 95]) assert.equal(alpha(x + dx, y + dy), "1");
  }
});

test("motifs do not line up in one row each", () => {
  const rows = new Map();
  for (const { y, motif } of planPlacements({ width: 600, height: 600, count: 16, motifs: 2, seed: 5 })) {
    const row = Math.floor(y / 150);
    rows.set(row, new Set([...(rows.get(row) ?? []), motif]));
  }
  assert.ok([...rows.values()].filter((found) => found.size > 1).length > 1);
});

for (const { layout, column, row } of [
  { layout: "straight", column: [600, 0], row: [0, 400] },
  { layout: "half-drop", column: [600, 200], row: [0, 400] },
  { layout: "brick", column: [600, 0], row: [300, 400] },
]) {
  test(`a ${layout} layout places its neighbors where the next tile goes`, () => {
    const copies = wrapCopies({ x: 0, y: 0 }, 600, 400, /** @type {any} */ (layout));
    assert.equal(copies.length, 9);
    for (const [x, y] of [column, row]) assert.ok(copies.some((copy) => copy.x === x && copy.y === y));
  });
}

test("the spread counts an overlap across the edge of the tile", () => {
  const placement = { motif: 0, scale: 1, angle: 0, y: 200 };
  const placements = [{ ...placement, x: 10 }, { ...placement, x: 590 }];
  assert.equal(measureSpread(placements, { width: 600, height: 400, radii: [50] }).overlap, 80);
});

test("the spread tells how far apart the closest motifs are", () => {
  const placement = { motif: 0, scale: 1, angle: 0, y: 200 };
  const placements = [{ ...placement, x: 40 }, { ...placement, x: 490 }];
  const { overlap, clearance } = measureSpread(placements, { width: 600, height: 400, radii: [50] });
  assert.deepEqual({ overlap, clearance }, { overlap: 0, clearance: 50 });
});

test("more tries never give a worse spread", () => {
  const search = { radii: [40, 40], tries: 1 };
  const first = chooseSeed(options, search);
  const best = chooseSeed(options, { ...search, tries: 50 });
  assert.equal(first.seed, options.seed);
  assert.ok(best.gap - best.clearance < first.gap - first.clearance);
});

for (const layout of ["straight", "half-drop", "brick"]) {
  test(`a ${layout} preview shows whole motifs across every seam`, { skip: !hasMagick }, () => {
    const folder = mkdtempSync(join(tmpdir(), "repeat-"));
    const [motif, tile, preview] = ["motif.png", "tile.png", "preview.png"].map((name) => join(folder, name));
    execFileSync("magick", ["-size", "80x80", "xc:red", motif]);
    const script = new URL("./make_repeat.js", import.meta.url).pathname;
    execFileSync("node", [script, "--width", "200", "--height", "200", "--count", "1", "--seed", "3", "--rotation", "0", "--scale", "1,1", "--layout", layout, "--out", tile, "--preview", preview, motif]);
    const components = String(execFileSync("magick", [preview, "-alpha", "extract", "-threshold", "50%", "-define", "connected-components:verbose=true", "-connected-components", "4", "null:"]));
    const whole = components.split("\n").filter((line) => / 80x80\+/.test(line) && / 6400 /.test(line));
    assert.ok(whole.length >= 4, components);
  });
}

for (const { layout, whole } of [
  { layout: "straight", whole: { x: 600, y: 400 } },
  { layout: "half-drop", whole: { x: 600, y: 200 } },
  { layout: "brick", whole: { x: 300, y: 400 } },
]) {
  test(`a ${layout} card outlines every tile, with a whole one in the middle`, () => {
    const corners = tileCorners(600, 400, /** @type {any} */ (layout));
    assert.ok(corners.some(({ x, y }) => x === whole.x && y === whole.y));
    const visible = corners.map(({ x, y }) =>
      Math.max(0, Math.min(x + 600, 1800) - Math.max(x, 0)) * Math.max(0, Math.min(y + 400, 1200) - Math.max(y, 0)));
    assert.ok(visible.every((area) => area > 0));
    assert.equal(visible.reduce((sum, area) => sum + area, 0), 1800 * 1200);
  });
}

test("the card shows the repeat and, beside it, the same repeat with the outlines", { skip: !hasMagick }, () => {
  const folder = mkdtempSync(join(tmpdir(), "repeat-"));
  const [motif, tile, card] = ["motif.png", "tile.png", "card.png"].map((name) => join(folder, name));
  execFileSync("magick", ["-size", "80x80", "xc:red", motif]);
  const script = new URL("./make_repeat.js", import.meta.url).pathname;
  execFileSync("node", [script, "--width", "200", "--height", "200", "--count", "1", "--layout", "half-drop", "--out", tile, "--card", card, motif]);
  const [width, height, page] = String(execFileSync("magick", ["identify", "-format", "%w %h %g", card])).split(" ");
  assert.equal(page, `${width}x${height}+0+0`);
  assert.ok(Number(width) > Number(height) * 2);
  const half = (/** @type {string} */ gravity) => ["(", card, "-gravity", gravity, "-crop", `${height}x${height}+0+0`, "+repage", ")"];
  const compared = spawnSync("magick", [...half("west"), ...half("east"), "-metric", "AE", "-compare", "-format", "%[distortion]", "info:"]);
  assert.ok(Number(String(compared.stdout)) > 0, String(compared.stderr));
});

for (const { layouts, tile, modules } of [
  { layouts: ["half-drop"], tile: "half-drop", modules: [[600, 400]] },
  { layouts: ["half-drop", "half-drop"], tile: "half-drop", modules: [[600, 400], [600, 400]] },
  { layouts: ["straight", "half-drop"], tile: "straight", modules: [[600, 400], [300, 400]] },
  { layouts: ["straight", "brick"], tile: "straight", modules: [[600, 400], [600, 200]] },
  { layouts: ["half-drop", "brick"], tile: "straight", modules: [[300, 400], [600, 200]] },
]) {
  test(`${layouts.join(" and ")} layers share one ${tile} tile`, () => {
    const merged = mergeLayers(/** @type {any} */ (layouts), 600, 400);
    assert.equal(merged.layout, tile);
    assert.deepEqual(merged.modules.map(({ width, height }) => [width, height]), modules);
  });
}

/** @param {object[]} layers @param {string[]} [flags] */
function runLayers(layers, flags = []) {
  const folder = mkdtempSync(join(tmpdir(), "repeat-"));
  const [back, front, tile, spec] = ["back.png", "front.png", "tile.png", "layers.json"].map((name) => join(folder, name));
  execFileSync("magick", ["-size", "40x40", "xc:blue", back]);
  execFileSync("magick", ["-size", "80x80", "xc:red", front]);
  writeFileSync(spec, JSON.stringify(layers.map((layer, index) => ({ motifs: [index === 0 ? back : front], ...layer }))));
  const script = new URL("./make_repeat.js", import.meta.url).pathname;
  const run = spawnSync("node", [script, "--width", "400", "--height", "400", "--rotation", "0", "--scale", "1,1", "--layers", spec, "--out", tile, ...flags]);
  const pixel = (/** @type {number} */ x, /** @type {number} */ y) =>
    String(execFileSync("magick", [tile, "-format", `%[fx:p{${x % 400},${y % 400}}.r] %[fx:p{${x % 400},${y % 400}}.b] %[fx:p{${x % 400},${y % 400}}.a]`, "info:"])).split(" ").map(Number);
  return { status: run.status, stderr: String(run.stderr), output: run.status === 0 ? JSON.parse(String(run.stdout)) : null, pixel };
}

test("the back layer fades and the front layer covers it", { skip: !hasMagick }, () => {
  const { output, pixel, stderr } = runLayers([
    { layout: "straight", count: 60, opacity: 0.4 },
    { layout: "half-drop", count: 2 },
  ]);
  assert.ok(output, stderr);
  assert.deepEqual(output.layers.map((/** @type {any} */ layer) => layer.opacity), [0.4, 1]);
  for (const { x, y } of output.layers[1].placements) assert.deepEqual(pixel(x, y), [1, 0, 1]);
  const inFront = (/** @type {any} */ point) => output.layers[1].placements.some((/** @type {any} */ other) =>
    [-400, 0, 400].some((dx) => [-400, 0, 400].some((dy) =>
      Math.abs(point.x - other.x - dx) < 45 && Math.abs(point.y - other.y - dy) < 45)));
  const free = output.layers[0].placements.filter((/** @type {any} */ point) => !inFront(point));
  assert.ok(free.length > 0);
  for (const { x, y } of free) {
    const [red, blue, alpha] = pixel(x, y);
    assert.equal(red, 0);
    assert.equal(blue, 1);
    assert.ok(Math.abs(alpha - 0.4) < 0.01, String(alpha));
  }
});

test("a half-drop layer in a merged tile has its twin half a tile away on both sides", { skip: !hasMagick }, () => {
  const { output } = runLayers([{ layout: "straight", count: 4 }, { layout: "half-drop", count: 6 }]);
  const { placements } = output.layers[1];
  assert.equal(placements.length, 6);
  for (const { x, y, angle, scale } of placements) {
    assert.ok(placements.some((/** @type {any} */ twin) =>
      twin.x === (x + 200) % 400 && twin.y === (y + 200) % 400 && twin.angle === angle && twin.scale === scale));
  }
});

for (const { problem, layer, message } of [
  { problem: "an opacity above 1", layer: { count: 2, opacity: 60 }, message: /opacity/ },
  { problem: "an invisible layer", layer: { count: 2, opacity: 0 }, message: /opacity/ },
  { problem: "an unknown layout", layer: { count: 2, layout: "mirror" }, message: /layout/ },
  { problem: "a layer without a count", layer: {}, message: /count/ },
  { problem: "an odd count in a layer that is drawn twice", layer: { count: 3, layout: "half-drop" }, message: /even/ },
]) {
  test(`${problem} is refused`, { skip: !hasMagick }, () => {
    const { status, stderr } = runLayers([{ layout: "straight", count: 4 }, layer]);
    assert.notEqual(status, 0);
    assert.match(stderr, message);
  });
}

test("motifs cross the lines of a grid, so that no row shows", () => {
  const nearLine = Array.from({ length: 20 }, (_, seed) => planPlacements({ width: 800, height: 800, count: 16, motifs: 1, seed }))
    .flat()
    .filter(({ y }) => y % 200 < 20 || y % 200 > 180);
  // One fifth of 320 motifs falls there when no row exists.
  assert.ok(nearLine.length > 32, String(nearLine.length));
});

for (const layout of ["straight", "half-drop", "brick"]) {
  test(`motifs of a ${layout} layout keep apart, also across the edges`, () => {
    for (let seed = 0; seed < 10; seed += 1) {
      const tile = { width: 800, height: 800, radii: [50], layout: /** @type {any} */ (layout) };
      const placements = planPlacements({ ...tile, count: 16, motifs: 1, seed, scale: [1, 1] });
      assert.equal(measureSpread(placements, tile).overlap, 0);
    }
  });
}

test("a motif stays in its layer, and one without a layer goes to all of them", () => {
  const layers = assignMotifs({
    motifs: [{ file: "a.png" }, { file: "b.png", layer: "front" }, { file: "c.png", layer: "back" }],
    layers: [{ name: "back", count: 4 }, { name: "front", count: 2 }],
  });
  assert.deepEqual(layers.map((layer) => layer.motifs), [["a.png", "c.png"], ["a.png", "b.png"]]);
});

test("a list of layers keeps its own motifs", () => {
  const layers = [{ count: 4, motifs: ["a.png"] }, { count: 2 }];
  assert.deepEqual(assignMotifs(layers), layers);
});

test("a motif in an unknown layer is refused", () => {
  assert.throws(() => assignMotifs({ motifs: [{ file: "a.png", layer: "middle" }], layers: [{ name: "back" }] }), /middle/);
});

test("two layers with the same name are refused", () => {
  assert.throws(() => assignMotifs({ motifs: [{ file: "a.png" }], layers: [{ name: "back" }, { name: "back" }] }), /back/);
});

test("a layer that no motif reaches is refused", () => {
  assert.throws(
    () => assignMotifs({ motifs: [{ file: "a.png", layer: "back" }], layers: [{ name: "back" }, { name: "front" }] }),
    /front/,
  );
});

test("motifs share a layer in equal parts", () => {
  const placements = planPlacements({ width: 800, height: 800, count: 15, motifs: 5, seed: 3, radii: [40, 50, 60, 50, 40] });
  for (let motif = 0; motif < 5; motif += 1) assert.equal(placements.filter((placement) => placement.motif === motif).length, 3);
});

test("the report says which file each placement uses", { skip: !hasMagick }, () => {
  const folder = mkdtempSync(join(tmpdir(), "repeat-"));
  const [red, blue, tile, spec] = ["red.png", "blue.png", "tile.png", "layers.json"].map((name) => join(folder, name));
  execFileSync("magick", ["-size", "40x40", "xc:red", red]);
  execFileSync("magick", ["-size", "40x40", "xc:blue", blue]);
  writeFileSync(spec, JSON.stringify({
    motifs: [{ file: red }, { file: blue, layer: "front" }],
    layers: [{ name: "back", count: 4 }, { name: "front", count: 4 }],
  }));
  const script = new URL("./make_repeat.js", import.meta.url).pathname;
  const { layers } = JSON.parse(String(execFileSync("node", [script, "--width", "400", "--height", "400", "--layers", spec, "--out", tile])));
  assert.deepEqual(layers.map((/** @type {any} */ layer) => [layer.name, layer.motifs]), [["back", [red]], ["front", [red, blue]]]);
});

for (const { motifs, least } of [{ motifs: 2, least: 0.65 }, { motifs: 5, least: 0.92 }]) {
  test(`the closest neighbor among ${motifs} motifs is seldom the same one`, () => {
    const mixed = Array.from({ length: 20 }, (_, seed) => {
      const placements = planPlacements({ width: 800, height: 800, count: 20, motifs, seed, radii: Array(motifs).fill(50) });
      return placements.map((placement) => {
        const others = placements.filter((other) => other !== placement).map((other) => ({
          motif: other.motif,
          distance: Math.min(...wrapCopies(other, 800, 800).map((copy) => Math.hypot(copy.x - placement.x, copy.y - placement.y))),
        }));
        return others.reduce((closest, other) => (other.distance < closest.distance ? other : closest)).motif !== placement.motif;
      });
    }).flat();
    const share = mixed.filter(Boolean).length / mixed.length;
    assert.ok(share > least, String(share));
  });
}

const edited = {
  width: 400,
  height: 300,
  layout: "straight",
  layers: [{ name: "front", layout: "straight", opacity: 0.6, seed: 7, motifs: ["a.png"], placements: [{ motif: 0, x: 10, y: 20, scale: 0.5, angle: 30 }] }],
};

/** @param {object} change */
const withPlacement = (change) => ({
  ...edited,
  layers: [{ ...edited.layers[0], placements: [{ ...edited.layers[0].placements[0], ...change }] }],
});

test("edited placements bring their own tile", () => {
  const { width, height, layout, layers } = readPlacements(edited, {});
  assert.deepEqual({ width, height, layout }, { width: 400, height: 300, layout: "straight" });
  assert.deepEqual(layers[0].placements, edited.layers[0].placements);
});

test("a file without the tile size takes it from the command", () => {
  const { width, height, ...old } = edited;
  assert.equal(readPlacements(old, { width, height }).width, 400);
  assert.throws(() => readPlacements(old, {}), /--width/);
});

for (const { problem, report, message } of [
  { problem: "a motif that the layer does not have", report: withPlacement({ motif: 1 }), message: /motif 1/ },
  { problem: "a placement outside the tile", report: withPlacement({ x: 400 }), message: /outside the tile/ },
  { problem: "a placement without a number", report: withPlacement({ angle: "30" }), message: /angle/ },
  { problem: "a scale of zero", report: withPlacement({ scale: 0 }), message: /scale/ },
  { problem: "a layer without placements", report: { ...edited, layers: [{ ...edited.layers[0], placements: undefined }] }, message: /placements/ },
  { problem: "an unknown layout of the tile", report: { ...edited, layout: "mirror" }, message: /layout/ },
]) {
  test(`${problem} is refused in an edited file`, () => {
    assert.throws(() => readPlacements(/** @type {any} */ (report), {}), message);
  });
}

test("a size in the command that contradicts the edited file is refused", () => {
  assert.throws(() => readPlacements(edited, { width: 800 }), /400x300/);
});

/** @param {{ layout: string }[]} layers */
function drawPrint(layers) {
  const folder = mkdtempSync(join(tmpdir(), "repeat-"));
  const [red, blue, tile, spec, report] = ["red.png", "blue.png", "tile.png", "layers.json", "report.json"].map((name) => join(folder, name));
  execFileSync("magick", ["-size", "60x40", "xc:red", red]);
  execFileSync("magick", ["-size", "60x60", "xc:blue", blue]);
  const motifs = [{ file: red }, { file: blue, layer: "layer-1" }];
  writeFileSync(spec, JSON.stringify({ motifs, layers: layers.map((layer, index) => ({ name: `layer-${index + 1}`, count: 4, opacity: 0.6, ...layer })) }));
  const script = new URL("./make_repeat.js", import.meta.url).pathname;
  const run = (/** @type {string[]} */ ...args) => JSON.parse(String(execFileSync("node", [script, ...args])));
  const redraw = (/** @type {object} */ content) => {
    const out = join(folder, "redrawn.png");
    writeFileSync(report, JSON.stringify(content));
    return { out, output: run("--placements", report, "--out", out) };
  };
  return { motifs, tile, redraw, output: run("--width", "400", "--height", "300", "--layers", spec, "--out", tile) };
}

for (const layouts of [["straight"], ["half-drop"], ["brick"], ["straight", "half-drop"]]) {
  test(`the output of a ${layouts.join(" and ")} print draws the same print again`, { skip: !hasMagick }, () => {
    const { motifs, tile, redraw, output } = drawPrint(layouts.map((layout) => ({ layout })));
    assert.deepEqual([output.width, output.height, output.motifs], [400, 300, motifs]);
    const again = redraw(output);
    const compared = spawnSync("magick", ["compare", "-metric", "AE", tile, again.out, "null:"]);
    assert.equal(compared.status, 0, String(compared.stderr));
    const kept = ({ name, layout, opacity, seed, motifs: files, placements }) => ({ name, layout, opacity, seed, files, placements });
    assert.deepEqual(again.output.layers.map(kept), output.layers.map(kept));
    assert.deepEqual([again.output.layout, again.output.width, again.output.motifs], [output.layout, 400, motifs]);
  });
}

test("a motif moved to the edge is drawn there and on the opposite edge", { skip: !hasMagick }, () => {
  const { redraw, output } = drawPrint([{ layout: "straight" }]);
  const [layer] = output.layers;
  const { out, output: moved } = redraw({ ...output, layers: [{ ...layer, placements: [{ motif: 0, x: 0, y: 150, scale: 1, angle: 0 }] }] });
  const alpha = (/** @type {number} */ x) => Number(execFileSync("magick", [out, "-format", `%[fx:p{${x},150}.a]`, "info:"]));
  for (const [x, expected] of [[5, 0.6], [395, 0.6], [200, 0]]) assert.ok(Math.abs(alpha(x) - expected) < 0.01, `${x}: ${alpha(x)}`);
  assert.equal(moved.layers[0].overlap, 0);
});

test("one motif file serves layers that need it in another size", { skip: !hasMagick }, () => {
  const folder = mkdtempSync(join(tmpdir(), "repeat-"));
  const [canonical, small, layers, tile, expected] = ["canonical.png", "small.png", "layers.json", "tile.png", "expected.png"].map((name) => join(folder, name));
  execFileSync("magick", ["-size", "120x200", "xc:red", canonical]);
  execFileSync("magick", ["-size", "60x100", "xc:red", small]);
  const script = new URL("./make_repeat.js", import.meta.url).pathname;
  const base = { layout: "straight", count: 3, scale: [1, 1], rotation: 0, seed: 4 };
  const draw = (/** @type {object} */ layer, /** @type {string} */ out) => {
    writeFileSync(layers, JSON.stringify([{ ...base, ...layer }]));
    return JSON.parse(String(execFileSync("node", [script, "--width", "500", "--height", "500", "--layers", layers, "--out", out])));
  };
  const report = draw({ motifs: [canonical], motifHeight: 100 }, tile);
  const separate = draw({ motifs: [small] }, expected);
  assert.equal(report.layers[0].motifHeight, 100);
  assert.deepEqual(report.layers[0].placements, separate.layers[0].placements);
  const distortion = (/** @type {string} */ other) => String(spawnSync("magick", [other, expected, "-metric", "AE", "-compare", "-format", "%[distortion]", "info:"]).stdout);
  assert.equal(distortion(tile), "0");

  const [placements, again] = [join(folder, "placements.json"), join(folder, "again.png")];
  writeFileSync(placements, JSON.stringify(report));
  execFileSync("node", [script, "--placements", placements, "--out", again]);
  assert.equal(distortion(again), "0");
});

test("the command takes one height for motif files of different sizes", { skip: !hasMagick }, () => {
  const folder = mkdtempSync(join(tmpdir(), "repeat-"));
  const [large, small, tile] = ["large.png", "small.png", "tile.png"].map((name) => join(folder, name));
  execFileSync("magick", ["-size", "80x160", "xc:red", large]);
  execFileSync("magick", ["-size", "40x80", "xc:red", small]);
  const script = new URL("./make_repeat.js", import.meta.url).pathname;
  execFileSync("node", [script, "--width", "600", "--height", "600", "--count", "2", "--seed", "2", "--tries", "20", "--rotation", "0", "--scale", "1,1", "--motif-height", "80", "--out", tile, large, small]);
  const components = String(execFileSync("magick", [tile, "-alpha", "extract", "-threshold", "50%", "-define", "connected-components:verbose=true", "-connected-components", "4", "null:"]));
  const area = components.split("\n").filter((line) => /gray\(255\)|white|srgb\(255/.test(line)).reduce((sum, line) => sum + Number(line.trim().split(/\s+/)[3]), 0);
  assert.equal(area, 2 * 40 * 80);
});

test("a motif height of zero is refused", () => {
  const layer = { layout: "straight", opacity: 1, motifs: ["a.png"], motifHeight: 0, placements: [{ motif: 0, x: 1, y: 1, scale: 1, angle: 0 }] };
  assert.throws(() => readPlacements(/** @type {any} */ ({ width: 10, height: 10, layers: [layer] }), {}), /motifHeight/);
});
