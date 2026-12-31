#!/usr/bin/env node
// @ts-check
// Spreads cut-out motifs on a tile and draws each one in the nine neighbor positions
// of the layout, so that the tile always repeats without a seam. Layers, from the back
// to the front, can mix layouts in one tile. Needs ImageMagick 7.
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

/**
 * @typedef {{ width: number, height: number, count: number, motifs: number, seed: number,
 *   scale?: [number, number], rotation?: number, radii?: number[], layout?: Layout }} Options
 * @typedef {{ motif: number, x: number, y: number, scale: number, angle: number }} Placement
 * @typedef {"straight" | "half-drop" | "brick"} Layout
 * @typedef {{ layout: Layout, count: number, scale: [number, number], rotation: number,
 *   opacity: number, motifs: string[], motifHeight?: number, seed?: number, name?: string }} Layer
 * @typedef {{ width: number, height: number, ratio: number }} MotifSize
 * @typedef {{ motifs: { file: string, layer?: string }[], layers: Partial<Layer>[] }} Composition
 * @typedef {Layer & { placements: Placement[] }} DrawnLayer
 * @typedef {{ width?: number, height?: number, layout?: Layout, motifs?: Composition["motifs"],
 *   layers: Partial<DrawnLayer>[] }} Report
 */

const LAYOUTS = ["straight", "half-drop", "brick"];
const CANDIDATE_POINTS = 60;
// The room next to an equal motif counts as half, so that equal motifs keep farther apart.
const EQUAL_MOTIF_ROOM = 0.5;
const GAP_SAMPLES_PER_SIDE = 25;
const TILES_PER_SIDE = 3;
const CARD_SIDE_PX = 1500;
const CARD_GUTTER_PX = 60;

/** @param {number} seed */
function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Places the largest motifs first, each one at the emptiest of a few random points,
 * measured across the edges, and equal motifs keep farther apart. A grid would show as rows when the tile repeats. The same
 * seed gives the same result.
 * @param {Options} options
 * @returns {Placement[]}
 */
export function planPlacements({
  width, height, count, motifs, seed, scale = [0.8, 1.2], rotation = 180, radii = [], layout = "straight",
}) {
  const next = random(seed);
  const elements = Array.from({ length: count }, (_, index) => {
    const motif = index % motifs;
    const size = Number((scale[0] + next() * (scale[1] - scale[0])).toFixed(3));
    return { motif, scale: size, angle: Math.round((next() * 2 - 1) * rotation), radius: (radii[motif] ?? 0) * size };
  }).sort((one, other) => other.radius - one.radius);
  /** @type {{ x: number, y: number, radius: number, motif: number }[]} */
  const taken = [];
  return elements.map(({ radius, ...element }) => {
    const candidates = Array.from({ length: CANDIDATE_POINTS }, () => {
      const point = { x: Math.floor(next() * width), y: Math.floor(next() * height) };
      const room = Math.min(...taken.map((copy) => {
        const free = Math.hypot(copy.x - point.x, copy.y - point.y) - copy.radius - radius;
        return motifs > 1 && copy.motif === element.motif && free > 0 ? free * EQUAL_MOTIF_ROOM : free;
      }));
      return { ...point, room };
    });
    const { x, y } = candidates.reduce((best, candidate) => (candidate.room > best.room ? candidate : best));
    taken.push(...wrapCopies({ x, y, radius, motif: element.motif }, width, height, layout));
    return { ...element, x, y };
  });
}

/**
 * In a half-drop, each column goes down half a tile. In a brick, each row goes
 * half a tile to the side.
 * @template {{ x: number, y: number }} T
 * @param {T} placement
 * @param {number} width
 * @param {number} height
 * @param {Layout} [layout]
 * @returns {T[]}
 */
