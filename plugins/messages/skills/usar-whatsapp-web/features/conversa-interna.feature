# language: pt

Funcionalidade: Conversa interna na conta comercial
  Quem usa a conta comercial às vezes atende pela pessoa dona da conta e pergunta a ela, no telefone pessoal, coisas do trabalho. Essa conversa com alguém da equipe é interna, não atendimento.

  Regra: A conversa com alguém da equipe é interna

    Exemplo: A dona envia uma pergunta a alguém da equipe
      Dado que o data source de pessoas mostra o contato da conversa como da equipe
      Quando a dona envia, depois do sim da pessoa, uma pergunta sobre o material de uma peça
      Então o texto fala como uma IA falando com uma pessoa
      E não fala como quem usa a conta, nem como a marca ou uma IA falando com cliente
      E a dona não registra a troca por `definir-negociacao`
      E não aplica nem troca as listas de estado e de contexto do atendimento

  Regra: A mensagem de um contato de fora é outro assunto

    Exemplo: Um contato de fora escreve à pessoa dona da conta
      Dado que a conversa interna espera a resposta de alguém da equipe
      E que um contato de fora escreve à pessoa dona da conta, numa conversa própria, sobre outro assunto
      Quando a dona lê as conversas
      Então a mensagem do contato de fora não conta como resposta à conversa interna
      E cada assunto segue na própria conversa
