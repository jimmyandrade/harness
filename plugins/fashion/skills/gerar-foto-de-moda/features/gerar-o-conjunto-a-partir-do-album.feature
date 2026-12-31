# language: pt
Funcionalidade: Gerar o conjunto de fotos a partir do álbum
  Como pessoa que vende um produto com fotos amadoras num álbum
  Quero as fotos de moda feitas a partir delas
  De forma que o lançamento não espere uma nova sessão de fotos

  Cenário: O álbum vale como foto enviada
    Dado que o produto tem o álbum ligado no cadastro
    Quando falta foto para a loja
    Então a resposta não pede anexo nem nova sessão de fotos
    E propõe o produto isolado, o lookbook e o estilo de vida que faltam
    E a geração só roda com o sim da pessoa para o custo

  Cenário: O álbum já tem o tipo pronto
    Dado que o álbum tem uma foto real de estilo de vida
    Quando o conjunto é proposto
    Então essa foto segue tratar-foto-de-moda
    E nenhuma imagem nova desse tipo é gerada no lugar dela

  Cenário: Nenhuma foto mostra o ângulo
    Dado que nenhuma foto do álbum mostra as costas da peça
    Quando o conjunto é proposto
    Então as costas não são geradas
    E a resposta diz que esse ângulo falta

  Cenário: Roupa de banho com pessoa modelo
    Dado que a pessoa modelo do álbum usa uma sunga
    Quando o lookbook ou o estilo de vida é gerado
    Então a pose e o enquadramento são de catálogo e a peça cobre o que cobre na foto real
    E o corpo da pessoa não muda e o cenário não é um lugar reconhecível em que ela não esteve

  Cenário: O produto isolado sai de frente
    Dado que a melhor referência da peça está de lado
    Quando o produto isolado é gerado
    Então a peça aparece de frente e reta
    E o detalhe da lateral só se repete no outro lado com uma foto que o mostre lá ou com a resposta da pessoa

  Cenário: A foto na praia não vai ao estúdio
    Dado que a pessoa modelo do álbum usa sunga e óculos escuros na praia
    Quando o conjunto é proposto
    Então a foto real segue tratar-foto-de-moda como estilo de vida
    E nenhum lookbook em fundo de estúdio é gerado a partir dela
