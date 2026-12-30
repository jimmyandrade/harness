#!/usr/bin/env node
// @ts-check
// Registers in a Notion list one row per interaction with a story, from the file that instagram_interactions.js saved.
// A vote read on the phone enters the same file, as { "type": "vote", "author", "text": "<option>" }. It runs on the
// computer through the Notion CLI (`ntn api`, already signed in), so no list of people passes through the model.
//
//   node interactions_to_notion.js --data <file.json> --map <map.json> [--day 2026-12-29] [--tolerance 15] [--write]
//
// Without --write it only reads Notion and prints the counts of the plan. Running it again creates nothing twice. The
// map has the ids and the property names of the project; `--help` prints its shape.
// With the list of poll options in the map, a vote points to its option and gets the next position in it. A vote whose
// option is not registered goes to review, and a vote registered before the option existed is linked.
// The list of the network has no time for a view or a like. The row gets the day only when the publication, or the last
// reading, and this reading fall on the same day. Otherwise the date stays empty, unless the person decides it in --day.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const MAP_SHAPE = {
  dataSources: { interactions: "<data source id>", profiles: "<data source id>", options: "<data source id of the poll options, or empty>" },
  properties: { title: "", author: "", target: "", content: "", type: "", format: "", date: "", collected: "", text: "", option: "", position: "" },
  profile: { title: "", channel: "", name: "" },
  option: { title: "", content: "" },
  pages: { target: "<profile of the brand>", format: "<content format>", channel: "<channel>" },
  types: { view: { page: "", label: "" }, like: { page: "", label: "" }, answer: { page: "", label: "" }, vote: { page: "", label: "" } },
  contents: { "<story id>": { page: "", label: "" } },
};
const MINUTE_MS = 60_000;
const DEFAULT_TOLERANCE = 15;
const RETRIES = 3;
const TEXT_LIMIT = 2000;
const HANDLES_PER_FILTER = 50;

/** @typedef {typeof MAP_SHAPE & {types: Record<string, {page: string, label: string}>, contents: Record<string, {page: string, label: string}>}} NotionMap */
/** @typedef {{action: string, story: string, type: string, handle: string, name?: string, author?: string, newProfile?: string, date?: string | null, from?: string, collected?: string, text?: string, page?: string, option?: string, position?: number, content?: {page: string, label: string}}} Step */

