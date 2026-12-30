---
locale: en
---

# Move to 2.0

In 2.0 the core stops loading the area plugins, and a project enables the ones it uses. Run this runbook once per repository that comes from 1.x, when its pin moves to 2.0. Each step ends with a check.

## Find out which plugins the project uses

| Plugin | Enable it when the project | Skills that lose the `core:` name |
|---|---|---|
| `calendar` | keeps events, guests, or dates in a calendar | All of them |
| `connections` | reaches services by MCP servers, APIs, or the browser, or signs in to sites | All of them |
| `contacts` | keeps a record of companies, people, or negotiations | All of them |
| `content` | makes brand content: posts, copy, videos, campaigns | All of them |
| `data` | keeps records in a database, or reads images, audio, and files | All of them |
| `engineering` | writes code, or opens issues and pull requests | All of them |
| `fashion` | makes or photographs clothes | `acompanhar-producao-de-produto-fisico`, `cadastrar-foto-de-moda`, `cadastrar-midia-bruta`, `definir-aplicacao-textil`, `definir-composicao-textil`, `definir-cor`, `definir-estampa`, `definir-tecido`, `gerar-foto-de-moda`, `tratar-foto-de-moda` |
| `finance` | records, reviews, or writes amounts of money, or issues official certificates | All of them |
| `home` | handles the home of a person, such as the condominium | All of them |
| `legal` | drafts or reviews contracts, asks about a law, or registers a trademark | `definir-contrato` |
| `meetings` | records meetings or decisions, or publishes minutes | All of them |
| `messages` | reads or sends messages by WhatsApp, email, or Slack, or checks who owns a link | All of them |
| `music` | works with artists, recordings, and songs | `definir-artista`, `definir-fonograma`, `definir-obra-musical`, `procurar-artista` |
| `opportunities` | looks for fairs, public calls, and applications, gets tickets, or takes classes and courses | All of them |
| `photos` | finds, brings, or prepares photos and images | All of them |
| `places` | keeps a list of cities, or confirms the address of a venue | All of them |
| `production` | produces an event or a show | `abrir-vendas-na-tiqueteira`, `definir-lote-de-ingresso` |
| `purchases` | looks for, quotes, or buys products and services | All of them |
| `relationship` | serves customers or a community, or follows sales by the stage of the funnel | All of them |
| `retail` | sells products | All of them |
| `skill-authoring` | writes, tests, or improves its own skills, wants the lessons of a run recorded, or writes the project instructions | All of them |
| `support` | investigates problems, or writes articles for a knowledge base | All of them |
| `tasks` | keeps tasks, goals, routines, or priorities | All of them |
| `travel` | plans trips | All of them |
| `voice` | writes in the tone of a brand or a person, checks the spelling of names, writes links, researches cultural references, or uses the vocabulary server | All of them |

In each row, `core:<skill>` becomes `<plugin>:<skill>`, and `core:<agent>` becomes `<plugin>:<agent>`. The `FEATURES.md` of each plugin lists its skills. `content` and `relationship` also install `voice`, which they depend on. `opportunities` and `relationship` also install `messages`. `meetings`, `messages`, `opportunities`, and `travel` also install `calendar`. `engineering`, `meetings`, `messages`, `opportunities`, and `support` also install `tasks`, which installs `calendar`. `content`, `fashion`, `finance`, `meetings`, `messages`, `music`, `opportunities`, `purchases`, `places`, `relationship`, `retail`, `support`, and `tasks` also install `data`. `opportunities` also installs `places`. `content` and `retail` also install `connections`. `content`, `fashion`, `finance`, `legal`, `meetings`, `messages`, `opportunities`, `purchases`, `relationship`, and `retail` also install `contacts`, which installs `places`.

`photos:enquadrar-foto-de-produto` becomes `retail:enquadrar-foto-de-produto`.

`rotular-item` has a new name: `core:rotular-item` becomes `messages:rotular-conversa`. Replace the old name everywhere, with or without a prefix, including its entry in the parameters of `AGENTS.md`. A skill that labeled a pull request with it follows `engineering:criar-pull-request`. Check: `grep -rn "rotular-item" . --exclude-dir=node_modules --exclude-dir=.git` prints nothing.

`procurar-antes-de-perguntar` was split. `core:procurar-antes-de-perguntar` becomes `data:procurar-fonte-de-dados`, which finds a database, a list, or a field. Replace the old name everywhere, with or without a prefix, including its entry in the parameters of `AGENTS.md`. Its rules about asking the person now sit in the `core:responder-a-pessoa` output style. In a project that uses Cursor or Codex, copy the section `Antes de perguntar à pessoa` of `node_modules/harness/plugins/skill-authoring/assets/templates/agents-md.md` into `AGENTS.md`. The section also has the short rule for a tool that fails, which a project without `connections` keeps. Check: `grep -rnE "procurar-(antes-de-perguntar|banco-de-dados)" . --exclude-dir=node_modules --exclude-dir=.git` prints nothing.

