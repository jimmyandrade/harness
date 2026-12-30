import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"

import {
  replaceArgs,
  statusOptions,
  versionStatus,
  type NotionApi,
} from "./notion.ts"
import {
  coreRoot,
  INSTRUCTIONS_FILE,
  publisherChanged,
} from "./project.ts"
import {
  allSkillNames,
  bindNotion,
  createArgs,
  DEFAULT_MAPPING_PATH,
  gitChangedFiles,
  gitSkillStatus,
  instructionsPage,
  OUTPUT_STYLES_DIR,
  outputStyleBodies,
  instructionsToPublish,
  PARAMETERS_HEADING,
  parseSkill,
  previousNames,
  properties,
  publish,
  publishInstructions,
  skillFileName,
  skillNamesFromPaths,
  skillPath,
  type SkillMapping,
  type SkillPage,
} from "./skill-pages.ts"
import { instructions, icon, mapping } from "./fixtures.ts"

const skill = `---
name: definir-tarefa
description: Use essa habilidade sempre que for cadastrar.
metadata:
  author: example
  version: "0.10.2"
---

# Definir tarefa

O texto da skill.
`

const privateSkill = `---
name: criar-habilidade
description: Escreve a menor skill que ainda dispara.
metadata:
  author: example
  version: "0.4.0"
  notion: "false"
---

# Criar habilidade
`

const createdSkill = `---
name: procurar-tarefa
description: Use essa habilidade sempre que for saber se uma tarefa já existe.
metadata:
  author: example
  version: "0.4.0"
---

# Procurar tarefa
`

function pageOf(text: string): SkillPage {
  const page = parseSkill(text)
  assert.ok(page)
  return page
}

test("page uses the body after frontmatter", () => {
  const page = pageOf(skill)
  assert.equal(page.name, "definir-tarefa")
  assert.equal(page.version, "0.10.2")
  assert.ok(page.body.startsWith("# Definir tarefa"))
  assert.equal(page.body.includes("metadata:"), false)
})

test("a notion or internal field still publishes", () => {
  assert.equal(pageOf(privateSkill).name, "criar-habilidade")
  const internal = createdSkill.replace('version: "0.4.0"\n', 'version: "0.4.0"\n  internal: true\n')
  assert.equal(pageOf(internal).name, "procurar-tarefa")
  const optedIn = createdSkill.replace('version: "0.4.0"\n', 'version: "0.4.0"\n  notion: "true"\n')
  assert.equal(pageOf(optedIn).name, "procurar-tarefa")
})

test("missing version fails", () => {
  assert.throws(() => parseSkill(skill.replace('version: "0.10.2"\n', "")))
})

test("paths collapse to the skill directory", () => {
  assert.deepEqual(
    skillNamesFromPaths([
      ".agents/skills/definir-tarefa/SKILL.md",
      ".agents/skills/definir-tarefa/workspace/note.md",
      ".agents/skills/procurar-tarefa/SKILL.md",
      ".agents/skills/README.md",
      ".agents/skills/FEATURES.md",
      "CONTRIBUTING.md",
    ]),
    ["definir-tarefa", "procurar-tarefa"],
  )
})

test("paths in a plugin collapse to the skill directory", () => {
  assert.deepEqual(
    skillNamesFromPaths([
      "plugins/finance/skills/conciliar-recebimento/SKILL.md",
      "plugins/finance/skills/conciliar-recebimento/evals/evals.json",
      "plugins/retail/skills/definir-produto/SKILL.md",
      "plugins/finance/agents/contabilidade.md",
      "plugins/finance/skills/FEATURES.md",
      "plugins/finance/README.md",
    ]),
    ["conciliar-recebimento", "definir-produto"],
  )
  assert.equal(skillFileName("plugins/finance/skills/conciliar-recebimento/SKILL.md"), "conciliar-recebimento")
  assert.equal(skillFileName("plugins/finance/agents/contabilidade.md"), null)
})

