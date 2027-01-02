# language: pt

Funcionalidade: Não repetir a mídia bruta
  Cada imagem tem um registro só, e o registro que já existe ganha o que o arquivo novo traz.

  Exemplo: Imagem já cadastrada em outro produto
    Dado que uma foto do lote já está na lista de mídias brutas, ligada a outro produto e com outro nome
    Quando a habilidade compara o lote com a lista inteira, no computador
    Então liga o produto novo ao registro que já existe e soma o contexto novo ao que ele tinha
    Mas não cria um segundo registro da mesma imagem

  Exemplo: Quadros de uma sequência
    Dado que duas fotos do lote são quase iguais e têm horas de captura diferentes
    Quando o script as devolve como candidatas
    Então a habilidade cadastra as duas, cada uma no seu registro

  Exemplo: Dois arquivos do lote com a mesma imagem
    Dado que o lote traz dois arquivos com a mesma imagem e nomes diferentes
    Quando a habilidade cadastra o lote
    Então cria um registro só, e as observações dizem o nome do outro arquivo

  Exemplo: Contexto da mídia
    Dado que o álbum diz o lugar da foto e a pessoa contou em que ocasião a peça foi usada
    Quando a habilidade cadastra a mídia bruta
    Então as observações dizem a ocasião, o lugar, quem aparece e o que a pessoa contou, com a data
    E o que foi deduzido vai marcado como deduzido, com a origem
