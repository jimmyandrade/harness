---
name: rascunho-de-mensagem
description: Formato da resposta que mostra o rascunho de uma mensagem de WhatsApp antes do sim, com a conversa de destino, o que o texto acrescenta, a mensagem citada, o texto e o pedido do sim.
metadata:
  version: "0.1.1"
---

## Contexto

Use este modelo para montar a resposta que mostra o rascunho de uma mensagem a enviar. A habilidade `enviar-mensagem-no-whatsapp` lê este modelo quando gera a saída.

## Formato

### Conversa de destino

<nome da conversa em que a mensagem vai>

### O que o rascunho acrescenta

<uma linha do que o texto diz de novo em relação ao que já foi dito>

### Mensagem citada

<a mensagem a que cada parte responde, com a data; uma por mensagem que responde a algo>

### Texto

<o texto inteiro de todas as mensagens, num bloco de código>

### Widget

<com a ferramenta de widget na sessão: o destinatário, um campo editável por mensagem com a altura do texto inteiro, um botão para copiar e um botão que manda o texto aprovado de volta ao chat>

### Pedido do sim

<a pergunta que pede o sim para esta conversa e este texto, com a frequência e o prazo do acompanhamento quando a mensagem espera resposta>

## Estilo

Cada item do formato vira um heading na resposta, nesta ordem. O widget vem sempre que a sessão tem a ferramenta, além do bloco de código, também quando a sessão só rascunha e outra envia. Vale mesmo quando a ferramenta aparece como carregável. Sem a ferramenta, diga que a sessão não a tem. Se a pessoa editar o texto no widget, a versão dela substitui o rascunho e aparece de novo antes do sim.

Com duas versões, recomende uma e peça o sim a ela.

O texto não usa Markdown: negrito é um asterisco de cada lado, itálico é sublinhado, e não há título nem link entre colchetes.
