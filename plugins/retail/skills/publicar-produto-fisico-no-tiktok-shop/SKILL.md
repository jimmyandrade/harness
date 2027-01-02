---
name: publicar-produto-fisico-no-tiktok-shop
description: Leva um produto físico da Shopify ao TikTok Shop, com os campos que o canal exige, a tabela de medidas em imagem e a conferência depois da sincronização. Usada quando o produto vai ao TikTok Shop, fica parado lá ou precisa da tabela de medidas. NÃO serve para cadastrar o produto na Shopify, gerar a imagem da tabela, registrar o preço nem sincronizar o estoque.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - publicar-produto-fisico
    - publicar-produto-fisico-na-shopify
    - gerar-tabela-de-medidas
---

# Publicar produto físico no TikTok Shop

## Parâmetros de configuração

Esta habilidade não tem parâmetros.

## Instruções

### Passo 1

Siga `publicar-produto-fisico` em tudo que vale para todo canal, e `publicar-produto-fisico-na-shopify` no que é da loja. O TikTok Shop recebe o produto pela sincronização a partir da Shopify: o produto é cadastrado e corrigido lá, nunca criado no TikTok Shop.

Chegue ao TikTok Shop pela `Ordem dos canais de execução` das instruções do projeto, aplicada ao próprio TikTok Shop, e não só à Shopify. Ele tem linha de comando oficial, `@tts-open-toolkit/cli`, que entra na conta de desenvolvedor do Partner Center sem token na conversa, e API. As duas pedem essa conta e um aplicativo autorizado na loja, que só a pessoa cria.

Sem a conta, o caminho é o aplicativo do TikTok Shop no painel da Shopify. Todo passo que sobra para a pessoa por causa disso vai com o aviso, na mesma resposta, de que a conta o dispensa, e com a proposta, feita uma vez, de criá-la.

### Passo 2

O TikTok Shop só aceita o produto com a categoria, a marca e os atributos que ele exige preenchidos. Antes de pedir a sincronização, leia no aplicativo o que falta no produto e complete na Shopify o que o registro já tem, mais toda informação útil do registro que o aplicativo aceite, mesmo a que ele não exige.

O peso e as medidas da embalagem que faltam seguem o Passo 1 de `publicar-produto-fisico` e vão ao formulário do aplicativo.

### Passo 3

A tabela de medidas não se pergunta: é a imagem feita por `gerar-tabela-de-medidas`, com o `Fundo da tabela de medidas` dela, que vazio é o branco da página de produto do TikTok Shop. O arquivo sai da aba de exportação da story, e não de uma captura de tela, que perde resolução.

Com a conta de desenvolvedor, leve a imagem sem a pessoa. Leia na referência da linha de comando se a operação está entre as que ela faz. Pela API, a imagem sobe por Upload Product Image, com o uso `SIZE_CHART_IMAGE` e 1024 px ou mais no lado menor, e entra no produto por Partial Edit Product, no campo `size_chart`, com o endereço interno que o envio devolveu.

Uma categoria pode exigir a tabela ou não aceitá-la: quando não aceita, o TikTok Shop não a guarda e não acusa erro. Releia o produto depois de gravar.

Sem a conta, a imagem entra no campo da tabela de medidas do formulário do aplicativo, antes de Salvar e sincronizar. O formulário roda num quadro de outro site dentro do painel, e nenhuma ferramenta de navegador alcança o campo de arquivo dele. Procurar o campo, soltar a imagem, colar da área de transferência e abrir o quadro sozinho numa aba não funcionam, e o aplicativo não puxa a tabela das fotos do produto. Não repita essas tentativas.

Preencha o resto do formulário e peça à pessoa só o envio do arquivo, um produto por vez, com o nome do produto, o nome do arquivo e a pasta, e com o aviso do Passo 1.

### Passo 4

Quando a pessoa disser que enviou, abra a imagem que ficou no campo, e não só a miniatura. Compare o título com o nome do produto do formulário e os tamanhos com os da tabela gerada para ele. Só com os dois iguais clique em Salvar e sincronizar. Se um não bater, ou se a imagem não abrir legível, não salve: diga qual tabela está no campo e peça a troca pelo arquivo certo.

A tabela nativa do Seller Center, a de Criar tabela de tamanhos e modelos, segue `Tabela de medidas nativa do canal` de `gerar-tabela-de-medidas`: com `só a pedido`, use só quando a pessoa pedir; com `não`, não use. O motivo: na página do produto ela vira uma imagem genérica, sem a marca. Se o produto já a tem, troque no Seller Center por Carregue uma imagem e diga o que trocou.

