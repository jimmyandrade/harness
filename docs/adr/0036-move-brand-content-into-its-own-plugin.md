---
locale: en
---

# Move brand content into its own plugin

## Status

Accepted. ADR 0044 moves the vocabulary and the tone of voice to the `voice` plugin, and ADR 0045 moves technical writing to `engineering`.

## Context

The core holds every skill about writing. Some of them are the voice of the brand: the vocabulary engine, the skills that read and write the glossary, `redigir-com-tom-de-voz`, `perfilar-tom-de-voz` and the skills that write and send messages. More than 40 core skills use them, from a WhatsApp reply to a code review comment.

Others are brand content: copywriting, post captions, carousels, Reels, video scripts, content ideas, polls, the content calendar and campaigns, comments on other accounts' posts, and visibility in search and AI answers. A business that only sells loads them in every turn without using them, and the agents that do this work, such as the copywriter and the SEO and GEO specialist, sit among the agents of music and events.

An area plugin depends on the core, and the core never depends on an area plugin.

## Decision

Brand content moves into the `content` area plugin, with its skills and its agents: `copywriter`, `roteirista`, `especialista-de-seo-geo`, `estrategista-de-redes-sociais`, `gestao-de-redes-sociais` and `gestao-de-trafego`.

The voice of the brand stays in the core, because core skills use it. Technical writing, such as commits, pull requests, code review and repository documents, stays in the core too. The product text stays in `retail`, next to publishing, and calls the copywriter.

Each skill and agent keeps its name. Until 2.0 the core keeps loading the folder and the agent files of the plugin, as it does for `finance`, `retail` and `travel`, so every `core:<name>` keeps working.

## Consequences

- From 2.0 on, a business that does not make content leaves the plugin off and stops loading its skills.
- Content skills keep calling the voice skills of the core, in the direction an area plugin is allowed to depend on.
- A new content skill or agent goes into the plugin, not into the core.
