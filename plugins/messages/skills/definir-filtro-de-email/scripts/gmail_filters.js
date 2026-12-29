// @ts-check
// Runs inside Gmail in the browser. It only reads: the clicks that save a filter stay with the browser tool.
// Send this file once per page load through the browser tool's JavaScript call; it installs `window.gmailFilters`.
//   gmailFilters.list("example.com")   on #settings/filters: the filters whose criterion or label has the text
//   gmailFilters.formUrl({ from: "a@example.com OR b@example.com", hasnot: "subject:(token OR contrato)" })
//   gmailFilters.subjects()            on a search: the count label and the sender and subject of each visible row
// The settings page also lists every blocked address, so reading the whole page costs far more than this list.

(() => {
  const ACTIONS = /\s(?:Ações|Actions|Do this):\s*/;
  const MATCHES = /^(?:Resultados correspondentes|Correspondências|Matches):\s*/;
  const BUTTONS = /\s*(?:editar\s*excluir|edit\s*delete)$/i;

  /** @param {Element} element */
  const textOf = (element) => (/** @type {HTMLElement} */ (element).innerText ?? "").replace(/\s+/g, " ").trim();

  /** @param {string} text */
  const plain = (text) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

  /**
   * Reads the filters on the settings page. `loaded` is false while Gmail has not drawn any filter yet.
   * @param {string} [text]
   * @returns {{loaded: boolean, filters: {criterion: string, actions: string}[]}}
   */
  function list(text = "") {
    // An outer row holds the whole table, so only a row that starts as a filter counts.
    const rows = [...document.querySelectorAll("[role=main] tr")].filter((row) => !row.querySelector("tr")).map(textOf);
    const filters = rows.filter((row) => MATCHES.test(row)).map((row) => {
      const [criterion, actions = ""] = row.replace(MATCHES, "").replace(BUTTONS, "").split(ACTIONS);
      return { criterion, actions };
    });
    const wanted = plain(text);
    return { loaded: filters.length > 0, filters: filters.filter((filter) => plain(`${filter.criterion} ${filter.actions}`).includes(wanted)) };
  }

  /**
   * Returns the address that opens the form of a new filter already filled. It does not save the filter.
   * @param {{from?: string, to?: string, subject?: string, has?: string, hasnot?: string}} fields
   */
  function formUrl(fields) {
    const query = new URLSearchParams();
    for (const name of /** @type {const} */ (["from", "to", "subject", "has", "hasnot"])) {
      const value = fields[name];
      if (value) query.set(name, value);
    }
    query.set("sizeoperator", "s_sl");
    query.set("sizeunit", "s_smb");
    return `${location.origin}${location.pathname}#create-filter/${query}`;
  }

  /**
   * Reads the visible rows of a search, in pieces short enough for the browser tool not to cut them.
   * @returns {{count: string, rows: {sender: string, subject: string}[]}}
   */
  function subjects() {
    const visible = (/** @type {Element} */ element) => /** @type {HTMLElement} */ (element).offsetParent !== null;
    const label = [...document.querySelectorAll(".Dj")].filter(visible).map(textOf).find(Boolean) ?? "";
    const rows = [...document.querySelectorAll("tr.zA")].filter(visible).map((row) => ({
      sender: row.querySelector("[email]")?.getAttribute("email") ?? "",
      subject: textOf(row.querySelector(".bog") ?? row),
    }));
    return { count: label, rows };
  }

  /** @type {any} */ (globalThis).gmailFilters = { list, formUrl, subjects };
})();