The agent `core:estrategista-de-dados` becomes `data:estrategista-de-dados`, in the file `analista-de-bi.md`, and `core:gestao-de-projeto` becomes `tasks:gestao-de-projeto`.

`core:evoluir-habilidade` becomes `skill-authoring:evoluir-habilidade`. A project without that plugin no longer records what a run taught: the agent only says it.

Most projects name a skill without a prefix, in the parameters of `AGENTS.md` and in their own skills. This command counts the names of each plugin that the project uses, and each plugin it prints is one to enable:

```bash
for skill in node_modules/harness/plugins/*/skills/*/; do
  name=$(basename "$skill"); plugin=${skill#node_modules/harness/plugins/}
  grep -rqE "[\`\"]${name}[\`\"]" AGENTS.md .agents .claude .cursor --exclude-dir=evals 2>/dev/null && echo "${plugin%%/*}"
done | sort | uniq -c
```

A skill that the project uses without naming it does not show, so go through the table too.

Look for the old names in the repository, such as in its instructions, its skills, its agents, and its scheduled tasks.

```bash
grep -rnoE "core:[a-z][a-z-]+" . --exclude-dir=node_modules --exclude-dir=.git
```

For each name found, look for its plugin and replace `core` with it. A name that stays in the core, such as `core:responder-a-pessoa`, does not change. Except for `rotular-item` and `procurar-antes-de-perguntar`, a name without a prefix does not change either, and neither do the parameters under the name of a skill in `AGENTS.md`.

```bash
ls -d node_modules/harness/plugins/*/skills/<skill> node_modules/harness/plugins/*/agents/<agent>.md
```

