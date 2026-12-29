---
name: auditar-publicacao-do-produto
description: Audita em quais canais de venda um produto físico, ou o catálogo inteiro, está publicado, comparando o registro de publicações do projeto com o que cada canal mostra, e propõe o que registrar. Usada quando a pessoa pergunta se um produto está num canal ou em quais canais está, mesmo sem dizer publicado. NÃO serve para publicar, corrigir, registrar preço nem sincronizar estoque.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.9.0"
  related:
    - enquadrar-foto-de-produto
    - contornar-falha-de-ferramenta
    - definir-grafia
    - gerar-tabela-de-medidas
    - evoluir-habilidade
    - procurar-antes-de-perguntar
    - publicar-catalogo-nos-canais
    - publicar-produto-fisico-na-shopify
    - publicar-produto-fisico
    - registrar-preco-de-produto-fisico
    - sincronizar-estoque-dos-canais
---

# Auditar publicação do produto

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Banco de publicações de produto` guarda uma página por produto e canal, com o status e o link do produto no canal. Vazio: use `procurar-antes-de-perguntar`, dizendo que o banco liga produto, canal de venda e status. Os nomes das propriedades vêm do mapeamento de dados do projeto.
"Banco de publicações de produto": ""
# `Canais de venda` lista os canais em que todo produto deve estar. Vazio, vale a lista de canais que o banco de publicações traz.
"Canais de venda": []
# `Banco dos canais de venda` tem uma página por canal de venda do projeto, com o limite de fotos de produto que o canal aceita. Vazio: use `procurar-antes-de-perguntar`, dizendo que o banco lista os canais de venda.
"Banco dos canais de venda": ""
# `Propriedade do limite de fotos do canal` diz quantas fotos de produto o canal aceita. O nome dela é do negócio. Vazia: diga que o limite não está registrado e recomende o campo, sem criar a propriedade.
"Propriedade do limite de fotos do canal": ""
# `Fonte da verdade das fotos` é o lugar onde cada foto do produto é aprovada ou reprovada, como o registro de fotos tratadas. Vazio: não confira a origem das fotos e diga que o parâmetro falta.
"Fonte da verdade das fotos": ""
# `Fonte da verdade dos modelos 3D` é o lugar onde o modelo 3D do produto fica e é aprovado. Vazio: não cobre modelo 3D de canal nenhum.
"Fonte da verdade dos modelos 3D": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `photos` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Quando o pedido é o catálogo inteiro, ou um produto não aparece num canal e a causa pode valer para outros, comece pela loja que alimenta os canais. Leia todas as páginas da lista de produtos e anote o status, o estoque e a quantidade de canais de cada um. Abra só os produtos abaixo do total de canais e anote quais faltam. Leia também o aviso de configuração de cada canal.
Entregue os produtos por tipo de falta, os ativos com estoque antes, e os rascunhos à parte. A publicação segue `publicar-catalogo-nos-canais`. Os passos seguintes valem para cada produto que a pessoa pedir em detalhe.

Ache a página do produto no registro de produtos. Use o nome que a pessoa deu, as variações de nome e o nome antigo, porque um canal pode mostrar um nome que o registro já trocou. Siga `definir-grafia` na dúvida de escrita.
Na busca de cada canal, use o nome simples, sem curinga nem filtro de campo: uma busca com curinga pode não achar o produto que existe.
Sem identificação segura, pergunte qual produto é antes de conferir qualquer canal.

### Passo 2

Leia as publicações ligadas ao produto em `Banco de publicações de produto`. Cada página diz o canal, o status e o link do produto naquele canal. O produto de origem manda nos dados: o registro de publicações só diz onde ele deveria estar.
Um status de publicado sem link é uma falha do registro, e a resposta diz isso. Um canal de `Canais de venda` sem página no banco entra como sem registro.

### Passo 3

Antes de conferir, liste os canais e o meio de leitura que a sessão tem para cada um, na ordem de `contornar-falha-de-ferramenta`. Um canal sem meio na sessão não encerra a auditoria: confira os outros e, na mesma resposta, peça à pessoa que conecte o canal que faltou, dizendo o nome dele, o que será lido e onde se conecta. A resposta nunca diz só "não consegui conferir".

### Passo 4

Em cada canal com meio, confira se o produto existe, se está ativo e visível, com qual nome, qual preço de venda e quais variantes. Compare com o produto de origem e com o link do registro.
Confira também as fotos em todo canal com meio de leitura, sem exceção: conte as fotos do produto em cada canal e compare com o limite de fotos do canal, lido na `Propriedade do limite de fotos do canal` da página do canal em `Banco dos canais de venda`. Mais fotos que o limite é divergência: diga a contagem e o limite. Canal sem limite registrado: não presuma, diga que o limite falta e recomende o campo.
Abra o detalhe de cada variante: a miniatura vazia, um ícone de câmera ou as iniciais do nome no lugar da imagem contam como zero fotos. A variante sem foto que tem foto aprovada na fonte é divergência: diga qual foto aprovada falta no canal.
Cada foto do canal precisa de um par em `Fonte da verdade das fotos`, ligado ao produto, porque é lá que ela é aprovada ou reprovada. A foto do canal sem par é divergência, mesmo dentro do limite: diga o arquivo e a posição dela no canal. A foto com par reprovado ou ainda em revisão também entra na linha, com o status.
Olhe a miniatura de cada canal e a prévia do link da loja: peça cortada, ou foto fora do `Formato da foto no canal` de `enquadrar-foto-de-produto`, é divergência. Diga o produto, o canal e o que ficou de fora, e proponha o reenquadramento por `enquadrar-foto-de-produto`, sem gerar outra foto.

No canal que pede tabela de medidas, confira se o produto tem tabela, se ela é a imagem do projeto ou a que o canal monta a partir de campos, e se traz os tamanhos à venda com as medidas do registro. Produto sem tabela, tabela montada pelo canal sem a pessoa ter pedido, ou tamanho à venda fora dela é divergência.
Compare cada medida depois de aplicar o `Arredondamento da tabela de medidas` de `gerar-tabela-de-medidas`: o 82 da tabela e o 82,5 do registro batem numa regra que leva até 0,5 para baixo. Tabela que mostra o valor sem arredondar, ou sem o `Aviso da tabela de medidas` quando o projeto tem um, também é divergência.
Produto com modelo 3D aprovado em `Fonte da verdade dos modelos 3D`: no canal que aceita modelo 3D, como a loja Shopify, pelo `models` do adaptador, confira se ele está lá e processado. Modelo ausente ou com falha é divergência. O modelo 3D não conta como foto.

Um canal que lista o produto só prova que ele existe lá: diga se o status é de rascunho, pausado ou publicado, e se a loja do canal mostra o produto a quem compra.

### Passo 5

Responda com uma tabela, uma linha por canal: o status e o link do registro, o que o canal mostrou e a situação, que é conferido, registrado sem conferir ou sem registro. Diferença de nome, preço, tamanho ou quantidade de fotos acima do limite entra na linha, com o valor de cada lado. A tabela de medidas entra na linha do canal que a pede: qual tabela o canal mostra, os tamanhos dela e a divergência.
Esta habilidade não publica nem corrige. A correção segue a skill do canal, como `publicar-produto-fisico-na-shopify` ou `publicar-produto-fisico`, a de vários produtos segue `publicar-catalogo-nos-canais`, e o preço segue `registrar-preco-de-produto-fisico`.
O registro que faltou ou divergiu entra como proposta: diga qual página criar ou mudar, com o canal, o status e o link, e grave só com o sim da pessoa para essa página.
A foto sem par entra como proposta de trazê-la à fonte, ligada ao produto e à espera de revisão, sem aprovar por ela.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Foto do canal fora da fonte

Se você contar as fotos do canal sem procurar cada uma na fonte, uma foto que ninguém aprovou continua publicada.

1. Procure o par de cada foto do canal em `Fonte da verdade das fotos`.
2. Diga a que não tem par e proponha trazê-la para revisão.

### Fotos puladas no canal conferido

Se você conferir o nome, o preço e o estoque de um canal e entregar a tabela dizendo que não conferiu as fotos dele, a foto aprovada que falta no canal passa despercebida.

1. Em todo canal com meio de leitura, abra o detalhe de cada variante e conte as fotos.
2. Compare cada uma com `Fonte da verdade das fotos`, inclusive a foto aprovada que o canal não tem.
3. Não entregue a linha do canal sem a situação das fotos.

### Não consegui conferir

Se você disser que não conferiu um canal porque não há conexão e não pedir a conexão, a pessoa tem de descobrir sozinha o que fazer.

1. Entregue o que os outros canais mostraram.
2. Peça a conexão na mesma resposta, com o nome do canal e o que será lido.
3. Marque o canal como não conferido na tabela.

### Registro tomado como prova

Se você responder que o produto está num canal só porque o registro diz publicado, o produto pode ter saído do canal ou nunca ter entrado.

1. Confira o canal na fonte.
2. Sem meio para conferir, diga registrado sem conferir.

### Divergência tomada como ausência

Se você disser que o produto não está no canal porque o nome ou o preço não bate, a pessoa publica de novo um produto que já existe.

1. Procure pelo nome antigo e pelas variações de nome.
2. Mostre o nome e o preço dos dois lados.
3. Deixe a decisão de corrigir com a pessoa.

### Limite de fotos presumido

Se você disser que as fotos de um canal estão certas por um número que lembra, aceita um excesso ou rejeita o que cabia.

1. Leia o limite de fotos do canal no banco dos canais de venda.
2. Compare com a contagem de fotos que o canal mostrou.
3. Sem limite registrado, diga que falta e recomende o campo.

### Tabela de medidas fora da conferência

Se você conferir o nome, o preço e as fotos e não abrir a tabela de medidas, o canal continua com a tabela genérica que ele mesmo monta, ou sem um tamanho à venda.

1. No canal que pede tabela, veja se ela é a imagem do projeto ou a montada pelo canal.
2. Compare os tamanhos e as medidas dela com os do registro, com o arredondamento do projeto, e procure o aviso no rodapé.

### Gravação sem sim

Se você criar ou mudar a página do registro por conta própria, o registro passa a mostrar o que ninguém confirmou.

1. Proponha a página, com o canal, o status e o link.
2. Grave com o sim da pessoa.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o Kimono Aurora está na loja virtual, no Mercado Pago e no marketplace X?

Achei o produto e as três publicações no banco. Conferi a loja virtual, que mostra o produto ativo com o nome antigo e preço de R$ 338,00 contra R$ 450,00 do registro. Não tenho conexão com o Mercado Pago nem com o marketplace X, então pedi que a pessoa os conecte, dizendo o que seria lido, e os marquei como registrados sem conferir.

## Casos-limite

- O produto tem uma variante só, de tamanho único, e o registro tem uma grade: mostre as duas e não diga que o canal está certo.
- O canal da plataforma tem nome parecido com outro canal: diga o nome exato do canal conferido e não conclua sobre o parecido.
- O banco de publicações está vazio para o produto: diga que não há registro, confira os canais e proponha as páginas.
- O produto tem páginas repetidas para o mesmo canal: mostre todas e não escolha.
- O canal tem mais fotos que o limite de fotos do canal: mostre a contagem e o limite e não escolha quais tirar.
- O banco dos canais de venda não tem a página do canal ou o limite dele: diga que o limite falta, recomende o campo e não presuma.
- O canal mostra a tabela de medidas que ele mesmo monta, e a pessoa pediu essa tabela: não é divergência; diga que foi a pedido.
- O banco de publicações não está no workspace conectado: pare e peça. Não use outro banco.

## Pegadinhas

- O canal ligado no produto parece entregar o produto. Se o aplicativo do canal não está configurado, a loja aceita a publicação e nada chega lá.
- O nome do canal na plataforma parece ser o canal de vendas do serviço de mesmo nome. Um canal chamado só pelo nome da rede social não prova que o produto está na loja dela.
- Estar numa lista de produtos do canal parece estar à venda. O produto pode estar em rascunho ou fora da vitrine.
- O status de publicado no registro exige o link do produto no canal, mesmo quando o dado diverge.
- O canal que aceita várias fotos parece aceitar quantas houver. O limite é registrado por canal, e a contagem acima dele é divergência.
- O preço do canal diferente do registro parece produto errado. Pode ser preço antigo que ninguém atualizou no canal.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
