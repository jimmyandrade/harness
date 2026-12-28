---
name: descricao-do-pr
description: Formato da parte da descrição de um pull request que conta como a mudança foi feita, com as decisões de implementação, o impacto nos componentes e telas que usam o código alterado e o que olhar no ambiente de dev.
metadata:
  version: "0.2.0"
---

## Contexto

Use este modelo para escrever a descrição de um pull request. A habilidade `criar-pull-request` lê este modelo ao abrir ou atualizar o PR. Quando o repositório tem modelo de PR, as seções dele valem e as partes abaixo entram na seção que conta o que foi feito, cada uma com título próprio.

## Formato

### Decisões de implementação

- <decisão: o que foi escolhido, o motivo e o que ficou de fora>

Entra cada decisão que a pessoa tomou na conversa, com o que ela escolheu e o motivo que deu.

### Impacto

- <componente ou tela que usa o código alterado: o impacto e a evidência dele>

Sem impacto, diz que não houve e como isso foi conferido.

### O que olhar no ambiente de dev

Entra quando o PR tem preview.
Fica num bloco de destaque do GitHub, no início da seção que ensina a testar, para a pessoa ver antes do resto.

```markdown
> [!IMPORTANT]
> **Preview:** <endereço do preview, como link>
> **Open:** <página ou URL pronta para abrir>
> **Look for:** <o que olhar na tela, na aba de rede ou no resultado>
> **Expected:** <o que deve aparecer e o que indica falha>
```

O endereço também entra no passo de como testar, como link, mesmo quando já está no bloco.
O texto do bloco segue `Idioma do PR`, e a sintaxe `[!IMPORTANT]` fica como o GitHub a define.
Sem uma URL pronta, o bloco diz como achar a página e o item, em vez de deixar a pessoa procurar.

## Estilo

- O presente conta o que o código faz.
- A descrição guarda o como e o porquê. A tarefa guarda o escopo e os critérios de aceitação.
- Quando uma pergunta de revisão muda uma decisão, a descrição muda junto.
