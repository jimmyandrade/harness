// @ts-check
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./google_flow.js", import.meta.url), "utf8");
const plain = (/** @type {unknown} */ value) => JSON.parse(JSON.stringify(value));

/** @param {{images?: {src: string, naturalWidth: number, naturalHeight: number, complete?: boolean}[], fetchRoute?: (url: string) => Response, buttons?: any[], pixels?: Uint8ClampedArray | null}} page */
function load({ images = [], fetchRoute = () => new Response("ok"), buttons = [], pixels = null } = {}) {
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
    querySelectorAll: (/** @type {string} */ selector) => buttons.filter((b) => !selector.includes('haspopup') || b.menu),
    body: { appendChild: (/** @type {any} */ node) => { node.isConnected = true; appended.push(node); } },
  };
  const window = {
    document,
    HTMLInputElement,
    createImageBitmap: async () => ({ width: 1, height: 1 }),
    OffscreenCanvas: class {
      getContext() {
        return { drawImage() {}, getImageData: () => ({ data: pixels ?? new Uint8ClampedArray([0, 0, 0, 255]) }) };
      }
    },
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
    name: "short-flow-d.jpg", type: "image/png", size: 3, width: 896, height: 1200, status: 200, typeMatches: false, meetsMinSide: true,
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

/** @param {string} text @param {string[]} log */
const button = (text, log, menu = false) => ({ textContent: ` ${text} `, hidden: false, menu, getAttribute: () => null, click: () => log.push(text) });

test("checkReferences accepts 14 files and rejects 15", () => {
  const { flow } = load();

  assert.equal(flow.MAX_REFERENCES, 14);
  assert.equal(flow.checkReferences(new Array(14)), 14);
  assert.throws(() => flow.checkReferences(new Array(15)), /up to 14/);
});

test("clickByText clicks the visible element with that text, ignoring case and spacing", async () => {
  const log = /** @type {string[]} */ ([]);
  const { flow } = load({ buttons: [button("Download", log), button("Extract", log)] });

  await flow.clickByText("extract");

  assert.deepEqual(log, ["Extract"]);
});

test("clickByText gives up when nothing matches", async () => {
  const { flow } = load({ buttons: [] });

  await assert.rejects(flow.clickByText("Missing", { timeout: 30, interval: 10 }), /no clickable element/);
});

test("labels ignore the emoji and the icon names around them", async () => {
  const log = /** @type {string[]} */ ([]);
  const { flow } = load({ buttons: [button("🍌 Nano Banana 3", log)] });

  await flow.clickByText("nano banana 3");

  assert.deepEqual(log, ["🍌 Nano Banana 3"]);
});

test("selectModel opens the model menu and clicks the target", async () => {
  const log = /** @type {string[]} */ ([]);
  const { flow } = load({
    buttons: [button("Model A", log, true), button("Model B", log)],
  });

  await flow.selectModel("Model B", ["Model A"]);

  assert.deepEqual(log, ["Model A", "Model B"]);
});

test("selectModel opens the settings chip first when the menu button is not on the screen", async () => {
  const log = /** @type {string[]} */ ([]);
  const buttons = /** @type {any[]} */ ([button("Model A x1", log)]);
  buttons[0].click = () => { log.push("chip"); buttons.push(button("Model A", log, true), button("Model B", log)); };
  const { flow } = load({ buttons });

  await flow.selectModel("Model B", ["Model A"]);

  assert.deepEqual(log, ["chip", "Model A", "Model B"]);
});

test("selectModel does nothing when the menu button already shows the target", async () => {
  const log = /** @type {string[]} */ ([]);
  const { flow } = load({ buttons: [button("🍌 Model B", log, true)] });

  assert.equal(await flow.selectModel("Model B", ["Model A", "Model B"]), "already selected");
  assert.deepEqual(log, []);
});

test("selectModel fails when no known model button is on the screen", async () => {
  const { flow } = load({ buttons: [] });

  await assert.rejects(flow.selectModel("Model B", ["Model A"]), /model button not found/);
});

test("applyEdits clicks Apply 1 change and Apply 3 changes, not other buttons", async () => {
  for (const label of ["Apply 1 change", "Apply 3 changes"]) {
    const log = /** @type {string[]} */ ([]);
    const { flow } = load({ buttons: [button("Apply filter", log), button(label, log)] });

    await flow.applyEdits();

    assert.deepEqual(log, [label]);
  }
});

test("findByText skips a disabled item", () => {
  const log = /** @type {string[]} */ ([]);
  const { flow } = load({ buttons: [{ ...button("4K Aprimorada", log), disabled: true }] });

  assert.equal(flow.findByText(/^4K\b/), null);
});

test("chooseDownloadSize clicks the menu item that starts with the size", async () => {
  const log = /** @type {string[]} */ ([]);
  const items = ["1K Tamanho original (1K)", "2K Aprimorada", "4K Aprimorada"].map((t) => ({ ...button(t, log), getAttribute: () => null }));
  const { flow } = load({ buttons: [button("Baixar", log), ...items] });

  await flow.chooseDownloadSize("2K");

  assert.deepEqual(log, ["2K Aprimorada"]);
});

test("download reports minimum side and real transparency", async () => {
  const route = (/** @type {string} */ url) =>
    url.startsWith("http://127.0.0.1") ? new Response("ok") : new Response(new Blob(["png"], { type: "image/png" }));
  const images = [{ src: "https://flow/img", naturalWidth: 2048, naturalHeight: 2048 }];

  const clear = await load({ images, fetchRoute: route, pixels: new Uint8ClampedArray([0, 0, 0, 0]) }).flow.download(
    "peca-flow.png", "http://127.0.0.1:8765", { minSide: 2000, checkAlpha: true });
  const opaque = await load({ images, fetchRoute: route }).flow.download(
    "peca-flow.png", "http://127.0.0.1:8765", { minSide: 4000, checkAlpha: true });

  assert.deepEqual([clear.meetsMinSide, clear.transparent, clear.typeMatches], [true, true, true]);
  assert.deepEqual([opaque.meetsMinSide, opaque.transparent], [false, false]);
});

/** @param {string | null} style @param {{conic?: boolean}} [options] */
function styled(style, { conic = false } = {}) {
  /** @type {Record<string, string>} */
  let rules = {};
  /** @type {string | null} */
  let attribute = style;
  return {
    conic,
    rules: () => rules,
    style: {
      get width() { return rules.width ?? ""; },
      get height() { return rules.height ?? ""; },
      setProperty(/** @type {string} */ name, /** @type {string} */ value) { rules[name] = value; attribute = "changed"; },
    },
    getAttribute: () => attribute,
    setAttribute: (/** @type {string} */ _, /** @type {string} */ value) => { attribute = value; rules = {}; },
    removeAttribute: () => { attribute = null; rules = {}; },
  };
}

/** An editor whose checkerboard starts 84 px from the left and 63 px from the top of the stage. */
function editorPage({ checkerboard = true } = {}) {
  const { flow, window } = load();
  const page = /** @type {any} */ (window);
  const body = styled(null);
  const plainDiv = styled(null);
  const board = { ...styled("border-radius: 8px", { conic: true }), getBoundingClientRect: () => {
    const { left, top } = editor.rules();
    const x = Number.parseInt(left) + 84.2;
    const y = Number.parseInt(top) + 63.3;
    return { left: x, top: y, right: x + 1669, bottom: y + 2225 };
  } };
  const editor = { ...styled("flex: 1"), querySelectorAll: () => (checkerboard ? [plainDiv, board] : [plainDiv]) };
  page.document.body = body;
  page.document.querySelector = () => editor;
  page.getComputedStyle = (/** @type {any} */ element) => ({ backgroundImage: element.conic ? "conic-gradient(red)" : "none" });
  page.innerWidth = 1837;
  page.innerHeight = 900;
  return { flow, body, editor, board };
}

test("stage shows only the image over a flat colour and says where the capture goes", async () => {
  const { flow, body, editor, board } = editorPage();

  const first = await flow.stage({ width: 1837, height: 2418, background: "#fff", wait: 0 });
  const second = await flow.stage({ width: 1837, height: 2418, left: -900, top: -540, background: "#000", wait: 0 });

  assert.deepEqual(plain(first), { tile: "0,0", crop: "84,63,1753,2288", window: "1837x900" });
  assert.deepEqual(plain(second), { tile: "900,540", crop: "84,63,1753,2288", window: "1837x900" });
  assert.equal(body.rules().visibility, "hidden");
  assert.equal(editor.rules().visibility, "visible");
  assert.deepEqual(board.rules(), { background: "#000", "border-radius": "0" });
});

test("stage waits for the redraw only when the size changes", async () => {
  const { flow } = editorPage();

  await flow.stage({ width: 100, height: 200, wait: 0 });
  const start = Date.now();
  await flow.stage({ width: 100, height: 200, top: -50, wait: 2000 });

  assert.ok(Date.now() - start < 1000);
});

test("restoreStage puts back the styles the page had", async () => {
  const { flow, body, editor, board } = editorPage();

  await flow.stage({ width: 100, height: 200, wait: 0 });

  assert.equal(flow.restoreStage(), "restored");
  assert.deepEqual([body.getAttribute(), editor.getAttribute(), board.getAttribute()], [null, "flex: 1", "border-radius: 8px"]);
  assert.equal(flow.restoreStage(), "nothing to restore");
});

test("stage refuses a page without the checkerboard and a move to the right or down", async () => {
  const { flow, body } = editorPage({ checkerboard: false });

  await assert.rejects(flow.stage({ width: 100, height: 200 }), /checkerboard not found/);
  await assert.rejects(flow.stage({ width: 100, height: 200, top: 10 }), /0 or less/);
  assert.equal(body.getAttribute(), null);
});
