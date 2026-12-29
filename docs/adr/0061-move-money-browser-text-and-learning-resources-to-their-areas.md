---
locale: en
---

# Move money, browser text, and learning resources to their areas

## Status

Accepted. Eighteenth step of version 2.0 (#884), after ADR 0060.

## Context

Four more skills of the core belong to an area: the writing of an amount of money, the check of who owns a link, the format of a text sent through the browser, and the page of a class or a course.

## Decision

- `escrever-valor-monetario` moves to `finance`, whose skills cite it the most.
- `verificar-origem-do-link` moves to `messages`, because the link under suspicion comes in a message.
- `formatar-texto-no-navegador` moves to `messages`, because it cares for a text that is sent, and the only skill that cites it is there.
- `definir-recurso-de-aprendizado` moves to `opportunities`, because the page of a class is linked to an opportunity.
- No dependency changes. A skill of another plugin names the plugin. Where skipping the part would leave a wrong result, the skill says how to do it alone: `diagnosticar-funil` reads the page of the resource, and the skills of `retail` and `travel` escape the dollar sign in Notion.

## Consequences

- `core:<name>` becomes `finance:<name>`, `messages:<name>`, or `opportunities:<name>`, which is a breaking change.
- The core keeps 19 skills.
