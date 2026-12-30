// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { interactionDate, plan, profileFilters, properties } from "./interactions_to_notion.js";

const TZ = "America/Sao_Paulo";
const PUBLISHED = "2026-12-29T02:13:00.000Z"; // 28/12, 23h13
const COLLECTED = "2026-12-30T02:02:00.000Z"; // 29/12, 23h02
const CONTENT = "content-1";

const map = {
  dataSources: { interactions: "ds-i", profiles: "ds-p" },
  properties: { title: "Nome", author: "Autor", target: "Alvo", content: "Post", type: "Tipo", format: "Formato", date: "Data", collected: "Coleta", text: "Texto" },
  profile: { title: "Handle", channel: "Canal", name: "Nome exibido" },
  pages: { target: "brand", format: "story", channel: "instagram" },
  types: { view: { page: "t-view", label: "Visualização" }, like: { page: "t-like", label: "Curtida" }, answer: { page: "t-answer", label: "Resposta" }, vote: { page: "t-vote", label: "Voto" } },
  contents: { m1: { page: CONTENT, label: "Story 1" } },
};

/** @param {any[]} interactions @param {any} [extra] */
const data = (interactions, extra = {}) => ({ stories: [{ id: "m1", publishedAt: PUBLISHED, collectedAt: COLLECTED, complete: true, interactions, ...extra }] });
/** @param {string} id @param {string} handle @param {string} [channel] */
const profile = (id, handle, channel = "instagram") => ({ id, properties: { Handle: { type: "title", title: [{ plain_text: handle }] }, Canal: { type: "relation", relation: channel ? [{ id: channel }] : [] } } });
/** @param {string} author @param {string} type @param {{text?: string, collected?: string}} [extra] */
const row = (author, type, { text = "", collected } = {}) => ({
  id: `row-${author}-${type}`,
  properties: {
    Autor: { type: "relation", relation: [{ id: author }] }, Tipo: { type: "relation", relation: [{ id: type }] }, Post: { type: "relation", relation: [{ id: CONTENT }] },
    Texto: { type: "rich_text", rich_text: [{ plain_text: text }] }, Coleta: { type: "date", date: collected ? { start: collected } : null },
  },
});
const options = { timezone: TZ, tolerance: 15 };

describe("interactionDate", () => {
  it("keeps the time that the source gives", () => {
    assert.equal(interactionDate({ at: "2026-12-29T10:24:00.000Z", from: PUBLISHED, to: COLLECTED, ...options }), "2026-12-29T10:24:00.000Z");
  });

  it("gives only the day when publication and reading are on the same day", () => {
    assert.equal(interactionDate({ from: "2026-12-29T12:00:00.000Z", to: COLLECTED, ...options }), "2026-12-29");
  });

  it("gives no date when the interval covers two days", () => {
    assert.equal(interactionDate({ from: PUBLISHED, to: COLLECTED, ...options }), null);
  });

  it("treats a first reading minutes before midnight as the end of that day", () => {
    assert.equal(interactionDate({ from: "2026-12-29T02:50:00.000Z", to: COLLECTED, ...options }), "2026-12-29");
  });

  it("uses the day that the person decided", () => {
    assert.equal(interactionDate({ from: PUBLISHED, to: COLLECTED, day: "2026-12-29", ...options }), "2026-12-29");
  });
});

