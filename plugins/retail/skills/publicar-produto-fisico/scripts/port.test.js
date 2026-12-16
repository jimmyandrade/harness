// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const window = {};
vm.runInContext(readFileSync(new URL("./port.js", import.meta.url), "utf8"), vm.createContext({ window }));
const { brandName } = /** @type {any} */ (window).productPort;

describe("brandName", () => {
  describe("when the house sells a partner brand's collection", () => {
    it("names only the partner", () => {
      assert.equal(brandName([{ name: "Parceira", house: false }]), "Parceira");
    });
  });

  describe("when the collection is a collab", () => {
    it("names the house first and joins the brands with x", () => {
      assert.equal(
        brandName([
          { name: "Parceira", house: false },
          { name: "Casa", house: true },
        ]),
        "Casa x Parceira",
      );
    });
  });

  describe("when the collection is the house's own", () => {
    it("names only the house", () => {
      assert.equal(brandName([{ name: "Casa", house: true }]), "Casa");
    });
  });

  describe("when the product has no brand", () => {
    it("returns null, so the caller keeps the house brand", () => {
      assert.equal(brandName([]), null);
    });
  });
});
