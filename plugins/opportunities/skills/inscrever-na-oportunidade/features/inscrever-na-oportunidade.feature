# language: pt

Funcionalidade: Inscrever na oportunidade

  Regra: o contato da inscrição é o da empresa

    Exemplo: o formulário pede o WhatsApp do responsável
      Dado que o cadastro da empresa tem o WhatsApp e a página do sócio tem o telefone pessoal
      Quando a habilidade preenche o formulário
      Então ela usa o WhatsApp da empresa, no formato que o campo valida

  Regra: documento a pessoa digita

    Exemplo: o formulário pede o CPF do responsável
      Dado que o CPF está no cadastro da pessoa
      Quando a habilidade chega a esse campo
      Então ela diz onde o dado está e pede que a pessoa o digite

  Regra: o CNPJ da empresa o agente digita

    Exemplo: o formulário pede CPF ou CNPJ
      Dado que o CNPJ está no cadastro da empresa
      Quando a habilidade chega a esse campo
      Então ela lê o CNPJ no cadastro da empresa e o digita, no formato que o campo valida
      Mas não pede à pessoa que o digite

  Regra: o projeto escrito vem da produção cultural

    Exemplo: o edital pede o projeto e o texto ainda não foi entregue
      Dado que a inscrição pede um projeto escrito e a tarefa da produção cultural não está feita
      Quando a habilidade prepara a inscrição
      Então ela deixa o campo do projeto como pendência, com o prazo
      E não escreve o projeto nem envia a inscrição

    Exemplo: o texto foi devolvido na tarefa
      Dado que a produção cultural devolveu o texto do projeto na tarefa
      Quando a habilidade chega ao campo do projeto
      Então ela usa o texto entregue, no formato e no limite do formulário
      E mostra o projeto junto do resto antes de pedir o sim

  Regra: O campo dos produtos lista o que a marca vende

    Exemplo: Formulário que pede os produtos
      Dado que o formulário de uma feira fictícia pede os produtos que a marca leva
      Quando a habilidade preenche o campo
      Então ela lê o catálogo de produtos do negócio
      E lista as famílias de produtos, ou os produtos específicos, das peças ativas
      Mas não responde só com a descrição da marca

  Regra: A resposta enviada se corrige pela edição

    Exemplo: Correção depois do envio
      Dado que a resposta do formulário já foi enviada
      Quando um campo precisa de correção
      Então a habilidade edita a resposta pela aba de confirmação da pessoa ou pelo link de edição guardado
      Mas não abre o formulário de novo nem envia uma segunda inscrição

  Regra: Do móvel próprio a organização só responde a autorização

    Exemplo: Arara que cabe no espaço
      Dado que o cadastro de bens tem a medida da arara e o formulário traz a medida do espaço
      E que nem o formulário nem o regulamento dizem se a marca pode levar a arara
      Quando a habilidade preenche a observação
      Então ela compara as duas medidas sem perguntar a ninguém
      E pergunta à organização se a marca tem autorização para levar a arara
      Mas não pergunta se a arara cabe no espaço

  Regra: A expografia se lê antes de toda pré-inscrição

    Exemplo: Cadastro e política de expografia existem
      Dado que a lista de bens tem os móveis em uso na expografia e a lista de políticas tem a de expografia
      Quando a pessoa pede uma pré-inscrição
      Então a habilidade lê as duas antes de preencher
      E não cita um bem baixado ou marcado como fora da expografia

    Exemplo: Não existe política de expografia
      Dado que a lista de políticas não tem nenhuma de expografia
      Quando a pessoa pede uma pré-inscrição
      Então a habilidade cria a política só com as regras que a pessoa ou os registros já deram
      E mostra o link

    Exemplo: As fontes se contradizem
      Dado que o cadastro tem uma arara que a política diz que a marca não usa mais
      Quando a habilidade lê as duas fontes
      Então ela pergunta à pessoa qual vale antes de preencher
