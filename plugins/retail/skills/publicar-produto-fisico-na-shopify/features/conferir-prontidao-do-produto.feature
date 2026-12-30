# language: pt
Funcionalidade: Conferir a prontidão do produto
  Como pessoa que vai marcar o produto num post
  Quero a lista do que falta para o produto estar pronto e quem faz cada item
  De forma que a marcação não falhe na hora de publicar

  Regra: toda variante leva SKU

    Exemplo: Variante sem SKU na loja
      Dado que a variante da loja não tem SKU e o registro tem
      Quando a habilidade confere o produto
      Então grava o SKU do registro na variante
      E relê a variante e diz o que gravou

  Regra: produto só é ativado com a lista completa

    Exemplo: Pedido para ativar sem foto aprovada
      Dado que o produto está em rascunho e não tem foto aprovada nem descrição aprovada
      Quando a pessoa pede para ativar o produto
      Então o produto continua em rascunho e fora dos canais
      E a resposta diz o que falta e quem faz cada item

  Regra: o cadastro chega completo à revisão

    Exemplo: Metacampo da categoria com o valor no registro
      Dado que a categoria do produto na loja tem um metacampo vazio e o registro tem o valor
      Quando a habilidade cadastra o produto
      Então preenche o metacampo antes de dizer que o produto está cadastrado
      E a resposta lista cada campo que ficou vazio e o motivo

    Exemplo: Entrada que falta com valor na taxonomia da Shopify
      Dado que um atributo da categoria não tem a entrada na loja
      E o valor dela já existe na taxonomia da Shopify
      Quando a habilidade preenche o atributo
      Então cria a entrada no próprio cadastro
      Mas não cria um rótulo fora da taxonomia sem o sim da pessoa

    Exemplo: Descrição que a pessoa ainda não aprovou
      Dado que o registro não tem descrição aprovada
      Quando a habilidade cadastra o produto
      Então grava a descrição proposta no rascunho e a marca no registro como pendente de aprovação
      E o produto continua em rascunho

    Exemplo: Embalagem da loja diferente da do registro
      Dado que a embalagem de envio da loja tem outro nome ou outras medidas que a do registro
      Quando a habilidade cadastra o produto
      Então mostra a divergência e a corrige com o sim da pessoa

  Regra: o limite de fotos vem do banco dos canais de venda

    Exemplo: Mais fotos aprovadas que o limite do canal
      Dado que o banco dos canais de venda registra o limite de fotos da loja
      E o produto tem mais fotos aprovadas que esse limite
      Quando a habilidade envia as fotos
      Então envia até o limite, a principal antes, e diz quais usou
      Mas não presume o limite a partir de outra habilidade
