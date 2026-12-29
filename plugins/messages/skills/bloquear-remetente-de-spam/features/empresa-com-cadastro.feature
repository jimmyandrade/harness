# language: pt
Funcionalidade: Não tratar como spam a empresa em que a pessoa tem cadastro
  Regra: Empresa com cadastro segue o filtro de e-mail
    Exemplo: Corretora com aviso de cadastro na caixa
      Dado que a caixa tem um aviso de cadastro da corretora com o nome da pessoa
      E que "Banco de remetentes bloqueados" está vazio
      Quando a pessoa pede para bloquear a corretora
      Então a habilidade segue "definir-filtro-de-email"
      E não pede o banco de remetentes