export function wrapCopies(placement, width, height, layout = "straight") {
  return [-1, 0, 1].flatMap((column) =>
    [-1, 0, 1].map((row) => ({
      ...placement,
      x: placement.x + column * width + (layout === "brick" ? (row * width) / 2 : 0),
      y: placement.y + row * height + (layout === "half-drop" ? (column * height) / 2 : 0),
    })),
  );
}

/**
 * How far apart the two closest motifs are, how much they overlap, and how wide the
 * largest empty area is, in pixels and across the edges of the tile. Each motif counts as a circle.
 * @param {Placement[]} placements
 * @param {{ width: number, height: number, radii: number[], layout?: Layout }} tile
 */
export function measureSpread(placements, { width, height, radii, layout }) {
  const circles = placements.map((placement) => ({
    x: placement.x,
    y: placement.y,
    radius: radii[placement.motif] * placement.scale,
    copies: wrapCopies(placement, width, height, layout),
  }));
  /** @param {{ x: number, y: number }} point @param {{ x: number, y: number }[]} copies */
  const nearest = (point, copies) => Math.min(...copies.map((copy) => Math.hypot(copy.x - point.x, copy.y - point.y)));
  let clearance = Math.min(width, height);
  circles.forEach((circle, index) => {
    for (const other of circles.slice(0, index)) {
      clearance = Math.min(clearance, nearest(circle, other.copies) - circle.radius - other.radius);
    }
  });
  let gap = 0;
  for (let column = 0; column < GAP_SAMPLES_PER_SIDE; column += 1) {
    for (let row = 0; row < GAP_SAMPLES_PER_SIDE; row += 1) {
      const point = { x: (column * width) / GAP_SAMPLES_PER_SIDE, y: (row * height) / GAP_SAMPLES_PER_SIDE };
      gap = Math.max(gap, Math.min(...circles.map(({ copies, radius }) => nearest(point, copies) - radius)));
    }
  }
  return { overlap: Math.round(Math.max(0, -clearance)), clearance: Math.round(clearance), gap: Math.round(gap) };
}

/**
 * Tries consecutive seeds and keeps the one with the most even space: the closest motifs
 * far apart, and the largest empty area small. Motifs that almost touch show as a chain.
 * @param {Options} options
 * @param {{ radii: number[], layout?: Layout, tries: number }} search
 */
export function chooseSeed(options, { radii, layout, tries }) {
  const { width, height } = options;
  const candidates = Array.from({ length: tries }, (_, index) => {
    const seed = options.seed + index;
    const spread = measureSpread(planPlacements({ ...options, seed, radii, layout }), { width, height, radii, layout });
    return { seed, ...spread };
  });
  return candidates.reduce((best, next) => (next.gap - next.clearance < best.gap - best.clearance ? next : best));
}

/**
 * Nine copies only cover the tile when a rotated motif is no larger than it.
 * @param {{ width: number, height: number }} motif
 * @param {number} scale
 * @param {number} width
 * @param {number} height
 */
export function assertFits(motif, scale, width, height) {
  const diagonal = Math.hypot(motif.width, motif.height) * scale;
  if (diagonal > Math.min(width, height)) {
    throw new Error(`A motif of ${motif.width}x${motif.height} at scale ${scale} is larger than the tile.`);
  }
}

/**
 * One tile only repeats in one layout. Layers with the same layout keep it. Mixed ones
 * share a straight tile, where a half-drop or a brick repeats on half of the tile.
 * @param {Layout[]} layouts @param {number} width @param {number} height
 */
export function mergeLayers(layouts, width, height) {
  const mixed = new Set(layouts).size > 1;
  return {
    layout: mixed ? /** @type {Layout} */ ("straight") : layouts[0],
    modules: layouts.map((layout) => ({
      width: mixed && layout === "half-drop" ? width / 2 : width,
      height: mixed && layout === "brick" ? height / 2 : height,
    })),
  };
}

/**
 * Gives each layer its motifs. A motif with a layer stays only there, and one without
 * a layer goes to all of them. A plain list of layers already has its own motifs.
 * @param {Partial<Layer>[] | Composition} composition
 * @returns {Partial<Layer>[]}
 */