test("skill names and paths come from the project and from each plugin", () => {
  const root = mkdtempSync(join(tmpdir(), "skill-pages-"))
  for (const dir of [
    [".agents", "skills", "definir-tarefa"],
    ["plugins", "finance", "skills", "conciliar-recebimento"],
    ["plugins", "retail", "skills", "definir-produto"],
    ["plugins", "retail", "skills", "definir-tarefa"],
  ]) {
    mkdirSync(join(root, ...dir), { recursive: true })
    writeFileSync(join(root, ...dir, "SKILL.md"), "x")
  }
  mkdirSync(join(root, "plugins", "retail", "skills", "sem-skill"), { recursive: true })
  mkdirSync(join(root, "plugins", "vazio"), { recursive: true })
  assert.deepEqual(allSkillNames(root), ["conciliar-recebimento", "definir-produto", "definir-tarefa"])
  assert.equal(skillPath(root, "definir-tarefa"), join(root, ".agents", "skills", "definir-tarefa", "SKILL.md"))
  assert.equal(
    skillPath(root, "conciliar-recebimento"),
    join(root, "plugins", "finance", "skills", "conciliar-recebimento", "SKILL.md"),
  )
  assert.equal(skillPath(root, "sem-skill"), null)
  assert.equal(skillPath(root, "sumiu"), null)
  const bare = mkdtempSync(join(tmpdir(), "skill-pages-"))
  mkdirSync(join(bare, "plugins", "finance", "skills", "conciliar-recebimento"), { recursive: true })
  writeFileSync(join(bare, "plugins", "finance", "skills", "conciliar-recebimento", "SKILL.md"), "x")
  assert.deepEqual(allSkillNames(bare), ["conciliar-recebimento"])
})

test("moving a skill into a plugin publishes it as an update", async () => {
  const root = mkdtempSync(join(tmpdir(), "skill-pages-"))
  const env = {
    ...process.env,
    GIT_AUTHOR_NAME: "test",
    GIT_AUTHOR_EMAIL: "test@example.com",
    GIT_COMMITTER_NAME: "test",
    GIT_COMMITTER_EMAIL: "test@example.com",
  }
  const git = (args: string[]) => {
    const result = spawnSync("git", args, { cwd: root, env, encoding: "utf8" })
    assert.equal(result.status, 0, result.stderr)
    return result.stdout.trim()
  }
  git(["init"])
  const source = join(root, ".agents", "skills", "definir-tarefa")
  mkdirSync(source, { recursive: true })
  writeFileSync(join(source, "SKILL.md"), skill)
  git(["add", "."])
  git(["commit", "-m", "one"])
  const base = git(["rev-parse", "HEAD"])
  mkdirSync(join(root, "plugins", "finance", "skills"), { recursive: true })
  git(["mv", ".agents/skills/definir-tarefa", "plugins/finance/skills/definir-tarefa"])
  git(["commit", "-m", "move"])
  const head = git(["rev-parse", "HEAD"])
  const names = skillNamesFromPaths(gitChangedFiles(root, base, head))
  assert.deepEqual(names, ["definir-tarefa"])
  const status = gitSkillStatus(root, base, head)
  assert.match(status, /plugins\/finance\/skills\/definir-tarefa\/SKILL\.md/)
  const previous = previousNames(status, () => {
    throw new Error("a move keeps the name")
  })
  assert.deepEqual(previous, {})
  const lines = await publish(
    root,
    names,
    {
      async findPage() {
        return "page-1"
      },
      async createPage() {
        throw new Error("a move never creates")
      },
      async updatePage(pageId) {
        return { id: pageId }
      },
    },
    mapping,
    previous,
  )
  assert.deepEqual(lines, ["update definir-tarefa: page-1"])
})

