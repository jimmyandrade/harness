// @ts-check
// The BlackZAP adapter of the port in port.js: the merchant portal of a retail association, which sells by
// campaign through a WhatsApp bot. It calls the portal's REST API with no browser.
//
// From the command line, with the token in the environment and never in the arguments:
//   BLACKZAP_TOKEN=... BLACKZAP_PROGRAM=<campaign code> node blackzap.js <operation> <arguments...>
// BLACKZAP_STORE is optional: without it, the store comes from the user of the token. Arguments that are
// objects go as JSON. In the portal page, `productAdapters.blackzap.configure({ program })` uses the session
// token the page already holds, and the agent never reads it.

/**
 * Endpoints of the API, found in the portal's own script, all with `Authorization: Bearer <token>`:
 * - log in: `POST /login` with `{ email, password }`, answers `{ token }`; the person logs in, never the agent
 * - the user of the token: `GET /me`, with `user.storeId`
 * - campaigns: `GET /programs`; the products of one campaign: `GET /stores/{storeId}/products`
 *   with the header `X-Program: <code>`, such as `NATAL_BH`
 * - create: `POST /stores/{storeId}/products` with one product, or `{ products: [...] }` for several
 * - edit and activate: `PUT /products/{id}` with only the fields that change, such as `{ isActive: true }`,
 *   and the `X-Program` of the campaign; a product of a past campaign comes back off in the new one;
 *   a `subcategory` goes with its `category`, or the portal answers 400
 * - photo: `POST /uploads/presigned-url` with `{ fileName, contentType }`, answers `uploadUrl` and `fileUrl`;
 *   the file goes by `PUT` to `uploadUrl` with `requiredHeaders`, and the product keeps the public address
 *
 * The product has `name` (up to 120 characters), `priceWithTax` (the full price), `priceWithoutTax` (the
 * offer price), `taxPercent` (the discount), `category`, one `subcategory`, `description` and `images`.
 * The portal has no SKU and no stock.
 */

