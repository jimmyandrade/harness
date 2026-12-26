# language: pt
Funcionalidade: Publicar o modelo 3D de um produto

  Regra: só o modelo aprovado vai à loja, e ele só conta como publicado depois de processado

    Exemplo: modelo aprovado que a loja processa
      Dado que o produto está na loja sem modelo 3D
      E que a pessoa viu e aprovou um arquivo GLB
      Quando a pessoa pede para pôr o modelo no produto
      Então o modelo é enviado e ligado ao produto
      E a resposta só o dá como publicado depois do estado READY e do visualizador conferido na página

    Exemplo: modelo que a loja recusa
      Dado que o modelo enviado volta com o estado FAILED
      Quando o produto é relido
      Então a resposta mostra o erro que a loja devolveu
