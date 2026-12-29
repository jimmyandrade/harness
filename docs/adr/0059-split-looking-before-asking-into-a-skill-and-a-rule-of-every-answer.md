---
locale: en
---

# Split looking before asking into a skill and a rule of every answer

## Status

Accepted. Sixteenth step of version 2.0 (#884), after ADR 0058. Changes ADR 0057, which kept `procurar-antes-de-perguntar` in the core, and ADR 0029, which left no rule in the project instructions.

## Context

`procurar-antes-de-perguntar` did two things. One was a task: find the database, the list, or the field that a project does not define. Almost every one of the about 50 skills that cited it wanted this. The other was a rule for every answer: look in the sources before asking the person. A skill loads only when it is called or when the task matches its description, so the rule failed whenever the skill did not trigger, as ADR 0033 found for the other rules of an answer.

## Decision

- The task becomes `procurar-fonte-de-dados`, in `data`. It also keeps the second search, in the trash and the archive, for an object that the first search does not find.
- The rule goes to the `responder-a-pessoa` output style, which applies to every answer in Claude Code and in Notion.
- Cursor and Codex do not read an output style, so the `agents-md` model has a short version of the rule. It is the only rule that the model has for every tool.
- `content`, `music`, `relationship`, and `tasks` depend on `data`, because their skills keep records in databases that a project may not define. `data` depends only on the core, so there is no cycle. `photos`, `travel`, and the core cite the skill in few places and name the plugin.
- A skill that used the old one to find a fact says in its own text where to look.

## Consequences

- `core:procurar-antes-de-perguntar` becomes `data:procurar-fonte-de-dados`, which is a breaking change. The old names stay in its `aliases`.
- `engineering`, `meetings`, `messages`, and `opportunities` install `data` through `tasks` too.
- A project that uses Cursor or Codex copies the new section of the model into its `AGENTS.md`.
- The core keeps 27 skills.
