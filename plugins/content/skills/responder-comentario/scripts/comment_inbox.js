// @ts-check
// Runs inside the comments inbox of Meta Business Suite, with the person's session. Send this file once per
// page load; it installs `commentInbox`. Every function returns JSON, and `ok: false` comes with a `reason`.
//   commentInbox.posts()                       // the posts of the list, with the unread ones marked
//   commentInbox.comments()                    // the comments of the open post
//   commentInbox.contact()                     // the person of the open conversation, with the notes
//   await commentInbox.messages()              // who wrote what, without phone, e-mail or links
//   await commentInbox.saveNote(handle, text)  // an internal note, never a message
//   commentInbox.checkMessage(handle, text)    // before sending: who the window is for and what it says
//   await commentInbox.publishReply(handle, comment, text)  // PUBLISHES under that comment, after the yes
//   await commentInbox.sendMessage(handle, comment, text)   // SENDS the direct message of that comment, after its own yes
// Only the last two reach a person. Each takes one person and the approved text, and stops on any doubt. The page
// ignores synthetic clicks when choosing a person or a post, so those clicks stay with the mouse.

(() => {
  // Old and new labels live side by side: when the site renames an item, add the new one here.
  const LABELS = {
    reply: ["Responder", "Reply"],
    message: ["Enviar mensagem", "Send message"],
    follow: ["Acompanhar", "Follow up"],
    profile: ["Perfil do Instagram", "Instagram profile"],
    addNote: ["Adicionar nota", "Add note"],
    save: ["Salvar", "Save"],
    send: ["Enviar", "Send"],
    remove: ["Excluir", "Delete"],
    expand: ["Mais", "More"],
    noteTools: ["Mais", "More", "Menos", "Less"],
  };
  const NOTE_FIELD = /^(escreva uma nota|write a note)/i;
  const REPLY_FIELD = /^(adicione um comentário|add a comment)/i;
  const MESSAGE_FIELD = /^(escreva uma mensagem|write a message)/i;
  const REPLIES = /(?:ver respostas|view replies)\D*(\d+)/i;
  const MESSAGE_LIST = /(lista de mensagens|message list)/i;
  // Written by the network, not by a person.
  const SYSTEM_TEXT = /^(mencionou você no próprio story|mentioned you in their story|reagiu ao story|respondeu ao story)/i;
  const NOTE_LIMIT = 1000;
  const BOLD = 600;
  const MAX_CLIMB = 8;
  // The message window has its name nine boxes above the field.
  const WINDOW_CLIMB = 14;
  const MAX_PAGES = 12;
  const OPEN_MS = 1500;
  const SAVE_MS = 3000;

  /** @param {number} ms */
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  /** @param {any} root @returns {any[]} */
  const all = (root) => [...root.querySelectorAll("*")];

  /** @param {any} node */
  const visible = (node) => {
    const box = node.getBoundingClientRect();
    return box.width > 0 && box.height > 0;
  };

  /** The text of a node with the emoji, which the page draws as images. @param {any} node @returns {string} */
  const textOf = (node) =>
    [...node.childNodes]
      .map((/** @type {any} */ kid) => {
        if (kid.childNodes === undefined || kid.tagName === undefined) return typeof kid === "string" ? kid : kid.textContent;
        return kid.tagName === "IMG" ? kid.getAttribute("alt") || "" : textOf(kid);
      })
      .join("");

  /** The page puts zero-width spaces in elements of their own. @param {string} text */
  const clean = (text) => text.replace(/\u200b/g, "").trim();

  /** @param {any} root */
  const leaves = (root) => all(root).filter((node) => node.children.length === 0 && clean(node.textContent) !== "");

  /** @param {any} node @param {string[]} labels */
  const says = (node, labels) => labels.includes(node.textContent.trim());

  /** @param {any} root @param {string[]} labels */
  const leaf = (root, labels) => leaves(root).find((node) => visible(node) && says(node, labels));

  /** The closest ancestor that passes. @param {any} node @param {(node: any) => boolean} passes @param {number} [limit] */
  function climb(node, passes, limit = MAX_CLIMB) {
    let current = node.parentElement;
    for (let step = 0; current && step < limit; step += 1) {
      if (passes(current)) return current;
      current = current.parentElement;
    }
    return null;
  }

  /** @param {any} root */
  const heading = (root) => all(root).find((node) => node.getAttribute("role") === "heading");

  /** @param {any} node */
  const isLink = (node) =>
    (node.tagName === "A" || node.getAttribute("role") === "link") && node.getAttribute("aria-disabled") !== "true";

  /** @param {any} node */
  const isAction = (node) =>
    isLink(node) || ((node.tagName === "BUTTON" || node.getAttribute("role") === "button") && node.getAttribute("aria-disabled") !== "true");

  function posts() {
    const rows = all(window.document).filter(
      (node) =>
        node.getAttribute("role") === "presentation" &&
        all(node).some((kid) => LABELS.follow.includes(kid.getAttribute("aria-label") || "")),
    );
    if (rows.length === 0) return { ok: false, reason: "no post in the list: open the comments tab" };
    return {
      ok: true,
      posts: rows.map((row) => {
        const texts = leaves(row);
        return {
          title: texts[0]?.textContent.trim() ?? "",
          who: texts[1]?.textContent.trim() ?? "",
          date: texts[texts.length - 1]?.textContent.trim() ?? "",
          unread: texts.some((node) => Number(window.getComputedStyle(node).fontWeight) >= BOLD),
        };
      }),
    };
  }

  /** The link with the name of who commented: the first link that is not an action. @param {any} root */
  const author = (root) =>
    all(root).find((node) => isLink(node) && node.textContent.trim() !== "" && !says(node, LABELS.reply) && !says(node, LABELS.message));

  /**
   * How many replies a comment has. The page puts the count in the sibling after the comment.
   * @param {any} link the reply link of the comment
   */
  function repliesOf(link) {
    const replyLinks = (/** @type {any} */ root) => leaves(root).filter((node) => says(node, LABELS.reply)).length;
    let item = link;
    for (let step = 0; item.parentElement && step < MAX_CLIMB; step += 1) {
      const siblings = [...item.parentElement.children];
      const next = siblings[siblings.indexOf(item) + 1];
      const count = next && replyLinks(next) === 0 ? REPLIES.exec(next.textContent) : null;
      if (count) return Number(count[1]);
      if (replyLinks(item.parentElement) > 1) return 0;
      item = item.parentElement;
    }
    return 0;
  }

  /** The comments on the screen, with the nodes that act on each one. */
  function readComments() {
    const links = leaves(window.document).filter((node) => visible(node) && says(node, LABELS.reply));
    return links.flatMap((link) => {
      const block = climb(link, (node) => author(node) !== undefined);
      if (!block) return [];
      const handle = textOf(author(block)).trim();
      const actions = climb(link, () => true);
      const message = leaf(block, LABELS.message);
      const header = [...block.children].find((kid) => all(kid).includes(author(block))) ?? block;
      return [
        {
          handle,
          text: textOf(header).trim().slice(handle.length).trim(),
          age: leaves(actions)[0]?.textContent.trim() ?? "",
          replies: repliesOf(link),
          // When the comment is too old for a direct message, the page draws the button as plain text.
          canMessage: message !== undefined && isAction(message),
          link,
          message,
        },
      ];
    });
  }

  function comments() {
    const found = readComments().map(({ link, message, ...comment }) => comment);
    if (found.length === 0) return { ok: false, reason: "no comment on the screen: open a post first" };
    return { ok: true, comments: found };
  }

  /** @returns {{ok: boolean, reason?: string, handle?: string, notes?: {text: string, complete: boolean}[]}} */
  function contact() {
    const texts = leaves(window.document);
    const at = texts.findIndex((node) => says(node, LABELS.profile));
    if (at < 0 || !texts[at + 1]) return { ok: false, reason: "no contact panel: open a direct conversation" };
    const removes = texts.filter((node) => visible(node) && says(node, LABELS.remove));
    const notes = removes.map((remove) => {
      const after = (/** @type {any} */ root) => leaves(root).slice(leaves(root).indexOf(remove) + 1);
      const card = climb(remove, (node) => after(node).length > 0);
      const parts = card ? after(card) : [];
      return {
        text: parts.filter((kid) => !says(kid, LABELS.noteTools)).map((kid) => clean(kid.textContent)).join(" "),
        // A long note is cut on the screen until someone expands it.
        complete: !parts.some((kid) => says(kid, LABELS.expand)),
      };
    });
    return { ok: true, handle: texts[at + 1].textContent.trim(), notes };
  }

  /** Private data that a tone profile does not need. @param {string} text */
  const redact = (text) =>
    text
      .replace(/https?:\/\/\S+/g, "[link]")
      .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, "[e-mail]")
      .replace(/\+?\d[\d\s().-]{7,}\d/g, "[telefone]");

  /**
   * The text messages of the open conversation, oldest first. It scrolls up to load the older ones.
   * @returns {Promise<{ok: boolean, reason?: string, handle?: string, messages?: {from: "us" | "them", text: string}[]}>}
   */
  async function messages() {
    const open = contact();
    const region = all(window.document).find((node) => MESSAGE_LIST.test(node.getAttribute("aria-label") || ""));
    if (!open.ok || !region) return { ok: false, reason: "no conversation is open" };
    const bubbles = () => all(region).filter((node) => node.getAttribute("data-message-id") !== null);
    let count = -1;
    for (let step = 0; step < MAX_PAGES && bubbles().length !== count; step += 1) {
      count = bubbles().length;
      bubbles()[0]?.scrollIntoView();
      await sleep(OPEN_MS);
    }
    const frame = region.getBoundingClientRect();
    return {
      ok: true,
      handle: open.handle,
      // A photo or a shared post has no text element of its own and stays out.
      messages: bubbles().flatMap((bubble) => {
        const body = all(bubble).find((node) => node.getAttribute("dir") !== null && clean(textOf(node)) !== "");
        if (!body || SYSTEM_TEXT.test(clean(textOf(body)))) return [];
        const box = body.getBoundingClientRect();
        const from = box.left - frame.left < frame.right - box.right ? "them" : "us";
        return [{ from: /** @type {"us" | "them"} */ (from), text: redact(clean(textOf(body))) }];
      }),
    };
  }

  /** @param {RegExp} placeholder */
  const field = (placeholder) =>
    all(window.document).find((node) => node.tagName === "TEXTAREA" && visible(node) && placeholder.test(node.placeholder || ""));

  /** The page only notices a value set through the native setter. @param {any} area @param {string} text */
  function fill(area, text) {
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value")?.set;
    if (setter) setter.call(area, text);
    else area.value = text;
    area.dispatchEvent(new window.Event("input", /** @type {any} */ ({ bubbles: true })));
  }

  /** @param {string} handle @param {string} text */
  async function saveNote(handle, text) {
    const open = contact();
    if (!open.ok) return open;
    if (open.handle !== handle) return { ok: false, reason: `the open contact is ${open.handle}, not ${handle}` };
    if (text.length > NOTE_LIMIT) return { ok: false, reason: `the note has ${text.length} of ${NOTE_LIMIT} characters` };
    const start = text.slice(0, 40);
    if (leaves(window.document).some((node) => node.textContent.includes(start)))
      return { ok: false, reason: "this note is already there" };
    const add = leaf(window.document, LABELS.addNote);
    if (!add) return { ok: false, reason: "the button that adds a note was not found" };
    add.click();
    await sleep(OPEN_MS);
    const area = field(NOTE_FIELD);
    if (!area) return { ok: false, reason: "the note field did not open" };
    fill(area, text);
    await sleep(OPEN_MS);
    // The save button is searched near the field: other windows of the page have one too.
    const box = climb(area, (node) => leaf(node, LABELS.save) !== undefined);
    if (!box) return { ok: false, reason: "the save button of the note was not found" };
    leaf(box, LABELS.save).click();
    await sleep(SAVE_MS);
    if (field(NOTE_FIELD)) return { ok: false, reason: "the note field is still open: the note may not be saved" };
    const saved = leaves(window.document).some((node) => node.textContent.includes(start));
    return saved ? { ok: true, handle, length: text.length } : { ok: false, reason: "the saved note is not on the screen" };
  }

  /** @param {string} handle @param {string} text */
  function checkMessage(handle, text) {
    const area = field(MESSAGE_FIELD);
    if (!area) return { ok: false, reason: "the message window is not open" };
    const box = climb(area, (node) => heading(node) !== undefined, WINDOW_CLIMB);
    const owner = box ? textOf(heading(box)).trim() : "";
    if (owner !== handle) return { ok: false, reason: `the message window is for ${owner || "an unknown person"}, not ${handle}` };
    if (area.value !== text) return { ok: false, reason: "the text in the window is not the approved one" };
    return { ok: true, handle, text };
  }

  /** What already left since the page loaded, so a repeated call never reaches the person twice. @type {Set<string>} */
  const done = new Set();

  /** @param {string} handle @param {string} comment @param {string} text */
  function target(handle, comment, text) {
    if (text.trim() === "") return { ok: false, reason: "the approved text is empty" };
    const found = readComments().filter((item) => item.handle === handle && item.text === comment);
    if (found.length !== 1) return { ok: false, reason: found.length === 0 ? "the comment was not found on the screen" : "more than one comment is the same: choose it by hand" };
    return { ok: true, item: found[0] };
  }

  /** @param {any} root */
  const buttons = (root) => all(root).filter((node) => visible(node) && node.getAttribute("role") === "button");

  /** @param {any} node */
  const label = (node) => clean(node.getAttribute("aria-label") || node.textContent);

  /** @param {string} handle @param {string} comment the comment being answered @param {string} text the approved reply */
  async function publishReply(handle, comment, text) {
    const key = `reply|${handle}|${comment}`;
    if (done.has(key)) return { ok: false, reason: "this comment was already answered in this page: reload it and check" };
    const { item, ...problem } = target(handle, comment, text);
    if (!item) return problem;
    const before = field(REPLY_FIELD);
    if (before && before.value.trim() !== "") return { ok: false, reason: "the reply box has a draft: finish or clear it first" };
    item.link.click();
    await sleep(OPEN_MS);
    const area = field(REPLY_FIELD);
    const mention = `@${handle}`;
    // Without the mention the text would be a loose comment on the post.
    if (!area || area.value.trim() !== mention) return { ok: false, reason: `the box is not a reply to ${handle}` };
    const reply = text.startsWith(mention) ? text : `${mention} ${text}`;
    fill(area, reply);
    await sleep(OPEN_MS);
    if (area.value !== reply) return { ok: false, reason: "the text in the box is not the approved one" };
    // The button that publishes has no name. The other one near the field, for saved replies, has.
    const unnamed = (/** @type {any} */ root) => buttons(root).filter((node) => label(node) === "" && isAction(node));
    const near = climb(area, (node) => buttons(node).length > 0);
    const publish = near ? unnamed(near) : [];
    if (publish.length !== 1) return { ok: false, reason: "the button that publishes was not found: the text is still in the box" };
    done.add(key);
    publish[0].click();
    await sleep(SAVE_MS);
    if (field(REPLY_FIELD)?.value.includes(text)) return { ok: false, reason: "the text is still in the box: it may have been published, so reload before trying again" };
    return { ok: true, handle, text: reply, confirm: "reload the post and check that the reply is inside the conversation" };
  }

  /** @param {string} handle @param {string} comment the comment that allows the message @param {string} text the approved message */
  async function sendMessage(handle, comment, text) {
    const key = `message|${handle}`;
    if (done.has(key)) return { ok: false, reason: `a message already left for ${handle} in this page` };
    const { item, ...problem } = target(handle, comment, text);
    if (!item) return problem;
    if (!item.canMessage) return { ok: false, reason: "the comment is too old for a direct message" };
    if (field(MESSAGE_FIELD)) return { ok: false, reason: "a message window is already open: close it first" };
    item.message.click();
    await sleep(SAVE_MS);
    const area = field(MESSAGE_FIELD);
    if (!area) return { ok: false, reason: "the message window did not open" };
    // Checked before typing too, so the text never sits in the window of another person.
    const owner = checkMessage(handle, area.value);
    if (!owner.ok) return owner;
    if (area.value !== "") return { ok: false, reason: "the message window has a draft: finish or clear it first" };
    fill(area, text);
    await sleep(OPEN_MS);
    const ready = checkMessage(handle, text);
    if (!ready.ok) return ready;
    // By the exact name: the button beside an empty field sends a like at once.
    const box = climb(area, (node) => heading(node) !== undefined, WINDOW_CLIMB);
    const send = buttons(box).filter((node) => LABELS.send.includes(label(node)) && isAction(node));
    if (send.length !== 1) return { ok: false, reason: "the button that sends was not found: the text is still in the window" };
    done.add(key);
    send[0].click();
    await sleep(SAVE_MS);
    if (field(MESSAGE_FIELD)?.value === text) return { ok: false, reason: "the text is still in the window: it may have been sent, so open the conversation before trying again" };
    return { ok: true, handle, text, confirm: "open the conversation and check that the message is there" };
  }

  /** @type {any} */ (window).commentInbox = { posts, comments, contact, messages, saveNote, checkMessage, publishReply, sendMessage };
})();
