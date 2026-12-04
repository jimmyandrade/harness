# language: pt

Funcionalidade: Levantar fatos na fonte antes de afirmá-los

  Regra: o que uma ferramenta da sessão confere não vira pendência

    Exemplo: falta o endereço de uma ferramenta
      Dado que o artigo explica um fluxo e o endereço da ferramenta não está dito
      Quando a habilidade levanta os fatos
      Então ela procura o endereço no código, na configuração e na conversa do time
      E não deixa o endereço como "a verificar"

  Regra: uma chamada bloqueada não prova falta de acesso

    Exemplo: o ambiente bloqueia o teste de um endereço interno
      Dado que o ambiente bloqueou a chamada a um endereço interno
      Quando a habilidade conclui
      Então ela não repete nem contorna a chamada
      E diz o motivo provável, a requisição de leitura que pede liberada e que a exigência de rede é inferência

  Regra: a produção vale mais que a página de plano

    Exemplo: a página de plano diverge do que está no ar
      Dado que uma página de plano e a produção mostram estados diferentes
      Quando a habilidade escreve o estado
      Então ela diz o que a produção mostra e a data da página
