# language: pt
Funcionalidade: Tirar do ar a publicação de um produto em todo canal
  Como pessoa que encerra uma coleção ou o contrato com uma marca
  Quero as publicações desligadas em cada canal, sem excluir o produto
  De forma que nenhum canal siga vendendo o que saiu de linha, e eu possa religar depois

  Regra: tirar do ar é desativar, nunca excluir

    Exemplo: Coleção encerrada em vários canais
      Dado que a coleção está encerrada
      E as peças dela estão publicadas em canais diferentes
      Quando a habilidade tira a coleção do ar
      Então mostra a lista por canal e espera o sim
      E desativa cada publicação com o adaptador do canal
      Mas não exclui nenhum produto

    Exemplo: Releitura confirma que saiu do ar
      Dado que o adaptador desativou a publicação
      Quando a releitura mostra o item desligado
      Então a habilidade marca a publicação como encerrada no banco das publicações

    Exemplo: Canal manteve a publicação ligada
      Dado que o adaptador desativou a publicação
      Quando a releitura mostra o item ainda ligado
      Então a habilidade mostra o estado que voltou
      Mas não marca a publicação como encerrada

  Regra: o canal que não desativa fica na resposta

    Exemplo: Canal sem a operação
      Dado que o adaptador declara deactivate em unsupported
      Quando a habilidade tira o produto do ar
      Então diz que aquele canal não desativa e o que a pessoa faz nele
