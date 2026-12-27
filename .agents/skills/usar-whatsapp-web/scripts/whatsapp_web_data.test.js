// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./whatsapp_web.js", import.meta.url), "utf8");

/** Seconds since the epoch of a local date and time. @param {string} iso */
const t = (iso) => Math.floor(new Date(iso).getTime() / 1000);

/**
 * A fake collection that only answers getModelsArray, and records any other call.
 * @param {any[]} models @param {string[]} calls
 */
function collection(models, calls) {
  const target = { getModelsArray: () => models };
  return new Proxy(target, {
    get(obj, key) {
      if (key in obj) return /** @type {any} */ (obj)[key];
      return (/** @type {any[]} */ ..._a) => { calls.push(String(key)); };
    },
  });
}

/**
 * A chat model with its loaded messages.
 * @param {{name: string, t: number, unread?: number, labels?: string[], msgs?: any[], noEarlier?: boolean, serialized?: string}} spec
 * @param {string[]} calls
 */
function chat({ name, t: time, unread = 0, labels = [], msgs = [], noEarlier = false, serialized = `${name}@c.us` }, calls) {
  const list = collection(msgs, calls);
  return { id: { _serialized: serialized }, formattedTitle: name, t: time, unreadCount: unread, labels, msgs: Object.assign(list, { msgLoadState: { noEarlierMsgs: noEarlier } }) };
}

/**
 * A message model.
 * @param {{at: string, out?: boolean, text?: string, type?: string, author?: string, caption?: string}} spec
 */
const msg = ({ at, out = false, text = "", type = "chat", author, caption }) => ({
  t: t(at), id: { fromMe: out }, type, body: type === "chat" ? text : "", caption, senderObj: author ? { formattedName: author } : undefined,
});

/**
 * Loads the page script with fake internal modules, or none.
 * @param {{chats?: any[], labels?: any[], modules?: boolean, calls?: string[]}} page
 */
function load({ chats = [], labels = [], modules = true, calls = [] } = {}) {
  const window = /** @type {any} */ ({ document: { querySelector: () => null, querySelectorAll: () => [] } });
  if (modules) {
    window.require = (/** @type {string} */ name) => {
      if (name !== "WAWebCollections") throw new Error(`no module ${name}`);
      return { Chat: collection(chats, calls), Label: collection(labels, calls) };
    };
  }
  vm.runInNewContext(source, { window, document: window.document, setTimeout: (/** @type {any} */ f) => f(), Promise, Array, String, Map, Set, Date, Math, Number, RegExp, Object, JSON });
  const plain = (/** @type {any} */ x) => (x === undefined ? x : JSON.parse(JSON.stringify(x)));
  const raw = window.waData;
  return Object.fromEntries(Object.entries(raw).map(([k, f]) => [k, (/** @type {any[]} */ ...a) => plain(/** @type {any} */ (f)(...a))]));
}

const LABELS = [{ id: "1", name: "Em triagem" }, { id: "2", name: "Aguardando retorno" }, { id: "3", name: "BH" }];

describe("waData.chats", () => {
  it("returns every chat with name, time, unread count and list names, newest first", () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [
      chat({ name: "Ana", t: t("2026-12-15T09:00"), labels: ["3"] }, calls),
      chat({ name: "Loja", t: t("2026-12-16T18:59"), unread: 2, labels: ["1", "2"] }, calls),
    ];

    const result = load({ chats, labels: LABELS, calls }).chats();

    assert.deepEqual(result, { ok: true, count: 2, rows: [
      { name: "Loja", time: "2026-12-16 18:59", unread: 2, lists: ["Em triagem", "Aguardando retorno"] },
      { name: "Ana", time: "2026-12-15 09:00", unread: 0, lists: ["BH"] },
    ] });
  });

  it("with a list, keeps only the chats in that list, in any case", () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [chat({ name: "Ana", t: 1, labels: ["3"] }, calls), chat({ name: "Loja", t: 2, labels: ["1"] }, calls)];

    const result = load({ chats, labels: LABELS, calls }).chats({ list: "EM TRIAGEM" });

    assert.deepEqual(result.rows.map((/** @type {any} */ r) => r.name), ["Loja"]);
  });

  it("with the last loaded message ours, marks the chat as sent", () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [chat({ name: "Ana", t: 1, msgs: [msg({ at: "2026-12-16T10:00", out: true, text: "oi" })] }, calls)];

    const result = load({ chats, labels: LABELS, calls }).chats();

    assert.equal(result.rows[0].sent, true);
  });

  it("without the internal modules, returns a reason to fall back to the screen", () => {
    const result = load({ modules: false }).chats();

    assert.deepEqual(result, { ok: false, reason: "no-modules" });
  });
});

describe("waData.lists", () => {
  it("returns each list with the number of chats in it", () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [chat({ name: "Ana", t: 1, labels: ["1", "3"] }, calls), chat({ name: "Loja", t: 2, labels: ["1"] }, calls)];

    const result = load({ chats, labels: LABELS, calls }).lists();

    assert.deepEqual(result, { ok: true, lists: [{ name: "Em triagem", count: 2 }, { name: "Aguardando retorno", count: 0 }, { name: "BH", count: 1 }] });
  });
});

