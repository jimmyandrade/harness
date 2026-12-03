# language: pt

Funcionalidade: Associar venda a pessoa
  A venda liga a pessoa cliente certa, confere o nome completo, o pagador e o homônimo, e só fica sem pessoa quando as condições da venda anônima valem juntas.

  Regra: o primeiro nome não basta para vincular

    Exemplo: Busca com uma página só
      Dado que a busca pelo primeiro nome acha uma página só
      Quando a habilidade vincula a pessoa cliente
      Então confere o nome completo ou a cidade com a página
      Mas não vincula só pelo primeiro nome

    Exemplo: Pagador no meio de pagamento
      Dado que o nome dito não bate com a página
      Quando a habilidade confere a pessoa
      Então lê o pagador no meio de pagamento antes de perguntar
      E mostra a página, o que a pessoa disse e o que o meio mostrou

    Exemplo: Cliente que não é a página achada
      Dado que a pessoa diz que a cliente é outra
      Quando a habilidade vincula a venda
      Então cadastra a cliente por definir-pessoa com o não confundir com ligado ao homônimo
      Mas não reaproveita a página do homônimo

  Regra: a venda anônima tem condições

    Exemplo: Venda presencial à vista a pessoa física
      Dado que a venda é presencial, a pessoa física, à vista por Pix ou cartão, sem nota, sem envio, prazo nem sinal
      E que o nome não aparece no meio de pagamento, no pagador do Pix nem na loja virtual
      Quando a habilidade associa a venda
      Então vincula o registro de cliente não identificado
      E grava data real, valor, meio de pagamento, ponto de contato e unidades

    Exemplo: Venda com envio
      Dado que a venda tem envio
      Quando a habilidade associa a venda
      Então para e identifica a pessoa
      Mas não usa o registro de cliente não identificado

    Exemplo: Registro anônimo sem parâmetro
      Dado que o parâmetro do registro de cliente não identificado está vazio
      Quando a habilidade decide a venda anônima
      Então pergunta uma vez como o projeto guarda a venda anônima
      Mas não escolhe um registro

  Regra: a etiqueta de contato segue o pagamento e o envio

    Exemplo: Venda paga com retirada
      Dado que a venda está paga e foi retirada no local
      Quando a habilidade etiqueta a pessoa
      Então aplica a etiqueta do contato que pagou
      Mas não aplica a etiqueta do contato com envio
