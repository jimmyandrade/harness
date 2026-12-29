# language: pt
Funcionalidade: Guardar a assinatura cancelada sem bloquear o remetente

  Regra: A linha de assinatura cancelada nunca entra numa lista de bloqueio
    Exemplo: Banco com spam e com assinatura cancelada
      Dado que o banco tem um domínio no nó de domínio dedicado
      E que o banco tem um endereço no nó de assinatura cancelada
      Quando as listas das telas do Admin são montadas
      Então o domínio entra na lista de remetentes
      E o endereço da assinatura cancelada não entra em nenhuma lista

  Regra: Bloquear quem só teve a assinatura cancelada pede confirmação
    Exemplo: Remetente colado que já está como assinatura cancelada
      Dado que a pessoa cola um remetente que o banco tem no nó de assinatura cancelada
      Quando a lista é comparada com o banco
      Então o agente diz que é uma assinatura cancelada e pergunta se a pessoa quer mesmo bloquear
      E não trata o remetente como já bloqueado

  Regra: A assinatura cancelada é gravada com quem decidiu
    Exemplo: Assinatura que a pessoa acabou de rejeitar
      Dado que a pessoa diz que cancelou a assinatura de um remetente
      Quando a decisão é gravada
      Então a linha leva o endereço, o nó de assinatura cancelada, como e quando foi cancelada e quem decidiu
      E a URL do Chrome fica como não
