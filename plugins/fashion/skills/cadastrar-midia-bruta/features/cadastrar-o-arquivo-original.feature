# language: pt

Funcionalidade: Cadastrar o arquivo original
  Cada mídia bruta guarda o arquivo como foi captado, com o nome original.

  Exemplo: Mídia bruta com o nome original do arquivo
    Dado que a foto do álbum tem o nome que a câmera gravou
    Quando a habilidade cadastra a mídia bruta
    Então o título do registro e o arquivo enviado levam esse nome original
    Mas não recebem um nome amigável, que é do registro da foto de moda

  Exemplo: Imagem que chegou pela conversa
    Dado que a foto chegou pela conversa, reduzida e sem o nome que a câmera gravou
    Quando a habilidade vai cadastrar a mídia bruta
    Então pede o álbum ou o arquivo original e cadastra esse, com o nome original
    Mas não cadastra a cópia reduzida como se fosse o original

  Exemplo: Imagem da conversa sem o original ao alcance
    Dado que a foto chegou pela conversa e a pessoa não tem o arquivo original
    Quando a habilidade cadastra a mídia bruta
    Então as observações dizem que o arquivo é cópia reduzida e que falta o original

  Exemplo: Registro que guarda uma cópia reduzida
    Dado que uma mídia bruta do produto guarda a mesma imagem em tamanho menor que o original
    Quando a habilidade recebe o arquivo original
    Então troca o arquivo e o título no mesmo registro e mantém o tipo, o ângulo e o texto alternativo
    Mas não cria um segundo registro da mesma imagem

  Exemplo: Aparelho de uma pessoa conhecida
    Dado que os dados do arquivo dizem o aparelho e a pessoa não disse quem fotografou
    Quando a habilidade cadastra a mídia bruta
    Então grava o aparelho e pergunta quem fez as fotos
    Mas não preenche a autoria pelo dono do aparelho
