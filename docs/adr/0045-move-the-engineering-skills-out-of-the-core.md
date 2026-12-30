---
locale: en
---

# Move the engineering skills out of the core

## Status

Accepted. Changes ADR 0036, which kept technical writing in the core. First step of version 2.0 (#884). ADRs 0048, 0051, and 0052 move the skills about messages, writing skills, and meetings to plugins of their own, ADR 0055 does the same with the task skills, and ADR 0049 moves `sincronizar-status-da-tarefa` to `engineering`.

## Context

The core holds 30 skills to write software in a repository: branches, commits, code, tests, issues, pull requests, reviews, and repository documents. A business that sells, or a person who organizes a trip, loads their names and descriptions in every turn without using them.

The other area plugins moved while the core kept loading their folders, so no name changed. That keeps the cost of the catalog, which is the reason to split. Version 2.0 is where the core stops loading area plugins, and it is built as a stack of pull requests.

## Decision

- An `engineering` area plugin holds the 30 skills. `docs/runbooks/migrate-to-2.md` lists them.
- The core does not load its folder, not even until 2.0. `core:<name>` becomes `engineering:<name>`, and this is a breaking change.
- The output models `descricao-do-pr`, `issue-do-github`, and `evidencia-visual-do-pr` go with the skills, since no other skill uses them. `especificacao-de-funcionalidade` stays in the core, because `definir-historia-de-usuario` uses it too.
- The skills about tasks, decisions, meetings, messages, and writing skills stay in the core, since a project without code uses them.
- A core skill may name a skill of the plugin, and then it also says what to do without the plugin. The core does not depend on it.
- The pull request of this decision is the base of the 2.0 stack, and does not merge before the stack is ready.

## Consequences

- A project that writes code enables `engineering` next to the core. Without it, `/core:criar-commit` and the other 29 names stop working.
- Each skill keeps its own name, so the parameters under it in the project instructions do not change.
- A Cursor project that links only `.agents/skills` no longer sees them.
- `escrever-texto-da-revisao` and others use the tone of voice. ADR 0046 says how they work without `voice`.
