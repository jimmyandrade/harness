# language: pt

Funcionalidade: Escrever documento do repositório
  Cada assunto fica num documento só, o mapa da arquitetura acompanha a mudança, e nenhum documento cita uma release.

  Regra: o mapa acompanha a mudança

    Exemplo: Pasta nova
      Dado que a mudança cria uma pasta
      Quando a habilidade atualiza os documentos
      Então a pasta entra no mapa da arquitetura na mesma mudança
      Mas não é descrita em outro documento

  Regra: nenhuma release no texto

    Exemplo: Runbook com a versão do core
      Dado que um runbook precisa da versão fixada do core
      Quando a habilidade escreve o passo
      Então o texto cita o arquivo que fixa a versão
      E o exemplo usa vX.Y.Z

  Regra: só a decisão que vale

    Exemplo: Decisão que substitui parte de outra
      Dado que uma decisão nova substitui parte de uma decisão anterior
      Quando a habilidade escreve a decisão nova
      Então ela fica num arquivo próprio, no idioma das decisões de arquitetura
      E a parte substituída sai da decisão anterior
