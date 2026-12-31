# language: pt

Funcionalidade: Registrar pesquisa
  Toda pesquisa em formulário que a empresa responde ou cria fica no banco de pesquisas, ligada ao que ela trata.

  Regra: a pesquisa tem uma página só

    Exemplo: Pesquisa que já está no banco
      Dado que o banco tem uma página com o link do mesmo formulário
      Quando a pessoa pede para guardar a pesquisa
      Então a habilidade atualiza essa página e não cria outra

    Exemplo: Outra edição da mesma pesquisa
      Dado que o banco tem a pesquisa do ano anterior
      Quando a empresa responde a deste ano
      Então a habilidade cria uma página para a deste ano

  Regra: o registro copia o que saiu

    Exemplo: Pesquisa respondida
      Dado que o envio está registrado num comentário da página do evento
      Quando a habilidade grava a pesquisa
      Então ela copia as respostas enviadas, sem corrigir o texto
      E deixa fora o dado pessoal de quem respondeu

    Exemplo: Pesquisa criada
      Dado que o texto planejado diz escala de 1 a 5 e o formulário publicado usa de 1 a 10
      Quando a habilidade grava a pesquisa
      Então ela registra a escala publicada

  Regra: o banco não muda sem o sim da pessoa

    Exemplo: Falta uma propriedade
      Dado que o banco só tem a propriedade do nome
      Quando a habilidade grava a pesquisa
      Então ela põe os dados no corpo da página e propõe as propriedades que faltam, com nomes específicos
