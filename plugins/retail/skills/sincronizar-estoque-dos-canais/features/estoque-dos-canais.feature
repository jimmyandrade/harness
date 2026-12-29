# language: pt
Funcionalidade: Sincronizar o estoque dos canais
  Como pessoa que vende pela loja virtual e pela maquininha
  Quero que a quantidade em cada canal siga o banco de unidades
  De forma que ninguém venda o que não existe

  Regra: o banco de unidades é a fonte da verdade

    Exemplo: Canais com número diferente do banco
      Dado que o banco tem 3 unidades em estoque de uma variante e a loja mostra 5
      Quando a habilidade monta o plano
      Então mostra a diferença de cada canal
      E grava a contagem do banco depois do sim
      Mas não pergunta qual número vale

    Exemplo: Unidade vendida ainda em estoque
      Dado que há uma venda lançada com a unidade ainda em estoque
      Quando a pessoa pede para sincronizar
      Então a habilidade pede a marcação da unidade como vendida antes de gravar

  Regra: variante prevista não é variante esgotada

    Exemplo: Variante sem unidade produzida
      Dado que a variante está prevista e não tem unidade
      Quando a habilidade grava o estoque
      Então a loja virtual recebe zero
      E o catálogo do Mercado Pago não recebe a variante
      E a resposta diz que o zero é de variante prevista
