#!/usr/bin/env node
// @ts-check
// Copies the history of each backed-up chat into a meeting notes block on its WhatsApp profile in Notion, in the
// notes section, as it is in the Markdown file. The public API cannot create a meeting notes block nor write inside
// one, so only the Notion MCP connected can: this script writes, for each profile, the exact Markdown the MCP call
// takes, and later checks, through the API, that the text Notion saved is the text of the chat.
//
//   node whatsapp_history_to_meeting_notes.js --prepare --backup <backup.json> --log <whatsapp-historico log> --out <dir>
//   node whatsapp_history_to_meeting_notes.js --verify --backup <backup.json> --out <dir>
//
// --prepare skips a profile that already has a meeting notes block, and writes <dir>/manifest.tsv (page, file,
// characters). --verify writes <dir>/verify.tsv: ok, missing (no block), duplicate (more than one) or different.
// The message text is escaped where Notion would read it as formatting, like the $ of "R$ 50", so it shows as written.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { api } from "./whatsapp_profiles_to_notion.js";
import { heading, markdown, summary } from "./whatsapp_history_to_notion.js";

const MEDIA = { audio: "áudio", image: "imagem", video: "vídeo", doc: "documento" };

/** Escapes what Notion-flavored Markdown reads as formatting. @param {string} text */
export const escapeText = (text) =>
  text
    .replace(/[\\$*_<[\]`~]/g, (c) => `\\${c}`)
    // A line that starts like a list or a quote ("1.", "2)", ">", "-", "+", "#") would lose the mark in Notion.
    .replace(/^(\s*)(\d+)([.)])/gm, "$1$2\\$3")
    .replace(/^(\s*)([>+#-])/gm, "$1\\$2");

/** "2026-12-14 08:05" → "14/12/2026". @param {string} at */
const day = (at) => at.slice(0, 10).split("-").reverse().join("/");

/** @param {any} m */
function line(m) {
  const kinds = (m.media || []).map((/** @type {string} */ k) => `[${/** @type {any} */ (MEDIA)[k] || k}]`);
  const text = String(m.text || "").trim();
  const body = [...kinds.map(escapeText), escapeText(text)].filter(Boolean).join(" ") || escapeText(`[${m.type}]`);
  const who = m.out ? "Você (oRnii)" : escapeText(String(m.author));
  return `- ${m.at.slice(11, 16)} **${who}:** ${body.replace(/\n/g, "\n  ")}`;
}

/**
 * The MCP Markdown of the meeting notes block: the chat file, escaped, in the notes section.
 * @param {any} conversation @param {{name: string, date: string}} options
 */
export function meetingNotes(conversation, { name, date }) {
  const parts = [`# Conversa no WhatsApp com ${escapeText(name)}`, "", escapeText(summary(conversation, { date })), ""];
  let current = "";
  for (const m of conversation.messages.filter((/** @type {any} */ x) => !x.system)) {
    const d = day(m.at);
    if (d !== current) {
      if (current) parts.push("");
      parts.push(`## ${d}`, "");
      current = d;
    }
    parts.push(line(m));
  }
  return `<meeting-notes>${heading(date)}<meeting-notes-section-notes>\n${parts.join("\n")}\n</meeting-notes-section-notes></meeting-notes>`;
}

/** The chat as the Markdown file has it, to compare with what Notion saved. @param {any} conversation @param {{name: string, date: string}} options */
export const plainOf = (conversation, options) => markdown(conversation, options);

/** Same text, ignoring Markdown marks, escapes and spaces. @param {string} saved @param {string} expected */
export function sameText(saved, expected) {
  // Notion saves accents composed (NFC) and drops zero-width characters.
  const key = (/** @type {string} */ s) => s.normalize("NFC").replace(/[\s*#\-\\\u200b-\u200d\u2060\ufeff]/g, "");
  return key(saved) === key(expected);
}

/** @param {string} id */
function children(id) {
  /** @type {any[]} */
  const out = [];
  let cursor = "";
  do {
    const page = api(`v1/blocks/${id}/children?page_size=100${cursor ? `&start_cursor=${cursor}` : ""}`);
    out.push(...page.results);
    cursor = page.has_more ? page.next_cursor : "";
  } while (cursor);
  return out;
}

/** All the text under a block, one line per block. @param {string} id @returns {string} */
/**
 * Text of a Notion rich text array. A link to a Notion page is saved as a page mention that shows the page title, so it is read by its address, as the chat wrote it.
 * @param {any[]} richText
 */
export const richTextOf = (richText) => richText.map((t) => (t.type === "mention" && t.href ? t.href : t.plain_text)).join("");

function textUnder(id) {
  return children(id)
    .map((b) => {
      const own = richTextOf((b[b.type] && b[b.type].rich_text) || []);
      return [own, b.has_children ? textUnder(b.id) : ""].filter(Boolean).join("\n");
    })
    .join("\n");
}

/** @param {string} page */
const notesBlocks = (page) => children(page).filter((b) => b.type === "meeting_notes");

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  /** @type {Record<string, string | boolean>} */
  const args = {};
  const argv = process.argv.slice(2);
  for (let i = 0; i < argv.length; i++) {
    const key = argv[i].replace(/^--/, "");
    if (argv[i + 1] && !argv[i + 1].startsWith("--")) args[key] = argv[++i];
    else args[key] = true;
  }
  const backup = JSON.parse(readFileSync(String(args.backup), "utf8"));
  const date = String(backup.at || "").slice(0, 10) || new Date().toISOString().slice(0, 10);
  const byId = new Map(backup.conversations.map((/** @type {any} */ c) => [c.id, c]));
  const out = String(args.out);
  mkdirSync(out, { recursive: true });

  if (args.prepare) {
    const sent = readFileSync(String(args.log), "utf8").split("\n").filter((l) => l.startsWith("send")).map((l) => l.split("\t"));
    const rows = [];
    for (const [, page, id] of sent) {
      const c = /** @type {any} */ (byId.get(id));
      if (!c || notesBlocks(page).length) continue;
      const text = meetingNotes(c, { name: c.chat, date });
      const file = join(out, `${page}.md`);
      writeFileSync(file, text);
      rows.push([page, file, text.length, id].join("\t"));
    }
    writeFileSync(join(out, "manifest.tsv"), `${rows.join("\n")}\n`);
    console.log(JSON.stringify({ preparar: rows.length, manifesto: join(out, "manifest.tsv") }));
  }

  if (args.verify) {
    const rows = readFileSync(join(out, "manifest.tsv"), "utf8").split("\n").filter(Boolean).map((l) => l.split("\t"));
    /** @type {Record<string, number>} */
    const count = {};
    const lines = [];
    for (const [page, , , id] of rows) {
      const c = /** @type {any} */ (byId.get(id));
      const blocks = notesBlocks(page);
      let state = "ok";
      if (!blocks.length) state = "missing";
      else if (blocks.length > 1) state = "duplicate";
      else if (!sameText(textUnder(blocks[0].meeting_notes.children.notes_block_id), plainOf(c, { name: c.chat, date }))) state = "different";
      count[state] = (count[state] || 0) + 1;
      lines.push([state, page, id].join("\t"));
    }
    writeFileSync(join(out, "verify.tsv"), `${lines.join("\n")}\n`);
    console.log(JSON.stringify(count));
  }
}
