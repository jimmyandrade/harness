// @ts-check
// Runs inside instagram.com, in the last step of "Create new post", where the caption is. Send this file once per page
// load; it installs `instagramPost`. It fills the draft and reads it back. It never presses a button, so it cannot share.
//   await instagramPost.pasteCaption(text)    // pastes over the selection; click the field and select the old text first
//   await instagramPost.fillAltTexts([...])   // one text per slide, in order, with the accessibility section open
//   instagramPost.read()                      // the caption, the collaborator field and the alternative texts as they are
// Every answer has `ok`; `ok: false` has a `reason`. A caption or a text that the page changed comes back as `ok: false`.

(() => {
  const PASTE_WAIT_MS = 1000;
  const FIELD_WAIT_MS = 120;
  const SETTLE_WAIT_MS = 600;

  /** @param {number} ms */
  const sleep = (ms) => new Promise((resolve) => setTimeout(() => resolve(undefined), ms));

  /** @returns {any} */
  const editor = () => document.querySelector('[role="dialog"] [contenteditable="true"]');

  /** @returns {any[]} */
  const textInputs = () => [...document.querySelectorAll('[role="dialog"] input[type="text"]')];

  // The field of a slide loses its placeholder once it has text, so the placeholder cannot find it. The slides come
  // after the field of the collaborators, in the order of the post.
  const collaboratorIndex = () => textInputs().findIndex((input) => /colaborador|collaborator/i.test(input.placeholder || ""));

  /** @returns {any[]} */
  function altFields() {
    const index = collaboratorIndex();
    return index < 0 ? [] : textInputs().slice(index + 1);
  }

  /** The editor may end the text with a line break of its own. @param {string} text */
  const clean = (text) => text.replace(/\r\n/g, "\n").trim();

  function read() {
    const field = editor();
    if (!field) return { ok: false, reason: "no-caption-field" };
    const caption = clean(field.innerText);
    return {
      ok: true, caption, length: caption.length,
      collaborators: textInputs()[collaboratorIndex()]?.value || "",
      altTexts: altFields().map((input) => input.value),
    };
  }

  /** @param {string} text */
  async function pasteCaption(text) {
    const field = editor();
    if (!field) return { ok: false, reason: "no-caption-field" };
    const data = new DataTransfer();
    data.setData("text/plain", text);
    field.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
    await sleep(PASTE_WAIT_MS);
    const caption = clean(editor()?.innerText || "");
    if (caption !== clean(text)) return { ok: false, reason: "caption-differs", length: caption.length, expected: clean(text).length, caption };
    return { ok: true, length: caption.length };
  }

  /** @param {string[]} texts */
  async function fillAltTexts(texts) {
    // Nothing is written when the count differs: the section is closed, or the post has another number of slides.
    const fields = altFields().length;
    if (!texts.length || fields !== texts.length) return { ok: false, reason: "count-differs", fields, texts: texts.length };
    const empty = texts.flatMap((text, index) => (text.trim() ? [] : [index + 1]));
    if (empty.length) return { ok: false, reason: "empty-text", slides: empty };
    const setValue = /** @type {any} */ (Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")).set;
    for (let index = 0; index < texts.length; index += 1) {
      // The page draws the fields again after each text, so the field is looked up every time.
      const input = altFields()[index];
      if (!input) return { ok: false, reason: "field-gone", slides: [index + 1] };
      input.focus();
      setValue.call(input, texts[index]);
      input.dispatchEvent(new Event("input", { bubbles: true }));
      await sleep(FIELD_WAIT_MS);
    }
    await sleep(SETTLE_WAIT_MS);
    const values = altFields().map((input) => input.value);
    const different = texts.flatMap((text, index) => (values[index] === text ? [] : [index + 1]));
    return different.length ? { ok: false, reason: "text-differs", slides: different } : { ok: true, slides: texts.length };
  }

  /** @type {any} */ (globalThis).instagramPost = { read, pasteCaption, fillAltTexts };
})();
