#!/usr/bin/env node
// @ts-check
// Spreads cut-out motifs on a tile and draws each one in the nine neighbor positions
// of the layout, so that the tile always repeats without a seam. Needs ImageMagick 7.
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

/**
 * @typedef {{ width: number, height: number, count: number, motifs: number, seed: number,
 *   scale?: [number, number], rotation?: number }} Options
 * @typedef {{ motif: number, x: number, y: number, scale: number, angle: number }} Placement
 * @typedef {"straight" | "half-drop" | "brick"} Layout
 */

const LAYOUTS = ["straight", "half-drop", "brick"];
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
 * A jittered grid with shifted rows: random enough to hide the grid, and even
 * enough to leave no hole. The same seed gives the same result.
 * @param {Options} options
 * @returns {Placement[]}
 */
export function planPlacements({ width, height, count, motifs, seed, scale = [0.8, 1.2], rotation = 180 }) {
  const next = random(seed);
  const rows = Math.max(1, Math.round(Math.sqrt((count * height) / width)));
  // Shuffled so that a motif never follows the rows of the grid.
  const order = Array.from({ length: count }, (_, index) => index % motifs);
  for (let last = order.length - 1; last > 0; last -= 1) {
    const other = Math.floor(next() * (last + 1));
    [order[last], order[other]] = [order[other], order[last]];
  }
  return Array.from({ length: count }, (_, index) => {
    const row = index % rows;
    const inRow = Math.ceil((count - row) / rows);
    const column = Math.floor(index / rows);
    const shift = next() * 0.3 + (row % 2) * 0.5;
    const x = ((column + shift + next() * 0.4) * width) / inRow;
    const y = ((row + 0.2 + next() * 0.6) * height) / rows;
    return {
      motif: order[index],
      x: Math.round(x) % width,
      y: Math.round(y) % height,
      scale: Number((scale[0] + next() * (scale[1] - scale[0])).toFixed(3)),
      angle: Math.round((next() * 2 - 1) * rotation),
    };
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
 * How much two motifs overlap and how wide the largest empty area is, both in
 * pixels and across the edges of the tile. Each motif counts as a circle.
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
  let overlap = 0;
  circles.forEach((circle, index) => {
    for (const other of circles.slice(0, index)) {
      overlap = Math.max(overlap, circle.radius + other.radius - nearest(circle, other.copies));
    }
  });
  let gap = 0;
  for (let column = 0; column < GAP_SAMPLES_PER_SIDE; column += 1) {
    for (let row = 0; row < GAP_SAMPLES_PER_SIDE; row += 1) {
      const point = { x: (column * width) / GAP_SAMPLES_PER_SIDE, y: (row * height) / GAP_SAMPLES_PER_SIDE };
      gap = Math.max(gap, Math.min(...circles.map(({ copies, radius }) => nearest(point, copies) - radius)));
    }
  }
  return { overlap: Math.round(overlap), gap: Math.round(gap) };
}

/**
 * Tries consecutive seeds and keeps the one with the least overlap and emptiness.
 * @param {Options} options
 * @param {{ radii: number[], layout?: Layout, tries: number }} search
 */
export function chooseSeed(options, { radii, layout, tries }) {
  const { width, height } = options;
  const candidates = Array.from({ length: tries }, (_, index) => {
    const seed = options.seed + index;
    const spread = measureSpread(planPlacements({ ...options, seed }), { width, height, radii, layout });
    return { seed, ...spread };
  });
  return candidates.reduce((best, next) => (next.overlap + next.gap < best.overlap + best.gap ? next : best));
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

/** @param {string[]} argv */
function main(argv) {
  const { values, positionals: files } = parseArgs({
    args: argv,
    allowPositionals: true,
    options: {
      width: { type: "string" },
      height: { type: "string" },
      count: { type: "string" },
      seed: { type: "string", default: "1" },
      scale: { type: "string", default: "0.8,1.2" },
      rotation: { type: "string", default: "180" },
      background: { type: "string", default: "none" },
      layout: { type: "string", default: "straight" },
      tries: { type: "string", default: "1" },
      preview: { type: "string" },
      card: { type: "string" },
      out: { type: "string" },
    },
  });
  const width = Number(values.width);
  const height = Number(values.height);
  const count = Number(values.count);
  const scale = /** @type {[number, number]} */ (values.scale.split(",").map(Number));
  if (!(width > 0 && height > 0 && count > 0) || !values.out || files.length === 0) {
    throw new Error("Use --width, --height, --count, --out and at least one motif file.");
  }
  const tries = Number(values.tries);
  if (!LAYOUTS.includes(values.layout) || !(tries >= 1)) {
    throw new Error(`Use --layout with ${LAYOUTS.join(", ")}, and --tries with 1 or more.`);
  }
  const layout = /** @type {Layout} */ (values.layout);
  const sizes = files.map((file) => {
    const [w, h] = magick(["identify", "-format", "%w %h\n", file]).split(/\s+/).map(Number);
    assertFits({ width: w, height: h }, scale[1], width, height);
    return { width: w, height: h };
  });

  const options = {
    width, height, count, motifs: files.length, seed: Number(values.seed), scale, rotation: Number(values.rotation),
  };
  const radii = sizes.map((size) => (size.width + size.height) / 4);
  const { seed, overlap, gap } = chooseSeed(options, { radii, layout, tries });
  const placements = planPlacements({ ...options, seed });
  const layers = placements
    .flatMap((placement) => wrapCopies(placement, width, height, layout))
    .filter(({ motif, x, y, scale: size }) => {
      const reach = (Math.hypot(sizes[motif].width, sizes[motif].height) * size) / 2 + 1;
      return x > -reach && x < width + reach && y > -reach && y < height + reach;
    })
    .flatMap(({ motif, x, y, scale: size, angle }) => {
      const left = Math.round(x - width / 2);
      const top = Math.round(y - height / 2);
      return [
        "(", files[motif], "-resize", `${size * 100}%`, "-background", "none", "-rotate", String(angle), "+repage", ")",
        "-gravity", "center", "-geometry", `${left < 0 ? "" : "+"}${left}${top < 0 ? "" : "+"}${top}`, "-composite",
      ];
    });
  magick(["-size", `${width}x${height}`, `xc:${values.background}`, ...layers, values.out]);
  if (values.preview) preview(values.out, width, height, layout, values.preview);
  if (values.card) card(values.out, width, height, layout, values.card);
  process.stdout.write(`${JSON.stringify({ out: values.out, layout, seed, overlap, gap, placements })}\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
