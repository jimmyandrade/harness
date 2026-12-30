/** Skill pages and the project instructions page of the skills database. */

import { spawnSync } from "node:child_process"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { frontmatterField, frontmatterFields, frontmatterParts, parametersYaml, splitFrontmatter, stringList } from "./frontmatter.ts"
import {
  findByTitle,
  notionApi,
  replaceArgs,
  richText,
  statusOptions,
  versionStatus,
  type CreateArgs,
  type NotionApi,
  type PageIcon,
  type PageProperties,
  type StatusOptions,
} from "./notion.ts"
import { blankBase, coreRoot, gitNames, INSTRUCTIONS_FILE } from "./project.ts"

export type SkillPage = {
  name: string
  description: string
  version: string
  body: string
  aliases?: string[]
  tags?: string[]
}

export type SkillMapping = {
  data_source_id: string
  properties: {
    name: string
    description: string
    version: string
    aliases: string
    tags: string
    status: string
  }
  status_options?: Partial<StatusOptions>
}

export const PARAMETERS_HEADING = "## Parâmetros das habilidades"

export type PageWriter = {
  findPage: (mapping: SkillMapping, name: string) => Promise<string | null>
  createPage: (page: SkillPage, mapping: SkillMapping) => Promise<{ id: string; url?: string }>
  updatePage: (pageId: string, page: SkillPage, mapping: SkillMapping) => Promise<{ id: string }>
}

export function parseSkill(text: string): SkillPage {
  const [front, body] = splitFrontmatter(text)
  const fields = frontmatterFields(front)
  const page: SkillPage = {
    name: typeof fields.name === "string" ? fields.name : "",
    description: typeof fields.description === "string" ? fields.description : "",
    version: typeof fields["metadata.version"] === "string" ? fields["metadata.version"] : "",
    body,
    aliases: stringList(fields, "aliases"),
    tags: stringList(fields, "tags"),
  }
  const missing = (["name", "description", "version", "body"] as const).filter((key) => !page[key])
  if (missing.length) throw new Error(`skill is missing ${missing.join(", ")}`)
  return page
}

/** The folders that hold skills: the project's own and the skills folder of each plugin. */
export function skillFolders(root: string): string[] {
  const folders = [join(root, ".agents", "skills")]
  const plugins = join(root, "plugins")
  if (existsSync(plugins)) {
    for (const entry of readdirSync(plugins, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (entry.isDirectory()) folders.push(join(plugins, entry.name, "skills"))
    }
  }
  return folders.filter((folder) => existsSync(folder))
}

export function allSkillNames(root: string): string[] {
  const names = new Set<string>()
  for (const dir of skillFolders(root)) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory() && existsSync(join(dir, entry.name, "SKILL.md"))) names.add(entry.name)
    }
  }
  return [...names].sort()
}

/** The SKILL.md of a skill, from whichever skills folder holds it, or null when none does. */
export function skillPath(root: string, name: string): string | null {
  for (const dir of skillFolders(root)) {
    const path = join(dir, name, "SKILL.md")
    if (existsSync(path)) return path
  }
  return null
}

/** The git pathspecs of the skills folders. */
export const SKILL_PATHSPECS = [".agents/skills", ":(glob)plugins/*/skills/**"]

const SKILL_DIR = /^(?:\.agents\/skills|plugins\/[^/]+\/skills)\/([^/]+)\/(.+)$/
const SKILL_FILE = /^(?:\.agents\/skills|plugins\/[^/]+\/skills)\/([^/]+)\/SKILL\.md$/

export function skillFileName(path: string): string | null {
  return SKILL_FILE.exec(path)?.[1] ?? null
}

