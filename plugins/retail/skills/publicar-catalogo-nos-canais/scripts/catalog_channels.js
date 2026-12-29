// @ts-check
// Runs in the Shopify admin product list, already signed in, with the sales channels column on.
// Send this file once per page load through the browser tool's JavaScript call; it installs `globalThis.catalogChannels`.
//   catalogChannels.read()                      // the rows on screen; the list shows 50 per page
//   catalogChannels.lots(rows, 7)               // 7 is how many sales channels the store has
//   catalogChannels.publishAddress(store, ids)  // opens "Include in sales channels" for exactly these products
//   catalogChannels.tagAddress(store, ids)      // opens "Add tags" for exactly these products
// It only reads and builds addresses: the channels, the tags, and the save are chosen on the screen.

(() => {
  /** @typedef {{ name: string, status: string | null, stock: number | null, channels: number | null, id?: string | null }} Row */

  const ROW = /^Selecionar (?!todos os )(.+)$/;
  const STOCK = /(-?\d[\d.]*) em estoque/;

  /** @param {string} text @returns {Row[]} */
  function parse(text) {
    /** @type {{ name: string, cells: string[] }[]} */
    const blocks = [];
    for (const line of text.split("\n").map((value) => value.trim()).filter(Boolean)) {
      const row = line.match(ROW);
      if (row) blocks.push({ name: row[1], cells: [] });
      else blocks.at(-1)?.cells.push(line);
    }
    return blocks.map(({ name, cells }) => {
      const at = cells.findIndex((cell) => STOCK.test(cell));
      const stock = at < 0 ? null : Number(/** @type {RegExpMatchArray} */ (cells[at].match(STOCK))[1].replaceAll(".", ""));
      const channels = at < 0 ? undefined : cells.slice(at + 1).find((cell) => /^\d+$/.test(cell));
      return { name, status: cells[1] ?? null, stock, channels: channels === undefined ? null : Number(channels) };
    });
  }

  /** The admin keeps part of the list in shadow roots. @param {any} root @param {any[]} found @returns {any[]} */
  function links(root, found = []) {
    for (const element of root.querySelectorAll("*")) {
      if (/\/products\/\d+/.test(element.getAttribute("href") ?? "")) found.push(element);
      if (element.shadowRoot) links(element.shadowRoot, found);
    }
    return found;
  }

  function read() {
    /** @type {Map<string, Set<string>>} */
    const ids = new Map();
    for (const link of links(document)) {
      const name = (link.innerText ?? "").trim();
      const id = link.getAttribute("href").match(/\/products\/(\d+)/)[1];
      if (name) ids.set(name, (ids.get(name) ?? new Set()).add(id));
    }
    const text = /** @type {HTMLElement} */ (document.querySelector("main")).innerText;
    // Two products with the same name get no id, so neither is changed by mistake.
    return parse(text).map((row) => ({ ...row, id: ids.get(row.name)?.size === 1 ? [...(ids.get(row.name) ?? [])][0] : null }));
  }

  /** @param {Row[]} rows @param {number} total */
  function lots(rows, total) {
    const known = rows.filter((row) => row.channels !== null && row.stock !== null);
    const missing = known.filter((row) => Number(row.channels) < total);
    const active = missing.filter((row) => row.status === "Ativo");
    return {
      inStock: active.filter((row) => Number(row.stock) > 0),
      outOfStock: active.filter((row) => Number(row.stock) <= 0),
      notActive: missing.filter((row) => row.status !== "Ativo"),
      unread: rows.filter((row) => !known.includes(row)),
    };
  }

  /** @param {string[]} ids */
  function selection(ids) {
    if (!ids.length || !ids.every((id) => /^\d+$/.test(id))) throw new Error("Give at least one product id, digits only.");
    return `selectedProductIds=${encodeURIComponent(ids.join(","))}`;
  }

  /** @param {string} store */
  const products = (store) => `https://admin.shopify.com/store/${store}/products`;

  /** @type {any} */ (globalThis).catalogChannels = {
    parse,
    read,
    lots,
    publishAddress: (/** @type {string} */ store, /** @type {string[]} */ ids) => `${products(store)}/sales-channels/publish?includesBundle=false&${selection(ids)}`,
    tagAddress: (/** @type {string} */ store, /** @type {string[]} */ ids) => `${products(store)}/tags/addtags?${selection(ids)}`,
  };
})();
