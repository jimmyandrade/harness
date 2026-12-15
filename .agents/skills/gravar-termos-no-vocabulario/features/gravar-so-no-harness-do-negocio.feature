# language: pt

Funcionalidade: Gravar o termo só no glossário do harness do negócio

  Regra: O servidor fora do ar não manda o termo para outra fonte

    Exemplo: Servidor vocabulary falha com um banco antigo de vocabulário na fonte de dados
      Dado que o servidor vocabulary não responde
      E que a fonte de dados ainda tem um banco antigo de vocabulário
      Quando a skill grava um termo novo
      Então ela não grava no banco da fonte de dados
      E grava pela linha de comando numa cópia de trabalho do harness do negócio
      E abre o pull request com a mudança
