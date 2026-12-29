#!/usr/bin/env node
// @ts-check
// Sends the history of each individual chat of a WhatsApp Web backup to its WhatsApp profile in Notion: one Markdown
// file per chat, uploaded through the Notion CLI (`ntn files create`), and, at the end of the profile page, a heading
// with the backup date, a one-line summary (how many messages, from when to when, complete or partial) and the file.
// It runs on the Mac, so no chat passes through the model.
//
//   node whatsapp_history_to_notion.js --backup ~/Downloads/whatsapp-backup-2026-12-20.json \
//     --phones ~/Downloads/whatsapp-telefones-2026-12-20.json --profiles <profiles data source id> [--only <chat id>] [--write]
//
// Without --write it prints the counts only. A chat finds its profile by the phone of the phones file, as
// whatsapp_profiles_to_notion.js registered it; groups, chats with no message and chats with no profile are skipped and
// counted. A page that already has the heading of this backup date is skipped, so running it again sends nothing twice;
// a newer backup adds its own heading below. The profile's "Última sincronização com o WhatsApp" gets the backup date.
// Each change goes to whatsapp-historico-<date>.log next to the backup.

import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { all, api, indexProfiles, phoneKey } from "./whatsapp_profiles_to_notion.js";

const SYNCED = "Última sincronização com o WhatsApp";
const MEDIA = { audio: "áudio", image: "imagem", video: "vídeo", doc: "documento" };

/** "2026-12-14 08:05" → "14/12/2026". @param {string} at */
const day = (at) => at.slice(0, 10).split("-").reverse().join("/");

/** @param {string} iso */
export const heading = (iso) => `Histórico do WhatsApp (backup de ${day(iso)})`;

/** @param {any} conversation */
const real = (conversation) => conversation.messages.filter((/** @type {any} */ m) => !m.system);

/** @param {any} m */
function line(m) {
  const kinds = (m.media || []).map((/** @type {string} */ k) => `[${/** @type {any} */ (MEDIA)[k] || k}]`);
  const body = [...kinds, String(m.text || "").trim()].filter(Boolean).join(" ") || `[${m.type}]`;
  const who = m.out ? "Você (oRnii)" : m.author;
  return `- ${m.at.slice(11, 16)} **${who}:** ${body.replace(/\n/g, "\n  ")}`;
}

/**
 * The one-line summary that goes on the profile page.
 * @param {any} conversation @param {{date: string}} options
 */
export function summary(conversation, { date }) {
  const list = real(conversation);
  const first = day(list[0].at);
  const last = day(list[list.length - 1].at);
  const count = `${list.length} ${list.length === 1 ? "mensagem" : "mensagens"}`;
  const span = first === last ? `em ${first}` : `de ${first} a ${last}`;
  const state = conversation.complete
    ? "Histórico completo até o começo da conversa."
    : `Histórico parcial: o WhatsApp Web não tinha as mensagens anteriores a ${first}.`;
  return `${count}, ${span}. ${state} Backup do WhatsApp Web da oRnii em ${day(date)}.`;
}

/**
 * The whole chat as Markdown, one section per day.
 * @param {any} conversation @param {{name: string, date: string}} options
 */
export function markdown(conversation, { name, date }) {
  const parts = [`# Conversa no WhatsApp com ${name}`, "", summary(conversation, { date }), ""];
  let current = "";
  for (const m of real(conversation)) {
    const d = day(m.at);
    if (d !== current) {
      if (current) parts.push("");
      parts.push(`## ${d}`, "");
      current = d;
    }
    parts.push(line(m));
  }
  return `${parts.join("\n")}\n`;
}

/**
 * Where each chat goes: send (to a profile page), group, empty or no-profile. Pure.
 * @param {any[]} conversations @param {any[]} rows @param {Map<string, any[]>} profiles
 */
export function planHistory(conversations, rows, profiles) {
  const phones = new Map(rows.map((r) => [r.id, r.telefone]));
  return conversations.map((c) => {
    const base = { chat: c.chat, id: c.id };
    if (!/@(lid|c\.us)$/.test(c.id)) return { ...base, action: "group" };
    if (!real(c).length) return { ...base, action: "empty" };
    const found = profiles.get(phoneKey(phones.get(c.id) || "")) || [];
    if (found.length !== 1) return { ...base, action: "no-profile" };
    return { ...base, action: "send", page: found[0].id, conversation: c };
  });
}

