#!/usr/bin/env node
// @ts-check
// Registers in the Notion companies list the WhatsApp business accounts that have no company yet, when nothing in
// Notion looks like them, and lists the rest for the definir-empresa skill. It runs on the Mac through the Notion CLI
// (`ntn api`), so no chat passes through the model, and it spends no token per company.
//
//   node whatsapp_new_companies_to_notion.js --phones ~/Downloads/whatsapp-telefones-2026-12-20.json \
//     --profiles <profiles data source id> --companies <companies data source id> [--write]
//
// A business profile with no company is created as a company only when: no company has its phone or its exact name
// (whatsapp_companies_to_notion.js links those), the Notion search by the first two words of its name finds no page of
// the companies list, the profile is not linked to a person (it may be a person's business account) and the account
// has a name. The rest goes to whatsapp-empresas-a-revisar-<date>.tsv, with the reason, for the skill. A new company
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

/** @param {string} iso */
const brDate = (iso) => iso.split("-").reverse().join("/");

/**
 * What to do with each row: create, review (with the reason) or skip. Pure but for `similar`, which counts the pages
 * of the companies list that the Notion search finds for some words.
 * @param {any[]} rows @param {Map<string, any[]>} profiles @param {{byPhone: Map<string, Set<string>>, byName: Map<string, Set<string>>}} companies
 * @param {{date: string, similar: (words: string) => number}} options
 */
export function planNewCompanies(rows, profiles, companies, { date, similar }) {
  return rows.map((row) => {
    const base = { chat: row.chat };
    if (!row.empresa) return { ...base, action: "skip" };
    const found = profiles.get(phoneKey(row.telefone)) || [];
    if (found.length !== 1) return { ...base, action: "skip" };
    const page = found[0];
    if (page.properties["Empresa relacionada"].relation.length) return { ...base, action: "skip" };
    const name = companyName(row);
    const review = (/** @type {string} */ reason) => ({ ...base, action: "review", reason, profile: page.id, name });
    if (!name) return review("sem nome");
    if (companies.byPhone.has(phoneKey(row.telefone)) || companies.byName.has(nameKey(name))) return review("empresa com o mesmo nome ou telefone");
    if (page.properties.Pessoa && page.properties.Pessoa.relation.length) return review("perfil ligado a uma pessoa");
    let count;
    try { count = similar(searchWords(name)); } catch { return review("busca do Notion falhou"); }
    if (count > 0) return review("empresa parecida");
    return {
      ...base,
      action: "create",
      fields: {
        name,
        whatsapp: phoneTitle(row.telefone),
        profile: page.id,
        note: `Cadastrada do backup do WhatsApp Web da oRnii em ${brDate(date)}, pelo nome e pelo telefone da conta comercial. Ainda não passou pela definir-empresa.`,
      },
    };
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
  const list = String(args.companies).replace(/-/g, "");
  const similar = (/** @type {string} */ words) => api("v1/search", { query: words, filter: { property: "object", value: "page" }, page_size: 20 })
    .results.filter((/** @type {any} */ p) => p.parent && String(p.parent.data_source_id || "").replace(/-/g, "") === list).length;
  const steps = planNewCompanies(data.rows, indexProfiles(all(String(args.profiles))), indexCompanies(all(String(args.companies))), { date, similar });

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
