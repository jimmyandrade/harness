// @ts-check
// The Mercado Pago adapter of the port in port.js. Runs inside the products panel, with the person's session.
// Send port.js and then this file once per page; it registers `productAdapters["mercado-pago"]`. Then call, for example:
//   await productAdapters["mercado-pago"].update("MLB123", { picture_id: "668468-MLB1" })
// It calls the panel's own endpoints from the page and never reads the session cookie.

/**
 * Endpoints of the panel, all on its own domain and authorized by the session:
 * - read a variant: `GET /products/api/products/{id}`
 * - update it: `PUT /products/api/products/{id}`; a field left out of the body is erased
 * - list: `POST /products/list/api/list/v1`, 50 items a page, `{"pagination":{"page":2}}` for the next ones
 * - create with variations: `POST /products/api/variations`, with `title`, `unit_measure` `un`,
 *   `attributes` `[{"id":"SIZE"}]`, `description`, `picture_id`, and `variations` with `price`, `quantity`,
 *   `sku` and `attributes` `[{"id":"SIZE","value_name":"M"}]`; it answers 201 even when it fails
 * - upload a photo: `POST /products/api/file-upload`, multipart with the field `file`, answers the id
 * - delete: `DELETE /products/list/api/single-actions/products/{id}/delete`, answers 202 and ends in seconds
 * - pause and turn on again: `PATCH /products/list/api/single-actions/products/{id}/status` with
 *   `{"status":"paused"}` or `{"status":"active"}`; a paused variant keeps its stock and has `paused_by_seller`
 *   in `sub_status`, which tells it from one without stock
 *
 * Each item of the list is a variant: `type`, `attributes` with the size, `family_id`, `family_name`.
 * The name and the description belong to the family: the variant PUT accepts them and keeps the old ones,
 * and the family screen, which blocks eval and reloads the page, is the only way to change them.
 * The variant screen, `/products/variations/{id}`, blocks eval too: load the adapter from `/products/list`.
 * A new variation in an existing product goes through the screen too, whose price field takes typed input only.
 * Each creation takes a few seconds, so write in batches of about 10 and list again at the end.
 */

