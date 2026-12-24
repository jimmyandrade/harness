#!/usr/bin/env node
// @ts-check
// Spreads cut-out motifs on a tile and, with --repeat, draws each one in the nine
// neighbor positions so that the tile repeats without a seam. Needs ImageMagick 7.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

/**
 * @typedef {{ width: number, height: number, count: number, motifs: number, seed: number,
 *   scale?: [number, number], rotation?: number }} Options
 * @typedef {{ motif: number, x: number, y: number, scale: number, angle: number }} Placement
 */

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
 * @template {{ x: number, y: number }} T
 * @param {T} placement
 * @param {number} width
 * @param {number} height
 * @returns {T[]}
 */
export function wrapCopies(placement, width, height) {
  return [-1, 0, 1].flatMap((column) =>
    [-1, 0, 1].map((row) => ({ ...placement, x: placement.x + column * width, y: placement.y + row * height })),
  );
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
      repeat: { type: "boolean", default: false },
      preview: { type: "string" },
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
  for (const file of files) {
    const [w, h] = magick(["identify", "-format", "%w %h\n", file]).split(/\s+/).map(Number);
    assertFits({ width: w, height: h }, scale[1], width, height);
  }

  const seed = Number(values.seed);
  const placements = planPlacements({
    width, height, count, motifs: files.length, seed, scale, rotation: Number(values.rotation),
  });
  const layers = placements
    .flatMap((placement) => (values.repeat ? wrapCopies(placement, width, height) : [placement]))
    .flatMap(({ motif, x, y, scale: size, angle }) => {
      const left = Math.round(x - width / 2);
      const top = Math.round(y - height / 2);
      return [
        "(", files[motif], "-resize", `${size * 100}%`, "-background", "none", "-rotate", String(angle), "+repage", ")",
        "-gravity", "center", "-geometry", `${left < 0 ? "" : "+"}${left}${top < 0 ? "" : "+"}${top}`, "-composite",
      ];
    });
  magick(["-size", `${width}x${height}`, `xc:${values.background}`, ...layers, values.out]);
  if (values.preview) magick(["-size", `${width * 3}x${height * 3}`, `tile:${values.out}`, values.preview]);
  process.stdout.write(`${JSON.stringify({ out: values.out, repeat: values.repeat, seed, placements })}\n`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
