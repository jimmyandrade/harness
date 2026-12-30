---
locale: en
---

# Keep the core in its own plugin folder

## Status

Accepted. ADR 0071 changes where the checker, the graph, the Notion sync, and its schemas and mappings live. Changes ADR 0046, whose core manifest listed `.agents/skills/`. Refs #884 and #1212.

## Context

Every skill left the core one plugin at a time, and ADR 0069 moved the last one. `.agents/skills/` held only two documents. It was also the one place where the core did not follow the other plugins, which live in `plugins/<plugin>/`.

The path did one more thing: the checker took a repository for a harness when it had `.agents/skills/`. Without the folder, it would have checked only the instructions of this repository, and passed.

## Decision

| What | Where |
|---|---|
| A skill, an agent, a script, a model, or a schema of one area | `plugins/<plugin>/` |
| A skill or an agent that serves every project, and a model that more than one plugin uses | `plugins/core/` |
| The rules of every answer | `output-styles/`, at the root |
| The checker, the graph, the Notion sync, and the schemas and mappings of that sync | `.agents/` |
| The manifests of the core, and the marketplace | `.claude-plugin/` and `.cursor-plugin/`, at the root |
| The skills of a business harness | `.agents/skills/` of that repository |

- The areas are the plugins of the marketplace, and `CONTRIBUTING.md` says what goes into each one.
- The source of the core stays `.`, because its scripts and its output style are used from the root of the installed package. The nested manifest that a source of its own could need is rejected by the plugin sync of a claude.ai organization.
- The core has no skill, so its manifests have no `skills` field, and there is no graph to write. The manifest check asks for the field only in a project with `.agents/skills/`.
- A repository is a harness when it has `.agents/skills/` of its own or a skill in `plugins/<plugin>/skills/`.
- The schema `person-record` goes to `contacts`, and `blocked-sender` goes to `messages`.
- There is no link from the old path to the new one. A link would keep 1.x projects working with an empty folder, which hides that their skills are gone.

## Consequences

- `node_modules/harness/.agents/skills` no longer exists, which is a breaking change. A project that links it for Cursor links each plugin instead.
- This closes the split of #884, so the pull request that brings this decision releases 2.0.0.
- A Cursor team marketplace that imports this repository gets only the core, with no skill. Listing the area plugins there needs a `.cursor-plugin/marketplace.json`, which is not part of this decision.