(() => {
  /**
   * @typedef {{
   *   id: string, title?: string, price?: number, description?: string, picture_id?: string,
   *   sku?: string | null, quantity?: number | null, unit_measure?: string, status?: string,
   *   sub_status?: string[], family_id?: number, family_name?: string, type?: string
   * }} Variant
   * @typedef {Record<string, [unknown, unknown]>} FieldChanges
   */

  /** Fields a PUT must carry: one left out is erased, and a missing quantity turns stock control off. */
  const KEPT_FIELDS = ["title", "price", "description", "sku", "unit_measure", "picture_id", "quantity"];
  /** Fields read again after an update and compared with what was sent. */
  const CHECKED_FIELDS = ["title", "price", "sku", "quantity", "status", "picture_id"];

  // Unbound, the browser's fetch throws "Illegal invocation".
  const fetch = window.fetch.bind(window);

  /**
   * @param {string} url
   * @param {RequestInit} [init]
   * @returns {Promise<any>}
   */
  async function call(url, init) {
    const response = await fetch(url, { credentials: "include", ...init });
    const text = await response.text();
    if (!response.ok) throw new Error(`${init?.method ?? "GET"} ${url} answered ${response.status}: ${text.slice(0, 300)}`);
    return text ? JSON.parse(text) : null;
  }

  /** @param {unknown} body */
  function json(body) {
    return { headers: { "content-type": "application/json" }, body: JSON.stringify(body) };
  }

  /**
   * @param {string} id
   * @returns {Promise<Variant>}
   */
  function getVariant(id) {
    return call(`/products/api/products/${id}`);
  }

  /**
   * Every variant of the catalog. The list answers 50 items per page.
   * @returns {Promise<Variant[]>}
   */
  async function listAll() {
    const url = "/products/list/api/list/v1";
    const first = await call(url, { method: "POST", ...json({}) });
    const products = [...first.products];
    const pages = first.pagination?.quantity_pages ?? 1;
    for (let page = 2; page <= pages; page += 1) {
      const next = await call(url, { method: "POST", ...json({ pagination: { page } }) });
      products.push(...next.products);
    }
    return products;
  }

  /**
   * Every variant with this SKU. More than one means a conflict in the product registry.
   * @param {string} sku
   */
  async function findBySku(sku) {
    return (await listAll()).filter((variant) => variant.sku === sku);
  }

  /**
   * Copies a photo from its source, such as the online store, into the catalog.
   * @param {string} url
   * @param {string} name
   * @returns {Promise<string>} the picture id to send as `picture_id`
   */
  async function uploadPictureFromUrl(url, name) {
    const source = await fetch(url);
    if (!source.ok) throw new Error(`GET ${url} answered ${source.status}`);
    const blob = await source.blob();
    const form = new FormData();
    form.append("file", new File([blob], name, { type: blob.type || "image/jpeg" }));
    const answer = await call("/products/api/file-upload", { method: "POST", body: form });
    return answer.id;
  }

  /**
   * Reads the variant, sends the whole body with the changes, and reads it again.
   * @param {string} id
   * @param {Partial<Variant>} changes
   * @returns {Promise<{before: Variant, after: Variant, changed: FieldChanges, unexpected: FieldChanges}>}
   */
  async function updateVariant(id, changes) {
    const before = await getVariant(id);
    /** @type {Record<string, unknown>} */
    const body = {};
    for (const field of KEPT_FIELDS) {
      const value = /** @type {Record<string, unknown>} */ (before)[field];
      if (value !== undefined && value !== null) body[field] = value;
    }
    Object.assign(body, changes);
    await call(`/products/api/products/${id}`, { method: "PUT", ...json(body) });
    const after = await getVariant(id);

    /** @type {FieldChanges} */
    const changed = {};
    /** @type {FieldChanges} */
    const unexpected = {};
    for (const field of CHECKED_FIELDS) {
      const old = /** @type {Record<string, unknown>} */ (before)[field];
      const now = /** @type {Record<string, unknown>} */ (after)[field];
      const expected = field in body ? body[field] : old;
      if (now !== old) changed[field] = [old, now];
      // The status follows the stock, so a change of it alone is not a surprise.
      if (field !== "status" && now !== expected) unexpected[field] = [expected, now];
    }
    return { before, after, changed, unexpected };
  }

  /**
   * Creates a product with variations. The panel answers 201 even when it fails.
   * @param {Record<string, unknown>} product
   * @returns {Promise<{ok: boolean, response: any}>}
   */
  async function createWithVariations(product) {
    const response = await call("/products/api/variations", { method: "POST", ...json(product) });
    return { ok: response?.status === "SUCCESS", response };
  }

  /**
   * Pauses the variant, the panel's own action, and reads it again. It keeps the stock, to turn on again.
   * @param {string} id
   */
  async function pause(id) {
    const before = await getVariant(id);
    await call(`/products/list/api/single-actions/products/${id}/status`, { method: "PATCH", ...json({ status: "paused" }) });
    const after = await getVariant(id);
    return { before, after, ok: after.status === "paused" };
  }

  /**
   * Reads the variant and compares it with what the registry says, field by field.
   * @param {string} id
   * @param {Record<string, unknown>} expected
   */
  async function verify(id, expected) {
    const item = await getVariant(id);
    const differences = scope.productPort.compareFields(expected, item);
    return { item, differences };
  }

  const scope = /** @type {any} */ (window);
  scope.mpCatalog = {
    getVariant,
    listAll,
    findBySku,
    uploadPictureFromUrl,
    updateVariant,
    createWithVariations,
    pause,
  };
  scope.productAdapters = scope.productAdapters ?? {};
  scope.productAdapters["mercado-pago"] = {
    unsupported: [],
    find: findBySku,
    read: getVariant,
    create: createWithVariations,
    update: updateVariant,
    uploadPicture: uploadPictureFromUrl,
    verify,
    deactivate: pause,
  };
})();
