---
locale: en
---

# Move the skills of clothes, money, selling, and profiles to their plugins

## Status

Accepted. Third and fourth steps of version 2.0 (#884), after ADR 0046.

## Context

After ADR 0046, the core still had 129 skills, and some of them serve one area only. A project that sells no clothes carried the names and descriptions of the skills of fabrics, prints, and textile compositions.

The name of a skill is not enough to choose its area. `gerenciar-pedidos-de-delivery` sounds like selling, but it checks the food orders that a person made against the expenses.

## Decision

- `fashion` gets `acompanhar-producao-de-produto-fisico`, `definir-aplicacao-textil`, `definir-composicao-textil`, `definir-estampa`, and `definir-tecido`.
- `finance` gets `atualizar-cadastro-fiscal`, `definir-ativo-imobilizado`, `definir-cartao`, `definir-codigo-fiscal`, `gerenciar-pedidos-de-delivery`, and `registrar-ciclo-do-ativo`.
- `retail` gets `registrar-preco-de-produto-fisico` and `sincronizar-estoque-dos-canais`.
- `content` gets `analisar-perfil-social` and `capturar-perfil-social`, with the output model `perfil-social`, which only the first one uses.
- `definir-perfil-social` stays in the core, next to `definir-pessoa` and `definir-empresa`. Seven core skills and five plugins cite it, so moving it would leave all of them with a missing part.
- `diagnosticar-funil` does not go to `content`, because a social network is a channel and not a funnel. The next step of the stack moves it to `relationship`, and extends it from the sale to a company to the sale to a person and the experience of a customer. `retail` was the other option, but it serves only who sells products.

## Consequences

- `core:<name>` becomes `<plugin>:<name>` for 16 skills, which is a breaking change. `docs/runbooks/migrate-to-2.md` has the names.
- The core keeps 113 skills.
- A skill that cites one of the moved skills names its plugin, as ADR 0046 decides.
