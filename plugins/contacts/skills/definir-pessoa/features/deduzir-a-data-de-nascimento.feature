# language: pt
Funcionalidade: Deduzir a data de nascimento
  Como pessoa que consulta o cadastro
  Quero a data de nascimento que as fontes já permitem calcular
  De forma que eu não precise pedir um dado que o perfil mostra

  Cenário: Dia do aniversário e idade na mesma fonte
    Dado que um post de 10/05/2020 diz que a pessoa fez 30 anos nesse dia
    Quando a habilidade atualiza o cadastro
    Então ela grava 10/05/1990 na data de nascimento
    E o comentário datado diz que a data é deduzida e cita o post

  Cenário: Só a idade
    Dado que a fonte diz a idade e não o dia do aniversário
    Quando a habilidade atualiza o cadastro
    Então ela não grava a data de nascimento
    E diz que falta o dia do aniversário
