---
locale: en
---

# Move the fashion photo skills into fashion

## Status

Accepted. It carries out #2178.

## Context

`cadastrar-foto-de-moda` and `tratar-foto-de-moda` record and treat the photos of clothes, but they lived in the core. The core loads the whole folder of `finance`, `retail`, `travel`, and `content` until 2.0, because their skills came from it. It never loaded `fashion`, whose skills were born there, so a plain move would take the two skills from a project that enables only the core.

## Decision

Both skills move into `plugins/fashion/skills/`, with their scripts, references, evals, and scenarios.

Until 2.0 the core lists the folder of each of the two skills, not the folder of `fashion`. `core:cadastrar-foto-de-moda` and `core:tratar-foto-de-moda` keep working, and the other fashion skills stay out of the core.

The scripts they use in `.agents/scripts/` stay in the core. ADR 0053 changes this.

## Consequences

- With `core` and `fashion` both on, each of the two skills shows twice until 2.0.
- In 2.0 the core drops the two entries, and a project that uses the skills enables `fashion`.
- A Cursor project that links only `.agents/skills` no longer sees them.
- A new skill about the photos of clothes goes into `fashion`.