test("git diff names the changed directory", () => {
  const root = mkdtempSync(join(tmpdir(), "skill-pages-"))
  const env = {
    ...process.env,
    GIT_AUTHOR_NAME: "test",
    GIT_AUTHOR_EMAIL: "test@example.com",
    GIT_COMMITTER_NAME: "test",
    GIT_COMMITTER_EMAIL: "test@example.com",
  }
  const git = (args: string[]) => {
    const result = spawnSync("git", args, { cwd: root, env, encoding: "utf8" })
    assert.equal(result.status, 0, result.stderr)
    return result.stdout.trim()
  }
  git(["init"])
  const skillDir = join(root, ".agents", "skills", "definir-tarefa")
  mkdirSync(skillDir, { recursive: true })
  writeFileSync(join(skillDir, "SKILL.md"), "one")
  git(["add", "."])
  git(["commit", "-m", "one"])
  const base = git(["rev-parse", "HEAD"])
  writeFileSync(join(skillDir, "SKILL.md"), "two")
  git(["add", "."])
  git(["commit", "-m", "two"])
  const head = git(["rev-parse", "HEAD"])
  assert.deepEqual(skillNamesFromPaths(gitChangedFiles(root, base, head)), ["definir-tarefa"])
  assert.equal(publisherChanged(root, base, head, DEFAULT_MAPPING_PATH), false)
  mkdirSync(join(root, ".agents", "scripts", "sync-notion-pages"), { recursive: true })
  writeFileSync(join(root, ".agents", "scripts", "sync-notion-pages", "note.ts"), "status")
  git(["add", "."])
  git(["commit", "-m", "publisher"])
  const published = git(["rev-parse", "HEAD"])
  assert.equal(publisherChanged(root, head, published, DEFAULT_MAPPING_PATH), true)
  mkdirSync(join(root, "notion"), { recursive: true })
  writeFileSync(join(root, "notion", "skills.json"), "{}")
  git(["add", "."])
  git(["commit", "-m", "custom mapping"])
  const mapped = git(["rev-parse", "HEAD"])
  assert.equal(publisherChanged(root, published, mapped, DEFAULT_MAPPING_PATH), false)
  assert.equal(publisherChanged(root, published, mapped, "notion/skills.json"), true)
})

test("create sets the row, the body, and the status from the version", () => {
  const page = pageOf(skill)
  const args = createArgs(page, mapping, icon)
  assert.deepEqual(args.parent, { data_source_id: mapping.data_source_id })
  const title = args.properties["Nome da habilidade"]
  assert.ok("title" in title)
  assert.equal(title.title[0]?.text.content, "definir-tarefa")
  assert.equal(args.markdown, page.body)
  assert.deepEqual(args.icon, icon)
  const status = args.properties.Status
  assert.ok(status && "status" in status)
  assert.equal(status.status.name, "Em validação")
})

test("update replaces the body and sets the status from the version", () => {
  const page = pageOf(skill)
  const props = properties(page, mapping)
  const status = props.Status
  assert.ok(status && "status" in status)
  assert.equal(status.status.name, "Em validação")
  const replacement = replaceArgs("page-1", page)
  assert.equal(replacement.type, "replace_content")
  assert.equal(replacement.replace_content.new_str, page.body)
})

test("a rename keeps the previous directory when that alias is listed", () => {
  const detected = [
    "R100\t.agents/skills/definir-grupo/SKILL.md\t.agents/skills/definir-grupo-de-oportunidades/SKILL.md",
  ].join("\n")
  const split = [
    "D\t.agents/skills/definir-grupo/SKILL.md",
    "A\t.agents/skills/definir-grupo-de-oportunidades/SKILL.md",
  ].join("\n")
  const aliases = () => ["definir-grupo", "grupo de oportunidades"]
  assert.deepEqual(previousNames(detected, aliases), {
    "definir-grupo-de-oportunidades": "definir-grupo",
  })
  assert.deepEqual(previousNames(split, aliases), {
    "definir-grupo-de-oportunidades": "definir-grupo",
  })
  assert.deepEqual(previousNames(detected, () => null), {})
  assert.deepEqual(previousNames("D\t.agents/skills/definir-grupo/SKILL.md\n", aliases), {})
  assert.deepEqual(
    previousNames(
      "R100\t.agents/skills/definir-grupo/workspace/a.md\t.agents/skills/definir-grupo-de-oportunidades/workspace/a.md\n",
      aliases,
    ),
    {},
  )
  assert.throws(() => previousNames(detected, () => ["grupo de oportunidades"]))
  assert.throws(() =>
    previousNames(
      [
        "D\t.agents/skills/definir-grupo/SKILL.md",
        "A\t.agents/skills/definir-grupo-de-oportunidades/SKILL.md",
        "A\t.agents/skills/outra/SKILL.md",
      ].join("\n"),
      () => ["definir-grupo"],
    ),
  )
})

test("aliases are one name per line and a tag names its option", () => {
  const listed = skill.replace(
    '  version: "0.10.2"\n',
    '  version: "0.10.2"\n  aliases:\n    - cadastrar tarefa\n    - revisar tarefa\n  tags:\n    - tarefas\n',
  )
  const props = properties(pageOf(listed), mapping)
  const aliases = props.Aliases
  assert.ok(aliases && "rich_text" in aliases)
  assert.equal(aliases.rich_text[0]?.text.content, "cadastrar tarefa\nrevisar tarefa")
  const tags = props.Tags
  assert.ok(tags && "multi_select" in tags)
  assert.deepEqual(tags.multi_select, [{ name: "tarefas" }])
  const status = props.Status
  assert.ok(status && "status" in status)
  assert.equal(status.status.name, "Em validação")
})

