// @ts-check
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = () => readFileSync(new URL("./comment_inbox.js", import.meta.url), "utf8");

/** A small fake element, with only what the script reads. */
class El {
  /** @param {string} tag @param {Record<string, any>} [attrs] @param {(El | string)[]} [kids] */
  constructor(tag, attrs = {}, kids = []) {
    this.tagName = tag.toUpperCase();
    this.attrs = attrs;
    this.weight = attrs.weight ?? "400";
    this.value = attrs.value ?? "";
    this.placeholder = attrs.placeholder ?? "";
    this.onclick = attrs.onclick;
    /** @type {El | null} */
    this.parentElement = null;
    /** @type {(El | string)[]} */
    this.childNodes = [];
    for (const kid of kids) this.add(kid);
  }
  /** @param {El | string} kid */
  add(kid) {
    if (kid instanceof El) kid.parentElement = this;
    this.childNodes.push(kid);
  }
  /** @returns {El[]} */
  get children() { return /** @type {El[]} */ (this.childNodes.filter((k) => k instanceof El)); }
  /** @returns {string} */
  get textContent() { return this.childNodes.map((k) => (k instanceof El ? k.textContent : k)).join(""); }
  /** @param {string} name */
  getAttribute(name) { return this.attrs[name] ?? null; }
  /** @param {string} _ @returns {El[]} */
  querySelectorAll(_) { return this.children.flatMap((k) => [k, ...k.querySelectorAll("*")]); }
  getBoundingClientRect() { return this.attrs.hidden ? { width: 0, height: 0 } : { width: 10, height: 10, ...this.attrs.box }; }
  scrollIntoView() {}
  dispatchEvent() { return true; }
  click() { this.onclick?.(); }
}
const el = (/** @type {string} */ tag, /** @type {any} */ attrs, /** @type {(El | string)[]} */ ...kids) => new El(tag, attrs, kids);

/** @param {El} body */
function load(body) {
  const window = /** @type {any} */ ({
    document: body,
    getComputedStyle: (/** @type {El} */ e) => ({ fontWeight: e.weight }),
    HTMLTextAreaElement: El,
    Event: class {},
  });
  vm.runInNewContext(source(), { window, setTimeout: (/** @type {() => void} */ f) => setTimeout(f, 0) });
  return window.commentInbox;
}
const plain = (/** @type {unknown} */ v) => JSON.parse(JSON.stringify(v));

/**
 * The structure the page had when the script was written: the name is a link, an old comment has the message
 * button as plain text, and the count of replies is the sibling after the comment, not inside it.
 * @param {{handle: string, text: string, age: string, open: boolean, replies?: number, emoji?: string}} c
 */
const comment = ({ handle, text, age, open, replies, emoji }) => [
  el("div", {}, el("div", {}, el("div", {},
    el("div", {}, el("div", {}, el("a", { role: "link" }, el("span", {}, handle))), el("span", {}, text, ...(emoji ? [el("img", { alt: emoji })] : []))),
    el("div", {}, el("span", {}, age), el("div", { role: "none" }, "1 curtida"), el("a", { role: "link" }, "Responder"),
      el("span", {}, open ? el("div", { role: "button" }, "Enviar mensagem") : el("div", {}, "Enviar mensagem")))))),
  ...(replies ? [el("div", {}, el("span", {}, `Ver respostas (${replies})`))] : []),
];

test("tells which comments still accept a direct message and which already have replies", () => {
  const inbox = load(el("body", {}, el("div", {},
    ...comment({ handle: "ana.loja", text: "Lindo ", age: "1h", open: true, emoji: "😍" }),
    ...comment({ handle: "caio", text: "Massa!!!", age: "20 sem", open: false, replies: 1 }),
    ...comment({ handle: "bia", text: "Oi", age: "2d", open: true }))));
  assert.deepEqual(plain(inbox.comments()), { ok: true, comments: [
    { handle: "ana.loja", text: "Lindo 😍", age: "1h", replies: 0, canMessage: true },
    { handle: "caio", text: "Massa!!!", age: "20 sem", replies: 1, canMessage: false },
    { handle: "bia", text: "Oi", age: "2d", replies: 0, canMessage: true },
  ] });
});

test("lists the posts and marks the unread ones without opening them", () => {
  const row = (/** @type {string} */ title, /** @type {string} */ who, /** @type {string} */ weight) => el("div", { role: "presentation" },
    el("span", {}, title), el("span", { weight }, who), el("span", {}, "Dom"),
    el("div", { role: "grid" }, el("div", { role: "gridcell", "aria-label": "Acompanhar" })));
  const inbox = load(el("body", {}, row("Post A", "Ana", "700"), row("Post B", "Caio", "400")));
  assert.deepEqual(plain(inbox.posts()), { ok: true, posts: [
    { title: "Post A", who: "Ana", date: "Dom", unread: true },
    { title: "Post B", who: "Caio", date: "Dom", unread: false },
  ] });
});

