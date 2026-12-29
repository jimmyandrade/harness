---
locale: en
---

# Move the vocabulary and the tone of voice into their own plugin

## Status

Accepted. Changes ADR 0036, which kept these skills in the core, and ADR 0019, which starts the vocabulary server from the core. ADR 0046 ends the transition it describes. ADR 0048 moves the skills that write and send messages to the `messages` plugin.

## Context

ADR 0036 kept the voice of the brand in the core because more than 40 core skills use it. Version 2.0 is near, and from it on the core stops loading the area plugins. A project that only writes code still carries eight skills about vocabulary and tone.

## Decision

- A `voice` area plugin holds `definir-vocabulario`, `classificar-estado-do-termo`, `validar-plano-de-vocabulario`, `gravar-termos-no-vocabulario`, `procurar-variacao-de-termo`, `consultar-vocabulario`, `redigir-com-tom-de-voz`, and `perfilar-tom-de-voz`.
- The skills that write and send messages stay in the core. `conferir-termo-de-outro-idioma` stays too, since it checks what a word means in its culture and not how the brand speaks. ADR 0060 moves it to `voice`.
- The code of the vocabulary engine moves from `vocabulary/api/` to `plugins/voice/mcp/vocabulary/`, because a plugin installed from the marketplace has only its own folder. The plugin has its own `package.json` and lockfile, as `photos` has, and Release Please writes the version of the release in it.
- The marketplace entry of `voice` declares the server. Until 2.0 the core manifest declares it too, with the launcher in the folder of the plugin, so `plugin:core:vocabulary` keeps working. In 2.0 the core stops declaring it.
- `vocabulary/` keeps the build, the documents of the engine, and the schemas of the glossary. The build still writes `vocabulary/dist/`, so `node_modules/harness/vocabulary/dist/`, the package exports, and the address in `$schema` do not change.
- Each skill keeps its name. Until 2.0 the core keeps loading the folder of the plugin, so every `core:<name>` keeps working.

## Consequences

- From 2.0 on, a project that writes in the voice of a brand enables the plugin. The others stop loading the eight skills.
- Before 2.0, each mention of these skills in the core has to work without the plugin, and the area plugins that write text, such as `content`, need `voice` as a dependency.
- Until 2.0, a project with the core and this plugin sees the skills and the server twice. `/mcp` disables one of the servers.
- A Cursor project that links only `.agents/skills` no longer sees them.
