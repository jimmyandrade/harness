---
locale: en
---

# Create the legal plugin

## Status

Accepted. Twenty-third step of version 2.0 (#884), after ADR 0065. Changes ADR 0042, which kept the agents `assessoria-juridica` and `propriedade-industrial` in the core.

## Context

The core had `definir-contrato` and two agents that work with the law, and every project loaded them. The skill keeps the contract and confirms the parties, `assessoria-juridica` reviews the draft, and `propriedade-industrial` builds the defense of a trademark together with `assessoria-juridica`.

`emitir-documento-oficial` looked like legal work by its name. It issues the certificate of a small business from the government portal, and only the `contabilidade` agent, of `finance`, lists it.

## Decision

- A `legal` plugin holds `definir-contrato` and both agents.
- `legal` depends on `contacts`, because the parties come from the lists of companies and people. It names `fashion` and `messages` instead of depending on them.
- `emitir-documento-oficial` goes to `finance`, next to the agent that uses it.
- `Agente de norma ou lei` is now `legal:assessoria-juridica` by default in `definir-issue-do-github` and `definir-cuidados-de-conservacao`. Without the plugin, the rule stays as an open point, as it does with an empty parameter. No plugin depends on `legal` for one question.

## Consequences

- `core:<name>` becomes `legal:<name>` or `finance:<name>`, which is a breaking change.
- A project that asks about a law or registers a trademark enables `legal`.
- The core keeps 4 skills and 2 agents.
