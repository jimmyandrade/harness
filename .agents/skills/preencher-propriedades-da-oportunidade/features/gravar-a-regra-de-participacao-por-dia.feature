# language: pt
Funcionalidade: Gravar a regra de participação por dia
  A regra diz se a edição aceita a marca numa parte dos dias ou exige todos.
  Ela só é gravada com fonte desta edição.

  Regra: A regra vem de uma fonte desta edição

    Exemplo: Formulário só com o pacote completo
      Dado que o formulário da edição só oferece o pacote de todos os dias
      Quando a skill preenche as propriedades da edição
      Então a regra fica como exige todos os dias
      E o trecho do formulário vai num comentário datado da edição

    Exemplo: Sem fonte
      Dado que nem o regulamento, nem o formulário, nem a organização dizem a regra
      Quando a skill preenche as propriedades da edição
      Então a regra fica não informada
      E a pendência vai nas notas de curadoria

  Regra: A regra não passa de uma edição para outra

    Exemplo: Outra edição do grupo aceitava um dia só
      Dado que outra edição do mesmo grupo aceitava um dia só
      E esta edição não tem fonte sobre a regra
      Quando a skill preenche as propriedades da edição
      Então a regra desta edição fica não informada