Check: every name that the `core:` command prints is an output style of the core. `core:vocabulary`, the name of the server, changes in [Move the vocabulary server](#move-the-vocabulary-server).

## Change the paths of the scripts

`node_modules/harness/.agents/` no longer exists. `lefthook.yml` calls the checker from there, so every business harness does this step. The addresses of the GitHub actions do not change.

These moved inside `node_modules/harness/`:

| Before | Now |
|---|---|
| `.agents/scripts/check-skill/` and `.agents/scripts/skill-graph/` | `plugins/skill-authoring/scripts/` |
| The other scripts of `.agents/scripts/`, such as `skill-folder-icon` and `reinstall-dependencies` | `scripts/` |
| `.agents/schemas/` | `schemas/` |
| `.agents/mappings/` | `examples/notion-mappings/` |

From the root of the project, change them in every file that git tracks:

```bash
git grep -lE "node_modules/harness/\.agents/" -- ':!CHANGELOG.md' | while read -r file; do
  perl -pi -e 's#node_modules/harness/\.agents/scripts/(check-skill|skill-graph)/#node_modules/harness/plugins/skill-authoring/scripts/$1/#g; s#node_modules/harness/\.agents/scripts/(check-file-tree|check-models|core-pins|plugin-manifests|project-parameters|reinstall-dependencies|skill-folder-icon)/#node_modules/harness/scripts/$1/#g; s#node_modules/harness/\.agents/schemas/#node_modules/harness/schemas/#g; s#node_modules/harness/\.agents/mappings/#node_modules/harness/examples/notion-mappings/#g' "$file"
done
```

The adapters of `publicar-produto-fisico` are now in `plugins/retail/scripts/sales-channels/`, and `read_photo.py` and `notion_upload.py` of `cadastrar-foto-de-moda` are in `plugins/fashion/scripts/read-photo/` and `plugins/fashion/scripts/notion-upload/`.

These had already left for the plugin that uses them, under `node_modules/harness/plugins/`:

| Script | New folder |
|---|---|
| `cnpj-search` | `finance/skills/procurar-cnpj/scripts/` |
| `contact-sheet` | `photos/scripts/contact-sheet/` |
| `frame-product-photo` | `retail/skills/enquadrar-foto-de-produto/scripts/` |
| `google-flow` | `photos/skills/gerar-imagem-com-ia/scripts/` |
| `mercado-pago-balance` | `finance/skills/revisar-financas/scripts/` |
| `nfe-summary` | `finance/skills/completar-despesa-de-compra/scripts/` |
| `receive-files` | `photos/scripts/receive-files/` |
| `weekday` | `calendar/skills/escrever-data/scripts/` |

```bash
grep -rnE "agents/scripts/(cnpj-search|contact-sheet|frame-product-photo|google-flow|mercado-pago-balance|nfe-summary|receive-files|weekday)" . --exclude-dir=node_modules --exclude-dir=.git
git grep -nE "node_modules/harness/\.agents/" -- ':!CHANGELOG.md'
```

Check: the two commands print nothing.

## Say once when to learn from a run

The skills no longer say what happens after they run. The `core:responder-a-pessoa` output style says it for all of them, and `Modo de aprendizado` is a parameter of the whole project.

1. In the parameters of `AGENTS.md`, delete `Modo de aprendizado` under the name of each skill. To keep a value other than `perguntar`, set it once in `Global`.
2. In a project that uses Cursor or Codex, or that does not use the output style, copy the section `Depois de uma habilidade` of `node_modules/harness/plugins/skill-authoring/assets/templates/agents-md.md` to `AGENTS.md`. The checker refuses an `AGENTS.md` over 500 lines, and the two copied sections add about 15, so a file close to the limit needs a cut first.
3. In the skills of the project, delete the `Modo de aprendizado` parameter and the step that says ``Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.``, remove `evoluir-habilidade` from `metadata.related` when nothing else in the skill cites it, and raise the version of each skill. When no parameter is left, write `Esta habilidade não tem parâmetros.` in place of the paragraph and the block.

```bash
grep -rn "Modo de aprendizado" . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=evals
```

Check: the command prints only the value in `Global` and the copied section, if the project has them. The records of old tests, in `evals/`, stay as they are.

## Move the vocabulary server

Skip this step when the project does not use the vocabulary server through the plugin. Only the `voice` plugin starts it, so its tools go from `mcp__plugin_core_vocabulary__<tool>` to `mcp__plugin_voice_vocabulary__<tool>`. Replace the old prefix in the permissions of `.claude/settings.json` and in the agents that list tools, and `plugin:core:vocabulary` with `plugin:voice:vocabulary` in the documents.

Check: after the plugin is enabled, `/mcp` lists `plugin:voice:vocabulary` as connected.

## List the plugins in a business marketplace

Skip this step in a project that uses the marketplace of this repository, which already lists every plugin.

An entry that the marketplace already had, from 1.x, needs the new `description` and `dependencies` too. Without the new dependencies, the plugin installs without the ones it needs.

Add one entry per plugin of the first step to `plugins` in `.claude-plugin/marketplace.json`, with the tag that `core` uses. This is the one of `engineering`. Copy `description`, `dependencies`, and `mcpServers` of the others from `node_modules/harness/.claude-plugin/marketplace.json`: `photos` and `voice` have `mcpServers`, and a plugin that depends on `voice` needs its entry too.

```json
{
  "name": "engineering",
  "source": { "source": "git-subdir", "url": "https://github.com/jimmyandrade/harness.git", "path": "plugins/engineering", "ref": "vX.Y.Z" },
  "description": "Skills to write software in a repository, from the core harness repository.",
  "strict": false,
  "skills": ["./skills/"],
  "dependencies": ["core"]
}
```

Check: `jq -r '.plugins[].name' .claude-plugin/marketplace.json` lists every plugin of the first step.

## Enable the plugins

Add `"<plugin>@<marketplace>": true` to `enabledPlugins` in `.claude/settings.json`, for each plugin, and install it on each machine as [Install the plugin for the project](claude-code.md#install-the-plugin-for-the-project) shows. For Codex, follow [Install the plugins](codex.md#install-the-plugins). For Cursor, follow [Change the links of Cursor](#change-the-links-of-cursor).

Check: in a new session, typing `/<plugin>:` lists the skills of each plugin.

## Change the links of Cursor

Skip this step when the project has no link to `node_modules/harness/.agents/skills`. That folder is gone, so the link points at nothing after the pin moves, with no error.

```bash
find . -type l -not -path "./node_modules/*" -not -path "./.git/*" -exec sh -c 'readlink "$1" | grep -q "harness/\.agents/skills" && echo "$1"' _ {} \;
```

Remove each link it prints, such as `.cursor/skills`, with `git rm`. Then link each plugin, as [Create the links](cursor.md#create-the-links) shows. A project that linked `.agents/skills` itself moves to `.cursor/skills` too. Do not create a folder `.agents/skills` just for the links: the checker would then treat the project as a harness.

A path to `node_modules/harness/.agents/skills` in a script or a workflow becomes `node_modules/harness/plugins/<plugin>/skills`. In a document, the list `node_modules/harness/.agents/skills/FEATURES.md` becomes `node_modules/harness/plugins/<plugin>/FEATURES.md`.

```bash
grep -rn "harness/\.agents/skills" . --exclude-dir=node_modules --exclude-dir=.git --exclude-dir=evals
```

Check: both commands print nothing, and `ls .cursor/skills/*/` lists the skills of each plugin.
