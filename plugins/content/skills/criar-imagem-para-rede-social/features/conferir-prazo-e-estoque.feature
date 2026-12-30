# language: pt
Funcionalidade: Conferir o prazo escrito e o produto a marcar
  Como pessoa que publica o conteúdo da marca
  Quero que o prazo e o produto do post valham para quem o vê
  De forma que ninguém entenda o dia errado nem abra uma peça esgotada

  Cenário: O texto da arte tem um prazo
    Dado que o story fica no ar até o dia seguinte
    Quando a habilidade escreve o prazo
    Então ela põe a data, como "até quarta, 30/12", e não "hoje" nem "amanhã" sozinhos

  Cenário: A foto mostra uma peça sem estoque
    Quando a habilidade preenche a coluna Marcar
    Então ela consulta o estoque de cada peça que aparece
    E marca só a que está em estoque, dizendo qual ficou de fora
