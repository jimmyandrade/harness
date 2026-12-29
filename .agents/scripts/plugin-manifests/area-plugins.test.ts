import assert from "node:assert/strict"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { join } from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const ROOT = fileURLToPath(new URL("../../../", import.meta.url))

/** The area plugins whose skills and agents the core keeps loading until 2.0 (#2027, #2083, #884). */
const LOADED_BY_CORE = ["finance", "retail", "travel", "content", "opportunities", "photos", "relationship", "home", "voice"]

/** Every area plugin. Each one holds skills, agents, or both. The core does not load music, production, and engineering, so a project that does not enable them does not carry their catalog (#2317, #884). */
const AREAS = [...LOADED_BY_CORE, "music", "production", "engineering"]

/** The skills that used to live in the core and moved to a plugin it does not load. It loads only these until 2.0, by their own folder, and no other skill of the plugin (#2323). */
const MOVED_FROM_CORE = [
  ...["cadastrar-foto-de-moda", "cadastrar-midia-bruta", "tratar-foto-de-moda", "gerar-foto-de-moda"].map((name) => `plugins/fashion/skills/${name}`),
  ...["definir-fonograma", "definir-obra-musical"].map((name) => `plugins/music/skills/${name}`),
  ...["abrir-vendas-na-tiqueteira", "definir-lote-de-ingresso"].map((name) => `plugins/production/skills/${name}`),
]

type Manifest = { skills?: string | string[]; agents?: string | string[]; dependencies?: string[] }
type Marketplace = { plugins: (Manifest & { name: string; source: string })[] }

const json = <T>(path: string): T => JSON.parse(readFileSync(join(ROOT, path), "utf8")) as T
const list = (value: string | string[] | undefined): string[] => (value === undefined ? [] : Array.isArray(value) ? value : [value])
const folders = (path: string): string[] =>
  readdirSync(join(ROOT, path), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(ROOT, path, entry.name, "SKILL.md")))
    .map((entry) => entry.name)

const agentFiles = (path: string): string[] =>
  existsSync(join(ROOT, path)) ? readdirSync(join(ROOT, path)).filter((name) => name.endsWith(".md")).sort() : []

test("the marketplace lists each area plugin with its skills, its agents, and the core as dependency", () => {
  const { plugins } = json<Marketplace>(".claude-plugin/marketplace.json")
  for (const area of AREAS) {
    const plugin = plugins.find((entry) => entry.name === area)
    assert.ok(plugin, `${area} is in the marketplace`)
    assert.equal(plugin.source, `./plugins/${area}`)
    const skills = existsSync(join(ROOT, `plugins/${area}/skills`)) ? folders(`plugins/${area}/skills`) : []
    assert.deepEqual(list(plugin.skills), skills.length > 0 ? ["./skills/"] : [], `${area} lists its skills folder when it has skills`)
    assert.equal(plugin.agents, undefined, "the agents/ folder of the plugin loads by default")
    assert.deepEqual(plugin.dependencies, ["core"])
    assert.ok(skills.length + agentFiles(`plugins/${area}/agents`).length > 0, `${area} has skills or agents`)
  }
})

test("no agent sits in the root agents/ folder, which the core manifest hides (#2317)", () => {
  assert.deepEqual(agentFiles("agents"), [])
})