export function assignMotifs(composition) {
  if (Array.isArray(composition)) return composition;
  const { motifs, layers } = composition;
  const names = layers.map(({ name }) => name);
  const repeated = names.find((name, index) => name !== undefined && names.indexOf(name) !== index);
  if (repeated !== undefined) throw new Error(`Two layers are named "${repeated}".`);
  const lost = motifs.find(({ layer }) => layer !== undefined && !names.includes(layer));
  if (lost) throw new Error(`${lost.file} is in the layer "${lost.layer}", which does not exist.`);
  return layers.map((layer, index) => {
    const files = motifs.filter((motif) => motif.layer === undefined || motif.layer === layer.name).map(({ file }) => file);
    if (files.length === 0) throw new Error(`No motif reaches the layer "${layer.name ?? index + 1}".`);
    return { ...layer, motifs: files };
  });
}

/** @param {Layer} layer @param {number} position */
function assertLayer({ layout, count, scale, opacity, motifs, motifHeight }, position) {
  const where = `Layer ${position + 1}`;
  if (!LAYOUTS.includes(layout)) throw new Error(`${where}: use a layout of ${LAYOUTS.join(", ")}.`);
  if (!(count > 0)) throw new Error(`${where}: use a count of 1 or more.`);
  if (!(opacity > 0 && opacity <= 1)) throw new Error(`${where}: use an opacity above 0 and up to 1, such as 0.6.`);
  if (!(scale.length === 2 && scale[0] > 0 && scale[1] >= scale[0])) throw new Error(`${where}: use a scale of minimum,maximum.`);
  if (motifs.length === 0) throw new Error(`${where}: use at least one motif file.`);
  if (motifHeight !== undefined && !(motifHeight > 0)) throw new Error(`${where}: use a motifHeight above 0, in pixels.`);
}

/** @param {Partial<DrawnLayer>} layer @param {number} position @param {{ width: number, height: number }} tile */
function assertPlacements({ motifs = [], placements }, position, { width, height }) {
  const where = `Layer ${position + 1}`;
  if (!Array.isArray(placements) || placements.length === 0) throw new Error(`${where}: use a list of placements, with one or more.`);
  placements.forEach((placement, index) => {
    const which = `${where}, placement ${index + 1}`;
    for (const field of /** @type {const} */ (["motif", "x", "y", "scale", "angle"])) {
      if (!Number.isFinite(placement[field])) throw new Error(`${which}: use a number in ${field}.`);
    }
    const { motif, x, y, scale } = placement;
    if (motifs[motif] === undefined) throw new Error(`${which}: the layer has no motif ${motif}.`);
    if (!(scale > 0)) throw new Error(`${which}: use a scale above 0.`);
    if (!(x >= 0 && x < width && y >= 0 && y < height)) throw new Error(`${which}: ${x},${y} is outside the tile of ${width}x${height}.`);
  });
}

/**
 * Reads the output of an earlier run, which a person or another tool may have edited, so that
 * it is drawn as it is. A file without the size of the tile takes it from the command.
 * @param {Report} report
 * @param {{ width?: number, height?: number }} size
 */
export function readPlacements(report, size) {
  const width = report.width ?? size.width;
  const height = report.height ?? size.height;
  if (!(width !== undefined && height !== undefined && width > 0 && height > 0)) {
    throw new Error("The file has no tile size. Use --width and --height.");
  }
  if ((size.width ?? width) !== width || (size.height ?? height) !== height) {
    throw new Error(`The placements are for a tile of ${width}x${height}. Leave out --width and --height.`);
  }
  const layers = report.layers.map((layer, index) => {
    assertPlacements(layer, index, { width, height });
    const drawn = /** @type {DrawnLayer} */ ({ layout: "straight", opacity: 1, ...layer });
    const scales = drawn.placements.map(({ scale }) => scale);
    const planned = { ...drawn, count: scales.length, scale: /** @type {[number, number]} */ ([Math.min(...scales), Math.max(...scales)]) };
    assertLayer(planned, index);
    return planned;
  });
  if (layers.length === 0) throw new Error("Use at least one layer.");
  const layout = report.layout ?? mergeLayers(layers.map((layer) => layer.layout), width, height).layout;
  if (!LAYOUTS.includes(layout)) throw new Error(`Use a layout of ${LAYOUTS.join(", ")} for the tile.`);
  return { width, height, layout, layers };
}

