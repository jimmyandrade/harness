#!/usr/bin/env node
// @ts-check
// Registers in the Notion companies list the WhatsApp business accounts that have no company yet, when nothing in
// Notion looks like them, and lists the rest for the definir-empresa skill. It runs on the Mac through the Notion CLI
// (`ntn api`), so no chat passes through the model, and it spends no token per company.
//
//   node whatsapp_new_companies_to_notion.js --phones ~/Downloads/whatsapp-telefones-2026-12-20.json \
//     --profiles <profiles data source id> --companies <companies data source id> --people <people data source id> \
//     [--approved <tsv of profile id and company name>] [--write]
// With --approved, only the profiles of that list are created, with its names; the rest goes to review.
//
// A business profile with no company is created as a company only when: no company has its phone or its exact name
// (whatsapp_companies_to_notion.js links those), the Notion search by the first two words of its name finds no page of
// the companies list (nor the first word alone, which finds the company a unit like "Sebrae Informa" belongs to), the
// profile is not linked to a person, the name is not only a duty like "Atendimento", it does not start with a first
// name of the people list (it may be a person's business account) and no other account of the batch has the same name. The rest goes to whatsapp-empresas-a-revisar-<date>.tsv, with the reason, for the skill. A new company
// gets the name, its WhatsApp number, the profile and a note that it has not passed through definir-empresa; its
// "Revisada pela IA em" stays empty, which is how a company still to review is found. Running it again creates nothing
// twice: the profile it linked now has a company.

import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { all, api, indexProfiles, phoneKey, phoneTitle } from "./whatsapp_profiles_to_notion.js";
import { indexCompanies, nameKey } from "./whatsapp_companies_to_notion.js";

/** The name of the account, without what is in parentheses. @param {any} row */
export function companyName(row) {
  const raw = row.nome_verificado || row.pushname || row.nome_salvo || "";
  return String(raw).replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
}

/** The words the Notion search uses: the first two of four letters or more. @param {string} name */
export function searchWords(name) {
  const long = name.split(" ").filter((w) => w.length >= 4).slice(0, 2);
  return long.length ? long.join(" ") : name;
}

// Words that name a department or a duty, not a company: an account called only that is reviewed by hand.
const GENERIC = new Set(["atendimento", "vendas", "suporte", "compras", "financeiro", "comercial", "sac", "orcamento", "orcamentos", "contato"]);

/** A word with no accents or case. @param {string} word */
const plainWord = (word) => word.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");

/** @param {string} iso */
const brDate = (iso) => iso.split("-").reverse().join("/");

/**
 * What to do with each row: create, review (with the reason) or skip. Pure but for `similar`, which counts the pages
 * of the companies list that the Notion search finds for some words.
 * @param {any[]} rows @param {Map<string, any[]>} profiles @param {{byPhone: Map<string, Set<string>>, byName: Map<string, Set<string>>}} companies
 * @param {{date: string, similar: (words: string) => number, firstNames?: Set<string>, approved?: Map<string, string>}} options
 */
export function planNewCompanies(rows, profiles, companies, { date, similar, firstNames = new Set(), approved }) {
  /** @type {Set<string>} */
  const batch = new Set();
  return rows.map((row) => {
    const base = { chat: row.chat };
    if (!row.empresa) return { ...base, action: "skip" };
    const found = profiles.get(phoneKey(row.telefone)) || [];
    if (found.length !== 1) return { ...base, action: "skip" };
    const page = found[0];
    if (page.properties["Empresa relacionada"].relation.length) return { ...base, action: "skip" };
    // An approved list, written by a person or the skill after reading the names, decides alone: its name is used.
    const chosen = approved && approved.get(page.id);
    const name = chosen || companyName(row);
    const review = (/** @type {string} */ reason) => ({ ...base, action: "review", reason, profile: page.id, name });
    if (chosen) return create(page.id, name, row, date);
    if (!name) return review("sem nome");
    if (companies.byPhone.has(phoneKey(row.telefone)) || companies.byName.has(nameKey(name))) return review("empresa com o mesmo nome ou telefone");
    if (page.properties.Pessoa && page.properties.Pessoa.relation.length) return review("perfil ligado a uma pessoa");
    const words = name.split(" ").map(plainWord).filter(Boolean);
    if (words.every((w) => GENERIC.has(w))) return review("nome genérico");
    if (firstNames.has(words[0])) return review("parece nome de pessoa");
    if (batch.has(nameKey(name))) return review("nome repetido no lote");
    batch.add(nameKey(name));
    // The first two words find the company; the first word alone finds the company a unit belongs to, like Sebrae.
    const first = name.split(" ").find((w) => w.length >= 4) || "";
    const queries = [...new Set([searchWords(name), first].filter(Boolean))];
    let count = 0;
    try { for (const q of queries) count += similar(q); } catch { return review("busca do Notion falhou"); }
    if (count > 0) return review("empresa parecida");
    // Left out of an approved list, an account that passed every rule keeps that as its reason.
    if (approved) return review("fora da lista aprovada");
    return create(page.id, name, row, date);
  });
}

