---
name: analise-de-atendimento
description: Formato da análise de um atendimento falado, com a nota por critério, a evidência da transcrição, a fonte de cada critério, as divergências e as orientações para o próximo atendimento.
metadata:
  version: "0.2.0"
---

## Contexto

Use este modelo para entregar a análise de um atendimento já registrado. A habilidade `analisar-atendimento` lê este modelo ao escrever o resultado. A análise parte da transcrição bruta inteira e do briefing, e cada critério vem de uma fonte de referência do projeto.

A análise diz o que a conversa mostra e o que as fontes pedem. O que a conversa não mostra, ou o que nenhuma fonte cobre, fica dito como tal, sem dedução.

## Formato

# Análise do atendimento: <produto ou assunto principal>

**Atendimento:** <link da linha do atendimento>
**Data da análise:** <data>
**Fontes lidas:** <fonte, com o estado dela, como rascunho ou verificação vencida>

## Resumo

<duas ou três frases: o que funcionou, o que mais pesa e o resultado do atendimento>

## Semáforo

| Critério | Leitura | Em uma frase |
|---|---|---|
| <critério> | <leitura, com a cor> | <o que a conversa mostra> |

## Critérios

### <critério>

- **O que a conversa mostra:** <trecho curto da transcrição bruta, com a hora ou a posição>
- **O que a fonte pede:** <prática, com o link da fonte>
- **Leitura:** <🟢 Atendeu | 🟡 Em parte | 🔴 Não atendeu | Sem fonte | A conversa não mostra>

## Tempo de resposta

- <pergunta da pessoa cliente> → <tempo até a resposta de quem atendeu>

## Divergências

- <ponto em que o briefing e a transcrição bruta divergem, ou em que duas fontes divergem>

## Orientações para o próximo atendimento

### Deve ter

1. <ação concreta, no tom de voz da marca, com o critério que ela melhora e por que pesa tanto>

### Deveria ter

1. <ação, com o critério e o motivo>

### Poderia ter

1. <ação, com o critério e o motivo>

### Não terá agora

- <orientação que não cabe no próximo atendimento, com o motivo>

## Pontos em aberto

- <o que falta saber para avaliar melhor>

## Estilo

Escreva no idioma das respostas do projeto, com a marca e os produtos como o cadastro os grafa. Cite a transcrição em trechos curtos, nunca a conversa inteira. A cor nunca vai sozinha: a palavra ao lado diz o mesmo a quem não distingue as cores ou usa leitor de tela. `Sem fonte` e `A conversa não mostra` ficam sem cor, porque não há o que avaliar. O semáforo traz todos os critérios, na mesma leitura da seção de cada um.

Não dê nota numérica nem compare quem atendeu com outra pessoa.

Cada orientação é uma ação que quem atendeu pode fazer no próximo atendimento, sem repreensão. Entregue todas, sem cortar nenhuma, agrupadas pela prioridade que `priorizar-itens`, do plugin `tasks`, dá pelo impacto no resultado da venda, ou pelo mesmo impacto sem ele, com uma frase de motivo em cada uma. Uma categoria sem orientação sai do texto. Escreva-as no tom de voz da marca.
