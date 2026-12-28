---
name: passagem-de-turno-do-whatsapp
description: Formato da passagem de turno do atendimento no WhatsApp, o que quem sai entrega a quem entra, seja pessoa ou agente de IA, com as conversas abertas e o estado de cada uma, os envios com sim, os combinados e as regras de quem recebe sendo agente de IA.
metadata:
  version: "0.1.0"
---

## Contexto

Use este modelo quando o turno de atendimento no WhatsApp passa de quem sai para quem entra: de pessoa para pessoa, de agente de IA para agente de IA, ou entre os dois. Quem entra não herda a conversa de quem saiu e só sabe o que a passagem diz. A habilidade `usar-whatsapp-web` lê este modelo quando a sessão dona passa a vez a uma sessão nova.

Cada item vem do que quem sai sabe naquele momento. O que não tem detalhe fica com o que se sabe, sem dedução. A conversa interna, com alguém da equipe, fica separada do atendimento.

## Formato

# Passagem de turno: <conta> — <data e hora>

**Quem passa:** <pessoa ou sessão>
**Quem recebe:** <pessoa ou sessão>

**Conversas abertas:**
- <conversa como a lista mostra>: <assunto>; <quem age agora>; <o que o contato espera e desde quando>

**Envios com sim já dado:**
- <conversa>: <texto aprovado>

**Combinados e prazos:**
- <conversa>: <o que foi prometido e até quando>

**Conversas internas com a equipe:**
- <conversa>: <o que foi perguntado e o que falta>

**Lembretes:**
- A mensagem enviada se edita por 15 minutos: use esse prazo para corrigir um texto errado.

**Quando quem recebe é agente de IA:**
- A aba é uma só, no Claude in Chrome, no grupo que a sessão já tem. Liste as abas antes de abrir.
- Só a dona envia, e o sim da pessoa vale na conversa da própria dona, nunca em outra sessão.
- As outras sessões pedem leitura por mensagem entre sessões.

## Estilo

Escreva no idioma das respostas do projeto, um item por linha. Nome de conversa como a lista do WhatsApp mostra. Seção sem item mostra "Nenhuma". A seção de agente de IA sai quando quem recebe é pessoa.
