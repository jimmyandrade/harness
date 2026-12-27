# language: pt
Funcionalidade: Subir a tabela de medidas no TikTok Shop
  Como pessoa que vende o produto no TikTok Shop pela Shopify
  Quero a tabela de medidas do produto como a imagem do projeto, com a marca
  De forma que a página do produto mostre o guia de tamanhos da loja, e não uma tabela genérica

  Regra: a tabela é a imagem do gerador, com as medidas do registro

    Exemplo: Produto com as medidas de todos os tamanhos à venda
      Dado que o registro tem as medidas de cada tamanho à venda do produto
      Quando a pessoa pede a tabela de medidas do produto no TikTok Shop
      Então a habilidade faz a imagem no gerador da tabela de medidas, com o fundo branco
      E sobe a imagem no campo da tabela de medidas do formulário do aplicativo, antes de Salvar e sincronizar
      Mas não pede a imagem à pessoa nem a monta à mão

    Exemplo: Tamanho à venda sem medida registrada
      Dado que o registro tem as medidas de um tamanho só e o canal vende outros
      Quando a habilidade prepara a tabela de medidas
      Então pede as medidas que faltam
      Mas não faz a tabela da grade com um tamanho só

    Exemplo: Envio de arquivo que falha no quadro do aplicativo
      Dado que a imagem da tabela de medidas está pronta
      E o envio de arquivo no quadro do aplicativo falha
      Quando a habilidade tenta subir a imagem
      Então pede à pessoa que suba a imagem, com o nome do arquivo

    Exemplo: Envio que o servidor do aplicativo recusa
      Dado que a pessoa enviou a imagem da tabela de medidas no quadro do aplicativo
      E o quadro mostra a miniatura com falha e um erro de servidor, como o 503
      Quando a habilidade trata a falha
      Então confere o formato, a largura, a altura e o peso do arquivo e diz os números
      E pede à pessoa que remova a miniatura, espere e envie o mesmo arquivo de novo
      Mas não refaz a imagem nem clica em Salvar e sincronizar com a falha na tela

  Regra: a tabela nativa só entra a pedido

    Exemplo: Seller Center oferece montar a tabela por campos
      Dado que a pessoa não pediu a tabela nativa do Seller Center
      Quando o Seller Center oferece Criar tabela de tamanhos e modelos
      Então a habilidade sobe a imagem do gerador
      Mas não monta a tabela nativa

    Exemplo: Produto que já tem a tabela nativa
      Dado que o produto tem no TikTok Shop a tabela nativa, que ninguém pediu
      Quando a habilidade corrige a tabela de medidas
      Então troca a tabela no Seller Center por Carregue uma imagem, com a imagem do gerador
      E o produto continua cadastrado e corrigido pela Shopify

  Regra: a tabela é conferida depois de cada sincronização

    Exemplo: Sincronização concluída
      Dado que a imagem da tabela de medidas foi subida no formulário do aplicativo
      Quando a sincronização com o TikTok Shop termina
      Então a habilidade confere no Seller Center qual tabela aparece no produto
      E diz o que viu e anota no comentário do produto
