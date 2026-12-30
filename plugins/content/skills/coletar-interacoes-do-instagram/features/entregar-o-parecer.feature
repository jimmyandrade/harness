# language: pt
Funcionalidade: Entregar o parecer depois da coleta
  Contar os votos não diz o que eles ensinaram.

  Regra: Voto ou resposta coletada pede parecer

    Exemplo: Votos registrados
      Dado que a coleta registrou votos de uma enquete
      Quando a skill responde com a contagem
      Então ela entrega na mesma resposta o parecer de criar-enquete

    Exemplo: Só visualizações
      Dado que a coleta registrou só visualizações e curtidas
      Quando a skill responde com a contagem
      Então ela não inventa um parecer sobre respostas
