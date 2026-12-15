# language: pt

Funcionalidade: Ler os pagamentos e os recibos de uma plataforma

  Regra: o período da lista pode ser o do pedido, não o do pagamento

    Exemplo: uma reserva prorrogada aparece em duas linhas com o mesmo período
      Dado que a lista de pagamentos mostra duas linhas da mesma reserva com o mesmo período
      Quando a habilidade lê os pagamentos
      Então ela abre o recibo de cada linha
      E entrega o período e as noites de cada pagamento a partir do recibo
      E não diz que uma linha inclui a outra

  Regra: o recibo se abre pela lista, na sessão da pessoa

    Exemplo: o link guardado do recibo dá 404
      Dado que a despesa guarda um link de recibo que deu 404
      Quando a habilidade lê o comprovante
      Então ela abre o recibo clicando na linha da lista
      E não usa o link guardado como fonte

  Regra: o comprador e o cartão não dizem quem pagou

    Exemplo: o recibo mostra o viajante e o final do cartão
      Dado que o recibo mostra o viajante e o final do cartão
      Quando a habilidade entrega a leitura
      Então ela registra os dois como lidos
      E deixa quem pagou como pendência para o extrato do cartão

  Regra: uma plataforma sem caminho conhecido lê-se pela mesma sequência

    Exemplo: a pessoa pede o comprovante de uma compra numa plataforma que a habilidade ainda não conhece
      Dado que a plataforma tem uma lista de pagamentos na conta
      Quando a habilidade lê o pedido
      Então ela abre o recibo pela lista como faz no Airbnb
      E propõe acrescentar o caminho da plataforma

  Regra: o PDF de cada recibo lido é baixado e anexado, sem perguntar

    Exemplo: a habilidade lê dois recibos para conciliar despesas
      Dado que a despesa de cada pagamento já existe
      Quando a habilidade lê o recibo de cada pagamento
      Então ela baixa o PDF de cada recibo sem perguntar
      E anexa cada PDF à despesa do pagamento
