# language: pt

Funcionalidade: Objeto que a primeira busca não acha
  A primeira busca deixa de fora a lixeira e os arquivados, então a falta de resultado não prova que o objeto não existe.

  Regra: a lixeira vem antes de dizer que não existe

    Exemplo: Página sumida
      Dado que a primeira busca não acha uma página
      Quando a habilidade relata
      Então ela propõe a busca na lixeira e nos arquivados
      E não restaura sem o pedido da pessoa
