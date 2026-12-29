---
name: especificacao-de-funcionalidade
description: Formato do spec.md de uma funcionalidade, no desenvolvimento guiado por especificação, com o objetivo, os requisitos numerados e testáveis, os cenários de aceitação e os links para a arquitetura e as decisões.
metadata:
  version: "0.1.1"
---

## Contexto

Use este modelo para escrever ou mudar a especificação de uma funcionalidade. A habilidade `escrever-documento-do-repositorio`, do plugin `engineering`, lê este modelo quando o comportamento de uma funcionalidade muda. Cada funcionalidade tem um arquivo `spec.md` na própria pasta, dentro de `Pasta das especificações`, e o `FEATURES.md` aponta para ele.

## Formato

```markdown
---
locale: <idioma>
status: <stable | in-progress | planned>
---

# <Nome da funcionalidade>

## Goal

<Uma ou duas frases: para quem a funcionalidade existe e o que ela resolve.>

## Requirements

- **FR-001:** <O sistema faz uma coisa observável, numa condição.>
- **FR-002:** <...>

## Acceptance scenarios

### FR-001 — <título curto>

- **Given** <estado inicial>
- **When** <ação ou evento>
- **Then** <resultado observável>

## Out of scope

- <O que a funcionalidade não faz, quando alguém poderia esperar que fizesse.>

## Related

- Architecture: <link relativo para a seção do ARCHITECTURE.md>
- Decisions: <link relativo para cada ADR>
- Runbooks: <link relativo para cada runbook>
```

## Estilo

- A especificação diz o que a funcionalidade faz e por quê. O como, como caminhos de arquivo, filas, comandos e bibliotecas, fica no `ARCHITECTURE.md`, nas decisões de arquitetura e nos runbooks, e a seção Related aponta para eles.
- Cada requisito é uma frase só, no presente, com um resultado que um teste consegue conferir. O ID nunca é reaproveitado: um requisito que sai deixa o número vago.
- Cada requisito tem ao menos um cenário de aceitação. O teste que confere o requisito cita o ID no título do `describe` ou num comentário acima dele.
- Uma mudança de comportamento muda o requisito e o cenário na mesma mudança que muda o código, para o diff mostrar a regra nova numa linha.
- O nome de uma propriedade ou de um campo que a pessoa vê na tela fica em negrito, igual à tela.
- Nenhuma release aparece no texto, como `escrever-documento-do-repositorio` manda.
