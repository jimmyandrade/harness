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

  Regra: nenhuma candidata é apresentada antes da leitura das avaliações mais baixas

    Exemplo: a candidata é uma hospedagem em que a pessoa já ficou
      Dado que uma candidata foi avaliada como voltaria numa estadia anterior
      Quando a habilidade monta a comparação
      Então ela já leu as avaliações mais baixas dessa candidata
      E não deixa a leitura como ressalva no fim da resposta

  Regra: a data candidata de carro considera a restrição de circulação da placa

    Exemplo: o dia mais barato cai na restrição da placa
      Dado que a viagem é de carro e o destino restringe a circulação por final de placa
      E que o dia mais barato é o dia em que a placa do veículo não circula
      Quando a habilidade compara as datas
      Então ela trata esse dia como dia a evitar
      E mostra a economia ao lado do final da placa e dos horários da restrição