/** @param {string[]} args */
function magick(args) {
  return String(execFileSync("magick", args));
}

/**
 * Three by three tiles. The middle column of a half-drop, and the middle row of a
 * brick, starts half a tile later.
 * @param {string} tile @param {number} width @param {number} height
 * @param {Layout} layout @param {string} out
 */
function preview(tile, width, height, layout, out) {
  const brick = layout === "brick";
  const shift = { straight: "+0+0", "half-drop": `+0+${Math.round(height / 2)}`, brick: `+${Math.round(width / 2)}+0` }[layout];
  const strip = brick ? "+append" : "-append";
  const join = brick ? "-append" : "+append";
  const straight = ["(", tile, tile, tile, strip, ")"];
  const shifted = ["(", "(", tile, "-roll", shift, ")", "-duplicate", "2", strip, ")"];
  magick([...straight, ...shifted, ...straight, join, "+repage", out]);
}

/**
 * The top left corner of every tile that appears in a three by three preview.
 * @param {number} width @param {number} height @param {Layout} layout
 */
export function tileCorners(width, height, layout) {
  const sides = [-1, ...Array.from({ length: TILES_PER_SIDE }, (_, index) => index)];
  return sides
    .flatMap((column) => sides.map((row) => ({
      x: column * width + (layout === "brick" && row === 1 ? width / 2 : 0),
      y: row * height + (layout === "half-drop" && column === 1 ? height / 2 : 0),
    })))
    .filter(({ x, y }) => x + width > 0 && y + height > 0 && x < width * TILES_PER_SIDE && y < height * TILES_PER_SIDE);
}

/**
 * The repeat and, beside it, the same repeat with each tile outlined and the whole
 * tile in the middle tinted. A transparent tile goes on white, to be readable.
 * @param {string} tile @param {number} width @param {number} height
 * @param {Layout} layout @param {string} out
 */
function card(tile, width, height, layout, out) {
  const ratio = CARD_SIDE_PX / (Math.max(width, height) * TILES_PER_SIDE);
  const [w, h] = [Math.round((width * ratio) / 2) * 2, Math.round((height * ratio) / 2) * 2];
  const folder = mkdtempSync(join(tmpdir(), "print-card-"));
  const [small, repeated] = [join(folder, "tile.png"), join(folder, "repeated.png")];
  magick([tile, "-resize", `${w}x${h}!`, "-background", "white", "-flatten", small]);
  preview(small, w, h, layout, repeated);
  const rectangle = (/** @type {{ x: number, y: number }} */ { x, y }) => `rectangle ${x},${y} ${x + w},${y + h}`;
  const outlines = tileCorners(w, h, layout).map(rectangle).join(" ");
  const middle = rectangle({ x: layout === "brick" ? w / 2 : w, y: layout === "half-drop" ? h / 2 : h });
  magick([
    repeated,
    "(", repeated,
    "-fill", "rgba(255,210,0,0.25)", "-stroke", "none", "-draw", middle,
    "-fill", "none", "-stroke", "white", "-strokewidth", "9", "-draw", outlines,
    "-stroke", "black", "-strokewidth", "4", "-draw", outlines,
    "-background", "white", "-gravity", "west", "-splice", `${CARD_GUTTER_PX}x0`, ")",
    "+append", "+repage", "-depth", "8", out,
  ]);
  rmSync(folder, { recursive: true });
}

