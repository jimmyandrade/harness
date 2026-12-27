# language: pt
Funcionalidade: Manter o peso da peça embalada no registro
  Como pessoa que vende em mais de um canal
  Quero o peso de cada variante guardado no registro, com a origem
  De forma que trocar de canal não faça o peso se perder

  Regra: o registro é a fonte do peso

    Exemplo: Peso que a variante já tem
      Dado que a variante tem o peso com embalagem no registro
      Quando a habilidade publica o produto num canal
      Então leva ao canal o peso do registro
      Mas não pergunta o peso à pessoa

    Exemplo: Peso informado pela pessoa
      Dado que a variante não tem peso no registro
      Quando a pessoa informa os gramas da peça embalada
      Então a habilidade grava o peso e a origem na variante, com um comentário datado
      E só depois leva o peso ao canal

    Exemplo: Peso que só o canal tem
      Dado que o canal tem um peso que o registro não tem
      Quando a habilidade confere o produto
      Então copia o peso para o registro e diz que a origem não está registrada

  Regra: a pesagem não segura a publicação

    Exemplo: Pessoa que não pode pesar agora
      Dado que a variante não tem peso no registro
      E a pessoa não pode pesar a peça agora
      Quando a habilidade propõe a estimativa pelo peso de uma peça parecida e a pessoa aprova
      Então grava o peso com a origem de estimativa e publica o produto
      Mas não apresenta a estimativa como peso medido

    Exemplo: Peso medido depois
      Dado que a variante tem um peso estimado
      Quando a pessoa informa o peso medido na balança
      Então a habilidade troca o peso e a origem no registro e atualiza cada canal

  Regra: peso zero é peso que falta

    Exemplo: Variante com peso zero no canal
      Dado que uma variante tem peso zero no canal e peso no registro
      Quando a habilidade confere o produto no canal
      Então grava no canal o peso do registro
