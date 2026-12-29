# language: pt

Funcionalidade: Tarefa só para o que a IA não faz
  A IA faz na hora o trabalho que pode fazer, e a tarefa fica para a ação humana ou para o que a pessoa quer deixar para depois.

  Regra: A IA faz o trabalho antes de oferecer a tarefa

    Exemplo: Falta descobrir como participar de um evento
      Dado que a edição de um evento acabou de ser cadastrada
      E falta descobrir como participar
      Quando a skill ia oferecer a tarefa de descobrir
      Então ela pesquisa na hora e registra o que achou, com as fontes, e o que não achou
      E não cria nem oferece a tarefa

    Exemplo: Sobra uma ação humana
      Dado que a pesquisa terminou e falta ligar para a organização
      Quando a skill avalia a tarefa
      Então a tarefa é criada só para a ligação

  Regra: A pessoa pode deixar o trabalho para depois

    Exemplo: A pessoa pede um lembrete
      Dado que o trabalho é da IA mas a pessoa não quer que seja agora
      Quando a pessoa pede o lembrete
      Então a tarefa é criada como lembrete de voltar ao assunto
