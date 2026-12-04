---
name: historia-de-usuario
description: Formato da história de usuário de uma demanda, com a história, as premissas, o escopo, o que fica de fora, os critérios de aceitação, as notas técnicas, os textos da interface e as observações não técnicas.
metadata:
  version: "0.1.0"
---

## Contexto

Use este modelo para escrever, revisar ou refinar uma história de usuário. A habilidade `definir-historia-de-usuario` lê este modelo. A história descreve a demanda antes de ser feita e vive na tarefa. Quando a entrega sai, cada critério de aceitação vira um requisito numerado no `spec.md` da funcionalidade, como o modelo `especificacao-de-funcionalidade` manda.

## Formato

```markdown
## História de usuário

- **Como** <quem vive a experiência>
- **Eu quero** <o que a pessoa quer fazer>
- **De forma que** <o benefício para ela>

## Premissas

- <O que se assume como verdade para a história valer.>

## Escopo

- [ ] <Entrega que faz parte desta história.>

## Fora do escopo

- <O que não será feito agora, quando alguém poderia esperar.>

## Critérios de aceitação

### AC1 — <título curto>

- Dado que <estado inicial>
- Quando <ação ou evento>
- Então <resultado observável>

## Notas técnicas

- <Restrição, integração ou ponto de atenção para quem implementa.>

## Textos da interface

| Lugar | Texto |
| --- | --- |
| Título da tela ou da etapa | <texto> |
| Descrição ou instrução | <texto> |
| Label de <campo> | <texto> |
| Placeholder de <campo> | <texto> |
| Texto de ajuda de <campo> | <texto> |
| Opção de <checkbox ou radio> | <texto> |
| Botão principal | <texto> |
| Botão secundário | <texto> |
| Erro de <validação> | <texto> |
| Sucesso | <texto> |

## Observações não técnicas

- <Combinado com o negócio, prazo de comunicação, quem avisar.>
```

## Estilo

- Cada critério de aceitação começa com "Dado que" e tem um resultado que dá para conferir.
- O escopo é uma lista de caixas, uma entrega por item.
- Uma seção que não se aplica sai, em vez de ficar vazia. Os textos da interface só saem quando a história não tem tela, etapa nem formulário.
- Os textos da interface trazem todos os textos que aparecem, inclusive os de uma funcionalidade "Em breve", com o estado "Em breve" dito na linha.
- A história não traz o como da implementação: as notas técnicas apontam restrições, e o como fica na descrição do pull request.
