---
locale: en
---

# Features

## Features

Each plugin under `plugins/` keeps its own `FEATURES.md`, with its skills, and its own `README.md`, with how they relate, at its root, such as `plugins/finance/FEATURES.md` and `plugins/finance/README.md`.

### core
- **Stability**: experimental
- **Description**: Plugin with the rules of every answer and the checks that every project shares, for Claude Code, Codex, and Cursor
- **Properties**:
  - Manifest at `.claude-plugin/plugin.json`, listed in `.claude-plugin/marketplace.json` with source `.`. Claude Code and Codex read both files
  - Cursor reads `.cursor-plugin/plugin.json`, which repeats the shared fields of `.claude-plugin/plugin.json`. Release Please bumps `version` in both
  - Has no skill, so its manifests list none. One that serves every project, and no area, goes into `plugins/core/skills/`, after its audit, as ADR 0070 decides
  - Has no agent. One that serves every project goes into `plugins/core/agents/`, listed in `plugin.json`, as ADR 0067 decides
  - Loads no area plugin, and starts no server, as ADR 0046 decides. A project enables each area plugin it uses, and `docs/runbooks/migrate-to-2.md` has the new names
  - A skill, an agent, or a model that cites a skill of a plugin it does not depend on names that plugin and says what to do without it. A test checks the name
  - Output styles come from `output-styles/`, the default folder of a Claude Code plugin. `responder-a-pessoa` holds the rules for every answer to the person, so they apply to every response instead of waiting for a skill to trigger. One of them is to look in the sources before asking the person, which the `agents-md` model repeats in short for Cursor and Codex, as ADR 0059 decides. Another is to check the power source, with `pmset -g batt` on macOS, whenever the work depends on the person's computer staying on, and to warn them when it is on battery. Another is to escape a literal dollar sign in any Notion text, as in `R\$ 30,00`, and to reread each comment after saving it, checking the whole text, the values, and the mentions. A project picks it with `"outputStyle": "core:responder-a-pessoa"` in its `.claude/settings.json`, since Claude Code prefixes a plugin's output style with the plugin name, and the Notion sync appends it to the project instructions page, as ADR 0033 decides
  - The same style and the `agents-md` model say when to learn from a run, for every skill, with `Modo de aprendizado` in `Global`, as ADR 0068 decides
  - A business marketplace lists it with a `url` source, `https://github.com/jimmyandrade/harness.git` pinned to a tag, because Codex skips a `github` source. Cursor cannot list it from another repository, so a team imports this repository as its own Cursor marketplace, which follows the default branch. A personal entry under Your Marketplaces does not follow later commits. Grok Bot does not load the plugin. The steps are in `docs/runbooks/cursor.md`, and the stale install is in `TROUBLESHOOTING.md`
  - `Forma do harness` is `repositório próprio`, `repositório existente`, or `próprio e repositórios`. The role of the open repository is `harness` or `projeto`. `global` uses this plugin as the single install and adds no files to that repository. A project role in `próprio e repositórios` installs the business harness and the core. `INSTALL.md` explains how that differs from the glossary and the skills folder
- **Test Criteria**:
  - [ ] Adding a business marketplace installs that plugin and `core`, in Claude Code and in Codex
  - [ ] Importing a business repository and this repository as Cursor team marketplaces installs both plugins

### finance and retail
- **Stability**: experimental
- **Description**: Area plugins with the skills and agents of the money of a business (`finance`) and of selling (`retail`), as the first step of #884
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with sources `./plugins/finance` and `./plugins/retail`, `strict: false`, skills from `./skills/`, and its dependencies. Neither has its own `plugin.json`, because the plugin sync of a claude.ai organization rejects a nested one
  - Agents load from the default `agents/` folder of each plugin
  - Each one keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
  - Finance holds entries, accounts, obligations, reconciliation, cash flow, statements, closing, and official certificates. Retail holds sales, customers, stock, prices, store publishing, store policies, and the displays and stand funnel of physical contact points. A skill that serves both, such as `pesquisar-compra`, stays in the core
  - ADR 0047 moved into them the skills of cards, fixed assets, tax codes, food delivery orders, prices, and stock in the channels
  - A Cursor project links the `skills/` folder of each plugin it uses, as `docs/runbooks/cursor.md` shows
