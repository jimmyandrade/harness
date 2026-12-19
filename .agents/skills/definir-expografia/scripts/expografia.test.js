// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { findOverlaps, windowsToClose, findIncompletePieces } from "./expografia.js";

describe("findOverlaps", () => {
  describe("with two windows of the same contact point that overlap", () => {
    it("returns the pair", () => {
      const list = [
        { id: "a", points: ["p1"], start: "2026-12-19T10:00", end: "2026-12-19T14:00" },
        { id: "b", points: ["p1"], start: "2026-12-19T13:00", end: "2026-12-19T18:00" },
      ];
      assert.deepEqual(findOverlaps(list), [{ point: "p1", ids: ["a", "b"] }]);
    });
  });

  describe("when one window ends as the next starts", () => {
    it("returns no overlap", () => {
      const list = [
        { id: "a", points: ["p1"], start: "2026-12-19T10:00", end: "2026-12-19T14:00" },
        { id: "b", points: ["p1"], start: "2026-12-19T14:00", end: "2026-12-19T18:00" },
      ];
      assert.deepEqual(findOverlaps(list), []);
    });
  });

  describe("with the same window replicated to two contact points", () => {
    it("returns no overlap", () => {
      const list = [
        { id: "a", points: ["p1"], start: "2026-12-19T10:00", end: "2026-12-19T14:00" },
        { id: "b", points: ["p2"], start: "2026-12-19T10:00", end: "2026-12-19T14:00" },
      ];
      assert.deepEqual(findOverlaps(list), []);
    });
  });

  describe("without an end", () => {
    it("treats the window as still open", () => {
      const list = [
        { id: "a", points: ["p1"], start: "2026-12-19T10:00" },
        { id: "b", points: ["p1"], start: "2026-12-20T10:00", end: "2026-12-20T18:00" },
      ];
      assert.deepEqual(findOverlaps(list), [{ point: "p1", ids: ["a", "b"] }]);
    });
  });
});

describe("windowsToClose", () => {
  describe("when the contact point has an open window", () => {
    it("closes it at the start of the new one", () => {
      const list = [{ id: "a", points: ["p1"], start: "2026-12-19T10:00" }];
      const next = { id: "b", points: ["p1"], start: "2026-12-19T15:30" };
      assert.deepEqual(windowsToClose(list, next), [{ id: "a", end: "2026-12-19T15:30" }]);
    });
  });

  describe("when the open window belongs to another contact point", () => {
    it("closes nothing", () => {
      const list = [{ id: "a", points: ["p2"], start: "2026-12-19T10:00" }];
      const next = { id: "b", points: ["p1"], start: "2026-12-19T15:30" };
      assert.deepEqual(windowsToClose(list, next), []);
    });
  });

  describe("when the open window started after the new one", () => {
    it("closes nothing", () => {
      const list = [{ id: "a", points: ["p1"], start: "2026-12-19T16:00" }];
      const next = { id: "b", points: ["p1"], start: "2026-12-19T15:30" };
      assert.deepEqual(windowsToClose(list, next), []);
    });
  });
});

describe("findIncompletePieces", () => {
  const cases = [
    { name: "without a unit", piece: { order: 1, reason: "peça-herói" }, missing: ["unit"] },
    { name: "without a reason", piece: { order: 2, unit: "u2" }, missing: ["reason"] },
    { name: "with a blank reason", piece: { order: 3, unit: "u3", reason: "  " }, missing: ["reason"] },
  ];
  for (const { name, piece, missing } of cases) {
    describe(name, () => {
      it("returns what is missing", () => {
        assert.deepEqual(findIncompletePieces([piece]), [{ order: piece.order, missing }]);
      });
    });
  }

  describe("with a unit and a reason", () => {
    it("returns nothing", () => {
      assert.deepEqual(findIncompletePieces([{ order: 1, unit: "u1", reason: "abre a arara" }]), []);
    });
  });
});
