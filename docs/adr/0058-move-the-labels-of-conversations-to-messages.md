---
locale: en
---

# Move the labels of conversations to messages

## Status

Accepted. Fifteenth step of version 2.0 (#884), after ADR 0057. Changes ADRs 0048 and 0055, which kept `rotular-item` in the core.

## Context

`rotular-item` labeled every kind of item. Almost all of it is about a conversation: who acts now, the subject, the lists of WhatsApp, and the labels of email. The part about pull requests was small, and only skills of `engineering` used it.

## Decision

- `rotular-item` moves to `messages` as `rotular-conversa`, since it now labels only email and WhatsApp conversations. The old name stays in its `aliases`.
- The label of a pull request goes to `criar-pull-request`: read the labels that exist, apply them when the pull request opens, swap the one that says it is blocked, and read them back.
- `atender-revisao-de-pull-request` and `levantar-contexto-do-pull-request` cite `criar-pull-request` for it, so `engineering` does not depend on `messages`.
- The skills of the core, `finance`, `retail`, and `voice` that label a conversation name `messages` and say what to do without it.

## Consequences

- `core:rotular-item` becomes `messages:rotular-conversa`, which is a breaking change.
- A project that sets parameters under `rotular-item` moves them to `rotular-conversa`.
- A skill that labeled a pull request with `rotular-item` follows `engineering:criar-pull-request`.
- The core keeps 28 skills.