/** The day of an instant in a time zone, as YYYY-MM-DD. @param {number} time @param {string} timezone */
const localDay = (time, timezone) => new Intl.DateTimeFormat("en-CA", { timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit" }).format(time);

/**
 * The date of an interaction: the time of the source, the day that the interval allows, or null.
 * @param {{at?: string | null, from: string, to: string, day?: string, timezone: string, tolerance: number}} input
 */
export function interactionDate({ at, from, to, day, timezone, tolerance }) {
  if (at) return at;
  if (day) return day;
  // A reading at 23h50 leaves only minutes of that day out, so what comes after it counts as the next day.
  const start = localDay(Date.parse(from) + tolerance * MINUTE_MS, timezone);
  const end = localDay(Date.parse(to), timezone);
  return start === end ? end : null;
}

/** @param {string} handle */
const normalize = (handle) => handle.trim().replace(/^@/, "").toLowerCase();

/** @param {any} page @param {string} name @returns {string} */
const textOf = (page, name) => {
  const property = page.properties[name];
  return (property?.[property.type] || []).map((/** @type {any} */ part) => part.plain_text).join("");
};

/** @param {any} page @param {string} name @returns {string[]} */
const relationOf = (page, name) => (page.properties[name]?.relation || []).map((/** @type {any} */ item) => item.id);

/**
 * What to do with each interaction. Pure: it reads nothing and writes nothing. With a list of poll options, `rows` also
 * has the votes that these options got in other contents, because the position of a vote is unique in the whole option.
 * @param {any} data @param {any} map @param {any[]} profiles @param {any[]} rows
 * @param {{timezone: string, tolerance: number, day?: string, choices?: any[]}} options @returns {Step[]}
 */
export function plan(data, map, profiles, rows, options) {
  /** @type {Map<string, string[]>} */
  const byHandle = new Map();
  for (const page of profiles) {
    const channels = relationOf(page, map.profile.channel);
    if (channels.length && !channels.includes(map.pages.channel)) continue;
    const handle = normalize(textOf(page, map.profile.title));
    byHandle.set(handle, [...(byHandle.get(handle) || []), page.id]);
  }
  /** @param {string} content @param {string} type */
  const registered = (content, type) => rows.filter((row) =>
    relationOf(row, map.properties.content).includes(content) && relationOf(row, map.properties.type).includes(map.types[type].page));

  /** @type {Map<string, number>} */
  const lastPosition = new Map();
  for (const row of map.dataSources.options ? rows : []) {
    for (const id of relationOf(row, map.properties.option)) {
      lastPosition.set(id, Math.max(lastPosition.get(id) || 0, row.properties[map.properties.position]?.number || 0));
    }
  }
  /** @param {string} content @param {string} text */
  const optionOf = (content, text) => (options.choices || []).find((page) =>
    textOf(page, map.option.title) === text && relationOf(page, map.option.content).includes(content))?.id;
  /** The option of a vote and its next position in it. @param {string} option */
  const place = (option) => {
    lastPosition.set(option, (lastPosition.get(option) || 0) + 1);
    return { option, position: lastPosition.get(option) };
  };

  return data.stories.flatMap((/** @type {any} */ story) => story.interactions.map((/** @type {any} */ item) => {
    const base = { story: story.id, type: item.type, handle: item.author, name: item.name };
    const content = map.contents[story.id];
    if (!content) return { ...base, action: "no-content" };
    const owners = byHandle.get(normalize(item.author)) || [];
    if (owners.length > 1) return { ...base, action: "duplicate-profile" };
    const same = registered(content.page, item.type);
    const own = same.filter((row) => relationOf(row, map.properties.author).includes(owners[0] || ""));
    if (item.type === "vote" && own.some((row) => textOf(row, map.properties.text) !== item.text)) return { ...base, action: "conflict" };
    const option = item.type === "vote" && map.dataSources.options ? optionOf(content.page, item.text) : undefined;
    if (item.type === "vote" && map.dataSources.options) {
      if (!option) return { ...base, action: "no-option" };
      const loose = own.find((row) => !relationOf(row, map.properties.option).length);
      if (loose) return { ...base, action: "link", page: loose.id, ...place(option) };
    }
    if (own.some((row) => item.type !== "answer" || textOf(row, map.properties.text) === item.text)) return { ...base, action: "keep" };
    const last = same.map((row) => row.properties[map.properties.collected]?.date?.start).filter(Boolean)
      .sort((/** @type {string} */ a, /** @type {string} */ b) => Date.parse(a) - Date.parse(b)).at(-1);
    const from = last || story.publishedAt;
    return {
      ...base, action: "create", content, text: item.text, from, collected: story.collectedAt,
      ...(owners.length ? { author: owners[0] } : { newProfile: item.author }),
      ...(option ? place(option) : {}),
      date: interactionDate({ at: item.at, from, to: story.collectedAt, ...options }),
    };
  }));
}

/** Filters that bring only the profiles of the people read, in groups. @param {any} data @param {any} map */
export function profileFilters(data, map) {
  const handles = [...new Set(data.stories.flatMap((/** @type {any} */ story) => story.interactions.map((/** @type {any} */ item) => normalize(item.author))))];
  const groups = [];
  for (let start = 0; start < handles.length; start += HANDLES_PER_FILTER) {
    groups.push({ or: handles.slice(start, start + HANDLES_PER_FILTER).map((handle) => ({ property: map.profile.title, title: { contains: handle } })) });
  }
  return groups;
}

/** The Notion properties of a row to create, or only the option and the position of a vote to link. @param {Step} step @param {any} map @returns {Record<string, any>} */
export function properties(step, map) {
  const names = map.properties;
  const choice = step.option ? { [names.option]: { relation: [{ id: step.option }] }, [names.position]: { number: step.position } } : {};
  if (step.action === "link") return choice;
  const type = map.types[step.type];
  const text = (/** @type {string} */ content) => [{ text: { content: content.slice(0, TEXT_LIMIT) } }];
  const relation = (/** @type {string | undefined} */ id) => ({ relation: id ? [{ id }] : [] });
  return {
    [names.title]: { title: text(`${type.label} de ${step.handle} em ${step.content?.label}`) },
    [names.author]: relation(step.author),
    [names.target]: relation(map.pages.target),
    [names.content]: relation(step.content?.page),
    [names.type]: relation(type.page),
    [names.format]: relation(map.pages.format),
    [names.collected]: { date: { start: step.collected } },
    ...choice,
    ...(step.date ? { [names.date]: { date: { start: step.date } } } : {}),
    ...(step.text ? { [names.text]: { rich_text: text(step.text) } } : {}),
  };
}

/** Calls the public Notion API through its CLI. @param {string} path @param {unknown} body @param {{retries?: number, method?: string}} [options] */
function api(path, body, { retries = 0, method = "POST" } = {}) {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return JSON.parse(execFileSync("ntn", ["api", path, "-X", method, "-d", JSON.stringify(body)], { encoding: "utf8", maxBuffer: 1e9, stdio: ["ignore", "pipe", "pipe"] }));
    } catch (error) {
      if (attempt >= retries) throw error;
      execFileSync("sleep", [String(2 ** (attempt + 1))]);
    }
  }
}