/** @param {string} file */
function sizeOf(file) {
  const [width, height] = magick(["identify", "-format", "%w %h\n", file]).split(/\s+/).map(Number);
  return { width, height };
}

/**
 * The size each motif has at scale 1. With a motif height, a single file serves layers and
 * motifs that need another size, with no smaller copy of it to keep.
 * @param {Pick<Layer, "motifs" | "motifHeight">} layer
 * @returns {MotifSize[]}
 */
function sizesOf({ motifs, motifHeight }) {
  return motifs.map(sizeOf).map(({ width, height }) => {
    const ratio = motifHeight === undefined ? 1 : motifHeight / height;
    return { width: width * ratio, height: height * ratio, ratio };
  });
}

/** @param {{ width: number, height: number }[]} sizes */
function radiiOf(sizes) {
  return sizes.map((size) => (size.width + size.height) / 4);
}

/**
 * Picks the place of every motif of a layer. A half-drop or a brick in a straight tile
 * is planned on half of it, and each motif gets a twin half a tile away on both sides.
 * @param {Layer} layer @param {number} index
 * @param {{ width: number, height: number, module: { width: number, height: number }, seed: number, tries: number }} plan
 */
function planLayer(layer, index, { width, height, module, seed: firstSeed, tries }) {
  const sizes = sizesOf(layer);
  for (const size of sizes) assertFits(size, layer.scale[1], module.width, module.height);
  const halved = module.width * module.height < width * height;
  if (halved && layer.count % 2 !== 0) {
    throw new Error(`Layer ${index + 1}: use an even count, because its half of the tile is drawn twice.`);
  }
  const options = {
    ...module,
    count: halved ? layer.count / 2 : layer.count,
    motifs: layer.motifs.length,
    // Layers start from distant seeds, so that they do not follow each other.
    seed: layer.seed ?? firstSeed + index * tries,
    scale: layer.scale,
    rotation: layer.rotation,
  };
  const radii = radiiOf(sizes);
  const { seed, ...spread } = chooseSeed(options, { radii, layout: layer.layout, tries: layer.seed === undefined ? tries : 1 });
  const half = planPlacements({ ...options, seed, radii, layout: layer.layout });
  const twins = half.map((placement) => ({
    ...placement,
    x: (placement.x + width / 2) % width,
    y: (placement.y + height / 2) % height,
  }));
  return { ...layer, seed, spread, sizes, placements: halved ? [...half, ...twins] : half };
}

/**
 * Keeps the edited placements and measures them again.
 * @param {DrawnLayer} layer @param {{ width: number, height: number, layout: Layout }} tile
 */
function measureLayer(layer, tile) {
  const sizes = sizesOf(layer);
  for (const { motif, scale } of layer.placements) assertFits(sizes[motif], scale, tile.width, tile.height);
  return { ...layer, sizes, spread: measureSpread(layer.placements, { ...tile, radii: radiiOf(sizes) }) };
}

/**
 * @param {Pick<DrawnLayer, "motifs" | "opacity" | "placements"> & { sizes: MotifSize[] }} layer
 * @param {{ width: number, height: number, layout: Layout }} tile
 */
function drawLayer({ motifs, opacity, placements, sizes }, { width, height, layout }) {
  const images = placements
    .flatMap((placement) => wrapCopies(placement, width, height, layout))
    .filter(({ motif, x, y, scale: size }) => {
      const reach = (Math.hypot(sizes[motif].width, sizes[motif].height) * size) / 2 + 1;
      return x > -reach && x < width + reach && y > -reach && y < height + reach;
    })
    .flatMap(({ motif, x, y, scale: size, angle }) => {
      const left = Math.round(x - width / 2);
      const top = Math.round(y - height / 2);
      return [
        "(", motifs[motif], "-resize", `${size * sizes[motif].ratio * 100}%`, "-background", "none", "-rotate", String(angle), "+repage", ")",
        "-gravity", "center", "-geometry", `${left < 0 ? "" : "+"}${left}${top < 0 ? "" : "+"}${top}`, "-composite",
      ];
    });
  // The whole layer fades at once, so that motifs that touch do not add up.
  const fade = opacity < 1 ? ["-channel", "A", "-evaluate", "multiply", String(opacity), "+channel"] : [];
  return ["(", "-size", `${width}x${height}`, "xc:none", ...images, ...fade, ")", "-gravity", "center", "-geometry", "+0+0", "-composite"];
}

