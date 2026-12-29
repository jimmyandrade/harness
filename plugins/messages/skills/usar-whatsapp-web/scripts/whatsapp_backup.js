// @ts-check
// Backs up every chat of the open WhatsApp Web tab to JSON files. Paste this file in the Chrome DevTools console
// of the WhatsApp Web tab (not through the Claude in Chrome extension): the result never passes through the model,
// so it costs no tokens.
//   await waBackup.run()                       // loads the earlier history of each chat and downloads one JSON per chat
//                                              // plus `indice.json` (chats, messages, and the ones that came incomplete)
//   await waBackup.run({ maxRounds: 400 })     // how many times to ask the page for earlier messages, per chat
//   await waBackup.run({ limit: 5, maxRounds: 2 }) // a quick test: only the 5 newest chats, a little history each
//   await waBackup.run({ single: true })       // everything in one `whatsapp-backup-<date>.json`: for a Chrome that asks
//                                              // where to save each file, even with the setting shown off (a policy)
//   await waBackup.retry()                     // tries again the chats that stopped before the start of their history:
//                                              // two attempts each, then to the end of the queue; the patience grows
//                                              // on each pass and when an attempt still brought messages. A chat whose
//                                              // attempt brings nothing leaves the queue: the web has no more of it. One file,
//                                              // whatsapp-backup-retentativa-<date>.json, with the chats it tried.
//   waBackup.stop()                            // ends run or retry after the current attempt; what was loaded is saved
// After each chat it logs `[waBackup] 120/518 conversas · 3456 mensagens` to the console and redraws a panel at the
// bottom left of the page, with a "Parar e salvar" button; pass `progress` to replace both.
// Chrome may ask to allow multiple downloads: allow it, or the files after the first are dropped.
// It reads the page's own models, like `waData` in whatsapp_web.js (window.require("WAWebCollections") and
// "WAWebChatLoadMessages"): not an official path, it breaks when the page updates. It only reads: it sends, reacts,
// deletes and marks nothing. The history that the phone never synced to the web is not in the page, so it is not here.
// Media files are not downloaded: each message only records its kind (audio, image, video, doc).
// `run` returns `ok`, `chats`, `messages`, `incomplete` ({name, reason}) and `failed` ({name, reason}); on failure,
// `ok: false` and a `reason`, like `no-modules`.

