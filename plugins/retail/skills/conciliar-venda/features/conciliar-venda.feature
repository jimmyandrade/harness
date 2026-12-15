# language: pt

Funcionalidade: Conciliar venda
  A mesma venda vinda de várias fontes fica numa página só, com o valor e a fonte de cada campo confirmados pela pessoa e a trilha no comentário da página.

  Regra: a venda retroativa não vira outra venda

    Exemplo: Pedido na loja depois da data real
      Dado que o pedido da loja on-line foi lançado depois da venda real
      Quando a habilidade vincula o lançamento retroativo
      Então a data real, o pagamento, o valor e o contexto permanecem
      E o pedido, a confirmação e o link ficam na venda original

    Exemplo: Venda original ausente
      Dado que o pedido tardio não acha a venda original
      Quando a habilidade lança o retroativo
      Então para e pergunta
      Mas não cria uma segunda venda

  Regra: fonte que diverge aparece em diff por campo

    Exemplo: Diff antes de alterar
      Dado que a mesma venda tem valores diferentes em fontes diferentes
      Quando a habilidade concilia as fontes
      Então mostra o diff por campo
      Mas não altera o valor ambíguo antes da confirmação

    Exemplo: Fonte canônica por campo
      Dado que a pessoa confirmou a fonte de um campo
      Quando a habilidade concilia outro campo que diverge
      Então pede a confirmação desse campo
      Mas não usa uma fonte para a venda inteira

  Regra: os identificadores ficam separados

    Exemplo: Pedido, confirmação e transação
      Dado que a venda tem o número do pedido, o ID da confirmação e o ID da transação
      Quando a habilidade concilia a venda com a loja
      Então grava cada um no campo dele
      Mas não usa o número do pedido para confirmar a venda nem para identificar a transação

  Regra: a decisão de conciliação deixa a trilha

    Exemplo: Fonte canônica escolhida
      Dado que a pessoa confirmou o valor e a fonte de um campo que divergia
      Quando a habilidade altera o campo
      Então comenta antes na página o que mudou, por que, a fonte e quando
