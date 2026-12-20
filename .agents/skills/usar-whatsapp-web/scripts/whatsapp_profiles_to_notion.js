#!/usr/bin/env node
// @ts-check
// Registers one WhatsApp profile per individual chat in a Notion list of social profiles, from the
// whatsapp-telefones-<date>.json that the WhatsApp Web tab saved (rows of {id, chat, telefone, nome_salvo, pushname,
// nome_verificado, empresa}). It runs on the Mac through the Notion CLI (`ntn api`, already logged in), so no chat
// passes through the model.
//
//   node whatsapp_profiles_to_notion.js --phones ~/Downloads/whatsapp-telefones-2026-12-20.json \
//     --profiles <profiles data source id> --people <people data source id> --channel <WhatsApp channel page id> \
//     [--template <page id whose icon new profiles get>] [--write]
//
// Without --write it only reads Notion and prints the counts of what it would do (a dry run). With --write it creates
// and fills, one call at a time, and appends each change to whatsapp-perfis-<date>.log next to the phones file.
// Duplicates: it reads every profile of the list, whatever its channel, and matches a number by the title or the
// wa.me link, with and without the 9 after a Brazilian area code. A number that already has a profile is only
// completed in its empty fields; a number with two profiles is left alone and reported, to merge by hand. A person is
// linked only when exactly one person of the people list has that phone. Running it again creates nothing twice,
// because the profiles it created are read back as existing.

import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const TITLE = "Handle (canônico)";
const URL_PROP = "URL do perfil (canônica)";
const SHOWN = "Nome exibido";
const PERSON = "Pessoa";
const NOTE = "Observações";
const CHANNEL = "Canal";
const PHONE = "Telefone";

/** Digits of a phone, a wa.me link or a title; "" when it is not a phone. @param {string} text */
function digits(text) {
  const raw = String(text || "").trim();
  const link = raw.match(/wa\.me\/(\d+)/);
  if (link) return link[1];
  if (!/^\+?[\d\s().-]{8,}$/.test(raw)) return "";
  const d = raw.replace(/\D/g, "");
  return d.length >= 10 && d.length <= 15 ? d : "";
}

/**
 * The key two spellings of the same number share: a Brazilian mobile loses the 9 after the area code, since WhatsApp
 * shows some numbers without it. A landline (first local digit 2 to 5) keeps its 8 digits.
 * @param {string} text
 */
export function phoneKey(text) {
  const d = digits(text);
  if (!d) return "";
  if (d.startsWith("55") && d.length === 13 && d[4] === "9") return d.slice(0, 4) + d.slice(5);
  return d;
}

/** The title of a new profile: + and the digits, a Brazilian mobile with the 9. @param {string} text */
export function phoneTitle(text) {
  const d = digits(text);
  if (d.startsWith("55") && d.length === 12 && "6789".includes(d[4])) return `+${d.slice(0, 4)}9${d.slice(4)}`;
  return `+${d}`;
}

/** @param {any} page @param {string} name */
function text(page, name) {
  const p = page.properties[name];
  if (!p) return "";
  if (p.type === "title") return p.title.map((/** @type {any} */ t) => t.plain_text).join("");
  if (p.type === "rich_text") return p.rich_text.map((/** @type {any} */ t) => t.plain_text).join("");
  if (p.type === "url") return p.url || "";
  if (p.type === "phone_number") return p.phone_number || "";
  return "";
}

/** @param {any} page @param {string} name @returns {string[]} */
const relation = (page, name) => ((page.properties[name] && page.properties[name].relation) || []).map((/** @type {any} */ r) => r.id);

/** Profiles by phone key, from the title or the wa.me link. @param {any[]} pages @returns {Map<string, any[]>} */
export function indexProfiles(pages) {
  /** @type {Map<string, any[]>} */
  const index = new Map();
  for (const page of pages) {
    const keys = new Set([phoneKey(text(page, TITLE)), phoneKey(text(page, URL_PROP))].filter(Boolean));
    for (const key of keys) index.set(key, [...(index.get(key) || []), page]);
  }
  return index;
}

/** People ids by phone key. @param {any[]} pages @returns {Map<string, string[]>} */
export function indexPeople(pages) {
  /** @type {Map<string, string[]>} */
  const index = new Map();
  for (const page of pages) {
    const key = phoneKey(text(page, PHONE));
    if (key) index.set(key, [...(index.get(key) || []), page.id]);
  }
  return index;
}

/** @param {string} iso */
const brDate = (iso) => iso.split("-").reverse().join("/");

/**
 * What to do with each row: create, update (only empty fields), keep, duplicate (two profiles have the number) or
 * no-phone. Pure: it reads nothing and writes nothing.
 * @param {any[]} rows @param {Map<string, any[]>} profiles @param {Map<string, string[]>} people @param {{date: string}} options
 */