export function previousNames(
  statusText: string,
  aliasesOf: (name: string) => string[] | null,
): Record<string, string> {
  const rows: { status: string; old: string; next: string }[] = []
  for (const line of statusText.split("\n")) {
    if (!line) continue
    const parts = line.split("\t")
    const status = parts[0] ?? ""
    if (status.startsWith("R") && parts.length === 3) rows.push({ status: "R", old: parts[1] ?? "", next: parts[2] ?? "" })
    else if (status === "D" && parts.length === 2) rows.push({ status: "D", old: parts[1] ?? "", next: "" })
    else if (status === "A" && parts.length === 2) rows.push({ status: "A", old: "", next: parts[1] ?? "" })
  }
  const paired: Record<string, string> = {}
  const renamedSources = new Set<string>()
  const renamedDestinations = new Set<string>()
  const claim = (from: string, to: string) => {
    const aliases = aliasesOf(to)
    if (aliases === null) return
    if (!aliases.includes(from)) throw new Error(`${to} rename from ${from} is missing that alias`)
    const already = paired[to]
    if (already && already !== from) throw new Error(`${to} has more than one previous name in this push`)
    paired[to] = from
  }
  for (const row of rows) {
    if (row.status !== "R") continue
    const from = skillFileName(row.old)
    const to = skillFileName(row.next)
    if (!from || !to || from === to) continue
    renamedSources.add(row.old)
    renamedDestinations.add(row.next)
    claim(from, to)
  }
  const removed: string[] = []
  const added: string[] = []
  for (const row of rows) {
    if (row.status === "D" && !renamedSources.has(row.old)) {
      const from = skillFileName(row.old)
      if (from && !removed.includes(from)) removed.push(from)
    } else if (row.status === "A" && !renamedDestinations.has(row.next)) {
      const to = skillFileName(row.next)
      if (to && !added.includes(to)) added.push(to)
    }
  }
  for (const from of removed) {
    const matches = added.filter((to) => {
      const aliases = aliasesOf(to)
      return aliases !== null && aliases.includes(from)
    })
    if (matches.length > 1) throw new Error(`more than one skill lists the previous name ${from}`)
    const to = matches[0]
    if (to) claim(from, to)
  }
  return paired
}

export function skillNamesFromPaths(paths: string[]): string[] {
  const names: string[] = []
  for (const path of paths) {
    const name = SKILL_DIR.exec(path)?.[1]
    if (name && !names.includes(name)) names.push(name)
  }
  return names
}

export function gitChangedFiles(root: string, base: string, head: string): string[] {
  return gitNames(root, base, head, SKILL_PATHSPECS)
}

export function gitSkillStatus(root: string, base: string, head: string): string {
  if (blankBase(base)) return ""
  const result = spawnSync("git", ["diff", "--name-status", "-M", base, head, "--", ...SKILL_PATHSPECS], {
    cwd: root,
    encoding: "utf8",
  })
  if (result.status !== 0) throw new Error(result.stderr || "git diff failed")
  return result.stdout
}

export function properties(page: SkillPage, mapping: SkillMapping): PageProperties {
  const names = mapping.properties
  const result: PageProperties = {
    [names.name]: { title: richText(page.name) },
    [names.description]: { rich_text: richText(page.description) },
    [names.version]: { rich_text: richText(page.version) },
  }
  if (page.aliases !== undefined) {
    result[names.aliases] = { rich_text: richText(page.aliases.join("\n")) }
  }
  if (page.tags !== undefined) {
    result[names.tags] = { multi_select: page.tags.map((name) => ({ name })) }
  }
  result[names.status] = { status: { name: versionStatus(page.version, statusOptions(mapping)) } }
  return result
}

export function createArgs(page: SkillPage, mapping: SkillMapping, icon: PageIcon): CreateArgs {
  return {
    parent: { data_source_id: mapping.data_source_id },
    properties: properties(page, mapping),
    markdown: page.body,
    icon,
  }
}

export function bindNotion(notion: NotionApi, icon: PageIcon): PageWriter {
  return {
    findPage: (mapping, name) => findByTitle(notion, mapping, name),
    async createPage(page, mapping) {
      return notion.pages.create(createArgs(page, mapping, icon))
    },
    async updatePage(pageId, page, mapping) {
      await notion.pages.update({ page_id: pageId, properties: properties(page, mapping), icon })
      return notion.pages.updateMarkdown(replaceArgs(pageId, page))
    },
  }
}

export function notionClient(token: string, icon: PageIcon): PageWriter {
  return bindNotion(notionApi(token), icon)
}

const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)+$/

/**
 * The pages still titled with a former name of a skill, in the order of its aliases.
 * An alias in plain words may title a page of a person, and one that names a skill
 * in use belongs to that skill, so neither is looked up.
 */
async function formerPages(
  notion: PageWriter,
  mapping: SkillMapping,
  page: SkillPage,
  namesInUse: Set<string>,
): Promise<{ id: string; name: string }[]> {
  const found: { id: string; name: string }[] = []
  for (const name of page.aliases ?? []) {
    if (!SKILL_NAME.test(name) || namesInUse.has(name)) continue
    const id = await notion.findPage(mapping, name)
    if (id) found.push({ id, name })
  }
  return found
}

/**
 * `previous` has the renames of this push. A skill renamed elsewhere, such as in a new
 * version of the core, is found by its aliases when no page has its name.
 * `otherNames` are the skills of the other root, whose pages are never taken over.
 */
