// @ts-check
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./whatsapp_web.js", import.meta.url), "utf8");

/**
 * A fake element: innerText, attributes and children found by selector.
 * @param {{text?: string, attrs?: Record<string, string>, children?: Record<string, any[]>, checked?: boolean}} spec
 */
function el({ text = "", attrs = {}, children = {}, checked } = {}) {
  /** @type {any} */
  const node = {
    innerText: text,
    attrs: { ...attrs },
    clicks: 0,
    getAttribute: (/** @type {string} */ k) => node.attrs[k] ?? null,
    setAttribute: (/** @type {string} */ k, /** @type {string} */ v) => { node.attrs[k] = v; },
    querySelector: (/** @type {string} */ s) => (match(children, s)[0] ?? null),
    querySelectorAll: (/** @type {string} */ s) => match(children, s),
    scrollIntoView() { node.scrolled = true; },
    click() { node.clicks += 1; if (checked !== undefined) { node.attrs["aria-checked"] = String(node.attrs["aria-checked"] !== "true"); } },
    parentElement: null,
  };
  if (checked !== undefined) node.attrs["aria-checked"] = String(checked);
  for (const list of Object.values(children)) for (const c of list) c.parentElement = node;
  return node;
}

/** @param {Record<string, any[]>} children @param {string} s */
function match(children, s) {
  return Object.entries(children).filter(([k]) => s.includes(k)).flatMap(([, v]) => v);
}

/**
 * A fake scroller that shows `size` rows at a time from `all`, starting at `start`.
 * @param {any[]} all @param {number} size @param {number} start @param {number} step
 */
function scroller(all, size, start, step) {
  const sc = { pos: start, clientHeight: 100, scrollHeight: all.length * step, get scrollTop() { return this.pos * step; }, set scrollTop(v) { this.pos = Math.max(0, Math.min(all.length - size, Math.round(v / step))); } };
  return { sc, visible: () => all.slice(sc.pos, sc.pos + size) };
}

/** @param {{rows?: any[], messages?: any[], dialog?: any, header?: string}} page */
function load({ rows = [], messages = [], dialog = null, header = "Fulana" } = {}) {
  const list = scroller(rows, 3, 0, 100);
  const chat = scroller(messages, 3, Math.max(0, messages.length - 3), 100);
  const pane = Object.assign(list.sc, { querySelectorAll: (/** @type {string} */ s) => (s.includes("row") ? list.visible() : []) });
  const firstMsg = { parentElement: Object.assign(chat.sc, { parentElement: null }) };
  const document = {
    querySelector: (/** @type {string} */ s) => {
      if (s === "#pane-side") return pane;
      if (s.includes("#main header")) return { innerText: header };
      if (s.includes("#main [role=\"row\"]")) return chat.visible()[0] ? firstMsg : null;
      return null;
    },
    querySelectorAll: (/** @type {string} */ s) => {
      if (s.includes("#main")) return chat.visible();
      if (s.includes("dialog") && dialog) return dialog.querySelectorAll(s);
      return [];
    },
  };
  const window = { document, getComputedStyle: (/** @type {any} */ e) => ({ overflowY: "auto", textTransform: e && e.style ? e.style.textTransform : "none" }) };
  vm.runInNewContext(source, { window, document, getComputedStyle: window.getComputedStyle, setTimeout: (/** @type {any} */ f) => f(), Promise, Array, String, Map, Set, Date, Math, Number, RegExp, Object, JSON });
  // Results cross the vm realm: a JSON round trip makes them plain objects of this realm for deepEqual.
  const plain = (/** @type {any} */ x) => (x === undefined ? x : JSON.parse(JSON.stringify(x)));
  const raw = /** @type {any} */ (window).waWeb;
  return Object.fromEntries(Object.entries(raw).map(([k, f]) => [k, (/** @type {any[]} */ ...a) => {
    const r = f(...a);
    return r && typeof r.then === "function" ? r.then(plain) : plain(r);
  }]));
}

