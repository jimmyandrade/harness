// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = (/** @type {string} */ name) => readFileSync(new URL(`./${name}`, import.meta.url), "utf8");

/** Objects made inside the vm have its prototypes, so compare them as plain JSON. */
const plain = (/** @type {unknown} */ value) => JSON.parse(JSON.stringify(value));

const product = {
  id: "P1",
  name: "Camisa",
  priceWithTax: 350,
  priceWithoutTax: 263,
  taxPercent: 25,
  category: "Moda",
  subcategory: "Roupas masculinas",
  isActive: false,
  images: ["https://assets.example/camisa.jpg"],
};

/**
 * @typedef {{url: string, method: string, headers: Record<string, string>, body: unknown}} Call
 * @param {(call: Call) => {status?: number, body?: unknown}} route
 * @param {Record<string, unknown>} [config]
 */
function load(route, config = { token: "secret-token", program: "NATAL_BH", storeId: "S1" }) {
  /** @type {Call[]} */
  const calls = [];
  const fetch = async (/** @type {string} */ url, /** @type {RequestInit} */ init = {}) => {
    const call = {
      url,
      method: init.method ?? "GET",
      headers: /** @type {Record<string, string>} */ (init.headers ?? {}),
      body: typeof init.body === "string" ? JSON.parse(init.body) : init.body,
    };
    calls.push(call);
    const { status = 200, body = {} } = route(call);
    return new Response(typeof body === "string" ? body : JSON.stringify(body), { status });
  };
  const window = { fetch };
  const context = vm.createContext({ window, Blob, File, Response, JSON, Error, Object, Array, Promise, String, Number, URL });
  vm.runInContext(read("port.js"), context);
  vm.runInContext(read("blackzap.js"), context);
  const blackzap = /** @type {any} */ (window).productAdapters.blackzap;
  blackzap.configure(config);
  return { blackzap, calls };
}

/** Answers the list of the store with the product as it is now. */
function store(/** @type {Record<string, unknown>} */ current = product) {
  return () => ({ body: { products: [current] } });
}

