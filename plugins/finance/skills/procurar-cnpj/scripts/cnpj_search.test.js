// @ts-check
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./cnpj_search.js", import.meta.url), "utf8");
const plain = (/** @type {unknown} */ value) => JSON.parse(JSON.stringify(value));

/** @param {string} name @param {string} status @param {string} cnpj @param {string} city @param {string} opened */
const cnpjBizItem = (name, status, cnpj, city, opened) =>
  `<a href="https://cnpj.biz/${cnpj.replace(/\D/g, "")}"> <h2>${name}</h2> <span>${status}</span> <p>${cnpj}</p> <p>${city}</p> <p>Aberta em ${opened}</p></a>`;

/** @param {Record<string, string>} routes */
function load(routes) {
  /** @type {string[]} */
  const calls = [];
  const fetch = async (/** @type {string} */ url) => {
    calls.push(url);
    const body = routes[url];
    return body === undefined ? new Response("", { status: 404 }) : new Response(body);
  };
  const context = { fetch, Response, URL };
  vm.runInNewContext(source, context);
  return { api: /** @type {any} */ (context).cnpjSearch, calls };
}

test("follows the pages of cnpj.biz and keeps the companies of the state", async () => {
  const { api, calls } = load({
    "https://cnpj.biz/procura/rafael%20soares%20da%20silva":
      "<main><div>" +
      cnpjBizItem("Bar e Mercearia Keliane - Rafael Soares da Silva", "BAIXADA", "38.458.733/0001-47", "João Pinheiro/MG", "10/04/1990") +
      cnpjBizItem("Rafael Motos - Rafael Soares da Silva", "INAPTA", "08.797.070/0001-24", "Paraibano/MA", "26/04/2007") +
      '</div><a href="https://cnpj.biz/procura/rafael%20soares%20da%20silva?id=1">Próxima Página</a></main>',
    "https://cnpj.biz/procura/rafael%20soares%20da%20silva?id=1":
      cnpjBizItem("Eletronica Samar - Rafael Soares da Silva", "ATIVA", "16.772.410/0001-90", "Contagem/MG", "21/05/1981"),
  });
  const result = plain(await api.search("https://cnpj.biz/procura/{termo}", "rafael soares da silva", { uf: "MG" }));
  assert.equal(calls.length, 2);
  assert.equal(result.pages, 2);
  assert.equal(result.total, 3);
  assert.equal(result.complete, true);
  assert.deepEqual(result.inState.map((/** @type {any} */ c) => c.cnpj), ["38458733000147", "16772410000190"]);
  assert.match(result.inState[1].text, /Eletronica Samar/);
});

test("reads another site's table with a rel=next link", async () => {
  const { api } = load({
    "https://outro.example/busca?q=nerd%20pop":
      "<table><tr><td>NERD POP EVENTOS LTDA</td><td>12.345.678/0001-95</td><td>Belo Horizonte - MG</td></tr>" +
      "<tr><td>NERD POP STORE</td><td>98.765.432/0001-10</td><td>Londrina - PR</td></tr></table>" +
      '<a rel="next" href="https://outro.example/busca?q=nerd%20pop&p=2">2</a>',
    "https://outro.example/busca?q=nerd%20pop&p=2": "<p>Nenhum resultado</p>",
  });
  const result = plain(await api.search("https://outro.example/busca?q={termo}", "nerd pop", { uf: "MG" }));
  assert.equal(result.total, 2);
  assert.equal(result.complete, true);
  assert.deepEqual(result.inState.map((/** @type {any} */ c) => c.cnpj), ["12345678000195"]);
});

test("reports the site's check page instead of an empty search", async () => {
  const { api } = load({ "https://cnpj.biz/procura/nerd%20pop": "<p>Verificando se sua conexão é segura....</p>" });
  const result = plain(await api.search("https://cnpj.biz/procura/{termo}", "nerd pop", { uf: "MG" }));
  assert.equal(result.blocked, true);
  assert.equal(result.complete, false);
  assert.equal(result.total, 0);
});

test("stops at maxPages and says the search is incomplete", async () => {
  const { api } = load({
    "https://cnpj.biz/procura/nerd%20pop":
      cnpjBizItem("Nerd Pop - Leonardo de Assis Carvalho", "BAIXADA", "26.871.006/0001-28", "Londrina/PR", "16/01/2017") +
      '<a href="https://cnpj.biz/procura/nerd%20pop?id=2">Próxima Página</a>',
  });
  const result = plain(await api.search("https://cnpj.biz/procura/{termo}", "nerd pop", { maxPages: 1 }));
  assert.equal(result.complete, false);
  assert.equal(result.total, 1);
});
