// @ts-check
// Runs inside instagram.com, in the browser where the person is signed in to the account that owns the stories. Send
// this file once per page load; it installs `instagramInteractions`. It only reads.
//   await instagramInteractions.read([address or id, ...])  // counts per story, without names; `ok: false` has a `reason`
//   instagramInteractions.data()                            // everything read, with the people
//   instagramInteractions.save()                            // downloads the same data as a JSON file
// The list of viewers answers without opening the story and also after it leaves the air. It has who saw it, who liked
// it and the answers to a question box. It has no time for a view or a like, and nothing about the votes of a poll.

(() => {
  const PAGE_WAIT_MS = 900;
  // Far above any list seen, so a cursor that never ends does not call the site forever.
  const MAX_PAGES = 500;
  /** @type {Record<number, string>} */
  const REASONS = { 401: "login", 403: "login", 404: "not-found", 429: "rate-limit" };

  /** @typedef {{type: string, author: string, name: string, at?: string, text?: string}} Interaction */
  /** @typedef {{id: string, publishedAt: string | null, expiresAt: string | null, collectedAt: string, total: number | null, complete: boolean, interactions: Interaction[]}} Story */

  /** @type {Map<string, Story>} */
  const stories = new Map();

  /** @param {number} ms */
  const sleep = (ms) => new Promise((resolve) => setTimeout(() => resolve(undefined), ms));

  /** @param {number | undefined} seconds */
  const iso = (seconds) => (seconds ? new Date(seconds * 1000).toISOString() : null);

  /** The id of a story, from the id itself or from its address. @param {string} source */
  const mediaId = (source) => (String(source).trim().match(/^(\d{10,})$|\/stories\/[^/]+\/(\d{10,})/) || []).slice(1).find(Boolean);

  /** One page of the list. @param {string} id @param {string} cursor @returns {Promise<any>} */
  async function page(id, cursor) {
    const query = cursor ? `?max_id=${encodeURIComponent(cursor)}` : "";
    const response = await fetch(`/api/v1/media/${id}/list_reel_media_viewer/${query}`);
    if (response.status !== 200) return { reason: REASONS[response.status] || `http-${response.status}` };
    try {
      return { body: JSON.parse(await response.text()) };
    } catch {
      // Without a session the site answers 200 with the HTML of the login page.
      return { reason: "login" };
    }
  }

  /** @param {any} media @returns {{answers: Interaction[], complete: boolean}} */
  function readAnswers(media) {
    const boxes = media?.story_question_responder_infos || [];
    const answers = boxes.flatMap((/** @type {any} */ box) => (box.responders || []).map((/** @type {any} */ item) => ({
      type: "answer", author: item.user.username, name: item.user.full_name || "", at: iso(item.ts), text: item.response || "",
    })));
    const complete = boxes.every((/** @type {any} */ box) => !box.more_available && (box.responders || []).length >= (box.question_response_count || 0));
    return { answers, complete };
  }

  /** @param {string} id @returns {Promise<{story?: Story, reason?: string}>} */
  async function readStory(id) {
    /** @type {Map<string, any>} */
    const viewers = new Map();
    /** @type {any} */
    let first;
    let cursor = "";
    for (let count = 0; count < MAX_PAGES; count += 1) {
      const { body, reason } = await page(id, cursor);
      if (reason) return { reason };
      first = first || body;
      for (const viewer of body.viewers || []) viewers.set(String(viewer.user.pk), viewer);
      cursor = body.next_max_id || "";
      if (!cursor) break;
      await sleep(PAGE_WAIT_MS);
    }
    const media = first.updated_media;
    const total = first.total_viewer_count ?? null;
    const { answers, complete } = readAnswers(media);
    const people = [...viewers.values()];
    /** @param {string} type @returns {(viewer: any) => Interaction} */
    const as = (type) => (viewer) => ({ type, author: viewer.user.username, name: viewer.user.full_name || "" });
    return {
      story: {
        id, publishedAt: iso(media?.taken_at), expiresAt: iso(media?.expiring_at), collectedAt: new Date().toISOString(), total,
        complete: !cursor && total !== null && people.length >= total && complete,
        interactions: [...people.map(as("view")), ...people.filter((viewer) => viewer.has_liked).map(as("like")), ...answers],
      },
    };
  }

  /** @param {Story} story */
  function summary({ interactions, ...story }) {
    /** @type {Record<string, number>} */
    const counts = { view: 0, like: 0, answer: 0 };
    for (const { type } of interactions) counts[type] += 1;
    return { ...story, counts };
  }

  /** Reads each story and stops at the first refusal, so a limit of the site is not pushed. @param {string[]} sources */
  async function read(sources) {
    const ids = sources.map(mediaId);
    const invalid = sources.find((_, index) => !ids[index]);
    if (invalid !== undefined) return { ok: false, reason: "not-a-story", source: invalid, stories: [] };
    const done = [];
    for (const [index, id] of ids.entries()) {
      if (index) await sleep(PAGE_WAIT_MS);
      const { story, reason } = await readStory(/** @type {string} */ (id));
      if (!story) return { ok: false, reason, source: sources[index], stories: done };
      stories.set(story.id, story);
      done.push(summary(story));
    }
    return { ok: true, stories: done };
  }

  const data = () => ({ stories: [...stories.values()] });

  function save() {
    const name = `instagram-interacoes-${new Date().toISOString().slice(0, 16).replace(":", "h")}.json`;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([JSON.stringify(data())], { type: "application/json" }));
    link.download = name;
    link.click();
    return { ok: true, file: name, stories: stories.size };
  }

  /** @type {any} */ (globalThis).instagramInteractions = { read, data, save };
})();
