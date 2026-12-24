# language: pt

Funcionalidade: Compromisso na agenda da inscrição confirmada
  Quando a inscrição passa a confirmada, aprovada ou paga, o evento existe no Google Agenda.

  Exemplo: Inscrição confirmada sem evento na agenda
    Dado que a inscrição da Loja Exemplo no Festival Rota Sul 2026 passou a confirmada
    E a agenda não tem o evento dessa edição
    Quando a skill grava o status
    Então a skill cria o evento por definir-agenda, com a montagem e os horários que a organização informou
    E a descrição do evento leva o link da página canônica da oportunidade
    E a resposta diz o evento criado, com o link, e quantos conflitos achou

  Exemplo: Oportunidade cadastrada já com a inscrição confirmada
    Dado que a edição Festival Rota Sul 2026 foi cadastrada com a inscrição paga e confirmada
    Quando a skill grava a inscrição
    Então a skill busca o evento na agenda
    E cria o evento quando ele não existe

  Exemplo: Evento já na agenda
    Dado que a agenda já tem o evento da edição
    Quando a inscrição passa a confirmada
    Então a skill não cria outro evento
    E a resposta diz o evento que já existia

  Exemplo: Conflito com outro evento
    Dado que a agenda tem outro evento no mesmo período
    Quando a skill cria o evento da edição
    Então a skill conta o conflito na resposta
    E não apaga nem move nenhum evento sem ordem da pessoa