/** @param {string[]} lines */
const row = (lines) => el({ text: lines.join("\n") });

test("scanList joins every row once, with time, preview, lists and unread count", async () => {
  const rows = [
    row(["Gabriel (Quintal Criativo)", "16:59", "Paloma Andrade", "AGUARDANDO RETORNO", "OPORTUNIDADES"]),
    row(["Rafinha Medeiros", "18:59", "2 mensagens não lidas", "Short Chiclete", "FINANCEIRO"]),
    row(["Sem Parar", "segunda-feira", "Olá, rafael!"]),
    row(["FEIRA MERCADO NOVO", "16:43", "Atualização", "AÇÃO PENDENTE", "BH", "EM TRIAGEM"]),
    row(["Allan Martins", "11/11/2026", "ok"]),
  ];
  const api = load({ rows });
  const result = await api.scanList();
  assert.equal(result.ok, true);
  assert.equal(result.rows.length, 5);
  const rafinha = result.rows.find((/** @type {any} */ r) => r.name === "Rafinha Medeiros");
  assert.equal(rafinha.time, "18:59");
  assert.equal(rafinha.unread, 2);
  assert.deepEqual(rafinha.lists, ["FINANCEIRO"]);
  const feira = result.rows.find((/** @type {any} */ r) => r.name === "FEIRA MERCADO NOVO");
  assert.deepEqual(feira.lists, ["AÇÃO PENDENTE", "BH", "EM TRIAGEM"]);
  assert.equal(feira.preview, "Atualização");
});

test("scanList keeps a preview written in capitals out of the lists", async () => {
  const result = await load({ rows: [row(["Loja", "09:00", "BOM DIA", "olá", "BH"])] }).scanList();
  assert.deepEqual([result.rows[0].preview, result.rows[0].lists], ["BOM DIA olá", ["BH"]]);
});

test("scanList reads a row whose unread count or avatar initial comes before the name", async () => {
  const rows = [
    row(["1 mensagem não lida", "Atendimento (Embalarte)", "10:05", "Bom dia", "AGUARDANDO RETORNO"]),
    row(["A", "Ana Carolina (Mercado Novo)", "28/11/2026", "De janeiro eu te falo"]),
  ];
  const result = await load({ rows }).scanList();
  assert.deepEqual(result.rows.map((/** @type {any} */ r) => [r.name, r.time, r.unread, r.preview]), [
    ["Atendimento (Embalarte)", "10:05", 1, "Bom dia"],
    ["Ana Carolina (Mercado Novo)", "28/11/2026", 0, "De janeiro eu te falo"],
  ]);
});

test("scanList says when the last message is ours, by the sent ticks", async () => {
  const ours = el({ text: "Agência Jatobá.Co\nOntem\nOi, Mari!", children: { "[data-icon]": [el({ attrs: { "data-icon": "wds-ic-read" } })] } });
  const titled = el({ text: "Gustavo\nterça-feira\nObrigado", children: { "svg title": [el({ text: "wds-ic-read" })] } });
  const result = await load({ rows: [ours, titled, row(["Sem Parar", "segunda-feira", "Olá"])] }).scanList();
  assert.deepEqual(result.rows.map((/** @type {any} */ r) => r.sent), [true, true, false]);
});

test("scanList reads the list chips when they share a line with the preview, with the hidden ones behind +N", async () => {
  const chip = (/** @type {string} */ t, /** @type {string} */ title = "") => Object.assign(el({ text: t, attrs: title ? { title } : {} }), { style: { textTransform: "uppercase" } });
  const brecho = el({
    text: "Brecho Sissi Pires\n30/11/2026\nSe Deus quiser, em BH amanhã já confirmamos as datas. AGUARDANDO RETORNO OPORTUNIDADES BH\n+1",
    children: { span: [chip("Aguardando retorno"), chip("Oportunidades"), chip("BH"), el({ text: "+1", attrs: { title: "Em triagem" } })] },
  });
  const result = await load({ rows: [brecho] }).scanList({ list: "Aguardando retorno" });
  assert.deepEqual(result.rows.map((/** @type {any} */ r) => [r.name, r.time, r.preview, r.lists]), [
    ["Brecho Sissi Pires", "30/11/2026", "Se Deus quiser, em BH amanhã já confirmamos as datas.", ["AGUARDANDO RETORNO", "OPORTUNIDADES", "BH", "EM TRIAGEM"]],
  ]);
});

