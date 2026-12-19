// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { UNIT_TRANSITIONS, checkUnitTransition, replayVisit } from "./funnel.js";

/** A visit where the person stops, then the given unit events happen, then the person leaves. */
const visit = (/** @type {{ state: string, unit: string }[]} */ unitEvents) => [
  { at: "2026-12-19T15:00:00", state: "passing" },
  { at: "2026-12-19T15:00:10", state: "stopped" },
  ...unitEvents.map((e, i) => ({ at: `2026-12-19T15:01:${String(i).padStart(2, "0")}`, ...e })),
  { at: "2026-12-19T15:05:00", state: "left" },
];

describe("checkUnitTransition", () => {
  for (const [from, targets] of Object.entries(UNIT_TRANSITIONS)) {
    for (const to of targets) {
      describe(`from ${from} to ${to}`, () => {
        it("accepts the transition", () => {
          assert.equal(checkUnitTransition(from, to).ok, true);
        });
      });
    }
  }

  const refused = [
    ["on_rack", "trying_on"],
    ["on_rack", "mirror"],
    ["touched", "trying_on"],
    ["mirror", "on_rack"],
    ["bought", "in_hand"],
  ];
  for (const [from, to] of refused) {
    describe(`from ${from} to ${to}`, () => {
      it("refuses with the reason", () => {
        assert.match(checkUnitTransition(from, to).reason ?? "", new RegExp(`${from}.*${to}`));
      });
    });
  }
});

describe("replayVisit", () => {
  describe("when the person only passes by", () => {
    const events = [
      { at: "2026-12-19T15:00:00", state: "passing" },
      { at: "2026-12-19T15:00:05", state: "left" },
    ];

    it("ends the visit without a purchase", () => {
      assert.equal(replayVisit(events).outcome, "left");
    });

    it("records the time of the visit in seconds", () => {
      assert.equal(replayVisit(events).durationSeconds, 5);
    });
  });

  describe("when the person tries on, looks in the mirror and buys", () => {
    const events = visit([
      { state: "touched", unit: "u1" },
      { state: "in_hand", unit: "u1" },
      { state: "trying_on", unit: "u1" },
      { state: "trying_on", unit: "u1" },
      { state: "mirror", unit: "u1" },
      { state: "bought", unit: "u1" },
    ]);

    it("ends the visit with a purchase", () => {
      assert.equal(replayVisit(events).outcome, "bought");
    });

    it("lists every stage reached", () => {
      assert.deepEqual(replayVisit(events).reached, ["passing", "stopped", "touched", "in_hand", "mirror", "trying_on", "bought"]);
    });
  });

  describe("when the person asks for the piece straight away", () => {
    it("ends the visit with a purchase", () => {
      assert.equal(replayVisit(visit([{ state: "bought", unit: "u1" }])).outcome, "bought");
    });
  });

  describe("when the person takes the piece out, puts it back and takes it again", () => {
    it("accepts the visit", () => {
      const events = visit([
        { state: "touched", unit: "u1" },
        { state: "in_hand", unit: "u1" },
        { state: "on_rack", unit: "u1" },
        { state: "touched", unit: "u1" },
        { state: "in_hand", unit: "u1" },
        { state: "on_rack", unit: "u1" },
      ]);
      assert.deepEqual(replayVisit(events).errors, []);
    });
  });

  describe("with two units in different states", () => {
    it("keeps the state of each unit", () => {
      const events = visit([
        { state: "touched", unit: "u1" },
        { state: "in_hand", unit: "u1" },
        { state: "touched", unit: "u2" },
        { state: "in_hand", unit: "u2" },
        { state: "trying_on", unit: "u1" },
        { state: "on_rack", unit: "u2" },
        { state: "bought", unit: "u1" },
      ]);
      assert.deepEqual(replayVisit(events).units, { u1: "bought", u2: "on_rack" });
    });
  });

  describe("with a presentation of the product", () => {
    const events = visit([
      { state: "touched", unit: "u1" },
      { state: "in_hand", unit: "u1" },
    ]);
    events.splice(4, 0, { at: "2026-12-19T15:01:01", type: "presentation", unit: "u1", by: "p1" });
    events.splice(5, 0, { at: "2026-12-19T15:01:02", state: "on_rack", unit: "u1" });

    it("records the presentation with the state of the unit", () => {
      assert.deepEqual(replayVisit(events).presentations, [{ unit: "u1", state: "in_hand", by: "p1" }]);
    });

    it("keeps the state of the unit", () => {
      assert.deepEqual(replayVisit(events).errors, []);
    });
  });

  describe("with an invalid transition", () => {
    it("refuses it with the reason", () => {
      const events = visit([{ state: "trying_on", unit: "u1" }]);
      assert.match(replayVisit(events).errors[0]?.reason ?? "", /on_rack.*trying_on/);
    });
  });

  describe("when a unit event comes before the person stops", () => {
    it("refuses it", () => {
      const events = [
        { at: "2026-12-19T15:00:00", state: "passing" },
        { at: "2026-12-19T15:00:05", state: "touched", unit: "u1" },
        { at: "2026-12-19T15:00:09", state: "left" },
      ];
      assert.equal(replayVisit(events).errors.length, 1);
    });
  });

  describe("when the visit does not start with passing", () => {
    it("refuses it", () => {
      const events = [
        { at: "2026-12-19T15:00:00", state: "stopped" },
        { at: "2026-12-19T15:00:09", state: "left" },
      ];
      assert.equal(replayVisit(events).errors.length, 1);
    });
  });

  describe("when the person leaves with a piece in hand", () => {
    it("refuses it", () => {
      const events = visit([
        { state: "touched", unit: "u1" },
        { state: "in_hand", unit: "u1" },
      ]);
      assert.match(replayVisit(events).errors[0]?.reason ?? "", /u1/);
    });
  });

  describe("without the person leaving", () => {
    const events = [
      { at: "2026-12-19T15:00:00", state: "passing" },
      { at: "2026-12-19T15:00:05", state: "stopped" },
    ];

    it("has no outcome yet", () => {
      assert.equal(replayVisit(events).outcome, null);
    });

    it("has no duration yet", () => {
      assert.equal(replayVisit(events).durationSeconds, null);
    });
  });
});
