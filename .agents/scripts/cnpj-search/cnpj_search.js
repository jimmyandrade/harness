// @ts-check
// Runs inside the search page of a CNPJ site, after the browser passed the site's check.
// The browser is the last resort: the skill tries a connector, a command line and the name-search APIs first.
// Send this file once per page through the browser tool's JavaScript call; it installs `window.cnpjSearch`.
//   await cnpjSearch.search("https://cnpj.biz/procura/{termo}", "nerd pop", { uf: "MG" })
// It works on any site that lists companies with the formatted CNPJ (00.000.000/0000-00) in each result:
// it reads the CNPJ and the text around it, and follows the link to the next page.
// Confirm each CNPJ by number with a lookup API before using it: the text of a listing is not the registry.

(() => {
  // Unbound, the browser's fetch throws "Illegal invocation".
  const fetch = globalThis.fetch.bind(globalThis);
  const CNPJ = /\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}/;
  const NEXT = /próxima|proxima|next|seguinte|›|»/i;
  const CHECK_PAGE = /Verificando se sua conexão é segura|Just a moment|challenge-platform/i;

  /** @param {string} html */
  function textOf(html) {
    return html
      .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&amp;/g, "&")
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&nbsp;/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  /**
   * Reads one result page: each link or block that holds a formatted CNPJ is one company.
   * @param {string} html
   * @returns {{companies: {cnpj: string, text: string}[], next: string | null}}
   */
  function parsePage(html) {
    /** @type {Map<string, string>} */
    const found = new Map();
    // One pass per tag, so an outer block of one tag does not hide the results of another tag inside it.
    const matches = ["a", "li", "tr", "article", "div"].flatMap((tag) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`, "gi"))]);
    for (const match of matches) {
      const text = textOf(match[1]);
      const cnpj = text.match(CNPJ);
      // The smallest block around a CNPJ is the result; a larger one holds several.
      if (!cnpj || (text.match(new RegExp(CNPJ.source, "g")) ?? []).length > 1) continue;
      const digits = cnpj[0].replace(/\D/g, "");
      if (!found.has(digits) || text.length < /** @type {string} */ (found.get(digits)).length) found.set(digits, text);
    }
    let next = null;
    for (const match of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
      const href = match[1].match(/href="([^"]+)"/);
      if (href && (/rel="next"/.test(match[1]) || NEXT.test(textOf(match[2])))) next = href[1].replace(/&amp;/g, "&");
    }
    return { companies: [...found].map(([cnpj, text]) => ({ cnpj, text })), next };
  }

  /**
   * Searches a name on the site and follows the pages.
   * @param {string} urlTemplate a search address with {termo}, from the skill's parameter
   * @param {string} term
   * @param {{uf?: string, maxPages?: number}} [options] uf keeps the results whose text names the state
   */
  async function search(urlTemplate, term, { uf, maxPages = 20 } = {}) {
    /** @type {string | null} */
    let url = urlTemplate.replace("{termo}", encodeURIComponent(term));
    const companies = [];
    let pages = 0;
    let blocked = false;
    while (url && pages < maxPages) {
      const response = await fetch(url, { credentials: "include" });
      const html = response.ok ? await response.text() : "";
      // The site's check page has no results: the person's browser has to pass it first.
      if (!response.ok || CHECK_PAGE.test(html)) {
        blocked = true;
        break;
      }
      const page = parsePage(html);
      pages++;
      companies.push(...page.companies);
      url = page.companies.length ? page.next : null;
    }
    const inState = uf ? companies.filter((company) => new RegExp(`(^|[^A-Za-z])${uf}([^A-Za-z]|$)`).test(company.text)) : companies;
    return { term, pages, complete: !url && !blocked, blocked, total: companies.length, inState };
  }

  /** @type {any} */ (globalThis).cnpjSearch = { search, parsePage };
})();
