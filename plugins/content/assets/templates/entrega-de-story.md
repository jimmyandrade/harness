---
name: entrega-de-story
description: O bloco completo de um story para quem publica à mão, com o dia, a hora, o arquivo, a legenda, o produto e a figurinha.
metadata:
  version: "0.2.0"
---

## Contexto

Use este modelo na `criar-imagem-para-rede-social`, em toda mensagem que fala de um story ainda não publicado: a entrega, o ajuste, o pedido de aprovação e a resposta a uma dúvida. A pessoa publica pelo celular e copia tudo da última mensagem, sem procurar nada nas anteriores.

## Formato

```markdown
**<identificador>, "<frase da arte>"**
- Quando: <dia da semana, data e hora>
- Arquivo: <nome do arquivo que vai ao ar, com o link>
- Legenda: <texto pronto para copiar, com até 35 caracteres>
- Marcar: <nome de cada produto, com o link da página dele, ou "nenhum">
- Figurinha: <tipo, cor do fundo, lugar na arte e o que digitar nela, ou "nenhuma">
```

## Estilo

Um bloco por story, na ordem de publicação, com os cinco campos sempre preenchidos. Campo que não mudou é escrito de novo, e nunca vira "igual à anterior" nem "veja acima". O que mudou vai numa frase antes dos blocos. Legenda ou horário que a pessoa ainda não viu leva "(sugestão)".