- **Test Criteria**:
  - [x] The marketplace lists both plugins with the core as dependency
  - [x] A skill name and an agent file live in one folder only

### content
- **Stability**: experimental
- **Description**: Area plugin with the skills and agents of brand content: copywriting, post captions, carousels, Reels, video scripts, content ideas and calendar, campaigns, comments on posts, analysis of social profiles, and visibility in search and AI answers
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/content`, `strict: false`, skills from `./skills/`, and its dependencies
  - Holds the agents `copywriter`, `roteirista`, `especialista-de-seo-geo`, `estrategista-de-redes-sociais`, `gestao-de-redes-sociais` and `gestao-de-trafego`
  - The vocabulary and the tone of voice are in the `voice` plugin, as ADR 0044 decides, and the message skills are in `messages`, as ADR 0048 decides
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name and an agent file live in one folder only

### voice
- **Stability**: experimental
- **Description**: Area plugin with the skills of how a brand or a person writes: the vocabulary, the tone profile, the text written in that tone, the spelling of names, links, and cultural references
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/voice`, `strict: false`, skills from `./skills/`, and its dependencies
  - Has the `curadoria-de-referencias-culturais` agent, as ADR 0060 decides
  - Holds the vocabulary server, as ADR 0044 decides, and is the only plugin that starts it, as ADR 0046 decides
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### photos
- **Stability**: experimental
- **Description**: Area plugin that finds, brings, and prepares photos and images, with a Google Photos MCP server
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/photos`, `strict: false`, skills from `./skills/`, the `google-photos` server, and its dependencies. It has the `assistente-de-fotografia` and `hairstylist` agents
  - The server comes only with this plugin, as ADR 0037 decides. Its setup is in `plugins/photos/mcp/google-photos/README.md`
- **Test Criteria**:
  - [x] The marketplace lists the plugin with its server and the core as dependency but not its server

### travel
- **Stability**: experimental
- **Description**: Area plugin with the skills of trips: lodging quotes and stays, trips, vehicles, travel time, and fuel prices (#2083)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/travel`, `strict: false`, skills from `./skills/`, and its dependencies. It has the `coordenacao-de-viagens` agent
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
  - The lodging output models live in `plugins/travel/assets/templates/`, as ADR 0041 decides, and `garantir-ingresso` is in `opportunities`, since it also serves events outside a trip
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### opportunities
- **Stability**: experimental
- **Description**: Area plugin with the skills of opportunities: fairs, public calls, events, applications, and the physical contact points that come from them (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/opportunities`, `strict: false`, skills from `./skills/`, and its dependencies. It has the `desenvolvimento-de-negocios` and `producao-cultural` agents
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
  - `definir-pagamento-da-inscricao` stays in `finance`
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### connections
- **Stability**: experimental
- **Description**: Area plugin with the skills to reach a service and sign in to it (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/connections`, `strict: false`, skills from `./skills/`, and the core as dependency
  - Depends only on the core, so any plugin can depend on it without a cycle, and `content` and `retail` do
  - Holds how to use the connections, and no MCP server: each server stays in the plugin of its area, as `google-photos` in `photos`
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### contacts
- **Stability**: experimental
- **Description**: Area plugin with the skills of companies, people, their social profiles, and negotiations (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/contacts`, `strict: false`, skills from `./skills/`, and the core as dependency
  - Depends on `data` and `places`, and the plugins that record a company or a person in more than one skill depend on it
  - Does not depend on `voice`, so a project does not start the vocabulary server to keep a contact
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### legal
- **Stability**: experimental
- **Description**: Area plugin with the skill of contracts and the agents of legal opinions and trademarks (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/legal`, `strict: false`, skills from `./skills/`, and the core as dependency
  - Has the agents `assessoria-juridica` and `propriedade-industrial`, as ADR 0066 decides
  - Depends on `contacts`, because the parties of a contract come from the lists of companies and people
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### places
- **Stability**: experimental
- **Description**: Area plugin with the skills of countries, states, cities, and venues (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/places`, `strict: false`, skills from `./skills/`, and the core as dependency
  - Depends on `data`, and `contacts` and `opportunities` depend on it
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### data
- **Stability**: experimental
- **Description**: Area plugin with the skills of records, data sources, attachments, and the text of images, audio, and video (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/data`, `strict: false`, skills from `./skills/`, and its dependencies
  - Depends only on the core, so any plugin can depend on it without a cycle
  - Has the `estrategista-de-dados` agent, as ADR 0067 decides
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### support
- **Stability**: experimental
- **Description**: Area plugin with the skills that investigate a problem, write the article that answers it, and capture its screenshots (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/support`, `strict: false`, skills from `./skills/`, and the core as dependency
  - Depends on `data` and `tasks`, because an investigation reads facts at the source and keeps what it finds in a task
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### tasks
- **Stability**: experimental
- **Description**: Area plugin with the skills of the task, the goals it comes from, and what goes first (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/tasks`, `strict: false`, skills from `./skills/`, and its dependencies
  - Depends on `calendar` too, because `definir-tarefa` writes each deadline with `escrever-data`
  - `engineering`, `meetings`, `messages`, `opportunities`, and `support` depend on it
  - Has the `gestao-de-projeto` agent, as ADR 0067 decides
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### calendar
- **Stability**: experimental
- **Description**: Area plugin with the skills of the calendar, its events, and its dates (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/calendar`, `strict: false`, skills from `./skills/`, and its dependencies
  - `meetings`, `messages`, `opportunities`, and `travel` depend on it
  - `weekday.py` computes the weekday for `escrever-data`
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### meetings
- **Stability**: experimental
- **Description**: Area plugin with the skills of the record, the tasks, and the minutes of a meeting, and of decisions (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/meetings`, `strict: false`, skills from `./skills/`, and its dependencies
  - The event of the meeting stays with `definir-agenda`, of `calendar`, and the transcription with `transcrever-audio-e-video`, of `data`
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### skill-authoring
- **Stability**: experimental
- **Description**: Plugin with the skills that create, describe, review, test, measure, and migrate skills, and the ones that start a harness (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/skill-authoring`, `strict: false`, skills from `./skills/`, and its dependencies
  - `evoluir-habilidade` records the lesson of any skill, when the output style or the project instructions ask for it. Without this plugin, the agent only says what the lesson was
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### purchases
- **Stability**: experimental
- **Description**: Area plugin with the skills of buying, from the requirement to the order (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/purchases`, `strict: false`, skills from `./skills/`, and its dependencies
  - What was paid is recorded by `finance`, and what arrives in stock by `retail`
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### messages
- **Stability**: experimental
- **Description**: Area plugin with the skills of WhatsApp, email, and Slack (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/messages`, `strict: false`, skills from `./skills/`, and its dependencies
  - `opportunities` and `relationship` depend on it, as ADR 0048 decides, and the other plugins say what to do without it
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### relationship
- **Stability**: experimental
- **Description**: Area plugin with the skills and agents of the relationship with customers and community (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/relationship`, `strict: false`, skills from `./skills/`, and its dependencies
  - Has the `gestao-de-comunidade` and `analista-de-experiencia-do-cliente` agents
  - The `gestao-de-comunidade` agent loads the skills of its responsibilities, and says what to do without the `content` plugin
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
  - The skills that write and send messages are in `messages`, which it depends on, as ADR 0048 decides
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### home
- **Stability**: experimental
- **Description**: Area plugin with the skills of the home of a person, starting with the occurrences on the condominium portal
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/home`, `strict: false`, skills from `./skills/`, and its dependencies. It has no agents
  - Keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
  - The bills of a home, such as rent and internet, stay in `finance`, with `definir-obrigacao-financeira` and `lancar-despesa-pessoal`, and the lodging of a trip stays in `travel`
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency
  - [x] A skill name lives in one folder only

### music and production
- **Stability**: experimental
- **Description**: Area plugins for music work (`music`) and for producing a show, an event, a shoot, or another cultural project (`production`) (#2317)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with sources `./plugins/music` and `./plugins/production`, `strict: false`, skills from `./skills/`, and its dependencies
  - `music` has `definir-artista`, `procurar-artista`, `definir-fonograma`, and `definir-obra-musical`, and `production` has `abrir-vendas-na-tiqueteira` and `definir-lote-de-ingresso`. `garantir-ingresso` is in `opportunities`, as ADR 0056 says
  - Each one keeps its skill entries in the `FEATURES.md` at its root and the graph of its skills in the `README.md` there
  - The music agent `booker` sells shows. A stand at a fashion fair goes to `desenvolvimento-de-negocios`, in `opportunities`. The production agent `contratante-de-show` hires a show for an event
- **Test Criteria**:
  - [x] The marketplace lists both plugins with the core as dependency
  - [x] Every agent file has a name and a description, and none is in the root `agents/` folder

### engineering
- **Stability**: experimental
- **Description**: Area plugin with the skills to write software in a repository: commits, code, tests, issues, pull requests, code review, repository documents, visual evidence, accessibility, post-mortems, the news of a product, and disk space (#884)
- **Properties**:
  - Listed in `.claude-plugin/marketplace.json` with source `./plugins/engineering`, `strict: false`, skills from `./skills/`, and its dependencies. It has no agents
  - `core:criar-commit` is now `engineering:criar-commit`, and a project that writes code enables the plugin. ADR 0045 says why, and `docs/runbooks/migrate-to-2.md` how
  - Keeps its skill entries in the `FEATURES.md` at its root, the graph of its skills in the `README.md` there, and the output models that only its skills use in `assets/templates/`
- **Test Criteria**:
  - [x] The marketplace lists the plugin with the core as dependency, and no core manifest lists its folder
  - [x] A skill name lives in one folder only
  - [ ] Installing the plugin next to the core shows its skills as `engineering:<name>`

### vocabulary
- **Stability**: experimental
- **Description**: Engine that reads and writes the glossary of a project, with a command line and an MCP server
- **Properties**:
  - Code in `plugins/voice/mcp/vocabulary/`, in the `voice` plugin, the only one that starts the server. The code is built by `npm run build` into `vocabulary/dist/`, which the `prepare` script runs on install
  - A project installs the core with `npm install --save-dev github:jimmyandrade/harness` and runs `node node_modules/harness/vocabulary/dist/cli.js` and `node node_modules/harness/vocabulary/dist/mcp/index.js`
  - Reads and writes one UTF-8 JSON file per language in the project. This repository ships no glossary and no brand name
  - The skills `definir-vocabulario`, `classificar-estado-do-termo`, `validar-plano-de-vocabulario`, `gravar-termos-no-vocabulario`, `procurar-variacao-de-termo`, `redigir-com-tom-de-voz` and `perfilar-tom-de-voz` use it. Their entries are in `plugins/voice/FEATURES.md`
  - Decisions about the engine are in `vocabulary/docs/adr/`, and the host runbooks are in `vocabulary/docs/runbooks/`
- **Test Criteria**:
  - [x] `npm test` runs the vocabulary tests with the script tests
  - [x] `npm run build` compiles the engine into `vocabulary/dist/`

### core-pins
- **Stability**: experimental
- **Description**: Keep every pin of the core harness in a repository on the same tag, so a manual bump cannot leave one behind
- **Properties**:
  - Script `scripts/core-pins/core-pins.py`, run by `run-check.sh` on commit and in the `check-skill` action
  - Reads the pins the Renovate preset moves: the `harness` dependency in `package.json` and `package-lock.json`, each `jimmyandrade/harness/...@<tag>` in `.github/workflows/`, and a `github` or `url` source of the core with a `ref` in `.claude-plugin/marketplace.json` and `.claude/settings.json`
  - The pin in `package.json` is the reference. A pin on another tag fails at its line, and in GitHub Actions the pull request shows it inline
  - A repository without pins, such as this one, passes
- **Test Criteria**:
  - [x] Every kind of pin is found at its line, and a commit in the lockfile is not a pin
  - [x] Matching pins pass, and each pin on another tag fails at its line
  - [x] In GitHub Actions each finding is an `::error` annotation with the file and the line
  - [x] This repository and `examples/business-harness/` pass

### plugin-manifests
- **Stability**: experimental
- **Description**: Keep the plugin manifests of a repository in agreement, so Claude Code, Codex, and Cursor install the same plugin
- **Properties**:
  - Script `scripts/plugin-manifests/plugin-manifests.py`, run by `run-check.sh` on commit and in the `check-skill` action
  - `.claude-plugin/` is the source of truth. The check fails when `.cursor-plugin/plugin.json` differs from `.claude-plugin/plugin.json` in `name`, `version`, `description`, `author`, `homepage`, `repository`, `license`, `keywords`, or `skills`, or exists without it
  - It fails when a plugin source in `.claude-plugin/marketplace.json` is one that Codex skips, such as `github`
  - It fails when a `.claude-plugin/plugin.json` sits below the root, outside `node_modules` and `.git`, because the plugin sync of a claude.ai organization rejects the plugin. The business example keeps its plugin as `.claude-plugin/plugin.example.json`, and the runbook renames it
  - Each error points at the line of the field or plugin it is about, and in GitHub Actions the pull request shows it inline
- **Test Criteria**:
  - [x] Matching manifests pass, and a different or missing shared field fails
  - [x] A `github` plugin source fails, and a `./` path or a `url` source passes
  - [x] A nested `.claude-plugin/plugin.json` fails, and one in `node_modules` passes
  - [x] This repository and `examples/business-harness/`, as the runbook leaves it after the copy, pass

### renovate-preset
- **Stability**: experimental
- **Description**: Renovate preset that keeps a repository and its pins of the core harness current
- **Properties**:
  - Preset at `default.json`, extended as `github>jimmyandrade/harness`
  - Groups every pin of the core harness, in workflows, `package.json`, `.claude-plugin/marketplace.json`, and `.claude/settings.json` into one `core harness` pull request, as soon as a release exists
  - Merges that pull request by itself for a minor or patch release, once its checks pass
  - A major update waits for approval on the Dependency Dashboard
  - Names the Dependency Dashboard issue `chore(deps): dependency dashboard`, a Conventional Commits title matching the `chore(deps)` and `fix(deps)` pull requests it lists
- **Test Criteria**:
  - [x] The marketplace regex reads the repository and the tag of a `github` plugin source
  - [x] A second regex reads the repository and the tag of a `url` plugin source on github.com, as in the business marketplace
  - [x] The same regex reads the pin in `.claude/settings.json`, and `.claude/settings.local.json` is not matched
  - [x] A release of the core opens one `core harness` pull request in a business harness
  - [x] That pull request merges by itself once its checks pass, for a minor or patch release

### skill-graph
- **Stability**: experimental
- **Description**: Show how the skills of a repository relate, as a Mermaid graph
- **Properties**:
  - Script `plugins/skill-authoring/scripts/skill-graph/run-graph.sh` writes `.agents/skills/README.md`, when the project has that folder, and `plugins/<plugin>/README.md`, which GitHub renders when the folder is opened
  - In a business harness, the project skills and the core skills are separate groups. The Core group shows a fixed node for the `core` plugin and only the core skills that project skills declare in `metadata.related`; body citations only link project skills, and arrows only leave project skills, so a core release that adds or relates core skills leaves the project graph unchanged
  - A solid arrow comes from `metadata.related`. A dotted arrow is a skill cited in the body of a skill that does not declare `metadata.related` yet. A citation is a skill name between backticks in prose, or a name in a Mermaid diagram
  - `run-check.sh` fails when the README is out of date, at the first line that differs, which a pull request shows inline in GitHub Actions
- **Test Criteria**:
  - [x] Declared related skills draw solid arrows, and cited skills draw dotted arrows
  - [x] The project and the core are separate groups
  - [x] A core release that adds or relates skills leaves a project graph unchanged, including a core skill whose name a project body already mentions
  - [x] A stale README fails the check

### check-skill
- **Stability**: experimental
- **Description**: Check the skills of a repository against the harness rules
- **Properties**:
  - Composite action at `.github/actions/check-skill/` and script `plugins/skill-authoring/scripts/check-skill/run-check.sh`
  - Reads the project from `HARNESS_ROOT` or the working directory, and its settings from `metadata.parameters` in the frontmatter of its `AGENTS.md`, with the core as fallback. It validates them: the frontmatter exists and parses, every key belongs to a skill or a script, and script settings have the right type. A project that links `.agents/skills` to the core gets only its `AGENTS.md` checked
  - `base` and `head` limit the check to the skills that changed
  - A new or changed paragraph or list item of a skill above `Caracteres por parágrafo` (600 by default) fails, so each theme stays in its own paragraph and a diff shows only the theme that changed. A line already in the base version passes, so an old skill is fixed when its paragraph changes
  - The project's root `AGENTS.md` gets the size limits of a skill body (words, lines, body tokens), because it loads in every session, as ADR 0008 decides. The structure rules of a skill do not apply to it. It shows in the summary table and in the pull request comment when it changes
  - On a pull request, the action keeps one comment with the table of the skills the pull request adds, changes, or fails: version, body tokens, and share of the limit, before and after. Each push edits that comment. `comment: false` turns it off. The calling workflow needs `permissions: pull-requests: write`; without it the step warns and the check result stands
  - `metadata` has no `notion` field and no `internal` field. Every skill syncs to Notion
  - A changed skill must raise `metadata.version` above its copy at `base` when `base` and `head` are given, and above its copy at `HEAD` otherwise
  - When a skill declares `metadata.related`, each name must be a skill in the project or in the core, and every skill the body cites must be listed. A citation is a skill name between backticks in prose, or a name in a Mermaid diagram; a plain name in prose is not one
  - `Considerar grupos de oportunidades` is `sim` or `não`. When it is `sim` for `criar-oportunidade` or `definir-grupo-de-oportunidades`, and the project has the opportunity mapping `.agents/mappings/oportunidades.notion.json`, that mapping must bind the logical field `group`
  - When a skill declares `metadata.models`, each name must be a file in `.agents/assets/templates/` or `plugins/<plugin>/assets/templates/`, of the project or of the core, every model the body cites between backticks must be listed, and the body cites no model by path, as ADR 0016 decides
  - `Banco de modelos no Notion` is the link of a Notion database or its `collection://` data source
  - Each model in `.agents/assets/templates/` and in `plugins/<plugin>/assets/templates/`, a file whose frontmatter has `name`, needs `name` equal to the file name in ASCII kebab-case, `description`, and `metadata.version` as a double-quoted semver that rises when the file changes. `metadata.aliases` and `metadata.tags` are lists, and the body has `## Contexto`, `## Formato`, and `## Estilo`, in this order. A model name in two folders, or one the core also uses, fails. A model that moves between folders keeps its version. Files without frontmatter or without `name` are not models and are not checked
  - Each Gherkin file in a skill's `features/` starts with `# language: <locale.gherkin>`. With `pt`, every Given starts with `Dado que`, because `Dado` is the reserved keyword and does not agree with the noun
- **Test Criteria**:
  - [x] A project block without a limit uses the core limit, and a misspelled key or a wrong type fails
  - [x] A related name that is not a skill fails, and a cited skill missing from `metadata.related` fails
  - [x] An opportunity mapping without `group` fails while `Considerar grupos de oportunidades` is `sim`, and passes with `não`
  - [x] A feature without the configured language line fails, and in Portuguese a Given such as `Dada uma` or `Dado um` fails
  - [x] A committed change is compared with the base, and without a base with `HEAD`
  - [x] An `AGENTS.md` over the body token or line limit fails, and a change to it shows as a row with its tokens before and after
  - [x] A model in `metadata.models` that does not exist fails, a cited model missing from the list fails, and a path to a model fails once the skill lists its models
  - [x] A model without `description` or a quoted version, with a name other than its file, without the three sections, or changed without a higher version fails
  - [x] The comment is created when none has the marker, edited when one has it, and says no skill changes when a later push reverts them
  - [ ] A business pull request that changes a skill shows the comment, and a second push edits it
  - [ ] A business workflow that calls the action fails on a skill that breaks a rule

### sync-notion-pages
- **Stability**: experimental
- **Description**: Publish each changed skill, the project instructions, and each changed model of a repository as pages in its Notion databases
- **Properties**:
  - Composite action at `.github/actions/sync-notion-pages/` and script `.github/scripts/sync-notion-pages/sync-notion-pages.ts`, with one module per kind of page
  - The mapping lives in the calling repository, with property names and status option names; the data source id comes from the `NOTION_SKILLS_DATA_SOURCE_ID` secret; an id still in the mapping works with a warning to migrate, and both at once fail
  - `mapping` points at another mapping file. A change to that file republishes every skill
  - The page icon comes from the `Ícone das páginas no Notion` and `Cor do ícone das páginas no Notion` settings, with the core fallback
  - A model page gets the icon of `Ícone dos modelos no Notion` and `Cor do ícone dos modelos no Notion`, `script` in gray by default, when it is created and on every update
  - The project instructions file becomes one more page of the skills database, titled with the file name. Its description and version properties come from `description` and `metadata.version` in the frontmatter, and the description tells the Notion agent to load the page for any task. The page body ends with its parameters in a YAML code block. It publishes when the file changes, when the mapping or the publisher changes, or when the project moves the core version
  - `include-core` also publishes the skills of the core harness into the caller's Notion
  - The `sync-skills` example workflow runs it on each release, with the previous release as `base`, after `check-skill`. A Release Please workflow calls it, and a person can run it by hand with another `base`
  - Publishes every changed skill. A `notion` or `internal` field in the file does not leave it out
  - With a model mapping, `.agents/mappings/template-page.notion.json` or `template-mapping`, publishes each changed model of `.agents/assets/templates/` and of `plugins/<plugin>/assets/templates/` as a page of the models database, with the file body as the page body. The mapping binds `name` and `version`, and the other properties only when it names them, such as `plugin`, the plugin that holds the model. A change to that mapping republishes every model. Without it, no model is published
  - A model page is found by its name, or else by one of its `metadata.aliases`, so it replaces a page a person created with another title. A removed model keeps its page. A file without `name` in frontmatter is logged as skipped
- **Test Criteria**:
  - [x] A mapping can rename every status option
  - [x] A skill with a `notion` or `internal` field is still published
  - [x] Core skills publish when the project moves the core version or its mapping, and a name in both stops the sync
  - [x] A model name in both the project and the core stops the sync, and a file without `name` in frontmatter, which is not a model, does not
  - [x] The project root is `HARNESS_ROOT`, or the working directory
  - [x] The instructions page is created once and then updated, with the version of its block
  - [x] Every checked `AGENTS.md` needs `metadata.version`, which must rise when the instructions change, and a business harness also needs `description`
  - [x] A changed model is created, then updated in place, and an unchanged one is not published
  - [x] Without a model mapping, no model is published
  - [ ] A business workflow that calls the action creates one page per new skill
