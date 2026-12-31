# language: pt

Funcionalidade: Resumir uma reunião feita para conhecer uma pessoa
  O resumo sobre uma pessoa tem sempre os mesmos títulos, para comparar uma pessoa com outra.

  Regra: o resumo segue o modelo de perfil de pessoa

    Exemplo: Entrevista com cliente
      Dado que a reunião foi uma entrevista para conhecer uma pessoa cliente
      Quando a habilidade escreve o resumo
      Então ele segue os títulos do modelo de perfil de pessoa, na ordem
      E o campo que a conversa não respondeu fica com "não consta"

    Exemplo: Assunto que o projeto deixa de fora
      Dado que o projeto lista finanças entre os assuntos fora do resumo
      Quando a pessoa fala de dinheiro na entrevista
      Então o resumo não traz esse assunto e diz que ele ficou de fora

  Regra: dado sensível não se deduz

    Exemplo: Orientação sexual que ninguém disse
      Dado que a pessoa não falou da própria orientação sexual
      Quando a habilidade preenche o perfil
      Então o campo fica com "não consta", sem dedução pelo nome nem pela foto
