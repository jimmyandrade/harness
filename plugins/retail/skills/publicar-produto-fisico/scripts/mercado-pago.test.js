// @ts-check
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./mercado-pago.js", import.meta.url), "utf8");

/** Objects made inside the vm have its prototypes, so compare them as plain JSON. */
const plain = (/** @type {unknown} */ value) => JSON.parse(JSON.stringify(value));

/**
 * Loads mercado-pago.js the way the browser does, as a plain script, with a fake fetch.
 * @param {(url: string, init?: RequestInit) => {status?: number, body?: unknown}} route
 */
function load(route) {
  /** @type {{url: string, method: string, body: unknown}[]} */
  const calls = [];
  const fetch = async (/** @type {string} */ url, /** @type {RequestInit} */ init = {}) => {
    const method = init.method ?? "GET";
    const body = typeof init.body === "string" ? JSON.parse(init.body) : init.body;
    calls.push({ url, method, body });
    const { status = 200, body: payload = {} } = route(url, init);
    const text = typeof payload === "string" ? payload : JSON.stringify(payload);
    return new Response(text, { status });
  };
  const window = { fetch };
  vm.runInNewContext(source, { window, FormData, File, Blob, Response, JSON, Error, Object, Array, Promise });
  const scope = /** @type {any} */ (window);
  return { catalog: scope.mpCatalog, adapter: scope.productAdapters["mercado-pago"], calls };
}

const paused = {
  id: "MLB1",
  title: "Short P",
  price: 160,
  description: "Texto",
  picture_id: "OLD",
  sku: "SHO-1-P",
  quantity: 0,
  unit_measure: "un",
  status: "paused",
};

test("a photo-only update keeps the SKU and the quantity it read", async () => {
  let current = { ...paused };
  const { catalog, calls } = load((url, init) => {
    if (init?.method === "PUT") {
      const sent = JSON.parse(String(init.body));
      current = { ...current, ...sent, status: sent.quantity === undefined ? "active" : current.status };
      if (sent.quantity === undefined) current.quantity = null;
    }
    return { body: current };
  });

  const result = await catalog.updateVariant("MLB1", { picture_id: "NEW" });

  const put = calls.find((call) => call.method === "PUT");
  assert.equal(put?.url, "/products/api/products/MLB1");
  assert.deepEqual(put?.body, {
    title: "Short P",
    price: 160,
    description: "Texto",
    sku: "SHO-1-P",
    unit_measure: "un",
    picture_id: "NEW",
    quantity: 0,
  });
  assert.deepEqual(plain(result.changed), { picture_id: ["OLD", "NEW"] });
  assert.deepEqual(plain(result.unexpected), {});
});

test("an update reports a field the catalog changed by itself", async () => {
  let reads = 0;
  const { catalog } = load((url, init) => {
    if (init?.method === "PUT") return { body: {} };
    reads += 1;
    return { body: reads === 1 ? paused : { ...paused, sku: null } };
  });

  const result = await catalog.updateVariant("MLB1", { price: 170 });

  assert.deepEqual(plain(result.unexpected), { sku: ["SHO-1-P", null], price: [170, 160] });
});

test("listAll reads every page of the list", async () => {
  const { catalog, calls } = load((url, init) => {
    const page = JSON.parse(String(init?.body)).pagination?.page ?? 1;
    return { body: { products: [{ id: `MLB${page}` }], pagination: { page, quantity_pages: 3 } } };
  });

  const products = await catalog.listAll();

  assert.deepEqual(plain(products).map((/** @type {{id: string}} */ p) => p.id), ["MLB1", "MLB2", "MLB3"]);
  assert.deepEqual(calls.map((call) => call.body), [{}, { pagination: { page: 2 } }, { pagination: { page: 3 } }]);
});

test("findBySku returns every variant with that SKU", async () => {
  const { catalog } = load(() => ({
    body: { products: [{ id: "A", sku: "X" }, { id: "B", sku: "Y" }], pagination: { page: 1, quantity_pages: 1 } },
  }));

  assert.deepEqual(plain(await catalog.findBySku("Y")), [{ id: "B", sku: "Y" }]);
});

test("createWithVariations reads the status of the body, not the 201", async () => {
  const { catalog } = load(() => ({ status: 201, body: { status: "ERROR", cause: "NO_MAPPED_ERROR" } }));

  const result = await catalog.createWithVariations({ title: "Short" });

  assert.equal(result.ok, false);
  assert.equal(result.response.cause, "NO_MAPPED_ERROR");
});

test("uploadPictureFromUrl copies the photo and returns its id", async () => {
  const { catalog, calls } = load((url) =>
    url.startsWith("https://") ? { body: "jpeg-bytes" } : { body: { id: "668468-MLB1" } },
  );

  const id = await catalog.uploadPictureFromUrl("https://cdn.example/photo.jpg", "photo.jpg");

  assert.equal(id, "668468-MLB1");
  const upload = calls.find((call) => call.method === "POST");
  assert.equal(upload?.url, "/products/api/file-upload");
  assert.ok(upload?.body instanceof FormData);
});

