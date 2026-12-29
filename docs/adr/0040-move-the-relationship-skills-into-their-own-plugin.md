---
locale: en
---

# Move the relationship skills into their own plugin

## Status

Accepted. ADR 0048 moves the skills that write and send messages to the `messages` plugin.

## Context

The core holds the skills of the relationship with customers, and the community manager agent sat in the root `agents/` folder, which no plugin manifest loads. Looking at one customer and looking at the community are different jobs. It is one more step of #884.

## Decision

A `relationship` area plugin holds `atender-cliente`, `registrar-atendimento`, `analisar-atendimento`, `definir-feedback-de-cliente`, and `configurar-agente-de-ia-no-whatsapp`, and the agents `gestao-de-comunidade` and `analista-de-experiencia-do-cliente`.

The skills that write and send messages stay in the core, as ADR 0036 decides. `supervisao-de-vendas` stays in `retail`, since it reviews the sale.

Each skill keeps its name. Until 2.0 the core keeps loading the folder and the agent files of the plugin, so every `core:<name>` keeps working.

## Consequences

- From 2.0 on, a project that does not serve customers or a community leaves the plugin off.
- Some core skills still name a skill of this plugin to hand a case over. Before 2.0, each of those mentions has to work without the plugin.
- A Cursor project that links only `.agents/skills` no longer sees the moved skills.