export function plan(rows, profiles, people, { date }) {
  /** @type {Set<string>} */
  const seen = new Set();
  return rows.map((row) => {
    const key = phoneKey(row.telefone);
    const base = { chat: row.chat, business: Boolean(row.empresa) };
    if (!key) return { ...base, action: "no-phone" };
    if (seen.has(key)) return { ...base, action: "keep", repeated: true };
    seen.add(key);
    const owners = people.get(key) || [];
    const personId = owners.length === 1 ? owners[0] : undefined;
    const shown = String(row.nome_verificado || row.pushname || row.nome_salvo || "").trim();
    const found = profiles.get(key) || [];
    if (found.length > 1) return { ...base, action: "duplicate", pages: found.map((p) => p.id) };
    if (found.length === 1) {
      const page = found[0];
      /** @type {Record<string, string>} */
      const fields = {};
      if (!text(page, SHOWN) && shown) fields.shown = shown;
      if (!relation(page, PERSON).length && personId) fields.person = personId;
      return Object.keys(fields).length ? { ...base, action: "update", page: page.id, fields } : { ...base, action: "keep" };
    }
    const title = phoneTitle(row.telefone);
    /** @type {Record<string, string>} */
    const fields = { title, url: `https://wa.me/${title.slice(1)}`, shown };
    if (personId) fields.person = personId;
    const saved = String(row.nome_salvo || "").trim();
    fields.note = `Cadastrado do backup do WhatsApp Web da oRnii em ${brDate(date)}.${saved ? ` Nome salvo na agenda: ${saved}.` : ""}`;
    if (!shown) delete fields.shown;
    return { ...base, action: "create", fields, ...(owners.length > 1 ? { ambiguousPerson: true } : {}) };
  });
}

/** Calls the public Notion API through the CLI. @param {string} path @param {unknown} [body] @param {string} [method] */
export function api(path, body, method) {
  const args = ["api", path];
  if (body !== undefined) args.push("-d", JSON.stringify(body));
  if (method) args.push("-X", method);
  // A request that fails, often for the rate limit, is tried again after 2, 4 and 8 s before the error goes up.
  for (let attempt = 0; ; attempt += 1) {
    try {
      return JSON.parse(execFileSync("ntn", args, { encoding: "utf8", maxBuffer: 1e9, stdio: ["ignore", "pipe", "pipe"] }));
    } catch (error) {
      if (attempt >= 3) throw error;
      execFileSync("sleep", [String(2 ** (attempt + 1))]);
    }
  }
}

/** Every page of a data source. @param {string} id */
export function all(id) {
  /** @type {any[]} */
  const pages = [];
  let cursor;
  do {
    /** @type {any} */
    const body = { page_size: 100 };
    if (cursor) body.start_cursor = cursor;
    const res = api(`v1/data_sources/${id}/query`, body);
    pages.push(...res.results);
    cursor = res.has_more ? res.next_cursor : undefined;
  } while (cursor);
  return pages;
}

/** @param {string} value */
const rich = (value) => ({ rich_text: [{ text: { content: value.slice(0, 2000) } }] });

/** @param {Record<string, string>} fields @param {string} channel */
function properties(fields, channel) {
  /** @type {Record<string, unknown>} */
  const out = {};
  if (fields.title) {
    out[TITLE] = { title: [{ text: { content: fields.title } }] };
    out[CHANNEL] = { relation: [{ id: channel }] };
  }
  if (fields.url) out[URL_PROP] = { url: fields.url };
  if (fields.shown) out[SHOWN] = rich(fields.shown);
  if (fields.person) out[PERSON] = { relation: [{ id: fields.person }] };
  if (fields.note) out[NOTE] = rich(fields.note);
  return out;
}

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
  for (const need of ["phones", "profiles", "people", "channel"]) {
    if (!args[need]) { console.error(`falta --${need}`); process.exit(2); }
  }
  const phonesFile = String(args.phones);
  const data = JSON.parse(readFileSync(phonesFile, "utf8"));
  const date = String(data.at || new Date().toISOString()).slice(0, 10);
  const profiles = indexProfiles(all(String(args.profiles)));
  const people = indexPeople(all(String(args.people)));
  const steps = plan(data.rows, profiles, people, { date });

  /** @type {Record<string, number>} */
  const count = {};
  for (const s of steps) count[s.action] = (count[s.action] || 0) + 1;
  const created = steps.filter((s) => s.action === "create");
  console.log(JSON.stringify({
    conversas: steps.length,
    criar: count.create || 0,
    criarLigadosAPessoa: created.filter((s) => s.fields && s.fields.person).length,
    criarContaComercial: created.filter((s) => s.business).length,
    completar: count.update || 0,
    manter: count.keep || 0,
    duplicadosNoNotion: count.duplicate || 0,
    pessoaAmbigua: steps.filter((s) => s.ambiguousPerson).length,
    semTelefone: count["no-phone"] || 0,
    gravou: Boolean(args.write),
  }, null, 1));
  if (!args.write) return;

  const icon = args.template ? api(`v1/pages/${args.template}`).icon : undefined;
  const log = join(dirname(phonesFile), `whatsapp-perfis-${date}.log`);
  let done = 0;
  for (const s of steps) {
    if (s.action !== "create" && s.action !== "update") continue;
    try {
      if (s.action === "create") {
        const page = api("v1/pages", { parent: { data_source_id: args.profiles }, ...(icon ? { icon } : {}), properties: properties(s.fields, String(args.channel)) });
        appendFileSync(log, `create\t${page.id}\t${s.fields.title}\n`);
      } else {
        api(`v1/pages/${s.page}`, { properties: properties(s.fields, String(args.channel)) }, "PATCH");
        appendFileSync(log, `update\t${s.page}\t${Object.keys(s.fields).join(",")}\n`);
      }
    } catch (error) {
      appendFileSync(log, `error\t${s.page || s.fields.title}\t${String(/** @type {any} */ (error).message).slice(0, 200)}\n`);
    }
    done += 1;
    if (done % 25 === 0) console.log(`${done} gravados`);
  }
  console.log(`${done} gravados; registro em ${log}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
