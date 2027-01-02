// @ts-check
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./google_photos.js", import.meta.url), "utf8");
const plain = (/** @type {unknown} */ value) => JSON.parse(JSON.stringify(value));

/**
 * @typedef {{url: string, background?: boolean, visible?: boolean, href?: string, width?: number}} FakeElement
 */

/**
 * Loads google_photos.js as the browser does, with a fake page and fetch.
 * @param {{elements?: FakeElement[], path?: string, fetchRoute?: (url: string, init?: RequestInit) => Response}} page
 */
function load({ elements = [], path = "/album/AF1Qip123", fetchRoute = () => new Response("x") } = {}) {
  /** @type {{url: string, init?: RequestInit}[]} */
  const calls = [];
  const nodes = elements.map(({ url, background = true, visible = true, href = `./album/AF1Qip123/photo/x`, width = 300 }) => ({
    style: background ? `url("${url}")` : "none",
    src: background ? "" : url,
    checkVisibility: () => visible,
    getBoundingClientRect: () => ({ width, height: width }),
    closest: (/** @type {string} */ selector) => (selector === "a" && href ? { getAttribute: () => href } : null),
  }));
  const document = { querySelectorAll: () => nodes, scrollingElement: { scrollTop: 0, scrollHeight: 0, clientHeight: 0 } };
  const window = {
    document,
    location: { pathname: path },
    getComputedStyle: (/** @type {{style: string}} */ element) => ({ backgroundImage: element.style }),
    fetch: async (/** @type {string} */ url, /** @type {RequestInit} */ init) => {
      calls.push({ url, init });
      return fetchRoute(url, init);
    },
  };
  vm.runInNewContext(source, { window, document, Blob, Response, Set, Array, String, Uint8Array, Promise, setTimeout });
  return { photos: /** @type {any} */ (window).gPhotos, calls };
}

const FIFE = "https://photos.fife.usercontent.google.com/pw/AP1abc";

test("photoUrls finds every photo of the album once, without the size suffix", () => {
  const { photos } = load({
    elements: [
      { url: `${FIFE}=w300-h200` },
      { url: `${FIFE}=w600` },
      { url: "https://lh3.googleusercontent.com/pw/AP2def=s100", background: false },
      { url: "https://lh3.googleusercontent.com/a/profile=s32", background: false },
    ],
  });

  assert.deepEqual(plain(photos.photoUrls()), [FIFE, "https://lh3.googleusercontent.com/pw/AP2def"]);
});

test("photoUrls skips hidden pages, other albums and small icons", () => {
  const { photos } = load({
    elements: [
      { url: `${FIFE}keep` },
      { url: `${FIFE}hidden`, visible: false },
      { url: `${FIFE}cover`, href: "./album/AF1QipOTHER" },
      { url: `${FIFE}icon`, href: "", width: 24 },
    ],
  });

  assert.deepEqual(plain(photos.photoUrls()), [`${FIFE}keep`]);
});

test("photoUrls outside an album keeps every visible photo", () => {
  const { photos } = load({ path: "/search/praia", elements: [{ url: `${FIFE}a`, href: "./photo/x" }, { url: `${FIFE}icon`, width: 24 }] });

  assert.deepEqual(plain(photos.photoUrls()), [`${FIFE}a`]);
});

test("sendAll asks the full-size file with the session and posts it numbered", async () => {
  const { photos, calls } = load({
    fetchRoute: (url) =>
      url.startsWith("http://127.0.0.1")
        ? new Response("ok")
        : new Response(new Blob(["jpeg"], { type: "image/jpeg" })),
  });

  const sent = await photos.sendAll([FIFE], "http://127.0.0.1:8765", "short-cobra");

  assert.equal(calls[0].url, `${FIFE}=d`);
  assert.equal(calls[0].init?.credentials, "include");
  assert.equal(calls[1].url, "http://127.0.0.1:8765/short-cobra-01.jpg");
  assert.deepEqual(plain(sent), [{ index: 1, name: "short-cobra-01.jpg", status: 200, size: 4, ok: true }]);
});

test("sendAll names a PNG .png, never .jpg", async () => {
  const { photos } = load({
    fetchRoute: (url) =>
      url.startsWith("http://127.0.0.1") ? new Response("ok") : new Response(new Blob(["png"], { type: "image/png" })),
  });

  const [sent] = await photos.sendAll([FIFE], "http://127.0.0.1:8765", "look");

  assert.equal(sent.name, "look-01.png");
});

test("sendAll names a HEIC without type by its first bytes", async () => {
  const heic = new Uint8Array([0, 0, 0, 24, 102, 116, 121, 112, 104, 101, 105, 99]);
  const { photos } = load({
    fetchRoute: (url) => (url.startsWith("http://127.0.0.1") ? new Response("ok") : new Response(new Blob([heic]))),
  });

  const [sent] = await photos.sendAll([FIFE], "http://127.0.0.1:8765", "look");

  assert.equal(sent.name, "look-01.heic");
});

