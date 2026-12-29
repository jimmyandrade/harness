# language: pt
Funcionalidade: Cadastrar quem organiza a feira sem perguntar
  Quem cadastra o perfil de uma feira ou de um evento quer a organização registrada também.

  Regra: A organizadora que aparece nas fontes do perfil é verificada e cadastrada na mesma resposta

    Exemplo: Perfil de feira organizada por uma pessoa física que não está na lista
      Dado que o perfil de uma feira cita a organizadora na bio, no regulamento ou nos posts
      E que a lista de pessoas não tem a organizadora nem o perfil dela
      Quando a skill cadastra o perfil da feira
      Então a skill verifica a lista de pessoas e a de perfis sociais com identificar-duplicata
      E cadastra a pessoa com definir-pessoa e o perfil dela, ligado à pessoa
      E não pergunta se a pessoa quer o cadastro nem o devolve como pendência
      E diz na resposta o que cadastrou e o que ficou sem fonte

    Exemplo: A organizadora já está cadastrada
      Dado que a lista de pessoas já tem a organizadora
      Quando a skill cadastra o perfil da feira
      Então a skill usa o registro que existe e não cria outro
      E liga o perfil da feira ao que ele representa
