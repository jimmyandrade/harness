# language: pt

Funcionalidade: Auditar publicação do produto
  A habilidade diz em quais canais de venda um produto está publicado, comparando o registro de publicações com o que cada canal mostra, sem publicar nem corrigir.

  Regra: o registro não prova a publicação

    Exemplo: Registro diz publicado
      Dado que o registro de publicações marca o produto como publicado num canal
      E que a sessão tem um meio de ler esse canal
      Quando a habilidade audita o produto
      Então ela confere o canal na fonte
      E mostra o nome, o preço e as variantes dos dois lados

    Exemplo: Canal sem meio de leitura
      Dado que a sessão não tem meio de ler um canal
      Quando a habilidade audita o produto
      Então ela entrega os outros canais conferidos
      E pede à pessoa que conecte o canal, com o nome dele e o que será lido
      Mas não termina dizendo só que não conseguiu conferir

  Regra: divergência não é ausência

    Exemplo: Nome antigo no canal
      Dado que o canal mostra o produto com um nome que o registro já trocou
      Quando a habilidade audita o produto
      Então ela mostra o nome dos dois lados
      Mas não diz que o produto está ausente

  Regra: a habilidade só propõe o registro

    Exemplo: Página que faltou no registro
      Dado que o produto está num canal sem página no registro de publicações
      Quando a habilidade termina a auditoria
      Então ela propõe a página, com o canal, o status e o link
      E grava só com o sim da pessoa

  Regra: o limite de fotos vem do banco dos canais de venda

    Exemplo: Canal com mais fotos que o limite
      Dado que o banco dos canais de venda registra o limite de fotos do canal
      E o canal mostra mais fotos do produto que esse limite
      Quando a habilidade audita o produto
      Então ela mostra a contagem e o limite na linha do canal
      Mas não presume o limite nem escolhe quais fotos tirar

    Exemplo: Canal sem limite registrado
      Dado que o canal não tem limite de fotos registrado
      Quando a habilidade audita o produto
      Então ela diz que o limite falta e recomenda o campo

  Regra: toda foto do canal é aprovada na fonte

    Exemplo: Foto do canal sem par na fonte
      Dado que o canal mostra uma foto do produto que a fonte da verdade das fotos não tem
      Quando a habilidade audita o produto
      Então ela aponta a foto, com o arquivo e a posição no canal, mesmo dentro do limite
      E propõe trazê-la à fonte, à espera de revisão
      Mas não a dá por aprovada

  Regra: a falta de um produto é procurada no catálogo

    Exemplo: Vários produtos fora de um canal
      Dado que um produto ativo não aparece num canal
      E que outros produtos ativos estão fora do mesmo canal
      Quando a habilidade audita o catálogo
      Então ela lista os produtos por tipo de falta, os com estoque antes
      E mostra os rascunhos à parte
      Mas não publica nenhum
