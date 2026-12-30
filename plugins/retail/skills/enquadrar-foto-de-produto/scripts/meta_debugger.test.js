import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const SOURCE = readFileSync(new URL("./meta_debugger.js", import.meta.url), "utf8");

/** Loads the script as a page would, with a fake document. */
function load(text, buttons = [], images = []) {
  const window = { document: { body: { innerText: text }, images, querySelectorAll: () => buttons } };
  vm.runInNewContext(SOURCE, { window });
  return /** @type {any} */ (window).metaDebugger;
}

const button = (label) => {
  const element = { innerText: label, clicked: 0, click: () => element.clicked++ };
  return element;
};

test("asks for the login and clicks nothing", () => {
  const enter = button("Entrar");
  const debug = load("Entre no Facebook para usar esta ferramenta.", [enter]);
  assert.equal(debug.scrape().status, "login");
  assert.equal(enter.clicked, 0);
});

test("fetches a link that was never shared, and scrapes a known one again", () => {
  for (const label of ["Buscar informações novas", "Extrair novamente", "Scrape Again"]) {
    const found = button(label);
    assert.equal(load("Depurador", [button("Depurar"), found]).scrape().status, "clicked");
    assert.equal(found.clicked, 1);
  }
});

test("says when the page has no button to scrape", () => {
  assert.equal(load("Depurador", [button("Depurar")]).scrape().status, "no-button");
});

test("reads the response code and the size of the preview", () => {
  const debug = load("Código da resposta\t200\nPrévia do link", [], [{ naturalWidth: 40, naturalHeight: 40 }, { naturalWidth: 1200, naturalHeight: 630 }]);
  assert.deepEqual(JSON.parse(JSON.stringify(debug.read())), { status: "read", code: 200, images: [[1200, 630]] });
});
