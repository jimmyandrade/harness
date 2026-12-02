# language: pt
Funcionalidade: Perguntar a quem sabe, sem expor o trabalho interno
  Regra: A dúvida sobre o que alguém disse num grupo vai a essa pessoa, sem contar o que faremos com a resposta
    Exemplo: Uma pessoa do grupo citou um evento e queremos saber o nome certo
      Dado que a pessoa escreveu no grupo e tem conversa direta conosco
      Quando a skill rascunha a pergunta
      Então o destino é a conversa direta com ela, citando a mensagem dela
      E o texto não diz que estamos cadastrando o evento
