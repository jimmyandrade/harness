# language: pt
Funcionalidade: Criar a edição com o modelo padrão
  A edição nova nasce do modelo padrão da lista de oportunidades, com o conteúdo dele.

  Regra: A lista com modelo padrão dá o corpo da edição nova

    Exemplo: Lista de oportunidades com modelo padrão
      Dado que a lista de oportunidades tem um modelo padrão com um callout de orientação
      Quando a skill cadastra uma edição que não existe
      Então a página da edição é criada com esse modelo
      E o callout do modelo fica como veio
      Mas a skill não escreve outro callout, bloco de anotações nem comentário

  Regra: A lista sem modelo padrão deixa o corpo vazio

    Exemplo: Lista de oportunidades sem modelo padrão
      Dado que a lista de oportunidades não tem modelo padrão
      Quando a skill cadastra a edição
      Então a página nasce sem corpo
