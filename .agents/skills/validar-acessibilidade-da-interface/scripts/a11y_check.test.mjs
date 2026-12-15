import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const playwrightFolder = process.env.A11Y_CHECK_PLAYWRIGHT || process.cwd();
let hasPlaywright = true;
try {
  createRequire(path.join(path.resolve(playwrightFolder), 'noop.js'))('playwright');
} catch {
  hasPlaywright = false;
}

const MASK = "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3e%3cpath d='M0 0h8v8H0z'/%3e%3c/svg%3e\")";
const page = `<!doctype html><html lang="en"><body style="background:#fff;color:#111">
<style>
.icon{display:inline-block;width:16px;height:16px;mask-image:${MASK};background-color:currentColor}
.fixed{forced-color-adjust:none}
@media (forced-colors:active){.fixed{background-color:ButtonText}}
</style>
<h3>Title</h3><button aria-expanded="false"><span id="lost" class="icon"></span>Open</button>
<button><span id="kept" class="icon fixed"></span>Kept</button></body></html>`;

test('flags a mask icon that vanishes in forced colors and keeps the one that opts out', { skip: !hasPlaywright && 'playwright not found' }, () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'a11y-test-'));
  const file = path.join(dir, 'page.html');
  writeFileSync(file, page);
  const stdout = execFileSync('node', [path.join(here, 'a11y_check.mjs'), '--url', pathToFileURL(file).href, '--selector', '.icon', '--out', dir, '--playwright', playwrightFolder], { encoding: 'utf8' });
  const { pages } = JSON.parse(stdout);
  const { normal, forcedColors } = pages[0].modes;
  assert.equal(normal.maskedIconsVanishing.length, 0);
  assert.equal(forcedColors.forcedColors, true);
  assert.deepEqual(forcedColors.maskedIconsVanishing.map((item) => item.element), ['span#lost']);
  assert.match(pages[0].accessibilityTree, /button "Open"/);
});
