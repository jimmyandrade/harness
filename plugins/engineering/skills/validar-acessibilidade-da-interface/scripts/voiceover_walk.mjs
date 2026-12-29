#!/usr/bin/env node
// Opens a page in a browser (Safari by default), turns VoiceOver on, runs a sequence of VoiceOver commands and prints what
// VoiceOver said after each one as JSON. VoiceOver speaks out loud and the keyboard is under the
// test while it runs, so only run it after the person agreed. It always turns VoiceOver off at the end.
// Usage: node voiceover_walk.mjs --url <url> --commands "next,act,next,previous,act" [--browser "Google Chrome"] [--guidepup <folder>]
// Commands: next, previous, act, nextHeading, nextLandmark, nextLink, interact, stopInteracting, press:<key>,
// tabuntil:<text> (presses Tab up to 20 times until what VoiceOver says or reads holds the text).
// Keys are only sent while the browser is the frontmost app; otherwise the run stops with an error.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';
import path from 'node:path';

function parseArgs(argv) {
  const args = { url: '', commands: '', browser: 'Safari', guidepup: process.cwd() };
  for (let i = 0; i < argv.length; i += 2) {
    const key = argv[i]?.replace(/^--/, '');
    if (!(key in args)) throw new Error(`Unknown argument: ${argv[i]}`);
    args[key] = argv[i + 1];
  }
  if (!args.url || !args.commands) throw new Error('Pass --url and --commands');
  return args;
}

const args = parseArgs(process.argv.slice(2));
const require = createRequire(path.join(path.resolve(args.guidepup), 'noop.js'));
const { voiceOver, macOSActivate } = require('@guidepup/guidepup');
const result = { url: args.url, steps: [] };

function frontmostApp() {
  return execFileSync('osascript', ['-e', 'tell application "System Events" to get name of first process whose frontmost is true'], { encoding: 'utf8' }).trim();
}

async function sendKey(key) {
  await macOSActivate(args.browser);
  await sleep(300);
  const front = frontmostApp();
  if (!front.toLowerCase().includes(args.browser.toLowerCase().replace('google ', ''))) throw new Error(`Refusing to send ${key}: the frontmost app is ${front}, not ${args.browser}`);
  await voiceOver.press(key);
}

async function run(command) {
  if (command.startsWith('tabuntil:')) {
    const target = command.slice(9).toLowerCase();
    for (let i = 0; i < 20; i++) {
      await sendKey('Tab');
      await sleep(700);
      const heard = `${await voiceOver.lastSpokenPhrase()} ${await voiceOver.itemText()}`.toLowerCase();
      if (heard.includes(target)) return;
    }
    throw new Error(`tabuntil: did not reach "${target}" in 20 Tab presses`);
  }
  if (command.startsWith('press:')) return sendKey(command.slice(6));
  if (typeof voiceOver[command] !== 'function') throw new Error(`Unknown command: ${command}`);
  return voiceOver[command]();
}

try {
  execFileSync('open', ['-a', args.browser, args.url]);
  await sleep(5000);
  await macOSActivate(args.browser);
  await sleep(1000);
  await voiceOver.start({ timeout: 120000 });
  await sleep(2000);
  for (const command of args.commands.split(',').map((item) => item.trim()).filter(Boolean)) {
    await run(command);
    await sleep(1200);
    result.steps.push({ command, spoken: await voiceOver.lastSpokenPhrase(), item: await voiceOver.itemText() });
  }
} catch (error) {
  result.error = String(error).slice(0, 500);
} finally {
  try { await voiceOver.stop(); } catch (error) { result.stopError = String(error).slice(0, 200); }
}
console.log(JSON.stringify(result, null, 2));
process.exit(result.error ? 1 : 0);
