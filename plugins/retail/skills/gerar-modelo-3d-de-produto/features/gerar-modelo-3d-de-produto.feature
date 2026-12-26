# language: pt
Funcionalidade: Gerar o modelo 3D de um produto

  Regra: cada peça é conferida contra uma foto que mostra a sua profundidade

    Exemplo: ferragem sem foto inclinada
      Dado que o produto tem um mosquetão fotografado só de frente
      Quando a pessoa pede o modelo 3D
      Então a habilidade pede um close inclinado antes de modelar o mosquetão

    Exemplo: peça apontada como errada
      Dado que a pessoa aprovou o corpo e apontou erro no laço da alça
      Quando a habilidade refaz o modelo
      Então ela compara o laço renderizado com a foto no mesmo ângulo
      E não publica o modelo sem a aprovação
