// @ts-check
// whatsapp_web.js and whatsapp_backup.js reach the page as one pasted text each, so they cannot import a shared
// module and each keeps its own copy of the code below. This test fails when the copies differ.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

/** @param {string} file */
const read = (file) => readFileSync(new URL(`./${file}`, import.meta.url), "utf8");

const web = read("whatsapp_web.js");
const backup = read("whatsapp_backup.js");

/**
 * The only piece of the source that matches the pattern.
 * @param {string} source @param {RegExp} pattern
 */
function piece(source, pattern) {
  const found = [...source.matchAll(pattern)].map((m) => m[0]);
  assert.equal(found.length, 1, `expected one match of ${pattern}, found ${found.length}`);
  return found[0];
}

/** Declarations at the first level of the script: up to the line that closes them with the same indentation. */
const SHARED = {
  KNOWN: /^ {2}const KNOWN = .*$/gm,
  stamp: /^ {2}function stamp\([\s\S]*?^ {2}\}$/gm,
  media: /^ {2}function media\([\s\S]*?^ {2}\}$/gm,
  textOf: /^ {2}function textOf\([\s\S]*?^ {2}\}$/gm,
};

describe("code repeated in whatsapp_web.js and whatsapp_backup.js", () => {
  for (const [name, pattern] of Object.entries(SHARED)) {
    it(`${name} is the same in both files`, () => {
      assert.equal(piece(backup, pattern), piece(web, pattern));
    });
  }
});
