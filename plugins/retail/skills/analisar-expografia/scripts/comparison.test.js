// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { summarizeVisits, compareDisplays } from "./comparison.js";

const PASS = ["passing"];
const STOP = ["passing", "stopped"];
const HAND = ["passing", "stopped", "touched", "in_hand"];
const BUY = ["passing", "stopped", "touched", "in_hand", "bought"];

/** Builds `n` visits that reached the given stages. */
const many = (/** @type {number} */ n, /** @type {string[]} */ reached, presented = false, durationSeconds = 60) =>
  Array.from({ length: n }, () => ({ reached, presented, durationSeconds }));

describe("summarizeVisits", () => {
  describe("with 10 visits, 6 stopping, 3 with a piece in hand and 1 buying", () => {
    const visits = [...many(4, PASS), ...many(3, STOP), ...many(2, HAND), ...many(1, BUY)];
    const summary = summarizeVisits(visits);

    it("counts every visit as passing", () => {
      assert.equal(summary.stages.passing.count, 10);
    });

    it("gives the rate of each stage over all visits", () => {
      assert.equal(summary.stages.stopped.rate, 0.6);
    });

    it("gives the conversion as bought over visits", () => {
      assert.equal(summary.conversion, 0.1);
    });

    it("points to the stage with the largest share lost", () => {
      assert.deepEqual(
        { from: summary.biggestLoss?.from, to: summary.biggestLoss?.to },
        { from: "in_hand", to: "bought" },
      );
    });
  });

  describe("when a visit bought straight from the rack", () => {
    const summary = summarizeVisits([{ reached: ["passing", "stopped", "bought"], presented: false, durationSeconds: 30 }]);

    it("counts it in the stages it skipped on the main path", () => {
      assert.equal(summary.stages.in_hand.count, 1);
    });
  });

  describe("with visits that went to the mirror", () => {
    const summary = summarizeVisits([...many(1, [...HAND, "mirror"]), ...many(3, HAND)]);

    it("gives the mirror rate apart from the main path", () => {
      assert.equal(summary.stages.mirror.rate, 0.25);
    });
  });

  describe("with durations of 30, 60 and 300 seconds", () => {
    const visits = [...many(1, PASS, false, 30), ...many(1, PASS, false, 60), ...many(1, PASS, false, 300)];

    it("gives the median time at the stand", () => {
      assert.equal(summarizeVisits(visits).medianDurationSeconds, 60);
    });
  });

  describe("with no visits", () => {
    it("has no biggest loss", () => {
      assert.equal(summarizeVisits([]).biggestLoss, null);
    });
  });
});

describe("compareDisplays", () => {
  const a = { id: "A", contactPoint: "fair", visits: [...many(20, PASS), ...many(10, HAND), ...many(10, BUY, true)] };
  const b = { id: "B", contactPoint: "fair", visits: [...many(30, PASS), ...many(8, HAND), ...many(2, BUY)] };

  describe("with two displays of the same contact point and enough visits", () => {
    const result = compareDisplays({ minVisits: 30, displays: [a, b] });

    it("names the display that converted more", () => {
      assert.equal(result.best, "A");
    });

    it("bases the suggestion on that display", () => {
      assert.equal(result.suggestion?.display, "A");
    });

    it("aims the suggestion at the stage where that display loses most", () => {
      assert.equal(result.suggestion?.to, result.displays[0].biggestLoss?.to);
    });

    it("reports no errors", () => {
      assert.deepEqual(result.errors, []);
    });
  });

  describe("splitting visits with and without a presentation", () => {
    const [summaryA] = compareDisplays({ minVisits: 30, displays: [a, b] }).displays;

    it("gives the conversion of the visits with a presentation", () => {
      assert.equal(summaryA.withPresentation.conversion, 1);
    });

    it("gives the conversion of the visits without a presentation", () => {
      assert.equal(summaryA.withoutPresentation.conversion, 0);
    });
  });

  describe("when a display has fewer visits than the minimum", () => {
    const small = { id: "C", contactPoint: "fair", visits: many(5, BUY) };
    const result = compareDisplays({ minVisits: 30, displays: [b, small] });

    it("marks its sample as insufficient", () => {
      assert.equal(result.displays[1].insufficientSample, true);
    });

    it("leaves it out of the choice of the best display", () => {
      assert.equal(result.best, "B");
    });
  });

  describe("when no display has enough visits", () => {
    const result = compareDisplays({ minVisits: 30, displays: [{ ...a, visits: many(3, BUY) }] });

    it("names no best display", () => {
      assert.equal(result.best, null);
    });

    it("makes no suggestion", () => {
      assert.equal(result.suggestion, null);
    });
  });

  describe("when the displays belong to different contact points", () => {
    const result = compareDisplays({ minVisits: 30, displays: [a, { ...b, contactPoint: "store" }] });

    it("refuses the comparison with the reason", () => {
      assert.match(result.errors[0] ?? "", /contact point/);
    });
  });

  describe("without a minimum", () => {
    it("uses 30 visits", () => {
      assert.equal(compareDisplays({ displays: [{ ...a, visits: many(29, BUY) }] }).displays[0].insufficientSample, true);
    });
  });
});
