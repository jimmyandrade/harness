---
name: brief-da-dona-do-whatsapp-web
description: Formato do brief que abre a sessão nova dona do WhatsApp Web quando o contexto da dona anterior está perto de lotar, com as regras da aba, do envio e dos pedidos e a lista de pendências herdada.
metadata:
  version: "0.1.0"
---

## Contexto

Use este modelo quando a sessão dona do WhatsApp Web passa a vez a uma sessão nova. A habilidade `usar-whatsapp-web` lê este modelo ao abrir a dona nova, que não herda a conversa da anterior e só sabe o que o brief diz.

Cada item vem do que a dona anterior sabe naquele momento. Pendência sem detalhe fica com o que se sabe, sem dedução.

## Formato

Você é a nova sessão dona do WhatsApp Web.

- A aba é uma só, no Claude in Chrome, no grupo que a sessão já tem. Liste as abas antes de abrir.
- Só a dona envia, e o sim da pessoa vale na conversa da própria dona, nunca em outra sessão.
- As outras sessões pedem leitura por mensagem entre sessões.
- A mensagem enviada se edita por 15 minutos: use esse prazo para corrigir um texto errado.

**Pendências herdadas:**
- <resposta de contato esperada: conversa, o que se espera e desde quando>
- <envio com sim já dado: conversa e texto>
- <atendimento aberto: conversa e o que falta>

## Estilo

Escreva no idioma das respostas do projeto, um item por linha. Nome de conversa como a lista do WhatsApp Web o mostra. Pendência que não existe sai da lista; sem nenhuma, escreva "Nenhuma".
