---
locale: en
---

# Move the last skill out of the core

## Status

Accepted. Changes ADR 0051 and ADR 0065, which kept `evoluir-habilidade` in the core. Refs #884, #885, and #890.

## Context

`evoluir-habilidade` stayed in the core because almost every skill ended by handing its lesson to it. ADR 0068 moved that rule to the output style and the project instructions, so no skill ends that way anymore. What is left citing it is the plugin that writes skills, six skills of other plugins, and two output models.

## Decision

- `evoluir-habilidade` goes to `skill-authoring`, with the output model `skill-md`, which only skills of that plugin read.
- The output style and the `agents-md` model name the plugin. Without it, the agent says in one sentence what the lesson was and that the plugin is missing. It does not record it anywhere else.
- The six skills and the two models outside the plugin name it and say what to do without it, as ADR 0046 asks. None depends on it: the plugin costs a catalog of skills that a project which only uses skills does not need.
- The core has no skill. It keeps the output style, the scripts, and the model `especificacao-de-funcionalidade`.

## Consequences

- `core:evoluir-habilidade` becomes `skill-authoring:evoluir-habilidade`, which is a breaking change.
- A project without `skill-authoring` does not record lessons.
- `.agents/skills/` keeps only its two documents until the core moves to `plugins/core/`.
