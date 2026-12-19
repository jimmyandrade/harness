// @ts-check
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * @typedef {{ id: string, points: string[], start: string, end?: string | null }} Window
 * @typedef {{ order: number, unit?: string | null, reason?: string | null }} Piece
 */

/** Timestamp of a window edge. A missing end is an open window, so it never ends. */
const time = (/** @type {string | null | undefined} */ value) => (value ? Date.parse(value) : Infinity);

/**
 * Pairs of windows of the same contact point that overlap. A window that ends when the next starts does not overlap it.
 * @param {Window[]} list
 * @returns {{ point: string, ids: string[] }[]}
 */
export function findOverlaps(list) {
  /** @type {{ point: string, ids: string[] }[]} */
  const overlaps = [];
  list.forEach((a, i) => {
    for (const b of list.slice(i + 1)) {
      for (const point of a.points.filter((p) => b.points.includes(p))) {
        if (time(a.start) < time(b.end) && time(b.start) < time(a.end)) overlaps.push({ point, ids: [a.id, b.id] });
      }
    }
  });
  return overlaps;
}

/**
 * Open windows that share a contact point with the new one and started before it. Each closes at the start of the new one.
 * @param {Window[]} list
 * @param {Window} next
 * @returns {{ id: string, end: string }[]}
 */
export function windowsToClose(list, next) {
  return list
    .filter((w) => !w.end && w.id !== next.id && time(w.start) < time(next.start) && w.points.some((p) => next.points.includes(p)))
    .map((w) => ({ id: w.id, end: next.start }));
}

/**
 * Pieces without a unit or without a reason, by their order.
 * @param {Piece[]} pieces
 * @returns {{ order: number, missing: string[] }[]}
 */
export function findIncompletePieces(pieces) {
  return pieces
    .map((p) => ({ order: p.order, missing: [!p.unit && "unit", !p.reason?.trim() && "reason"].filter((m) => typeof m === "string") }))
    .filter((p) => p.missing.length > 0);
}

/** Reads a plan as JSON on stdin, `{ windows, next?, pieces? }`, and prints what each check found. */
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const plan = JSON.parse(readFileSync(0, "utf8"));
  const windows = plan.windows ?? [];
  const close = plan.next ? windowsToClose(windows, plan.next) : [];
  const closed = windows.map((/** @type {Window} */ w) => ({ ...w, end: close.find((c) => c.id === w.id)?.end ?? w.end }));
  const report = {
    close,
    overlaps: findOverlaps(plan.next ? [...closed, plan.next] : closed),
    incompletePieces: findIncompletePieces(plan.pieces ?? []),
  };
  console.log(JSON.stringify(report, null, 2));
}
