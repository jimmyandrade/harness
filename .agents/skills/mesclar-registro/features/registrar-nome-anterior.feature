# language: pt
Funcionalidade: Registrar o nome anterior ao renomear
  A forma anterior permanece na propriedade de variações e o título fica o nome canônico.

  Regra: A forma anterior entra na variação sem apagar as que já estão

    Exemplo: Renomear ou consolidar o nome canônico
      Dado que existe um registro renomeado ou um nome canônico consolidado
      Quando a forma anterior ainda ajuda a busca o histórico a dedupe ou evita confusão
      Então a skill registra a forma anterior na propriedade de variações que o banco já tem
      E o título permanece o nome canônico
      E as variações existentes permanecem sem item duplicado

  Regra: Sem a propriedade a renomeação não fica concluída para a dedupe

    Exemplo: O banco não tem propriedade de variações
      Dado que existe uma renomeação cuja forma anterior ainda ajuda a busca
      Quando o banco não tem propriedade de variações
      Então a skill informa isso
      E propõe criar a propriedade
      E não trata a renomeação como concluída para a dedupe

    Exemplo: Renomeação recente com variação vazia
      Dado que existe uma renomeação recente
      Quando a variação antiga ainda está vazia
      Então a skill acrescenta o nome anterior à propriedade de variações

  Regra: Renomear um registro existente aciona a skill

    Exemplo: Renomeação simples pelo título
      Dado que a pessoa pede para renomear um registro existente
      E que o registro não será mesclado com outro
      Quando a habilidade escolhe como atender o pedido
      Então a skill é acionada mesmo sem consolidação de duplicata
      E acrescenta o nome anterior à propriedade de variações antes de dar a renomeação por concluída

  Regra: Toda renomeação grava o comentário datado junto com a variação

    Exemplo: Correção do nome de um registro existente
      Dado que a pessoa pede para corrigir o nome de um registro existente
      Quando a skill troca o título
      Então grava na mesma passada a forma anterior na propriedade de variações
      E grava um comentário datado na página com o nome anterior o nome novo e quem pediu
      E não grava esse comentário no corpo nem numa propriedade
      E não pergunta se a pessoa quer esses dois registros
      E só dá a renomeação por concluída com título variação e comentário gravados

  Regra: A forma confundida com outro registro entra nas variações

    Exemplo: A pessoa chama o registro por um nome que não existe
      Dado que a pessoa citou um nome que não existe porque o confundiu com outro registro
      Quando a skill canoniza o nome do registro certo
      Então a forma confundida entra nas variações do registro certo com a nota da confusão
      E o comentário datado conta a confusão e nomeia o outro registro de nome parecido que não foi mexido
      E a skill não cria registro para a forma confundida
