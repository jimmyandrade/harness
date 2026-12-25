# language: pt
Funcionalidade: Organizar e-mails a partir de decisões confirmadas
  Regra: O contexto segue a finalidade da obrigação
    Exemplo: Pedágio de viagem pessoal com possibilidade de viagens profissionais futuras
      Dado que a pessoa confirmou que a viagem do comprovante era pessoal
      E que informou que viagens futuras da concessionária podem ser de trabalho
      Quando o comprovante é classificado
      Então somente o caso confirmado recebe contexto pessoal
      E não é criado um filtro que torne toda mensagem da concessionária pessoal

    Exemplo: Separação financeira não altera o uso histórico do empréstimo
      Dado que a pessoa confirmou que o empréstimo teve uso pessoal e empresarial
      E que pretende separar novas operações em conta PJ
      Quando o aviso desse empréstimo é classificado
      Então a obrigação histórica continua mista
      E a conta PJ pretendida não é apresentada como criada

  Regra: A etiqueta não substitui a leitura humana
    Exemplo: Manter alerta de segurança para revisão
      Dado que a pessoa pediu etiqueta BASB no alerta de segurança
      E que pediu para não arquivar nem marcar como lido antes de vê-lo
      Quando a etiqueta é aplicada
      Então a mensagem permanece na entrada com a etiqueta de segurança da ferramenta
      E o estado de leitura anterior é preservado

  Regra: Trabalho é só o trabalho atual
    Exemplo: Descadastro de um software buscado para um escritório antigo
      Dado que as instruções do projeto dão ao antigo escritório o contexto de histórico profissional
      E que a confirmação de descadastro veio de um software buscado para esse escritório
      Quando a mensagem é classificada
      Então ela recebe o contexto de histórico profissional
      E não recebe o contexto de trabalho

  Regra: Confirmação automática vai para Arquivos sem pergunta
    Exemplo: Confirmação de descadastro já concluído
      Dado que a pessoa já se descadastrou da lista
      Quando a confirmação de descadastro é classificada
      Então o destino é Arquivos/Descadastros
      E o agente não pergunta se vale conservar a mensagem

  Regra: A assinatura rejeitada pode estar no banco de remetentes
    Exemplo: Remetente gravado como assinatura cancelada
      Dado que o banco de remetentes tem o remetente no nó de assinatura cancelada
      Quando chega outra mensagem desse remetente
      Então o agente reconhece a assinatura já rejeitada
      E não repete o cancelamento nem propõe bloqueio só por esse registro

  Regra: A decisão confirmada vai para a árvore de decisão
    Exemplo: Caso novo sem pergunta que bata
      Dado que a árvore de decisão está definida e nenhuma pergunta dela bate com a mensagem
      Quando a pessoa confirma a etiqueta, o destino e o motivo
      Então o agente acrescenta a regra nova à árvore
      E aplica a classificação confirmada à mensagem

  Regra: Nenhuma conversa processada fica sem etiqueta
    Exemplo: Aviso arquivado recebe etiqueta
      Dado que a habilidade arquivou avisos de falha de entrega
      Quando o resultado é lido de volta
      Então cada conversa arquivada tem uma etiqueta de usuário
      E a consulta de e-mails sem etiqueta não traz nenhuma delas
