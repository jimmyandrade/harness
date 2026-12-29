// @ts-check
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./whatsapp_attach.js", import.meta.url), "utf8");

/**
 * A fake WhatsApp page. Clicking a menu item creates the file input the page would create.
 * @param {{items?: Record<string, string>, text?: string, fields?: Record<string, string>[], rows?: {text: string, marks?: string[]}[]}} page
 */
function load({ items = { Documento: "*", "Fotos e vídeos": "image/*,video/mp4", "Nova figurinha": "image/*" }, text = "", fields = [], rows = [] } = {}) {
  /** @type {any[]} */
  const inputs = [];
  const attr = (/** @type {Record<string, string>} */ map) => ({ getAttribute: (/** @type {string} */ k) => map[k] ?? null });
  const menu = Object.entries(items).map(([label, accept]) => ({
    ...attr({ "aria-label": label }),
    innerText: label,
    click() {
      const input = { type: "file", accept, attrs: /** @type {Record<string, string>} */ ({}), style: {}, setAttribute(/** @type {string} */ k, /** @type {string} */ v) { this.attrs[k] = v; }, getAttribute(/** @type {string} */ k) { return this.attrs[k] ?? null; }, remove() { inputs.splice(inputs.indexOf(this), 1); } };
      input.click = window.HTMLInputElement.prototype.click;
      input.click();
      attachedInputs.push(input);
    },
  }));
  /** @type {any[]} */
  const attachedInputs = [];
  let menuOpen = false;
  const document = {
    body: { appendChild: (/** @type {any} */ e) => inputs.push(e), innerText: text },
    querySelector: (/** @type {string} */ s) => (s.startsWith("button") ? { click: () => { menuOpen = true; } } : s.includes("dialog") ? { innerText: text } : null),
    querySelectorAll: (/** @type {string} */ s) => {
      if (s.includes("menuitem")) return menuOpen ? menu : [];
      if (s.includes("data-wa-captured")) return inputs.filter((i) => i.attrs["data-wa-captured"] !== undefined);
      if (s.includes("contenteditable")) return fields.map(attr);
      if (s.includes("[data-id]")) return rows.map((r) => ({ innerText: r.text, querySelectorAll: () => (r.marks ?? []).map((m) => attr({ "aria-label": m })) }));
      return [];
    },
  };
  const window = { document, HTMLInputElement: { prototype: { click() {} } } };
  vm.runInNewContext(source, { window, document, setTimeout: (/** @type {any} */ f) => f(), Promise, Array, String });
  return { api: /** @type {any} */ (window).waAttach, inputs, window };
}

test("prepare picks the Documento item and checks that its input takes any file", async () => {
  const { api } = load();
  const result = await api.prepare("document");
  assert.equal(result.ok, true);
  assert.match(result.selector, /data-wa-captured="0"/);
});

test("prepare picks Fotos e vídeos by its label and requires video in accept", async () => {
  const { api } = load();
  const result = await api.prepare("photo");
  assert.equal(result.ok, true);
  assert.match(result.accept, /video/);
});

test("prepare stops when the photo item gives the sticker input", async () => {
  const { api } = load({ items: { Documento: "*", "Fotos e vídeos": "image/*", "Nova figurinha": "image/*" } });
  const result = await api.prepare("photo");
  assert.equal(result.ok, false);
  assert.match(result.reason, /does not fit photo/);
});

test("prepare never picks the sticker item, even when it is the only one", async () => {
  const { api } = load({ items: { "Nova figurinha": "image/*" } });
  const result = await api.prepare("photo");
  assert.equal(result.ok, false);
  assert.match(result.reason, /no item/);
});

test("prepare refuses an unknown kind", async () => {
  const { api } = load();
  assert.equal((await api.prepare("sticker")).ok, false);
});

test("checkPreview of a document needs the file name", async () => {
  const shown = await load({ text: "receipt.pdf\n1 página\nEnviar" }).api.checkPreview("document", "receipt.pdf");
  assert.equal(shown.ok, true);
  assert.equal(shown.pages, "1 página");
  assert.equal((await load({ text: "Enviar" }).api.checkPreview("document", "receipt.pdf")).ok, false);
});

test("checkPreview of a photo needs the caption field", async () => {
  const withCaption = load({ fields: [{ "aria-label": "Adicione uma legenda" }] });
  assert.equal((await withCaption.api.checkPreview("photo", "a.png")).ok, true);
  const without = load({ fields: [] });
  const result = await without.api.checkPreview("photo", "a.png");
  assert.equal(result.ok, false);
  assert.match(result.reason, /sticker/);
});

test("checkSent fails on a sticker and passes on a document with the file name", async () => {
  assert.equal((await load({ rows: [{ text: "", marks: ["Figurinha"] }] }).api.checkSent("photo", "a.png")).ok, false);
  const sent = await load({ rows: [{ text: "receipt.pdf 1 página PDF 52 KB" }] }).api.checkSent("document", "receipt.pdf");
  assert.equal(sent.ok, true);
  assert.equal(sent.size, "52 KB");
  assert.equal((await load({ rows: [] }).api.checkSent("document", "receipt.pdf")).ok, false);
});

test("restore removes the captured inputs and puts the click back", async () => {
  const { api, inputs, window } = load();
  const original = window.HTMLInputElement.prototype.click;
  await api.prepare("document");
  assert.equal(inputs.length, 1);
  api.restore();
  assert.equal(inputs.length, 0);
  assert.equal(window.HTMLInputElement.prototype.click, original);
});
