// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { companyName, searchWords, planNewCompanies } from "./whatsapp_new_companies_to_notion.js";
import { indexProfiles } from "./whatsapp_profiles_to_notion.js";
import { indexCompanies } from "./whatsapp_companies_to_notion.js";

/** @param {{id: string, phone: string, company?: string, person?: string}} p */
const profile = ({ id, phone, company = "", person = "" }) => ({
  id,
  properties: {
    "Handle (canônico)": { type: "title", title: [{ plain_text: phone }] },
    "URL do perfil (canônica)": { type: "url", url: null },
    "Empresa relacionada": { type: "relation", relation: company ? [{ id: company }] : [] },
    Pessoa: { type: "relation", relation: person ? [{ id: person }] : [] },
  },
});

/** @param {Partial<{telefone: string, nome_salvo: string, pushname: string, nome_verificado: string | null, empresa: boolean}>} r */
const row = (r) => ({ id: "1@lid", chat: "Loja", telefone: "+5531987654321", nome_salvo: "", pushname: "", nome_verificado: "Loja da Ana", empresa: true, ...r });

const PROFILES = indexProfiles([profile({ id: "pf", phone: "+5531987654321" })]);
const NONE = indexCompanies([]);
const OPTIONS = { date: "2026-12-20", similar: () => 0 };

describe("companyName", () => {
  it("takes the verified name, then the one the account set, then the saved one, without what is in parentheses", () => {
    assert.equal(companyName(row({ nome_verificado: "Gráfica R8 (orçamentos)" })), "Gráfica R8");
    assert.equal(companyName(row({ nome_verificado: null, pushname: "Ateliê", nome_salvo: "Outro" })), "Ateliê");
    assert.equal(companyName(row({ nome_verificado: null, nome_salvo: "Maria (Tecidos BH)" })), "Maria");
  });
});

describe("searchWords", () => {
  it("searches by the first two words of four letters or more", () => {
    assert.equal(searchWords("Lojas da Ana Tecidos Finos"), "Lojas Tecidos");
  });
});

describe("planNewCompanies, stricter", () => {
  it("creates one company when two accounts have the same name, and sends the second to review", () => {
    const profiles = indexProfiles([profile({ id: "a", phone: "+5531987654321" }), profile({ id: "b", phone: "+5531911112222" })]);

    const steps = planNewCompanies([row({ nome_verificado: "Sebrae" }), row({ telefone: "+5531911112222", nome_verificado: "SEBRAE" })], profiles, NONE, OPTIONS);

    assert.deepEqual(steps.map((s) => [s.action, s.reason]), [["create", undefined], ["review", "nome repetido no lote"]]);
  });

  it("sends to review a generic name, like Atendimento or Vendas", () => {
    const [step] = planNewCompanies([row({ nome_verificado: "Atendimento" })], PROFILES, NONE, OPTIONS);

    assert.deepEqual([step.action, step.reason], ["review", "nome genérico"]);
  });

  it("sends to review a name that starts with a first name of the people list", () => {
    const [step] = planNewCompanies([row({ nome_verificado: "Viviane Souza" })], PROFILES, NONE, { ...OPTIONS, firstNames: new Set(["viviane"]) });

    assert.deepEqual([step.action, step.reason], ["review", "parece nome de pessoa"]);
  });

  it("also searches the first word alone, so a unit of a known company is not created apart", () => {
    const searched = /** @type {string[]} */ ([]);
    const similar = (/** @type {string} */ words) => { searched.push(words); return words === "Sebrae" ? 1 : 0; };

    const [step] = planNewCompanies([row({ nome_verificado: "Sebrae Informa" })], PROFILES, NONE, { ...OPTIONS, similar });

    assert.deepEqual(searched, ["Sebrae Informa", "Sebrae"]);
    assert.deepEqual([step.action, step.reason], ["review", "empresa parecida"]);
  });
});

describe("planNewCompanies with an approved list", () => {
  it("creates only the approved profiles, with the approved name, and sends the rest to review", () => {
    const profiles = indexProfiles([profile({ id: "a", phone: "+5531987654321" }), profile({ id: "b", phone: "+5531911112222" })]);
    const approved = new Map([["a", "Del Rei Pedras"]]);

    const steps = planNewCompanies([row({ nome_verificado: "Thanize | Del Rei Pedras" }), row({ telefone: "+5531911112222", nome_verificado: "Outra Loja" })], profiles, NONE, { ...OPTIONS, approved });

    assert.deepEqual([steps[0].action, steps[0].fields.name], ["create", "Del Rei Pedras"]);
    assert.deepEqual([steps[1].action, steps[1].reason], ["review", "fora da lista aprovada"]);
  });

  it("keeps the reason of the rules for an account left out of the approved list", () => {
    const [step] = planNewCompanies([row({ nome_verificado: "Atendimento" })], PROFILES, NONE, { ...OPTIONS, approved: new Map() });

    assert.deepEqual([step.action, step.reason], ["review", "nome genérico"]);
  });
});

describe("planNewCompanies", () => {
  it("creates a company for a business profile with no company and nothing similar in Notion", () => {
    const [step] = planNewCompanies([row({})], PROFILES, NONE, OPTIONS);

    assert.equal(step.action, "create");
    assert.deepEqual(step.fields, {
      name: "Loja da Ana",
      whatsapp: "+5531987654321",
      profile: "pf",
      note: "Cadastrada do backup do WhatsApp Web da oRnii em 20/12/2026, pelo nome e pelo telefone da conta comercial. Ainda não passou pela definir-empresa.",
    });
  });

  it("sends to review a name with a similar company, a profile linked to a person and a nameless account", () => {
    const people = indexProfiles([profile({ id: "pf", phone: "+5531987654321", person: "p1" })]);

    const [similar] = planNewCompanies([row({})], PROFILES, NONE, { ...OPTIONS, similar: () => 2 });
    const [person] = planNewCompanies([row({})], people, NONE, OPTIONS);
    const [nameless] = planNewCompanies([row({ nome_verificado: null })], PROFILES, NONE, OPTIONS);

    assert.deepEqual([similar.action, similar.reason], ["review", "empresa parecida"]);
    assert.deepEqual([person.action, person.reason], ["review", "perfil ligado a uma pessoa"]);
    assert.deepEqual([nameless.action, nameless.reason], ["review", "sem nome"]);
  });

  it("sends to review an account whose Notion search failed, instead of creating it", () => {
    const [step] = planNewCompanies([row({})], PROFILES, NONE, { ...OPTIONS, similar: () => { throw new Error("rate limit"); } });

    assert.deepEqual([step.action, step.reason], ["review", "busca do Notion falhou"]);
  });

  it("sends to review a name or phone that a company already has, so it is linked, not created again", () => {
    const companies = indexCompanies([{ id: "c1", properties: { "Nome da empresa": { type: "title", title: [{ plain_text: "Loja da Ana" }] } } }]);

    const [step] = planNewCompanies([row({})], PROFILES, companies, OPTIONS);

    assert.deepEqual([step.action, step.reason], ["review", "empresa com o mesmo nome ou telefone"]);
  });

  it("skips accounts that are not business, and profiles that already have a company", () => {
    const linked = indexProfiles([profile({ id: "pf", phone: "+5531987654321", company: "c9" })]);

    const [personal] = planNewCompanies([row({ empresa: false })], PROFILES, NONE, OPTIONS);
    const [kept] = planNewCompanies([row({})], linked, NONE, OPTIONS);

    assert.equal(personal.action, "skip");
    assert.equal(kept.action, "skip");
  });
});