/** @param {string} handle */
function contactPage(handle) {
  const notes = el("div", {}, el("span", {}, "Notas"));
  const panel = el("div", {}, el("span", {}, "Perfil do Instagram"), el("span", {}, "\u200b"), el("div", {}, handle), el("span", {}, "Bio"), notes);
  const body = el("body", {}, panel);
  notes.add(el("div", { role: "button", onclick: () => {
    const field = el("textarea", { placeholder: "Escreva uma nota..." });
    const save = el("div", { role: "button", onclick: () => {
      body.childNodes.pop();
      const long = field.value.length > 50;
      notes.add(el("div", {},
        el("div", {}, el("span", {}, "Há 13 minutos"), el("span", {}, "·"), el("a", {}, "Editar"), el("span", {}, "·"), el("a", {}, "Excluir")),
        el("div", {}, el("span", {}, long ? `${field.value.slice(0, 50)}...` : field.value), ...(long ? [el("a", {}, "Mais")] : []))));
    } }, "Salvar");
    body.add(el("div", {}, field, save));
  } }, "Adicionar nota"));
  return body;
}

test("saves the note only on the open contact, once, and reads it back", async () => {
  const inbox = load(contactPage("ana.loja"));
  assert.equal((await inbox.saveNote("caio", "Nota de Caio")).ok, false);
  assert.equal((await inbox.saveNote("ana.loja", "x".repeat(1001))).ok, false);
  assert.deepEqual(plain(await inbox.saveNote("ana.loja", "Comprou em maio.")), { ok: true, handle: "ana.loja", length: 16 });
  assert.match((await inbox.saveNote("ana.loja", "Comprou em maio.")).reason, /already/);
  assert.deepEqual(plain(inbox.contact()), { ok: true, handle: "ana.loja", notes: [{ text: "Comprou em maio.", complete: true }] });
  await inbox.saveNote("ana.loja", "Pediu a troca do tamanho em 12 de junho e ainda espera a resposta.");
  assert.equal(inbox.contact().notes[1].complete, false);
});

test("checks who the message window is for before anyone types or sends", () => {
  const page = el("body", {},
    ...comment({ handle: "caio", text: "oi", age: "1h", open: true }),
    el("div", {}, el("div", { role: "heading" }, "ana.loja"), el("div", {}, el("textarea", { placeholder: "Escreva uma mensagem...", value: "Oi, Ana!" }))));
  const inbox = load(page);
  assert.deepEqual(plain(inbox.checkMessage("ana.loja", "Oi, Ana!")), { ok: true, handle: "ana.loja", text: "Oi, Ana!" });
  assert.match(inbox.checkMessage("caio", "Oi, Ana!").reason, /ana\.loja/);
  assert.match(inbox.checkMessage("ana.loja", "Outro texto").reason, /text/);
  assert.match(load(el("body", {})).checkMessage("ana.loja", "").reason, /not open/);
});

test("tells who wrote each message, and hides phone, e-mail and links", async () => {
  const bubble = (/** @type {any[]} */ kids, /** @type {any} */ box) => el("div", { "data-message-id": "m" }, el("div", { dir: "auto", box }, el("span", {}, ...kids)));
  const theirs = { left: 60, right: 400 };
  const ours = { left: 700, right: 990 };
  const inbox = load(el("body", {},
    el("span", {}, "Perfil do Instagram"), el("div", {}, "ana.loja"),
    el("div", { role: "region", "aria-label": "Contêiner da lista de mensagens com Ana", box: { left: 0, right: 1000, width: 1000, height: 400 } },
      bubble(["Me chama no 31 99999-0000 ou ana@loja.com"], theirs),
      bubble(["Que lindeza ", el("img", { alt: "😍" }), " https://loja.com/p?x=1"], ours),
      bubble(["Mencionou você no próprio story"], theirs),
      el("div", { "data-message-id": "photo" }, el("img", { alt: "Foto" })))));
  assert.deepEqual(plain(await inbox.messages()), { ok: true, handle: "ana.loja", messages: [
    { from: "them", text: "Me chama no [telefone] ou [e-mail]" },
    { from: "us", text: "Que lindeza 😍 [link]" },
  ] });
  assert.equal((await load(el("body", {})).messages()).ok, false);
});

test("offers nothing that sends", () => {
  const inbox = load(el("body", {}));
  assert.deepEqual(Object.keys(inbox).sort(), ["checkMessage", "comments", "contact", "messages", "posts", "saveNote"]);
});
