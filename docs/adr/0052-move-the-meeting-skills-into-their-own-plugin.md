---
locale: en
---

# Move the meeting skills into their own plugin

## Status

Accepted. Ninth step of version 2.0 (#884), after ADR 0051. ADR 0054 moves `definir-agenda` to `calendar`, and ADR 0057 moves `transcrever-audio-e-video` to `data`.

## Context

Four core skills take care of a meeting after it happens: they find the recording, keep the record, take the tasks out, and publish the minutes. A project that records no meeting carries all of them.

## Decision

- A `meetings` plugin holds `definir-registro-de-reuniao`, `extrair-tarefas-da-reuniao`, `levantar-gravacoes-de-reunioes`, and `publicar-ata-de-reuniao`.
- `definir-agenda` stays in the core, because it serves every kind of event. So does `transcrever-audio-e-video`, which also serves messages and stands.

## Consequences

- `core:<name>` becomes `meetings:<name>` for four skills, which is a breaking change.
- The core keeps 63 skills. They are the shared ones, such as the records of people, companies, and tasks, the calendar, dates, and links.
