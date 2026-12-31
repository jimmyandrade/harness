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

  Regra: a pesquisa de persona parte do modelo

    Exemplo: Questionário de persona
      Dado que a pessoa quer conhecer quem compra dela
      Quando a habilidade escreve as perguntas
      Então ela parte do modelo de questionário de persona
      E a origem da cidade, das regiões e das faixas de valor segue o parâmetro do projeto

    Exemplo: Projeto que sempre pergunta
      Dado que o projeto escolheu sempre perguntar
      E o banco de pesquisas tem uma pesquisa de persona
      Quando a habilidade chega às perguntas de cidade e de valor
      Então ela mostra as opções dessa pesquisa e pergunta quais usar

    Exemplo: Projeto que sempre puxa da pesquisa mais recente
      Dado que o projeto escolheu sempre puxar da pesquisa mais recente
      Quando a habilidade chega às perguntas de cidade e de valor
      Então ela usa as opções da pesquisa de persona mais recente sem perguntar
      E diz de qual pesquisa elas vieram

    Exemplo: Nenhuma pesquisa de persona no banco
      Dado que o banco de pesquisas não tem uma pesquisa de persona
      Quando a habilidade chega às perguntas de cidade e de valor
      Então ela pergunta as opções à pessoa
      E as grava na página da pesquisa, sem criar parâmetro

    Exemplo: Resumo de quem respondeu
      Dado que as respostas chegaram
      Quando a habilidade resume a persona
      Então o resumo segue os títulos do modelo de perfil de pessoa
      Mas orientação sexual, raça e finanças só entram quando a própria pessoa contou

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
