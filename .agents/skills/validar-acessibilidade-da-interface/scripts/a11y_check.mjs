#!/usr/bin/env node
// Opens each page twice in Chromium, with and without forced colors (Windows high contrast),
// saves a screenshot of each, reads the computed colors of the given selectors, flags icons
// drawn as a mask that disappear against their background, and prints the accessibility tree.
// Usage: node a11y_check.mjs --url <url> [--url <url>] [--selector <css>] [--root <css>]
//        [--out <dir>] [--playwright <folder that resolves "playwright">] [--width <px>]
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

function parseArgs(argv) {
  const args = { url: [], selector: [], root: 'body', out: path.join(tmpdir(), 'a11y-check'), playwright: process.cwd(), width: 800 };
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i]?.replace(/^--/, '');
    const value = argv[i + 1];
    if (key === 'url' || key === 'selector') args[key].push(value);
    else if (key in args) args[key] = key === 'width' ? Number(value) : value;
    else throw new Error(`Unknown argument: ${argv[i]}`);
  }
  if (args.url.length === 0) throw new Error('Pass at least one --url');
  return args;
}

/** Runs in the page: reads the selectors and finds mask icons that vanish against the background. */
function readPage({ selectors }) {
  const canvasProbe = document.createElement('div');
  canvasProbe.style.backgroundColor = 'Canvas';
  document.body.appendChild(canvasProbe);
  const canvas = getComputedStyle(canvasProbe).backgroundColor;
  canvasProbe.remove();

  const isClear = (color) => color === 'rgba(0, 0, 0, 0)' || color === 'transparent';
  const behind = (element) => {
    for (let node = element.parentElement; node; node = node.parentElement) {
      const color = getComputedStyle(node).backgroundColor;
      if (!isClear(color)) return color;
    }
    return canvas;
  };
  const describe = (element) => {
    const style = getComputedStyle(element);
    const masked = (style.maskImage && style.maskImage !== 'none') || (style.webkitMaskImage && style.webkitMaskImage !== 'none');
    return {
      element: `${element.tagName.toLowerCase()}${element.id ? '#' + element.id : ''}`,
      text: (element.textContent || '').trim().slice(0, 40),
      color: style.color,
      backgroundColor: style.backgroundColor,
      forcedColorAdjust: style.forcedColorAdjust,
      maskedIcon: Boolean(masked),
      backdrop: behind(element),
    };
  };

  const selected = selectors.map((selector) => ({
    selector,
    matches: [...document.querySelectorAll(selector)].slice(0, 5).map(describe),
  }));
  const vanishing = [...document.querySelectorAll('*')]
    .map(describe)
    .filter((item) => item.maskedIcon && item.backgroundColor === item.backdrop)
    .slice(0, 20);
  const optOut = [...document.querySelectorAll('*')].filter((el) => getComputedStyle(el).forcedColorAdjust === 'none').length;

  return { forcedColors: matchMedia('(forced-colors: active)').matches, selected, maskedIconsVanishing: vanishing, elementsOptingOut: optOut };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const require = createRequire(path.join(path.resolve(args.playwright), 'noop.js'));
  const { chromium } = require('playwright');
  mkdirSync(args.out, { recursive: true });
  const browser = await chromium.launch();
  const result = { out: args.out, pages: [] };
  try {
    for (const [index, url] of args.url.entries()) {
      const entry = { url, modes: {}, accessibilityTree: '' };
      for (const mode of ['none', 'active']) {
        const context = await browser.newContext({ forcedColors: mode, viewport: { width: args.width, height: 600 } });
        const page = await context.newPage();
        await page.goto(url, { waitUntil: 'load' });
        await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => {});
        const screenshot = path.join(args.out, `${index}-${mode === 'active' ? 'forced-colors' : 'normal'}.png`);
        await page.screenshot({ path: screenshot, fullPage: true });
        entry.modes[mode === 'active' ? 'forcedColors' : 'normal'] = { screenshot, ...(await page.evaluate(readPage, { selectors: args.selector })) };
        if (mode === 'none') entry.accessibilityTree = await page.locator(args.root).first().ariaSnapshot();
        await context.close();
      }
      result.pages.push(entry);
    }
  } finally {
    await browser.close();
  }
  console.log(JSON.stringify(result, null, 2));
}

main().catch((error) => {
  console.error(`a11y_check failed: ${error.message}`);
  process.exit(1);
});
