// @ts-check
// Runs inside a Google Flow project page, with the person's session.
// Send this file once per page (or load it from receive_files.py); it installs `window.gFlow`.
//   gFlow.prepareUpload()   then click "Fazer upload de mídia" and give the files to the input with id
//                           claude-file-input, through the browser tool that uploads files
//   const before = gFlow.largestImage()?.src   then type the prompt and send it
//   await gFlow.waitForNewImage(before)
//   await gFlow.download("peca-produto-isolado-frente-flow-d.jpg", "http://127.0.0.1:8765", {minWidth: 2000})
// Model, editor and download-size steps click by visible text, so the labels come from the caller:
//   gFlow.checkReferences(files)                     throws above 14 references
//   await gFlow.selectModel("<model name>", ["<name now shown>", ...])
//   await gFlow.clickByText("<label>")               any button, menu item or option, such as an editor action
//   await gFlow.applyEdits()                         the "Apply 1 change" / "Apply N changes" button
//   await gFlow.chooseDownloadSize("2K")             after the image menu's "Download" entry
// Typing the prompt stays with the browser tool: the prompt box ignores text set from a script.

(() => {
  // Unbound, the browser's fetch throws "Illegal invocation".
  const fetch = window.fetch.bind(window);
  const FULL_WIDTH = 520;
  const EXTENSIONS = { "image/jpeg": ["jpg", "jpeg"], "image/png": ["png"], "image/webp": ["webp"] };

  // Help Center: a prompt takes up to 14 reference images.
  const MAX_REFERENCES = 14;
  const CLICKABLE = 'button, [role="button"], [role="menuitem"], [role="option"], [role="tab"], li';

  /** @type {any} */
  let fileInput = null;

  const sleep = (/** @type {number} */ ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const normalize = (/** @type {string | null | undefined} */ text) => (text ?? "").replace(/\s+/g, " ").trim().toLowerCase();

  /**
   * Throws when more files than a prompt accepts are about to be uploaded as references.
   * @param {{length: number}} files
   */
  function checkReferences(files) {
    if (files.length > MAX_REFERENCES) throw new Error(`${files.length} references: a prompt takes up to ${MAX_REFERENCES}`);
    return files.length;
  }

  /**
   * The first visible button, menu item or option whose visible text (or aria-label) is `text` or matches it.
   * @param {string | RegExp} text
   */
  function findByText(text) {
    const wanted = typeof text === "string" ? normalize(text) : text;
    const matches = (/** @type {string} */ candidate) =>
      typeof wanted === "string" ? normalize(candidate) === wanted : wanted.test(candidate.trim());
    const all = /** @type {any[]} */ ([...window.document.querySelectorAll(CLICKABLE)]);
    return all.find((el) => !el.hidden && (matches(el.textContent ?? "") || matches(el.getAttribute?.("aria-label") ?? ""))) ?? null;
  }

  /**
   * Clicks the element found by findByText, waiting for it to render.
   * @param {string | RegExp} text
   * @param {{timeout?: number, interval?: number}} [options]
   */
  async function clickByText(text, { timeout = 5000, interval = 200 } = {}) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      const element = findByText(text);
      if (element) {
        element.click();
        return String(element.textContent ?? "").trim();
      }
      await sleep(interval);
    }
    throw new Error(`no clickable element with text ${text}`);
  }

  /**
   * Picks the image model in the prompt box. `shownNames` are the names the model button can show now, read from
   * the screen by the caller, never assumed; the target may be among them. The button that shows one of them
   * opens the menu, and `model` is clicked there. A button that already shows `model` means nothing to do.
   * @param {string} model
   * @param {string[]} shownNames
   */
  async function selectModel(model, shownNames) {
    const opener = shownNames.find((name) => findByText(name));
    if (!opener) throw new Error(`model button not found: none of ${JSON.stringify(shownNames)} is on the screen`);
    if (normalize(opener) === normalize(model)) return "already selected";
    await clickByText(opener);
    return clickByText(model);
  }

  /** The "Apply 1 change" or "Apply N changes" button of the image editor, clicked. */
  function applyEdits() {
    return clickByText(/^apply \d+ changes?$/i);
  }

  /**
   * Chooses the target size in the Download menu, such as "2K". A size the image already has is not listed.
   * @param {string} size
   */
  function chooseDownloadSize(size) {
    return clickByText(size);
  }

  /**
   * True when the image has at least one non-opaque pixel: a transparent PNG, not a white background.
   * @param {Blob} blob
   */
  async function hasTransparency(blob) {
    const bitmap = await window.createImageBitmap(blob);
    const canvas = new window.OffscreenCanvas(bitmap.width, bitmap.height);
    const context = canvas.getContext("2d");
    context.drawImage(bitmap, 0, 0);
    const { data } = context.getImageData(0, 0, bitmap.width, bitmap.height);
    for (let index = 3; index < data.length; index += 4) if (data[index] < 255) return true;
    return false;
  }

  /**
   * Keeps the native file picker closed: a click on a file input only exposes the input, with the id
   * claude-file-input, so the browser tool can give it the files. Safe to call more than once.
   */
  function prepareUpload() {
    const prototype = window.HTMLInputElement.prototype;
    const state = /** @type {any} */ (window);
    state.__claudeOriginalClick ??= prototype.click;
    const original = state.__claudeOriginalClick;
    prototype.click = function () {
      if (this.type !== "file") return original.call(this);
      this.id = "claude-file-input";
      if (!this.isConnected) {
        this.style.display = "none";
        window.document.body.appendChild(this);
      }
      fileInput = this;
    };
    return "ready";
  }

  /** The file input the last upload click exposed, or null. */
  function uploadInput() {
    return fileInput;
  }

  /**
   * The widest loaded image above the thumbnail size: the full-size result on the edit page.
   * @param {number} [minWidth]
   */
  function largestImage(minWidth = FULL_WIDTH) {
    const images = /** @type {any[]} */ ([...window.document.images]).filter(
      (image) => image.complete && image.naturalWidth > minWidth,
    );
    return images.sort((a, b) => b.naturalWidth - a.naturalWidth)[0] ?? null;
  }

  /**
   * Waits until a full image with another address than `previous` has loaded.
   * @param {string | undefined} previous
   * @param {{timeout?: number, interval?: number}} [options]
   */
  async function waitForNewImage(previous, { timeout = 180000, interval = 2000 } = {}) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      const image = largestImage();
      if (image && image.src !== previous) return image;
      await sleep(interval);
    }
    throw new Error(`no new image after ${timeout} ms`);
  }

  /**
   * Reads the full image with the session and posts it to the local receiver under `name`.
   * @param {string} name
   * @param {string} receiver such as http://127.0.0.1:8765
   * @param {{minWidth?: number, checkAlpha?: boolean}} [options] `minWidth` reports whether the file is at least that wide
   *   (2000 for a native 2K result); `checkAlpha` reports whether the PNG has real transparency.
   */
  async function download(name, receiver, { minWidth = 0, checkAlpha = false } = {}) {
    const image = largestImage();
    if (!image) throw new Error("no full image on the page: open the result first");
    const answer = await fetch(image.src, { credentials: "include" });
    if (!answer.ok) throw new Error(`GET image answered ${answer.status}`);
    const blob = await answer.blob();
    const posted = await fetch(`${receiver}/${name}`, { method: "POST", body: blob });
    const extension = name.split(".").pop()?.toLowerCase() ?? "";
    const expected = /** @type {Record<string, string[]>} */ (EXTENSIONS)[blob.type] ?? [];
    return {
      name,
      type: blob.type,
      size: blob.size,
      width: image.naturalWidth,
      height: image.naturalHeight,
      status: posted.status,
      // A PNG saved as .jpg broke a later step once: rename or convert when this is false.
      typeMatches: expected.includes(extension),
      meetsMinWidth: image.naturalWidth >= minWidth,
      ...(checkAlpha ? { transparent: await hasTransparency(blob) } : {}),
    };
  }

  /** @type {any} */ (window).gFlow = {
    MAX_REFERENCES, prepareUpload, uploadInput, checkReferences, largestImage, waitForNewImage,
    findByText, clickByText, selectModel, applyEdits, chooseDownloadSize, hasTransparency, download,
  };
})();
