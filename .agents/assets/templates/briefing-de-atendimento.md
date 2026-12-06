---
name: briefing-de-atendimento
description: Formato do briefing que resume um atendimento falado a uma pessoa cliente, separando quem atendeu da pessoa cliente, com as peças, o interesse, as perguntas, os combinados e as correções feitas na transcrição.
metadata:
  version: "0.1.0"
---

## Contexto

Use este modelo para resumir um atendimento falado, como uma conversa de venda num ponto de contato presencial, depois de transcrito. A habilidade `registrar-atendimento` lê este modelo ao escrever o briefing, e a `analisar-atendimento` o lê junto com a transcrição bruta, que continua guardada inteira.

O briefing é um resumo e não substitui a transcrição. Cada campo traz só o que a conversa mostra, e o que ela não mostra fica como não esclarecido, sem dedução. Quem atendeu é uma pessoa do time e nunca a pessoa cliente, mesmo que a transcrição troque as falas.

## Formato

# Atendimento: <peça ou assunto principal>

**Data e hora:** <data e hora do atendimento>
**Ponto de contato:** <feira, loja ou local, ou "não informado">
**Quem atendeu:** <pessoa do time, como informada>
**Pessoa cliente:** <nome, ou "não se identificou">
**Origem da transcrição:** <nota de reunião | áudio transcrito localmente>
**Aviso de gravação:** <dado | não dado | não confirmado>
**Resultado:** <vendeu | não vendeu | vai pensar | retorno combinado | não mostrado pela conversa>

## Peças apresentadas

- <nome da peça no cadastro de produtos>: <preço, tamanho ou condição dita na conversa>

## Interesse

- <peça em que a pessoa cliente demonstrou interesse e como demonstrou, ou "nenhum demonstrado">

## Perguntas e objeções da pessoa cliente

- <pergunta ou objeção>: <o que quem atendeu respondeu, ou "sem resposta">

## O que quem atendeu disse, na ordem

1. <abertura, como a pessoa foi abordada>
2. <o que foi apresentado a seguir>
3. <como a conversa terminou>

## Combinados e próximo passo

- <retorno combinado, contato pedido ou "nenhum combinado">

## Correções feitas na transcrição

- <termo como a transcrição escreveu> → <termo certo>

## Pontos não esclarecidos

- <o que a conversa não mostra e faria diferença saber>

## Estilo

Escreva no idioma das respostas do projeto, com o nome da marca e das peças como o cadastro os grafa. Cada campo do cabeçalho cabe numa linha. Não dê nota nem opinião sobre a abordagem: o briefing diz o que aconteceu, e a avaliação é da análise.

Em `O que quem atendeu disse, na ordem`, descreva o que foi dito sem copiar a transcrição. Não cite a transcrição inteira nem uma fala longa, porque a transcrição bruta já está guardada.

Quando a transcrição troca as falas, corrija pelo conteúdo e liste a troca em `Correções feitas na transcrição`. Na dúvida sobre quem disse o quê, não escreva o briefing e pergunte.
