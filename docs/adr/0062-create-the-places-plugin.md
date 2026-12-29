---
locale: en
---

# Create the places plugin

## Status

Accepted. Nineteenth step of version 2.0 (#884), after ADR 0061.

## Context

The core still had two skills about places: `definir-localidade-geografica`, for countries, states, and cities, and `definir-local-fisico`, for the venue of an event. The records of companies and people link to a city, so the plugin that will hold those records needs the skills of places below it. The core also had two skills that serve who writes software: the news of a product after a merge, and the disk space of the computer.

## Decision

- A `places` plugin holds `definir-localidade-geografica` and `definir-local-fisico`. It depends on `data`, because both look for duplicates before a new record.
- `opportunities` depends on `places`, because four of its skills confirm the venue or the city. The other plugins and the core name it and say what to do without it.
- `places` does not go inside `opportunities`: companies, people, polls, and cultural references also use cities, and `opportunities` depends on too many plugins for that.
- `comunicar-novidade-do-produto` moves to `engineering`, because the merge of a pull request starts it and its sources are pull requests and commits.
- `liberar-espaco-em-disco` moves to `engineering`, next to `limpar-copias-de-trabalho`, the only skill that cites it.

## Consequences

- `core:<name>` becomes `places:<name>` or `engineering:<name>`, which is a breaking change.
- The core keeps 15 skills.
