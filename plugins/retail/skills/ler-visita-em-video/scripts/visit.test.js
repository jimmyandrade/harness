// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { labelFrame, findPhases, keyFrames, formatPhases, zoneOf, mergeCameras, phasesFromLabels } from "./visit.js";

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

/** Zones on a 10 by 10 grid over the frame, from the top left corner. */
const zones = {
  grid: 10,
  zones: [
    { name: "rack-1", polygon: [[5, 3], [10, 3], [10, 10], [5, 10]] },
    { name: "mirror", polygon: [[2, 3], [4, 3], [4, 8], [2, 8]] },
  ],
};

describe("zoneOf", () => {
  describe("with the feet inside a zone", () => {
    it("names the zone", () => {
      assert.equal(zoneOf([0.7, 0.9], zones), "rack-1");
    });
  });

  describe("with the feet outside every zone", () => {
    it("says outside", () => {
      assert.equal(zoneOf([0.1, 0.1], zones), "outside");
    });
  });
});

describe("labelFrame with zones", () => {
  const at = (/** @type {number[]} */ foot, extra = {}) => person(1, { people: [{ x: foot[0], height: 0.7, foot }], ...extra });

  describe("with the person standing in a zone", () => {
    it("labels it by the zone, not by the height", () => {
      assert.equal(labelFrame(at([0.3, 0.6]), zones), "mirror");
    });
  });

  describe("with the hands raised in a zone", () => {
    it("adds reaching to the zone", () => {
      assert.equal(labelFrame(at([0.7, 0.9], { hands: "above_shoulder" }), zones), "rack-1 reaching");
    });
  });

  describe("with nobody in the frame", () => {
    it("labels it empty", () => {
      assert.equal(labelFrame(empty(1), zones), "empty");
    });
  });
});

describe("phasesFromLabels with zones", () => {
  describe("when the pose is seen without a box next to a zone", () => {
    const labels = [
      { second: 6, label: "rack-1" },
      { second: 7, label: "reaching" },
      { second: 8, label: "rack-1 reaching" },
    ];

    it("gives the zone of the next second to the bare reaching", () => {
      assert.deepEqual(phasesFromLabels(labels).map((p) => p.label), ["rack-1", "rack-1 reaching"]);
    });
  });
});

describe("mergeCameras", () => {
  const front = { offset: 0, labels: { 1: "empty", 2: "empty", 3: "rack-1" } };
  const back = { offset: 1, labels: { 1: "mirror", 2: "rack-2 reaching" } };

  it("lines up the cameras by the second each one started", () => {
    assert.equal(mergeCameras([front, back])[2], "mirror");
  });

  it("keeps the first camera where both see the person", () => {
    assert.equal(mergeCameras([front, back])[3], "rack-1");
  });

  it("stays empty where no camera sees anyone", () => {
    assert.equal(mergeCameras([front, back])[1], "empty");
  });
});
