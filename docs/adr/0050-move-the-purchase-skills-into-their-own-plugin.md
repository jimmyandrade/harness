---
locale: en
---

# Move the purchase skills into their own plugin

## Status

Accepted. Seventh step of version 2.0 (#884), after ADR 0049.

## Context

Four core skills make one flow: they close what will be bought, look for options, ask companies for a quote, and take the order to the checkout. A project that buys nothing carries all of them.

## Decision

- A `purchases` plugin holds `definir-requisito-de-compra`, `pesquisar-compra`, `pedir-cotacao-ao-fornecedor`, and `realizar-compra`, with the output model `briefing-de-especificacao-de-compra`.
- They do not go to `finance`, which records what was already paid, nor to `retail`, which sells. A person who buys for the home needs neither.

## Consequences

- `core:<name>` becomes `purchases:<name>` for four skills, which is a breaking change.
- The core keeps 74 skills.
