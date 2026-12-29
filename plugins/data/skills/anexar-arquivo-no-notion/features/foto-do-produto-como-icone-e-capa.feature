# language: pt

Funcionalidade: Foto do produto como ícone e capa
  A foto aprovada identifica visualmente o produto, as variantes e as unidades no Notion.

  Exemplo: Produto, variantes e unidades com a mesma foto
    Dado que um produto tem uma foto aprovada, 4 variantes e 2 unidades
    Quando a página de um deles é cadastrada ou mudada
    Então a foto aprovada é o ícone e a capa do produto, das 4 variantes e das 2 unidades
    E a pessoa não precisa pedir

  Exemplo: Qualquer produto
    Dado que o produto não é uma roupa, como um chaveiro, e tem uma foto aprovada
    Quando a página dele é cadastrada ou mudada
    Então a foto aprovada é o ícone e a capa da página
