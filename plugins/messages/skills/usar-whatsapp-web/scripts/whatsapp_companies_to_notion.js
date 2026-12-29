#!/usr/bin/env node
// @ts-check
// Links each WhatsApp business profile of the Notion social profiles list to its company in the companies list, from
// the whatsapp-telefones-<date>.json that the WhatsApp Web tab saved (the rows with `empresa: true`). It runs on the
// Mac through the Notion CLI (`ntn api`), so no chat passes through the model, and it only links: it creates no company.
//
//   node whatsapp_companies_to_notion.js --phones ~/Downloads/whatsapp-telefones-2026-12-20.json \
//     --profiles <profiles data source id> --companies <companies data source id> [--write]
//
// A company matches by phone (its phone, WhatsApp or alternative phone, with and without the 9 after a Brazilian area
// code) or by the exact name, ignoring accents, case and punctuation, against its name and its alternative spellings.
// The WhatsApp names tried are the verified business name, the name the account set and the name saved in the address
// book. It links only when exactly one company matches; two companies, or a phone and a name that point to different
// ones, are reported and left alone. A profile that already has a company keeps it. Without --write it prints counts
// only; with it, each link goes to whatsapp-empresas-<date>.log next to the phones file.

import { appendFileSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { all, api, indexProfiles, phoneKey } from "./whatsapp_profiles_to_notion.js";

const COMPANY = "Empresa relacionada";
const NAME = "Nome da empresa";
const ALIASES = "Grafias alternativas / incorretas";
const PHONES = ["Telefone", "WhatsApp", "Telefone alternativo"];

/** A name with no accents, case, punctuation or spaces; "" when shorter than 4 letters. @param {string} name */
export function nameKey(name) {
  const key = String(name || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  return key.length >= 4 ? key : "";
}

/** @param {any} page @param {string} name */
function text(page, name) {
  const p = page.properties[name];
  if (!p) return "";
  if (p.type === "title") return p.title.map((/** @type {any} */ t) => t.plain_text).join("");
  if (p.type === "rich_text") return p.rich_text.map((/** @type {any} */ t) => t.plain_text).join("");
  if (p.type === "phone_number") return p.phone_number || "";
  return "";
}

/** @param {Map<string, Set<string>>} map @param {string} key @param {string} id */
function add(map, key, id) {
  if (!key) return;
  map.set(key, (map.get(key) || new Set()).add(id));
}

/** Companies by phone key and by name key. @param {any[]} pages */
export function indexCompanies(pages) {
  /** @type {Map<string, Set<string>>} */
  const byPhone = new Map();
  /** @type {Map<string, Set<string>>} */
  const byName = new Map();
  for (const page of pages) {
    for (const field of PHONES) add(byPhone, phoneKey(text(page, field)), page.id);
    add(byName, nameKey(text(page, NAME)), page.id);
    // Alternative spellings are a list of bullets, each ending in a semicolon.
    for (const alias of text(page, ALIASES).split(/[;\n]/)) add(byName, nameKey(alias.replace(/^\s*[-•*]\s*/, "")), page.id);
  }
  return { byPhone, byName };
}

/**
 * What to do with each row: link, keep (already has a company), ambiguous, no-company, no-profile or not-business.
 * Pure: it reads nothing and writes nothing.
 * @param {any[]} rows @param {Map<string, any[]>} profiles @param {{byPhone: Map<string, Set<string>>, byName: Map<string, Set<string>>}} companies
 */
export function planCompanies(rows, profiles, companies) {
  return rows.map((row) => {
    const base = { chat: row.chat };
    if (!row.empresa) return { ...base, action: "not-business" };
    const found = profiles.get(phoneKey(row.telefone)) || [];
    if (found.length !== 1) return { ...base, action: "no-profile" };
    const page = found[0];
    if (((page.properties[COMPANY] && page.properties[COMPANY].relation) || []).length) return { ...base, action: "keep", page: page.id };
    const byPhone = [...(companies.byPhone.get(phoneKey(row.telefone)) || [])];
    /** @type {Set<string>} */
    const named = new Set();
    for (const name of [row.nome_verificado, row.pushname, row.nome_salvo]) {
      for (const id of companies.byName.get(nameKey(name)) || []) named.add(id);
    }
    const byName = [...named];
    const ids = [...new Set([...byPhone, ...byName])];
    if (!ids.length) return { ...base, action: "no-company", page: page.id };
    if (ids.length > 1) return { ...base, action: "ambiguous", page: page.id, companies: ids };
    return { ...base, action: "link", page: page.id, company: ids[0], by: byPhone.length ? "telefone" : "nome" };
  });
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
  for (const need of ["phones", "profiles", "companies"]) {
    if (!args[need]) { console.error(`falta --${need}`); process.exit(2); }
  }
  const phonesFile = String(args.phones);
  const data = JSON.parse(readFileSync(phonesFile, "utf8"));
  const date = String(data.at || new Date().toISOString()).slice(0, 10);
    const steps = planCompanies(data.rows, indexProfiles(all(String(args.profiles))), indexCompanies(all(String(args.companies))));
    /** @type {Record<string, number>} */
    const count = {};
    for (const s of steps) count[s.action] = (count[s.action] || 0) + 1;
    console.log(JSON.stringify({
      contasComerciais: data.rows.filter((/** @type {any} */ r) => r.empresa).length,
      ligar: count.link || 0,
      ligarPorTelefone: steps.filter((s) => s.by === "telefone").length,
      ligarPorNome: steps.filter((s) => s.by === "nome").length,
      jaTinhamEmpresa: count.keep || 0,
      ambiguas: count.ambiguous || 0,
      semEmpresa: count["no-company"] || 0,
      semPerfil: count["no-profile"] || 0,
      gravou: Boolean(args.write),
    }, null, 1));
    if (!args.write) return;
    const log = join(dirname(phonesFile), `whatsapp-empresas-${date}.log`);
    let done = 0;
    for (const s of steps) {
      if (s.action !== "link") continue;
      try {
        api(`v1/pages/${s.page}`, { properties: { [COMPANY]: { relation: [{ id: s.company }] } } }, "PATCH");
        appendFileSync(log, `link\t${s.page}\t${s.company}\t${s.by}\n`);
        done += 1;
      } catch (error) {
        appendFileSync(log, `error\t${s.page}\t${String(/** @type {any} */ (error).message).slice(0, 200)}\n`);
      }
    }
    console.log(`${done} ligados; registro em ${log}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
