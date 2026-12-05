// @ts-check
// Runs inside the Mercado Pago products panel, with the person's session.
// Send this file once per page; it installs `window.mpCatalog`. Then call, for example:
//   await mpCatalog.updateVariant("MLB123", { picture_id: "668468-MLB1" })
// It calls the panel's own endpoints from the page and never reads the session cookie.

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

  /** @type {any} */ (window).mpCatalog = {
    getVariant,
    listAll,
    findBySku,
    uploadPictureFromUrl,
    updateVariant,
    createWithVariations,
  };
})();