/** @param {string[]} argv */
function readCommand(argv) {
  return parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      width: { type: "string" },
      height: { type: "string" },
      count: { type: "string" },
      seed: { type: "string", default: "1" },
      scale: { type: "string", default: "0.8,1.2" },
      rotation: { type: "string", default: "180" },
      "motif-height": { type: "string" },
      background: { type: "string", default: "none" },
      layout: { type: "string", default: "straight" },
      tries: { type: "string", default: "1" },
      preview: { type: "string" },
      card: { type: "string" },
      layers: { type: "string" },
      placements: { type: "string" },
      out: { type: "string" },
    },
  });
}

/** @param {ReturnType<typeof readCommand>} command @param {string} file */
function openPrint({ values, positionals: files }, file) {
  if (values.layers || files.length > 0) throw new Error("--placements already has its layers and motifs. Leave the others out.");
  const report = /** @type {Report} */ (JSON.parse(readFileSync(file, "utf8")));
  const size = { width: values.width ? Number(values.width) : undefined, height: values.height ? Number(values.height) : undefined };
  const { layers: read, ...area } = readPlacements(report, size);
  return { ...area, motifs: report.motifs, layers: read.map((layer) => measureLayer(layer, area)) };
}

/** @param {ReturnType<typeof readCommand>} command */
function planPrint({ values, positionals: files }) {
  const area = { width: Number(values.width), height: Number(values.height) };
  const tries = Number(values.tries);
  if (!(area.width > 0 && area.height > 0 && tries >= 1)) throw new Error("Use --width, --height, and --tries with 1 or more.");
  const composition = values.layers ? JSON.parse(readFileSync(values.layers, "utf8")) : [{}];
  const given = assignMotifs(composition).map((layer) => /** @type {Layer} */ ({
    layout: values.layout,
    count: Number(values.count),
    scale: values.scale.split(",").map(Number),
    rotation: Number(values.rotation),
    opacity: 1,
    motifs: files,
    motifHeight: values["motif-height"] === undefined ? undefined : Number(values["motif-height"]),
    ...layer,
  }));
  if (given.length === 0) throw new Error("Use at least one layer.");
  given.forEach(assertLayer);
  const { layout: shared, modules } = mergeLayers(given.map((layer) => layer.layout), area.width, area.height);
  return {
    ...area,
    layout: shared,
    motifs: /** @type {Composition["motifs"] | undefined} */ (composition.motifs),
    layers: given.map((layer, index) => planLayer(layer, index, { ...area, module: modules[index], seed: Number(values.seed), tries })),
  };
}

/** @param {string[]} argv */
function main(argv) {
  const command = readCommand(argv);
  const { values } = command;
  const { out } = values;
  if (!out) throw new Error("Use --out.");
  const { motifs, layers, ...tile } = values.placements ? openPrint(command, values.placements) : planPrint(command);
  const { width, height, layout } = tile;
  magick(["-size", `${width}x${height}`, `xc:${values.background}`, ...layers.flatMap((layer) => drawLayer(layer, tile)), out]);
  if (values.preview) preview(out, width, height, layout, values.preview);
  if (values.card) card(out, width, height, layout, values.card);
  const reports = layers.map(({ name, layout: own, motifs: used, motifHeight, opacity, seed, spread, placements }) => ({
    name, layout: own, motifs: used, motifHeight, opacity, seed, ...spread, placements,
  }));
  process.stdout.write(`${JSON.stringify({ out, width, height, layout, motifs, layers: reports })}\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
