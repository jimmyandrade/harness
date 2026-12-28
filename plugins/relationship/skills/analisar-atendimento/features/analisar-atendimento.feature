# language: pt

Funcionalidade: Analisar atendimento
  Todo atendimento registrado é avaliado contra as fontes de referência do projeto, lendo a transcrição bruta inteira e o briefing, e a análise entrega orientações para o próximo atendimento.

  Regra: a habilidade lê a transcrição bruta inteira, e o briefing só guia

    Exemplo: Atendimento com briefing e transcrição bruta
      Dado que a linha do atendimento tem o briefing e a transcrição bruta guardada
      Quando a habilidade analisa
      Então ela lê a transcrição bruta inteira, usa o briefing como guia e aponta onde os dois divergem

    Exemplo: Transcrição bruta ausente
      Dado que a linha do atendimento só tem o briefing
      Quando a habilidade tenta analisar
      Então ela para e pede a transcrição bruta, sem avaliar só pelo resumo

    Exemplo: Falas trocadas
      Dado que a transcrição bruta atribui as falas de quem atendeu à pessoa cliente
      Quando a habilidade lê a conversa
      Então ela separa as vozes pelo conteúdo e, na dúvida, pergunta antes de avaliar

  Regra: os critérios vêm das fontes de referência do projeto, que são parâmetro

    Exemplo: Fontes configuradas
      Dado que o projeto lista as fontes de referência da análise
      Quando a habilidade avalia
      Então ela lê cada fonte listada e cita a fonte de cada critério aplicado

    Exemplo: Sem fontes configuradas
      Dado que o projeto não lista fonte nenhuma
      Quando a habilidade tenta analisar
      Então ela para e pede as fontes, sem avaliar contra um critério inventado

    Exemplo: Fontes que divergem
      Dado que duas fontes dizem coisas diferentes sobre o mesmo ponto
      Quando a habilidade avalia
      Então ela mostra as duas e não escolhe uma sozinha

    Exemplo: Resumo e transcrição da fonte divergem
      Dado que o resumo automático de uma fonte diz o que a transcrição dela não diz
      Quando a habilidade usa a fonte como critério
      Então ela usa a transcrição e diz a divergência na análise

    Exemplo: Fonte em rascunho
      Dado que uma fonte está em rascunho ou com verificação vencida
      Quando a habilidade a usa como critério
      Então ela a trata como prática declarada e diz isso na análise

  Regra: cada critério traz a evidência da transcrição, e o que não há fonte ou fala fica dito

    Exemplo: Critério com evidência
      Dado que a conversa mostra a abordagem de quem atendeu
      Quando a habilidade avalia a abordagem
      Então ela cita o trecho curto da transcrição e a fonte que serve de critério

    Exemplo: Critério sem fonte
      Dado que nenhuma fonte fala de como pedir o contato da pessoa cliente
      Quando a habilidade avalia o fechamento
      Então ela diz que não há fonte para esse ponto, sem inventar a regra

    Exemplo: Tempo de resposta
      Dado que a conversa tem pausas entre a pergunta da pessoa cliente e a resposta de quem atendeu
      Quando a habilidade mede o tempo de resposta
      Então ela registra o tempo medido e só dá nota quando o projeto define o tempo aceitável do canal do atendimento

  Regra: a análise entrega orientações para o próximo atendimento

    Exemplo: Orientações
      Dado que a análise terminou
      Quando a habilidade escreve o resultado no modelo de análise
      Então ela entrega todas as orientações concretas, no tom de voz da marca, agrupadas por prioridade em Deve ter, Deveria ter, Poderia ter e Não terá agora

  Regra: a habilidade só analisa

    Exemplo: Pedido de contagem por dia ou por ponto de contato
      Dado que a pessoa quer saber quantos atendimentos houve por dia ou por ponto de contato
      Quando pede à habilidade
      Então ela não conta e indica a rotina de análise de dados

    Exemplo: Pedido de responder a pessoa cliente
      Dado que a pessoa quer mandar uma mensagem de retorno à pessoa cliente
      Quando pede à habilidade
      Então ela não escreve nem envia a mensagem