describe("waData.messages", () => {
  const history = () => [
    msg({ at: "2026-12-14T18:00", text: "antes" }),
    msg({ at: "2026-12-14T19:05", out: true, text: "nossa" }),
    msg({ at: "2026-12-14T20:10", text: "resposta", author: "Caio" }),
    msg({ at: "2026-12-14T20:11", type: "ptt" }),
    msg({ at: "2026-12-14T20:12", type: "image", caption: "foto" }),
  ];

  it("with a cut, returns the loaded messages from the cut on, like readSince", () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [chat({ name: "Caio", t: 1, msgs: history() }, calls)];

    const result = load({ chats, calls }).messages("Caio", { since: "2026-12-14T19:00" });

    assert.deepEqual(result, { ok: true, chat: "Caio", complete: true, count: 4, messages: [
      { at: "2026-12-14 19:05", author: "Você", out: true, system: false, text: "nossa", media: [] },
      { at: "2026-12-14 20:10", author: "Caio", out: false, system: false, text: "resposta", media: [] },
      { at: "2026-12-14 20:11", author: "Caio", out: false, system: false, text: "", media: ["audio"] },
      { at: "2026-12-14 20:12", author: "Caio", out: false, system: false, text: "foto", media: ["image"] },
    ] });
  });

  it("without a cut, starts at our last message", () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [chat({ name: "Caio", t: 1, msgs: history() }, calls)];

    const result = load({ chats, calls }).messages("Caio");

    assert.deepEqual(result.messages.map((/** @type {any} */ m) => m.text), ["nossa", "resposta", "", "foto"]);
  });

  it("when the loaded messages do not reach the cut, says the read is incomplete", () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [chat({ name: "Caio", t: 1, msgs: history().slice(2) }, calls)];

    const result = load({ chats, calls }).messages("Caio", { since: "2026-12-14T19:00" });

    assert.equal(result.complete, false);
  });

  it("when the chat has no earlier messages, says the read is complete", () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [chat({ name: "Caio", t: 1, msgs: history().slice(2), noEarlier: true }, calls)];

    const result = load({ chats, calls }).messages("Caio", { since: "2026-12-14T19:00" });

    assert.equal(result.complete, true);
  });

  for (const [title, chats, reason] of /** @type {const} */ ([
    ["with no chat of that name, returns not-found", ["Ana"], "not-found"],
    ["with two chats of that name, returns ambiguous", ["Caio", "Caio"], "ambiguous"],
  ])) {
    it(title, () => {
      const calls = /** @type {string[]} */ ([]);
      const models = chats.map((name, i) => chat({ name, t: i, serialized: `${name}${i}@c.us` }, calls));

      const result = load({ chats: models, calls }).messages("Caio");

      assert.equal(result.reason, reason);
    });
  }
});

/** One message of each type whose text is outside `body` and `caption`, with the text the reader shows. */
const CONTENT = /** @type {[string, Record<string, any>, string][]} */ ([
  ["list", { list: { description: "Escolha", buttonText: "Menu", sections: [{ title: "Vendas", rows: [{ title: "Preço" }, { title: "Prazo", description: "em dias" }] }] } }, "Escolha\n- Preço\n- Prazo: em dias"],
  ["list_response", { listResponse: { title: "Preço" } }, "Preço"],
  ["buttons_response", { selectedDisplayText: "Sim" }, "Sim"],
  ["template_button_reply", { body: "Quero" }, "Quero"],
  ["poll_creation", { pollName: "Que dia?", pollOptions: [{ name: "Sábado" }, { name: "Domingo" }] }, "Que dia?\n- Sábado\n- Domingo"],
  ["event_creation", { eventName: "Feira", eventDescription: "Na praça" }, "Feira\nNa praça"],
  ["product", { title: "Saia", description: "Preta" }, "Saia\nPreta"],
  ["interactive", { caption: "Veja as opções" }, "Veja as opções"],
]);

describe("waData.messages text", () => {
  for (const [type, fields, text] of CONTENT) {
    it(`with a ${type} message, reads its content and does not mark it as system`, () => {
      const calls = /** @type {string[]} */ ([]);
      const chats = [chat({ name: "Robô", t: 1, msgs: [{ ...msg({ at: "2026-12-14T20:10", type }), ...fields }] }, calls)];

      const [message] = load({ chats, calls }).messages("Robô").messages;

      assert.deepEqual([message.text, message.system], [text, false]);
    });
  }

  it("without a caption, does not take the body of an image as text", () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [chat({ name: "Ana", t: 1, msgs: [{ ...msg({ at: "2026-12-14T20:10", type: "image" }), body: "/9j/4AAQ" }] }, calls)];

    const [message] = load({ chats, calls }).messages("Ana").messages;

    assert.equal(message.text, "");
  });
});

describe("waData", () => {
  it("only reads the collections, never calling another method", () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [chat({ name: "Caio", t: 1, labels: ["1"], msgs: [msg({ at: "2026-12-14T20:10", text: "oi" })] }, calls)];
    const api = load({ chats, labels: LABELS, calls });

    api.chats();
    api.lists();
    api.messages("Caio");

    assert.deepEqual(calls, []);
  });
});