test("each agent has a name and a description, which the main agent reads to choose it", () => {
  for (const plugin of readdirSync(join(ROOT, "plugins"))) {
    for (const file of agentFiles(`plugins/${plugin}/agents`)) {
      const path = `plugins/${plugin}/agents/${file}`
      const frontmatter = readFileSync(join(ROOT, path), "utf8").split(/^---$/m)[1] ?? ""
      for (const field of ["name", "description"]) assert.match(frontmatter, new RegExp(`^${field}: *\\S`, "m"), `${path} has ${field}`)
      assert.doesNotMatch(frontmatter, /^description: *[^"'>| ].*: /m, `${path} quotes a description with ": ", which is invalid YAML otherwise`)
    }
  }
})

test("the core loads the skills and agents of the plugins in LOADED_BY_CORE, and of no other area plugin, so no core name breaks", () => {
  for (const manifest of [".claude-plugin/plugin.json", ".cursor-plugin/plugin.json"]) {
    const core = json<Manifest>(manifest)
    assert.deepEqual(list(core.skills), ["./.agents/skills/", ...LOADED_BY_CORE.map((area) => `./plugins/${area}/skills/`), ...MOVED_FROM_CORE.map((path) => `./${path}/`)], manifest)
  }
  const core = json<Manifest>(".claude-plugin/plugin.json")
  const agents = ["core", ...LOADED_BY_CORE].flatMap((plugin) => agentFiles(`plugins/${plugin}/agents`).map((name) => `./plugins/${plugin}/agents/${name}`))
  assert.ok(agents.length > 0)
  assert.deepEqual(list(core.agents), agents, "Claude Code takes agent files, not folders")
})

test("a skill name lives in one folder only", () => {
  const names = [".agents/skills", ...readdirSync(join(ROOT, "plugins")).map((plugin) => `plugins/${plugin}/skills`)].filter((path) => existsSync(join(ROOT, path))).flatMap(folders)
  assert.deepEqual(names.filter((name, index) => names.indexOf(name) !== index), [])
})

test("the skills that moved from the core live in their plugin", () => {
  assert.deepEqual(MOVED_FROM_CORE.filter((path) => !existsSync(join(ROOT, path, "SKILL.md"))), [])
})

test("the voice plugin has the skills of the vocabulary and the tone of voice, and the core folder has none of them", () => {
  assert.deepEqual(folders("plugins/voice/skills").sort(), [
    "classificar-estado-do-termo",
    "consultar-vocabulario",
    "definir-vocabulario",
    "gravar-termos-no-vocabulario",
    "perfilar-tom-de-voz",
    "procurar-variacao-de-termo",
    "redigir-com-tom-de-voz",
    "validar-plano-de-vocabulario",
  ])
})

test("the engineering plugin has the skills of code, pull requests, and reviews, and the core does not load them (#884)", () => {
  const skills = folders("plugins/engineering/skills").sort()
  assert.deepEqual(skills, [
    "acompanhar-fila-de-revisao",
    "atender-revisao-de-pull-request",
    "atualizar-branch-do-pull-request",
    "avaliar-atualizacoes-de-dependencia",
    "classificar-melhoria-tecnica",
    "comparar-interface-com-o-design",
    "criar-commit",
    "criar-copia-de-trabalho",
    "criar-pull-request",
    "definir-issue-do-github",
    "definir-post-mortem",
    "escrever-codigo",
    "escrever-documento-do-repositorio",
    "escrever-teste",
    "escrever-texto-da-revisao",
    "fatiar-pull-request",
    "fechar-pull-request",
    "levantar-ambiente-do-repositorio",
    "levantar-contexto-do-pull-request",
    "limpar-copias-de-trabalho",
    "mesclar-pull-request",
    "pedir-revisao-de-pr-no-slack",
    "preparar-tarefa-do-pull-request",
    "procurar-pedido-de-revisao",
    "publicar-resposta-de-revisao",
    "publicar-revisao-de-codigo",
    "registrar-evidencia-visual",
    "registrar-resultados-da-validacao-na-tarefa",
    "testar-ponta-a-ponta",
    "validar-acessibilidade-da-interface",
  ])
  assert.deepEqual(folders(".agents/skills").filter((name) => skills.includes(name)), [])
  for (const manifest of [".claude-plugin/plugin.json", ".cursor-plugin/plugin.json"]) {
    assert.deepEqual(list(json<Manifest>(manifest).skills).filter((path) => path.includes("engineering")), [], manifest)
  }
})

test("the engineering plugin keeps the models that only its skills use", () => {
  for (const model of ["descricao-do-pr", "evidencia-visual-do-pr", "issue-do-github"]) {
    assert.ok(existsSync(join(ROOT, `plugins/engineering/assets/templates/${model}.md`)), model)
    assert.equal(existsSync(join(ROOT, `plugins/core/assets/templates/${model}.md`)), false, model)
  }
})

test("an agent file lives in one folder only", () => {
  const names = ["agents", ...readdirSync(join(ROOT, "plugins")).map((plugin) => `plugins/${plugin}/agents`)].flatMap(agentFiles)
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
