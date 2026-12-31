# language: pt

Funcionalidade: Arquivos no corpo da página
  Como pessoa que guarda arquivos no Notion
  Quero decidir se um arquivo pode ir no corpo da página
  De forma que ele não fique fora de uma propriedade sem eu saber

  Regra: o arquivo só vai no corpo da página com o sim da pessoa

    Exemplo: Banco sem propriedade de arquivos e mídia
      Dado que o banco parece não ter propriedade de arquivos e mídia
      Quando a habilidade vai anexar um arquivo a uma página dele
      Então ela avisa a pessoa e recomenda criar a propriedade
      E pergunta se o arquivo pode ir no corpo da página
      Mas não envia o arquivo antes da resposta

    Exemplo: A pessoa aceita o corpo da página
      Dado que a pessoa disse que o arquivo pode ir no corpo da página
      Quando a habilidade o envia
      Então o arquivo entra no fim do corpo, com o nome dele na legenda
      E a habilidade o compara com o arquivo local

    Exemplo: A pessoa não aceita o corpo da página
      Dado que a pessoa disse que o arquivo não pode ir no corpo da página
      Quando a habilidade responde
      Então o anexo fica pendente até a propriedade existir
