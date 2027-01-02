import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const ROOT = fileURLToPath(new URL("../../", import.meta.url))

/** Every area plugin and what it depends on. Each one holds skills, agents, or both, and the core loads none of them, so a project carries only the catalog it enables (#884). A plugin that writes in the voice of the brand in most of its work also depends on `voice`, and one that works through conversations depends on `messages`. */
const AREAS: Record<string, string[]> = {
  fashion: ["core", "data", "contacts"],
  finance: ["core", "data", "contacts"],
  retail: ["core", "data", "connections", "contacts"],
  travel: ["core", "calendar"],
  content: ["core", "voice", "data", "connections", "contacts"],
  opportunities: ["core", "messages", "calendar", "tasks", "data", "places", "contacts"],
  photos: ["core"],
  relationship: ["core", "voice", "messages", "data", "contacts"],
  home: ["core"],
  voice: ["core"],
  music: ["core", "data"],
  support: ["core", "data", "tasks"],
  legal: ["core", "contacts"],
  contacts: ["core", "data", "places"],
  connections: ["core"],
  places: ["core", "data"],
  data: ["core"],
  tasks: ["core", "calendar", "data"],
  production: ["core"],
  engineering: ["core", "tasks"],
  messages: ["core", "calendar", "tasks", "data", "contacts"],
  calendar: ["core"],
  meetings: ["core", "calendar", "tasks", "data", "contacts"],
  "skill-authoring": ["core"],
  purchases: ["core", "data", "contacts"],
}

type Manifest = { skills?: string | string[]; agents?: string | string[]; dependencies?: string[]; mcpServers?: object }
type Marketplace = { plugins: (Manifest & { name: string; source: string })[] }

const json = <T>(path: string): T => JSON.parse(readFileSync(join(ROOT, path), "utf8")) as T
const list = (value: string | string[] | undefined): string[] => (value === undefined ? [] : Array.isArray(value) ? value : [value])
const folders = (path: string): string[] =>
  readdirSync(join(ROOT, path), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(ROOT, path, entry.name, "SKILL.md")))
    .map((entry) => entry.name)

const agentFiles = (path: string): string[] =>
  existsSync(join(ROOT, path)) ? readdirSync(join(ROOT, path)).filter((name) => name.endsWith(".md")).sort() : []

test("the marketplace lists each area plugin with its skills, its agents, and what it depends on", () => {
  const { plugins } = json<Marketplace>(".claude-plugin/marketplace.json")
  assert.deepEqual(plugins.map(({ name }) => name).sort(), ["core", ...Object.keys(AREAS)].sort())
  for (const [area, dependencies] of Object.entries(AREAS)) {
    const plugin = plugins.find((entry) => entry.name === area)
    assert.ok(plugin, `${area} is in the marketplace`)
    assert.equal(plugin.source, `./plugins/${area}`)
    const skills = existsSync(join(ROOT, `plugins/${area}/skills`)) ? folders(`plugins/${area}/skills`) : []
    assert.deepEqual(list(plugin.skills), skills.length > 0 ? ["./skills/"] : [], `${area} lists its skills folder when it has skills`)
    assert.equal(plugin.agents, undefined, "the agents/ folder of the plugin loads by default")
    assert.deepEqual(plugin.dependencies, dependencies, area)
    assert.ok(skills.length + agentFiles(`plugins/${area}/agents`).length > 0, `${area} has skills or agents`)
  }
})

test("a schema that one plugin uses sits in that plugin (#884)", () => {
  assert.ok(existsSync(join(ROOT, "plugins/contacts/schemas/person-record.schema.json")))
  assert.ok(existsSync(join(ROOT, "plugins/messages/schemas/blocked-sender.schema.json")))
  assert.deepEqual(readdirSync(join(ROOT, "schemas")).sort(), ["skill-page.schema.json", "template-page.schema.json"])
})

