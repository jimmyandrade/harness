# language: pt

Funcionalidade: Escrever documento do repositório
  Cada assunto fica num documento só, nenhum documento grava a lista de arquivos e pastas, e nenhum cita uma release.

  Regra: nenhum documento grava a estrutura de pastas

    Exemplo: Pasta nova
      Dado que a mudança cria uma pasta que não cria componente nem fronteira
      Quando a habilidade atualiza os documentos
      Então nenhum documento muda
      E quem precisar da estrutura a lista pela linha de comando

    Exemplo: Árvore achada num documento
      Dado que um documento traz uma árvore de arquivos e pastas
      Quando a habilidade muda esse documento
      Então a árvore sai na mesma mudança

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