test("a missing alias list is left untouched", () => {
  const props = properties(pageOf(skill), mapping)
  assert.equal("Aliases" in props, false)
  assert.equal("Tags" in props, false)
})

test("an alias written as text fails", () => {
  assert.throws(() => parseSkill(skill.replace('  version: "0.10.2"\n', '  version: "0.10.2"\n  aliases: cadastrar\n')))
})

test("long description is split", () => {
  const page = { ...pageOf(skill), description: "á".repeat(2001) }
  const field = properties(page, mapping)["Descrição"]
  assert.ok(field && "rich_text" in field)
  assert.equal(field.rich_text.length, 2)
  assert.equal(field.rich_text[0]?.text.content.length, 2000)
})

test("update existing and create missing through the SDK methods", async () => {
  const calls: [string, { properties?: object; type?: string; icon?: object }][] = []
  const notion = bindNotion({
    dataSources: {
      async query(args) {
        calls.push(["query", {}])
        const name = args.filter.title.equals
        if (name === "definir-tarefa") return { results: [{ id: "page-1" }], has_more: false }
        return { results: [], has_more: false }
      },
    },
    pages: {
      async create(args) {
        calls.push(["create", args])
        return { id: "page-new", url: "https://example.test/page-new" }
      },
      async update(args) {
        calls.push(["update", args])
        return { id: args.page_id }
      },
      async updateMarkdown(args) {
        calls.push(["updateMarkdown", args])
        return { id: args.page_id }
      },
    },
  } satisfies NotionApi, icon)
  const root = mkdtempSync(join(tmpdir(), "skill-pages-"))
  mkdirSync(join(root, ".agents"), { recursive: true })
  mkdirSync(join(root, ".git"), { recursive: true })
  for (const [name, text] of [
    ["definir-tarefa", skill],
    ["criar-habilidade", privateSkill],
    ["procurar-tarefa", createdSkill],
    ["rascunho-interno", createdSkill.replace("procurar-tarefa", "rascunho-interno").replace('version: "0.4.0"\n', 'version: "0.4.0"\n  internal: true\n')],
  ] as const) {
    const dir = join(root, ".agents", "skills", name)
    mkdirSync(dir, { recursive: true })
    writeFileSync(join(dir, "SKILL.md"), text)
  }
  const lines = await publish(
    root,
    ["definir-tarefa", "criar-habilidade", "sumiu", "procurar-tarefa", "rascunho-interno"],
    notion,
    mapping,
  )
  assert.deepEqual(lines, [
    "update definir-tarefa: page-1",
    "create criar-habilidade: https://example.test/page-new",
    "skip sumiu: removed",
    "create procurar-tarefa: https://example.test/page-new",
    "create rascunho-interno: https://example.test/page-new",
  ])
  const kinds = calls.map(([kind]) => kind)
  assert.ok(kinds.includes("query"))
  assert.ok(kinds.includes("update"))
  assert.ok(kinds.includes("updateMarkdown"))
  assert.ok(kinds.includes("create"))
  for (const [kind, args] of calls) {
    if (args.properties && "Status" in args.properties) {
      const status = args.properties.Status
      assert.ok(status && typeof status === "object" && "status" in status)
      assert.equal((status as { status: { name: string } }).status.name, "Em validação")
    }
    if (kind === "updateMarkdown") assert.equal(args.type, "replace_content")
    if (kind === "create" || kind === "update") assert.deepEqual(args.icon, icon)
  }
})

const renamedSkill = `---
name: definir-grupo-de-oportunidades
description: Use essa habilidade sempre que for cadastrar um grupo.
metadata:
  author: example
  version: "1.0.0"
  aliases:
    - definir-grupo
---

# Definir grupo de oportunidades
`

