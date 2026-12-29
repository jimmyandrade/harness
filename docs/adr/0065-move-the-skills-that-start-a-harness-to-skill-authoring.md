---
locale: en
---

# Move the skills that start a harness to skill-authoring

## Status

Accepted. Twenty-second step of version 2.0 (#884), after ADR 0064. Changes ADR 0051, which kept both skills in the core.

## Context

ADR 0051 kept `configurar-harness-de-negocio` and `definir-instrucoes-do-projeto` in the core because they start a project, when only the core may be installed. They run once, or a few times, in the life of a project, and every project carried them in every session. Whoever starts a business harness goes on to write skills in it.

## Decision

- Both skills move to `skill-authoring`, with the output model `agents-md`, which only `definir-instrucoes-do-projeto` reads.
- The example of a business harness lists and enables `skill-authoring` next to `core`, so the skills are there when its runbook asks for them.
- The example of a project that only uses the core does not change: such a project enables the plugin when it wants help with its instructions.
- `evoluir-habilidade` stays in the core until #885 is solved, with the output model `skill-md`.

## Consequences

- `core:<name>` becomes `skill-authoring:<name>`, which is a breaking change.
- The model is at a new path, `plugins/skill-authoring/assets/templates/agents-md.md`.
- The core keeps 6 skills.
