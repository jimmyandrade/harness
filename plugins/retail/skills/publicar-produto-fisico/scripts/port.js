// @ts-check
// The port every sales channel adapter follows. Send this file to the page before the adapter.
// It installs `window.productPort` and an empty `window.productAdapters` that each adapter fills.

(() => {
  /**
   * The operations of an adapter. One the channel does not have goes in the adapter's `unsupported`.
   * - `find(sku)`: every item of the channel with this SKU.
   * - `read(id)`: one item.
   * - `create(product)`: `{ ok, response }`.
   * - `update(id, changes)`: `{ before, after, changed, unexpected }`.
   * - `uploadPicture(url, name)`: the id of the picture copied from its source.
   * - `setPicture(id, url, name)`: gives the item its photo in one call, copied from its source, and reads it again.
   *   `{ before, after, ok }`, where `ok` says the photo is in the item and its status did not change.
   * - `verify(id, expected)`: `{ item, differences }`.
   * - `deactivate(id)`: takes the publication off the channel and keeps the item, to turn on again later.
   *   `{ before, after, ok }`, where `ok` says the item read again is off.
   */
  const OPERATIONS = ["find", "read", "create", "update", "uploadPicture", "setPicture", "verify", "deactivate"];

  /**
   * A SKU is valid when it has no accent or space, does not start or end with a hyphen,
   * and belongs to one variant of the registry only.
   * @param {string | null | undefined} sku
   * @param {string[]} [registrySkus] every SKU of the registry, to find the same SKU in another product
   */
  function isValidSku(sku, registrySkus = []) {
    if (!sku || !/^[A-Za-z0-9-]+$/.test(sku) || sku.startsWith("-") || sku.endsWith("-")) return false;
    return registrySkus.filter((other) => other === sku).length <= 1;
  }

  /**
   * Each field of the registry whose value in the channel differs, as `[registry, channel]`.
   * @param {Record<string, unknown>} registry
   * @param {Record<string, unknown>} channel
   */
  function compareFields(registry, channel) {
    /** @type {Record<string, [unknown, unknown]>} */
    const differences = {};
    for (const [field, value] of Object.entries(registry)) {
      if (channel[field] !== value) differences[field] = [value, channel[field]];
    }
    return differences;
  }

  /**
   * The brand a channel shows for a product, from the brands of its collection: the house first, then the
   * others, joined by " x ". A partner's collection sold by the house names only the partner; a collab names both.
   * @param {{name: string, house: boolean}[]} brands
   * @returns {string | null} null when the product has no brand, so the caller keeps the house brand
   */
  function brandName(brands) {
    if (!brands.length) return null;
    const ordered = [...brands.filter((brand) => brand.house), ...brands.filter((brand) => !brand.house)];
    return ordered.map((brand) => brand.name).join(" x ");
  }

  const scope = /** @type {any} */ (typeof window !== "undefined" ? window : globalThis);
  scope.productPort = { OPERATIONS, isValidSku, compareFields, brandName };
  scope.productAdapters = scope.productAdapters ?? {};
})();
