// @ts-check
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./gmail_filters.js", import.meta.url), "utf8");
const plain = (/** @type {unknown} */ value) => JSON.parse(JSON.stringify(value));

/** @param {Record<string, unknown[]>} found */
function load(found) {
  const context = {
    URLSearchParams,
    location: { origin: "https://mail.google.com", pathname: "/mail/u/0/" },
    document: { querySelectorAll: (/** @type {string} */ selector) => found[selector] ?? [] },
  };
  vm.runInNewContext(source, context);
  return /** @type {any} */ (context).gmailFilters;
}

/** @param {string} innerText @param {boolean} [outer] */
const row = (innerText, outer = false) => ({ innerText, querySelector: () => (outer ? {} : null) });

test("lists only the filters of the sender, without the blocked addresses", () => {
  const api = load({
    "[role=main] tr": [
      row("Resultados correspondentes: from:(news@example.com) Ações: Excluir editarexcluir", true),
      row("Resultados correspondentes: from:(news@example.com) -{subject:(token)}\nAções: Aplicar marcador \"Banco\", Excluir\teditarexcluir"),
      row("Resultados correspondentes: from:(other@test.com)\nAções: editarexcluir"),
      row("News <spam@news-example.com> desbloquear"),
    ],
  });
  assert.deepEqual(plain(api.list("example.com")), {
    loaded: true,
    filters: [{ criterion: "from:(news@example.com) -{subject:(token)}", actions: 'Aplicar marcador "Banco", Excluir' }],
  });
});

test("finds a label with an accent by its name without it", () => {
  const api = load({ "[role=main] tr": [row("Matches: from:(a@example.com) Do this: Apply label \"Crédito\" editdelete")] });
  assert.equal(api.list("credito").filters.length, 1);
});

test("says that the page has not loaded instead of saying there is no filter", () => {
  assert.deepEqual(plain(load({}).list("example.com")), { loaded: false, filters: [] });
});

test("builds the address of the filled form and leaves the empty fields out", () => {
  const url = load({}).formUrl({ from: "a@example.com OR b@example.com", hasnot: 'subject:(token OR "sua conta")' });
  assert.equal(
    url,
    "https://mail.google.com/mail/u/0/#create-filter/from=a%40example.com+OR+b%40example.com&hasnot=subject%3A%28token+OR+%22sua+conta%22%29&sizeoperator=s_sl&sizeunit=s_smb",
  );
});

test("reads the count and the visible rows of a search", () => {
  /** @param {string} email @param {string} subject @param {unknown} offsetParent */
  const mail = (email, subject, offsetParent) => ({
    offsetParent,
    querySelector: (/** @type {string} */ selector) => (selector === "[email]" ? { getAttribute: () => email } : { innerText: subject }),
  });
  const api = load({
    ".Dj": [{ innerText: "1–2 de 2", offsetParent: null }, { innerText: "101–133 de 133", offsetParent: {} }],
    "tr.zA": [mail("news@example.com", "Abertura", {}), mail("old@example.com", "De outra aba", null)],
  });
  assert.deepEqual(plain(api.subjects()), { count: "101–133 de 133", rows: [{ sender: "news@example.com", subject: "Abertura" }] });
});
