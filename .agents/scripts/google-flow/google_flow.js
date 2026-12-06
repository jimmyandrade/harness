// @ts-check
// Runs inside a Google Flow project page, with the person's session.
// Send this file once per page (or load it from receive_files.py); it installs `window.gFlow`.
//   gFlow.prepareUpload()   then click "Fazer upload de mídia" and give the files to the input with id
//                           claude-file-input, through the browser tool that uploads files
//   const before = gFlow.largestImage()?.src   then type the prompt and send it
//   await gFlow.waitForNewImage(before)
//   await gFlow.download("short-cobra-cipo-produto-isolado-frente-flow-d.jpg", "http://127.0.0.1:8765")
// Typing the prompt stays with the browser tool: the prompt box ignores text set from a script.

(() => {
  // Unbound, the browser's fetch throws "Illegal invocation".
  const fetch = window.fetch.bind(window);
  const FULL_WIDTH = 520;
  const EXTENSIONS = { "image/jpeg": ["jpg", "jpeg"], "image/png": ["png"], "image/webp": ["webp"] };

  /** @type {any} */
  let fileInput = null;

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
      await new Promise((resolve) => setTimeout(resolve, interval));
    }
    throw new Error(`no new image after ${timeout} ms`);
  }

  /**
   * Reads the full image with the session and posts it to the local receiver under `name`.
   * @param {string} name
   * @param {string} receiver such as http://127.0.0.1:8765
   */
  async function download(name, receiver) {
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
    };
  }

  /** @type {any} */ (window).gFlow = { prepareUpload, uploadInput, largestImage, waitForNewImage, download };
})();
