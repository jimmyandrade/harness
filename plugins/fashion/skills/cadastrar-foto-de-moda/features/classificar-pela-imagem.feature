# language: pt
Funcionalidade: Classificar pela imagem
  Como pessoa que revisa as fotos de moda
  Quero tipo, ângulo, nome e texto alternativo vindos da leitura da imagem
  De forma que o registro descreva o que a foto mostra

  Exemplo: Peça aberta sobre uma superfície com pés na borda
    Dado que a foto mostra a peça aberta sobre uma superfície, com pés ou pernas na borda do quadro
    Quando a habilidade classifica a imagem
    Então o tipo é produto isolado, nunca pessoa usando
