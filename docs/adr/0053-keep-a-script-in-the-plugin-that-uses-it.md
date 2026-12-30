---
locale: en
---

# Keep a script in the plugin that uses it

## Status

Accepted. Tenth step of version 2.0 (#884), after ADR 0052. Changes ADR 0038, which kept the scripts of the photo skills in the core.

## Context

Seven scripts of `.agents/scripts/` served only skills of `finance`, `photos`, `retail`, and `fashion`. Claude Code copies only the folder of a plugin when it installs it, so a skill of `finance` depended on a file that came with the core.

## Decision

- A script that one skill uses lives in the `scripts/` of that skill, with its tests, its fixtures, and its README: `cnpj_search.js`, `mercado-pago.ts`, `nfe_summary.py`, `google_flow.js`, and `frame_product_photo.py`.
- A script that several skills use lives in `plugins/<plugin>/scripts/<name>/` of the plugin with most of them. `contact-sheet` and `receive-files` go to `photos`. A skill of another plugin names `photos` and says what to do without it.
- `enquadrar-foto-de-produto` moves from `photos` to `retail`, because it prepares the photo for a sales channel.
- `procurar-cnpj` moves from the core to `finance`, next to the `contabilidade` agent. `definir-empresa` and `definir-perfil-social` stay in the core and name `finance`.
- `.agents/scripts/` keeps the scripts of the core and the ones that maintain a repository. ADR 0071 moves them.

## Consequences

- `core:procurar-cnpj` becomes `finance:procurar-cnpj`, and `photos:enquadrar-foto-de-produto` becomes `retail:enquadrar-foto-de-produto`, which is a breaking change. So is the path of each script.
- The core keeps 62 skills.
