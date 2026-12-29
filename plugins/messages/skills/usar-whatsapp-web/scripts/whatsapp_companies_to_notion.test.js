// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { nameKey, indexCompanies, planCompanies } from "./whatsapp_companies_to_notion.js";
import { indexProfiles } from "./whatsapp_profiles_to_notion.js";

/** @param {{id: string, name?: string, phone?: string, whatsapp?: string, other?: string, aliases?: string}} c */
const company = ({ id, name = "", phone = "", whatsapp = "", other = "", aliases = "" }) => ({
  id,
  properties: {
    "Nome da empresa": { type: "title", title: name ? [{ plain_text: name }] : [] },
    Telefone: { type: "phone_number", phone_number: phone || null },
    WhatsApp: { type: "phone_number", phone_number: whatsapp || null },
    "Telefone alternativo": { type: "phone_number", phone_number: other || null },
    "Grafias alternativas / incorretas": { type: "rich_text", rich_text: aliases ? [{ plain_text: aliases }] : [] },
  },
});

/** @param {{id: string, phone: string, linked?: string}} p */
const profile = ({ id, phone, linked = "" }) => ({
  id,
  properties: {
    "Handle (canônico)": { type: "title", title: [{ plain_text: phone }] },
    "URL do perfil (canônica)": { type: "url", url: null },
    "Empresa relacionada": { type: "relation", relation: linked ? [{ id: linked }] : [] },
  },
});

/** @param {Partial<{telefone: string, nome_salvo: string, pushname: string, nome_verificado: string | null, empresa: boolean, chat: string}>} r */
const row = (r) => ({ id: "1@lid", chat: "Loja", telefone: "+5531987654321", nome_salvo: "", pushname: "", nome_verificado: null, empresa: true, ...r });

const PROFILES = indexProfiles([profile({ id: "pf", phone: "+5531987654321" })]);

describe("nameKey", () => {
  it("ignores accents, case, punctuation and spaces", () => {
    assert.equal(nameKey("Ateliê  Ána-Maria!"), nameKey("atelie ana maria"));
  });

  it("gives nothing for a name too short to tell companies apart", () => {
    assert.equal(nameKey("BH"), "");
  });
});

describe("planCompanies", () => {
  it("links a business profile to the company with the same phone, in any of its phone fields", () => {
    const companies = indexCompanies([company({ id: "c1", name: "Outra coisa", whatsapp: "+55 31 8765-4321" })]);

    const [step] = planCompanies([row({})], PROFILES, companies);

    assert.deepEqual([step.action, step.page, step.company, step.by], ["link", "pf", "c1", "telefone"]);
  });

  it("links by the exact name, or an alternative spelling, when one company has it", () => {
    const companies = indexCompanies([company({ id: "c1", name: "Ateliê Ana", aliases: "- Atelie da Ana;\n- AnaAtelie;" })]);

    const [a] = planCompanies([row({ nome_verificado: "Atelie Ana" })], PROFILES, companies);
    const [b] = planCompanies([row({ pushname: "AnaAtelie" })], PROFILES, companies);

    assert.deepEqual([a.action, a.by], ["link", "nome"]);
    assert.deepEqual([b.action, b.company], ["link", "c1"]);
  });

  it("links nothing when two companies match", () => {
    const companies = indexCompanies([company({ id: "c1", name: "Loja Ana" }), company({ id: "c2", name: "Loja Ana" })]);

    const [step] = planCompanies([row({ nome_salvo: "Loja Ana" })], PROFILES, companies);

    assert.equal(step.action, "ambiguous");
  });

  it("links nothing when the phone and the name point to different companies", () => {
    const companies = indexCompanies([company({ id: "c1", phone: "+5531987654321" }), company({ id: "c2", name: "Loja Ana" })]);

    const [step] = planCompanies([row({ nome_salvo: "Loja Ana" })], PROFILES, companies);

    assert.equal(step.action, "ambiguous");
  });

  it("keeps a profile that already has a company, and skips chats that are not business accounts", () => {
    const linked = indexProfiles([profile({ id: "pf", phone: "+5531987654321", linked: "c9" })]);
    const companies = indexCompanies([company({ id: "c1", phone: "+5531987654321" })]);

    const [kept] = planCompanies([row({})], linked, companies);
    const [personal] = planCompanies([row({ empresa: false })], PROFILES, companies);

    assert.equal(kept.action, "keep");
    assert.equal(personal.action, "not-business");
  });

  it("reports a business with no company found", () => {
    const [step] = planCompanies([row({ nome_salvo: "Ninguém" })], PROFILES, indexCompanies([]));

    assert.equal(step.action, "no-company");
  });
});
