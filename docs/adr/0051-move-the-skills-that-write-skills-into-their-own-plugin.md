---
locale: en
---

# Move the skills that write skills into their own plugin

## Status

Accepted. Eighth step of version 2.0 (#884), after ADR 0050.

## Context

Seven core skills serve only who writes skills. Most projects use the skills and never write one, and still carry their catalog.

## Decision

- A `skill-authoring` plugin holds `criar-habilidade`, `definir-arquivos-da-habilidade`, `descrever-habilidade-ou-schema`, `medir-habilidade`, `migrar-habilidade-legada`, `revisar-habilidade`, and `testar-habilidade`, with the output model `tabela-de-migracao`.
- The name says what is written. `authoring` alone could be the writing of `content` or `voice`, `skills` would make the folder `plugins/skills/skills/`, and `harness` is already the name of the marketplace.
- `evoluir-habilidade` stays in the core. Almost every skill ends by handing its lesson to it, in any project. The output model `skill-md` stays with it.
- `configurar-harness-de-negocio` and `definir-instrucoes-do-projeto` stay in the core, because they start a project, when only the core may be installed.

## Consequences

- `core:<name>` becomes `skill-authoring:<name>` for seven skills, which is a breaking change.
- The core keeps 67 skills.
- A repository that writes skills, such as a business harness, enables the plugin.
