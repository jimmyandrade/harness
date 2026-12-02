# language: pt

Funcionalidade: Procurar antes de perguntar
  Antes de perguntar à pessoa, a habilidade procura nas fontes, na lixeira e no catálogo de habilidades.

  Regra: o fato do negócio vem da fonte

    Exemplo: Dado de cadastro
      Dado que o registro da empresa tem o CNPJ
      Quando a pessoa pergunta o CNPJ
      Então a habilidade lê o registro e responde
      Mas não pergunta à pessoa

  Regra: pergunta pede análise

    Exemplo: Vale avisar?
      Dado que a pessoa pergunta se vale avisar alguém
      Quando a habilidade responde
      Então ela entrega a análise e o texto
      Mas não envia

  Regra: a lixeira vem antes de dizer que não existe

    Exemplo: Banco sumido
      Dado que a primeira busca não acha um banco
      Quando a habilidade relata
      Então ela propõe a busca na lixeira e nos arquivados
      E não restaura sem o pedido da pessoa
