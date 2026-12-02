# language: pt

Funcionalidade: Gravar texto no Notion
  O texto gravado no Notion escreve o cifrão com barra invertida, e a página que a sincronização escreve não se edita lá.

  Regra: o cifrão vai com barra

    Exemplo: Dois valores em reais
      Dado que o texto traz dois valores em reais
      Quando a habilidade grava o texto numa propriedade
      Então cada cifrão vai com barra invertida
      E ela relê o campo depois de gravar

  Regra: a página da sincronização não se edita no Notion

    Exemplo: Página de uma habilidade
      Dado que a página é de uma habilidade sincronizada
      Quando alguém pede para mudar o texto dela no Notion
      Então a habilidade diz que a mudança vai no repositório
      Mas não edita a página
