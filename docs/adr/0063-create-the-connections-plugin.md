---
locale: en
---

# Create the connections plugin

## Status

Accepted. Twentieth step of version 2.0 (#884), after ADR 0062.

## Context

Two skills of the core are about how a session reaches a service: `contornar-falha-de-ferramenta` tries the other channels when a tool fails, and `usar-gerenciador-de-senhas` signs in without the agent seeing the password. Skills of `content`, `data`, `engineering`, `finance`, `home`, `meetings`, `messages`, and `retail` cite them. `engineering` would make a store install the skills of code, and a support plugin is about the problems of who uses a product, not about the tools of the agent.

## Decision

- A `connections` plugin holds both skills. It depends only on the core.
- `content` and `retail` depend on it, because they open posts and sales channels through it. The other plugins and the core name it and say what to do without it.
- The plugin says how to use a connection. It brings no MCP server: each server stays in the plugin of its area, so a project does not start a server it does not use.
- The `responder-a-pessoa` output style and the `agents-md` model keep the short rule, for a project without the plugin: try the other channels before asking the person, and never work around a permission refusal.

## Consequences

- `core:<name>` becomes `connections:<name>`, which is a breaking change.
- A project without the plugin keeps the short rule, and loses the details, such as what each error of the password manager means.
- The core keeps 13 skills.
