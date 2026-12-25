# language: pt
Funcionalidade: Publicar um produto do registro no catálogo do Mercado Pago
  Como pessoa que vende em ponto de venda físico
  Quero o produto do registro lançado no catálogo do Mercado Pago
  De forma que a maquininha e o QR Code cobrem o produto sem digitar tudo de novo

  Regra: a foto vem da fonte de verdade das fotos

    Exemplo: Foto copiada da fonte
      Dado que a fonte de verdade das fotos tem a foto do produto
      Quando a habilidade cadastra o produto no catálogo
      Então copia a foto da fonte para o catálogo
      Mas não pede que a pessoa baixe e suba a foto à mão

    Exemplo: Mais fotos na fonte que o limite do canal
      Dado que o banco dos canais de venda registra o limite de fotos do catálogo
      E a fonte tem mais fotos do produto que esse limite
      Quando a habilidade escolhe as fotos
      Então envia até o limite, a principal antes, e diz quais usou
      Mas não presume o limite a partir do texto da habilidade

    Exemplo: Canal sem limite de fotos registrado
      Dado que o canal não tem limite de fotos registrado
      Quando a habilidade vai enviar a foto
      Então pergunta uma vez ou diz que o limite falta e envia só a principal
      E recomenda o campo, sem criar propriedade

    Exemplo: Variante pausada sem foto no mesmo produto
      Dado que o catálogo guarda a foto por variante
      E o produto tem uma variante pausada sem foto
      Quando a habilidade publica outro tamanho do produto com foto
      Então grava a mesma foto na variante pausada
      Mas não religa a variante pausada

  Regra: o registro tem os dados que o catálogo pede

    Exemplo: Campos que o registro não tem
      Dado que o catálogo pede GTIN, categoria e alerta de estoque mínimo
      Quando o registro não tem esses campos
      Então a habilidade diz o que falta e recomenda o campo
      Mas não cria propriedade no registro

  Regra: o produto não se duplica

    Exemplo: SKU que já está no catálogo
      Dado que o catálogo já tem um produto com o SKU
      Quando a habilidade vai cadastrar o produto
      Então atualiza e mostra a diferença campo a campo
      Mas não cria um segundo produto com o mesmo SKU

  Regra: o preço do catálogo é o preço de etiqueta

    Exemplo: Preço à vista fora do catálogo
      Dado que a equipe dá um preço à vista diferente do da etiqueta
      Quando a habilidade grava o preço no catálogo
      Então grava o preço de etiqueta, o cheio a prazo
      Mas não grava o preço à vista

    Exemplo: Lista de preços sem pedido
      Dado que o catálogo tem listas de preços
      Quando a habilidade cadastra o produto
      Então não cria lista
      E diz que a lista sincronizada muda o preço com o preço base

  Regra: o produto é sempre cadastrado com variações

    Exemplo: Produto de uma variante só
      Dado que o produto do registro tem uma variante só
      Quando a habilidade cadastra o produto no catálogo
      Então cadastra com variações, com o tamanho como atributo
      Mas não cadastra como produto único

    Exemplo: Produto único com o mesmo SKU
      Dado que o catálogo tem um produto único com o SKU
      Quando a habilidade vai cadastrar com variações
      Então pede o sim da pessoa para excluir o produto único antes
      E diz que a exclusão é permanente

  Regra: só entra no catálogo o que existe

    Exemplo: Variante prevista e não produzida
      Dado que o registro prevê uma variante que ainda não tem unidade produzida
      Quando a habilidade cadastra o produto no catálogo
      Então deixa a variante de fora
      E diz que ela entra quando houver uma unidade

    Exemplo: Produto sem custo
      Dado que o produto não tem custo no registro
      Quando a habilidade cadastra o produto
      Então deixa o custo vazio
      E diz que o custo falta
