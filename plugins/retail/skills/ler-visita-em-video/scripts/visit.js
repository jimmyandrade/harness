// @ts-check
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** Below this share of the frame height, the person is in the back of the stand, as at the mirror. */
const FAR_HEIGHT = 0.8;

/** Most frames shown in the contact sheet, the only image the agent looks at. */
const DEFAULT_MAX_KEY_FRAMES = 12;

/**
 * @typedef {{ second: number, people: { x: number, height: number, foot?: number[] }[], hands: string | null, scene: string[] }} Frame
 * @typedef {{ label: string, start: number, end: number }} Phase
 * @typedef {{ grid: number, zones: { name: string, polygon: number[][] }[] }} Zones
 */

/**
 * Names the zone that holds a point of the frame, given from the top left corner as shares of
 * the width and height. Zones are polygons on a grid drawn over an empty frame of the stand.
 * @param {number[]} point
 * @param {Zones} zones
 */
export function zoneOf([x, y], zones) {
  const px = x * zones.grid;
  const py = y * zones.grid;
  for (const zone of zones.zones) {
    let inside = false;
    const poly = zone.polygon;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i];
      const [xj, yj] = poly[j];
      if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside;
    }
    if (inside) return zone.name;
  }
  return "outside";
}

/**
 * Labels one frame from what the reader saw: nobody, hands raised to a rack, the person in the
 * back, or the person close to the camera.
 * With zones, the label is the zone where the feet of the closest person stand, plus `reaching`
 * when the hands are raised, since the height in the frame depends on where the camera is.
 * @param {Frame} frame
 * @param {Zones} [zones]
 */