describe("the blackzap adapter", () => {
  it("declares find unsupported, because the portal has no SKU", () => {
    const { blackzap } = load(store());

    assert.deepEqual(plain(blackzap.unsupported), ["find"]);
  });

  describe("read", () => {
    it("returns the product in the shape of the port, with the full price as the price", async () => {
      const { blackzap } = load(store());

      const item = await blackzap.read("P1");

      assert.deepEqual(plain(item), {
        id: "P1",
        title: "Camisa",
        price: 350,
        offerPrice: 263,
        discountPercent: 25,
        category: "Moda",
        subcategory: "Roupas masculinas",
        isActive: false,
        images: ["https://assets.example/camisa.jpg"],
        sku: null,
        quantity: null,
      });
    });

    it("lists the products of the store in the campaign of the configuration", async () => {
      const { blackzap, calls } = load(store());

      await blackzap.read("P1");

      assert.deepEqual([calls[0].url, calls[0].headers["X-Program"]], ["https://api.blackzapbh.com.br/stores/S1/products", "NATAL_BH"]);
    });

    it("sends the token as a bearer", async () => {
      const { blackzap, calls } = load(store());

      await blackzap.read("P1");

      assert.equal(calls[0].headers.Authorization, "Bearer secret-token");
    });

    describe("without the store in the configuration", () => {
      it("reads it from the user of the token", async () => {
        const { blackzap, calls } = load(
          (call) => (call.url.endsWith("/me") ? { body: { user: { storeId: "S9" } } } : { body: { products: [product] } }),
          { token: "secret-token", program: "NATAL_BH" },
        );

        await blackzap.read("P1");

        assert.equal(calls[1].url, "https://api.blackzapbh.com.br/stores/S9/products");
      });
    });

    describe("without the campaign in the configuration", () => {
      it("throws and names what is missing", async () => {
        const { blackzap } = load(store(), { token: "secret-token", storeId: "S1" });

        await assert.rejects(blackzap.read("P1"), /campaign/);
      });
    });

    describe("when the store answers an error", () => {
      it("throws with the status and never with the token", async () => {
        const { blackzap } = load(() => ({ status: 401, body: { message: "Unauthorized" } }));

        await assert.rejects(blackzap.read("P1"), (error) => {
          const message = String(/** @type {Error} */ (error).message);
          return message.includes("401") && !message.includes("secret-token");
        });
      });
    });
  });

  describe("findByName", () => {
    it("finds the product whatever the case and the accents", async () => {
      const { blackzap } = load(store({ ...product, name: "Camisa oRLa Pássaros" }));

      const items = await blackzap.findByName("camisa orla passaros");

      assert.deepEqual(plain(items).map((/** @type {{id: string}} */ item) => item.id), ["P1"]);
    });
  });

  describe("create", () => {
    it("sends the fields of the portal, with the name cut at 120 characters", async () => {
      const { blackzap, calls } = load(() => ({ body: { products: [{ id: "P2" }] } }));

      await blackzap.create({
        title: "x".repeat(130),
        price: 350,
        offerPrice: 263,
        discountPercent: 25,
        category: "Moda",
        subcategory: "Roupas agênero",
        images: [],
      });

      assert.deepEqual(plain(calls[0].body), {
        name: "x".repeat(120),
        priceWithTax: 350,
        priceWithoutTax: 263,
        taxPercent: 25,
        description: "",
        category: "Moda",
        subcategory: "Roupas agênero",
        images: [],
      });
    });

    it("returns ok with the id the portal answered", async () => {
      const { blackzap } = load(() => ({ body: { products: [{ id: "P2" }] } }));

      const result = await blackzap.create({ title: "Camisa", price: 350, category: "Moda", subcategory: "Roupas agênero" });

      assert.deepEqual([result.ok, result.id], [true, "P2"]);
    });
  });

  describe("update", () => {
    it("sends only the fields that change, in the names of the portal, with the category of a new subcategory", async () => {
      let current = { ...product };
      const { blackzap, calls } = load((call) => {
        if (call.method === "PUT") current = { ...current, .../** @type {object} */ (call.body) };
        return { body: { products: [current] } };
      });

      await blackzap.update("P1", { subcategory: "Roupas agênero" });

      const put = calls.find((call) => call.method === "PUT");
      assert.deepEqual([put?.url, plain(put?.body)], ["https://api.blackzapbh.com.br/products/P1", { subcategory: "Roupas agênero", category: "Moda" }]);
    });

    describe("with a new subcategory and no category", () => {
      it("sends the category it read, because the portal refuses a subcategory alone", async () => {
        const { blackzap, calls } = load(store());

        await blackzap.update("P1", { subcategory: "Roupas agênero" });

        const put = calls.find((call) => call.method === "PUT");
        assert.deepEqual(plain(put?.body), { subcategory: "Roupas agênero", category: "Moda" });
      });
    });

    it("reports a field the portal kept different from what was sent", async () => {
      const { blackzap } = load(store());

      const result = await blackzap.update("P1", { subcategory: "Roupas agênero" });

      assert.deepEqual(plain(result.unexpected), { subcategory: ["Roupas agênero", "Roupas masculinas"] });
    });
  });

  describe("activate", () => {
    it("turns the product on in the campaign of the configuration", async () => {
      let current = { ...product };
      const { blackzap, calls } = load((call) => {
        if (call.method === "PUT") current = { ...current, .../** @type {object} */ (call.body) };
        return { body: { products: [current] } };
      });

      const result = await blackzap.activate("P1");

      const put = calls.find((call) => call.method === "PUT");
      assert.deepEqual([plain(put?.body), put?.headers["X-Program"], plain(result.changed)], [
        { isActive: true },
        "NATAL_BH",
        { isActive: [false, true] },
      ]);
    });
  });

  describe("deactivate", () => {
    it("turns the product off in the campaign of the configuration and reads it again", async () => {
      let current = { ...product, isActive: true };
      const { blackzap, calls } = load((call) => {
        if (call.method === "PUT") current = { ...current, .../** @type {object} */ (call.body) };
        return { body: { products: [current] } };
      });

      const result = await blackzap.deactivate("P1");

      const put = calls.find((call) => call.method === "PUT");
      assert.deepEqual([put?.url, plain(put?.body), put?.headers["X-Program"], result.ok, result.after.isActive], [
        "https://api.blackzapbh.com.br/products/P1",
        { isActive: false },
        "NATAL_BH",
        true,
        false,
      ]);
    });
  });

  describe("uploadPicture", () => {
    it("copies the photo to the address the portal signs and returns its public address", async () => {
      const { blackzap, calls } = load((call) => {
        if (call.url.startsWith("https://cdn.example/")) return { body: "jpeg-bytes" };
        if (call.url.endsWith("/uploads/presigned-url"))
          return { body: { uploadUrl: "https://s3.example/put?sig=1", fileUrl: "https://bucket.example/products/foto.jpg" } };
        return { body: "" };
      });

      const address = await blackzap.uploadPicture("https://cdn.example/foto.jpg", "foto.jpg");

      const upload = calls.find((call) => call.method === "PUT");
      assert.deepEqual([upload?.url, address], [
        "https://s3.example/put?sig=1",
        "https://blackzap-app-assets-production-2e36.s3.sa-east-1.amazonaws.com/products/foto.jpg",
      ]);
    });
  });

  describe("setPicture", () => {
    const signed = { uploadUrl: "https://upload.example/x", fileUrl: "https://files.example/stores/S1/new.jpg" };

    /** @param {{keeps?: boolean}} [options] whether the portal keeps the photo sent */
    function portal({ keeps = true } = {}) {
      let current = { ...product, images: ["https://assets.example/old.jpg", "https://assets.example/back.jpg"] };
      return load((call) => {
        if (call.url.endsWith("/uploads/presigned-url")) return { body: signed };
        if (call.url.endsWith("/products/P1") && call.method === "PUT" && keeps) current = { ...current, .../** @type {any} */ (call.body) };
        return { body: { products: [current] } };
      });
    }

    it("replaces the main photo and keeps the others and the offer off", async () => {
      const { blackzap } = portal();

      const result = await blackzap.setPicture("P1", "https://cdn.example/new.jpg", "new.jpg");

      assert.match(result.after.images[0], /\/stores\/S1\/new\.jpg$/);
      assert.deepEqual([result.ok, result.after.images[1], result.after.isActive], [true, "https://assets.example/back.jpg", false]);
    });

    describe("when the portal keeps the old photo", () => {
      it("returns not ok", async () => {
        const { blackzap } = portal({ keeps: false });

        const result = await blackzap.setPicture("P1", "https://cdn.example/new.jpg", "new.jpg");

        assert.equal(result.ok, false);
      });
    });
  });
});
