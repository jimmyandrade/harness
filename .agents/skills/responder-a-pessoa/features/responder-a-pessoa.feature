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

  Regra: o nome próprio vai como a pessoa ou o cadastro o grafam

    Exemplo: Nome da marca com caixa própria
      Dado que a pessoa escreve o nome da marca com a caixa de letras que ela tem
      Quando a habilidade cita a marca na resposta
      Então escreve o nome com essa mesma caixa
      Mas não passa as letras para maiúsculas nem escreve a forma que o cadastro marca como incorreta

    Exemplo: Dúvida sobre a grafia
      Dado que a habilidade não tem certeza da grafia de um nome
      Quando vai escrever esse nome na resposta
      Então confere a grafia no cadastro do projeto antes de escrever
