// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./instagram_interactions.js", import.meta.url), "utf8");
const MEDIA = "4000000000000000001";
const PUBLISHED = 1798510438;

/** One viewer in the shape the list returns. @param {number} n @param {boolean} [liked] */
const viewer = (n, liked = false) => ({ has_liked: liked, reply_text: null, user: { pk: String(n), username: `pessoa.${n}`, full_name: `Pessoa ${n}` } });

/** @param {any[]} viewers @param {any} [extra] */
const page = (viewers, extra = {}) => ({
  viewers, total_viewer_count: 3, updated_media: { taken_at: PUBLISHED, expiring_at: PUBLISHED + 86400 }, status: "ok", ...extra,
});

/**
 * Loads the script in a fake page that answers the calls in order.
 * @param {{status?: number, body: any}[]} replies
 */
function load(replies) {
  /** @type {string[]} */
  const calls = [];
  const queue = [...replies];
  /** @type {any} */
  const context = {
    Date, URL, encodeURIComponent, Map, Set, JSON, Promise,
    setTimeout: (/** @type {() => void} */ run) => run(),
    fetch: async (/** @type {string} */ url) => {
      calls.push(url);
      const reply = queue.shift() || { status: 500, body: {} };
      const text = typeof reply.body === "string" ? reply.body : JSON.stringify(reply.body);
      return { status: reply.status ?? 200, text: async () => text };
    },
  };
  context.globalThis = context;
  vm.createContext(context);
  vm.runInContext(source, context);
  return { api: context.instagramInteractions, calls };
}

/** @param {any} value */
const plain = (value) => JSON.parse(JSON.stringify(value));

describe("instagramInteractions.read", () => {
  describe("when the list has more than one page", () => {
    const pages = [{ body: page([viewer(1, true), viewer(2)], { next_max_id: "a b" }) }, { body: page([viewer(3)]) }];

    it("reads every page", async () => {
      const { api } = load(pages);
      await api.read([MEDIA]);
      assert.equal(plain(api.data()).stories[0].interactions.filter((/** @type {any} */ i) => i.type === "view").length, 3);
    });

    it("asks for the next page with its cursor", async () => {
      const { api, calls } = load(pages);
      await api.read([MEDIA]);
      assert.equal(calls[1], `/api/v1/media/${MEDIA}/list_reel_media_viewer/?max_id=a%20b`);
    });

    it("says the reading is complete", async () => {
      const { api } = load(pages);
      assert.equal((await api.read([MEDIA])).stories[0].complete, true);
    });
  });

  it("records a like apart from the view of the same person", async () => {
    const { api } = load([{ body: page([viewer(1, true)], { total_viewer_count: 1 }) }]);
    await api.read([MEDIA]);
    assert.deepEqual(plain(api.data()).stories[0].interactions.map((/** @type {any} */ i) => i.type), ["view", "like"]);
  });

  it("does not repeat a person that two pages bring", async () => {
    const { api } = load([{ body: page([viewer(1)], { next_max_id: "x", total_viewer_count: 1 }) }, { body: page([viewer(1)], { total_viewer_count: 1 }) }]);
    assert.equal((await api.read([MEDIA])).stories[0].counts.view, 1);
  });

  it("gives no time to a view, because the list has none", async () => {
    const { api } = load([{ body: page([viewer(1)], { total_viewer_count: 1 }) }]);
    await api.read([MEDIA]);
    assert.equal("at" in plain(api.data()).stories[0].interactions[0], false);
  });

  it("says the reading is incomplete when it has fewer people than the total", async () => {
    const { api } = load([{ body: page([viewer(1)]) }]);
    assert.equal((await api.read([MEDIA])).stories[0].complete, false);
  });

  describe("with a question box", () => {
    const answers = (/** @type {any} */ extra = {}) => page([viewer(1)], {
      total_viewer_count: 1,
      updated_media: {
        taken_at: PUBLISHED, expiring_at: PUBLISHED + 86400,
        story_question_responder_infos: [{
          question: "Onde?", more_available: false, question_response_count: 1,
          responders: [{ response: "Na praça ✨", response_type: "text", ts: PUBLISHED + 60, user: { username: "pessoa.1", full_name: "Pessoa 1" } }],
          ...extra,
        }],
      },
    });

    it("keeps the text and the real time of the answer", async () => {
      const { api } = load([{ body: answers() }]);
      await api.read([MEDIA]);
      const answer = plain(api.data()).stories[0].interactions.find((/** @type {any} */ i) => i.type === "answer");
      assert.deepEqual([answer.text, answer.at], ["Na praça ✨", new Date((PUBLISHED + 60) * 1000).toISOString()]);
    });

    it("says the reading is incomplete when there are more answers", async () => {
      const { api } = load([{ body: answers({ more_available: true, question_response_count: 9 }) }]);
      assert.equal((await api.read([MEDIA])).stories[0].complete, false);
    });
  });

  it("takes the story from its address", async () => {
    const { api, calls } = load([{ body: page([]) }]);
    await api.read([`https://www.instagram.com/stories/marca/${MEDIA}/`]);
    assert.equal(calls[0], `/api/v1/media/${MEDIA}/list_reel_media_viewer/`);
  });

  it("refuses an address that is not of a story", async () => {
    const { api, calls } = load([]);
    const result = await api.read(["https://www.instagram.com/marca/"]);
    assert.deepEqual([result.ok, result.reason, calls.length], [false, "not-a-story", 0]);
  });

  for (const [status, reason] of /** @type {[number, string][]} */ ([[401, "login"], [403, "login"], [404, "not-found"], [429, "rate-limit"], [500, "http-500"]])) {
    it(`stops with ${reason} on status ${status}, without a second call`, async () => {
      const { api, calls } = load([{ status, body: {} }]);
      const result = await api.read([MEDIA, "4000000000000000002"]);
      assert.deepEqual([result.ok, result.reason, calls.length], [false, reason, 1]);
    });
  }

  it("asks for the login when the page answers with HTML", async () => {
    const { api } = load([{ body: "<!DOCTYPE html>" }]);
    assert.equal((await api.read([MEDIA])).reason, "login");
  });

  it("keeps the stories already read when a later one fails", async () => {
    const { api } = load([{ body: page([viewer(1)], { total_viewer_count: 1 }) }, { status: 429, body: {} }]);
    const result = await api.read([MEDIA, "4000000000000000002"]);
    assert.deepEqual([result.ok, result.stories.length], [false, 1]);
  });

  it("returns no names in the summary", async () => {
    const { api } = load([{ body: page([viewer(1)], { total_viewer_count: 1 }) }]);
    assert.equal(JSON.stringify(await api.read([MEDIA])).includes("pessoa.1"), false);
  });
});
