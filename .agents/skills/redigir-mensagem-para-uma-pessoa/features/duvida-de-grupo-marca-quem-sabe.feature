# language: pt
Funcionalidade: Perguntar a quem sabe, sem expor o trabalho interno
  Regra: A dúvida sobre o que alguém disse num grupo marca essa pessoa, sem contar o que faremos com a resposta
    Exemplo: Uma pessoa do grupo citou um evento e queremos saber o nome certo
      Dado que a pessoa escreveu no grupo
      Quando a skill rascunha a pergunta
      Então a pergunta sai no grupo, dirigida a ela, citando a mensagem dela
      E a pessoa é marcada com a menção real do WhatsApp
      E o texto não diz que estamos cadastrando o evento
