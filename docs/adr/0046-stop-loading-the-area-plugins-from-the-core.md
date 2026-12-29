---
locale: en
---

# Stop loading the area plugins from the core

## Status

Accepted. Second step of version 2.0 (#884). Ends the transition that ADRs 0036 to 0044 set until 2.0, and replaces ADR 0019, which starts the vocabulary server from the core.

## Context

The area plugins got their skills and agents while the core kept loading them, so no `core:<name>` broke. The cost stayed: every project carries the names and descriptions of about a hundred skills it may not use, and a project with the core and one of the plugins sees each skill twice.

Skills cite each other across plugins. When this was decided, 107 of them, in the core and in the plugins, cited a skill of a plugin that may be missing. Some plugins cite each other both ways, such as `finance` and `retail`, so a dependency for each citation would install almost everything.

## Decision

- The core manifest lists `.agents/skills/` and the agents of `plugins/core/agents/`, and nothing else. `core:<name>` becomes `<plugin>:<name>`, which is a breaking change.
- Only the `voice` plugin starts the vocabulary server.
- `content` and `relationship` depend on `voice`, because most of their skills write in the tone of the brand. Every plugin depends on the core, and there is no other dependency. ADR 0048 adds the ones on `messages`, ADR 0054 the ones on `calendar`, ADR 0055 the ones on `tasks`, and ADRs 0057 and 0059 the ones on `data`.
- Any other skill, agent, or model that cites a skill of another plugin names that plugin. A skill also says what to do without it: skip that part and say which plugin is missing, or, without `voice`, write in the tone of the project instructions and say that the vocabulary was not checked. A test fails when the name is missing.

## Consequences

- A project enables each area it uses. `docs/runbooks/migrate-to-2.md` has the steps.
- The tools of the vocabulary server change prefix, from `mcp__plugin_core_vocabulary__` to `mcp__plugin_voice_vocabulary__`, and so do the permissions that name them.
- No skill shows twice.
- The skills that still sit in the core but belong to an area move in the next steps of the stack.
