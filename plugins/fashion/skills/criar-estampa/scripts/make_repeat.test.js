// @ts-check
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import assert from "node:assert/strict";
import { planPlacements, wrapCopies, assertFits, measureSpread, chooseSeed } from "./make_repeat.js";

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
  const [{ x, y }] = JSON.parse(String(output)).placements;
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

test("more tries never give a worse spread", () => {
  const search = { radii: [40, 40], tries: 1 };
  const first = chooseSeed(options, search);
  const best = chooseSeed(options, { ...search, tries: 50 });
  assert.equal(first.seed, options.seed);
  assert.ok(best.overlap + best.gap < first.overlap + first.gap);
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
