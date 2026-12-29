---
locale: en
---

# Move decisions to meetings and tickets to opportunities

## Status

Accepted. Thirteenth step of version 2.0 (#884), after ADR 0055. Changes ADRs 0039 and 0043, which kept `garantir-ingresso` in the core.

## Context

Two core skills are close to one area. `formalizar-decisao` was cited by the core and by `engineering`, `relationship`, and `retail`, with no plugin for decisions. `garantir-ingresso` serves who attends an event, and only `definir-inscricao`, of `opportunities`, cites it.

## Decision

- `formalizar-decisao` moves to `meetings`, whose subject becomes meetings and decisions. It still serves a decision taken outside of a meeting.
- `garantir-ingresso` moves to `opportunities`, next to the registration that uses it. It does not go to `purchases`, because many tickets are free.
- The skills that cite `formalizar-decisao` name `meetings` and say what to do without it.

## Consequences

- `core:formalizar-decisao` becomes `meetings:formalizar-decisao`, and `core:garantir-ingresso` becomes `opportunities:garantir-ingresso`, which is a breaking change.
- The core keeps 37 skills.