test("sendAll reports a refused photo and goes on", async () => {
  let reads = 0;
  const { photos } = load({
    fetchRoute: (url) => {
      if (url.startsWith("http://127.0.0.1")) return new Response("ok");
      reads += 1;
      return reads === 1 ? new Response("no", { status: 403 }) : new Response(new Blob(["j"], { type: "image/jpeg" }));
    },
  });

  const sent = await photos.sendAll([FIFE, `${FIFE}2`], "http://127.0.0.1:8765", "look");

  assert.deepEqual(plain(sent.map((/** @type {{ok: boolean, status: number}} */ s) => [s.ok, s.status])), [[false, 403], [true, 200]]);
});

const PANEL = (/** @type {string} */ name, /** @type {string} */ place) =>
  `Salvar\nInformações\nDetalhes\n24 de dez. de 2025\nqua., 23:42\nGMT-03:00\nApple iPhone 14\n${name}\n12,2 MP\n3024 × 4032\nCompartilhada por Ana Souza\n${place}\nDados cartográficos ©2027 Google\nTermos\nfavorite`;

/**
 * A fake photo page with the information panel open: the next and previous buttons move along the ids.
 * @param {{id: string, text: string}[]} items
 * @param {number} start
 */
function loadViewer(items, start = 0) {
  let position = start;
  /** @type {{url: string, body: string}[]} */
  const posted = [];
  const location = { get pathname() { return `/share/AF1QipAlbum/photo/${items[position].id}`; } };
  const button = (/** @type {string} */ label, /** @type {number} */ step) => ({
    getAttribute: () => label,
    checkVisibility: () => position + step >= 0 && position + step < items.length,
    click: () => { position += step; },
  });
  const buttons = [button("Ver foto anterior", -1), button("Ver próxima foto", 1)];
  const document = { querySelectorAll: () => buttons, body: { get innerText() { return items[position].text; } } };
  const window = {
    document,
    location,
    getComputedStyle: () => ({ backgroundImage: "none" }),
    fetch: async (/** @type {string} */ url, /** @type {RequestInit} */ init) => {
      posted.push({ url, body: await new Response(/** @type {any} */ (init.body)).text() });
      return new Response("ok");
    },
  };
  vm.runInNewContext(source, { window, document, Blob, Response, Set, Array, String, Uint8Array, Promise, setTimeout, JSON, Date });
  return { photos: /** @type {any} */ (window).gPhotos, posted };
}

test("parseDetails reads the original name and the size from the information panel", () => {
  const { photos } = loadViewer([{ id: "a", text: PANEL("IMG_4106.HEIC", "Ouro Preto - MG") }]);
  const details = plain(photos.parseDetails(PANEL("IMG_4106.HEIC", "Ouro Preto - MG")));
  assert.equal(details.name, "IMG_4106.HEIC");
  assert.equal(details.size, "3024 × 4032");
  assert.deepEqual(details.lines.slice(0, 2), ["24 de dez. de 2025", "qua., 23:42"]);
  assert.equal(details.lines.at(-1), "Ouro Preto - MG");
});

test("parseDetails returns no name while the panel has not loaded", () => {
  const { photos } = loadViewer([{ id: "a", text: "Salvar\nInformações" }]);
  assert.equal(photos.parseDetails("Salvar\nInformações").name, "");
});

test("readDetails goes back to the first item, reads each one once and posts the list", async () => {
  const items = ["a", "b", "c"].map((id) => ({ id, text: PANEL(`IMG_${id}.HEIC`, "Ouro Preto - MG") }));
  const { photos, posted } = loadViewer(items, 1);
  const details = plain(await photos.readDetails({ pause: 1, receiver: "http://127.0.0.1:8765" }));
  assert.deepEqual(details.map((/** @type {any} */ item) => [item.id, item.name]), [["a", "IMG_a.HEIC"], ["b", "IMG_b.HEIC"], ["c", "IMG_c.HEIC"]]);
  assert.equal(posted[0].url, "http://127.0.0.1:8765/album-details.json");
  assert.equal(JSON.parse(posted[0].body).length, 3);
});

test("readDetails marks the item whose panel never loads and goes on", async () => {
  const items = [{ id: "a", text: "Salvar" }, { id: "b", text: PANEL("IMG_b.HEIC", "") }];
  const { photos } = loadViewer(items);
  const details = plain(await photos.readDetails({ pause: 1, tries: 2 }));
  assert.deepEqual(details.map((/** @type {any} */ item) => [item.id, item.name, item.incomplete === true]), [["a", "", true], ["b", "IMG_b.HEIC", false]]);
});

test("sendAll names each file by its original name, with the extension of what arrived", async () => {
  const { photos, calls } = load({ fetchRoute: (url) => (url.includes("8765") ? new Response("ok") : new Response(new Blob(["x"], { type: "image/jpeg" }))) });
  const sent = plain(await photos.sendAll(["https://photos.fife.usercontent.google.com/pw/a", "https://photos.fife.usercontent.google.com/pw/b"], "http://127.0.0.1:8765", "album", ["IMG_4106.HEIC", ""]));
  assert.deepEqual(sent.map((/** @type {any} */ item) => item.name), ["IMG_4106.jpg", "album-02.jpg"]);
  assert.ok(calls.some((call) => call.url === "http://127.0.0.1:8765/IMG_4106.jpg"));
});
