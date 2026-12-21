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

  Regra: com zonas, a fase diz onde a pessoa está

    Exemplo: pessoa no espelho com a câmera no alto
      Dado que as zonas da câmera marcam o espelho no chão diante dele
      Quando a pessoa fica ali com a peça junto ao corpo
      Então a fase sai com o nome da zona do espelho, sem depender da altura da pessoa no quadro

  Regra: duas câmeras contam uma visita só

    Exemplo: câmera geral e câmera de frente para as araras
      Dado que as duas câmeras gravaram a mesma visita em horários de início diferentes
      Quando a habilidade lê os dois vídeos
      Então as fases saem num relógio só, com a câmera geral valendo onde as duas veem a pessoa
