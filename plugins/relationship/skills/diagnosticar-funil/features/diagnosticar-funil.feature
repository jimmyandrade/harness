# language: pt

Funcionalidade: Diagnosticar funil
  O diagnóstico diz de que funil é o caso, em que etapa ele está e qual evidência sustenta isso, com as etapas que o próprio negócio descreve.

  Regra: o funil sai de quem está do outro lado e do que a pessoa quer saber

    Exemplo: Organização que pode comprar ou contratar
      Dado que uma organização respondeu a uma proposta
      Quando a pessoa pergunta em que etapa estamos
      Então o funil é o de venda para empresas

    Exemplo: Pessoa que quer comprar para si
      Dado que uma pessoa perguntou o preço de um produto numa mensagem direta
      Quando a pessoa que opera a sessão pergunta em que etapa ela está
      Então o funil é o de venda ao cliente final, e a rede social é só o canal

    Exemplo: Pessoa que já comprou
      Dado que uma pessoa cliente recebeu o pedido e não respondeu ao pós-venda
      Quando a pessoa pergunta como está a experiência dela
      Então o funil é o de experiência do cliente

    Exemplo: Dois funis cabem
      Dado que uma pessoa cliente voltou a perguntar o preço de outro produto
      Quando o pedido não diz se é sobre a compra nova ou sobre a experiência
      Então a resposta traz a etapa nos dois funis, sem juntá-los

  Regra: as etapas vêm dos recursos daquele funil

    Exemplo: Funil sem recursos
      Dado que só o funil de venda para empresas tem recursos de aprendizado
      Quando o caso é de experiência do cliente
      Então a habilidade pede os recursos desse funil e para, sem usar as etapas do outro

    Exemplo: Evidência que não sustenta uma etapa
      Dado que a pessoa só reagiu com um coração a uma publicação
      Quando a habilidade diagnostica
      Então ela diz que a etapa é incerta, o que falta saber e a próxima pergunta
