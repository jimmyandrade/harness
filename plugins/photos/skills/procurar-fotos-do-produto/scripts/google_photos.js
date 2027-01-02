// @ts-check
// Runs inside a Google Photos album page, with the person's session.
// Send this file once per page (or load it from receive_files.py); it installs `window.gPhotos`. Then:
//   const urls = await gPhotos.collectAll()
//   await gPhotos.sendAll(urls, "http://127.0.0.1:8765", "short-cobra-cipo-album")
// With a photo open and the information panel showing, the original names and the places:
//   await gPhotos.readDetails({ receiver: "http://127.0.0.1:8765" })
// The full-size files only open with the session, so the page reads them and posts the bytes to the
// local receiver. The session cookie never leaves the page.

(() => {
  /**
   * @typedef {{index: number, name: string, status: number, size: number, ok: boolean}} Sent
   */

  // Unbound, the browser's fetch throws "Illegal invocation".
  const fetch = window.fetch.bind(window);
  const EXTENSIONS = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/heic": "heic", "image/heif": "heic" };

  const ICON_SIZE = 80;

  /**
   * Whether the element is a photo of the page in front: visible, not an icon, and, in an album,
   * linked to that album. The app keeps earlier pages in the document, hidden, such as the covers of
   * the album list, and the side bar shows 24 px icons of other albums.
   * @param {any} element
   * @param {string | undefined} album
   */
  function inFront(element, album) {
    if (element.checkVisibility && !element.checkVisibility()) return false;
    const href = element.closest?.("a")?.getAttribute("href") ?? "";
    if (album) return href.includes(`album/${album}`);
    return (element.getBoundingClientRect?.().width ?? ICON_SIZE) >= ICON_SIZE;
  }

  /**
   * Every photo of the page in front, once, without the size suffix. Photos load as backgrounds or images.
   * @returns {string[]}
   */
  function photoUrls() {
    const album = window.location?.pathname.match(/album\/([^/]+)/)?.[1];
    const found = new Set();
    for (const element of /** @type {any[]} */ ([...window.document.querySelectorAll("*")])) {
      const background = window.getComputedStyle(element).backgroundImage || "";
      const match = background.match(/url\("?(.*?)"?\)/);
      for (const url of [match?.[1], element.src]) {
        if (!url) continue;
        const base = String(url).split("=")[0];
        const isPhoto = base.includes("fife.usercontent.google.com") || base.includes("googleusercontent.com/pw/");
        if (isPhoto && inFront(element, album)) found.add(base);
      }
    }
    return [...found];
  }

  /**
   * The file extension from the type, or from the first bytes when the type is missing, as for HEIC.
   * @param {Blob} blob
   */
  async function extensionOf(blob) {
    const known = /** @type {Record<string, string>} */ (EXTENSIONS)[blob.type];
    if (known) return known;
    const head = new Uint8Array(await blob.slice(0, 12).arrayBuffer());
    const text = String.fromCharCode(...head.slice(4, 12));
    if (head[0] === 0xff && head[1] === 0xd8) return "jpg";
    if (head[0] === 0x89 && head[1] === 0x50) return "png";
    if (text.startsWith("ftyp") && /heic|heix|mif1|msf1/.test(text)) return "heic";
    return "bin";
  }

  /**
   * Scrolls the album to the end, collecting photos as they load.
   * @param {{pause?: number, rounds?: number}} [options]
   */
  async function collectAll({ pause = 800, rounds = 60 } = {}) {
    const found = new Set(photoUrls());
    const scroller = /** @type {any} */ (window.document.scrollingElement);
    let quiet = 0;
    for (let round = 0; round < rounds && quiet < 3; round += 1) {
      const before = found.size;
      if (scroller) scroller.scrollTop += scroller.clientHeight || 800;
      await new Promise((resolve) => setTimeout(resolve, pause));
      for (const url of photoUrls()) found.add(url);
      quiet = found.size === before ? quiet + 1 : 0;
    }
    return [...found];
  }

  /**
   * Reads each photo at full size with the session and posts it, numbered, to the local receiver.
   * A photo that fails is reported and the others go on.
   * @param {string[]} urls
   * @param {string} receiver such as http://127.0.0.1:8765
   * @param {string} prefix the start of each file name
   * @param {string[]} [names] the original name of each photo, in the same order, as readDetails gives
   * @returns {Promise<Sent[]>}
   */
  async function sendAll(urls, receiver, prefix, names = []) {
    /** @type {Sent[]} */
    const sent = [];
    for (const [position, url] of urls.entries()) {
      const index = position + 1;
      const number = String(index).padStart(2, "0");
      try {
        const photo = await fetch(`${url}=d`, { credentials: "include" });
        if (!photo.ok) {
          sent.push({ index, name: "", status: photo.status, size: 0, ok: false });
          continue;
        }
        const blob = await photo.blob();
        // The extension follows the real type: a PNG named .jpg broke a later step once.
        const extension = await extensionOf(blob);
        // The album may hand a JPEG of a HEIC original: the stem is the original one, the extension is the real one.
        const stem = (names[position] ?? "").replace(/\.[A-Za-z0-9]{3,4}$/, "");
        const name = stem ? `${stem}.${extension}` : `${prefix}-${number}.${extension}`;
        const posted = await fetch(`${receiver}/${name}`, { method: "POST", body: blob });
        sent.push({ index, name, status: photo.status, size: blob.size, ok: posted.ok });
      } catch (error) {
        sent.push({ index, name: String(/** @type {Error} */ (error).message), status: 0, size: 0, ok: false });
      }
    }
    return sent;
  }

  /**
   * The lines of the information panel of the photo in front: the date, the camera, the original file
   * name, the size and, when the album has them, who shared it and the place.
   * @param {string} text the text of the page, with the panel open
   */
  function parseDetails(text) {
    const block = text.match(/(?:Detalhes|Details)\n([\s\S]*?)(?:\n(?:Dados cartográficos|Map data|Termos|Terms|favorite)|$)/)?.[1] ?? "";
    const lines = block.split("\n").map((line) => line.trim()).filter(Boolean);
    const name = lines.find((line) => /\.[A-Za-z0-9]{3,4}$/.test(line)) ?? "";
    const size = lines.find((line) => line.includes("×")) ?? "";
    return { name, size, lines };
  }

  /**
   * Walks the album from the first item to the last, with a photo open and the information panel
   * showing (press "i"), and reads the panel of each photo and video. The album page gives neither the
   * original name nor the place, and the tool cuts a long answer, so the list also goes to the receiver.
   * @param {{pause?: number, tries?: number, limit?: number, receiver?: string}} [options]
   */
  async function readDetails({ pause = 200, tries = 25, limit = 2000, receiver } = {}) {
    const wait = () => new Promise((resolve) => setTimeout(resolve, pause));
    const current = () => String(window.location.pathname).split("/photo/")[1] ?? "";
    const button = (/** @type {RegExp} */ label) =>
      /** @type {any[]} */ ([...window.document.querySelectorAll("[aria-label]")]).find(
        (element) => label.test(element.getAttribute("aria-label") ?? "") && element.checkVisibility(),
      );
    const move = async (/** @type {RegExp} */ label) => {
      const from = current();
      const control = button(label);
      if (!control) return false;
      control.click();
      for (let round = 0; round < tries && current() === from; round += 1) await wait();
      return current() !== from;
    };
    for (let round = 0; round < limit && (await move(/anterior|previous/i)); round += 1);
    /** @type {{id: string, name: string, size: string, lines: string[], incomplete?: boolean}[]} */
    const found = [];
    const seen = new Set();
    for (let round = 0; round < limit && !seen.has(current()); round += 1) {
      const id = current();
      seen.add(id);
      let details = parseDetails(window.document.body.innerText);
      for (let attempt = 1; attempt < tries && !details.name; attempt += 1) {
        await wait();
        details = parseDetails(window.document.body.innerText);
      }
      found.push(details.name ? { id, ...details } : { id, ...details, incomplete: true });
      if (!(await move(/próxim|next/i))) break;
    }
    if (receiver) await fetch(`${receiver}/album-details.json`, { method: "POST", body: new Blob([JSON.stringify(found)]) });
    return found;
  }

  /** @type {any} */ (window).gPhotos = { photoUrls, collectAll, sendAll, parseDetails, readDetails };
})();
