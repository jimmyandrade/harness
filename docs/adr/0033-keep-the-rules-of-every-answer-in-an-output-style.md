---
locale: en
---

# Keep the rules of every answer in an output style

## Status

Accepted. It replaces the part of ADR 0029 that sends a rule for every task to a skill, for the rules of every answer to the person.

## Context

ADR 0029 moved the rules out of the project instructions into skills, and the rules for answering the person went to the `responder-a-pessoa` skill. A skill loads only when it is called or when the task matches its description. The rules of an answer, such as saying the result in the first sentence or naming each pending item, apply to every response, so they failed whenever the skill did not trigger.

Claude Code has output styles for this: a style goes into every request of the session, and a plugin can ship one in its `output-styles/` folder. The agent in Notion has no output style, and it reads the project instructions page that the sync writes.

## Decision

The rules of every answer to the person live in the `responder-a-pessoa` output style of the core plugin, at `output-styles/responder-a-pessoa.md`, with `keep-coding-instructions: true` so the coding instructions of Claude Code stay. The `responder-a-pessoa` skill is removed.

A project picks the style with `"outputStyle": "core:responder-a-pessoa"` in its `.claude/settings.json`. Claude Code names an output style that comes from a plugin `<plugin>:<name>`, so the bare name does not load it. The core does not force it with `force-for-plugin`, so a person can still choose another style.

The Notion sync appends the body of each output style of the core to the project instructions page, after the instructions and before the parameters, so the agent in Notion follows the same text. The file in `output-styles/` is the only source.

An output style declares its parameters in a `## Parâmetros de configuração` block, like a skill, and the parameter check reads them under the file name.

## Consequences

- The rules of an answer apply to every response in Claude Code, with or without a matching skill.
- A project that does not set `outputStyle` does not get the rules in Claude Code. The runbook of each project sets it.
- The Notion instructions page grows by the text of the style, and republishes when the core pin moves.
- A skill that cited `responder-a-pessoa` cites the output style instead.
- Whether the Code tab of the desktop app applies a project output style is checked in a real session, since the documentation does not say.
