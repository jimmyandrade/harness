# language: pt

Funcionalidade: Escrever texto de produto
  A habilidade escreve o título, a descrição, o título de SEO e a meta descrição de um produto físico no tom e nos arquétipos da marca, e adapta a descrição a cada canal.

  Regra: o produto vendido abre a descrição

    Exemplo: Produto com acessório incluso
      Dado que o produto é um colete que vem com um cinto
      Quando a habilidade escreve a descrição
      Então o colete abre o texto
      E o cinto aparece depois, com os jeitos de usar no fim

    Exemplo: Acessório vendido sozinho
      Dado que o produto é um cinto vendido como produto próprio
      Quando a habilidade escreve a descrição
      Então o cinto abre o texto

  Regra: o texto segue o mix de arquétipos

    Exemplo: Mix com um arquétipo principal
      Dado que a marca tem um arquétipo com o maior peso no mix
      Quando a habilidade mostra o texto para aprovação
      Então ela diz onde cada arquétipo aparece no texto

  Regra: o texto público não diz o nome comercial do material

    Exemplo: Tecido com nome comercial na ficha
      Dado que a ficha do tecido tem um nome comercial e a composição 100% algodão
      E o parâmetro do nome comercial está em "não"
      Quando a habilidade escreve a descrição
      Então o texto diz 100% algodão
      E o texto não diz o nome comercial nem a fabricante

    Exemplo: Nome genérico do tecido
      Dado que a ficha do tecido diz que ele é um tule
      Quando a habilidade escreve a descrição
      Então o texto pode dizer tule

  Regra: o canal decide a formatação

    Exemplo: Canal só com texto simples
      Dado que o canal aceita só texto simples na descrição
      Quando a descrição é adaptada ao canal
      Então ela vai sem negrito e com a lista em hífens

  Regra: a descrição pendente aparece inteira, e o campo editável só a pedido

    Exemplo: Pedido de aprovação de várias descrições
      Dado que três produtos têm a descrição pendente de aprovação
      Quando a habilidade pede a aprovação
      Então cada descrição aparece inteira num bloco markdown próprio
      E o nome do produto aparece antes do bloco

    Exemplo: Pessoa pede para editar na tela
      Dado que a sessão tem uma ferramenta de widget
      E a pessoa pediu para editar as descrições na tela
      Quando a habilidade mostra as descrições pendentes
      Então cada descrição aparece também num campo editável

    Exemplo: Pessoa não pediu para editar na tela
      Dado que a sessão tem uma ferramenta de widget
      Quando a habilidade mostra as descrições pendentes
      Então elas aparecem só nos blocos markdown

    Exemplo: Resposta que só lista pendências
      Dado que uma descrição ainda está pendente
      Quando a resposta lista o que falta para publicar
      Então ela mostra de novo o texto atual da descrição
