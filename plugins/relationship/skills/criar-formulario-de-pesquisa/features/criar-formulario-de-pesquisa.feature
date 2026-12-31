# language: pt

Funcionalidade: Criar formulário de pesquisa
  A empresa ouve o público com um questionário em que cada pergunta apoia uma decisão, e nada é publicado sem o sim da pessoa.

  Regra: cada pergunta alimenta um campo ou uma decisão

    Exemplo: Pergunta sem uso
      Dado que uma pergunta não alimenta a persona nem uma decisão
      Quando a habilidade monta o questionário
      Então ela tira a pergunta e diz o motivo

    Exemplo: Pergunta que já tem resposta
      Dado que uma pesquisa anterior já respondeu a pergunta
      Quando a pessoa não quer comparar as duas
      Então a habilidade usa a resposta que existe e não pergunta de novo

  Regra: quem responde consegue chegar ao fim

    Exemplo: Pergunta que só vale para alguns
      Dado que uma pergunta só vale para quem mora em outra cidade
      Quando a habilidade a escreve
      Então ela fica numa seção que só essas pessoas veem

    Exemplo: Limite de opções
      Dado que o enunciado diz para marcar até duas opções
      Quando a habilidade confere o formulário publicado
      Então ela verifica se o formulário trava na terceira

  Regra: dado pessoal é exceção

    Exemplo: Gênero e renda
      Dado que a decisão depende do gênero ou da renda de quem responde
      Quando a habilidade escreve a pergunta
      Então ela inclui a opção de não responder

  Regra: publicar e divulgar esperam o sim da pessoa

    Exemplo: Perguntas aprovadas
      Dado que a pessoa aprovou as perguntas
      Quando a habilidade termina de montar o formulário
      Então ela pede um sim próprio antes de publicar ou mandar o link
