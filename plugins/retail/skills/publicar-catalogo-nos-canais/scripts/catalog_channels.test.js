// @ts-check
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("./catalog_channels.js", import.meta.url), "utf8");
/** @type {any} */
const page = { document: undefined };
page.globalThis = page;
runInNewContext(source, page);
const catalog = page.catalogChannels;

/** @param {unknown} value */
const plain = (value) => JSON.parse(JSON.stringify(value));

const list = `Selecionar todos os 50 na página
Produto
Selecionar Short Aurora
Short Aurora
Ativo
1 em estoque para 1 variante
Shorts
0
Short
Casa
Selecionar Conjunto Brisa
Conjunto Brisa
Rascunho
1 em estoque para 1 variante
0
Conjunto
Casa
Selecionar Bolsa Maré
Bolsa Maré
Ativo
0 em estoque
6
Casa
Selecionar Chaveiro Sol
Chaveiro Sol
Ativo
20 em estoque para 1 variante
Chaveiros
7
Chaveiro
Casa
Selecionar Kit Lua
Kit Lua
Ativo
Pacote com 2 em estoque
Conjuntos de roupas
2
Look
Casa`;

test("reads the status, the stock, and the channel count of each row", () => {
  assert.deepEqual(plain(catalog.parse(list)), [
    { name: "Short Aurora", status: "Ativo", stock: 1, channels: 0 },
    { name: "Conjunto Brisa", status: "Rascunho", stock: 1, channels: 0 },
    { name: "Bolsa Maré", status: "Ativo", stock: 0, channels: 6 },
    { name: "Chaveiro Sol", status: "Ativo", stock: 20, channels: 7 },
    { name: "Kit Lua", status: "Ativo", stock: 2, channels: 2 },
  ]);
});

test("splits the active products below the total into in stock first and out of stock", () => {
  const lots = plain(catalog.lots(catalog.parse(list), 7));
  assert.deepEqual(lots.inStock.map((/** @type {any} */ p) => p.name), ["Short Aurora", "Kit Lua"]);
  assert.deepEqual(lots.outOfStock.map((/** @type {any} */ p) => p.name), ["Bolsa Maré"]);
  assert.deepEqual(lots.notActive.map((/** @type {any} */ p) => p.name), ["Conjunto Brisa"]);
  assert.deepEqual(lots.unread, []);
});

test("reports a row it could not read instead of taking it as complete", () => {
  const lots = plain(catalog.lots(catalog.parse("Selecionar Saia Nova\nSaia Nova\nAtivo"), 7));
  assert.deepEqual(lots.unread.map((/** @type {any} */ p) => p.name), ["Saia Nova"]);
});

test("reads thousands in the stock", () => {
  const [row] = plain(catalog.parse("Selecionar Pin\nPin\nAtivo\n1.250 em estoque para 1 variante\n7"));
  assert.equal(row.stock, 1250);
});

test("builds the bulk addresses with the exact ids", () => {
  assert.equal(
    catalog.publishAddress("loja", ["11", "22"]),
    "https://admin.shopify.com/store/loja/products/sales-channels/publish?includesBundle=false&selectedProductIds=11%2C22",
  );
  assert.equal(
    catalog.tagAddress("loja", ["11"]),
    "https://admin.shopify.com/store/loja/products/tags/addtags?selectedProductIds=11",
  );
  assert.throws(() => catalog.publishAddress("loja", []), /product/);
  assert.throws(() => catalog.tagAddress("loja", ["x"]), /product/);
});
