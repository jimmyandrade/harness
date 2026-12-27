// @ts-check
/**
 * @file Runs inside a Google Flow project page, with the person's session.
 * Send this file once per page (or load it from receive_files.py); it installs `window.gFlow`.
 * Each function documents its use with an @example. Typing the prompt stays with the browser tool:
 * the prompt box ignores text set from a script.
 */

(() => {
  /** The page's fetch, bound: unbound, the browser throws "Illegal invocation". */
  const fetch = window.fetch.bind(window);
  /** Width in pixels above which an image is the full result and not a thumbnail. */
  const FULL_WIDTH = 520;
  /** File extensions that match each image type. */
  const EXTENSIONS = { "image/jpeg": ["jpg", "jpeg"], "image/png": ["png"], "image/webp": ["webp"] };

  /** Most reference images a prompt takes, per the Help Center. */
  const MAX_REFERENCES = 14;
  /** Elements that findByText looks through. */
  const CLICKABLE = 'button, [role="button"], [role="menuitem"], [role="option"], [role="tab"], li';

  /** The editor's stage, which redraws the image at the size it gets. */
  const STAGE = "flow-image-stage-editor";

  /** @type {any} */
  let fileInput = null;
  /** The styles stage() replaced, to put back. @type {{element: any, style: string | null}[]} */
  let staged = [];

  /** Waits `ms` milliseconds. */
  const sleep = (/** @type {number} */ ms) => new Promise((resolve) => setTimeout(resolve, ms));
  /** Icon elements, whose font ligature names ("image", "arrow_drop_down") are noise in a button's text. */
  const ICONS = 'mat-icon, .google-symbols, .material-symbols-outlined, [aria-hidden="true"]';
  /** Lowercases and trims a label, dropping the emoji or symbols around it. */
  const normalize = (/** @type {string | null | undefined} */ text) =>
    (text ?? "").replace(/\s+/g, " ").trim().toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

  /** The visible label of an element, without its icon ligatures. @param {any} element */
  function labelOf(element) {
    if (typeof element.cloneNode !== "function") return element.textContent ?? "";
    const copy = element.cloneNode(true);
    copy.querySelectorAll(ICONS).forEach((/** @type {any} */ icon) => icon.remove());
    return copy.textContent ?? "";
  }

  /**
   * Throws when more files than a prompt accepts are about to be uploaded as references.
   * @param {{length: number}} files
   * @example gFlow.checkReferences(files); // throws above 14
   */
  function checkReferences(files) {
    if (files.length > MAX_REFERENCES) throw new Error(`${files.length} references: a prompt takes up to ${MAX_REFERENCES}`);
    return files.length;
  }

  /**
   * The first visible element whose label (icons and emoji ignored) or aria-label is `text`, or matches it.
   * With `contains`, a label that only includes `text` also counts, as the prompt box chip "Model name x1".
   * @param {string | RegExp} text
   * @param {{contains?: boolean, selector?: string}} [options]
   * @example gFlow.findByText("<label>");
   */
  function findByText(text, { contains = false, selector = CLICKABLE } = {}) {
    const wanted = typeof text === "string" ? normalize(text) : text;
    const matches = (/** @type {string} */ candidate) =>
      typeof wanted === "string"
        ? contains ? normalize(candidate).includes(wanted) : normalize(candidate) === wanted
        : wanted.test(candidate.trim());
    const all = /** @type {any[]} */ ([...window.document.querySelectorAll(selector)]);
    return all.find((el) => !el.hidden && !el.disabled && el.getAttribute?.("aria-disabled") !== "true" && (matches(labelOf(el)) || matches(el.getAttribute?.("aria-label") ?? ""))) ?? null;
  }

  /**
   * Clicks the element found by findByText, waiting for it to render.
   * @param {string | RegExp} text
   * @param {{timeout?: number, interval?: number, contains?: boolean, selector?: string}} [options]
   * @example await gFlow.clickByText("<label>"); // any button, menu item or option, such as an editor action
   */
  async function clickByText(text, { timeout = 5000, interval = 200, ...find } = {}) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      const element = findByText(text, find);
      if (element) {
        element.click();
        return labelOf(element).trim();
      }
      await sleep(interval);
    }
    throw new Error(`no clickable element with text ${text}`);
  }

  /** Buttons that open a menu. */
  const MENU = '[aria-haspopup="menu"]';

  /**
   * Picks the image model in the prompt box. `shownNames` are the model names the screen can show now, read
   * from the screen by the caller, never assumed; the target may be among them. It opens the prompt box's
   * settings chip (the one that shows the model), then the model menu, and clicks `model`. Nothing to do
   * when the menu button already shows `model`.
   * @param {string} model
   * @param {string[]} shownNames
   * @example await gFlow.selectModel("<model name>", ["<name now shown>", "<model name>"]);
   */
  async function selectModel(model, shownNames) {
    const menuButton = () => {
      for (const name of shownNames) {
        const found = findByText(name, { contains: true, selector: MENU });
        if (found) return found;
      }
      return null;
    };
    if (!menuButton()) {
      const chip = shownNames.find((name) => findByText(name, { contains: true }));
      if (!chip) throw new Error(`model button not found: none of ${JSON.stringify(shownNames)} is on the screen`);
      await clickByText(chip, { contains: true });
      await sleep(400);
    }
    const button = menuButton();
    if (!button) throw new Error("model menu button not found after opening the settings");
    if (normalize(labelOf(button)) === normalize(model)) return "already selected";
    button.click();
    return clickByText(model, { selector: '[role="menuitem"]' });
  }

  /**
   * The editor's apply button, clicked: "Apply 1 change" or "Apply N changes" in English. The screen follows the
   * account's language, so pass the label's pattern for another one.
   * @param {RegExp} [label]
   * @example await gFlow.applyEdits(/^<apply label pattern>$/i); // click it with a real pointer if the script click does nothing
   */
  function applyEdits(label = /^apply \d+ changes?$/i) {
    return clickByText(label);
  }

  /**
   * Chooses the target size in the Download menu, whose items read like "2K Aprimorada" or "1K Tamanho original (1K)".
   * A size the image already has is the original and is not offered again; a size the plan lacks is disabled.
   * @param {string} size such as "2K"
   * @example await gFlow.chooseDownloadSize("2K"); // after opening the image's download menu
   */
  function chooseDownloadSize(size) {
    return clickByText(new RegExp(`^${size}\\b`, "i"), { selector: '[role="menuitem"]' });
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
   * @example gFlow.prepareUpload(); // then click the upload button and give the files to #claude-file-input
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
   * @example const before = gFlow.largestImage()?.src; // type the prompt and send it, then:
   *   await gFlow.waitForNewImage(before);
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
   * @param {{minSide?: number, checkAlpha?: boolean}} [options] `minSide` reports whether the longest side is at least
   *   that long (2000 for a 2K result: a 3:4 image at 2K is 1728 x 2304, so the width alone would fail);
   *   `checkAlpha` reports whether the PNG has real transparency.
   * @example await gFlow.download("piece-isolated-front.png", "http://127.0.0.1:8765", {minSide: 2000, checkAlpha: true});
   */
  async function download(name, receiver, { minSide = 0, checkAlpha = false } = {}) {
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
      /** False when the name's extension does not match the real type, as a PNG saved as .jpg: rename or convert. */
      typeMatches: expected.includes(extension),
      meetsMinSide: Math.max(image.naturalWidth, image.naturalHeight) >= minSide,
      ...(checkAlpha ? { transparent: await hasTransparency(blob) } : {}),
    };
  }

  /** Writes styles over the page's own rules. @param {any} element @param {Record<string, string>} styles */
  function restyle(element, styles) {
    for (const [name, value] of Object.entries(styles)) element.style.setProperty(name, value, "important");
  }

  /**
   * Shows only the editor's image, at the size asked, over a flat colour in place of the page's checkerboard, so
   * that it can be captured without a download. An image larger than the window is captured in tiles: call it again
   * with another `left` and `top`, both zero or negative. The window's top left corner is where a capture starts.
   * Returns what alpha_from_pair.py takes: `tile`, the place of this capture, and `crop`, the box of the image.
   * @param {{width: number, height: number, left?: number, top?: number, background?: string, wait?: number}} options
   *   `wait` is the time in ms the editor takes to redraw after a change of size.
   * @example await gFlow.stage({ width: 1837, height: 2418, top: -540, background: "#fff" }); // capture, then:
   *   await gFlow.stage({ width: 1837, height: 2418, top: -540, background: "#000" }); // capture the same area
   */
  async function stage({ width, height, left = 0, top = 0, background = "#fff", wait = 2500 }) {
    if (left > 0 || top > 0) throw new Error("left and top move the image up and to the left: use 0 or less");
    const { document } = window;
    const editor = document.querySelector(STAGE);
    if (!editor) throw new Error("no image editor on the page: open the image first");
    if (!staged.length) {
      const board = [...editor.querySelectorAll("div")].find((/** @type {any} */ element) =>
        window.getComputedStyle(element).backgroundImage.startsWith("conic-gradient"));
      if (!board) throw new Error("checkerboard not found: the image may have no transparency");
      staged = [document.body, editor, board].map((element) => ({ element, style: element.getAttribute("style") }));
    }
    const [{ element: body }, , { element: board }] = staged;
    const resized = editor.style.width !== `${width}px` || editor.style.height !== `${height}px`;
    restyle(body, { visibility: "hidden" });
    restyle(editor, {
      visibility: "visible", position: "fixed", left: `${left}px`, top: `${top}px`, width: `${width}px`,
      height: `${height}px`, "z-index": "99999", flex: "none", "max-width": "none", "max-height": "none",
    });
    restyle(board, { background, "border-radius": "0" });
    if (resized) await sleep(wait);
    const box = board.getBoundingClientRect();
    const crop = [box.left - left, box.top - top, box.right - left, box.bottom - top].map(Math.round);
    return { tile: `${0 - left},${0 - top}`, crop: crop.join(","), window: `${window.innerWidth}x${window.innerHeight}` };
  }

  /**
   * Puts the page back as it was before stage(). Safe to call more than once.
   * @example gFlow.restoreStage();
   */
  function restoreStage() {
    for (const { element, style } of staged) {
      if (style === null) element.removeAttribute("style");
      else element.setAttribute("style", style);
    }
    const count = staged.length;
    staged = [];
    return count ? "restored" : "nothing to restore";
  }

  /** @type {any} */ (window).gFlow = {
    MAX_REFERENCES, prepareUpload, uploadInput, checkReferences, largestImage, waitForNewImage,
    findByText, clickByText, selectModel, applyEdits, chooseDownloadSize, hasTransparency, download,
    stage, restoreStage,
  };
})();
