# language: pt
Funcionalidade: Classificar pela imagem
  Como pessoa que revisa as fotos de moda
  Quero tipo, ângulo, nome e texto alternativo vindos da leitura da imagem
  De forma que o registro descreva o que a foto mostra

  Exemplo: Peça aberta sobre uma superfície com pés na borda
    Dado que a foto mostra a peça aberta sobre uma superfície, com pés ou pernas na borda do quadro
    Quando a habilidade classifica a imagem
    Então o tipo é produto isolado, nunca pessoa usando

  Exemplo: Acessório usado pela pessoa sem registro
    Dado que a pessoa da foto usa um colar que o registro não identifica
    Quando o agente processa a foto
    Então ele pergunta se o colar é um produto da marca, com a foto anexada
    E o colar da marca fica ligado à foto
    E a resposta diz em quais canais de venda o produto falta

  Exemplo: Roupa de outra marca usada pela pessoa
    Dado que a pessoa da foto usa uma regata que o registro não identifica
    E a regata está no guarda-roupa dela como item de outra marca
    Quando o agente processa a foto
    Então ele não pergunta se a regata é da marca
    E a regata não vira produto
