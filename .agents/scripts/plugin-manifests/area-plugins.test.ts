import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const ROOT = fileURLToPath(new URL("../../../", import.meta.url))

/** The area plugins whose skills and agents the core keeps loading until 2.0 (#2027, #2083, #884). */
const AREAS = ["finance", "retail", "travel", "content", "opportunities", "photos", "relationship"]

/** The fashion skills that used to live in the core. It loads only these until 2.0, by their own folder, and no other skill of fashion. */
const FROM_FASHION = ["cadastrar-foto-de-moda", "cadastrar-midia-bruta", "tratar-foto-de-moda", "gerar-foto-de-moda"]

type Manifest = { skills?: string | string[]; agents?: string | string[]; dependencies?: string[] }
type Marketplace = { plugins: (Manifest & { name: string; source: string })[] }

const json = <T>(path: string): T => JSON.parse(readFileSync(join(ROOT, path), "utf8")) as T
const list = (value: string | string[] | undefined): string[] => (value === undefined ? [] : Array.isArray(value) ? value : [value])
const folders = (path: string): string[] =>
  readdirSync(join(ROOT, path), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(ROOT, path, entry.name, "SKILL.md")))
    .map((entry) => entry.name)

test("the marketplace lists each area plugin with its skills, its agents, and the core as dependency", () => {
  const { plugins } = json<Marketplace>(".claude-plugin/marketplace.json")
  for (const area of AREAS) {
    const plugin = plugins.find((entry) => entry.name === area)
    assert.ok(plugin, `${area} is in the marketplace`)
    assert.equal(plugin.source, `./plugins/${area}`)
    assert.deepEqual(list(plugin.skills), ["./skills/"])
    assert.equal(plugin.agents, undefined, "the agents/ folder of the plugin loads by default")
    assert.deepEqual(plugin.dependencies, ["core"])
    assert.ok(folders(`plugins/${area}/skills`).length > 0, `${area} has skills`)
  }
})

test("the core keeps loading the skills and agents of the area plugins, so no core name breaks", () => {
  for (const manifest of [".claude-plugin/plugin.json", ".cursor-plugin/plugin.json"]) {
    const core = json<Manifest>(manifest)
    assert.deepEqual(list(core.skills), ["./.agents/skills/", ...AREAS.map((area) => `./plugins/${area}/skills/`), ...FROM_FASHION.map((name) => `./plugins/fashion/skills/${name}/`)], manifest)
  }
  const core = json<Manifest>(".claude-plugin/plugin.json")
  const agents = AREAS.filter((area) => existsSync(join(ROOT, "plugins", area, "agents"))).flatMap((area) =>
    readdirSync(join(ROOT, "plugins", area, "agents")).filter((name) => name.endsWith(".md")).sort().map((name) => `./plugins/${area}/agents/${name}`),
  )
  assert.ok(agents.length > 0)
  assert.deepEqual(list(core.agents), agents, "Claude Code takes agent files, not folders")
})

test("a skill name lives in one folder only", () => {
  const names = [".agents/skills", "plugins/fashion/skills", ...AREAS.map((area) => `plugins/${area}/skills`)].flatMap(folders)
  assert.deepEqual(names.filter((name, index) => names.indexOf(name) !== index), [])
})

test("the fashion skills that the core still loads live in the fashion plugin", () => {
  const skills = folders("plugins/fashion/skills")
  assert.deepEqual(FROM_FASHION.filter((name) => !skills.includes(name)), [])
})

test("an agent file lives in one folder only", () => {
  const names = ["agents", ...AREAS.map((area) => `plugins/${area}/agents`)].flatMap((path) =>
    existsSync(join(ROOT, path)) ? readdirSync(join(ROOT, path)).filter((name) => name.endsWith(".md")) : [],
  )
  assert.deepEqual(names.filter((name, index) => names.indexOf(name) !== index), [])
})

const entries = (path: string): string[] =>
  existsSync(join(ROOT, path)) ? [...readFileSync(join(ROOT, path), "utf8").matchAll(/^### (\S+)$/gm)].map((match) => match[1] ?? "") : []

test("each plugin lists its skills in the FEATURES.md at its root, and the core list keeps none of them (#2029)", () => {
  const core = entries(".agents/skills/FEATURES.md")
  for (const plugin of readdirSync(join(ROOT, "plugins"))) {
    if (!existsSync(join(ROOT, "plugins", plugin, "skills"))) continue
    const skills = folders(`plugins/${plugin}/skills`).sort()
    assert.deepEqual(entries(`plugins/${plugin}/FEATURES.md`).sort(), skills, `plugins/${plugin}/FEATURES.md`)
    assert.deepEqual(core.filter((name) => skills.includes(name)), [], `.agents/skills/FEATURES.md keeps ${plugin} skills`)
  }
})

const agentSkills = (path: string): string[] => {
  const frontmatter = readFileSync(join(ROOT, path), "utf8").split(/^---$/m)[1] ?? ""
  const block = (frontmatter.split(/^skills:\s*$/m)[1] ?? "").split(/^\S/m)[0] ?? ""
  return [...block.matchAll(/^\s+-\s+(\S+)\s*$/gm)].map((match) => match[1] ?? "")
}

test("each agent of a plugin lists only skills that exist in the core or in a plugin", () => {
  const skills = [".agents/skills", ...readdirSync(join(ROOT, "plugins")).map((plugin) => `plugins/${plugin}/skills`)]
    .filter((path) => existsSync(join(ROOT, path)))
    .flatMap(folders)
  for (const plugin of readdirSync(join(ROOT, "plugins"))) {
    const dir = `plugins/${plugin}/agents`
    if (!existsSync(join(ROOT, dir))) continue
    for (const file of readdirSync(join(ROOT, dir)).filter((name) => name.endsWith(".md"))) {
      const missing = agentSkills(`${dir}/${file}`).filter((name) => !skills.includes(name))
      assert.deepEqual(missing, [], `${dir}/${file}`)
    }
  }
})

test("the fashion plugin has the modelagem agent, loaded from its own agents folder", () => {
  assert.ok(existsSync(join(ROOT, "plugins/fashion/agents/modelagem.md")))
  assert.ok(agentSkills("plugins/fashion/agents/modelagem.md").includes("definir-molde"))
})

test("the retail plugin has the visual-merchandising agent, with the display skills", () => {
  const skills = agentSkills("plugins/retail/agents/visual-merchandising.md")
  assert.deepEqual(
    ["definir-expografia", "registrar-funil-da-expografia", "analisar-expografia"].filter((name) => !skills.includes(name)),
    [],
  )
})

test("the relationship plugin has the community and customer experience agents", () => {
  assert.ok(existsSync(join(ROOT, "plugins/relationship/agents/gestao-de-comunidade.md")))
  assert.ok(agentSkills("plugins/relationship/agents/analista-de-experiencia-do-cliente.md").includes("definir-feedback-de-cliente"))
})