/** @param {string} profile @param {string} name @param {any} row @param {string} date */
function create(profile, name, row, date) {
  return {
    chat: row.chat,
    action: "create",
    fields: {
      name,
      whatsapp: phoneTitle(row.telefone),
      profile,
      note: `Cadastrada do backup do WhatsApp Web da oRnii em ${brDate(date)}, pelo nome e pelo telefone da conta comercial. Ainda não passou pela definir-empresa.`,
    },
  };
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
  for (const need of ["phones", "profiles", "companies", "people"]) {
    if (!args[need]) { console.error(`falta --${need}`); process.exit(2); }
  }
  const phonesFile = String(args.phones);
  const data = JSON.parse(readFileSync(phonesFile, "utf8"));
  const date = String(data.at || new Date().toISOString()).slice(0, 10);
  const list = String(args.companies).replace(/-/g, "");
  const similar = (/** @type {string} */ words) => api("v1/search", { query: words, filter: { property: "object", value: "page" }, page_size: 20 })
    .results.filter((/** @type {any} */ p) => p.parent && String(p.parent.data_source_id || "").replace(/-/g, "") === list).length;
  const firstNames = new Set(all(String(args.people)).map((p) => plainWord(String((p.properties["Nome completo"].title[0] || {}).plain_text || "").split(" ")[0])).filter((w) => w.length >= 3));
  const approved = args.approved
    ? new Map(readFileSync(String(args.approved), "utf8").split("\n").slice(1).filter(Boolean).map((l) => /** @type {[string, string]} */ (l.split("\t"))))
    : undefined;
  const steps = planNewCompanies(data.rows, indexProfiles(all(String(args.profiles))), indexCompanies(all(String(args.companies))), { date, similar, firstNames, approved });

  const reviews = steps.filter((s) => s.action === "review");
  /** @type {Record<string, number>} */
  const reasons = {};
  for (const s of reviews) reasons[s.reason] = (reasons[s.reason] || 0) + 1;
  const sheet = join(dirname(phonesFile), `whatsapp-empresas-a-revisar-${date}.tsv`);
  writeFileSync(sheet, ["conversa\tnome\tmotivo\tperfil", ...reviews.map((s) => [s.chat, s.name, s.reason, s.profile].join("\t"))].join("\n") + "\n");
  console.log(JSON.stringify({ criar: steps.filter((s) => s.action === "create").length, revisar: reviews.length, motivos: reasons, lista: sheet, gravou: Boolean(args.write) }, null, 1));
  if (!args.write) return;

  const log = join(dirname(phonesFile), `whatsapp-empresas-novas-${date}.log`);
  let done = 0;
  for (const s of steps) {
    if (s.action !== "create") continue;
    const f = s.fields;
    try {
      const page = api("v1/pages", {
        parent: { data_source_id: args.companies },
        properties: {
          "Nome da empresa": { title: [{ text: { content: f.name } }] },
          WhatsApp: { phone_number: f.whatsapp },
          "Perfis sociais da empresa": { relation: [{ id: f.profile }] },
          "Notas gerais e observações": { rich_text: [{ text: { content: f.note } }] },
        },
      });
      appendFileSync(log, `create\t${page.id}\t${f.profile}\n`);
      done += 1;
    } catch (error) {
      appendFileSync(log, `error\t${f.profile}\t${String(/** @type {any} */ (error).message).slice(0, 200).replace(/\n/g, " ")}\n`);
    }
  }
  console.log(`${done} empresas criadas; registro em ${log}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
