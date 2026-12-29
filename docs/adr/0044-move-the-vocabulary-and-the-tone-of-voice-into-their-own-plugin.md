---
locale: en
---

# Move the vocabulary and the tone of voice into their own plugin

## Status

Accepted. Changes ADR 0036, which kept these skills in the core.

## Context

ADR 0036 kept the voice of the brand in the core because more than 40 core skills use it. Version 2.0 is near, and from it on the core stops loading the area plugins. A project that only writes code still carries eight skills about vocabulary and tone.

## Decision

- A `voice` area plugin holds `definir-vocabulario`, `classificar-estado-do-termo`, `validar-plano-de-vocabulario`, `gravar-termos-no-vocabulario`, `procurar-variacao-de-termo`, `consultar-vocabulario`, `redigir-com-tom-de-voz`, and `perfilar-tom-de-voz`.
- The skills that write and send messages stay in the core. `conferir-termo-de-outro-idioma` stays too, since it checks what a word means in its culture and not how the brand speaks.
- The vocabulary engine stays in `vocabulary/`, and its server stays in the core manifest. Projects run it from `node_modules/harness/vocabulary/`, and a plugin installed from the marketplace has only its own folder. Moving it breaks those paths, so it is a decision for 2.0.
- Each skill keeps its name. Until 2.0 the core keeps loading the folder of the plugin, so every `core:<name>` keeps working.

## Consequences

- From 2.0 on, a project that writes in the voice of a brand enables the plugin. The others stop loading the eight skills.
- Before 2.0, each mention of these skills in the core has to work without the plugin, and the area plugins that write text, such as `content`, need `voice` as a dependency.
- Until 2.0, a project with the core and this plugin sees the skills twice.
- A Cursor project that links only `.agents/skills` no longer sees them.
