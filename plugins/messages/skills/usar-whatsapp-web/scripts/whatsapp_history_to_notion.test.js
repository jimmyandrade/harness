// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { markdown, summary, heading, planHistory, hasHistory } from "./whatsapp_history_to_notion.js";
import { indexProfiles } from "./whatsapp_profiles_to_notion.js";

/** @param {Partial<{at: string, author: string, out: boolean, type: string, system: boolean, text: string, media: string[]}>} m */
const msg = (m) => ({ ts: 0, at: "2026-12-15 09:00", author: "Ana", out: false, type: "chat", system: false, text: "oi", media: [], ...m });

/** @param {any[]} messages @param {boolean} [complete] */
const conversation = (messages, complete = true) => ({ chat: "Ana", id: "1@lid", complete, messages });

const OPTIONS = { name: "Ana", date: "2026-12-20" };

describe("markdown", () => {
  it("groups the messages by day, with the time, who spoke and the text", () => {
    const md = markdown(conversation([
      msg({ at: "2026-12-14 08:05", text: "bom dia" }),
      msg({ at: "2026-12-15 09:00", author: "Você", out: true, text: "oi, Ana" }),
    ]), OPTIONS);

    assert.match(md, /^# Conversa no WhatsApp com Ana\n/);
    assert.match(md, /## 14\/12\/2026\n\n- 08:05 \*\*Ana:\*\* bom dia\n/);
    assert.match(md, /## 15\/12\/2026\n\n- 09:00 \*\*Você \(oRnii\):\*\* oi, Ana\n/);
  });

  it("leaves out system notices and shows the kind of a media message", () => {
    const md = markdown(conversation([
      msg({ system: true, type: "e2e_notification", text: "" }),
      msg({ type: "ptt", text: "", media: ["audio"] }),
      msg({ type: "image", text: "a foto", media: ["image"] }),
    ]), OPTIONS);

    assert.doesNotMatch(md, /e2e_notification/);
    assert.match(md, /\*\*Ana:\*\* \[áudio\]\n/);
    assert.match(md, /\*\*Ana:\*\* \[imagem\] a foto\n/);
  });

  it("keeps a text with several lines inside its item", () => {
    const md = markdown(conversation([msg({ text: "linha 1\nlinha 2" })]), OPTIONS);

    assert.match(md, /- 09:00 \*\*Ana:\*\* linha 1\n  linha 2\n/);
  });
});

describe("summary", () => {
  it("says how many messages, from when to when, and that the history is complete", () => {
    const text = summary(conversation([msg({ at: "2026-12-14 08:05" }), msg({ at: "2026-12-15 09:00" })]), OPTIONS);

    assert.equal(text, "2 mensagens, de 14/12/2026 a 15/12/2026. Histórico completo até o começo da conversa. Backup do WhatsApp Web da oRnii em 20/12/2026.");
  });

  it("says when the history is partial, and does not count system notices", () => {
    const text = summary(conversation([msg({ system: true }), msg({ at: "2026-12-15 09:00" })], false), OPTIONS);

    assert.match(text, /^1 mensagem, em 15\/12\/2026\. Histórico parcial: o WhatsApp Web não tinha as mensagens anteriores a 15\/12\/2026\./);
  });
});

describe("planHistory", () => {
  const profilePage = { id: "p", properties: { "Handle (canônico)": { type: "title", title: [{ plain_text: "+5531987654321" }] }, "URL do perfil (canônica)": { type: "url", url: null } } };
  const rows = [{ id: "1@lid", telefone: "+55 31 8765-4321" }];

  it("sends an individual chat to the profile of its phone", () => {
    const [step] = planHistory([conversation([msg({})])], rows, indexProfiles([profilePage]));

    assert.equal(step.action, "send");
    assert.equal(step.page, "p");
  });

  it("skips groups, chats with no message and chats with no profile", () => {
    const group = { ...conversation([msg({})]), id: "9@g.us" };
    const empty = conversation([msg({ system: true })]);
    const stranger = { ...conversation([msg({})]), id: "2@lid" };

    const steps = planHistory([group, empty, stranger], rows, indexProfiles([profilePage]));

    assert.deepEqual(steps.map((s) => s.action), ["group", "empty", "no-profile"]);
  });
});

describe("hasHistory", () => {
  it("finds the heading of this backup among the blocks of the page", () => {
    const blocks = [{ type: "heading_3", heading_3: { rich_text: [{ plain_text: heading("2026-12-20") }] } }];

    assert.equal(hasHistory(blocks, "2026-12-20"), true);
    assert.equal(hasHistory(blocks, "2027-01-10"), false);
  });
});
