# language: pt

Funcionalidade: Definir fonte de dados
  Cada fonte de dados do negócio tem um schema com nomes lógicos e um mapeamento do Notion separado, o campo legado é marcado, e o banco novo fica no espaço de equipe.

  Regra: o conceito que falta no mapeamento não vira texto solto

    Exemplo: Propriedade obrigatória ausente
      Dado que o mapeamento não liga uma propriedade sem a qual o registro não existe
      Quando uma skill vai gravar o registro
      Então ela para antes de escrever
      E diz qual propriedade falta

    Exemplo: Propriedade opcional ausente
      Dado que o mapeamento não liga uma propriedade opcional
      Quando uma skill tem o valor dela
      Então ela lista o valor no fim, com a sugestão de criar a propriedade
      Mas não escreve o valor no corpo da página

  Regra: dado novo não entra em campo legado

    Exemplo: Campo substituído
      Dado que um campo é deprecated e tem x-replaced-by
      Quando uma skill grava um dado novo
      Então o dado vai para o campo de x-replaced-by
      E o campo legado só é apagado com o sim da pessoa

  Regra: o nome da propriedade diz de que valor se trata

    Exemplo: Propriedade de data
      Dado que o banco precisa guardar quando a resposta de uma pesquisa foi enviada
      Quando a habilidade propõe a propriedade
      Então o nome é "Data de envio da resposta"
      Mas não "Data"

  Regra: o banco criado chega com o link

    Exemplo: A pessoa precisa mover o banco
      Dado que o banco foi criado privado no workspace
      Quando a resposta pede que a pessoa o mova
      Então o nome do banco no texto é o link dele
