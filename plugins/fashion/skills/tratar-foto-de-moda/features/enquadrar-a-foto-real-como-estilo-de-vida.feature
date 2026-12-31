# language: pt
Funcionalidade: Enquadrar a foto real como estilo de vida
  Como pessoa que vende uma peça fotografada no lugar de uso
  Quero a foto real com enquadramento de moda
  De forma que a imagem venda o uso da peça sem ser adulterada

  Cenário: A foto na praia tem o corte estranho
    Dado que a pessoa modelo usa a sunga na praia numa foto real
    Quando a foto é tratada
    Então só mudam o corte, o nível do horizonte e a luz
    E a peça aparece inteira e o corte não cai numa articulação
    E o rosto, o corpo e o lugar ficam como na foto

  Cenário: O corpo parece inclinado para trás
    Dado que o horizonte da foto está torto
    Quando a pessoa diz que a postura ficou estranha
    Então a foto é girada até o horizonte ficar nivelado
    E o corpo não é alterado nem a imagem é gerada
