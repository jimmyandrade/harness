# language: pt

Funcionalidade: Álbum no registro do evento
  As fotos de uma feira, de uma oportunidade ou de uma coleção são achadas pelo álbum guardado no registro dela.

  Exemplo: Oportunidade sem álbum com ponto de contato que tem
    Dado que uma oportunidade está com o campo do álbum vazio
    E o ponto de contato ligado a ela tem um álbum
    Quando a pessoa pede as fotos desse evento
    Então a habilidade usa o álbum do ponto de contato
    E diz de qual registro ele veio
    Mas não pede o endereço do álbum à pessoa

  Exemplo: Segundo álbum do mesmo evento
    Dado que um evento já tem um álbum no campo principal
    Quando a pessoa manda outro álbum do mesmo evento
    Então a habilidade acrescenta o novo aos demais álbuns, com o nome
    Mas não troca o álbum principal