test("scanList with a list filter keeps only rows that have that list", async () => {
  const rows = [row(["A", "10:00", "x", "EM TRIAGEM"]), row(["B", "11:00", "y", "BH"])];
  const result = await load({ rows }).scanList({ list: "Em triagem" });
  assert.deepEqual(result.rows.map((/** @type {any} */ r) => r.name), ["A"]);
});

test("findRow scrolls to the row, marks it and returns its selector", async () => {
  const rows = [row(["A", "1"]), row(["B", "2"]), row(["C", "3"]), row(["Comunidade Living Hub", "Ontem", "x", "EM TRIAGEM"]), row(["Comunidade Living Hub", "15:28", "y"])];
  const api = load({ rows });
  const result = await api.findRow("Comunidade Living Hub", { list: "EM TRIAGEM" });
  assert.equal(result.ok, true);
  assert.equal(result.selector, '#pane-side [data-wa-target="1"]');
  assert.equal(rows[3].scrolled, true);
  assert.equal(rows[3].getAttribute("data-wa-target"), "1");
  assert.equal(rows[4].getAttribute("data-wa-target"), null);
});

test("findRow says when the row is not in the list", async () => {
  const result = await load({ rows: [row(["A", "1"])] }).findRow("Zé");
  assert.deepEqual([result.ok, result.reason], [false, "not-found"]);
});

/** @param {string|null} pre @param {string} text @param {{out?: boolean, media?: string}} [o] */
function msg(pre, text, o = {}) {
  /** @type {Record<string, any[]>} */
  const children = {};
  if (pre) children["data-pre-plain-text"] = [el({ attrs: { "data-pre-plain-text": pre } })];
  if (o.out) children['aria-label="Você:"'] = [el()];
  if (o.media === "audio") children["audio"] = [el()];
  if (o.media === "image") children["img[src^=\"blob:\"]"] = [el()];
  if (o.media === "doc") children["data-icon*=\"document\""] = [el()];
  return el({ text, children });
}

test("readSince gathers messages from the cut on, while the history scrolls up, in order", async () => {
  const messages = [
    msg("[11:38, 14/12/2026] Rege: ", "Atualização de baias"),
    msg("[07:46, 15/12/2026] Gabriella: ", "O horário da Feira é das 11 as 21h?"),
    msg(null, "Ana entrou usando um link de convite"),
    msg("[10:20, 16/12/2026] Ana: ", "O Natal chegou", { media: "image" }),
    msg("[12:57, 16/12/2026] Rege: ", "Sexta: 11:00 às 21:00"),
    msg("[13:00, 16/12/2026] oRnii: ", "Obrigado", { out: true }),
  ];
  const result = await load({ messages, header: "FEIRA MERCADO NOVO" }).readSince("2026-12-14T15:36");
  assert.equal(result.ok, true);
  assert.equal(result.chat, "FEIRA MERCADO NOVO");
  assert.deepEqual(result.messages.map((/** @type {any} */ m) => m.text), [
    "O horário da Feira é das 11 as 21h?",
    "Ana entrou usando um link de convite",
    "O Natal chegou",
    "Sexta: 11:00 às 21:00",
    "Obrigado",
  ]);
  assert.equal(result.messages[0].author, "Gabriella");
  assert.equal(result.messages[0].at, "2026-12-15 07:46");
  assert.equal(result.messages[1].system, true);
  assert.deepEqual(result.messages[2].media, ["image"]);
  assert.equal(result.messages[4].out, true);
});