describe("plan", () => {
  it("creates the interaction of a profile that exists", () => {
    const [step] = plan(data([{ type: "view", author: "ana" }]), map, [profile("p-ana", "@Ana")], [], options);
    assert.deepEqual([step.action, step.author], ["create", "p-ana"]);
  });

  it("asks for a new profile when none has the handle", () => {
    const [step] = plan(data([{ type: "view", author: "ana" }]), map, [], [], options);
    assert.deepEqual([step.action, step.newProfile], ["create", "ana"]);
  });

  it("does not take the profile of another channel with the same handle", () => {
    const [step] = plan(data([{ type: "view", author: "ana" }]), map, [profile("p-other", "ana", "tiktok")], [], options);
    assert.equal(step.newProfile, "ana");
  });

  it("leaves a handle with two profiles for the person", () => {
    const [step] = plan(data([{ type: "view", author: "ana" }]), map, [profile("p1", "ana"), profile("p2", "@ana")], [], options);
    assert.equal(step.action, "duplicate-profile");
  });

  it("keeps an interaction that is already registered", () => {
    const [step] = plan(data([{ type: "view", author: "ana" }]), map, [profile("p-ana", "ana")], [row("p-ana", "t-view")], options);
    assert.equal(step.action, "keep");
  });

  it("does not take a like for the view of the same person", () => {
    const [step] = plan(data([{ type: "like", author: "ana" }]), map, [profile("p-ana", "ana")], [row("p-ana", "t-view")], options);
    assert.equal(step.action, "create");
  });

  it("registers a second answer of the same person", () => {
    const [step] = plan(data([{ type: "answer", author: "ana", text: "B" }]), map, [profile("p-ana", "ana")], [row("p-ana", "t-answer", { text: "A" })], options);
    assert.equal(step.action, "create");
  });

  it("reports a vote that differs from the registered one", () => {
    const [step] = plan(data([{ type: "vote", author: "ana", text: "B" }]), map, [profile("p-ana", "ana")], [row("p-ana", "t-vote", { text: "A" })], options);
    assert.equal(step.action, "conflict");
  });

  it("dates a new view from the last reading of the same content", () => {
    const [step] = plan(data([{ type: "view", author: "bia" }]), map, [profile("p-ana", "ana"), profile("p-bia", "bia")],
      [row("p-ana", "t-view", { collected: "2026-12-29T02:55:00.000Z" })], options);
    assert.equal(step.date, "2026-12-29");
  });

  it("finds the last reading among offsets of different time zones", () => {
    const [step] = plan(data([{ type: "view", author: "bia" }]), map, [profile("p-bia", "bia")],
      [row("p-ana", "t-view", { collected: "2026-12-29T09:00:00.000-03:00" }), row("p-eva", "t-view", { collected: "2026-12-29T02:20:00.000Z" }), row("p-lia", "t-view", { collected: "2026-12-29T10:00:00.000Z" })], options);
    assert.equal(step.from, "2026-12-29T09:00:00.000-03:00");
  });

  it("refuses a story without a content page", () => {
    const [step] = plan(data([{ type: "view", author: "ana" }], { id: "m9" }), map, [], [], options);
    assert.equal(step.action, "no-content");
  });
});

describe("profileFilters", () => {
  it("asks once for a person with two interactions", () => {
    assert.equal(profileFilters(data([{ type: "view", author: "ana" }, { type: "like", author: "ana" }]), map)[0].or.length, 1);
  });

  it("splits the people into groups that the API accepts", () => {
    const people = Array.from({ length: 120 }, (_, n) => ({ type: "view", author: `p${n}` }));
    assert.deepEqual(profileFilters(data(people), map).map((filter) => filter.or.length), [50, 50, 20]);
  });
});

describe("properties", () => {
  const step = plan(data([{ type: "view", author: "ana" }]), map, [profile("p-ana", "ana")], [], options)[0];

  it("leaves the date out when it is unknown", () => {
    assert.equal("Data" in properties(step, map), false);
  });

  it("puts the time of the reading in its own property", () => {
    assert.deepEqual(properties(step, map).Coleta, { date: { start: COLLECTED } });
  });

  it("does not write a text that the person did not write", () => {
    assert.equal("Texto" in properties(step, map), false);
  });

  it("names the row by type, content and handle", () => {
    assert.deepEqual(properties(step, map).Nome, { title: [{ text: { content: "Visualização de ana em Story 1" } }] });
  });
});
