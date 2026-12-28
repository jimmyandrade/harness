---
locale: en
---

# Keep every agent in a plugin

## Status

Accepted. Refines ADR 0041.

## Context

The core manifest sets `agents` to load the agents of the area plugins. Claude Code then ignores the default `agents/` folder, so the 45 agents there never loaded.

Most of them serve music or the production of shows, events, and shoots, and no area plugin covered either.

## Decision

- Every agent lives in `plugins/<plugin>/agents/`. The root `agents/` folder is gone, and the plugin test fails if it comes back.
- Two new area plugins, `music` and `production`, hold skills and agents like the others. They start with agents. `production` is one plugin for shows, events, film, video, and fashion shoots, because roles such as casting, set, and location serve all of them.
- The agents that serve any project live in `plugins/core/agents/`.
- The core lists the agents of the plugins it already loaded before this decision and of `plugins/core/`. It does not load `music` or `production`. A skill that moves from the core to one of them stays listed in the core manifest by its own folder until 2.0, so its `core:<name>` keeps working.
- Every agent has a `description`, which the main agent reads to choose it.

## Consequences

- A project that works with music or production enables those plugins. Others do not carry the 28 agents in their catalog.
- The core loads 17 more agents, and their descriptions take room in every session.
- The `core` folder in `plugins/` now holds agents too. It is still not a plugin of the marketplace.
