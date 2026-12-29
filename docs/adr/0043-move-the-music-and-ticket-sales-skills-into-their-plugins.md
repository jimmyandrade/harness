---
locale: en
---

# Move the music and ticket sales skills into their plugins

## Status

Accepted. Changes ADR 0039 for `abrir-vendas-na-tiqueteira` and `definir-lote-de-ingresso`. ADR 0056 moves `garantir-ingresso` to `opportunities`.

## Context

ADR 0042 created the `music` and `production` plugins with agents only. The skills of the same areas were still in the core. ADR 0039 kept the ticket skills in the core when no plugin covered the production of an event. It is one more step of #884.

## Decision

- `definir-fonograma` and `definir-obra-musical` move to `music`.
- `abrir-vendas-na-tiqueteira` and `definir-lote-de-ingresso` move to `production`, since only who produces an event sets its ticket batches and opens its sales.
- `garantir-ingresso` stays in the core, since it serves who attends an event.
- Each skill keeps its name. Until 2.0 the core lists the four by their own folders, so every `core:<name>` keeps working, and it still does not load the rest of the two plugins.

## Consequences

- From 2.0 on, a project that uses one of the four enables its plugin.
- Until 2.0, a project with the core and one of the two plugins sees the moved skills twice.
- A Cursor project that links only `.agents/skills` no longer sees them.
