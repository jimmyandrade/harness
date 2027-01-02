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
      E pede à pessoa só o envio do arquivo no formulário do aplicativo, com o nome do produto, o nome do arquivo e a pasta
      Mas não pede a ela que faça a imagem nem a monta à mão

    Exemplo: Projeto com a conta de desenvolvedor do TikTok Shop
      Dado que o projeto tem a conta de desenvolvedor do Partner Center e um aplicativo autorizado na loja
      Quando a habilidade leva a tabela de medidas ao produto no TikTok Shop
      Então envia a imagem pela linha de comando ou pela API do TikTok Shop, com o uso de tabela de medidas
      E liga a imagem ao produto
      Mas não pede à pessoa o envio do arquivo no formulário do aplicativo

    Exemplo: Projeto sem a conta de desenvolvedor do TikTok Shop
      Dado que o projeto não tem a conta de desenvolvedor do Partner Center
      Quando a habilidade pede à pessoa o envio do arquivo no formulário do aplicativo
      Então diz na mesma resposta que a linha de comando e a API do TikTok Shop dispensam esse envio
      E propõe uma vez criar a conta, que só a pessoa cria

    Exemplo: Tamanho à venda sem medida registrada
      Dado que o registro tem as medidas de um tamanho só e o canal vende outros
      Quando a habilidade prepara a tabela de medidas
      Então pede as medidas que faltam
      Mas não faz a tabela da grade com um tamanho só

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

  Regra: a tabela do campo é a do produto do formulário antes de Salvar e sincronizar

    Exemplo: Pessoa enviou a tabela de outro produto
      Dado que a pessoa disse que enviou a imagem no formulário de um short
      E a imagem aberta no campo tem no título o nome de outro short
      Quando a habilidade confere a tabela
      Então não clica em Salvar e sincronizar
      E diz qual tabela está no campo e pede a troca, com o nome do arquivo certo

    Exemplo: Título certo com tamanhos de outra tabela
      Dado que a imagem aberta no campo tem o nome do produto do formulário
      E os tamanhos dela não são os da tabela gerada para o produto
      Quando a habilidade confere a tabela
      Então não clica em Salvar e sincronizar

    Exemplo: Título e tamanhos iguais
      Dado que o título e os tamanhos da imagem aberta são os da tabela gerada para o produto
      Quando a habilidade confere a tabela
      Então clica em Salvar e sincronizar

  Regra: a tabela é conferida depois de cada sincronização

    Exemplo: Sincronização concluída
      Dado que a imagem da tabela de medidas foi subida no formulário do aplicativo
      Quando a sincronização com o TikTok Shop termina
      Então a habilidade abre a imagem da tabela no formulário do produto e no Seller Center
      E compara o título e os tamanhos com os do produto
      E diz o que viu e anota no comentário do produto

    Exemplo: Tabela de outro produto já no ar
      Dado que a conferência depois da sincronização mostra a tabela de outro produto
      Quando a habilidade trata a diferença
      Então pede o arquivo certo, salva depois de conferir e confere de novo