/** @param {any[]} blocks @param {string} date */
export function hasHistory(blocks, date) {
  const title = heading(date);
  return blocks.some((b) => b.type === "heading_3" && b.heading_3.rich_text.map((/** @type {any} */ t) => t.plain_text).join("") === title);
}

/** @param {string} page */
function children(page) {
  /** @type {any[]} */
  const blocks = [];
  let cursor;
  do {
    const res = api(`v1/blocks/${page}/children?page_size=100${cursor ? `&start_cursor=${cursor}` : ""}`);
    blocks.push(...res.results);
    cursor = res.has_more ? res.next_cursor : undefined;
  } while (cursor);
  return blocks;
}

/** @param {string} name @param {string} text */
function upload(name, text) {
  const out = execFileSync("ntn", ["files", "create", "--filename", name, "--content-type", "text/markdown", "--json"], { input: text, encoding: "utf8", maxBuffer: 1e8 });
  return JSON.parse(out).id;
}

/** A file name with no path separators. @param {string} name */
const safe = (name) => name.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60) || "conversa";

/** @param {string[]} argv */
function parse(argv) {
  /** @type {Record<string, string | boolean>} */
  const out = {};
  for (let i = 0; i < argv.length; i += 1) {
    const name = argv[i].replace(/^--/, "");
    if (name === "write") out.write = true;
    else { out[name] = argv[i + 1]; i += 1; }
  }
  return out;
}

function main() {
  const args = parse(process.argv.slice(2));
  for (const need of ["backup", "phones", "profiles"]) {
    if (!args[need]) { console.error(`falta --${need}`); process.exit(2); }
  }
  const backupFile = String(args.backup);
  const backup = JSON.parse(readFileSync(backupFile, "utf8"));
  const rows = JSON.parse(readFileSync(String(args.phones), "utf8")).rows;
  const date = String(backup.at).slice(0, 10);
  const conversations = args.only ? backup.conversations.filter((/** @type {any} */ c) => c.id === args.only) : backup.conversations;
  const steps = planHistory(conversations, rows, indexProfiles(all(String(args.profiles))));

  /** @type {Record<string, number>} */
  const count = {};
  for (const s of steps) count[s.action] = (count[s.action] || 0) + 1;
  const sending = steps.filter((s) => s.action === "send");
  console.log(JSON.stringify({
    conversas: steps.length,
    enviar: count.send || 0,
    enviarCompletas: sending.filter((s) => s.conversation.complete).length,
    mensagens: sending.reduce((n, s) => n + real(s.conversation).length, 0),
    grupos: count.group || 0,
    semMensagem: count.empty || 0,
    semPerfil: count["no-profile"] || 0,
    gravou: Boolean(args.write),
  }, null, 1));
  if (!args.write) return;

  const log = join(dirname(backupFile), `whatsapp-historico-${date}.log`);
  let sent = 0;
  let skipped = 0;
  for (const s of sending) {
    try {
      if (hasHistory(children(s.page), date)) { skipped += 1; continue; }
      const file = upload(`WhatsApp ${safe(s.chat)} ${date}.md`, markdown(s.conversation, { name: s.chat, date }));
      api(`v1/blocks/${s.page}/children`, {
        children: [
          { type: "heading_3", heading_3: { rich_text: [{ text: { content: heading(date) } }] } },
          { type: "paragraph", paragraph: { rich_text: [{ text: { content: summary(s.conversation, { date }) } }] } },
          { type: "file", file: { type: "file_upload", file_upload: { id: file } } },
        ],
      }, "PATCH");
      api(`v1/pages/${s.page}`, { properties: { [SYNCED]: { date: { start: date } } } }, "PATCH");
      appendFileSync(log, `send\t${s.page}\t${s.id}\n`);
      sent += 1;
    } catch (error) {
      appendFileSync(log, `error\t${s.page}\t${s.id}\t${String(/** @type {any} */ (error).message).slice(0, 200)}\n`);
    }
    if ((sent + skipped) % 25 === 0) console.log(`${sent} enviados, ${skipped} já estavam`);
  }
  console.log(`${sent} enviados, ${skipped} já estavam; registro em ${log}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
