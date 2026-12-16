# language: pt
Funcionalidade: Publicar e tirar do ar produtos pela marca
  Como pessoa que vende coleções da casa, collabs e coleções de marcas parceiras
  Quero que cada canal mostre a marca certa e que eu possa encerrar uma marca inteira
  De forma que a peça de uma parceira não apareça com o nome da fábrica, e o fim de um contrato tire tudo do ar

  Regra: a marca vem da coleção do produto

    Exemplo: Revenda de marca parceira
      Dado que a coleção do produto tem só a marca parceira
      Quando a habilidade publica o produto na Shopify
      Então o fornecedor é o nome da marca parceira

    Exemplo: Collab
      Dado que a coleção do produto tem a marca da casa e uma marca parceira
      Quando a habilidade publica o produto na Shopify
      Então o fornecedor é a marca da casa, seguida de " x " e da marca parceira

    Exemplo: Produto sem coleção
      Dado que o produto não tem coleção
      Quando a habilidade publica o produto na Shopify
      Então o fornecedor é a marca da casa
      E a resposta diz que a coleção não tem marca

  Regra: o fim do contrato com uma marca tira do ar todos os produtos dela

    Exemplo: Encerrar uma marca parceira
      Dado que a marca parceira tem produtos em mais de uma coleção
      Quando a pessoa pede para tirar a marca do ar
      Então a habilidade lista os produtos de todas as coleções da marca, por canal
      E espera o sim antes de desativar
