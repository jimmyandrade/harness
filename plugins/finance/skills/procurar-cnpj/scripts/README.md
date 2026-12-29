# cnpj-search

Installs `cnpjSearch` in the search page of a CNPJ site, so a skill that needs the CNPJ of a company or the MEI of a person searches by name without writing new code on each run, as ADR 0034 asks.

The browser is the last resort. The skill first tries a connector or a command line for CNPJ, then the name-search APIs of its parameter `APIs de busca de CNPJ por nome`, which need an API key. The sites come from the parameter `Sites de busca de CNPJ por nome`, not from this script.

- `search(urlTemplate, term, {uf, maxPages})`: replaces `{termo}` in the address, follows the next-page link and returns `total`, `inState` (results whose text names the state), `complete` and `blocked`. `blocked` is true when the site's connection check answered instead of the results.
- `parsePage(html)`: reads one result page. Each block that holds one formatted CNPJ is one company, so it works on lists, cards and tables.

Open the search address in the browser first, so the person's browser passes the site's check, then send the content of `cnpj_search.js` through the browser tool's JavaScript call. Do not get around the check. Confirm each CNPJ found with a lookup API by number, from the parameter `APIs de consulta de CNPJ`, before using it. A site may list a limited number of pages per name: `complete` false, or a common name, means "not found" is not proof.

Test: `node --test plugins/finance/skills/procurar-cnpj/scripts/cnpj_search.test.js`.