(() => {
  const scope = /** @type {any} */ (typeof window !== "undefined" ? window : globalThis);
  const API = "https://api.blackzapbh.com.br";
  /** The public origin the portal gives to an uploaded file. */
  const ASSETS = "https://blackzap-app-assets-production-2e36.s3.sa-east-1.amazonaws.com";
  const NAME_LIMIT = 120;
  const CHECKED_FIELDS = ["title", "price", "offerPrice", "discountPercent", "category", "subcategory", "isActive"];
  /** The names of the port, and the names of the portal. */
  const FIELD_NAMES = {
    title: "name",
    price: "priceWithTax",
    offerPrice: "priceWithoutTax",
    discountPercent: "taxPercent",
    category: "category",
    subcategory: "subcategory",
    description: "description",
    images: "images",
    isActive: "isActive",
  };

  /** @type {{token?: string, program?: string, storeId?: string}} */
  let config = {};

  // Unbound, the browser's fetch throws "Illegal invocation".
  const fetch = scope.fetch.bind(scope);

  /** The token of the configuration, of the environment, or of the portal page's own session. */
  function token() {
    return config.token ?? scope.process?.env?.BLACKZAP_TOKEN ?? scope.localStorage?.getItem?.("@cdl:token") ?? null;
  }

  function program() {
    const code = config.program ?? scope.process?.env?.BLACKZAP_PROGRAM;
    if (!code) throw new Error("No campaign: pass the campaign code, such as NATAL_BH, read in the sales channels database.");
    return code;
  }

  /**
   * @param {string} path
   * @param {RequestInit & {withProgram?: boolean}} [init]
   */
  async function call(path, init = {}) {
    const { withProgram = true, ...rest } = init;
    /** @type {Record<string, string>} */
    const headers = { "content-type": "application/json" };
    const bearer = token();
    if (bearer) headers.Authorization = `Bearer ${bearer}`;
    if (withProgram) headers["X-Program"] = program();
    const response = await fetch(`${API}${path}`, { ...rest, headers });
    const text = await response.text();
    // The answer is the portal's, never the request, so the token stays out of the error.
    if (!response.ok) throw new Error(`${rest.method ?? "GET"} ${path} answered ${response.status}: ${text.slice(0, 300)}`);
    return text ? JSON.parse(text) : null;
  }

  async function storeId() {
    if (config.storeId ?? scope.process?.env?.BLACKZAP_STORE) return config.storeId ?? scope.process.env.BLACKZAP_STORE;
    const me = await call("/me", { withProgram: false });
    const id = me?.user?.storeId;
    if (!id) throw new Error("The user of the token has no store.");
    config.storeId = id;
    return id;
  }

  /** @param {any} product */
  function toItem(product) {
    return {
      id: product.id,
      title: product.name,
      price: product.priceWithTax,
      offerPrice: product.priceWithoutTax,
      discountPercent: product.taxPercent,
      category: product.category,
      subcategory: product.subcategory,
      isActive: product.isActive !== false,
      images: product.images ?? [],
      sku: null,
      quantity: null,
    };
  }

  /**
   * The fields of the port in the names of the portal, leaving out the ones not given.
   * @param {Record<string, unknown>} changes
   */
  function toPortal(changes) {
    /** @type {Record<string, unknown>} */
    const body = {};
    for (const [field, value] of Object.entries(changes)) {
      const name = /** @type {Record<string, string>} */ (FIELD_NAMES)[field];
      if (!name || value === undefined) continue;
      body[name] = field === "title" ? String(value).trim().slice(0, NAME_LIMIT) : value;
    }
    return body;
  }

  /** Every product of the store in the campaign. */
  async function list() {
    const answer = await call(`/stores/${await storeId()}/products`);
    return (Array.isArray(answer) ? answer : answer?.products ?? []).map(toItem);
  }

  /** @param {string} id */
  async function read(id) {
    const item = (await list()).find((product) => product.id === id);
    if (!item) throw new Error(`Product ${id} is not in the store in this campaign.`);
    return item;
  }

  /** @param {string} text */
  const fold = (text) => String(text ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/\s+/g, " ").trim();

  /**
   * The products with this name, whatever the case and the accents. The portal has no SKU to find by.
   * @param {string} name
   */
  async function findByName(name) {
    return (await list()).filter((item) => fold(item.title) === fold(name));
  }

  /**
   * @param {Record<string, unknown>} product in the names of the port
   */
  async function create(product) {
    const body = { description: "", images: [], ...toPortal(product) };
    // Keep the order of the portal's own form.
    const ordered = Object.fromEntries(
      ["name", "priceWithTax", "priceWithoutTax", "taxPercent", "description", "category", "subcategory", "images"]
        .filter((key) => key in body)
        .map((key) => [key, /** @type {Record<string, unknown>} */ (body)[key]]),
    );
    const response = await call(`/stores/${await storeId()}/products`, { method: "POST", body: JSON.stringify(ordered) });
    const created = Array.isArray(response) ? response[0] : response?.products?.[0] ?? response?.product ?? response;
    return { ok: Boolean(created?.id), id: created?.id ?? null, response };
  }

  /**
   * Reads the product, sends only the changes, and reads it again.
   * @param {string} id
   * @param {Record<string, unknown>} changes in the names of the port
   */
  async function update(id, changes) {
    const before = await read(id);
    const body = toPortal(changes);
    // The portal answers 400 to a subcategory sent without its category.
    if ("subcategory" in body && !("category" in body)) body.category = before.category;
    await call(`/products/${id}`, { method: "PUT", body: JSON.stringify(body) });
    const after = await read(id);
    /** @type {Record<string, [unknown, unknown]>} */
    const changed = {};
    /** @type {Record<string, [unknown, unknown]>} */
    const unexpected = {};
    for (const field of CHECKED_FIELDS) {
      const old = /** @type {any} */ (before)[field];
      const now = /** @type {any} */ (after)[field];
      const expected = field in changes ? changes[field] : old;
      if (now !== old) changed[field] = [old, now];
      if (now !== expected) unexpected[field] = [expected, now];
    }
    return { before, after, changed, unexpected };
  }

  /**
   * Turns the product on, or off, in the campaign of the configuration.
   * @param {string} id
   * @param {boolean} [on]
   */
  function activate(id, on = true) {
    return update(id, { isActive: on });
  }

  /**
   * Turns the product off in the campaign of the configuration. It stays in the store, to turn on again.
   * @param {string} id
   */
  async function deactivate(id) {
    const { before, after } = await activate(id, false);
    return { before, after, ok: after.isActive === false };
  }

  /**
   * Copies a photo from its source to the storage the portal signs.
   * @param {string} url
   * @param {string} name
   * @returns {Promise<string>} the public address to keep in `images`
   */
  async function uploadPicture(url, name) {
    const source = await fetch(url);
    if (!source.ok) throw new Error(`GET ${url} answered ${source.status}`);
    const blob = await source.blob();
    const contentType = blob.type || "image/jpeg";
    const signed = await call("/uploads/presigned-url", {
      method: "POST",
      withProgram: false,
      body: JSON.stringify({ fileName: name, contentType }),
    });
    const target = signed.uploadUrl ?? signed.signedUrl;
    if (!target) throw new Error("The portal signed no upload address.");
    const sent = await fetch(target, { method: "PUT", headers: signed.requiredHeaders ?? { "Content-Type": contentType }, body: blob });
    if (!sent.ok) throw new Error(`The upload answered ${sent.status}`);
    return `${ASSETS}${new URL(signed.fileUrl).pathname}`;
  }

  /**
   * Replaces the main photo of the product, keeps the others, and reads it again.
   * @param {string} id
   * @param {string} url
   * @param {string} name
   */
  async function setPicture(id, url, name) {
    const { images } = await read(id);
    const picture = await uploadPicture(url, name);
    const { before, after, unexpected } = await update(id, { images: [picture, ...images.slice(1)] });
    return { before, after, ok: after.images[0] === picture && Object.keys(unexpected).length === 0 };
  }

  /**
   * @param {string} id
   * @param {Record<string, unknown>} expected
   */
  async function verify(id, expected) {
    const item = await read(id);
    return { item, differences: scope.productPort.compareFields(expected, item) };
  }

  scope.productAdapters = scope.productAdapters ?? {};
  scope.productAdapters.blackzap = {
    unsupported: ["find"],
    configure: (/** @type {typeof config} */ next) => {
      config = { ...next };
    },
    list,
    read,
    findByName,
    create,
    update,
    activate,
    deactivate,
    uploadPicture,
    setPicture,
    verify,
  };

  /** The command line, when Node runs this file directly. */
  const node = scope.process;
  if (typeof window === "undefined" && node?.argv?.[1] && /blackzap\.js$/.test(node.argv[1])) {
    const fs = node.getBuiltinModule("node:fs");
    const path = node.getBuiltinModule("node:path");
    (0, eval)(fs.readFileSync(path.join(path.dirname(node.argv[1]), "port.js"), "utf8"));
    const [name, ...rest] = node.argv.slice(2);
    const operation = scope.productAdapters.blackzap[name];
    if (typeof operation !== "function" || name === "configure") {
      throw new Error("Use: node blackzap.js list|read|findByName|create|update|activate|deactivate|uploadPicture|setPicture|verify [arguments]");
    }
    const args = rest.map((/** @type {string} */ arg) => (/^[[{]/.test(arg) || arg === "true" || arg === "false" ? JSON.parse(arg) : arg));
    operation(...args).then(
      (/** @type {unknown} */ result) => node.stdout.write(`${JSON.stringify(result, null, 2)}\n`),
      (/** @type {Error} */ error) => {
        node.stderr.write(`${error.message}\n`);
        node.exitCode = 1;
      },
    );
  }
})();
