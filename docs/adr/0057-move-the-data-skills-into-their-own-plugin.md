---
locale: en
---

# Move the data skills into their own plugin

## Status

Accepted. Fourteenth step of version 2.0 (#884), after ADR 0056. Changes ADR 0052, which kept `transcrever-audio-e-video` in the core.

## Context

The core still had skills that many areas use, such as the ones about duplicates and attachments. Being used by many areas does not make a skill part of the core: a plugin can depend on another one. Claude Code refuses to install plugins that depend on each other in a cycle, so what many plugins use must sit in a plugin that depends on none of them.

## Decision

- A `data` plugin holds `anexar-arquivo`, `anexar-arquivo-no-notion`, `definir-fonte-de-dados`, `identificar-duplicata`, `levantar-fatos-na-fonte`, `mesclar-registro`, `reconhecer-imagem`, and `transcrever-audio-e-video`.
- `reconhecer-imagem` and `transcrever-audio-e-video` turn a file into text. The skills that use them read receipts, conversations, and meetings, and none of `photos` uses them.
- `data` depends only on the core.
- `fashion`, `finance`, `meetings`, `messages`, `opportunities`, `purchases`, and `retail` depend on `data`, because many of their skills look for duplicates, attach files, or read images. The other plugins and the core name it and say what to do without it.
- `recognize.py` looks for the core above it, in the repository, and beside its plugin, in the plugin cache, as `measure.py` does since ADR 0051.
- `procurar-antes-de-perguntar` stays in the core for now. ADR 0059 splits it, and `data` gets the search for a database.

## Consequences

- `core:<name>` becomes `data:<name>` for eight skills, which is a breaking change.
- The core keeps 29 skills.
