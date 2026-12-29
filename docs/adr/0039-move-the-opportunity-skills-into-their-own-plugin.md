---
locale: en
---

# Move the opportunity skills into their own plugin

## Status

Accepted. ADR 0043 moves `abrir-vendas-na-tiqueteira` and `definir-lote-de-ingresso` to the `production` plugin. ADR 0056 moves `garantir-ingresso` to `opportunities`.

## Context

The core holds the skills of opportunities: finding, registering and applying to fairs, public calls and events, and planning the physical contact points that come from them. A project that never looks for them loads their descriptions in every turn. It is one more step of #884.

The name is `opportunities`, not `business-development`: a public call, a prize or a residency is not new business.

## Decision

Eighteen skills move into the `opportunities` area plugin. `definir-pagamento-da-inscricao` stays in `finance`. The ticket skills, `abrir-vendas-na-tiqueteira`, `definir-lote-de-ingresso` and `garantir-ingresso`, stay in the core, since they are about tickets and not about an opportunity.

Each skill keeps its name. Until 2.0 the core keeps loading the folder of the plugin, as it does for `finance`, `retail`, `travel` and `content`, so every `core:<name>` keeps working.

## Consequences

- From 2.0 on, a project that does not look for opportunities leaves the plugin off.
- A Cursor project that links only `.agents/skills` no longer sees these skills.
- A new opportunity skill goes into the plugin, not into the core.
