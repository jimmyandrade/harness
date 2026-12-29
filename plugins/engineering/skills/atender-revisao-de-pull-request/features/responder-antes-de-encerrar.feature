# language: pt

Funcionalidade: Responder antes de encerrar o atendimento
  O atendimento só termina quando quem comentou encontra a resposta no próprio pull request.

  Regra: o link de uma revisão é o pedido completo

    Exemplo: A mensagem traz só o link da revisão
      Dado que a mensagem da pessoa é só o link de uma revisão do pull request dela
      Quando a habilidade atende o pedido
      Então cada sugestão aceita é aplicada na branch
      E cada thread recebe a resposta com o commit
      E cada thread atendida é resolvida

  Regra: a conversa com a pessoa não substitui a thread

    Exemplo: O código foi enviado e a thread segue sem resposta
      Dado que a correção já está na branch
      E uma thread atendida não tem resposta
      Quando a habilidade vai entregar o placar
      Então ela responde e resolve a thread antes
      Mas não apresenta a falta de resposta como pendência da pessoa

    Exemplo: A thread espera uma decisão
      Dado que uma thread depende de uma decisão da pessoa
      Quando a habilidade entrega o placar
      Então a thread continua aberta
      E o placar diz o que ela espera