test("no agent sits in the root agents/ folder, which the core would load (#2317)", () => {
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

test("the core sits in plugins/core/, and loads no skill, no agent, and no server (#884)", () => {
  assert.equal(existsSync(join(ROOT, ".agents/skills")), false)
  assert.equal(existsSync(join(ROOT, "plugins/core/skills")), false)
  assert.ok(existsSync(join(ROOT, "plugins/core/FEATURES.md")))
  for (const manifest of [".claude-plugin/plugin.json", ".cursor-plugin/plugin.json"]) {
    assert.equal(json<Manifest>(manifest).skills, undefined, `${manifest} lists plugins/core/skills/ once the core has a skill`)
  }
  const core = json<Manifest>(".claude-plugin/plugin.json")
  assert.deepEqual(agentFiles("plugins/core/agents"), [])
  assert.equal(core.agents, undefined)
  assert.equal(core.mcpServers, undefined)
})

/** The person may not have the plugin of a cited skill, so the text has to say where it comes from. A dependency is always installed, so it needs no mention. */
test("a skill, an agent, or a model that cites a skill of a plugin it does not depend on names that plugin", () => {
  const plugins = readdirSync(join(ROOT, "plugins")).filter((plugin) => existsSync(join(ROOT, "plugins", plugin, "skills")))
  const owner = new Map(plugins.flatMap((plugin) => folders(`plugins/${plugin}/skills`).map((name) => [name, plugin] as const)))
  const markdown = (path: string): string[] =>
    existsSync(join(ROOT, path)) ? readdirSync(join(ROOT, path)).filter((name) => name.endsWith(".md")).map((name) => `${path}/${name}`) : []
  const skillFiles = (path: string): string[] => (existsSync(join(ROOT, path)) ? folders(path).map((name) => `${path}/${name}/SKILL.md`) : [])
  const files = readdirSync(join(ROOT, "plugins")).flatMap((plugin) =>
    [...skillFiles(`plugins/${plugin}/skills`), ...markdown(`plugins/${plugin}/agents`), ...markdown(`plugins/${plugin}/assets/templates`)].map((path) => ({ path, plugin })),
  )
  const missing = files.flatMap(({ path, plugin }) => {
    const body = readFileSync(join(ROOT, path), "utf8").split(/^---$/m).slice(2).join("---")
    const cited = new Set([...body.matchAll(/`([a-z0-9-]+)`/g)].map((match) => owner.get(match[1] ?? "")))
    return [...cited]
      .filter((name) => name !== undefined && name !== plugin && !(AREAS[plugin] ?? []).includes(name) && !body.includes(`\`${name}\``))
      .map((name) => `${path} does not name ${name}`)
  })
  assert.deepEqual(missing, [])
})

test("a skill name lives in one folder only", () => {
  const names = readdirSync(join(ROOT, "plugins")).map((plugin) => `plugins/${plugin}/skills`).filter((path) => existsSync(join(ROOT, path))).flatMap(folders)
  assert.deepEqual(names.filter((name, index) => names.indexOf(name) !== index), [])
})

test("the voice plugin has the skills of the vocabulary, the names, the links, and the tone of voice, and the core folder has none of them", () => {
  assert.deepEqual(folders("plugins/voice/skills").sort(), [
    "classificar-estado-do-termo",
    "conferir-termo-de-outro-idioma",
    "consultar-vocabulario",
    "definir-grafia",
    "definir-referencia-cultural",
    "definir-vocabulario",
    "escrever-link",
    "gravar-termos-no-vocabulario",
    "perfilar-tom-de-voz",
    "procurar-variacao-de-termo",
    "redigir-com-tom-de-voz",
    "validar-plano-de-vocabulario",
  ])
})

test("the engineering plugin has the skills of code, pull requests, and reviews, and the core folder has none of them (#884)", () => {
  const skills = folders("plugins/engineering/skills").sort()
  assert.deepEqual(skills, [
    "acompanhar-fila-de-revisao",
    "atender-revisao-de-pull-request",
    "atualizar-branch-do-pull-request",
    "avaliar-atualizacoes-de-dependencia",
    "classificar-melhoria-tecnica",
    "comparar-interface-com-o-design",
    "comunicar-novidade-do-produto",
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
    "liberar-espaco-em-disco",
    "limpar-copias-de-trabalho",
    "mesclar-pull-request",
    "pedir-revisao-de-pr-no-slack",
    "preparar-tarefa-do-pull-request",
    "procurar-pedido-de-revisao",
    "publicar-resposta-de-revisao",
    "publicar-revisao-de-codigo",
    "registrar-evidencia-visual",
    "registrar-resultados-da-validacao-na-tarefa",
    "sincronizar-status-da-tarefa",
    "testar-ponta-a-ponta",
    "validar-acessibilidade-da-interface",
  ])
})

test("the skills of clothes, money, selling, and social profiles sit in the plugin of their area (#884)", () => {
  const moved: Record<string, string[]> = {
    fashion: ["acompanhar-producao-de-produto-fisico", "definir-aplicacao-textil", "definir-composicao-textil", "definir-estampa", "definir-tecido"],
    finance: ["atualizar-cadastro-fiscal", "definir-ativo-imobilizado", "definir-cartao", "definir-codigo-fiscal", "gerenciar-pedidos-de-delivery", "registrar-ciclo-do-ativo"],
    retail: ["registrar-preco-de-produto-fisico", "sincronizar-estoque-dos-canais"],
    content: ["analisar-perfil-social", "capturar-perfil-social"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = folders(`plugins/${plugin}/skills`)
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
  assert.ok(existsSync(join(ROOT, "plugins/content/assets/templates/perfil-social.md")), "only analisar-perfil-social uses this model")
})

test("the relationship plugin diagnoses the three funnels, each one with its own learning resources (#884)", () => {
  const path = join(ROOT, "plugins/relationship/skills/diagnosticar-funil")
  assert.ok(existsSync(path), "the skill sits in the plugin")
  const skill = readFileSync(join(path, "SKILL.md"), "utf8")
  for (const key of ["Recursos de aprendizado do funil", "Recursos do funil de venda ao cliente final", "Recursos do funil de experiência do cliente"]) {
    assert.ok(skill.includes(`"${key}": []`), key)
  }
  const { evals } = JSON.parse(readFileSync(join(path, "evals/evals.json"), "utf8")) as { evals: unknown[] }
  assert.ok(evals.length >= 3, "one case per funnel")
  assert.ok(existsSync(join(path, "features/diagnosticar-funil.feature")))
})

test("the messages plugin has the skills of WhatsApp, email, and Slack, with the models that only they use (#884)", () => {
  assert.deepEqual(folders("plugins/messages/skills").sort(), [
    "abordar-contato",
    "acompanhar-resposta-no-whatsapp",
    "acompanhar-retornos-pendentes",
    "anexar-arquivo-no-whatsapp",
    "bloquear-remetente-de-spam",
    "comparar-mensagem-enviada",
    "conferir-mensagem-contra-a-conversa",
    "corrigir-mensagem-enviada",
    "definir-filtro-de-email",
    "definir-idioma-da-conversa",
    "definir-janela-de-contato",
    "delegar-aviso-de-plataforma",
    "dividir-mensagem",
    "enviar-email",
    "enviar-mensagem-no-slack",
    "enviar-mensagem-no-whatsapp",
    "escolher-canal-de-resposta",
    "formatar-texto-no-navegador",
    "ler-anexo-da-conversa",
    "ler-conversa-no-whatsapp",
    "manter-contato-no-whatsapp",
    "organizar-emails",
    "procurar-email",
    "procurar-resposta-pronta",
    "rascunhar-pedido-de-suporte",
    "redigir-mensagem-para-uma-pessoa",
    "retomar-rascunho-pendente",
    "revisar-respostas-salvas",
    "rotular-conversa",
    "triar-conversas",
    "usar-whatsapp-web",
    "verificar-origem-do-link",
  ])
  for (const model of ["arvore-de-decisao-da-triagem", "passagem-de-turno-do-whatsapp", "rascunho-de-mensagem", "relatorio-de-conversas"]) {
    assert.ok(existsSync(join(ROOT, `plugins/messages/assets/templates/${model}.md`)), model)
    assert.equal(existsSync(join(ROOT, `plugins/core/assets/templates/${model}.md`)), false, model)
  }
})

test("six more skills sit in the plugin of their area (#884)", () => {
  const moved: Record<string, string[]> = {
    content: ["definir-link-rastreavel"],
    fashion: ["definir-cor"],
    photos: ["escolher-ferramentas-de-imagem"],
    engineering: ["sincronizar-status-da-tarefa"],
    music: ["definir-artista", "procurar-artista"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
  assert.ok(existsSync(join(ROOT, "plugins/engineering/assets/templates/relato-de-status-da-tarefa.md")), "relato-de-status-da-tarefa")
})

test("the purchases plugin has the skills from the requirement to the order (#884)", () => {
  const moved: Record<string, string[]> = {
    purchases: ["definir-requisito-de-compra", "pedir-cotacao-ao-fornecedor", "pesquisar-compra", "realizar-compra"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
  assert.ok(existsSync(join(ROOT, "plugins/purchases/assets/templates/briefing-de-especificacao-de-compra.md")), "briefing-de-especificacao-de-compra")
})

test("the skill-authoring plugin has the skills that write and test skills (#884)", () => {
  const moved: Record<string, string[]> = {
    "skill-authoring": ["criar-habilidade", "definir-arquivos-da-habilidade", "descrever-habilidade-ou-schema", "medir-habilidade", "migrar-habilidade-legada", "revisar-habilidade", "testar-habilidade"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
  assert.ok(existsSync(join(ROOT, "plugins/skill-authoring/assets/templates/tabela-de-migracao.md")), "tabela-de-migracao")
})

test("the meetings plugin has the skills of the record, the tasks, and the minutes of a meeting (#884)", () => {
  const moved: Record<string, string[]> = {
    meetings: ["definir-registro-de-reuniao", "extrair-tarefas-da-reuniao", "levantar-gravacoes-de-reunioes", "publicar-ata-de-reuniao"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
})

test("the reframing of product photos sits in retail and the search for a company number in finance (#884)", () => {
  const moved: Record<string, string[]> = {
    retail: ["enquadrar-foto-de-produto"],
    finance: ["procurar-cnpj"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
})

test("the calendar plugin has the skills of the calendar, the events, and the dates (#884)", () => {
  const moved: Record<string, string[]> = {
    calendar: ["convidar-para-evento", "definir-agenda", "definir-agenda-de-popstar", "definir-convidado", "definir-cronograma", "definir-data-significativa", "definir-jornada-de-producao", "definir-reserva", "definir-tipo-do-evento", "escrever-data", "procurar-agenda", "procurar-data-significativa", "revisar-uso-do-tempo", "sincronizar-cronograma"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
})

test("the tasks plugin has the skills of the task, the goals, and the priorities (#884)", () => {
  const moved: Record<string, string[]> = {
    tasks: ["auditar-tarefas", "concluir-tarefa", "definir-historia-de-usuario", "definir-medicao-de-metrica", "definir-okr", "definir-rotina", "definir-tarefa", "priorizar-itens", "procurar-tarefa"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
  assert.ok(existsSync(join(ROOT, "plugins/tasks/assets/templates/historia-de-usuario.md")), "historia-de-usuario")
})

test("the record of a decision sits in meetings and the ticket of an event in opportunities (#884)", () => {
  const moved: Record<string, string[]> = {
    meetings: ["formalizar-decisao"],
    opportunities: ["garantir-ingresso"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
})

test("the data plugin has the skills of records, files, and facts (#884)", () => {
  const moved: Record<string, string[]> = {
    data: ["anexar-arquivo", "anexar-arquivo-no-notion", "definir-fonte-de-dados", "identificar-duplicata", "levantar-fatos-na-fonte", "mesclar-registro", "reconhecer-imagem", "transcrever-audio-e-video"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
})

test("the labels of a conversation sit in messages, and engineering labels its pull requests on its own (#884)", () => {
  const moved: Record<string, string[]> = {
    messages: ["rotular-conversa"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
  for (const name of folders("plugins/engineering/skills")) {
    const text = readFileSync(join(ROOT, `plugins/engineering/skills/${name}/SKILL.md`), "utf8")
    assert.ok(!/rotular-(item|conversa)/.test(text), `${name} cites the skill that labels conversations`)
  }
})

test("the search for a data source sits in data, and looking before asking is a rule of every answer (#884)", () => {
  assert.ok(folders("plugins/data/skills").includes("procurar-fonte-de-dados"))
  for (const path of ["output-styles/responder-a-pessoa.md", "plugins/skill-authoring/assets/templates/agents-md.md"]) {
    assert.match(readFileSync(join(ROOT, path), "utf8"), /^#{2,3} Antes de perguntar à pessoa$/m, path)
  }
  const texts = readdirSync(join(ROOT, "plugins")).map((plugin) => `plugins/${plugin}/skills`)
    .filter((path) => existsSync(join(ROOT, path)))
    .flatMap((path) => folders(path).map((name) => `${path}/${name}/SKILL.md`))
  const citing = texts.filter((path) => (readFileSync(join(ROOT, path), "utf8").split(/^---$/m).slice(2).join("---")).includes("procurar-antes-de-perguntar"))
  assert.deepEqual(citing, [])
})

test("a text or a comment in Notion escapes the dollar sign and is read again after it is saved", () => {
  const style = readFileSync(join(ROOT, "output-styles/responder-a-pessoa.md"), "utf8")
  const rule = style.split(/^## /m).find((section) => section.startsWith("Texto e comentário no Notion\n")) ?? ""
  const duplicates = readFileSync(join(ROOT, "plugins/data/skills/identificar-duplicata/SKILL.md"), "utf8")
  const comments = duplicates.split("\n").find((line) => line.startsWith("Escape o cifrão")) ?? ""
  for (const [path, text] of Object.entries({ "responder-a-pessoa": rule, "identificar-duplicata": comments })) {
    assert.ok(text.includes("R\\$"), `${path} does not show the escaped dollar sign`)
    for (const checked of [/[Rr]eleia/, /texto completo/, /valores/, /menções/, /[Cc]orrija/]) assert.match(text, checked, path)
  }
  for (const tool of ["notion-get-comments", "notion-update-comment"]) {
    assert.match(duplicates, new RegExp(`^allowed-tools:.*notion:${tool}`, "m"))
  }
})

test("an answer that depends on the computer staying on checks the power source and warns about the battery", () => {
  const style = readFileSync(join(ROOT, "output-styles/responder-a-pessoa.md"), "utf8")
  const rule = style.split(/^## /m).find((section) => section.startsWith("Computador ligado\n")) ?? ""
  for (const checked of [/pmset -g batt/, /bateria/, /percentual/, /tomada/]) assert.match(rule, checked)
})

test("amounts of money sit in finance, links under suspicion and browser text in messages, and learning resources in opportunities (#884)", () => {
  const moved: Record<string, string[]> = {
    finance: ["escrever-valor-monetario"],
    messages: ["formatar-texto-no-navegador", "verificar-origem-do-link"],
    opportunities: ["definir-recurso-de-aprendizado"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
})

test("the places plugin has the skills of cities and venues, and engineering the product news and the disk space (#884)", () => {
  const moved: Record<string, string[]> = {
    places: ["definir-local-fisico", "definir-localidade-geografica"],
    engineering: ["comunicar-novidade-do-produto", "liberar-espaco-em-disco"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
})

test("the connections plugin has the skills of reaching a service and signing in to it (#884)", () => {
  const moved: Record<string, string[]> = {
    connections: ["contornar-falha-de-ferramenta", "usar-gerenciador-de-senhas"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
})

test("the output style and the project model keep the short rule for a tool that fails, without the connections plugin (#884)", () => {
  for (const file of ["output-styles/responder-a-pessoa.md", "plugins/skill-authoring/assets/templates/agents-md.md"]) {
    const text = readFileSync(join(ROOT, file), "utf8")
    assert.match(text, /Uma ferramenta (que falha ou falta|falhou ou falta)/, file)
    assert.match(text, /negativa de permissão/, file)
  }
})

test("a skill that uses an account open in the browser never switches it without a yes", () => {
  const capture = readFileSync(join(ROOT, "plugins/content/skills/capturar-perfil-social/SKILL.md"), "utf8")
  assert.doesNotMatch(capture, /está na lista, troque para ela/)
  assert.match(capture, /peça o sim para trocar/)
  const collect = readFileSync(join(ROOT, "plugins/content/skills/coletar-interacoes-do-instagram/SKILL.md"), "utf8")
  assert.doesNotMatch(collect, /como a pessoal, troque pela regra/)
  const passwords = readFileSync(join(ROOT, "plugins/connections/skills/usar-gerenciador-de-senhas/SKILL.md"), "utf8")
  const rule = passwords.split(/^### Passo 6$/m)[1]?.split(/^## /m)[0] ?? ""
  for (const part of [/qual conta está aberta/, /pare ali/, /pede o sim antes/, /permissão da dona/, /volte à conta/]) assert.match(rule, part)
})

test("the output style and the project model say when to learn from a run, for every skill (#887)", () => {
  for (const file of ["output-styles/responder-a-pessoa.md", "plugins/skill-authoring/assets/templates/agents-md.md"]) {
    const text = readFileSync(join(ROOT, file), "utf8")
    const section = text.split(/^## Depois de uma habilidade$/m)[1]?.split(/^## /m)[0] ?? ""
    assert.match(section, /`Modo de aprendizado`/, file)
    assert.match(section, /`evoluir-habilidade`/, file)
    assert.match(text, /^\s*"Modo de aprendizado": "perguntar"$/m, file)
  }
  const instructions = readFileSync(join(ROOT, "AGENTS.md"), "utf8").split(/^---$/m)[1] ?? ""
  assert.match(instructions, /^ {6}"Modo de aprendizado": "perguntar"$/m, "the core sets it once, in Global")
})

test("no skill repeats when to learn from a run, which the output style says once (#888)", () => {
  const texts = readdirSync(join(ROOT, "plugins")).map((plugin) => `plugins/${plugin}/skills`)
    .filter((path) => existsSync(join(ROOT, path)))
    .flatMap((path) => folders(path).map((name) => `${path}/${name}/SKILL.md`))
    .filter((path) => !path.includes("/evoluir-habilidade/"))
  assert.deepEqual(texts.filter((path) => readFileSync(join(ROOT, path), "utf8").includes("Modo de aprendizado")), [])
  const model = readdirSync(join(ROOT, "plugins")).map((plugin) => join(ROOT, `plugins/${plugin}/assets/templates/skill-md.md`)).find(existsSync)
  assert.ok(model)
  assert.doesNotMatch(readFileSync(model, "utf8"), /Modo de aprendizado/)
})

test("the skill-authoring plugin has the skill that changes a skill, and the core has no skill (#890)", () => {
  assert.ok(folders("plugins/skill-authoring/skills").includes("evoluir-habilidade"))
  assert.ok(existsSync(join(ROOT, "plugins/skill-authoring/assets/templates/skill-md.md")), "skill-md")
  assert.equal(existsSync(join(ROOT, "plugins/core/assets/templates/skill-md.md")), false)
  for (const file of ["output-styles/responder-a-pessoa.md", "plugins/skill-authoring/assets/templates/agents-md.md"]) {
    const section = readFileSync(join(ROOT, file), "utf8").split(/^## Depois de uma habilidade$/m)[1]?.split(/^## /m)[0] ?? ""
    assert.match(section, /plugin `skill-authoring`/, `${file} says where the skill comes from`)
  }
})

test("the contacts plugin has the skills of companies, people, and what was agreed with them (#884)", () => {
  const moved: Record<string, string[]> = {
    contacts: ["definir-empresa", "definir-negociacao", "definir-perfil-social", "definir-pessoa", "mencionar-pessoa"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
})

test("the skill-authoring plugin has the skills that start a harness, with the model of the project instructions (#884)", () => {
  const moved: Record<string, string[]> = {
    "skill-authoring": ["configurar-harness-de-negocio", "definir-instrucoes-do-projeto"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
  assert.ok(existsSync(join(ROOT, "plugins/skill-authoring/assets/templates/agents-md.md")), "agents-md")
})

test("the example of a business harness lists and enables skill-authoring, which its runbook uses (#884)", () => {
  const read = (path: string) => JSON.parse(readFileSync(join(ROOT, "examples/business-harness", path), "utf8"))
  const plugin = read(".claude-plugin/marketplace.json").plugins.find((item: { name: string }) => item.name === "skill-authoring")
  assert.equal(plugin?.source.path, "plugins/skill-authoring")
  assert.deepEqual(plugin.dependencies, ["core"])
  assert.equal(read(".claude/settings.json").enabledPlugins["skill-authoring@example"], true)
})

test("the legal plugin has the skill and the agents of contracts and trademarks, and finance issues the official documents (#884)", () => {
  const moved: Record<string, string[]> = {
    legal: ["definir-contrato"],
    finance: ["emitir-documento-oficial"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
  }
})

test("the support plugin has the skills that investigate a problem and write the article that answers it (#884)", () => {
  const moved: Record<string, string[]> = {
    support: ["capturar-tela-de-passo-a-passo", "definir-artigo-da-base-de-conhecimento", "investigar-problema"],
  }
  for (const [plugin, names] of Object.entries(moved)) {
    const skills = existsSync(join(ROOT, `plugins/${plugin}/skills`)) ? folders(`plugins/${plugin}/skills`) : []
    assert.deepEqual(names.filter((name) => !skills.includes(name)), [], plugin)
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

test("each plugin lists its skills in the FEATURES.md at its root (#2029)", () => {
  for (const plugin of readdirSync(join(ROOT, "plugins"))) {
    if (!existsSync(join(ROOT, "plugins", plugin, "skills"))) continue
    const skills = folders(`plugins/${plugin}/skills`).sort()
    assert.deepEqual(entries(`plugins/${plugin}/FEATURES.md`).sort(), skills, `plugins/${plugin}/FEATURES.md`)
  }
})

const agentSkills = (path: string): string[] => {
  const frontmatter = readFileSync(join(ROOT, path), "utf8").split(/^---$/m)[1] ?? ""
  const block = (frontmatter.split(/^skills:\s*$/m)[1] ?? "").split(/^\S/m)[0] ?? ""
  return [...block.matchAll(/^\s+-\s+(\S+)\s*$/gm)].map((match) => match[1] ?? "")
}

test("each agent of a plugin lists only skills that exist in the core or in a plugin", () => {
  const skills = readdirSync(join(ROOT, "plugins")).map((plugin) => `plugins/${plugin}/skills`)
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

test("the voice plugin has the agent of cultural references, loaded from its own agents folder (#884)", () => {
  assert.ok(agentFiles("plugins/voice/agents").includes("curadoria-de-referencias-culturais.md"))
  assert.ok(agentSkills("plugins/voice/agents/curadoria-de-referencias-culturais.md").includes("escrever-link"))
})

test("the legal plugin has the agents of the law and of trademarks, and no skill looks for them in the core (#884)", () => {
  assert.deepEqual(agentFiles("plugins/legal/agents").sort(), ["assessoria-juridica.md", "propriedade-industrial.md"])
  assert.ok(agentSkills("plugins/legal/agents/assessoria-juridica.md").includes("definir-contrato"))
  const core = agentFiles("plugins/core/agents").map((name) => `core:${name.replace(".md", "")}`)
  const cited = readdirSync(join(ROOT, "plugins"))
    .filter((plugin) => existsSync(join(ROOT, `plugins/${plugin}/skills`)))
    .flatMap((plugin) => folders(`plugins/${plugin}/skills`).map((name) => `plugins/${plugin}/skills/${name}/SKILL.md`))
    .flatMap((path) => [...readFileSync(join(ROOT, path), "utf8").matchAll(/^"Agente[^"]*": "(core:[a-z-]+)"$/gm)].map((match) => match[1] ?? ""))
  assert.deepEqual(cited.filter((name) => !core.includes(name)), [])
})

test("the agent of metrics sits in data, and the agent of projects sits in tasks (#884)", () => {
  assert.ok(agentFiles("plugins/data/agents").includes("analista-de-bi.md"))
  assert.ok(agentFiles("plugins/tasks/agents").includes("gestao-de-projeto.md"))
})

test("the relationship plugin has the community and customer experience agents", () => {
  assert.ok(existsSync(join(ROOT, "plugins/relationship/agents/gestao-de-comunidade.md")))
  assert.ok(agentSkills("plugins/relationship/agents/analista-de-experiencia-do-cliente.md").includes("definir-feedback-de-cliente"))
})

test("the community agent loads the skills of its responsibilities (#2373)", () => {
  const skills = agentSkills("plugins/relationship/agents/gestao-de-comunidade.md")
  assert.deepEqual(
    ["criar-enquete", "coletar-interacoes-do-instagram", "definir-feedback-de-cliente", "responder-comentario"].filter((name) => !skills.includes(name)),
    [],
  )
})

test("a skill cites an agent by the plugin that has it (#2373)", () => {
  const plugins = readdirSync(join(ROOT, "plugins"))
  const agents = plugins.flatMap((plugin) => existsSync(join(ROOT, `plugins/${plugin}/agents`))
    ? agentFiles(`plugins/${plugin}/agents`).map((name) => `${plugin}:${name.replace(".md", "")}`) : [])
  const skills = plugins.flatMap((plugin) => existsSync(join(ROOT, `plugins/${plugin}/skills`))
    ? folders(`plugins/${plugin}/skills`).map((name) => `${plugin}:${name}`) : [])
  const cited = plugins.filter((plugin) => existsSync(join(ROOT, `plugins/${plugin}/skills`)))
    .flatMap((plugin) => folders(`plugins/${plugin}/skills`).map((name) => `plugins/${plugin}/skills/${name}/SKILL.md`))
    .flatMap((path) => [...readFileSync(join(ROOT, path), "utf8").matchAll(/`([a-z-]+):([a-z-]+)`/g)])
    .filter((match) => plugins.includes(match[1] ?? ""))
    .map((match) => `${match[1]}:${match[2]}`)
  assert.deepEqual(cited.filter((name) => !agents.includes(name) && !skills.includes(name)), [])
})

test("a script that only area skills use sits in its plugin, and the test commands reach it (#884)", () => {
  const scripts: Record<string, string> = {
    "frame-product-photo": "plugins/retail/skills/enquadrar-foto-de-produto/scripts/test_frame_product_photo.py",
    "cnpj-search": "plugins/finance/skills/procurar-cnpj/scripts/cnpj_search.test.js",
    "mercado-pago-balance": "plugins/finance/skills/revisar-financas/scripts/mercado-pago.test.ts",
    "nfe-summary": "plugins/finance/skills/completar-despesa-de-compra/scripts/test_nfe_summary.py",
    "google-flow": "plugins/photos/skills/gerar-imagem-com-ia/scripts/google_flow.test.js",
    "contact-sheet": "plugins/photos/scripts/contact-sheet/test_contact_sheet.py",
    weekday: "plugins/calendar/skills/escrever-data/scripts/test_weekday.py",
    "receive-files": "plugins/photos/scripts/receive-files/test_receive_files.py",
  }
  for (const [name, path] of Object.entries(scripts)) {
    assert.ok(existsSync(join(ROOT, path)), path)
    assert.ok(!existsSync(join(ROOT, "scripts", name)), name)
  }
  const nodeTests = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).scripts.test
  assert.match(nodeTests, /plugins\/\*\/skills\/\*\/scripts\/\*\.test\.ts/)
  assert.match(readFileSync(join(ROOT, ".github/workflows/ci.yml"), "utf8"), /plugins\/\*\/scripts\/\*\/test_\*\.py/)
})

test("the core keeps no .agents folder, and each of its scripts sits with what runs it (ADR 0071)", () => {
  assert.ok(!existsSync(join(ROOT, ".agents")), ".agents is the folder of a business harness")
  const inside = (path: string) =>
    readdirSync(join(ROOT, path), { withFileTypes: true })
      .filter((entry) => entry.isDirectory() && entry.name !== "__pycache__")
      .map((entry) => entry.name)
      .sort()
  assert.deepEqual(inside("scripts"), [
    "check-file-tree",
    "check-models",
    "core-pins",
    "plugin-manifests",
    "project-parameters",
    "reinstall-dependencies",
    "skill-folder-icon",
    "test-temp-folder",
  ])
  assert.deepEqual(inside("plugins/skill-authoring/scripts"), ["check-skill", "skill-graph"])
  assert.deepEqual(inside("plugins/fashion/scripts"), ["find-duplicate-media", "notion-upload", "read-photo"])
  assert.deepEqual(inside("plugins/retail/scripts"), ["sales-channels"])
  assert.deepEqual(inside(".github/scripts"), ["sync-notion-pages"])
  assert.ok(existsSync(join(ROOT, ".github/scripts/comment-report.py")), "only the check-skill action runs it")
  for (const script of readdirSync(join(ROOT, ".github/scripts")).filter((file) => /^(?!test_).*\.(sh|py)$/.test(file))) {
    const tests = `.github/scripts/test_${script.replace(/\.(sh|py)$/, "").replaceAll("-", "_")}.py`
    assert.ok(existsSync(join(ROOT, tests)), tests)
  }
})

test("the test commands reach every folder of scripts", () => {
  const nodeTests = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).scripts.test
  for (const glob of ["scripts/**/*.test.ts", ".github/scripts/**/*.test.ts", "plugins/*/scripts/*/*.test.js"]) {
    assert.ok(nodeTests.includes(`"${glob}"`), glob)
  }
  const ci = readFileSync(join(ROOT, ".github/workflows/ci.yml"), "utf8")
  for (const glob of [" scripts/*/test_*.py", " .github/scripts/test_*.py"]) assert.ok(ci.includes(glob), glob)
})

test("the checker and the graph installed with their plugin run from the core beside it", () => {
  const cache = mkdtempSync(join(tmpdir(), "plugin-cache-"))
  try {
    const plugin = join(cache, "skill-authoring", "1.0.0")
    cpSync(join(ROOT, "plugins/skill-authoring/scripts"), join(plugin, "scripts"), { recursive: true })
    for (const version of ["1.9.0", "1.10.0"]) {
      for (const [folder, file] of [["check-skill", "run-check.sh"], ["skill-graph", "run-graph.sh"]] as const) {
        const target = join(cache, "core", version, "plugins/skill-authoring/scripts", folder)
        mkdirSync(target, { recursive: true })
        writeFileSync(join(target, file), `#!/bin/sh\necho "${version} $*"\n`, { mode: 0o755 })
      }
    }
    for (const script of ["check-skill/run-check.sh", "skill-graph/run-graph.sh"]) {
      const result = spawnSync(join(plugin, "scripts", script), ["AGENTS.md"], { encoding: "utf8" })
      assert.equal(result.stdout.trim(), "1.10.0 AGENTS.md", result.stderr)
    }
    rmSync(join(cache, "core"), { recursive: true })
    const alone = spawnSync(join(plugin, "scripts", "check-skill/run-check.sh"), [], { encoding: "utf8" })
    assert.equal(alone.status, 2)
    assert.match(alone.stderr, /core harness not found/)
  } finally {
    rmSync(cache, { recursive: true })
  }
})

test("no Python script finds a folder by a counted number of levels, which a move breaks", () => {
  const counted = spawnSync("git", ["grep", "-nE", "parents\\[[0-9]+\\]", "--", "*.py"], { cwd: ROOT, encoding: "utf8" })
  assert.equal(counted.stdout, "")
})

test("no skill or document sends a script to .agents/scripts, besides the history and the migration (ADR 0071)", () => {
  const history = [":!CHANGELOG.md", ":!docs/adr", ":!docs/runbooks/migrate-to-2.md", ":!scripts/plugin-manifests/area-plugins.test.ts"]
  const cited = spawnSync("git", ["grep", "-nF", ".agents/scripts", "--", ".", ...history], { cwd: ROOT, encoding: "utf8" })
  assert.equal(cited.stdout, "")
})
