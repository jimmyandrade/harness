# language: pt
Funcionalidade: Prospectar feira
  A feira que chega por convite ou oferta é pesquisada e avaliada antes de qualquer registro.

  Regra: Nada é gravado antes do sim à participação

    Exemplo: Oferta de vaga com sinal a pagar
      Dado que o contato ofereceu uma vaga com valor e prazo
      E que a pessoa ainda não disse se participa
      Quando a skill resume a oferta
      Então ela lista os pontos de ação, cada um com a habilidade que o cumpre
      E não lança despesa nem grava prazo

  Regra: A busca na web não leva dado do contato

    Exemplo: Convite que não aparece na conversa
      Dado que a conversa não mostra o convite
      Quando a skill pesquisa a feira
      Então ela busca só o nome da feira, as datas, a cidade e a organização

  Regra: Duas datas são primeiro duas edições

    Exemplo: O cartaz e a imprensa divergem
      Dado que duas fontes dão datas diferentes para a mesma feira
      Quando a skill compara as edições publicadas
      Então ela testa a cadência entre as edições antes de perguntar à pessoa

  Regra: A pergunta de segmento vem do parâmetro

    Exemplo: Projeto sem segmento confundido
      Dado que `Segmento que as feiras confundem` está vazio
      Quando a skill escreve a pergunta à organização
      Então ela não pergunta pelo segmento
