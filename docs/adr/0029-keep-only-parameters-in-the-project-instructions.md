---
locale: en
---

# Keep only parameters in the project instructions

## Status

Accepted. It builds on ADR 0008, which keeps the parameter tree in the frontmatter of the `AGENTS.md`. ADR 0059 brings one rule back to the `agents-md` model, for the tools that do not read an output style.

## Context

The `AGENTS.md` of this repository loads in every session and is measured like a skill body. It reached 4992 of the 5000 `Tokens do corpo`, so the next rule would not fit. Its rules also grew into long paragraphs, where any change shows the whole block in the diff.

A rule in the project instructions also fails where it matters: the agent that runs a skill follows the skill, and a rule about that task that lives somewhere else is easy to miss.

## Decision

The `AGENTS.md` stops growing. A new rule goes to the skill of the task it is about, by `evoluir-habilidade`, or to a new skill when no skill covers it, by `criar-habilidade`. This holds also for a rule that applies to every task.

The rules that are already in the `AGENTS.md` move to their skills one at a time, each move in its own pull request. Ideally the `AGENTS.md` keeps only parameters, in `metadata.parameters`. Until a rule moves, it stays where it is.

## Consequences

- The `AGENTS.md` only shrinks. A change that adds a rule to it is refused in review.
- Each moved rule is read by the agent that runs the skill where it matters.
- The fixed rules that the `agents-md` output model copies into every project, and the Notion part of the instructions, need their own destination before they can leave. That is part of the migration.
- A rule shared by many skills may need a new skill that the others cite, instead of a copy in each one.
