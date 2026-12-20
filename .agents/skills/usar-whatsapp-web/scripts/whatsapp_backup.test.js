// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./whatsapp_backup.js", import.meta.url), "utf8");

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
 * A chat model. `earlier` are the messages that the loader brings, one batch per call.
 * @param {{name: string, t?: number, msgs?: any[], earlier?: any[][], noEarlier?: boolean}} spec
 * @param {string[]} calls
 */
function chat({ name, t: time = 1, msgs = [], earlier = [], noEarlier = false }, calls) {
  const list = collection(msgs, calls);
  const state = { noEarlierMsgs: noEarlier };
  const model = { id: { _serialized: `${name}@c.us` }, formattedTitle: name, t: time, msgs: Object.assign(list, { msgLoadState: state }), _earlier: earlier };
  return model;
}

/**
 * A message model.
 * @param {{at: string, out?: boolean, text?: string, type?: string, author?: string, caption?: string}} spec
 */
const msg = ({ at, out = false, text = "", type = "chat", author, caption }) => ({
  t: t(at), id: { fromMe: out, _serialized: `${out}_${at}` }, type, body: type === "chat" ? text : "", caption, senderObj: author ? { formattedName: author } : undefined,
});

/**
 * Loads the page script with fake internal modules.
 * @param {{chats?: any[], calls?: string[], loader?: boolean}} page
 */
function load({ chats = [], calls = [], loader = true, signature = "chat" } = {}) {
  const window = /** @type {any} */ ({});
  window.require = (/** @type {string} */ name) => {
    if (name === "WAWebCollections") return { Chat: collection(chats, calls), Label: collection([], calls) };
    if (name === "WAWebChatLoadMessages" && loader) {
      return {
        loadEarlierMsgs: async (/** @type {any} */ first, /** @type {any} */ second) => {
          // The current page function takes one object with the chat in `chat`: given the chat, its message
          // collection or its load state directly, it throws (checked on the real page, 2026-12-19).
          if (signature === "object" && !(first && first.chat)) throw new TypeError("Cannot read properties of undefined (reading 'pendingInitialLoading')");
          if (signature === "broken") throw new TypeError("always broken");
          const c = signature === "object" ? first.chat : first;
          if (c._stuck) return;
          const batch = c._earlier.shift();
          if (!batch) { c.msgs.msgLoadState.noEarlierMsgs = true; return; }
          c.msgs.getModelsArray().push(...batch);
          if (!c._earlier.length) c.msgs.msgLoadState.noEarlierMsgs = true;
        },
      };
    }
    throw new Error(`no module ${name}`);
  };
  vm.runInNewContext(source, { window, setTimeout: (/** @type {any} */ f) => f(), Promise, Array, String, Map, Set, Date, Math, Number, RegExp, Object, JSON, Error });
  return window.waBackup;
}

/** Copies a value out of the page's realm, so deepEqual compares plain objects. @param {any} x */
const plain = (x) => JSON.parse(JSON.stringify(x));

/** @param {string[]} saved */
const saver = (saved) => (/** @type {string} */ name, /** @type {string} */ text) => { saved.push(name, text); };

