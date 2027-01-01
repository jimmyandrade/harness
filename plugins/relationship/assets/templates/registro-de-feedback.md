---
name: registro-de-feedback
description: Formato do registro de um feedback ou de uma interação de cliente, com o que vai em cada propriedade e o aviso que ocupa o corpo da página para ninguém escrever nele.
metadata:
  version: "0.2.0"
---

## Contexto

Use este modelo para gravar ou revisar um item da lista de feedbacks. A habilidade `definir-feedback-de-cliente` lê este modelo quando grava o registro. Os nomes das propriedades vêm do mapeamento de dados do projeto.

## Formato

Nas propriedades:

- Conteúdo bruto: <todas as mensagens da pessoa, com as palavras dela, na ordem>
- Data e hora: <quando a pessoa escreveu ou falou>
- Tipo de interação: <o item da lista de tipos, como mensagem direta ou menção>
- Formato de conteúdo: <o item da lista de formatos, como a mensagem direta de uma rede>
- Perfil que interagiu: <o perfil de quem escreveu>
- Perfil alvo: <o perfil da marca que recebeu>
- Canal: <calculado a partir do perfil que interagiu, sem preencher à mão>
- Produto: <relação com cada produto citado>
- Objetivo do fechamento do loop: <o que a resposta precisa resolver>
- Sugestão de fechamento do loop: <a resposta proposta, antes do envio>
- Fechamento do loop: <a resposta enviada, com o texto exato; vazio enquanto nada foi enviado>

No corpo, só este aviso, num callout, com os nomes reais das propriedades:

> **Orientações para registrar feedbacks e interações**
>
> - **Não escreva no corpo desta página.** Cada dado tem uma propriedade própria.
> - <uma linha por propriedade, com o que vai nela>
> - Pendências, decisões e correções vão em comentários datados, sem repetir o que já está nesta página.
> - Falta uma propriedade para o dado? Sugira a propriedade nova, em vez de usar o corpo.

## Estilo

O aviso é o mesmo em todo registro e fica também no modelo de página da lista, para o item novo já nascer com ele. O conteúdo bruto e o fechamento do loop são cópias, sem resumo nem correção. Uma propriedade sem fonte fica vazia, e a resposta diz qual ficou e por quê.
