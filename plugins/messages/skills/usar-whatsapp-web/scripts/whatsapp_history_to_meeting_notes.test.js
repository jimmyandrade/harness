import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { escapeText, meetingNotes, sameText, plainOf, richTextOf } from "./whatsapp_history_to_meeting_notes.js";

const conversation = {
  chat: "Loja $ul",
  id: "1@lid",
  complete: true,
  messages: [
    { at: "2026-12-14 08:05", out: false, author: "Ana", text: "Custa R$ 50 e R$ 30, *ok*? <b>\nsegunda linha" },
    { at: "2026-12-14 08:07", out: true, text: "Fechado" },
  ],
};

describe("escapeText", () => {
  it("escapes what Notion would read as formatting, so the text shows as written", () => {
    assert.equal(escapeText("R$ 5 *a* _b_ <c> [d] `e` ~f~ \\g"), "R\\$ 5 \\*a\\* \\_b\\_ \\<c> \\[d\\] \\`e\\` \\~f\\~ \\\\g");
  });

  it("escapes a line that starts like a list or a quote, so Notion keeps the number or the mark", () => {
    assert.equal(escapeText("1. um\n2) dois\n> citação\n- item\n+ mais\n# título\nR$ 1. ok"), "1\\. um\n2\\) dois\n\\> citação\n\\- item\n\\+ mais\n\\# título\nR\\$ 1. ok");
  });
});

describe("meetingNotes", () => {
  it("wraps the chat Markdown in a meeting notes block, with the message text escaped", () => {
    const out = meetingNotes(conversation, { name: conversation.chat, date: "2026-12-20" });

    assert.ok(out.startsWith("<meeting-notes>Histórico do WhatsApp (backup de 20/12/2026)<meeting-notes-section-notes>\n# Conversa no WhatsApp com Loja \\$ul\n"));
    assert.ok(out.includes("- 08:05 **Ana:** Custa R\\$ 50 e R\\$ 30, \\*ok\\*? \\<b>\n  segunda linha\n"));
    assert.ok(out.includes("- 08:07 **Você (oRnii):** Fechado\n"));
    assert.ok(out.endsWith("</meeting-notes-section-notes></meeting-notes>"));
  });
});

describe("sameText", () => {
  it("matches the text Notion saved against the chat, ignoring the Markdown marks and spaces", () => {
    const saved = ["Conversa no WhatsApp com Loja $ul", "2 mensagens, em 14/12/2026. Histórico completo até o começo da conversa. Backup do WhatsApp Web da oRnii em 20/12/2026.", "14/12/2026", "08:05 Ana: Custa R$ 50 e R$ 30, *ok*? <b>\nsegunda linha", "08:07 Você (oRnii): Fechado"].join("\n");

    assert.equal(sameText(saved, plainOf(conversation, { name: conversation.chat, date: "2026-12-20" })), true);
    assert.equal(sameText(saved.replace("Fechado", "Fecha\u0301do\u200b"), plainOf({ ...conversation, messages: [conversation.messages[0], { ...conversation.messages[1], text: "Fechádo" }] }, { name: conversation.chat, date: "2026-12-20" })), true, "Notion saves accents composed and drops zero-width characters");
    assert.equal(sameText(saved.replace("Fechado", "Fechad"), plainOf(conversation, { name: conversation.chat, date: "2026-12-20" })), false);
  });
});

describe("richTextOf", () => {
  it("reads a Notion link that became a page mention by its address, as the chat wrote it", () => {
    const url = "https://app.notion.com/p/e91be92ce11345179ee05445e8a4e06e";
    assert.equal(richTextOf([{ type: "text", plain_text: "veja " }, { type: "mention", href: url, plain_text: "Kimona" }]), `veja ${url}`);
  });
});
