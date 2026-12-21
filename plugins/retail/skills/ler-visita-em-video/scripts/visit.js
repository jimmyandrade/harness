// @ts-check
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** Below this share of the frame height, the person is in the back of the stand, as at the mirror. */
const FAR_HEIGHT = 0.8;

/** Most frames shown in the contact sheet, the only image the agent looks at. */
const DEFAULT_MAX_KEY_FRAMES = 12;

/**
 * @typedef {{ second: number, people: { x: number, height: number }[], hands: string | null, scene: string[] }} Frame
 * @typedef {{ label: string, start: number, end: number }} Phase
 */

/**
 * Labels one frame from what the reader saw: nobody, hands raised to a rack, the person in the
 * back, or the person close to the camera.
 * @param {Frame} frame
 */
export function labelFrame(frame) {
  if (frame.hands === "above_shoulder") return "reaching";
  // A pose with the hands low and no person box is often the mannequin.
  if (!frame.people.length) return "empty";
  const tallest = Math.max(...frame.people.map((p) => p.height));
  return tallest < FAR_HEIGHT ? "far" : "present";
}

/** @param {Phase[]} runs */
function merge(runs) {
  /** @type {Phase[]} */
  const out = [];
  for (const run of runs) {
    const last = out[out.length - 1];
    if (last && last.label === run.label) last.end = run.end;
    else out.push({ ...run });
  }
  return out;
}

/**
 * Groups the frames into phases of the same label. A one-second run between two runs of the same
 * label is a detector miss and joins them.
 * @param {Frame[]} frames
 * @returns {Phase[]}
 */
export function findPhases(frames) {
  const runs = merge(frames.map((f) => ({ label: labelFrame(f), start: f.second, end: f.second })));
  const smoothed = runs.map((run, i) => {
    const before = runs[i - 1];
    const after = runs[i + 1];
    const short = run.end === run.start;
    return short && before && after && before.label === after.label ? { ...run, label: before.label } : run;
  });
  return merge(smoothed);
}

/**
 * One line per phase, as `8-13s reaching`, the compact form the agent reads.
 * @param {Phase[]} phases
 */
export function formatPhases(phases) {
  return phases.map((p) => `${p.start}-${p.end}s ${p.label}`).join("\n");
}

/**
 * The middle second of each phase, at most `max`, spread over the video.
 * @param {Phase[]} phases
 * @param {number} [max]
 */
export function keyFrames(phases, max = DEFAULT_MAX_KEY_FRAMES) {
  const middles = phases.map((p) => Math.floor((p.start + p.end) / 2));
  if (middles.length <= max) return middles;
  return Array.from({ length: max }, (_, i) => middles[Math.round((i * (middles.length - 1)) / (max - 1))]);
}

/** Extracts one frame per second, reads them with Vision, and writes the phases and the sheet. */
function main() {
  const [video, ...rest] = process.argv.slice(2);
  const outIndex = rest.indexOf("--out");
  if (!video || outIndex < 0 || !rest[outIndex + 1]) {
    console.error("usage: node visit.js <video> --out <folder>");
    process.exit(2);
  }
  const out = rest[outIndex + 1];
  const framesDir = join(out, "frames");
  mkdirSync(framesDir, { recursive: true });

  const here = dirname(fileURLToPath(import.meta.url));
  const reader = join(out, "read_frames");
  if (!existsSync(reader)) execFileSync("swiftc", ["-O", join(here, "read_frames.swift"), "-o", reader], { stdio: "inherit" });

  execFileSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-y", "-i", video, "-vf", "fps=1,scale=960:-2", "-q:v", "4", join(framesDir, "%03d.jpg")]);
  /** @type {Frame[]} */
  const frames = execFileSync(reader, [framesDir], { encoding: "utf8" }).trim().split("\n").filter(Boolean).map((line) => JSON.parse(line));
  const phases = findPhases(frames);
  const keys = keyFrames(phases);

  const inputs = keys.flatMap((s) => ["-i", join(framesDir, `${String(s).padStart(3, "0")}.jpg`)]);
  const cols = Math.min(4, keys.length);
  const scale = keys.map((_, i) => `[${i}]scale=320:-2[v${i}]`).join(";");
  const layout = keys.map((_, i) => `${i % cols === 0 ? "0" : Array.from({ length: i % cols }, (_, j) => `w${j}`).join("+")}_${Math.floor(i / cols) === 0 ? "0" : Array.from({ length: Math.floor(i / cols) }, (_, j) => `h${j * cols}`).join("+")}`).join("|");
  const sheet = join(out, "sheet.jpg");
  const filter = keys.length === 1 ? "[0]scale=320:-2" : `${scale};${keys.map((_, i) => `[v${i}]`).join("")}xstack=inputs=${keys.length}:layout=${layout}:fill=black`;
  execFileSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-y", ...inputs, "-filter_complex", filter, sheet]);

  writeFileSync(join(out, "phases.json"), JSON.stringify({ phases, sheet: { path: sheet, seconds: keys, columns: cols }, perFrame: frames }, null, 2));
  console.log(`${formatPhases(phases)}\nsheet ${sheet}: seconds ${keys.join(" ")}, ${cols} per row`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