/** Every page of a data source. @param {string} id @param {any} [filter] */
function query(id, filter) {
  /** @type {any[]} */
  const pages = [];
  let cursor;
  do {
    const result = api(`v1/data_sources/${id}/query`, { page_size: 100, ...(filter ? { filter } : {}), ...(cursor ? { start_cursor: cursor } : {}) }, { retries: RETRIES });
    pages.push(...result.results);
    cursor = result.has_more ? result.next_cursor : undefined;
  } while (cursor);
  return pages;
}

/** @param {string} handle @param {string | undefined} name @param {any} map @returns {string} */
function createProfile(handle, name, map) {
  const fields = {
    [map.profile.title]: { title: [{ text: { content: handle } }] },
    [map.profile.channel]: { relation: [{ id: map.pages.channel }] },
    ...(name && map.profile.name ? { [map.profile.name]: { rich_text: [{ text: { content: name } }] } } : {}),
  };
  return api("v1/pages", { parent: { data_source_id: map.dataSources.profiles }, properties: fields }).id;
}

/** @param {string[]} argv */
function parse(argv) {
  /** @type {Record<string, string>} */
  const out = {};
  for (let index = 0; index < argv.length; index += 1) {
    const name = argv[index].replace(/^--/, "");
    if (name === "write" || name === "help") out[name] = "yes";
    else out[name] = argv[index += 1];
  }
  return out;
}

function main() {
  const args = parse(process.argv.slice(2));
  if (args.help || !args.data || !args.map) {
    console.log(JSON.stringify(MAP_SHAPE, null, 1));
    process.exit(args.help ? 0 : 2);
  }
  const data = JSON.parse(readFileSync(args.data, "utf8"));
  /** @type {any} */
  const map = JSON.parse(readFileSync(args.map, "utf8"));
  const contents = data.stories.map((/** @type {any} */ story) => map.contents[story.id]?.page).filter(Boolean);
  const choices = map.dataSources.options
    ? contents.flatMap((/** @type {string} */ page) => query(map.dataSources.options, { property: map.option.content, relation: { contains: page } })) : [];
  const found = contents.flatMap((/** @type {string} */ page) => query(map.dataSources.interactions, { property: map.properties.content, relation: { contains: page } }));
  for (const id of new Set(choices.map((/** @type {any} */ page) => page.id))) found.push(...query(map.dataSources.interactions, { property: map.properties.option, relation: { contains: id } }));
  const rows = [...new Map(found.map((/** @type {any} */ page) => [page.id, page])).values()];
  const options = {
    choices,
    timezone: args.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone, tolerance: Number(args.tolerance ?? DEFAULT_TOLERANCE), day: args.day,
  };
  // `contains` ignores the case and the @, and a page may match two groups, so each page counts once.
  const profiles = new Map(profileFilters(data, map).flatMap((filter) => query(map.dataSources.profiles, filter)).map((page) => [page.id, page]));
  const steps = plan(data, map, [...profiles.values()], rows, options);
  const creating = steps.filter((step) => step.action === "create");
  const linking = steps.filter((step) => step.action === "link");
  /** @type {Record<string, number>} */
  const actions = {};
  for (const step of steps) actions[`${step.action} ${step.type}`] = (actions[`${step.action} ${step.type}`] || 0) + 1;
  console.log(JSON.stringify({
    actions,
    newProfiles: new Set(creating.map((step) => step.newProfile).filter(Boolean)).size,
    withoutDate: creating.filter((step) => !step.date).length,
    incompleteStories: data.stories.filter((/** @type {any} */ story) => !story.complete).map((/** @type {any} */ story) => story.id),
    review: steps.filter((step) => !["create", "keep", "link"].includes(step.action)).map(({ action, type, handle, story }) => ({ action, type, handle, story })),
    write: Boolean(args.write),
  }, null, 1));
  if (!args.write) return;

  /** @type {Map<string, string>} */
  const created = new Map();
  let done = 0;
  // A write is never tried again by itself: an answer lost on the way may have created the row. Running the script
  // again reads Notion and creates only what is missing.
  for (const step of creating) {
    if (step.newProfile) {
      const key = normalize(step.newProfile);
      step.author = created.get(key) || createProfile(step.newProfile, step.name, map);
      created.set(key, step.author);
    }
    api("v1/pages", { parent: { data_source_id: map.dataSources.interactions }, properties: properties(step, map) });
    done += 1;
    if (done % 25 === 0) console.log(`${done}/${creating.length}`);
  }
  console.log(`${done}/${creating.length}`);
  for (const step of linking) api(`v1/pages/${step.page}`, { properties: properties(step, map) }, { method: "PATCH" });
  if (linking.length) console.log(`${linking.length} linked`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
