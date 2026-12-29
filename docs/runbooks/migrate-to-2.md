---
locale: en
---

# Move to 2.0

In 2.0 the core stops loading the area plugins, and a project enables the ones it uses. Run this runbook once per repository that comes from 1.x, when its pin moves to 2.0. Each step ends with a check.

## Find out which plugins the project uses

| Plugin | Enable it when the project | Old name | New name |
|---|---|---|---|
| `engineering` | writes code, or opens issues and pull requests | `core:<skill>` | `engineering:<skill>` |

The skills of `engineering` are:

- `acompanhar-fila-de-revisao`
- `atender-revisao-de-pull-request`
- `atualizar-branch-do-pull-request`
- `avaliar-atualizacoes-de-dependencia`
- `classificar-melhoria-tecnica`
- `comparar-interface-com-o-design`
- `criar-commit`
- `criar-copia-de-trabalho`
- `criar-pull-request`
- `definir-issue-do-github`
- `definir-post-mortem`
- `escrever-codigo`
- `escrever-documento-do-repositorio`
- `escrever-teste`
- `escrever-texto-da-revisao`
- `fatiar-pull-request`
- `fechar-pull-request`
- `levantar-ambiente-do-repositorio`
- `levantar-contexto-do-pull-request`
- `limpar-copias-de-trabalho`
- `mesclar-pull-request`
- `pedir-revisao-de-pr-no-slack`
- `preparar-tarefa-do-pull-request`
- `procurar-pedido-de-revisao`
- `publicar-resposta-de-revisao`
- `publicar-revisao-de-codigo`
- `registrar-evidencia-visual`
- `registrar-resultados-da-validacao-na-tarefa`
- `testar-ponta-a-ponta`
- `validar-acessibilidade-da-interface`

Look for the old names in the repository, such as in its instructions, its skills, its agents, and its scheduled tasks.

```bash
grep -rnE "core:(acompanhar-fila-de-revisao|atender-revisao-de-pull-request|atualizar-branch-do-pull-request|avaliar-atualizacoes-de-dependencia|classificar-melhoria-tecnica|comparar-interface-com-o-design|criar-commit|criar-copia-de-trabalho|criar-pull-request|definir-issue-do-github|definir-post-mortem|escrever-codigo|escrever-documento-do-repositorio|escrever-teste|escrever-texto-da-revisao|fatiar-pull-request|fechar-pull-request|levantar-ambiente-do-repositorio|levantar-contexto-do-pull-request|limpar-copias-de-trabalho|mesclar-pull-request|pedir-revisao-de-pr-no-slack|preparar-tarefa-do-pull-request|procurar-pedido-de-revisao|publicar-resposta-de-revisao|publicar-revisao-de-codigo|registrar-evidencia-visual|registrar-resultados-da-validacao-na-tarefa|testar-ponta-a-ponta|validar-acessibilidade-da-interface)" . --exclude-dir=node_modules --exclude-dir=.git
```

Replace `core:` with `engineering:` in each line found. A name without a prefix does not change, and neither do the parameters under the name of a skill in `AGENTS.md`.

Check: the command prints nothing.

## List the plugin in a business marketplace

Skip this step in a project that uses the marketplace of this repository, which already lists the plugin.

Add the entry to `plugins` in `.claude-plugin/marketplace.json`, with the tag that `core` uses.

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

Check: `jq -r '.plugins[].name' .claude-plugin/marketplace.json` lists `engineering`.

## Enable the plugin

Add `"engineering@<marketplace>": true` to `enabledPlugins` in `.claude/settings.json`, and install it on each machine as [Install the plugin for the project](claude-code.md#install-the-plugin-for-the-project) shows. For Codex, follow [Install the plugins](codex.md#install-the-plugins). For Cursor, link `node_modules/harness/plugins/engineering/skills` as [Load the skills in Cursor](cursor.md) shows for the core.

Check: in a new session, typing `/engineering:` lists the skills.
