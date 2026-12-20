# language: pt

Funcionalidade: Analisar expografia

  Regra: a comparação mostra onde cada expografia perde gente

    Exemplo: duas montagens do mesmo sábado
      Dado que a montagem da manhã e a da tarde têm 40 visitas cada
      Quando a habilidade compara as duas
      Então ela mostra a taxa de cada etapa e a etapa com a maior perda de cada uma

  Regra: só a amostra suficiente sustenta uma conclusão

    Exemplo: poucas visitas
      Dado que uma expografia tem 8 visitas e o mínimo é 30
      Quando a habilidade compara as expografias
      Então essa expografia sai marcada como amostra insuficiente e fica fora da escolha

  Regra: a sugestão parte da expografia que converteu mais

    Exemplo: próxima expografia
      Dado que a montagem da tarde converteu mais
      Quando a habilidade sugere a próxima expografia
      Então a sugestão cita a montagem da tarde, muda uma coisa só e traz a hipótese
