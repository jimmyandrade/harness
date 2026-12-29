---
locale: en
---

# Move the calendar skills into their own plugin

## Status

Accepted. Eleventh step of version 2.0 (#884), after ADR 0053. Changes ADR 0052, which kept `definir-agenda` in the core.

## Context

Fourteen core skills keep the calendar: its events, its guests, the use of time, and its dates. A project that only writes code carried all of them. `escrever-data` is also cited by skills of `messages`, `opportunities`, `retail`, and `travel`, because it computes the weekday.

## Decision

- A `calendar` plugin holds `convidar-para-evento`, `definir-agenda`, `definir-agenda-de-popstar`, `definir-convidado`, `definir-cronograma`, `definir-data-significativa`, `definir-jornada-de-producao`, `definir-reserva`, `definir-tipo-do-evento`, `escrever-data`, `procurar-agenda`, `procurar-data-significativa`, `revisar-uso-do-tempo`, and `sincronizar-cronograma`. The script `weekday.py` goes with `escrever-data`.
- The calendar and the events stay in one plugin for now. A separate plugin for events waits for a reason to install one without the other.
- `meetings`, `messages`, `opportunities`, and `travel` depend on `calendar`, because most of what they do ends in a date or an event. The other plugins and the core name it and say what to do without it.
- `definir-cronograma` goes too. It creates no event, but it keeps the stages that `sincronizar-cronograma` takes to the calendar.

## Consequences

- `core:<name>` becomes `calendar:<name>` for fourteen skills, which is a breaking change.
- The core keeps 48 skills.
- A project with only the core has no skill that computes the weekday, and `definir-tarefa` says that the plugin is missing.
