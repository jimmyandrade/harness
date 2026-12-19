# language: pt

Funcionalidade: Registrar o funil da expografia

  Regra: o caminho aceita idas e voltas

    Exemplo: provou antes de ir ao espelho
      Dado que uma pessoa pegou a saia, provou dois tamanhos e foi ao espelho
      Quando a habilidade valida a visita
      Então a visita é aceita, com Provando duas vezes antes de No espelho

    Exemplo: um salto que a máquina não permite
      Dado que a frase diz que a pessoa passou e já estava provando
      Quando a habilidade valida a visita
      Então ela acusa a transição recusada e pergunta o que aconteceu entre os dois

  Regra: toda visita termina em Comprou ou Saiu sem comprar

    Exemplo: a pessoa só passou
      Dado que uma pessoa passou e foi embora
      Quando a habilidade fecha a visita
      Então o desfecho é Saiu sem comprar e o tempo fica gravado

  Regra: a apresentação não muda o estado

    Exemplo: apresentação com a peça na mão
      Dado que uma pessoa estava com a peça na mão quando a vendedora apresentou o produto
      Quando a habilidade registra a apresentação
      Então a unidade continua em Peça na mão e a apresentação guarda quem atendeu
