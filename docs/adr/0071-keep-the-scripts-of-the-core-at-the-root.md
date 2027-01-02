---
locale: en
---

# Keep the scripts of the core at the root

## Status

Accepted. Changes the `.agents/` row of ADR 0070 and completes ADR 0053. Refs #884.

## Context

`.agents/` is the folder of the skills and the instructions of a project. The core has no skill there since ADR 0070, so the folder held only scripts, two schemas, and two example mappings, hidden from whoever opens the repository. The core is also a plugin whose folder is the root, and every other plugin keeps its scripts in `scripts/`.

Two of those scripts, the checker and the graph, serve the skills of `skill-authoring`. Four folders had only the test of a script that lives in `.github/scripts/`. In `fashion` and `retail`, a skill used scripts from the folder of another skill.

A business harness calls the checker by its path. A new path is a breaking change, and 2.0 already asks each project to change its paths.

## Decision

| What | Where |
|---|---|
| `check-skill` and `skill-graph` | `plugins/skill-authoring/scripts/` |
| `project-parameters`, which the checker, the graph, and skills of two plugins read | `scripts/` |
| `check-file-tree`, `check-models`, `core-pins`, `plugin-manifests`, `reinstall-dependencies`, `skill-folder-icon` | `scripts/` |
| `sync-notion-pages` and `comment-report.py`, which only an action runs, and the tests of the scripts of the CI | `.github/scripts/` |
| The schemas of a skill page and of a model page | `schemas/` |
| The example mappings of the Notion sync | `examples/notion-mappings/` |
| `read-photo`, `notion-upload`, and `find-duplicate-media` | `plugins/fashion/scripts/` |
| The adapters of the sales channels, their port, and their contract test | `plugins/retail/scripts/sales-channels/` |

- The checker stays the entry point: it runs the graph and the checks of `scripts/`, on commit and in CI.
- Installed as a plugin, `skill-authoring` has no `scripts/` of the core in it. The checker and the graph then run the copy of the core that sits beside it in the plugin cache.
- The sync does not go in `.github/workflows/`. GitHub asks for the `workflow` permission to change a file there, which the token of a bot often lacks.
- The adapters move together, because each one loads `port.js` from its own folder.
- The example mappings stay out of `examples/notion/`, which a business copies whole.
- The addresses of the actions do not change.
- A business harness keeps `.agents/`, with its skills, its glossary, and its mappings. Its own scripts live in `scripts/<name>/` at the root, or in the plugin that uses them, as in the core.

## Consequences

- `node_modules/harness/.agents/` no longer exists, which is a breaking change. `docs/runbooks/migrate-to-2.md` has the new paths.
- There is no link from the old paths, as ADR 0070 decides for the skills.
