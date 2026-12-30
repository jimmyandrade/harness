// @ts-check
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("./instagram_post.js", import.meta.url), "utf8");
const CAPTION = "A feira é neste sábado. 🎪\n\nSalve para lembrar.\n\n#Exemplo #ModaAutoral";

/**
 * Loads the script in a fake last step of the post, with `slides` fields of alternative text.
 * @param {{slides?: number, open?: boolean, onPaste?: (text: string) => string, onInput?: (value: string, slide: number) => string}} [options]
 */
function load({ slides = 3, open = true, onPaste = (text) => `${text}\n`, onInput = (value) => value } = {}) {
  class HTMLInputElement {
    constructor(/** @type {string} */ placeholder, /** @type {number} */ slide = 0) {
      this.placeholder = placeholder;
      this.slide = slide;
      this.stored = "";
    }
    get value() { return this.stored; }
    set value(text) { this.stored = text; }
    focus() {}
    dispatchEvent() {
      this.stored = onInput(this.stored, this.slide);
      // As the site does: the placeholder goes away once the field has text.
      if (this.slide) this.placeholder = "";
    }
  }
  const editor = {
    innerText: "",
    dispatchEvent(/** @type {any} */ event) { this.innerText = onPaste(event.clipboardData.text); },
  };
  const location = new HTMLInputElement("Adicionar localização");
  const collaborators = new HTMLInputElement("Adicionar colaboradores");
  const alt = Array.from({ length: slides }, (_, index) => new HTMLInputElement("Texto alternativo", index + 1));
  const state = { open };
  /** @type {any} */
  const context = {
    Promise, Object,
    HTMLInputElement,
    setTimeout: (/** @type {() => void} */ run) => run(),
    DataTransfer: class { text = ""; setData(/** @type {string} */ _type, /** @type {string} */ text) { this.text = text; } },
    ClipboardEvent: class { constructor(/** @type {string} */ _type, /** @type {any} */ options) { Object.assign(this, options); } },
    Event: class {},
    document: {
      querySelector: () => editor,
      querySelectorAll: () => [location, collaborators, ...(state.open ? alt : [])],
    },
  };
  context.globalThis = context;
  vm.createContext(context);
  vm.runInContext(source, context);
  return { post: context.instagramPost, editor, collaborators, alt, state };
}

/** @param {any} value */
const plain = (value) => JSON.parse(JSON.stringify(value));

describe("instagramPost", () => {
  it("still finds the field of each slide after the first texts are in", async () => {
    const { post, alt } = load();
    assert.deepEqual(plain(await post.fillAltTexts(["um", "dois", "três"])), { ok: true, slides: 3 });
    assert.deepEqual(plain(await post.fillAltTexts(["quatro", "cinco", "seis"])), { ok: true, slides: 3 });
    assert.deepEqual(alt.map((input) => input.value), ["quatro", "cinco", "seis"]);
  });

  it("writes nothing when the accessibility section is closed or the count differs", async () => {
    const { post, alt, state } = load({ open: false });
    assert.deepEqual(plain(await post.fillAltTexts(["um", "dois", "três"])), { ok: false, reason: "count-differs", fields: 0, texts: 3 });
    state.open = true;
    assert.equal((await post.fillAltTexts(["um", "dois"])).reason, "count-differs");
    assert.deepEqual(alt.map((input) => input.value), ["", "", ""]);
  });

  it("refuses an empty text and says which slide", async () => {
    const { post, alt } = load();
    assert.deepEqual(plain(await post.fillAltTexts(["um", " ", "três"])), { ok: false, reason: "empty-text", slides: [2] });
    assert.equal(alt[0].value, "");
  });

  it("says which slide the page changed", async () => {
    const { post } = load({ onInput: (value, slide) => (slide === 2 ? value.slice(0, 2) : value) });
    assert.deepEqual(plain(await post.fillAltTexts(["um", "dois", "três"])), { ok: false, reason: "text-differs", slides: [2] });
  });

  it("pastes the caption with its line breaks and reads it back", async () => {
    const { post, collaborators } = load();
    collaborators.value = "pessoa.exemplo";
    assert.deepEqual(plain(await post.pasteCaption(CAPTION)), { ok: true, length: CAPTION.length });
    assert.deepEqual(plain(post.read()), {
      ok: true, caption: CAPTION, length: CAPTION.length, collaborators: "pessoa.exemplo", altTexts: ["", "", ""],
    });
  });

  it("says when the hashtag suggestion changed the caption", async () => {
    const { post } = load({ onPaste: (text) => text.replace("#ModaAutoral", "#ModaAutoralBrasil") });
    const result = await post.pasteCaption(CAPTION);
    assert.equal(result.reason, "caption-differs");
    assert.match(result.caption, /#ModaAutoralBrasil$/);
  });
});
