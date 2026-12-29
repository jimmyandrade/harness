---
locale: en
---

# Move six more skills to the plugin of their area

## Status

Accepted. Sixth step of version 2.0 (#884), after ADR 0048.

## Context

After ADR 0048, the core still had 84 skills. This time the description of each one and the skills that cite it were read before choosing, because ADR 0047 showed that the name is not enough.

## Decision

- `content` gets `definir-link-rastreavel`, which prepares the links that a campaign measures.
- `fashion` gets `definir-cor`, the color of a fabric, a thread, or a trim. Only a skill of `fashion` cites it.
- `photos` gets `escolher-ferramentas-de-imagem`, which chooses what generates an image.
- `engineering` gets `sincronizar-status-da-tarefa`, which follows the state of a pull request, with the output model `relato-de-status-da-tarefa`. Only skills of `engineering` cite it.
- `music` gets `definir-artista` and `procurar-artista`.

## Consequences

- `core:<name>` becomes `<plugin>:<name>` for six skills, which is a breaking change.
- The core keeps 78 skills.
