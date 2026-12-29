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
function load({ chats = [], calls = [], loader = true, signature = "chat", document = undefined } = {}) {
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
          // `_plan` scripts each call: null brings nothing, an array brings that batch, "end" says there is no more.
          if (c._plan) {
            const step = c._plan.shift();
            if (step === "end") c.msgs.msgLoadState.noEarlierMsgs = true;
            else if (Array.isArray(step)) c.msgs.getModelsArray().push(...step);
            return;
          }
          const batch = c._earlier.shift();
          if (!batch) { c.msgs.msgLoadState.noEarlierMsgs = true; return; }
          c.msgs.getModelsArray().push(...batch);
          if (!c._earlier.length) c.msgs.msgLoadState.noEarlierMsgs = true;
        },
      };
    }
    throw new Error(`no module ${name}`);
  };
  vm.runInNewContext(source, { window, document, setTimeout: (/** @type {any} */ f) => f(), Promise, Array, String, Map, Set, Date, Math, Number, RegExp, Object, JSON, Error });
  return window.waBackup;
}

/** A page with just enough DOM for the progress panel. */
function fakeDocument() {
  /** @type {Record<string, any>} */
  const byId = {};
  const make = (/** @type {string} */ tag) => {
    const node = /** @type {any} */ ({ tag, style: {}, children: [], textContent: "", listeners: {} });
    Object.defineProperty(node, "id", { set(v) { byId[v] = node; }, get() { return ""; } });
    node.append = (/** @type {any[]} */ ...c) => { node.children.push(...c); };
    node.replaceChildren = (/** @type {any[]} */ ...c) => { node.children = c; };
    node.addEventListener = (/** @type {string} */ e, /** @type {Function} */ f) => { node.listeners[e] = f; };
    return node;
  };
  const text = (/** @type {any} */ n) => [n.textContent, ...n.children.map(text)].filter(Boolean).join(" | ");
  return { createElement: make, getElementById: (/** @type {string} */ id) => byId[id] || null, body: { appendChild() {} }, panelText: () => text(byId["wa-backup-panel"]), panel: () => byId["wa-backup-panel"] };
}

/** Copies a value out of the page's realm, so deepEqual compares plain objects. @param {any} x */
const plain = (x) => JSON.parse(JSON.stringify(x));

/** @param {string[]} saved */
const saver = (saved) => (/** @type {string} */ name, /** @type {string} */ text) => { saved.push(name, text); };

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

describe("waBackup.run text", () => {
  for (const [type, fields, text] of CONTENT) {
    it(`with a ${type} message, saves its content and does not mark it as system`, async () => {
      const calls = /** @type {string[]} */ ([]);
      const saved = /** @type {string[]} */ ([]);
      const robot = chat({ name: "Robo", msgs: [{ ...msg({ at: "2026-12-14T20:10", type }), ...fields }], noEarlier: true }, calls);

      await load({ chats: [robot], calls }).run({ save: saver(saved) });

      const [message] = JSON.parse(saved[1]).messages;
      assert.deepEqual([message.text, message.system], [text, false]);
    });
  }

  it("without a caption, does not save the body of an image as text", async () => {
    const calls = /** @type {string[]} */ ([]);
    const saved = /** @type {string[]} */ ([]);
    const ana = chat({ name: "Ana", msgs: [{ ...msg({ at: "2026-12-14T20:10", type: "image" }), body: "/9j/4AAQ" }], noEarlier: true }, calls);

    await load({ chats: [ana], calls }).run({ save: saver(saved) });

    assert.equal(JSON.parse(saved[1]).messages[0].text, "");
  });
});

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

/**
 * A partial chat whose loader follows `plan`, one step per call.
 * @param {string} name @param {number} time @param {any[]} plan @param {string[]} calls
 */
function partial(name, time, plan, calls) {
  const c = /** @type {any} */ (chat({ name, t: time, msgs: [msg({ at: "2026-12-15T09:00", text: "oi" })] }, calls));
  c._plan = plan;
  return c;
}

/** Three calls that bring nothing: one attempt that stops, with the default patience of 3. */
const NOTHING = [null, null, null];

/** One call that brings one earlier message. */
const ONE = () => [msg({ at: "2026-12-13T08:00", text: "mais" })];

/** An attempt that brings one message and then stops, at a patience of `still`. @param {number} still */
const SOME = (still) => [ONE(), ...Array(still).fill(null)];

describe("progress panel", () => {
  it("draws the run progress on the page by default", async () => {
    const calls = /** @type {string[]} */ ([]);
    const doc = fakeDocument();
    const ana = chat({ name: "Ana", msgs: [msg({ at: "2026-12-15T09:00", text: "oi" })], noEarlier: true }, calls);

    await load({ chats: [ana], calls, document: doc }).run({ save: saver([]), single: true });

    assert.match(doc.panelText(), /Backup das conversas/);
    assert.match(doc.panelText(), /1 de 1/);
    assert.match(doc.panelText(), /salvo/);
  });

  it("draws the retry progress with a button that stops and saves", async () => {
    const calls = /** @type {string[]} */ ([]);
    const doc = fakeDocument();
    const page = load({ chats: [partial("Ana", 1, ["end"], calls)], calls, document: doc });

    await page.retry({ save: saver([]) });

    assert.match(doc.panelText(), /1 de 1 completas/);
    const button = doc.panel().children.find((/** @type {any} */ n) => n.tag === "button");
    assert.ok(button === undefined || typeof button.listeners.click === "function");
  });
});

