# language: pt

Funcionalidade: Definir expografia

  Regra: cada montagem é uma expografia com a própria janela

    Exemplo: a ordem da arara muda no meio do dia
      Dado que o ponto tem uma expografia aberta desde as 10h
      Quando a pessoa avisa que trocou a ordem da arara às 15h30
      Então a habilidade cria uma expografia nova, derivada da anterior, com início às 15h30
      E fecha a anterior às 15h30

  Regra: a peça é a unidade, com motivo

    Exemplo: uma peça sem motivo
      Dado que o plano tem uma peça sem motivo
      Quando a habilidade valida o plano
      Então ela pergunta o motivo à pessoa antes de gravar

  Regra: replicar em outro horário cria uma expografia derivada

    Exemplo: a montagem que vendeu vai para a próxima feira
      Dado que uma expografia de um ponto anterior foi escolhida para replicar
      Quando a habilidade replica para o próximo ponto, em outro dia
      Então ela cria uma expografia nova, derivada da origem, com as peças copiadas
