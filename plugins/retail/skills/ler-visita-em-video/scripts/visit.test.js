// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { labelFrame, findPhases, keyFrames, formatPhases } from "./visit.js";

/** A frame with one person at the given height, as the reader prints it. */
const person = (/** @type {number} */ second, /** @type {object} */ extra = {}) => ({
  second,
  people: [{ x: 0.5, height: 0.95 }],
  hands: "chest",
  scene: [],
  ...extra,
});
const empty = (/** @type {number} */ second) => ({ second, people: [], hands: null, scene: [] });

describe("labelFrame", () => {
  describe("with nobody in the frame", () => {
    it("labels it empty", () => {
      assert.equal(labelFrame(empty(1)), "empty");
    });
  });

  describe("with the hands above the shoulders", () => {
    it("labels it reaching", () => {
      assert.equal(labelFrame(person(1, { hands: "above_shoulder" })), "reaching");
    });
  });

  describe("with the person small in the frame", () => {
    it("labels it far", () => {
      assert.equal(labelFrame(person(1, { people: [{ x: 0.3, height: 0.65 }] })), "far");
    });
  });

  describe("with the person close and the hands low", () => {
    it("labels it present", () => {
      assert.equal(labelFrame(person(1)), "present");
    });
  });

  describe("when the pose is found but the person box is not", () => {
    it("labels it by the pose, since a pose is a person", () => {
      assert.equal(labelFrame({ ...empty(1), hands: "above_shoulder" }), "reaching");
    });
  });
});

describe("labelFrame on a mannequin", () => {
  describe("when a pose with the hands low is found and no person box", () => {
    it("labels it empty, since a mannequin gives that pose", () => {
      assert.equal(labelFrame({ ...empty(1), hands: "chest" }), "empty");
    });
  });
});

describe("findPhases", () => {
  describe("with runs of the same label", () => {
    const frames = [empty(1), empty(2), person(3), person(4), person(5, { hands: "above_shoulder" }), person(6, { hands: "above_shoulder" })];

    it("groups consecutive frames into phases", () => {
      assert.deepEqual(
        findPhases(frames).map((p) => [p.label, p.start, p.end]),
        [["empty", 1, 2], ["present", 3, 4], ["reaching", 5, 6]],
      );
    });
  });

  describe("when the detector misses the person for one second", () => {
    const frames = [person(1), person(2), empty(3), person(4), person(5)];

    it("keeps one phase across the gap", () => {
      assert.deepEqual(findPhases(frames).map((p) => [p.label, p.start, p.end]), [["present", 1, 5]]);
    });
  });

  describe("with no frames", () => {
    it("returns no phases", () => {
      assert.deepEqual(findPhases([]), []);
    });
  });
});

describe("formatPhases", () => {
  it("writes one line per phase with the seconds", () => {
    assert.equal(formatPhases([{ label: "reaching", start: 8, end: 13 }]), "8-13s reaching");
  });
});

describe("keyFrames", () => {
  const phases = [
    { label: "empty", start: 1, end: 2 },
    { label: "present", start: 3, end: 9 },
  ];

  it("picks the middle second of each phase", () => {
    assert.deepEqual(keyFrames(phases), [1, 6]);
  });

  describe("with more phases than the limit", () => {
    const many = Array.from({ length: 20 }, (_, i) => ({ label: i % 2 ? "far" : "present", start: i, end: i }));

    it("keeps at most the limit, spread over the video", () => {
      assert.equal(keyFrames(many, 12).length, 12);
    });
  });
});
