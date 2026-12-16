# language: pt

Funcionalidade: Cotar e comparar hospedagens antes de reservar

  Regra: a política de viagem é lida antes de buscar

    Exemplo: a pessoa pede para achar onde ficar
      Dado que a pessoa pediu uma hospedagem para uma viagem
      Quando a habilidade começa a cotação
      Então ela lê a política de viagem e o cadastro de quem viaja antes de buscar
      E procura o histórico de recusas

  Regra: toda candidata lida é guardada, inclusive a recusada, com o motivo

    Exemplo: a candidata quebra uma cláusula da política
      Dado que uma candidata lida não tem o que a política exige
      Quando a habilidade a classifica
      Então ela grava a candidata como reprovada, com a cláusula que ela quebra
      E não a propõe de novo sem a pessoa pedir

  Regra: a avaliação baixa é lida inteira

    Exemplo: a queixa vem no fim do texto
      Dado que uma candidata tem uma avaliação de 3 estrelas com "Mostrar mais"
      Quando a habilidade lê as avaliações
      Então ela abre o texto inteiro e lê a resposta do anfitrião
      E não declara "sem queixa" por um trecho cortado
