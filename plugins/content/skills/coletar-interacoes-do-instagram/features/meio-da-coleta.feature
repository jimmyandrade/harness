# language: pt
Funcionalidade: Escolher o meio da coleta

  Exemplo: A página entrega quem viu o story
    Dado que o story é da própria marca
    Quando a pessoa pede quem viu, curtiu ou respondeu à caixinha
    Então a leitura é feita pelo script na página
    E o espelhamento do celular não é aberto

  Exemplo: A página não entrega o voto da enquete
    Dado que o story tem uma enquete
    Quando a pessoa pede quem votou
    Então a leitura é feita pelo espelhamento do celular
    E a soma dos votos por opção é comparada com o total da tela

  Exemplo: Não há espelhamento do celular
    Dado que o story tem uma enquete
    E a sessão não tem espelhamento do celular
    Quando a pessoa pede quem votou
    Então os prints da lista de votantes são pedidos à pessoa
