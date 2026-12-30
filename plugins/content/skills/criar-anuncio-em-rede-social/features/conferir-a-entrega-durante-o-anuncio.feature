# language: pt
Funcionalidade: Conferir a entrega enquanto o anúncio roda
  Como pessoa que paga o anúncio
  Quero saber se ele está sendo mostrado
  De forma que ainda dê tempo de decidir antes do fim

  Cenário: O anúncio está ativo e quase não aparece
    Dado que o status é "Ativo"
    Quando as impressões e o gasto estão perto de zero
    Então a habilidade avisa que ele não está entregando, com os números e a hora da leitura

  Cenário: A causa não está na tela
    Quando a plataforma não diz por que o anúncio não entrega
    Então a habilidade mostra as causas possíveis como não confirmadas
    E não muda verba, público nem data

  Cenário: O relatório ainda não atualizou
    Dado que o período do relatório termina ontem
    Quando os números aparecem zerados
    Então a habilidade inclui o dia de hoje antes de concluir
