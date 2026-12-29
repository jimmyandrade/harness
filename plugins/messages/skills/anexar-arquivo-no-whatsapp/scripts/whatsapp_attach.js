// @ts-check
// Runs inside the WhatsApp Web tab, with the person's session. Send this file once per page; it installs `waAttach`. Then:
//   const picked = await waAttach.prepare("document")      // or "photo"
//   // file_upload the file path to picked.selector, then:
//   const preview = await waAttach.checkPreview("document", "receipt.pdf")
//   // click Send only when preview.ok, then:
//   const sent = await waAttach.checkSent("document", "receipt.pdf")
//   waAttach.restore()
// WhatsApp Web keeps only one permanent file input, the sticker one (accept "image/*"). The Document and
// Photos and videos inputs are created when their menu item is clicked and destroyed right after, so
// `prepare` hooks the click, keeps the new input in `window.__waInputs` and puts it in the body.
// The input is chosen from the Attach menu by the label of the item and checked by its `accept`,
// never by position or by a remembered reference. The sticker input is never used.

(() => {
  /** @typedef {{ok: boolean, reason?: string, [key: string]: unknown}} Result */

  // Old and new labels live side by side: when the site renames an item, add the new one here.
  const MENU_LABELS = {
    document: ["Documento", "Document"],
    photo: ["Fotos e vídeos", "Photos & videos", "Photos and videos"],
  };
  const STICKER = /figurinha|sticker/i;
  const CAPTION = /legenda|caption/i;
  const WAIT_MS = 700;

  /** @param {number} ms */
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  /** @param {string} kind */
  const known = (kind) => kind === "document" || kind === "photo";

  /** @returns {any[]} */
  function menuItems() {
    return [...window.document.querySelectorAll('[role="menu"] [role="menuitem"]')];
  }

  /**
   * The menu item of the kind, by its label. An item that names a sticker is never returned.
   * @param {"document" | "photo"} kind
   */
  function itemOf(kind) {
    return menuItems().find((item) => {
      const label = item.getAttribute("aria-label") || item.innerText || "";
      return !STICKER.test(label) && MENU_LABELS[kind].includes(label.trim());
    });
  }

  /**
   * Whether the captured input is the one the kind needs: a photo input also takes video, a document
   * input takes any file, and the sticker input takes only images.
   * @param {"document" | "photo"} kind
   * @param {string} accept
   */
  function acceptFits(kind, accept) {
    const types = accept.split(",").map((type) => type.trim());
    if (kind === "photo") return types.some((type) => type.startsWith("video"));
    return types.includes("*") || types.includes("*/*") || types.length === 0 || accept === "";
  }

  /**
   * Hooks the click of file inputs, so the page hands over the input it creates and no picker opens.
   */
  function capture() {
    const win = /** @type {any} */ (window);
    win.__waInputs = [];
    win.__origClick = win.__origClick || win.HTMLInputElement.prototype.click;
    win.HTMLInputElement.prototype.click = function () {
      if (this.type === "file") {
        this.setAttribute("data-wa-captured", String(win.__waInputs.length));
        this.style.display = "none";
        win.document.body.appendChild(this);
        win.__waInputs.push(this);
        return;
      }
      return win.__origClick.call(this);
    };
  }

  /**
   * Opens the Attach menu, picks the item of the kind and checks the input it created.
   * @param {"document" | "photo"} kind
   * @returns {Promise<Result>}
   */
  async function prepare(kind) {
    if (!known(kind)) return { ok: false, reason: `unknown kind: ${kind}` };
    capture();
    if (!itemOf(kind)) {
      const button = window.document.querySelector('button[aria-label="Anexar"], button[aria-label="Attach"]');
      if (!button) return { ok: false, reason: "the Attach button was not found" };
      /** @type {any} */ (button).click();
      await sleep(WAIT_MS);
    }
    const item = itemOf(kind);
    if (!item) return { ok: false, reason: `the menu has no item for ${kind}` };
    item.click();
    await sleep(WAIT_MS);
    const input = [...window.document.querySelectorAll("input[data-wa-captured]")].pop();
    if (!input) return { ok: false, reason: "the menu item did not create a file input" };
    const accept = /** @type {any} */ (input).accept || "";
    if (!acceptFits(kind, accept)) {
      return { ok: false, reason: `the input accepts "${accept}", which does not fit ${kind}`, accept };
    }
    const index = input.getAttribute("data-wa-captured");
    input.setAttribute("data-wa-kind", kind);
    return { ok: true, kind, accept, selector: `input[data-wa-captured="${index}"]` };
  }

  /**
   * After the file is attached: a document preview names the file, a photo preview has the caption field.
   * @param {"document" | "photo"} kind
   * @param {string} fileName
   * @returns {Promise<Result>}
   */
  async function checkPreview(kind, fileName) {
    if (!known(kind)) return { ok: false, reason: `unknown kind: ${kind}` };
    await sleep(WAIT_MS);
    const root = window.document.querySelector('[role="dialog"], #app') || window.document.body;
    const text = /** @type {any} */ (root).innerText || "";
    const fields = [...window.document.querySelectorAll('[contenteditable="true"], input')];
    const caption = fields.some((field) =>
      CAPTION.test(`${field.getAttribute("aria-label") || ""} ${field.getAttribute("aria-placeholder") || ""} ${field.getAttribute("placeholder") || ""} ${field.getAttribute("data-placeholder") || ""}`),
    );
    if (STICKER.test(text) && !text.includes(fileName)) return { ok: false, reason: "the preview looks like a sticker" };
    if (kind === "document") {
      if (!text.includes(fileName)) return { ok: false, reason: `the preview does not show the file name ${fileName}` };
      const pages = text.match(/(\d+)\s*(p[áa]ginas?|pages?)/i);
      return { ok: true, kind, pages: pages ? pages[0] : null };
    }
    return caption ? { ok: true, kind } : { ok: false, reason: "the preview has no caption field, so it is a sticker" };
  }

  /**
   * After sending: the last message of the open chat is not a sticker, and a document names the file.
   * @param {"document" | "photo"} kind
   * @param {string} fileName
   * @returns {Promise<Result>}
   */
  async function checkSent(kind, fileName) {
    if (!known(kind)) return { ok: false, reason: `unknown kind: ${kind}` };
    await sleep(WAIT_MS * 2);
    const rows = [...window.document.querySelectorAll("#main [data-id]")];
    const last = /** @type {any} */ (rows[rows.length - 1]);
    if (!last) return { ok: false, reason: "no message was found in the open chat" };
    const marks = `${last.innerText || ""} ${[...last.querySelectorAll("[aria-label], img[alt]")].map((e) => `${e.getAttribute("aria-label") || ""} ${e.getAttribute("alt") || ""}`).join(" ")}`;
    if (STICKER.test(marks)) return { ok: false, reason: "the sent message is a sticker" };
    if (kind === "document" && !marks.includes(fileName)) return { ok: false, reason: `the sent message does not show ${fileName}` };
    const size = marks.match(/\d+([.,]\d+)?\s*(KB|MB|GB|B)\b/i);
    return { ok: true, kind, size: size ? size[0] : null };
  }

  /** Puts the click back and removes the captured inputs. */
  function restore() {
    const win = /** @type {any} */ (window);
    if (win.__origClick) win.HTMLInputElement.prototype.click = win.__origClick;
    win.document.querySelectorAll("input[data-wa-captured]").forEach((/** @type {any} */ e) => e.remove());
    return { ok: true };
  }

  /** @type {any} */ (window).waAttach = { prepare, checkPreview, checkSent, restore };
})();