export async function publish(
  root: string,
  names: string[],
  notion: PageWriter,
  mapping: SkillMapping,
  previous: Record<string, string> = {},
  otherNames: string[] = [],
): Promise<string[]> {
  const renamedFrom = new Set(Object.values(previous))
  const namesInUse = new Set([...allSkillNames(root), ...otherNames])
  const lines: string[] = []
  for (const name of names) {
    const path = skillPath(root, name)
    if (path === null) {
      lines.push(renamedFrom.has(name) ? `skip ${name}: renamed` : `skip ${name}: removed`)
      continue
    }
    const text = readFileSync(path, "utf8")
    const page = parseSkill(text)
    if (page.name !== name) throw new Error(`${name} frontmatter name is ${page.name}`)
    const previousName = previous[name]
    const current = await notion.findPage(mapping, page.name)
    const earlier = previousName ? await notion.findPage(mapping, previousName) : null
    if (current && earlier && current !== earlier) {
      throw new Error(`${page.name} and ${previousName} are both pages`)
    }
    const existing = current ?? earlier
    if (existing === null) {
      const [former, ...older] = await formerPages(notion, mapping, page, namesInUse)
      if (former) {
        await notion.updatePage(former.id, page, mapping)
        lines.push(`rename ${former.name} to ${name}: ${former.id}`)
        lines.push(...older.map((old) => `old page of ${name}: ${old.name}: ${old.id}`))
      } else {
        const created = await notion.createPage(page, mapping)
        lines.push(`create ${name}: ${created.url ?? created.id ?? ""}`)
      }
    } else if (earlier && !current) {
      await notion.updatePage(existing, page, mapping)
      lines.push(`rename ${previousName} to ${name}: ${existing}`)
    } else {
      await notion.updatePage(existing, page, mapping)
      lines.push(`update ${name}: ${existing}`)
    }
  }
  return lines
}

/** The folder of the core plugin that holds its output styles (ADR 0033). */
export const OUTPUT_STYLES_DIR = "output-styles"

/** The body of each output style of the core, without its frontmatter, in name order. */
export function outputStyleBodies(core: string): string[] {
  const dir = join(core, OUTPUT_STYLES_DIR)
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .sort()
    .map((file) => {
      const text = readFileSync(join(dir, file), "utf8")
      return (frontmatterParts(text)?.body ?? text).replace(/^\s+/, "")
    })
}

/**
 * The project instructions file as a page of the skills database (ADR 0008).
 * The output styles of the core follow the instructions, because the agent in Notion
 * has no output style to load them from (ADR 0033).
 */
export function instructionsPage(text: string, outputStyles: string[] = []): SkillPage {
  const parts = frontmatterParts(text)
  const description = frontmatterField(text, "description", false)
  const version = frontmatterField(text, "version", true)
  if (!parts || !description) throw new Error(`${INSTRUCTIONS_FILE} is missing description in its frontmatter`)
  if (!version || !/^\d+\.\d+\.\d+$/.test(version)) {
    throw new Error(`${INSTRUCTIONS_FILE} is missing metadata.version in its frontmatter`)
  }
  const yaml = parametersYaml(text)
  const instructions = [parts.body, ...outputStyles].map((part) => part.replace(/\s+$/, "")).join("\n\n")
  const body = yaml
    ? `${instructions}\n\n${PARAMETERS_HEADING}\n\n\`\`\`yaml\n${yaml}\`\`\`\n`
    : `${instructions}\n`
  return { name: INSTRUCTIONS_FILE, description, version, body }
}

export async function publishInstructions(
  root: string,
  notion: PageWriter,
  mapping: SkillMapping,
  core: string = coreRoot(),
): Promise<string> {
  const path = join(root, INSTRUCTIONS_FILE)
  if (!existsSync(path)) return `skip ${INSTRUCTIONS_FILE}: missing`
  const page = instructionsPage(readFileSync(path, "utf8"), outputStyleBodies(core))
  const existing = await notion.findPage(mapping, page.name)
  if (existing === null) {
    const created = await notion.createPage(page, mapping)
    return `create ${page.name}: ${created.url ?? created.id ?? ""}`
  }
  await notion.updatePage(existing, page, mapping)
  return `update ${page.name}: ${existing}`
}

/** Whether the project instructions page must be published in this push. */
export function instructionsToPublish(changes: {
  isCore: boolean
  instructionsChanged: boolean
  rulesChanged: boolean
  coreVersionChanged: boolean
}): boolean {
  if (changes.isCore) return false
  return changes.instructionsChanged || changes.rulesChanged || changes.coreVersionChanged
}

export const DEFAULT_MAPPING_PATH = ".agents/mappings/skill-page.notion.json"