export function labelFrame(frame, zones) {
  if (zones) {
    const closest = [...frame.people].sort((a, b) => b.height - a.height)[0];
    if (!closest?.foot) return frame.hands === "above_shoulder" ? "reaching" : "empty";
    const zone = zoneOf(closest.foot, zones);
    return frame.hands === "above_shoulder" ? `${zone} reaching` : zone;
  }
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
 * @param {Zones} [zones]
 * @returns {Phase[]}
 */
export function findPhases(frames, zones) {
  return phasesFromLabels(frames.map((f) => ({ second: f.second, label: labelFrame(f, zones) })));
}

/**
 * Builds the phases from one label per second.
 * @param {{ second: number, label: string }[]} labels
 * @returns {Phase[]}
 */
export function phasesFromLabels(labels) {
  // A pose seen without a person box has no zone: it takes the zone of a neighbour that reaches too.
  const zoned = labels.map((l, i) => {
    if (l.label !== "reaching") return l;
    const near = [labels[i + 1], labels[i - 1]].find((n) => n?.label.endsWith(" reaching"));
    return near ? { ...l, label: near.label } : l;
  });
  const runs = merge(zoned.map((l) => ({ label: l.label, start: l.second, end: l.second })));
  const smoothed = runs.map((run, i) => {
    const before = runs[i - 1];
    const after = runs[i + 1];
    const short = run.end === run.start;
    return short && before && after && before.label === after.label ? { ...run, label: before.label } : run;
  });
  return merge(smoothed);
}

/**
 * Joins the labels of several cameras on one clock. Each camera starts `offset` seconds after the
 * first, so its second 1 is second `offset + 1` of the visit. Where more than one camera sees the
 * person, the first in the list wins; where none does, the second is empty.
 * @param {{ offset: number, labels: Record<number, string> }[]} cameras
 * @returns {Record<number, string>}
 */
export function mergeCameras(cameras) {
  /** @type {Record<number, string>} */
  const merged = {};
  for (const { offset, labels } of cameras) {
    for (const [local, label] of Object.entries(labels)) {
      const second = Number(local) + offset;
      if (!merged[second] || merged[second] === "empty") merged[second] = label;
    }
  }
  return merged;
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

/**
 * Reads the arguments: each video, the zones file that follows it, the output folder, and
 * `--calibrate`.
 * @param {string[]} argv
 */
function parseArgs(argv) {
  /** @type {{ video: string, zones?: string }[]} */
  const cameras = [];
  let out = "";
  let calibrate = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--out") out = argv[++i] ?? "";
    else if (arg === "--zones" && cameras.length) cameras[cameras.length - 1].zones = argv[++i];
    else if (arg === "--calibrate") calibrate = true;
    else cameras.push({ video: arg });
  }
  return { cameras, out, calibrate };
}

/** @param {string} video */
function startedAt(video) {
  const tags = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format_tags", "-of", "json", video], { encoding: "utf8" })).format?.tags ?? {};
  const value = tags["com.apple.quicktime.creationdate"] ?? tags.creation_time;
  return value ? Date.parse(value) / 1000 : 0;
}

/** @param {number} second */
const frameName = (second) => `${String(second).padStart(3, "0")}.jpg`;

/** Extracts one frame per second of each video, reads them with Vision, and writes the phases and the sheet. */
function main() {
  const { cameras, out, calibrate } = parseArgs(process.argv.slice(2));
  if (!cameras.length || !out) {
    console.error("usage: node visit.js <video> [--zones <file>] [<video> [--zones <file>]] --out <folder> [--calibrate]");
    process.exit(2);
  }
  mkdirSync(out, { recursive: true });
  const here = dirname(fileURLToPath(import.meta.url));
  const reader = join(out, "read_frames");
  if (!existsSync(reader)) execFileSync("swiftc", ["-O", join(here, "read_frames.swift"), "-o", reader], { stdio: "inherit" });

  const starts = cameras.map((c) => startedAt(c.video));
  const first = Math.min(...starts);
  const read = cameras.map((camera, index) => {
    const dir = join(out, `camera-${index + 1}`, "frames");
    mkdirSync(dir, { recursive: true });
    execFileSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-y", "-i", camera.video, "-vf", "fps=1,scale=960:-2", "-q:v", "4", join(dir, "%03d.jpg")]);
    /** @type {Frame[]} */
    const frames = execFileSync(reader, [dir], { encoding: "utf8" }).trim().split("\n").filter(Boolean).map((line) => JSON.parse(line));
    /** @type {Zones | undefined} */
    const zones = camera.zones ? JSON.parse(readFileSync(camera.zones, "utf8")) : undefined;
    return { dir, frames, zones, offset: Math.round(starts[index] - first) };
  });

  if (calibrate) {
    for (const [index, camera] of read.entries()) {
      const still = camera.frames.find((f) => !f.people.length) ?? camera.frames[0];
      const target = join(out, `camera-${index + 1}`, "calibration.jpg");
      execFileSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-y", "-i", join(camera.dir, frameName(still.second)), "-vf", "drawgrid=w=iw/10:h=ih/10:t=2:c=yellow@0.9", target]);
      console.log(`camera ${index + 1}: ${target} (second ${still.second}, 10 by 10 grid from the top left)`);
    }
    return;
  }

  const labelled = read.map((c) => ({ ...c, labels: Object.fromEntries(c.frames.map((f) => [f.second, labelFrame(f, c.zones)])) }));
  const merged = mergeCameras(labelled);
  const phases = phasesFromLabels(Object.entries(merged).map(([second, label]) => ({ second: Number(second), label })).sort((a, b) => a.second - b.second));
  const keys = keyFrames(phases);

  const pictures = keys.map((second) => {
    const camera = labelled.find((c) => (c.labels[second - c.offset] ?? "empty") !== "empty") ?? labelled[0];
    return join(camera.dir, frameName(Math.max(1, second - camera.offset)));
  }).filter((path) => existsSync(path));
  const cols = Math.min(4, pictures.length);
  const scale = pictures.map((_, i) => `[${i}]scale=320:-2[v${i}]`).join(";");
  const layout = pictures.map((_, i) => `${i % cols === 0 ? "0" : Array.from({ length: i % cols }, (_, j) => `w${j}`).join("+")}_${Math.floor(i / cols) === 0 ? "0" : Array.from({ length: Math.floor(i / cols) }, (_, j) => `h${j * cols}`).join("+")}`).join("|");
  const sheet = join(out, "sheet.jpg");
  const filter = pictures.length === 1 ? "[0]scale=320:-2" : `${scale};${pictures.map((_, i) => `[v${i}]`).join("")}xstack=inputs=${pictures.length}:layout=${layout}:fill=black`;
  execFileSync("ffmpeg", ["-nostdin", "-loglevel", "error", "-y", ...pictures.flatMap((path) => ["-i", path]), "-filter_complex", filter, sheet]);

  writeFileSync(join(out, "phases.json"), JSON.stringify({ phases, sheet: { path: sheet, seconds: keys, columns: cols }, cameras: labelled.map(({ dir, offset, frames }) => ({ dir, offset, perFrame: frames })) }, null, 2));
  console.log(`${formatPhases(phases)}\nsheet ${sheet}: seconds ${keys.join(" ")}, ${cols} per row`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
