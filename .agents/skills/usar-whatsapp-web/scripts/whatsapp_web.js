// @ts-check
// Runs inside the WhatsApp Web tab, with the person's session. Send this file once per page; it installs `waWeb`:
//   await waWeb.scanList({ list: "Em triagem" })        // every row: name, time, preview, lists, unread
//   await waWeb.findRow("Rafinha Medeiros")             // scrolls to the row; click or right-click its selector
//   await waWeb.readSince("2026-12-14T19:00")           // the open chat, from the cut on (no cut: from our last message)
//   waWeb.checkedLists()                                // with the "Escolher lista" dialog open
//   await waWeb.setLists({ remove: ["Aguardando retorno"], add: ["Ação pendente"] })
//   waWeb.confirmLists()
//   waWeb.out(result, 0)                                // part 0 of the result, safe for the extension
// Every function returns `ok` and, when it fails, a `reason`. Nothing here sends, reacts, favorites or deletes.
// The Chrome extension refuses output with a URL or with `=&?%;` and cuts it near 1,000 characters: return
// results through `out`, part by part. The list and the chat are virtualized: rows that leave the screen leave
// the DOM, so both readers gather rows while they scroll. Never press Escape to close a menu: it closes the chat.

(() => {
  const STEP_WAIT_MS = 350;
  const LOAD_WAIT_MS = 900;
  const PART = 900;
  const UNREAD = /(\d+) mensage(?:m|ns) não lida/i;
  const TIME = /^(\d\d:\d\d|ontem|hoje|\d\d\/\d\d\/\d{4}|segunda-feira|terça-feira|quarta-feira|quinta-feira|sexta-feira|sábado|domingo)$/i;
  const SENT = /ic-(read|delivered|sent)|msg-(dbl)?check/;
  const PRE = /^\[(\d\d):(\d\d), (\d\d)\/(\d\d)\/(\d{4})\] (.*?):\s*$/;
  // How the page marks a message of ours. The `.message-out` class is gone from current builds; the screen
  // reader prefix "Você:" is on every message of ours, and `tail-out` only on the first of a run.
  const OUT_MARKS = ['[aria-label="Você:"]', '[aria-label="You:"]', '[data-testid="tail-out"]', ".message-out"];

  /** @param {number} ms */
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  /** @param {any} node */
  const lines = (node) => String(node.innerText || "").split("\n").map((l) => l.trim()).filter(Boolean);

  /** A list label is shown in capitals; a line of digits is a counter. @param {string} line */
  const isList = (line) => /\p{Lu}/u.test(line) && line === line.toLocaleUpperCase("pt-BR") && line.length >= 2;

  /**
   * The fields of a chat row. A leading line of up to two capitals is the avatar's initials, not the name.
   * @param {any} node
   */
  function parseRow(node) {
    let ls = lines(node);
    // The unread count can come before the name, and an avatar without a photo shows its initials first.
    const unreadLine = ls.find((l) => UNREAD.test(l));
    const unread = unreadLine ? Number((unreadLine.match(UNREAD) || [])[1]) : 0;
    ls = ls.filter((l) => l !== unreadLine);
    if (ls.length > 2 && !TIME.test(ls[1]) && TIME.test(ls[2])) ls = ls.slice(1);
    const [name = "", time = "", ...rest] = ls;
    // The lists are the run of capital lines at the end: a preview written in capitals is not a list.
    let start = rest.length;
    while (start > 0 && isList(rest[start - 1])) start -= 1;
    let lists = rest.slice(start).filter((l) => l !== name.toLocaleUpperCase("pt-BR"));
    let preview = rest.slice(0, start).filter((l) => !/^\d+$/.test(l)).join(" ");
    // In a narrow window the list chips share a line with the preview, and the ones that do not fit hide
    // behind a "+N" chip whose title names them. The chips are the leaf spans shown in capitals.
    const chips = [...node.querySelectorAll("span")].filter(
      (e) => !(e.children && e.children.length) && window.getComputedStyle(e).textTransform === "uppercase",
    );
    if (chips.length) {
      const shown = chips.map((e) => String(e.innerText || e.textContent || "").trim()).filter((t) => !/^\+\d+$/.test(t));
      const more = [...node.querySelectorAll("span")].filter((e) => /^\+\d+$/.test(String(e.innerText || e.textContent || "").trim()));
      const hidden = more.flatMap((e) => String(e.getAttribute("title") || "").split(/,\s*/));
      lists = [...new Set([...shown, ...hidden].filter(Boolean).map((t) => t.toLocaleUpperCase("pt-BR")))];
      // The chips come at the end: strip them from there, so a word like "BH" in the preview stays.
      const tails = [...shown, ...lists].filter(Boolean).sort((x, y) => y.length - x.length);
      let text = rest.filter((l) => !/^\d+$/.test(l) && !/^\+\d+$/.test(l) && !tails.includes(l)).join(" ").trim();
      for (let found = true; found; ) {
        text = text.replace(/\s*\+\d+$/, "");
        const t = tails.find((x) => text.endsWith(x));
        found = Boolean(t);
        if (t) text = text.slice(0, -t.length).trim();
      }
      preview = text;
    }
    preview = preview.slice(0, 160);
    // The sent ticks show that the last message is ours. The icon name is in data-icon or in the svg's title.
    const sent = [...node.querySelectorAll("[data-icon], svg title")].some((i) => SENT.test(i.getAttribute("data-icon") || i.textContent || i.innerText || ""));
    return { name, time, preview, lists, unread, sent };
  }

  /** @param {string | RegExp} want @param {string} name */
  const sameName = (want, name) => (typeof want === "string" ? name === want : want.test(name));

  /**
   * Walks the chat list from the top, calling `visit` with each visible row, until it returns true or the list ends.
   * @param {(node: any) => boolean | void} visit
   */
  async function walkList(visit) {
    const pane = window.document.querySelector("#pane-side");
    if (!pane) return false;
    pane.scrollTop = 0;
    await sleep(STEP_WAIT_MS);
    let last = -1;
    for (let i = 0; i < 400; i++) {
      for (const node of pane.querySelectorAll('[role="row"]')) if (visit(node)) return true;
      if (pane.scrollTop === last) break;
      last = pane.scrollTop;
      pane.scrollTop = pane.scrollTop + Math.max(1, pane.clientHeight * 0.8);
      await sleep(STEP_WAIT_MS);
    }
    return false;
  }

  /**
   * Every row of the chat list, read once. With `list`, only the rows that show that list.
   * @param {{list?: string}} [options]
   */
  async function scanList({ list } = {}) {
    /** @type {Map<string, ReturnType<typeof parseRow>>} */
    const seen = new Map();
    const pane = window.document.querySelector("#pane-side");
    if (!pane) return { ok: false, reason: "no-chat-list" };
    await walkList((node) => {
      const row = parseRow(node);
      if (row.name) seen.set(`${row.name}|${row.time}|${row.preview}`, row);
    });
    pane.scrollTop = 0;
    const wanted = list ? list.toLocaleUpperCase("pt-BR") : "";
    const rows = [...seen.values()].filter((r) => !wanted || r.lists.includes(wanted));
    return { ok: true, count: rows.length, rows };
  }

  /**
   * Scrolls the list to the row of `name` and marks it, so a click or right-click can target its selector.
   * With `list`, the row must show that list (a community has several rows with the same name).
   * @param {string | RegExp} name
   * @param {{list?: string}} [options]
   */
  async function findRow(name, { list } = {}) {
    const wanted = list ? list.toLocaleUpperCase("pt-BR") : "";
    let target = null;
    await walkList((node) => {
      const row = parseRow(node);
      if (sameName(name, row.name) && (!wanted || row.lists.includes(wanted))) { target = { node, row }; return true; }
      return false;
    });
    if (!target) return { ok: false, reason: "not-found" };
    const { node, row } = /** @type {{node: any, row: any}} */ (target);
    const pane = window.document.querySelector("#pane-side");
    for (const other of pane.querySelectorAll('[role="row"]')) if (other !== node && other.getAttribute("data-wa-target")) other.setAttribute("data-wa-target", "");
    node.setAttribute("data-wa-target", "1");
    node.scrollIntoView({ block: "center" });
    return { ok: true, selector: '#pane-side [data-wa-target="1"]', row };
  }

  /** The element that scrolls the open chat's history. */
  function chatScroller() {
    let node = window.document.querySelector('#main [role="row"]');
    while (node && !(node.scrollHeight > node.clientHeight + 50 && window.getComputedStyle(node).overflowY !== "visible")) node = node.parentElement;
    return node;
  }

  /** @param {any} node */
  function parseMessage(node) {
    const preNode = node.querySelector("[data-pre-plain-text]");
    const pre = preNode ? preNode.getAttribute("data-pre-plain-text") || "" : "";
    const m = pre.match(PRE);
    const date = m ? new Date(Number(m[5]), Number(m[4]) - 1, Number(m[3]), Number(m[1]), Number(m[2])) : null;
    const media = [];
    // A voice note shows its playback speed, like "1,0×", even when no audio element is rendered.
    if (node.querySelector('audio') || node.querySelector('[data-icon*="audio"]') || node.querySelector('[data-icon*="ptt"]') || /\d,\d×/.test(lines(node).join(" "))) media.push("audio");
    if (node.querySelector('img[src^="blob:"]')) media.push("image");
    if (node.querySelector('[data-icon*="document"]')) media.push("doc");
    return {
      key: pre + lines(node).join(" ").slice(0, 80),
      date,
      at: m ? `${m[5]}-${m[4]}-${m[3]} ${m[1]}:${m[2]}` : null,
      author: m ? m[6] : null,
      out: OUT_MARKS.some((mark) => Boolean(node.querySelector(mark))),
      system: !m,
      text: lines(node).join(" "),
      media,
    };
  }

  /**
   * The open chat's messages, in order. With `cut` (an ISO local date and time), from the cut on; without it,
   * from our last message on. Scrolls the history up until it passes the cut, gathering rows as they show.
   * @param {string} [cut]
   */
  async function readSince(cut) {
    const header = window.document.querySelector("#main header");
    const scroller = chatScroller();
    if (!header || !scroller) return { ok: false, reason: "no-open-chat" };
    const cutDate = cut ? new Date(cut) : null;
    /** @type {ReturnType<typeof parseMessage>[]} */
    let ordered = [];
    const known = new Set();
    let reachedCut = false;
    let still = 0;
    for (let i = 0; i < 80 && !reachedCut; i++) {
      const view = [...window.document.querySelectorAll('#main [role="row"]')].map(parseMessage).filter((m) => m.text);
      const firstKnown = view.findIndex((m) => known.has(m.key));
      const fresh = (firstKnown === -1 ? view : view.slice(0, firstKnown)).filter((m) => !known.has(m.key));
      ordered = fresh.concat(ordered);
      for (const m of fresh) known.add(m.key);
      if (cutDate) reachedCut = view.some((m) => m.date && m.date < cutDate);
      else reachedCut = view.some((m) => m.out);
      if (reachedCut) break;
      const before = scroller.scrollTop;
      scroller.scrollTop = before - Math.max(1, scroller.clientHeight * 0.8);
      await sleep(scroller.scrollTop === 0 ? LOAD_WAIT_MS : STEP_WAIT_MS);
      still = scroller.scrollTop === before ? still + 1 : 0;
      if (still >= 3) break;
    }
    scroller.scrollTop = scroller.scrollHeight;
    // A photo or a voice note has no header: it takes its own time, on the day of the last dated message,
    // or the day after when the time is earlier.
    let lastDate = null;
    for (const m of ordered) {
      if (m.date) { lastDate = m.date; continue; }
      const t = m.text.match(/(\d\d):(\d\d)$/);
      if (!lastDate || !t) continue;
      const d = new Date(lastDate.getFullYear(), lastDate.getMonth(), lastDate.getDate(), Number(t[1]), Number(t[2]));
      if (d < lastDate) d.setDate(d.getDate() + 1);
      const pad = (/** @type {number} */ n) => String(n).padStart(2, "0");
      Object.assign(m, { date: d, system: false, at: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${t[1]}:${t[2]}` });
      lastDate = d;
    }
    let kept;
    if (cutDate) {
      let inRange = !reachedCut;
      kept = ordered.filter((m) => {
        if (m.date) inRange = m.date >= cutDate;
        return inRange;
      });
    } else {
      const lastOut = ordered.map((m) => m.out).lastIndexOf(true);
      kept = lastOut === -1 ? ordered : ordered.slice(lastOut);
    }
    const messages = kept.map(({ key, date, ...m }) => m);
    return { ok: true, chat: lines(header)[0] || "", complete: reachedCut, count: messages.length, messages };
  }

  /** The checkboxes of the open "Escolher lista" dialog, with the name of each list. */
  function listBoxes() {
    const boxes = [...window.document.querySelectorAll('[role="dialog"] [role="checkbox"], [role="dialog"] input[type="checkbox"]')];
    return boxes.map((box) => {
      let node = box;
      let name = "";
      for (let k = 0; k < 6 && node && !name; k++) {
        node = node.parentElement;
        name = node ? lines(node)[0] || "" : "";
      }
      const checked = (box.getAttribute("aria-checked") || String(Boolean(box.checked))) === "true";
      return { box, name, checked };
    });
  }

  /** The lists checked in the open dialog. */
  function checkedLists() {
    return listBoxes().filter((b) => b.checked).map((b) => b.name);
  }

  /**
   * Unchecks `remove` and checks `add` in the open dialog. Never creates a list: a name the dialog does not
   * have stops everything before any click. Does not press OK.
   * @param {{add?: string[], remove?: string[]}} change
   */
  async function setLists({ add = [], remove = [] }) {
    const boxes = listBoxes();
    if (!boxes.length) return { ok: false, reason: "no-dialog" };
    const names = boxes.map((b) => b.name);
    const missing = [...add, ...remove].filter((n) => !names.includes(n));
    if (missing.length) return { ok: false, reason: "missing-list", missing };
    const before = checkedLists();
    for (const b of boxes) {
      const want = add.includes(b.name) ? true : remove.includes(b.name) ? false : b.checked;
      if (want !== b.checked) { b.box.click(); await sleep(150); }
    }
    return { ok: true, before, after: checkedLists() };
  }

  /** Presses OK in the open dialog. */
  function confirmLists() {
    const ok = [...window.document.querySelectorAll('[role="dialog"] button')].find((b) => String(b.innerText || "").trim() === "OK");
    if (!ok) return { ok: false, reason: "no-ok-button" };
    ok.click();
    return { ok: true };
  }

  /**
   * One part of a value, as text the extension accepts: links become <link>, `=&?%;` become spaces.
   * @param {unknown} value
   * @param {number} [part]
   */
  function out(value, part = 0) {
    const text = (typeof value === "string" ? value : JSON.stringify(value))
      .replace(/https?:\/\/\S+/g, "<link>")
      .replace(/\bwww\.\S+/g, "<link>")
      .replace(/[=&?%;]/g, " ");
    const parts = Math.max(1, Math.ceil(text.length / PART));
    return { part, parts, chunk: text.slice(part * PART, (part + 1) * PART) };
  }

  /** @type {any} */ (window).waWeb = { scanList, findRow, readSince, checkedLists, setLists, confirmLists, out };
})();
