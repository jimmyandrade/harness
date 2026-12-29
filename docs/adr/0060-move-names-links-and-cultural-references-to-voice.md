---
locale: en
---

# Move names, links, and cultural references to voice

## Status

Accepted. Seventeenth step of version 2.0 (#884), after ADR 0059. Changes ADR 0044, which kept `conferir-termo-de-outro-idioma` in the core.

## Context

The core still had four skills about how a text writes something: the spelling of a name, a link, a cultural reference, and the meaning of a word in another language. They serve many areas, but being used by many areas does not make a skill part of the core, as ADR 0057 says.

## Decision

- `definir-grafia`, `escrever-link`, `definir-referencia-cultural`, and `conferir-termo-de-outro-idioma` move to `voice`, with the `curadoria-de-referencias-culturais` agent.
- `voice` keeps depending only on the core. Its skills that need a skill of `data` name that plugin.
- No other plugin starts to depend on `voice` for this. A skill that checks a spelling or writes a link names `voice` and says what to do without it: check the name in the records, or write the title of the item with the address read from the source.
- The `responder-a-pessoa` output style does the same, because it stays in the core.

## Consequences

- `core:<name>` becomes `voice:<name>` for the four skills and the agent, which is a breaking change.
- A project without `voice` keeps the short rule of each place, and loses the details, such as the link syntax of each platform.
- The core keeps 23 skills and four agents.
