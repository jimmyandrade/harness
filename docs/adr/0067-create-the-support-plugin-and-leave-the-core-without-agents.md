---
locale: en
---

# Create the support plugin and leave the core without agents

## Status

Accepted. Twenty-fourth step of version 2.0 (#884), after ADR 0066. Changes ADR 0042, which kept in the core the agents that serve any project.

## Context

The core still had three skills that work together. `investigar-problema` goes from the report of a problem to its cause, `definir-artigo-da-base-de-conhecimento` writes the article it offers at the end, and `capturar-tela-de-passo-a-passo` takes the screenshot of each step of that article.

It also had two agents with an area of their own: the one of metrics and reports, `estrategista-de-dados`, in `analista-de-bi.md`, and the one of tasks, deadlines, and owners, `gestao-de-projeto`.

## Decision

- A `support` plugin holds the three skills. It depends on `data`, for the facts at the source, and on `tasks`, where the investigation is recorded.
- `support` names `contacts`, `messages`, `voice`, `engineering`, `meetings`, and `retail` instead of depending on them. `retail` names `support`, for the article a policy links to.
- `support` is not part of `engineering`: a problem can be a blocked account or a wrong price, and the article serves whoever uses a tool.
- `estrategista-de-dados` goes to `data` and `gestao-de-projeto` goes to `tasks`.
- The core has no agent, so its manifest does not set `agents`. The root `agents/` folder stays forbidden, because Claude Code would now load it.

## Consequences

- `core:<name>` becomes `support:<name>`, `data:<name>`, or `tasks:<name>`, which is a breaking change.
- The core keeps one skill, `evoluir-habilidade`, until #885 is solved.