test("readSince dates a voice note or photo without a header by its time, after the last dated message", async () => {
  const messages = [
    msg("[21:16, 16/12/2026] oRnii: ", "Vocês têm algum dos dois na loja?", { out: true }),
    msg(null, "21:16"),
    msg(null, "0:09\n1,0×\n08:53"),
  ];
  const result = await load({ messages }).readSince("2026-12-16T21:17");
  assert.deepEqual(result.messages.map((/** @type {any} */ m) => [m.at, m.media]), [["2026-12-17 08:53", ["audio"]]]);
});

test("readSince without a cut keeps from our last message on", async () => {
  const messages = [
    msg("[09:00, 16/12/2026] Fulana: ", "antes"),
    msg("[10:00, 16/12/2026] oRnii: ", "nossa", { out: true }),
    msg("[11:00, 16/12/2026] Fulana: ", "depois", { media: "audio" }),
  ];
  const result = await load({ messages }).readSince();
  assert.deepEqual(result.messages.map((/** @type {any} */ m) => m.text), ["nossa", "depois"]);
  assert.deepEqual(result.messages[1].media, ["audio"]);
});

/** @param {Record<string, boolean>} lists */
function listsDialog(lists) {
  const items = Object.entries(lists).map(([name, on]) => el({ checked: on }));
  const ok = el({ text: "OK" });
  const dialog = el({ children: { checkbox: items, button: [el({ text: "Cancelar" }), ok] } });
  // Each box sits inside the item that shows the list's name, which sits in the dialog.
  Object.keys(lists).forEach((name, i) => { el({ text: name, children: { checkbox: [items[i]] } }).parentElement = dialog; });
  return { items, ok, dialog };
}

test("setLists removes and adds by name and reports the lists before and after", async () => {
  const { dialog } = listsDialog({ Favoritos: false, "Aguardando retorno": true, Financeiro: true, "Ação pendente": false, Concluída: false });
  const api = load({ dialog });
  assert.deepEqual(api.checkedLists(), ["Aguardando retorno", "Financeiro"]);
  const result = await api.setLists({ remove: ["Aguardando retorno"], add: ["Ação pendente"] });
  assert.equal(result.ok, true);
  assert.deepEqual(result.before, ["Aguardando retorno", "Financeiro"]);
  assert.deepEqual(result.after, ["Financeiro", "Ação pendente"]);
});

test("setLists never creates a list and leaves the dialog alone when a name is missing", async () => {
  const { dialog, items } = listsDialog({ BH: true, Concluída: false });
  const result = await load({ dialog }).setLists({ add: ["Lista nova"], remove: ["BH"] });
  assert.deepEqual([result.ok, result.reason, result.missing], [false, "missing-list", ["Lista nova"]]);
  assert.equal(items[0].clicks, 0);
});

test("setLists does not click a box that is already as asked", async () => {
  const { dialog, items } = listsDialog({ BH: true, Concluída: false });
  const result = await load({ dialog }).setLists({ add: ["BH"], remove: ["Concluída"] });
  assert.equal(result.ok, true);
  assert.equal(items[0].clicks + items[1].clicks, 0);
});

test("confirmLists clicks OK in the dialog", async () => {
  const { dialog, ok } = listsDialog({ BH: true });
  const result = await load({ dialog }).confirmLists();
  assert.equal(result.ok, true);
  assert.equal(ok.clicks, 1);
});

test("out hides links and the characters the extension refuses, and splits long text", () => {
  const api = load();
  const first = api.out({ text: "veja https://x.com/a?b=1&c=2 agora; 50% off" }, 0);
  assert.doesNotMatch(first.chunk, /https|[=&?%;]/);
  assert.match(first.chunk, /<link>/);
  const long = api.out("a".repeat(2000), 1);
  assert.deepEqual([long.part, long.parts, long.chunk.length], [1, 3, 900]);
});