describe("waBackup.run", () => {
  it("loads the earlier history of each chat and saves one file per chat plus an index", async () => {
    const calls = /** @type {string[]} */ ([]);
    const ana = chat({
      name: "Ana",
      msgs: [msg({ at: "2026-12-15T09:00", text: "oi", author: "Ana" })],
      earlier: [[msg({ at: "2026-12-14T08:00", text: "antes", author: "Ana" })]],
    }, calls);
    const saved = /** @type {string[]} */ ([]);

    const result = await load({ chats: [ana], calls }).run({ save: saver(saved) });

    assert.equal(result.ok, true);
    assert.deepEqual(saved.filter((_, i) => i % 2 === 0), ["Ana.json", "indice.json"]);
    const file = JSON.parse(saved[1]);
    assert.equal(file.chat, "Ana");
    assert.deepEqual(file.messages.map((/** @type {any} */ m) => m.text), ["antes", "oi"]);
    assert.deepEqual(Object.keys(file.messages[0]).sort(), ["at", "author", "media", "out", "system", "text", "ts", "type"]);
    const index = JSON.parse(saved[3]);
    assert.equal(index.chats, 1);
    assert.equal(index.messages, 2);
    assert.deepEqual(index.rows, [{ name: "Ana", file: "Ana.json", messages: 2, complete: true }]);
  });

  it("marks a chat as incomplete when the history stops loading before the start", async () => {
    const calls = /** @type {string[]} */ ([]);
    const ana = chat({ name: "Ana", msgs: [msg({ at: "2026-12-15T09:00", text: "oi" })], earlier: [] }, calls);
    ana._stuck = true;
    const saved = /** @type {string[]} */ ([]);
    const page = load({ chats: [ana], calls });

    const result = plain(await page.run({ save: saver(saved), maxRounds: 10 }));

    assert.deepEqual(result.incomplete, [{ name: "Ana", reason: "history-stopped" }]);
  });

  it("without the page loader, saves what is loaded and says why it is incomplete", async () => {
    const calls = /** @type {string[]} */ ([]);
    const ana = chat({ name: "Ana", msgs: [msg({ at: "2026-12-15T09:00", text: "oi" })] }, calls);
    const saved = /** @type {string[]} */ ([]);

    const result = await load({ chats: [ana], calls, loader: false }).run({ save: saver(saved) });

    assert.equal(result.ok, true);
    assert.equal(result.incomplete[0].reason, "no-loader");
    assert.equal(JSON.parse(saved[1]).messages.length, 1);
  });

  it("gives two chats with the same name different files", async () => {
    const calls = /** @type {string[]} */ ([]);
    const a = chat({ name: "Loja / Centro", noEarlier: true }, calls);
    const b = chat({ name: "Loja / Centro", noEarlier: true }, calls);
    const saved = /** @type {string[]} */ ([]);

    await load({ chats: [a, b], calls }).run({ save: saver(saved) });

    const names = saved.filter((_, i) => i % 2 === 0);
    assert.equal(new Set(names).size, names.length);
    assert.ok(names.every((n) => !n.includes("/")));
  });

  it("keeps going when one chat fails and lists it", async () => {
    const calls = /** @type {string[]} */ ([]);
    const bad = chat({ name: "Quebrada", noEarlier: true }, calls);
    bad.msgs.getModelsArray = () => { throw new Error("boom"); };
    const ok = chat({ name: "Ana", noEarlier: true, msgs: [msg({ at: "2026-12-15T09:00", text: "oi" })] }, calls);
    const saved = /** @type {string[]} */ ([]);

    const result = plain(await load({ chats: [bad, ok], calls }).run({ save: saver(saved) }));

    assert.deepEqual(result.failed.map((/** @type {any} */ f) => f.name), ["Quebrada"]);
    assert.ok(saved.includes("Ana.json"));
  });

  it("only reads: never calls a write on the collections", async () => {
    const calls = /** @type {string[]} */ ([]);
    const ana = chat({ name: "Ana", noEarlier: true, msgs: [msg({ at: "2026-12-15T09:00", text: "oi" })] }, calls);

    await load({ chats: [ana], calls }).run({ save: saver([]) });

    assert.deepEqual(plain(calls), []);
  });

  it("with no page modules, fails with no-modules and saves nothing", async () => {
    const window = /** @type {any} */ ({ require: () => { throw new Error("none"); } });
    vm.runInNewContext(source, { window, setTimeout: (/** @type {any} */ f) => f(), Promise, Array, String, Map, Set, Date, Math, Number, RegExp, Object, JSON, Error });
    const saved = /** @type {string[]} */ ([]);

    const result = await window.waBackup.run({ save: saver(saved) });

    assert.deepEqual(plain(result), { ok: false, reason: "no-modules" });
    assert.deepEqual(saved, []);
  });

  it("records the type and media of each message", async () => {
    const calls = /** @type {string[]} */ ([]);
    const ana = chat({ name: "Ana", noEarlier: true, msgs: [
      msg({ at: "2026-12-15T09:00", type: "ptt" }),
      msg({ at: "2026-12-15T09:01", type: "image", caption: "foto" }),
      msg({ at: "2026-12-15T09:02", type: "e2e_notification" }),
    ] }, calls);
    const saved = /** @type {string[]} */ ([]);

    await load({ chats: [ana], calls }).run({ save: saver(saved) });

    const messages = JSON.parse(saved[1]).messages;
    assert.deepEqual(messages.map((/** @type {any} */ m) => [m.type, m.media, m.system]), [
      ["ptt", ["audio"], false],
      ["image", ["image"], false],
      ["e2e_notification", [], true],
    ]);
    assert.equal(messages[1].text, "foto");
  });

  it("passes the chat inside an object when the page loader needs it", async () => {
    const calls = /** @type {string[]} */ ([]);
    const ana = chat({
      name: "Ana",
      msgs: [msg({ at: "2026-12-15T09:00", text: "oi" })],
      earlier: [[msg({ at: "2026-12-14T08:00", text: "antes" })]],
    }, calls);
    const saved = /** @type {string[]} */ ([]);

    const result = plain(await load({ chats: [ana], calls, signature: "object" }).run({ save: saver(saved) }));

    assert.deepEqual(result.incomplete, []);
    assert.deepEqual(JSON.parse(saved[1]).messages.map((/** @type {any} */ m) => m.text), ["antes", "oi"]);
  });

  it("when the loader always throws, still saves the loaded messages and says why", async () => {
    const calls = /** @type {string[]} */ ([]);
    const ana = chat({ name: "Ana", msgs: [msg({ at: "2026-12-15T09:00", text: "oi" })] }, calls);
    const saved = /** @type {string[]} */ ([]);

    const result = plain(await load({ chats: [ana], calls, signature: "broken" }).run({ save: saver(saved) }));

    assert.deepEqual(result.failed, []);
    assert.equal(result.incomplete[0].reason, "loader-error: always broken");
    assert.equal(JSON.parse(saved[1]).messages.length, 1);
  });

  it("with a limit, saves only the newest chats", async () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [
      chat({ name: "Antiga", t: 1, noEarlier: true }, calls),
      chat({ name: "Nova", t: 3, noEarlier: true }, calls),
      chat({ name: "Meio", t: 2, noEarlier: true }, calls),
    ];
    const saved = /** @type {string[]} */ ([]);

    const result = plain(await load({ chats, calls }).run({ save: saver(saved), limit: 2 }));

    assert.equal(result.chats, 2);
    assert.deepEqual(saved.filter((_, i) => i % 2 === 0), ["Nova.json", "Meio.json", "indice.json"]);
  });

  it("with single, saves every chat and the index in one file, for a Chrome that asks where to save each one", async () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [
      chat({ name: "Ana", t: 2, noEarlier: true, msgs: [msg({ at: "2026-12-15T09:00", text: "oi" })] }, calls),
      chat({ name: "Loja", t: 1, msgs: [msg({ at: "2026-12-14T09:00", text: "ola" })] }, calls),
    ];
    const saved = /** @type {string[]} */ ([]);

    const result = plain(await load({ chats, calls, loader: false }).run({ save: saver(saved), single: true }));

    assert.equal(result.chats, 2);
    assert.equal(saved.length, 2);
    assert.match(saved[0], /^whatsapp-backup-\d{4}-\d{2}-\d{2}\.json$/);
    const file = JSON.parse(saved[1]);
    assert.equal(file.chats, 2);
    assert.equal(file.messages, 2);
    assert.deepEqual(file.incomplete, [{ name: "Loja", reason: "no-loader" }]);
    assert.deepEqual(file.conversations.map((/** @type {any} */ c) => [c.chat, c.complete, c.messages.length]), [["Ana", true, 1], ["Loja", false, 1]]);
  });

  it("reports the progress after each chat, with how many are done and the messages so far", async () => {
    const calls = /** @type {string[]} */ ([]);
    const chats = [
      chat({ name: "Ana", t: 2, noEarlier: true, msgs: [msg({ at: "2026-12-15T09:00", text: "oi" }), msg({ at: "2026-12-15T09:01", text: "tudo?" })] }, calls),
      chat({ name: "Loja", t: 1, noEarlier: true, msgs: [msg({ at: "2026-12-14T09:00", text: "ola" })] }, calls),
    ];
    const steps = /** @type {any[]} */ ([]);

    await load({ chats, calls }).run({ save: saver([]), progress: (/** @type {any} */ p) => steps.push(plain(p)) });

    assert.deepEqual(steps, [{ done: 1, total: 2, messages: 2 }, { done: 2, total: 2, messages: 3 }]);
  });
});
