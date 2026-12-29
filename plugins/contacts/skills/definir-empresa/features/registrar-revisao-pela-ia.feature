# language: pt

Funcionalidade: Registrar a revisão pela IA na empresa
  A data e a versão da revisão mostram quais empresas a habilidade já revisou e com qual versão dela.

  Regra: Toda execução que grava a empresa marca a revisão

    Exemplo: Empresa atualizada pela habilidade
      Dado que a lista de empresas tem as propriedades de data e de versão da revisão pela IA no mapeamento de dados
      Quando a skill cadastra, atualiza, valida ou consolida uma empresa
      Então a data da revisão pela IA recebe a data da execução
      E a versão da revisão pela IA recebe o nome e a versão da skill, como "definir-empresa 0.14.0"
      Mas os nomes das propriedades vêm do mapeamento de dados, e não do texto da skill

    Exemplo: Lista com a relação da habilidade da revisão
      Dado que o mapeamento de dados tem a relação da habilidade da revisão pela IA, de um caminho só, para a lista de habilidades
      Quando a skill grava a empresa
      Então a relação aponta para a página da skill na lista de habilidades
      E a versão da revisão pela IA recebe só o número, como "0.14.0"
      Mas a versão continua em texto, porque a página da skill mostra só a versão atual

  Regra: A data vazia marca a empresa que falta revisar

    Exemplo: Rodada sobre as empresas pendentes
      Dado que a pessoa pede para revisar as empresas que ainda não passaram pela skill
      Quando a skill procura as pendentes
      Então filtra as empresas com a data da revisão pela IA vazia
      E não usa nota nem campo de status para decidir quais faltam
