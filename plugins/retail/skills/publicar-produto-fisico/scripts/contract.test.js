// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (/** @type {string} */ name) => readFileSync(new URL(`./${name}`, import.meta.url), "utf8");

/** Every adapter of a sales channel, by the name the skill uses for it. */
const ADAPTERS = ["mercado-pago"];

/** Objects made inside the vm have its prototypes, so compare them as plain JSON. */
const plain = (/** @type {unknown} */ value) => JSON.parse(JSON.stringify(value));

/**
 * Loads the port and one adapter the way the browser does, as plain scripts, with a fake channel.
 * @param {string} adapter
 * @param {(url: string, init?: RequestInit) => {status?: number, body?: unknown}} [route]
 */
function load(adapter, route = () => ({ body: {} })) {
  const fetch = async (/** @type {string} */ url, /** @type {RequestInit} */ init = {}) => {
    const { status = 200, body: payload = {} } = route(url, init);
    const text = typeof payload === "string" ? payload : JSON.stringify(payload);
    return new Response(text, { status });
  };
  const window = { fetch };
  const context = vm.createContext({ window, FormData, File, Blob, Response, JSON, Error, Object, Array, Promise });
  vm.runInContext(read("port.js"), context);
  vm.runInContext(read(`${adapter}.js`), context);
  const scope = /** @type {any} */ (window);
  return { port: scope.productPort, adapter: scope.productAdapters?.[adapter] };
}

describe("productPort", () => {
  describe("isValidSku", () => {
    for (const [sku, valid] of /** @type {[string | null, boolean][]} */ ([
      ["SHO-1-P", true],
      ["-G", false],
      ["SHO-1-", false],
      ["SHÔ-1-P", false],
      ["SHO 1 P", false],
      ["", false],
      [null, false],
    ])) {
      it(`returns ${valid} for ${JSON.stringify(sku)}`, () => {
        const { port } = load("mercado-pago");

        assert.equal(port.isValidSku(sku), valid);
      });
    }

    describe("with the same SKU in another product of the registry", () => {
      it("returns false", () => {
        const { port } = load("mercado-pago");

        assert.equal(port.isValidSku("SHO-1-P", ["SHO-1-P", "CAM-2-M", "SHO-1-P"]), false);
      });
    });
  });

  describe("compareFields", () => {
    it("lists each field whose channel value differs from the registry", () => {
      const { port } = load("mercado-pago");

      const differences = port.compareFields({ price: 250, sku: "CAM-1-P", title: "Camisa" }, { price: 250, sku: null, title: "Camisa" });

      assert.deepEqual(plain(differences), { sku: ["CAM-1-P", null] });
    });

    describe("with a field the registry does not have", () => {
      it("ignores it", () => {
        const { port } = load("mercado-pago");

        const differences = port.compareFields({ price: 250 }, { price: 250, status: "paused" });

        assert.deepEqual(plain(differences), {});
      });
    });
  });
});

for (const name of ADAPTERS) {
  describe(`the ${name} adapter`, () => {
    it("is registered under its channel name", () => {
      const { adapter } = load(name);

      assert.equal(typeof adapter, "object");
    });

    it("implements every operation of the port or declares it unsupported", () => {
      const { port, adapter } = load(name);

      const missing = port.OPERATIONS.filter(
        (/** @type {string} */ operation) => typeof adapter[operation] !== "function" && !adapter.unsupported.includes(operation),
      );

      assert.deepEqual(plain(missing), []);
    });

    describe("when verify finds the item as the registry says", () => {
      it("returns no differences", async () => {
        const item = { id: "X1", title: "Short P", price: 160, sku: "SHO-1-P", quantity: 1 };
        const { adapter } = load(name, () => ({ body: item }));

        const result = await adapter.verify("X1", { price: 160, sku: "SHO-1-P" });

        assert.deepEqual(plain(result.differences), {});
      });
    });

    describe("when verify finds a field the channel changed", () => {
      it("returns the field with the registry value and the channel value", async () => {
        const item = { id: "X1", title: "Short P", price: 160, sku: null, quantity: 1 };
        const { adapter } = load(name, () => ({ body: item }));

        const result = await adapter.verify("X1", { price: 160, sku: "SHO-1-P" });

        assert.deepEqual(plain(result.differences), { sku: ["SHO-1-P", null] });
      });
    });
  });
}