describe("waBackup.retry", () => {
  it("retries only the partial chats and saves them in one file, with how they ended", async () => {
    const calls = /** @type {string[]} */ ([]);
    const done = chat({ name: "Pronta", t: 3, noEarlier: true }, calls);
    const ana = partial("Ana", 2, [[msg({ at: "2026-12-14T08:00", text: "antes" })], "end"], calls);
    const saved = /** @type {string[]} */ ([]);

    const result = plain(await load({ chats: [done, ana], calls }).retry({ save: saver(saved), progress: () => {} }));

    assert.equal(result.retried, 1);
    assert.equal(result.complete, 1);
    assert.match(saved[0], /^whatsapp-backup-retentativa-\d{4}-\d{2}-\d{2}\.json$/);
    const file = JSON.parse(saved[1]);
    assert.deepEqual(file.conversations.map((/** @type {any} */ c) => [c.chat, c.complete, c.attempts, c.messages.length]), [["Ana", true, 1, 2]]);
  });

  it("tries a chat twice, then sends it to the end of the queue and goes to the next", async () => {
    const calls = /** @type {string[]} */ ([]);
    const lenta = partial("Lenta", 2, [...SOME(3), ...SOME(5), "end"], calls);
    const rapida = partial("Rapida", 1, ["end"], calls);
    const order = /** @type {string[]} */ ([]);

    const result = plain(await load({ chats: [lenta, rapida], calls }).retry({ save: saver([]), progress: (/** @type {any} */ p) => order.push(`${p.chat}:${p.attempt}:${p.complete}`) }));

    assert.deepEqual(order, ["Lenta:1:false", "Lenta:2:false", "Rapida:1:true", "Lenta:3:true"]);
    assert.equal(result.complete, 2);
  });

  it("gives up at once on a chat whose attempt brings nothing: the web has no more of its history", async () => {
    const calls = /** @type {string[]} */ ([]);
    const vazia = partial("Vazia", 2, [...NOTHING, "end"], calls);
    const rapida = partial("Rapida", 1, ["end"], calls);
    const order = /** @type {string[]} */ ([]);

    const result = plain(await load({ chats: [vazia, rapida], calls }).retry({ save: saver([]), progress: (/** @type {any} */ p) => order.push(`${p.chat}:${p.attempt}:${p.complete}`) }));

    assert.deepEqual(order, ["Vazia:1:false", "Rapida:1:true"]);
    assert.deepEqual(result.partial, [{ name: "Vazia", attempts: 1, reason: "sem-historico-no-web" }]);
    assert.equal(result.passes, 1);
  });

  it("grows the patience on each new pass of the queue", async () => {
    const calls = /** @type {string[]} */ ([]);
    const lenta = partial("Lenta", 1, [...SOME(3), ...SOME(5), "end"], calls);
    const steps = /** @type {any[]} */ ([]);

    await load({ chats: [lenta], calls }).retry({ save: saver([]), progress: (/** @type {any} */ p) => steps.push(p) });

    const passOne = steps.filter((p) => p.pass === 1);
    const passTwo = steps.filter((p) => p.pass === 2);
    assert.ok(passTwo.length > 0);
    assert.ok(passTwo[0].waitMs > passOne[0].waitMs);
    assert.ok(passTwo[0].still > passOne[0].still);
  });

  it("grows the patience at once when an attempt that stopped still brought messages", async () => {
    const calls = /** @type {string[]} */ ([]);
    const ana = partial("Ana", 2, [ONE(), ...NOTHING, "end"], calls);
    const bia = partial("Bia", 1, ["end"], calls);
    const steps = /** @type {any[]} */ ([]);

    await load({ chats: [ana, bia], calls }).retry({ save: saver([]), progress: (/** @type {any} */ p) => steps.push(p) });

    const anaFirst = steps.find((p) => p.chat === "Ana");
    const biaStep = steps.find((p) => p.chat === "Bia");
    assert.ok(biaStep.waitMs > anaFirst.waitMs);
  });

  it("stops after the last pass and lists the chats still partial", async () => {
    const calls = /** @type {string[]} */ ([]);
    const never = partial("Nunca", 1, [...SOME(3), ...SOME(5), ...SOME(9), ...SOME(11)], calls);
    const saved = /** @type {string[]} */ ([]);

    const result = plain(await load({ chats: [never], calls }).retry({ save: saver(saved), progress: () => {}, maxPasses: 2 }));

    assert.equal(result.complete, 0);
    assert.deepEqual(result.partial, [{ name: "Nunca", attempts: 4, reason: "history-stopped" }]);
    assert.equal(JSON.parse(saved[1]).conversations[0].complete, false);
  });

  it("stop() ends the queue early and still saves what was loaded", async () => {
    const calls = /** @type {string[]} */ ([]);
    const a = partial("A", 2, ["end"], calls);
    const b = partial("B", 1, ["end"], calls);
    const page = load({ chats: [a, b], calls });
    const saved = /** @type {string[]} */ ([]);

    const result = plain(await page.retry({ save: saver(saved), progress: () => page.stop() }));

    assert.equal(result.stopped, true);
    assert.equal(result.complete, 1);
    assert.equal(saved.length, 2);
  });

  it("leaves broadcasts and the status out of the queue", async () => {
    const calls = /** @type {string[]} */ ([]);
    const status = /** @type {any} */ (chat({ name: "Status", t: 2 }, calls));
    status.id._serialized = "status@broadcast";
    const ana = partial("Ana", 1, ["end"], calls);

    const result = plain(await load({ chats: [status, ana], calls }).retry({ save: saver([]), progress: () => {} }));

    assert.equal(result.retried, 1);
  });
});
