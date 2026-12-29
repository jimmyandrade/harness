# language: pt
Funcionalidade: Publicar o catálogo nos canais
  Como pessoa que vende por vários canais
  Quero que todo produto ativo esteja em todos os canais da loja, com a marca do que foi corrigido
  De forma que eu possa marcar qualquer peça num post e outra sessão saiba o que mudou

  Regra: o produto com estoque vai antes

    Exemplo: Catálogo com produtos com e sem estoque fora de canais
      Dado que há produtos ativos com e sem estoque fora de algum canal
      Quando a habilidade publica o catálogo
      Então os que têm estoque vão no primeiro lote
      E os sem estoque vão no segundo

  Regra: publicar no canal não ativa o produto

    Exemplo: Rascunho fora dos canais
      Dado que um produto em rascunho está fora de algum canal
      Quando a habilidade publica o catálogo
      Então o produto continua em rascunho e fora do lote
      E a resposta diz o nome dele

  Regra: a etiqueta guarda o que faltava

    Exemplo: Produto corrigido
      Dado que os canais que faltavam foram anotados antes da publicação
      Quando a habilidade termina a publicação
      Então o produto recebe a etiqueta da auditoria com a data
      E recebe a do que faltava até a data da correção
      Mas o produto que já estava completo não recebe etiqueta

  Regra: canal ligado não prova a entrega

    Exemplo: Aplicativo do canal sem configuração
      Dado que a loja mostra um erro de configuração no canal
      Quando a habilidade confere o resultado
      Então a resposta diz que os produtos não chegam a esse canal e o que falta configurar
