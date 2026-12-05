// @ts-check
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./google_flow.js", import.meta.url), "utf8");
const plain = (/** @type {unknown} */ value) => JSON.parse(JSON.stringify(value));

/** @param {{images?: {src: string, naturalWidth: number, naturalHeight: number, complete?: boolean}[], fetchRoute?: (url: string) => Response}} page */
function load({ images = [], fetchRoute = () => new Response("ok") } = {}) {
  /** @type {{url: string, init?: RequestInit}[]} */
  const calls = [];
  const opened = [];
  class HTMLInputElement {
    constructor(type = "text") {
      this.type = type;
      this.isConnected = false;
      this.id = "";
      this.style = { display: "" };
    }
    click() {
      opened.push(this.type);
    }
  }
  const appended = [];
  const document = {
    images: images.map((image) => ({ complete: true, ...image })),
    body: { appendChild: (/** @type {any} */ node) => { node.isConnected = true; appended.push(node); } },
  };
  const window = {
    document,
    HTMLInputElement,
    fetch: async (/** @type {string} */ url, /** @type {RequestInit} */ init) => {
      calls.push({ url, init });
      return fetchRoute(url);
    },
  };
  vm.runInNewContext(source, { window, document, HTMLInputElement, Blob, Response, Array, Promise, setTimeout, Date });
  return { flow: /** @type {any} */ (window).gFlow, calls, opened, appended, HTMLInputElement, window };
}

test("prepareUpload keeps the file picker closed and exposes the input", () => {
  const { flow, opened, appended, HTMLInputElement, window } = load();

  flow.prepareUpload();
  const file = new HTMLInputElement("file");
  file.click();
  new HTMLInputElement("checkbox").click();

  assert.deepEqual(opened, ["checkbox"]);
  assert.equal(file.id, "claude-file-input");
  assert.equal(appended.length, 1);
  assert.equal(/** @type {any} */ (window).gFlow.uploadInput(), file);
});

test("prepareUpload twice still keeps the real click once", () => {
  const { flow, opened, HTMLInputElement } = load();

  flow.prepareUpload();
  flow.prepareUpload();
  new HTMLInputElement("text").click();

  assert.deepEqual(opened, ["text"]);
});

test("largestImage skips thumbnails and picks the widest image", () => {
  const { flow } = load({
    images: [
      { src: "thumb", naturalWidth: 120, naturalHeight: 160 },
      { src: "full", naturalWidth: 896, naturalHeight: 1200 },
      { src: "medium", naturalWidth: 600, naturalHeight: 800 },
    ],
  });

  assert.equal(flow.largestImage().src, "full");
});

test("download posts the full image and flags a name that does not match its type", async () => {
  const { flow, calls } = load({
    images: [{ src: "https://flow/img=s0", naturalWidth: 896, naturalHeight: 1200 }],
    fetchRoute: (url) =>
      url.startsWith("http://127.0.0.1") ? new Response("ok") : new Response(new Blob(["png"], { type: "image/png" })),
  });

  const result = await flow.download("short-flow-d.jpg", "http://127.0.0.1:8765");

  assert.equal(calls[0].init?.credentials, "include");
  assert.equal(calls[1].url, "http://127.0.0.1:8765/short-flow-d.jpg");
  assert.deepEqual(plain(result), {
    name: "short-flow-d.jpg", type: "image/png", size: 3, width: 896, height: 1200, status: 200, typeMatches: false,
  });
});

test("waitForNewImage resolves when a different full image appears", async () => {
  const { flow, window } = load({ images: [{ src: "old", naturalWidth: 896, naturalHeight: 1200 }] });
  setTimeout(() => {
    /** @type {any} */ (window).document.images = [{ src: "new", naturalWidth: 896, naturalHeight: 1200, complete: true }];
  }, 30);

  const image = await flow.waitForNewImage("old", { timeout: 1000, interval: 10 });

  assert.equal(image.src, "new");
});

test("waitForNewImage gives up after the timeout", async () => {
  const { flow } = load({ images: [{ src: "old", naturalWidth: 896, naturalHeight: 1200 }] });

  await assert.rejects(flow.waitForNewImage("old", { timeout: 50, interval: 10 }), /no new image/);
});
