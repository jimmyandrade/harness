---
locale: en
---

# Create the contacts plugin

## Status

Accepted. Twenty-first step of version 2.0 (#884), after ADR 0063. Changes ADR 0047 and ADR 0053, which kept the skills of companies, people, and profiles in the core, and ADR 0048, which kept `mencionar-pessoa` there.

## Context

Five skills of the core keep who the project deals with: `definir-empresa`, `definir-pessoa`, `definir-perfil-social`, `definir-negociacao`, and `mencionar-pessoa`. Almost every plugin cites them, and being used by many areas does not make a skill part of the core, as ADR 0057 says. They also cite each other, so they move together.

## Decision

- A `contacts` plugin holds the five skills. It depends on `data`, to look for duplicates, and on `places`, because a company and a person link to a city.
- `contacts` does not depend on `voice`. It only needs the spelling of names there, and `voice` starts the vocabulary server. Without `voice`, the spelling comes from the records.
- `content`, `fashion`, `finance`, `meetings`, `messages`, `opportunities`, `purchases`, `relationship`, and `retail` depend on `contacts`, because more than one of their skills records or reads a company or a person.
- `data`, `places`, and `voice` sit below `contacts` or beside it, so they name it instead of depending on it: a cycle does not install. `engineering`, `music`, `travel`, and the core also name it and say what to do without it.
- `definir-negociacao` does not go to `messages`: it also records meetings, and reads the history before a purchase or an application.

## Consequences

- `core:<name>` becomes `contacts:<name>`, which is a breaking change.
- The core keeps 8 skills.