test("a rename updates the previous page and stops when both pages exist", async () => {
  const root = mkdtempSync(join(tmpdir(), "skill-pages-"))
  const dir = join(root, ".agents", "skills", "definir-grupo-de-oportunidades")
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, "SKILL.md"), renamedSkill)
  const previous = { "definir-grupo-de-oportunidades": "definir-grupo" }
  const calls: string[] = []
  const notion = (pages: Record<string, string>): NotionApi => ({
    dataSources: {
      async query(args) {
        calls.push("query")
        const id = pages[args.filter.title.equals]
        return id ? { results: [{ id }], has_more: false } : { results: [], has_more: false }
      },
    },
    pages: {
      async create() {
        calls.push("create")
        return { id: "page-new" }
      },
      async update(args) {
        calls.push(`update:${args.page_id}`)
        const title = args.properties["Nome da habilidade"]
        assert.ok(title && "title" in title)
        assert.equal(title.title[0]?.text.content, "definir-grupo-de-oportunidades")
        return { id: args.page_id }
      },
      async updateMarkdown() {
        calls.push("markdown")
        return { id: "page-old" }
      },
    },
  })
  const kept = await publish(
    root,
    ["definir-grupo", "definir-grupo-de-oportunidades"],
    bindNotion(notion({ "definir-grupo": "page-old" }), icon),
    mapping,
    previous,
  )
  assert.deepEqual(kept, [
    "skip definir-grupo: renamed",
    "rename definir-grupo to definir-grupo-de-oportunidades: page-old",
  ])
  assert.equal(calls.includes("create"), false)
  calls.length = 0
  await assert.rejects(
    () =>
      publish(
        root,
        ["definir-grupo-de-oportunidades"],
        bindNotion(
          notion({
            "definir-grupo": "page-old",
            "definir-grupo-de-oportunidades": "page-new",
          }),
          icon,
        ),
        mapping,
        previous,
      ),
    /are both pages/,
  )
  assert.equal(calls.includes("create"), false)
  assert.equal(calls.some((call) => call.startsWith("update")), false)
})

/** A skills database with the given pages, by title, and the calls made to it. */
function fakeNotion(pages: Record<string, string>): { notion: NotionApi; queries: string[]; writes: string[] } {
  const queries: string[] = []
  const writes: string[] = []
  const notion: NotionApi = {
    dataSources: {
      async query(args) {
        queries.push(args.filter.title.equals)
        const id = pages[args.filter.title.equals]
        return { results: id ? [{ id }] : [], has_more: false }
      },
    },
    pages: {
      async create() {
        writes.push("create")
        return { id: "page-new" }
      },
      async update(args) {
        writes.push(`update:${args.page_id}`)
        return { id: args.page_id }
      },
      async updateMarkdown(args) {
        writes.push(`markdown:${args.page_id}`)
        return { id: args.page_id }
      },
    },
  }
  return { notion, queries, writes }
}

function skillWithAliases(aliases: string[]): { root: string; name: string } {
  const root = mkdtempSync(join(tmpdir(), "skill-pages-"))
  const name = "definir-grupo-de-oportunidades"
  const dir = join(root, "plugins", "opportunities", "skills", name)
  mkdirSync(dir, { recursive: true })
  const list = aliases.map((alias) => `    - ${alias}\n`).join("")
  writeFileSync(join(dir, "SKILL.md"), renamedSkill.replace("    - definir-grupo\n", list))
  return { root, name }
}

test("a skill renamed outside this push takes over the page of its former name", async () => {
  const { root, name } = skillWithAliases(["grupo de oportunidades", "definir-grupo"])
  const { notion, queries, writes } = fakeNotion({ "definir-grupo": "page-old", "grupo de oportunidades": "page-of-a-person" })
  assert.deepEqual(await publish(root, [name], bindNotion(notion, icon), mapping), [
    `rename definir-grupo to ${name}: page-old`,
  ])
  assert.deepEqual(writes, ["update:page-old", "markdown:page-old"])
  assert.equal(queries.includes("grupo de oportunidades"), false)
})

test("the first former name with a page is renamed and the other old pages are named", async () => {
  const { root, name } = skillWithAliases(["definir-grupo", "cadastrar-grupo"])
  const { notion, writes } = fakeNotion({ "definir-grupo": "page-old", "cadastrar-grupo": "page-older" })
  assert.deepEqual(await publish(root, [name], bindNotion(notion, icon), mapping), [
    `rename definir-grupo to ${name}: page-old`,
    `old page of ${name}: cadastrar-grupo: page-older`,
  ])
  assert.deepEqual(writes, ["update:page-old", "markdown:page-old"])
})

