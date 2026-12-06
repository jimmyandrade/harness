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
