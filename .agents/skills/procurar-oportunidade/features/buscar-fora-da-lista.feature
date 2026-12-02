# language: pt
Funcionalidade: Procurar a edição fora da lista quando não há comunicado
  Regra: A lista não encerra a busca sem o texto de um comunicado
    Exemplo: A edição não está na lista e a pessoa diz que ela foi comentada num grupo
      Dado que a pessoa passa só o nome de uma feira, sem data nem comunicado
      E a edição não existe na lista de oportunidades
      Quando a skill responde
      Então ela procura a edição na internet e na conversa que a pessoa citou
      E traz cada achado com o link da fonte, sem inventar a data nem a organização
      E não cadastra e oferece o cadastro por criar-oportunidade
