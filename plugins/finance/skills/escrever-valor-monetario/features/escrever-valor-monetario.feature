# language: pt

Funcionalidade: Escrever valor monetário
  Um valor em dinheiro sai no formato da moeda do projeto, como número cru na propriedade numérica e com o cifrão escapado no texto do Notion.

  Regra: o cifrão vai com barra no texto do Notion

    Exemplo: Dois valores em reais
      Dado que o texto traz dois valores em reais
      Quando a habilidade grava o texto numa propriedade do Notion
      Então cada cifrão vai com barra invertida
      E ela relê o campo depois de gravar

    Exemplo: Comentário regravado com valores em reais
      Dado que um comentário do Notion traz dois valores em reais
      Quando a habilidade corrige outro trecho e regrava o comentário inteiro
      Então cada cifrão vai com barra invertida
      E ela relê o comentário e confere que cada cifrão volta com a barra

  Regra: a propriedade numérica recebe o número

    Exemplo: Valor do combustível
      Dado que o comprovante traz R$ 62,87
      Quando a habilidade grava a propriedade numérica do valor
      Então ela grava 62.87, sem símbolo
      Mas escreve "R$ 62,87" no texto da descrição

  Regra: o valor da fonte não é arredondado

    Exemplo: Comprovante com centavos
      Dado que o comprovante traz R$ 199,90
      Quando a habilidade escreve o valor
      Então o texto diz R$ 199,90
      Mas não arredonda para R$ 200,00