test("an alias that names another skill never takes over its page", async () => {
  const { root, name } = skillWithAliases(["definir-grupo"])
  const { notion, writes } = fakeNotion({ "definir-grupo": "page-of-another-skill" })
  assert.deepEqual(await publish(root, [name], bindNotion(notion, icon), mapping, {}, ["definir-grupo"]), [
    `create ${name}: page-new`,
  ])
  assert.deepEqual(writes, ["create"])
})

test("a skill that has its page looks for no former name", async () => {
  const { root, name } = skillWithAliases(["definir-grupo"])
  const { notion, queries } = fakeNotion({ [name]: "page-current", "definir-grupo": "page-old" })
  assert.deepEqual(await publish(root, [name], bindNotion(notion, icon), mapping), [`update ${name}: page-current`])
  assert.deepEqual(queries, [name])
})

test("git rename status names the previous skill directory", () => {
  const root = mkdtempSync(join(tmpdir(), "skill-pages-"))
  const env = {
    ...process.env,
    GIT_AUTHOR_NAME: "test",
    GIT_AUTHOR_EMAIL: "test@example.com",
    GIT_COMMITTER_NAME: "test",
    GIT_COMMITTER_EMAIL: "test@example.com",
  }
  const git = (args: string[]) => {
    const result = spawnSync("git", args, { cwd: root, env, encoding: "utf8" })
    assert.equal(result.status, 0, result.stderr)
    return result.stdout.trim()
  }
  git(["init"])
  const source = join(root, ".agents", "skills", "definir-grupo")
  mkdirSync(source, { recursive: true })
  writeFileSync(join(source, "SKILL.md"), renamedSkill.replace("definir-grupo-de-oportunidades", "definir-grupo").replace("    - definir-grupo\n", ""))
  git(["add", "."])
  git(["commit", "-m", "one"])
  const base = git(["rev-parse", "HEAD"])
  git(["mv", ".agents/skills/definir-grupo", ".agents/skills/definir-grupo-de-oportunidades"])
  writeFileSync(join(root, ".agents", "skills", "definir-grupo-de-oportunidades", "SKILL.md"), renamedSkill)
  git(["add", "."])
  git(["commit", "-m", "rename"])
  const head = git(["rev-parse", "HEAD"])
  assert.deepEqual(previousNames(gitSkillStatus(root, base, head), () => ["definir-grupo"]), {
    "definir-grupo-de-oportunidades": "definir-grupo",
  })
})

test("two pages with the same name stop", async () => {
  const notion = bindNotion({
    dataSources: {
      async query() {
        return { results: [{ id: "a" }, { id: "b" }], has_more: false }
      },
    },
    pages: {
      async create() {
        return { id: "unused" }
      },
      async update() {
        return { id: "unused" }
      },
      async updateMarkdown() {
        return { id: "unused" }
      },
    },
  }, icon)
  await assert.rejects(() => notion.findPage(mapping, "definir-tarefa"))
})

test("mapping file matches the schema fields", () => {
  const root = coreRoot()
  const schema = JSON.parse(readFileSync(join(root, ".agents", "schemas", "skill-page.schema.json"), "utf8")) as {
    properties: Record<string, unknown>
  }
  const stored = JSON.parse(readFileSync(join(root, ".agents", "mappings", "skill-page.notion.example.json"), "utf8")) as {
    properties: Record<string, unknown>
    data_source_id?: string
  }
  for (const field of Object.keys(schema.properties)) {
    if (field === "body") {
      assert.equal(stored.properties[field], undefined)
      continue
    }
    assert.ok(stored.properties[field])
  }
  assert.equal(
    stored.data_source_id,
    undefined,
    "Delete data_source_id from the example mapping: the sync takes the id from a GitHub secret, as https://github.com/jimmyandrade/harness/blob/main/docs/adr/0023-keep-the-notion-data-source-id-in-a-secret.md decides.",
  )
})

