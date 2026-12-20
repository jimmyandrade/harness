// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { phoneKey, phoneTitle, indexProfiles, indexPeople, plan } from "./whatsapp_profiles_to_notion.js";

/** A profile page as the Notion API returns it. @param {{id: string, title?: string, url?: string, shown?: string, person?: string}} p */
const profile = ({ id, title = "", url = "", shown = "", person = "" }) => ({
  id,
  properties: {
    "Handle (canônico)": { type: "title", title: title ? [{ plain_text: title }] : [] },
    "URL do perfil (canônica)": { type: "url", url: url || null },
    "Nome exibido": { type: "rich_text", rich_text: shown ? [{ plain_text: shown }] : [] },
    Pessoa: { type: "relation", relation: person ? [{ id: person }] : [] },
  },
});

/** A person page. @param {{id: string, phone?: string}} p */
const person = ({ id, phone = "" }) => ({ id, properties: { Telefone: { type: "phone_number", phone_number: phone || null } } });

/** A row of whatsapp-telefones-<date>.json. @param {Partial<{id: string, chat: string, telefone: string, nome_salvo: string, pushname: string, nome_verificado: string | null, empresa: boolean}>} r */
const row = (r) => ({ id: "1@lid", chat: "Ana", telefone: "+5531987654321", nome_salvo: "Ana", pushname: "", nome_verificado: null, empresa: false, ...r });

const OPTIONS = { date: "2026-12-20" };

describe("phoneKey", () => {
  it("matches a Brazilian mobile with and without the 9 after the area code", () => {
    assert.equal(phoneKey("+55 31 98765-4321"), phoneKey("+55 31 8765-4321"));
  });

  it("keeps a landline apart from a mobile with the same last digits", () => {
    assert.notEqual(phoneKey("+55 31 3765-4321"), phoneKey("+55 31 98765-4321"));
  });

  it("reads the number out of a wa.me link", () => {
    assert.equal(phoneKey("https://wa.me/5531987654321"), phoneKey("+5531987654321"));
  });

  it("gives nothing for text that is not a phone", () => {
    assert.equal(phoneKey("baixariabh"), "");
  });
});

describe("phoneTitle", () => {
  it("writes a Brazilian mobile with the 9, as the list already does", () => {
    assert.equal(phoneTitle("+55 31 8765-4321"), "+5531987654321");
  });

  it("keeps a foreign number as it is", () => {
    assert.equal(phoneTitle("+1 (415) 555-0100"), "+14155550100");
  });
});

describe("indexProfiles", () => {
  it("finds a profile by its title or by its wa.me link, whatever its channel", () => {
    const index = indexProfiles([profile({ id: "a", title: "+5531987654321" }), profile({ id: "b", title: "loja", url: "https://wa.me/5531911112222" })]);

    assert.equal(index.get(phoneKey("+5531987654321"))?.[0].id, "a");
    assert.equal(index.get(phoneKey("+5531911112222"))?.[0].id, "b");
  });
});

describe("plan", () => {
  it("creates a profile for a number with none, linked to the one person with that phone", () => {
    const steps = plan([row({ pushname: "Ana Souza" })], indexProfiles([]), indexPeople([person({ id: "p1", phone: "+55 31 8765-4321" })]), OPTIONS);

    assert.equal(steps.length, 1);
    assert.equal(steps[0].action, "create");
    assert.deepEqual(steps[0].fields, {
      title: "+5531987654321",
      url: "https://wa.me/5531987654321",
      shown: "Ana Souza",
      person: "p1",
      note: "Cadastrado do backup do WhatsApp Web da oRnii em 20/12/2026. Nome salvo na agenda: Ana.",
    });
  });

  it("prefers the verified business name, then the name the person set, then the saved one", () => {
    const [a] = plan([row({ nome_verificado: "Loja Ana", pushname: "Ana" })], indexProfiles([]), indexPeople([]), OPTIONS);
    const [b] = plan([row({ pushname: "" })], indexProfiles([]), indexPeople([]), OPTIONS);

    assert.equal(a.fields.shown, "Loja Ana");
    assert.equal(b.fields.shown, "Ana");
  });

  it("links no person when two people share the phone", () => {
    const people = indexPeople([person({ id: "p1", phone: "+5531987654321" }), person({ id: "p2", phone: "+55 31 8765-4321" })]);

    const [step] = plan([row({})], indexProfiles([]), people, OPTIONS);

    assert.equal(step.fields.person, undefined);
    assert.equal(step.ambiguousPerson, true);
  });

  it("only fills the empty fields of a profile that exists, and changes nothing written", () => {
    const profiles = indexProfiles([profile({ id: "x", title: "+5531987654321", shown: "Já escrito" })]);
    const people = indexPeople([person({ id: "p1", phone: "+5531987654321" })]);

    const [step] = plan([row({ pushname: "Outro nome" })], profiles, people, OPTIONS);

    assert.equal(step.action, "update");
    assert.equal(step.page, "x");
    assert.deepEqual(step.fields, { person: "p1" });
  });

  it("leaves a complete profile as it is", () => {
    const profiles = indexProfiles([profile({ id: "x", title: "+5531987654321", shown: "Ana", person: "p1" })]);

    const [step] = plan([row({})], profiles, indexPeople([]), OPTIONS);

    assert.equal(step.action, "keep");
  });

  it("touches nothing when two profiles already have the number: that is a duplicate to merge by hand", () => {
    const profiles = indexProfiles([profile({ id: "x", title: "+5531987654321" }), profile({ id: "y", title: "+553187654321" })]);

    const [step] = plan([row({})], profiles, indexPeople([]), OPTIONS);

    assert.equal(step.action, "duplicate");
    assert.deepEqual(step.pages, ["x", "y"]);
  });

  it("creates one profile when two chats have the same number", () => {
    const steps = plan([row({ id: "1@lid" }), row({ id: "2@c.us" })], indexProfiles([]), indexPeople([]), OPTIONS);

    assert.deepEqual(steps.map((s) => s.action), ["create", "keep"]);
  });

  it("skips a row with no phone", () => {
    const [step] = plan([row({ telefone: "" })], indexProfiles([]), indexPeople([]), OPTIONS);

    assert.equal(step.action, "no-phone");
  });
});
