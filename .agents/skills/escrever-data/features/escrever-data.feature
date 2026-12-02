# language: pt

Funcionalidade: Escrever data
  Toda data entra no fuso da pessoa, com o dia da semana calculado, e a data relativa de madrugada é confirmada antes de agendar.

  Regra: o dia vem do fuso da pessoa

    Exemplo: Carimbo em UTC
      Dado que o gh traz 01h12 em UTC de 2 de dezembro
      E que o fuso da pessoa é America/Sao_Paulo
      Quando a habilidade escreve a data
      Então o texto diz 22h12 de 1 de dezembro

  Regra: o dia da semana é calculado

    Exemplo: Data copiada de outra mensagem
      Dado que uma mensagem anterior traz uma data com o dia da semana
      Quando a habilidade vai repetir essa data
      Então ela calcula o dia de novo pelo script
      E corrige o dia se ele estava errado

  Regra: "amanhã" de madrugada é confirmado

    Exemplo: Pedido à 01h30
      Dado que a pessoa pede um evento para amanhã à 01h30
      Quando a habilidade vai agendar
      Então ela mostra as duas datas, com o dia da semana
      E pergunta qual vale antes de criar o evento
