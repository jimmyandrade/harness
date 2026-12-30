---
locale: en
---

# Say when to learn in the output style

## Status

Accepted. Changes where ADR 0025 puts the learning loop, and what `perguntar` means. Refs #885 and #887.

## Context

ADR 0025 takes the learning loop out of the skills and puts it in the project instructions: the `AGENTS.md` of the core and the `agents-md` model. Two things changed since then.

- ADR 0029 keeps only parameters in the project instructions, and ADR 0033 puts the rules of every answer in the `responder-a-pessoa` output style. The `AGENTS.md` of the core is not loaded by other projects, and the output style comes with the core plugin.
- `evoluir-habilidade` records a lesson without asking whether the person wants the commit. ADR 0025 describes `perguntar` as one question per session.

## Decision

- The rule is in the `responder-a-pessoa` output style, in `Depois de uma habilidade`, with `Modo de aprendizado` as a parameter of the style.
- The `agents-md` model repeats it in short, for Cursor and Codex, as ADR 0059 did for the rules on asking the person.
- The `AGENTS.md` of the core only sets `Modo de aprendizado` in `Global`.
- `perguntar` and `sim` record the lesson and open the pull request, as they do today. `não` records nothing. No new question is added.
- A run with no lesson ends without a word about it.
- No skill has the parameter or the last step, and the checker rejects both. Only `evoluir-habilidade` declares the parameter, because it follows it.
- A skill left without parameters keeps the section, with the sentence `Esta habilidade não tem parâmetros.` in place of the block.
- The skill graph draws `evoluir-habilidade` again. ADR 0025 hid it because every skill pointed to it.

## Consequences

- A project that uses neither the output style nor the section of the model has no reminder.
- A value of `Modo de aprendizado` under the name of a skill stops working, and only `Global` counts.
- Changing how learning works is one edit in the style and one in the model.
