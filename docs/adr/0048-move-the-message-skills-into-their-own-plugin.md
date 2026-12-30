---
locale: en
---

# Move the message skills into their own plugin

## Status

Accepted. Fifth step of version 2.0 (#884). Changes ADRs 0036, 0040, and 0044, which kept the skills that write and send messages in the core.

## Context

After ADR 0047, the core still had 113 skills. The largest group with one subject was the one of messages, with 29 skills of WhatsApp, email, and Slack. A project that only writes code carried all of them.

ADR 0036 kept them in the core because many skills hand a message over to them. ADR 0046 changed that reason: a skill now names the plugin of the skill it cites, and says what to do without it.

## Decision

- A `messages` plugin holds the 29 skills that read, write, send, and correct messages, sort conversations, and follow up on replies. The scripts of a skill and their tests stay in its folder, so they move with it.
- Four output models that only these skills use move too: `arvore-de-decisao-da-triagem`, `passagem-de-turno-do-whatsapp`, `rascunho-de-mensagem`, and `relatorio-de-conversas`.
- One plugin holds the three channels. Writing, checking, and splitting a message is the same work in all of them, and a plugin per channel would leave those skills without a place.
- `opportunities` and `relationship` depend on `messages`, because their work goes through conversations.
- `rotular-item` and `mencionar-pessoa` stay in the core, because they also serve outside of messages, such as in a pull request or a file. ADR 0058 moves `rotular-item` to `messages`, as `rotular-conversa`.

## Consequences

- `core:<name>` becomes `messages:<name>` for 29 skills, which is a breaking change.
- The core keeps 84 skills.
- Without the plugin, a skill that hands a message over skips that part and says that `messages` is missing.