### Passo 5

Depois de cada sincronização, confira no aplicativo o estado do produto: sincronizado, em análise ou recusado, com o motivo. Diga o estado e, recusado, o que corrigir.

Na mesma conferência, abra a imagem da tabela no formulário do produto e no Seller Center e repita a comparação do título e dos tamanhos. Diga o que viu e anote no comentário do produto. Tabela errada no ar se corrige na hora: troque pelo arquivo certo, salve e confira de novo.

## Problemas comuns

### Envio pedido à pessoa sem dizer o outro caminho

Se você pedir à pessoa o envio do arquivo no formulário sem dizer que a linha de comando e a API do TikTok Shop o dispensam, ela repete o envio à mão em cada produto sem saber que havia escolha.

1. Procure a conta de desenvolvedor antes de pedir o envio.
2. Sem ela, diga na mesma resposta o que a conta libera e proponha uma vez criá-la.

### Produto parado no TikTok Shop

Se você pedir a sincronização sem completar a categoria, a marca e os atributos que o TikTok Shop exige, o produto não chega lá, e nada avisa na Shopify.

1. Leia no aplicativo o que falta e complete o que o registro tem.
2. Confira o estado depois da sincronização e diga o motivo da recusa.

### Tabela de medidas pedida à pessoa

Se você pedir à pessoa a imagem da tabela de medidas, ou montá-la à mão, o produto fica parado à espera de um arquivo que o gerador do projeto já faz, ou sai com medidas que não são as do registro.

1. Faça a imagem por `gerar-tabela-de-medidas`, com o fundo branco.
2. Leve-a pela linha de comando ou pela API. Sem a conta, peça à pessoa só o envio do arquivo.

### Tabela de outro produto

Se você salvar porque a pessoa disse que enviou, sem abrir a imagem do campo, a tabela de um produto vai ao ar em outro, e quem compra escolhe o tamanho errado.

1. Abra a imagem e compare o título e os tamanhos, antes de salvar e depois de sincronizar.
2. Não bateu: não salve e peça o arquivo certo, pelo nome.

### Envio da tabela recusado pelo servidor

Se você refizer a imagem ou clicar em Salvar e sincronizar com a miniatura em falha e um erro de servidor na tela, como "Request failed with status code 503", o produto é recusado por falta da tabela.

1. Erro de 500 a 599 é do servidor do aplicativo, não do arquivo. Confira mesmo assim o formato, a largura, a altura e o peso do arquivo, e diga os números.
2. Peça à pessoa que remova a miniatura, espere alguns minutos e envie o mesmo arquivo.
3. Salvar e sincronizar só com a miniatura sem falha. Depois de três tentativas espaçadas, proponha tentar mais tarde ou pelo Seller Center.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### põe a tabela de medidas da regata no TikTok Shop

Li as medidas da regata no registro: havia P, M e G, os três à venda. Fiz a imagem no gerador, com fundo branco e a legenda de peça pronta. O projeto não tinha a conta de desenvolvedor do TikTok Shop, então pedi à pessoa o envio do arquivo no campo do formulário do aplicativo e disse, na mesma resposta, que a conta dispensa esse envio.

Abri a imagem do campo: o título era de um short, e não salvei. Com o arquivo trocado, os dois bateram, e salvei. Depois, o formulário e o Seller Center mostravam a tabela da regata. Anotei num comentário datado na página do produto as medidas usadas, o arquivo e o que vi. Não usei a tabela nativa nem criei o produto no TikTok Shop.

## Casos-limite

- A pessoa pede a tabela nativa do Seller Center, com `Tabela de medidas nativa do canal` em `só a pedido`: monte-a com as medidas do registro e anote o pedido no comentário do produto.
- O TikTok Shop recusa o produto: diga o motivo que o aplicativo mostra e o que corrigir, sem pedir a sincronização de novo antes da correção.
- A linha de comando não faz a operação: use a API, com a mesma conta.
- A pessoa não quer criar a conta de desenvolvedor: siga pelo formulário e não proponha de novo.

## Pegadinhas

- O campo que o navegador não alcança parece não ter outro caminho. O canal por trás do aplicativo tem linha de comando e API próprias.
- “Já enviei” e a miniatura no campo parecem provar que a tabela é a do produto. Só a imagem aberta mostra de quem ela é.
- A tabela gravada parece ficar no produto. A categoria que não aceita tabela a descarta sem erro.
- A tabela que o Seller Center monta por campos parece a tabela do produto. Na página do produto ela vira uma imagem genérica, sem a marca.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
