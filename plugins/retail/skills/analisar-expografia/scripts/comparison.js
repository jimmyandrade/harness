// @ts-check
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/** Main path of the funnel. A visit that reached a later stage counts in every earlier one. */
const PATH = ["passing", "stopped", "touched", "in_hand", "bought"];

/** Optional stages, off the main path: a person can buy without them. */
const SIDE = ["mirror", "trying_on"];

/** Minimum number of visits a display needs before its numbers allow a conclusion. */
const DEFAULT_MIN_VISITS = 30;

/**
 * @typedef {{ reached: string[], presented?: boolean, durationSeconds?: number | null }} Visit
 * @typedef {{ count: number, rate: number }} Stage
 * @typedef {{ from: string, to: string, lost: number, share: number }} Loss
 * @typedef {{ visits: number, stages: Record<string, Stage>, conversion: number, biggestLoss: Loss | null, medianDurationSeconds: number | null }} Summary
 */

/** @param {number[]} values */
function median(values) {
  if (!values.length) return null;
  const sorted = [...values].sort((x, y) => x - y);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/**
 * Summarizes the funnel of a set of visits: the count and rate of each stage, the conversion,
 * the step that loses the largest share of people, and the median time at the stand.
 * @param {Visit[]} visits
 * @returns {Summary}
 */
export function summarizeVisits(visits) {
  const total = visits.length;
  const rate = (/** @type {number} */ count) => (total ? count / total : 0);
  /** @type {Record<string, Stage>} */
  const stages = {};

  PATH.forEach((stage, i) => {
    const later = PATH.slice(i);
    const count = visits.filter((v) => later.some((s) => v.reached.includes(s))).length;
    stages[stage] = { count, rate: rate(count) };
  });
  for (const stage of SIDE) {
    const count = visits.filter((v) => v.reached.includes(stage)).length;
    stages[stage] = { count, rate: rate(count) };
  }

  /** @type {Loss | null} */
  let biggestLoss = null;
  for (let i = 1; i < PATH.length; i++) {
    const before = stages[PATH[i - 1]].count;
    if (!before) continue;
    const lost = before - stages[PATH[i]].count;
    const share = lost / before;
    if (lost > 0 && (!biggestLoss || share > biggestLoss.share)) {
      biggestLoss = { from: PATH[i - 1], to: PATH[i], lost, share };
    }
  }

  const durations = visits.map((v) => v.durationSeconds).filter((d) => typeof d === "number");
  return {
    visits: total,
    stages,
    conversion: stages.bought.rate,
    biggestLoss,
    medianDurationSeconds: median(/** @type {number[]} */ (durations)),
  };
}

/**
 * Compares displays of one contact point by their funnels. Displays with fewer visits than the
 * minimum are marked and left out of the choice of the best one.
 * @param {{ minVisits?: number, displays: { id: string, contactPoint?: string, visits: Visit[] }[] }} input
 */
export function compareDisplays({ minVisits = DEFAULT_MIN_VISITS, displays }) {
  /** @type {string[]} */
  const errors = [];
  const points = new Set(displays.map((d) => d.contactPoint).filter(Boolean));
  if (points.size > 1) errors.push(`the displays belong to more than one contact point: ${[...points].join(", ")}`);

  const summaries = displays.map((d) => ({
    id: d.id,
    ...summarizeVisits(d.visits),
    insufficientSample: d.visits.length < minVisits,
    withPresentation: summarizeVisits(d.visits.filter((v) => v.presented)),
    withoutPresentation: summarizeVisits(d.visits.filter((v) => !v.presented)),
  }));

  const eligible = errors.length ? [] : summaries.filter((s) => !s.insufficientSample);
  const top = eligible.reduce((/** @type {typeof summaries[number] | null} */ best, s) => (!best || s.conversion > best.conversion ? s : best), null);
  const suggestion = top?.biggestLoss ? { display: top.id, ...top.biggestLoss } : null;

  return { errors, minVisits, displays: summaries, best: top?.id ?? null, suggestion };
}

/** Reads `{ minVisits?, displays }` as JSON on stdin and prints the comparison. */
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(compareDisplays(JSON.parse(readFileSync(0, "utf8"))), null, 2));
}
