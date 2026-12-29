---
locale: en
---

# Move the task skills into their own plugin

## Status

Accepted. Twelfth step of version 2.0 (#884), after ADR 0054. Changes ADR 0045, which kept the task skills in the core.

## Context

Nine core skills say what to do, in which order, and how far it is. A project that keeps no tasks carried all of them.

## Decision

- A `tasks` plugin holds `auditar-tarefas`, `concluir-tarefa`, `definir-historia-de-usuario`, `definir-medicao-de-metrica`, `definir-okr`, `definir-rotina`, `definir-tarefa`, `priorizar-itens`, and `procurar-tarefa`, with the output model `historia-de-usuario`.
- `definir-rotina` is a task that repeats. `definir-medicao-de-metrica` goes with `definir-okr`, because they cite each other.
- `tasks` depends on `calendar`, because `definir-tarefa` writes each deadline with `escrever-data`.
- `engineering`, `meetings`, `messages`, and `opportunities` depend on `tasks`, because they create, look up, or order tasks in many of their skills. The other plugins and the core name it and say what to do without it.
- `sincronizar-status-da-tarefa` stays in `engineering`: it follows the state of a pull request, and only skills of `engineering` cite it.
- `rotular-item` stays in the core, because skills of seven plugins cite it. ADR 0058 moves it to `messages`, as `rotular-conversa`.

## Consequences

- `core:<name>` becomes `tasks:<name>` for nine skills, which is a breaking change.
- The core keeps 39 skills.
- A project that installs `engineering` also gets `tasks` and `calendar`.
