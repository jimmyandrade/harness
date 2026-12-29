---
locale: en
---

# Move the calendar skills into their own plugin

## Status

Accepted. Seventh step of version 2.0 (#884), after ADR 0049. Adds two dependencies to ADR 0046.

## Context

After ADR 0049, the core still had 78 skills, and 13 of them are about events, schedules, and significant dates. A project that only writes code carried all of them.

`definir-agenda-de-popstar` was a candidate to stay in the core, because it plans a career and not one event. Its result is time kept in the calendar, and it works with `definir-agenda` and `revisar-uso-do-tempo`.

## Decision

- A `calendar` plugin holds `convidar-para-evento`, `definir-agenda`, `definir-agenda-de-popstar`, `definir-convidado`, `definir-cronograma`, `definir-data-significativa`, `definir-jornada-de-producao`, `definir-reserva`, `definir-tipo-do-evento`, `procurar-agenda`, `procurar-data-significativa`, `revisar-uso-do-tempo`, and `sincronizar-cronograma`.
- `opportunities` and `travel` depend on `calendar`, because their work is made of dates: deadlines, fairs, and trips.
- `calendar` does not depend on them. Its skills that cite one of theirs name the plugin and say what to do without it.
- `escrever-data` stays in the core, because every project writes dates.

## Consequences

- `core:<name>` becomes `calendar:<name>` for 13 skills, which is a breaking change.
- The core keeps 65 skills.
- Without the plugin, a skill that hands a date over skips that part and says that `calendar` is missing.