(() => {
  const STEP_WAIT_MS = 250;
  const DEFAULT_ROUNDS = 200;
  // Message types a person wrote or chose. Anything else is a system message.
  // KNOWN, stamp, media and textOf are also in whatsapp_web.js: change both, or whatsapp_shared_code.test.js fails.
  const KNOWN = ["chat", "ptt", "audio", "image", "video", "document", "sticker", "interactive", "list", "list_response", "buttons_response", "template_button_reply", "poll_creation", "event_creation", "product"];

  /**
   * The text of a message, from the field where the page keeps it for that type. The body is read only for types
   * where it is text: on an image or a video it can be the thumbnail in base64.
   * @param {any} m
   */
  function textOf(m) {
    /** @param {any[]} parts */
    const join = (parts) => parts.filter(Boolean).map(String).join("\n");
    /** @param {any} o */
    const option = (o) => (o && (o.title || o.name) ? `- ${o.title || o.name}${o.description ? `: ${o.description}` : ""}` : "");
    const type = String(m.type || "");
    if (type === "chat") return String(m.body || "");
    if (type === "list" && m.list) {
      const rows = (m.list.sections || []).flatMap((/** @type {any} */ s) => (s && s.rows) || []);
      return join([m.list.title, m.list.description, ...rows.map(option)]);
    }
    if (type === "poll_creation") return join([m.pollName, ...(m.pollOptions || []).map(option)]);
    if (type === "event_creation") return join([m.eventName, m.eventDescription]);
    if (type === "product") return join([m.title, m.description]);
    if (type === "list_response") return String((m.listResponse && m.listResponse.title) || m.body || "");
    if (type === "buttons_response" || type === "template_button_reply") return String(m.selectedDisplayText || m.body || "");
    return String(m.caption || "");
  }

  /** @param {number} ms */
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  /** @param {number} seconds */
  function stamp(seconds) {
    const d = new Date(seconds * 1000);
    const pad = (/** @type {number} */ n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  /** @param {string} name */
  function req(name) {
    try {
      const r = /** @type {any} */ (window).require;
      return typeof r === "function" ? r(name) : null;
    } catch {
      return null;
    }
  }

  /** @param {any} chat */
  const loaded = (chat) => (chat.msgs && typeof chat.msgs.getModelsArray === "function" ? chat.msgs.getModelsArray() : []);

  /** @param {any} chat */
  const titleOf = (chat) => String(chat.formattedTitle || chat.name || "");

  /** @param {any} m */
  function media(m) {
    const type = String(m.type || "");
    if (type === "ptt" || type === "audio") return ["audio"];
    if (type === "image" || type === "video") return [type];
    if (type === "document") return ["doc"];
    return [];
  }

  /** A file name that is safe on any system, with no path separators. @param {string} name */
  const safe = (name) => (name.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "sem nome");

  /** @param {any} chat @param {string} title */
  function shape(chat, title) {
    return loaded(chat)
      .slice()
      .sort((/** @type {any} */ a, /** @type {any} */ b) => a.t - b.t)
      .map((/** @type {any} */ m) => {
        const out = Boolean(m.id && m.id.fromMe);
        return {
          ts: m.t,
          at: stamp(m.t),
          author: out ? "Você" : String((m.senderObj && m.senderObj.formattedName) || title),
          out,
          type: String(m.type || ""),
          system: !KNOWN.includes(String(m.type)),
          text: textOf(m),
          media: media(m),
        };
      });
  }

  // The page's loader changed its arguments between builds. The current one takes one object with the chat in
  // `chat` (checked on the real page on 2026-12-19: given the chat, its message collection or its load state
  // directly, it throws "reading 'pendingInitialLoading'"); older ones took the chat, with or without its messages.
  // The first form that does not throw is kept for the next calls.
  /** @type {((loader: any, chat: any) => any)[]} */
  const CALLS = [
    (loader, chat) => loader.loadEarlierMsgs({ chat, msgs: chat.msgs }),
    (loader, chat) => loader.loadEarlierMsgs(chat, chat.msgs),
    (loader, chat) => loader.loadEarlierMsgs(chat),
  ];
  let working = 0;

  /** @param {any} loader @param {any} chat */
  async function loadOnce(loader, chat) {
    /** @type {any} */
    let last;
    for (let i = 0; i < CALLS.length; i += 1) {
      const form = (working + i) % CALLS.length;
      try {
        await CALLS[form](loader, chat);
        working = form;
        return;
      } catch (error) {
        last = error;
      }
    }
    throw last;
  }

  /**
   * Asks the page for earlier messages until it says there are none, or it stops growing, or the rounds end.
   * @param {any} chat @param {any} loader @param {number} maxRounds
   * @returns {Promise<{complete: boolean, reason?: string}>}
   */
  async function loadHistory(chat, loader, maxRounds, patience = { waitMs: STEP_WAIT_MS, still: 3 }) {
    const noEarlier = () => Boolean((chat.msgs && chat.msgs.msgLoadState && chat.msgs.msgLoadState.noEarlierMsgs) || chat.noEarlierMsgs);
    if (noEarlier()) return { complete: true };
    if (!loader || typeof loader.loadEarlierMsgs !== "function") return { complete: false, reason: "no-loader" };
    let still = 0;
    for (let round = 0; round < maxRounds; round += 1) {
      const before = loaded(chat).length;
      try {
        await loadOnce(loader, chat);
      } catch (error) {
        return { complete: false, reason: `loader-error: ${String(error && /** @type {any} */ (error).message ? /** @type {any} */ (error).message : error)}` };
      }
      await sleep(patience.waitMs);
      if (noEarlier()) return { complete: true };
      still = loaded(chat).length === before ? still + 1 : 0;
      if (still >= patience.still) return { complete: false, reason: "history-stopped" };
    }
    return { complete: false, reason: "rounds-ended" };
  }

  /** @param {{done: number, total: number, messages: number}} step */
  function logProgress({ done, total, messages }) {
    if (typeof console !== "undefined") console.log(`[waBackup] ${done}/${total} conversas · ${messages} mensagens`);
  }

  // A panel in WhatsApp's dark colors at the bottom left of the page, redrawn after each step: the progress shows
  // without the console open. It writes only to this tab's screen, never to the account, and goes away on a reload.
  const PANEL = "wa-backup-panel";

  /** @param {string} tag @param {string} text @param {Record<string, string>} style */
  function el(tag, text, style) {
    const node = document.createElement(tag);
    node.textContent = text;
    Object.assign(node.style, style);
    return node;
  }

  /** @param {{title: string, big: string, fraction: number, lines: string[], stoppable: boolean}} view */
  function draw(view) {
    if (typeof document === "undefined" || !document || !document.body) return;
    try {
      let box = document.getElementById(PANEL);
      if (!box) {
        box = el("div", "", { position: "fixed", left: "24px", bottom: "24px", zIndex: "9999", width: "360px", padding: "16px 20px", borderRadius: "12px", background: "#202c33", color: "#e9edef", font: "14px/1.4 'Segoe UI', Helvetica, Arial, sans-serif", boxShadow: "0 2px 12px rgba(11, 20, 26, .5)" });
        box.id = PANEL;
        document.body.appendChild(box);
      }
      const track = el("div", "", { height: "6px", borderRadius: "3px", background: "#374248", overflow: "hidden", margin: "0 0 10px" });
      track.append(el("div", "", { height: "100%", width: `${Math.round(Math.max(0, Math.min(1, view.fraction)) * 100)}%`, background: "#00a884" }));
      const parts = [
        el("div", view.title, { fontWeight: "600", fontSize: "15px" }),
        el("div", view.big, { fontSize: "26px", fontWeight: "500", margin: "4px 0 10px" }),
        track,
        ...view.lines.map((line) => el("div", line, { color: "#8696a0", fontSize: "13px" })),
      ];
      if (view.stoppable) {
        const button = el("button", "Parar e salvar", { marginTop: "12px", padding: "6px 16px", border: "0", borderRadius: "18px", background: "#00a884", color: "#111b21", fontWeight: "600", cursor: "pointer", float: "right" });
        button.addEventListener("click", () => { stop(); button.textContent = "Parando…"; });
        parts.push(button);
      }
      box.replaceChildren(...parts);
    } catch {
      // The panel is a help: a page that refuses it does not stop the backup.
    }
  }

  /** @param {{done: number, total: number, messages: number}} step */
  function showProgress(step) {
    logProgress(step);
    draw({ title: "Backup das conversas", big: `${step.done} de ${step.total}`, fraction: step.total ? step.done / step.total : 1, lines: [`${step.messages} mensagens`], stoppable: true });
  }

  /** @param {any} step */
  function showRetry(step) {
    logRetry(step);
    const state = step.complete ? "chegou ao começo" : step.gave_up ? "sem histórico no Web" : "ainda parcial";
    draw({
      title: "Nova tentativa das parciais",
      big: `${step.complete_total} de ${step.retried} completas`,
      fraction: step.total ? step.done / step.total : 1,
      lines: [`Passada ${step.pass} · ${step.done} de ${step.total} nesta passada`, `${step.chat} · tentativa ${step.attempt} · ${state}`, `Paciência: ${step.waitMs / 1000} s × ${step.still} pedidos`],
      stoppable: true,
    });
  }

  /**
   * Downloads a text file from the page.
   * @param {string} name @param {string} text
   */
  async function download(name, text) {
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    await sleep(300);
    URL.revokeObjectURL(url);
  }

  /**
   * @param {{save?: (name: string, text: string) => unknown, maxRounds?: number, limit?: number, single?: boolean, progress?: (step: {done: number, total: number, messages: number}) => unknown}} [options]
   */
  async function run({ save = download, maxRounds = DEFAULT_ROUNDS, limit = Infinity, single = false, progress = showProgress } = {}) {
    const c = req("WAWebCollections");
    if (!c || !c.Chat) return { ok: false, reason: "no-modules" };
    const loader = req("WAWebChatLoadMessages");
    const chats = c.Chat.getModelsArray().slice().sort((/** @type {any} */ a, /** @type {any} */ b) => (b.t || 0) - (a.t || 0))
      .slice(0, limit);
    /** @type {Set<string>} */
    const used = new Set(["indice"]);
    /** @type {{name: string, file: string, messages: number, complete: boolean}[]} */
    const rows = [];
    /** @type {{name: string, reason: string}[]} */
    const incomplete = [];
    /** @type {{name: string, reason: string}[]} */
    const failed = [];
    /** @type {unknown[]} */
    const conversations = [];
    let messages = 0;
    let done = 0;
    stopping = false;
    for (const chat of chats) {
      if (stopping) break;
      const name = titleOf(chat);
      try {
        const history = await loadHistory(chat, loader, maxRounds);
        const list = shape(chat, name);
        let base = safe(name);
        for (let n = 2; used.has(base); n += 1) base = `${safe(name)} (${n})`;
        used.add(base);
        const file = `${base}.json`;
        const conversation = { chat: name, id: String((chat.id && chat.id._serialized) || ""), complete: history.complete, messages: list };
        if (single) conversations.push(conversation);
        else await save(file, JSON.stringify(conversation, null, 1));
        rows.push({ name, file, messages: list.length, complete: history.complete });
        messages += list.length;
        if (!history.complete) incomplete.push({ name, reason: history.reason || "unknown" });
      } catch (error) {
        failed.push({ name, reason: String(error && /** @type {any} */ (error).message ? /** @type {any} */ (error).message : error) });
      }
      done += 1;
      progress({ done, total: chats.length, messages });
    }
    const when = stamp(Date.now() / 1000);
    const index = { at: when, chats: rows.length, messages, rows, incomplete, failed };
    if (single) await save(`whatsapp-backup-${when.slice(0, 10)}.json`, JSON.stringify({ ...index, conversations }));
    else await save("indice.json", JSON.stringify(index, null, 1));
    draw({ title: "Backup das conversas", big: `${rows.length} de ${chats.length}`, fraction: chats.length ? rows.length / chats.length : 1, lines: [`${messages} mensagens · ${incomplete.length} parciais · ${failed.length} com erro`, stopping ? "Parado. O que carregou foi salvo em Downloads." : "Pronto. O arquivo foi salvo em Downloads."], stoppable: false });
    return { ok: true, chats: rows.length, messages, incomplete, failed };
  }

  let stopping = false;
  /** Ends run or retry after the current attempt. */
  function stop() {
    stopping = true;
  }

  // An attempt that brings no message at all means the web has no more of the chat's history: it asks the phone for
  // older messages, and a phone that is off, lost or logged out never answers. More patience does not change that
  // (seen on 2026-12-20: 4 passes, up to 8 s × 11 requests, 0 more chats complete), so the chat leaves the queue.
  const NO_HISTORY = "sem-historico-no-web";
  const MAX_WAIT_MS = 8000;
  const MAX_STILL = 15;
  /** @param {{waitMs: number, still: number}} p */
  const grow = (p) => ({ waitMs: Math.min(MAX_WAIT_MS, p.waitMs * 2), still: Math.min(MAX_STILL, p.still + 2) });

  /** @param {any} step */
  function logRetry(step) {
    if (typeof console === "undefined") return;
    const state = step.complete ? "completa" : "parcial";
    console.log(`[waBackup] passada ${step.pass} · ${step.done}/${step.total} · tentativa ${step.attempt} ${state} · ${step.complete_total} completas · paciência ${step.waitMs} ms × ${step.still}`);
  }

  /**
   * Tries again every chat that has not reached the start of its history, in a queue: two attempts each, then the
   * chat goes to the end of the queue and the next one is tried. The patience (the wait after each request and how
   * many requests in a row may bring nothing) grows on each new pass, and at once when an attempt that stopped still
   * brought messages, a sign the patience was short. A chat whose attempt brings no message leaves the queue with
   * `sem-historico-no-web`. Saves one file with the chats it tried.
   * @param {{save?: (name: string, text: string) => unknown, progress?: (step: any) => unknown, maxPasses?: number, attemptsPerTurn?: number, waitMs?: number, still?: number}} [options]
   */
  async function retry({ save = download, progress = showRetry, maxPasses = 5, attemptsPerTurn = 2, waitMs = 500, still = 3 } = {}) {
    const c = req("WAWebCollections");
    if (!c || !c.Chat) return { ok: false, reason: "no-modules" };
    const loader = req("WAWebChatLoadMessages");
    if (!loader || typeof loader.loadEarlierMsgs !== "function") return { ok: false, reason: "no-loader" };
    const ended = (/** @type {any} */ chat) => Boolean((chat.msgs && chat.msgs.msgLoadState && chat.msgs.msgLoadState.noEarlierMsgs) || chat.noEarlierMsgs);
    const kind = (/** @type {any} */ chat) => String((chat.id && chat.id._serialized) || "").split("@")[1] || "";
    const targets = c.Chat.getModelsArray()
      .slice()
      .sort((/** @type {any} */ a, /** @type {any} */ b) => (b.t || 0) - (a.t || 0))
      .filter((/** @type {any} */ chat) => !ended(chat) && !["broadcast", "newsletter"].includes(kind(chat)));
    /** @type {Map<any, {attempts: number, complete: boolean, reason: string}>} */
    const state = new Map(targets.map((/** @type {any} */ chat) => [chat, { attempts: 0, complete: false, reason: "" }]));
    let patience = { waitMs, still };
    let queue = targets.slice();
    let pass = 1;
    let complete = 0;
    stopping = false;
    while (queue.length && pass <= maxPasses && !stopping) {
      /** @type {any[]} */
      const next = [];
      let done = 0;
      const total = queue.length;
      for (const chat of queue) {
        if (stopping) { next.push(chat); continue; }
        const entry = /** @type {{attempts: number, complete: boolean, reason: string}} */ (state.get(chat));
        let gaveUp = false;
        for (let turn = 0; turn < attemptsPerTurn && !entry.complete && !gaveUp && !stopping; turn += 1) {
          const before = loaded(chat).length;
          const used = patience;
          let history;
          try {
            history = await loadHistory(chat, loader, DEFAULT_ROUNDS, used);
          } catch (error) {
            history = { complete: false, reason: String(error) };
          }
          entry.attempts += 1;
          if (history.complete) { entry.complete = true; complete += 1; }
          else if (loaded(chat).length > before) { patience = grow(patience); entry.reason = history.reason || "unknown"; }
          else { gaveUp = true; entry.reason = NO_HISTORY; }
          const last = entry.complete || gaveUp || turn === attemptsPerTurn - 1;
          progress({ pass, done: done + (last ? 1 : 0), total, retried: targets.length, chat: titleOf(chat), attempt: entry.attempts, complete: entry.complete, gave_up: gaveUp, complete_total: complete, waitMs: used.waitMs, still: used.still });
        }
        done += 1;
        if (!entry.complete && !gaveUp) next.push(chat);
      }
      queue = next;
      if (queue.length && !stopping) { patience = grow(patience); pass += 1; }
    }
    const conversations = targets.map((/** @type {any} */ chat) => {
      const name = titleOf(chat);
      const entry = /** @type {{attempts: number, complete: boolean, reason: string}} */ (state.get(chat));
      return { chat: name, id: String((chat.id && chat.id._serialized) || ""), complete: entry.complete, attempts: entry.attempts, reason: entry.complete ? undefined : entry.reason, messages: shape(chat, name) };
    });
    const partial = conversations.filter((x) => !x.complete).map((x) => ({ name: x.chat, attempts: x.attempts, reason: x.reason }));
    const when = stamp(Date.now() / 1000);
    const summary = { at: when, retried: targets.length, complete, partial, stopped: stopping, passes: Math.min(pass, maxPasses), waitMs: patience.waitMs, still: patience.still };
    await save(`whatsapp-backup-retentativa-${when.slice(0, 10)}.json`, JSON.stringify({ ...summary, conversations }));
    const noHistory = partial.filter((x) => x.reason === NO_HISTORY).length;
    draw({ title: "Nova tentativa das parciais", big: `${complete} de ${targets.length} completas`, fraction: targets.length ? (targets.length - partial.length) / targets.length : 1, lines: [`${noHistory} sem histórico no Web · ${partial.length - noHistory} ainda parciais`, stopping ? "Parado. O que carregou foi salvo em Downloads." : "Pronto. O arquivo foi salvo em Downloads."], stoppable: false });
    return { ok: true, ...summary };
  }

  /** @type {any} */ (window).waBackup = { run, retry, stop };
})();
