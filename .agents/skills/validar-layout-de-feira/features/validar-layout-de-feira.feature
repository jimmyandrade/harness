# language: pt

Funcionalidade: Validar o layout de uma feira

  Regra: restrição da organização é veto

    Exemplo: a organização proíbe arara numa baia central
      Dado que a negociação registra que a organização não aceita arara na baia pedida
      E que o negócio leva uma arara
      Quando a habilidade confere a baia
      Então ela marca a baia como vetada, com a data e quem disse
      E não a sugere como alternativa

  Regra: o histórico das edições conta

    Exemplo: baia atrás da pilastra já recusada
      Dado que um comentário de uma edição anterior diz que a baia fica atrás da pilastra
      Quando a organização oferece essa baia de novo
      Então a habilidade diz que ela perde visibilidade, citando a edição

  Regra: regra a confirmar fica pendente

    Exemplo: a organização ainda vai dizer a partir de qual baia a arara é permitida
      Dado que a organização disse que vai confirmar o limite
      Quando a habilidade monta a tabela
      Então ela marca o limite como pendente, com quem deve responder
      E não dá nenhuma baia como liberada por esse motivo

  Regra: layout de organização passa pelos cinco critérios

    Exemplo: uma baia fica colada à pilastra
      Dado que um layout projetado tem uma baia encostada numa pilastra
      Quando a habilidade confere as opções
      Então ela reprova a opção no critério da pilastra
      E devolve a opção a projetar-layout-de-feira com o motivo

  Regra: o mapa vem das fontes antes de vir da pessoa

    Exemplo: a organização mandou o mapa pelo WhatsApp
      Dado que a organização mandou o mapa como imagem na conversa
      E que o ponto de contato da edição não tem o mapa
      Quando a habilidade precisa do mapa
      Então ela lê o mapa na conversa, sem pedir à pessoa
      E o anexa ao ponto de contato da edição, com a data do envio

    Exemplo: uma edição anterior não tem mapa em fonte nenhuma
      Dado que o ponto de contato de uma edição anterior não tem mapa
      E que a conversa daquela época não traz mapa
      Quando a habilidade confere o histórico
      Então ela lista a edição como lacuna de mapa

    Exemplo: a mídia antiga não carrega no WhatsApp Web
      Dado que a imagem do mapa de uma edição antiga não abre no WhatsApp Web
      Quando a habilidade precisa desse mapa
      Então ela pede a exportação da conversa inteira, com mídia
      E não pede a imagem solta à pessoa