test("deactivate pauses the variant by the panel's status action and reads it again", async () => {
  let current = { ...paused, quantity: 2, status: "active" };
  const { adapter, calls } = load((url, init) => {
    if (init?.method === "PATCH") current = { ...current, status: JSON.parse(String(init.body)).status, sub_status: ["paused_by_seller"] };
    return { body: current };
  });

  const result = await adapter.deactivate("MLB1");

  const patch = calls.find((call) => call.method === "PATCH");
  assert.deepEqual([patch?.url, patch?.body, result.ok, result.after.status], [
    "/products/list/api/single-actions/products/MLB1/status",
    { status: "paused" },
    true,
    "paused",
  ]);
});

test("an HTTP error stops with the status and the answer", async () => {
  const { catalog } = load(() => ({ status: 422, body: { error: "Invalid values in body object." } }));

  await assert.rejects(catalog.getVariant("MLB1"), /422.*Invalid values/);
});

/**
 * A catalog with these variants, whose uploads answer a new picture id each time.
 * @param {Record<string, any>[]} variants
 * @param {{turnsOn?: boolean}} [options] whether a write turns a paused variant on, which the adapter must report
 */
function catalogWith(variants, { turnsOn = false } = {}) {
  const items = new Map(variants.map((variant) => [variant.id, { ...variant }]));
  let uploads = 0;
  return load((url, init) => {
    if (url.startsWith("https://")) return { body: "jpeg-bytes" };
    if (url.endsWith("/file-upload")) return { body: { id: `PIC${(uploads += 1)}` } };
    if (url.endsWith("/list/v1")) {
      // The list answers the family as text and the photo as an address; the variant answers a number and an id.
      const products = [...items.values()].map(({ picture_id, family_id, ...item }) => ({
        ...item,
        family_id: String(family_id),
        thumbnail_url: picture_id ? `https://img/${picture_id}` : undefined,
      }));
      return { body: { products, pagination: { quantity_pages: 1 } } };
    }
    const id = String(url.split("/").pop());
    if (init?.method === "PUT") items.set(id, { ...items.get(id), ...JSON.parse(String(init.body)), ...(turnsOn ? { status: "active" } : {}) });
    return { body: items.get(id) };
  });
}

const size = (/** @type {string} */ value) => [{ id: "SIZE", value_name: value }];
const family = [
  { ...paused, id: "MLB1", family_id: 7, attributes: size("P"), status: "active", quantity: 1 },
  { ...paused, id: "MLB2", family_id: 7, attributes: size("M"), picture_id: undefined },
  { ...paused, id: "MLB3", family_id: 8, attributes: size("G"), picture_id: undefined },
];

test("setPicture copies the photo to the variant and keeps it paused", async () => {
  const { adapter } = catalogWith(family);

  const result = await adapter.setPicture("MLB2", "https://cdn.example/photo.jpg", "photo.jpg");

  assert.deepEqual([result.ok, result.after.picture_id, result.after.status], [true, "PIC1", "paused"]);
});

test("setPicture returns not ok when the catalog turns the variant on", async () => {
  const { adapter } = catalogWith(family, { turnsOn: true });

  const result = await adapter.setPicture("MLB2", "https://cdn.example/photo.jpg", "photo.jpg");

  assert.equal(result.ok, false);
});

test("fillPictures gives the photo only to the variants of the same product that lack it", async () => {
  const { adapter, calls } = catalogWith(family);

  const results = await adapter.fillPictures("MLB1", "https://cdn.example/photo.jpg", "photo.jpg");

  assert.deepEqual(plain(results).map((/** @type {any} */ result) => [result.after.id, result.ok]), [["MLB2", true]]);
  assert.deepEqual(calls.filter((call) => call.method === "PUT").map((call) => call.url), ["/products/api/products/MLB2"]);
});

test("fillPictures refuses a product whose variants differ in more than the size", async () => {
  const color = { id: "COLOR", value_name: "Azul" };
  const { adapter, calls } = catalogWith(family.map((item) => ({ ...item, attributes: [...item.attributes, color] })));

  await assert.rejects(adapter.fillPictures("MLB1", "https://cdn.example/photo.jpg", "photo.jpg"), /COLOR.*setPicture/);
  assert.equal(calls.some((call) => call.method === "PUT"), false);
});

test("missingPictures lists every variant of the catalog without a photo", async () => {
  const { adapter } = catalogWith(family);

  const missing = await adapter.missingPictures();

  assert.deepEqual(plain(missing).map((/** @type {any} */ item) => item.id), ["MLB2", "MLB3"]);
});
