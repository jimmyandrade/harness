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

  Regra: o limite de fotos vem do banco dos canais de venda

    Exemplo: Mais fotos aprovadas que o limite do canal
      Dado que o banco dos canais de venda registra o limite de fotos da loja
      E o produto tem mais fotos aprovadas que esse limite
      Quando a habilidade envia as fotos
      Então envia até o limite, a principal antes, e diz quais usou
      Mas não presume o limite a partir de outra habilidade
