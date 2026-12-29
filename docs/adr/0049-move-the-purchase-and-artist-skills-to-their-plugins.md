---
locale: en
---

# Move the purchase and artist skills to their plugins

## Status

Accepted. Sixth step of version 2.0 (#884), after ADR 0048.

## Context

After ADR 0048, the core still had 84 skills. Six of them serve one area only: four take a purchase from the specification to the order, and two find and record an artist.

The purchase skills stayed in the core because they serve both `finance` and `retail`. ADR 0046 changed that reason: a skill names the plugin of the skill it cites, and says what to do without it.

## Decision

- `finance` gets `definir-requisito-de-compra`, `pedir-cotacao-ao-fornecedor`, `pesquisar-compra`, and `realizar-compra`, with the output model `briefing-de-especificacao-de-compra`. A purchase ends as an expense or a fixed asset, and the `gestao-financeira` agent already runs these skills.
- `music` gets `definir-artista` and `procurar-artista`, with the script that reads a public profile. They keep the artists database that `definir-obra-musical` links to.
- No plugin gets a new dependency. The skills of `travel` and `messages` that cite a purchase skill name `finance` and say what to do without it.

## Consequences

- `core:<name>` becomes `<plugin>:<name>` for 6 skills, which is a breaking change. `docs/runbooks/migrate-to-2.md` has the names.
- The core keeps 78 skills.
- A project that only buys things, without recording money, enables `finance` too.
