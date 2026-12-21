# language: pt

Funcionalidade: Preencher a mídia bruta do álbum
  Cada mídia bruta cadastrada a partir de um álbum nasce com tipo, ângulo e texto alternativo.

  Exemplo: Álbum autorizado para cadastro
    Dado que a pessoa autorizou baixar e cadastrar as fotos que faltam de um álbum
    Quando a habilidade cadastra cada mídia bruta
    Então lê cada arquivo pela miniatura na orientação certa, numerada
    E preenche o tipo e o ângulo na mesma execução, sem perguntar de novo
    E mostra o texto alternativo de cada foto inteiro na resposta e só o grava com o sim ao conjunto
    E registra nas observações o lado de quem veste, quando o ângulo é perfil
    Mas não deixa nenhum dos três sem preenchimento

  Exemplo: Peça aberta sobre uma superfície com pés na borda
    Dado que a foto mostra a peça aberta sobre uma superfície, com pés ou pernas na borda do quadro
    Quando a habilidade classifica a imagem
    Então o tipo é produto isolado, nunca pessoa usando
