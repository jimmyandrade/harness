import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";

const SOURCE = readFileSync(new URL("./bydoor_occurrence.js", import.meta.url), "utf8");
const PREFIX = "ctl00_content_frmLayoutInfo_";

/** Loads the script as the portal page would, with a fake iframe and fake form controls. */
function load({ path = "/secure/guest/newoccurrence.aspx", text = "", frame = true } = {}) {
  const field = (value = "") => ({ value, SetText(next) { this.value = next; }, GetText() { return this.value; } });
  const types = ["Dúvida", "Solicitação"];
  const type = { index: -1, GetItemCount: () => types.length, GetItem: (index) => ({ text: types[index] }), SetSelectedIndex(index) { this.index = index; }, GetText() { return types[this.index] ?? ""; } };
  const controls = { [`${PREFIX}cmbBlockUnit`]: field("10"), [`${PREFIX}txSubjectNew`]: field(), [`${PREFIX}AspxComboOccurrenceTypeNew`]: type, [`${PREFIX}meDescription`]: field() };
  const contentWindow = { location: { pathname: path }, document: { body: { innerText: text } }, ASPx: { GetControlCollection: () => ({ Get: (name) => controls[name] }) } };
  const window = { document: { querySelectorAll: () => (frame ? [{ contentWindow }] : []) } };
  vm.runInNewContext(SOURCE, { window });
  return (method, ...values) => JSON.parse(JSON.stringify(window.bydoorOccurrence[method](...values)));
}

test("fills the form and reads it back, without opening the occurrence", () => {
  const call = load({ text: "ARQUIVOS\nfoto da agua.jpg\nABRIR OCORRÊNCIA" });
  const form = { status: "form", unit: "10", subject: "Assunto", type: "Dúvida", description: "Um\n\nDois", files: ["foto da agua.jpg"] };
  assert.deepEqual(call("fill", { subject: "Assunto", type: "Dúvida", description: "Um\n\nDois" }), form);
  assert.deepEqual(call("read"), form);
});

test("fills nothing when the portal does not have the type, and lists the ones it has", () => {
  const call = load();
  assert.deepEqual(call("fill", { subject: "Assunto", type: "Outro", description: "Texto" }), { status: "unknown-type", types: ["Dúvida", "Solicitação"] });
  assert.equal(call("read").subject, "");
});

test("does not take the accepted formats for attached files", () => {
  assert.deepEqual(load({ text: "Nenhum arquivo anexo.\nFormatos aceitos: jpg, jpeg, mp4" })("read").files, []);
});

test("says when the form is not open", () => {
  assert.deepEqual(load({ path: "/secure/guest/occurrence.aspx" })("read"), { status: "no-form" });
  assert.deepEqual(load({ frame: false })("fill", { subject: "a", type: "b", description: "c" }), { status: "no-form" });
});

test("lists the protocol, the subject and the status of each occurrence", () => {
  const text = "NOVA OCORRÊNCIA\n2026.111.222.333 - Piscina - água turva\nPendente\n\tDúvida\n\n2025.444.555.666 - Porta\nEm Andamento\n";
  assert.deepEqual(load({ path: "/secure/guest/occurrence.aspx", text })("list"), {
    status: "list",
    occurrences: [
      { protocol: "2026.111.222.333", subject: "Piscina - água turva", state: "Pendente" },
      { protocol: "2025.444.555.666", subject: "Porta", state: "Em Andamento" },
    ],
  });
  assert.deepEqual(load()("list"), { status: "no-list" });
});
