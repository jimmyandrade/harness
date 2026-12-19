// @ts-check
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * @typedef {{ at: string, state?: string, unit?: string, type?: string, by?: string }} FunnelEvent
 */

/**
 * Where each unit can go from each state. A unit starts on the rack once the person stops.
 * Going back to `on_rack` is putting the piece back; `bought` is final.
 * @type {Record<string, string[]>}
 */
export const UNIT_TRANSITIONS = {
  on_rack: ["touched", "bought"],
  touched: ["on_rack", "in_hand"],
  in_hand: ["on_rack", "mirror", "trying_on", "bought"],
  mirror: ["in_hand", "trying_on", "bought"],
  trying_on: ["trying_on", "mirror", "in_hand", "bought"],
  bought: [],
};

/** States that belong to the person, not to a unit. */
const PERSON_STATES = ["passing", "stopped", "left"];

/** States a unit cannot be in when the person leaves: the piece is still with the person. */
const HELD = ["in_hand", "mirror", "trying_on"];

/** Funnel order, used to list the stages a visit reached. */
const ORDER = ["passing", "stopped", "touched", "in_hand", "mirror", "trying_on", "bought"];

/**
 * @param {string} from
 * @param {string} to
 * @returns {{ ok: boolean, reason?: string }}
 */
export function checkUnitTransition(from, to) {
  if (UNIT_TRANSITIONS[from]?.includes(to)) return { ok: true };
  return { ok: false, reason: `a unit cannot go from ${from} to ${to}` };
}

/**
 * Replays the events of one visit in order and returns the state of each unit, the outcome, the time and what went wrong.
 * @param {FunnelEvent[]} events
 */
export function replayVisit(events) {
  /** @type {{ index: number, reason: string }[]} */
  const errors = [];
  /** @type {Record<string, string>} */
  const units = {};
  /** @type {{ unit?: string, state: string | null, by?: string }[]} */
  const presentations = [];
  const reached = new Set();
  let person = null;
  let leftAt = null;

  events.forEach((event, index) => {
    const fail = (/** @type {string} */ reason) => errors.push({ index, reason });
    if (event.type === "presentation") {
      presentations.push({ unit: event.unit, state: event.unit ? units[event.unit] ?? null : person, by: event.by });
      return;
    }
    const state = event.state ?? "";
    if (person === "left") return fail("the visit already ended");
    if (index === 0 && state !== "passing") return fail("a visit starts with passing");

    if (PERSON_STATES.includes(state)) {
      if (state === "stopped" && person !== "passing") return fail(`the person cannot stop after ${person}`);
      if (state === "left") {
        const held = Object.entries(units).filter(([, s]) => HELD.includes(s)).map(([u]) => u);
        if (held.length) return fail(`the person left holding ${held.join(", ")}`);
        leftAt = event.at;
      }
      person = state;
      reached.add(state);
      return;
    }

    if (!event.unit) return fail(`${state} needs a unit`);
    if (person !== "stopped") return fail(`${state} before the person stopped`);
    const check = checkUnitTransition(units[event.unit] ?? "on_rack", state);
    if (!check.ok) return fail(check.reason ?? "");
    units[event.unit] = state;
    if (state !== "on_rack") reached.add(state);
  });

  const outcome = leftAt === null ? null : Object.values(units).includes("bought") ? "bought" : "left";
  const durationSeconds = leftAt === null || !events[0] ? null : (Date.parse(leftAt) - Date.parse(events[0].at)) / 1000;
  return { errors, units, outcome, durationSeconds, presentations, reached: ORDER.filter((s) => reached.has(s)) };
}

/** Reads the events of one visit as a JSON array on stdin and prints the replay. */
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  console.log(JSON.stringify(replayVisit(JSON.parse(readFileSync(0, "utf8"))), null, 2));
}
