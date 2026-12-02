# language: pt

Funcionalidade: Responder à pessoa
  A resposta começa pelo resultado da ação, o pedido de sim diz o que ele autoriza, e a pendência é citada pelo nome.

  Regra: o resultado vem primeiro

    Exemplo: Ação executada com achados
      Dado que a pessoa pediu para publicar uma página
      E que a revisão achou dois pontos
      Quando a habilidade responde
      Então a primeira frase diz que a página foi publicada, quando e onde
      E os achados vêm depois

  Regra: o sim diz o que autoriza

    Exemplo: Sim a arquivos
      Dado que a próxima ação envia capturas para um pull request
      Quando a habilidade pede o sim
      Então a mesma mensagem diz quantas capturas são, quais e onde vão
      E envia as capturas junto

  Regra: a pendência é citada pelo nome

    Exemplo: Texto pendente
      Dado que um texto ainda não foi enviado
      Quando a habilidade lista as pendências
      Então ela traz o texto inteiro, com o destino
      Mas não o cita como "o texto acima"
