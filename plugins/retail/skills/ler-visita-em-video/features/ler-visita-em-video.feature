# language: pt

Funcionalidade: Ler visita em vídeo

  Regra: a leitura roda no Mac e abre uma imagem só

    Exemplo: visita simulada
      Dado que há um vídeo de 61 segundos de uma pessoa no estande
      Quando a habilidade lê o vídeo
      Então ela mostra as fases com os segundos e abre só a folha de quadros

  Regra: o manequim não vira visita

    Exemplo: estande vazio com manequim
      Dado que o Vision acha a pose do manequim sem caixa de pessoa
      Quando a habilidade separa as fases
      Então o trecho fica como estande vazio

  Regra: o que a imagem não mostra fica como inferido

    Exemplo: devolução fora do quadro
      Dado que a pessoa sai de mãos vazias sem que a devolução apareça
      Quando a habilidade converte as fases em eventos
      Então a devolução entra marcada como inferida
