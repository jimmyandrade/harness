// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (/** @type {string} */ name) => readFileSync(new URL(`./${name}`, import.meta.url), "utf8");

/**
 * Every adapter of a sales channel, by the name the skill uses for it: how its channel answers a read of one
 * item, given in the shape the port compares (`id`, `title`, `price`, `sku`, `quantity`, and `active`, false
 * once the publication is off), and what the adapter needs before it runs, such as the call of a connected MCP
 * or the campaign of the portal.
 * @type {Record<string, {
 *   answer: (item: Record<string, unknown>, url: string) => unknown,
 *   setup?: (adapter: any, fetch: (url: string, init?: RequestInit) => Promise<Response>) => void,
 * }>}
 */
const ADAPTERS = {
  "mercado-pago": { answer: ({ active, ...item }) => ({ ...item, status: active === false ? "paused" : "active" }) },
  shopify: {
    answer: (item) => ({
      data: {
        productVariant: {
          id: item.id,
          title: item.title,
          sku: item.sku,
          price: String(item.price),
          inventoryQuantity: item.quantity,
          product: { id: "gid://shopify/Product/1", title: item.title, handle: "short", status: item.active === false ? "ARCHIVED" : "ACTIVE" },
        },
      },
    }),
    // Reached through the connected MCP, which the agent calls: the test sends the request to the fake channel.
    setup: (adapter, fetch) =>
      adapter.connect(async (/** @type {unknown} */ request) => (await fetch("graphql", { method: "POST", body: JSON.stringify(request) })).json()),
  },
  blackzap: {
    answer: (item) => ({
      products: [
        {
          id: item.id,
          name: item.title,
          priceWithTax: item.price,
          priceWithoutTax: item.price,
          taxPercent: 0,
          category: "Moda",
          subcategory: "Roupas agênero",
          isActive: item.active !== false,
        },
      ],
    }),
    setup: (adapter) => adapter.configure({ token: "test-token", program: "CAMPANHA", storeId: "S1" }),
  },
};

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
  const found = scope.productAdapters?.[adapter];
  if (found) ADAPTERS[adapter].setup?.(found, fetch);
  return { port: scope.productPort, adapter: found };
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

/**
 * A write to the channel: any method but GET, except a GraphQL read sent by POST.
 * @param {RequestInit} [init]
 */
const isWrite = (init) => (init?.method ?? "GET") !== "GET" && !String(init?.body ?? "").includes('"query":"query');

for (const [name, { answer }] of Object.entries(ADAPTERS)) {
  /**
   * A channel with one item that is on until a write turns it off, unless it keeps it on.
   * @param {{keepsOn?: boolean}} [options]
   */
  const channel = ({ keepsOn = false } = {}) => {
    let active = true;
    return (/** @type {string} */ url, /** @type {RequestInit} */ init) => {
      if (isWrite(init)) {
        if (!keepsOn) active = false;
        return { body: {} };
      }
      return { body: answer({ id: "X1", title: "Short P", price: 160, sku: "SHO-1-P", quantity: 1, active }, url) };
    };
  };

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

    describe("when deactivate turns the publication off", () => {
      it("returns ok, with the item read again", async () => {
        const { adapter } = load(name, channel());

        const result = await adapter.deactivate("X1");

        assert.equal(result.ok, true);
        assert.equal(result.before.id, result.after.id);
      });
    });

    describe("when the channel keeps the publication on", () => {
      it("returns not ok", async () => {
        const { adapter } = load(name, channel({ keepsOn: true }));

        const result = await adapter.deactivate("X1");

        assert.equal(result.ok, false);
      });
    });

    describe("when verify finds the item as the registry says", () => {
      it("returns no differences", async () => {
        const item = { id: "X1", title: "Short P", price: 160, sku: "SHO-1-P", quantity: 1 };
        const { adapter } = load(name, (url) => ({ body: answer(item, url) }));

        const result = await adapter.verify("X1", { title: "Short P", price: 160 });

        assert.deepEqual(plain(result.differences), {});
      });
    });

    describe("when verify finds a field the channel changed", () => {
      it("returns the field with the registry value and the channel value", async () => {
        const item = { id: "X1", title: "Short P", price: 150, sku: "SHO-1-P", quantity: 1 };
        const { adapter } = load(name, (url) => ({ body: answer(item, url) }));

        const result = await adapter.verify("X1", { title: "Short P", price: 160 });

        assert.deepEqual(plain(result.differences), { price: [160, 150] });
      });
    });
  });
}