test("the instructions file becomes a page with its frontmatter version and description", () => {
  const page = instructionsPage(instructions("0.5.0", "Uma regra."))
  assert.equal(page.name, INSTRUCTIONS_FILE)
  assert.equal(page.description, "Use essa habilidade sempre que for executar qualquer tarefa.")
  assert.equal(page.version, "0.5.0")
  assert.ok(page.body.startsWith("# Instruções do projeto\n\nUma regra."))
  assert.ok(page.body.includes(`${PARAMETERS_HEADING}\n\n\`\`\`yaml\n"Global":\n  "Organização": "example"\n\`\`\``))
  assert.equal(page.body.includes("description:"), false)
  assert.deepEqual(properties(page, mapping)[mapping.properties.status], { status: { name: versionStatus("0.5.0", statusOptions(mapping)) } })
  assert.throws(() => instructionsPage("# Instruções do projeto\n"))
  assert.throws(() => instructionsPage(instructions("cinco", "x")))
})

test("the instructions page carries each output style of the core after the instructions", () => {
  const page = instructionsPage(instructions("0.5.0", "Uma regra."), ["# Responder à pessoa\n\nComece pelo resultado.\n"])
  assert.ok(page.body.includes("Uma regra.\n\n# Responder à pessoa\n\nComece pelo resultado."))
  assert.ok(page.body.indexOf("Comece pelo resultado.") < page.body.indexOf(PARAMETERS_HEADING))
})

test("the output styles of the core are read without their frontmatter, in name order", () => {
  const core = mkdtempSync(join(tmpdir(), "core-styles-"))
  assert.deepEqual(outputStyleBodies(core), [])
  mkdirSync(join(core, OUTPUT_STYLES_DIR))
  writeFileSync(join(core, OUTPUT_STYLES_DIR, "b.md"), "---\nname: b\ndescription: B\nkeep-coding-instructions: true\n---\n\n# B\n\nSegundo.\n")
  writeFileSync(join(core, OUTPUT_STYLES_DIR, "a.md"), "---\nname: a\ndescription: A\n---\n\n# A\n\nPrimeiro.\n")
  assert.deepEqual(outputStyleBodies(core), ["# A\n\nPrimeiro.\n", "# B\n\nSegundo.\n"])
})

test("the instructions page is created once, then updated", async () => {
  const root = mkdtempSync(join(tmpdir(), "instructions-"))
  const pages = new Map<string, SkillPage>()
  const writer = {
    findPage: async (_mapping: SkillMapping, name: string) => (pages.has(name) ? `id-${name}` : null),
    createPage: async (page: SkillPage) => {
      pages.set(page.name, page)
      return { id: `id-${page.name}` }
    },
    updatePage: async (pageId: string, page: SkillPage) => {
      pages.set(page.name, page)
      return { id: pageId }
    },
  }
  assert.equal(await publishInstructions(root, writer, mapping), `skip ${INSTRUCTIONS_FILE}: missing`)
  writeFileSync(join(root, INSTRUCTIONS_FILE), instructions("0.1.0", "primeira"))
  assert.equal(await publishInstructions(root, writer, mapping), `create ${INSTRUCTIONS_FILE}: id-${INSTRUCTIONS_FILE}`)
  writeFileSync(join(root, INSTRUCTIONS_FILE), instructions("0.2.0", "segunda"))
  assert.equal(await publishInstructions(root, writer, mapping), `update ${INSTRUCTIONS_FILE}: id-${INSTRUCTIONS_FILE}`)
  assert.equal(pages.get(INSTRUCTIONS_FILE)?.version, "0.2.0")
})

test("the instructions page publishes on its own change, on rule or mapping changes, and on a core version move", () => {
  const none = { isCore: false, instructionsChanged: false, rulesChanged: false, coreVersionChanged: false }
  assert.equal(instructionsToPublish(none), false)
  assert.equal(instructionsToPublish({ ...none, instructionsChanged: true }), true)
  assert.equal(instructionsToPublish({ ...none, rulesChanged: true }), true)
  assert.equal(instructionsToPublish({ ...none, coreVersionChanged: true }), true)
  assert.equal(
    instructionsToPublish({ isCore: true, instructionsChanged: true, rulesChanged: true, coreVersionChanged: true }),
    false,
  )
})

test("the status property follows the version and the mapping options", () => {
  const released = properties({ ...pageOf(skill), version: "3.1.1" }, mapping).Status
  assert.ok(released && "status" in released)
  assert.equal(released.status.name, "Em produção")
  const live = properties({ ...pageOf(skill), version: "2.0.0" }, { ...mapping, status_options: { production: "Live" } }).Status
  assert.ok(live && "status" in live)
  assert.equal(live.status.name, "Live")
})
