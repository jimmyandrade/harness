---
name: publicar-produto-fisico
description: Cadastra, atualiza e tira do ar um produto físico num canal de venda, como o catálogo do Mercado Pago, pelas regras comuns a todo canal e pelo adaptador do canal. Usada quando um produto do registro precisa estar num canal, ou ser corrigido lá, mesmo sem dizer publicar. NÃO serve para cadastrar o produto no registro, registrar o preço, lançar a venda, sincronizar estoque nem auditar onde o produto está.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.22.0"
  aliases:
    - publicar-produto-fisico-no-mercado-pago
  related:
    - escrever-texto-de-produto
    - registrar-preco-de-produto-fisico
    - publicar-produto-fisico-na-shopify
    - publicar-produto-fisico-na-blackzap
    - sincronizar-estoque-dos-canais
    - auditar-publicacao-do-produto
    - definir-molde
    - lancar-venda
    - identificar-duplicata
    - procurar-antes-de-perguntar
    - evoluir-habilidade
---

# Publicar produto físico

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, na de um nome de `metadata.aliases` ou na da habilidade de canal que a chamou, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. Valor vazio: pergunte uma vez e não escolha.
```yaml
# `Fonte da verdade das fotos` é o lugar de onde a foto do produto sai, como a loja virtual. O canal não guarda a foto original: ela é copiada de lá, nunca baixada e subida à mão.
"Fonte da verdade das fotos": ""
# `Banco dos canais de venda` tem uma página por canal de venda do projeto, com o limite de fotos de produto que o canal aceita. Vazio: use `procurar-antes-de-perguntar`, dizendo que o banco lista os canais de venda.
"Banco dos canais de venda": ""
# `Propriedade do limite de fotos do canal` diz quantas fotos de produto o canal aceita. O nome dela é do negócio. Vazia: pergunte uma vez, diga que o limite não está registrado e recomende o campo, sem criar a propriedade.
"Propriedade do limite de fotos do canal": ""
# `Banco das publicações de produto` tem uma página por produto em cada canal, com o status da publicação. Vazio: use `procurar-antes-de-perguntar`, dizendo que o banco liga cada produto aos canais em que ele está.
"Banco das publicações de produto": ""
# `Propriedade das marcas do produto` traz as marcas da coleção do produto: uma numa revenda ou na casa, mais de uma numa collab. O nome dela é do negócio. Vazia: o fornecedor e o tirar do ar por marca ficam como antes, e a resposta recomenda o campo uma vez.
"Propriedade das marcas do produto": ""
# `Propriedade da marca da casa` marca, no banco de marcas, a marca do próprio negócio. O nome dela é do negócio. Vazia: pergunte uma vez qual é a marca da casa.
"Propriedade da marca da casa": ""
# Sem story, pergunte; não monte à mão. Sem fundo, a cor do canal. Sem marca, a do projeto. Tabela nativa: `só a pedido` ou `não`.
"Story da tabela de medidas": ""
"Repositório da story da tabela de medidas": ""
"Caminho da story da tabela de medidas": ""
"Endereço da story da tabela de medidas": ""
"Fundo da tabela de medidas": ""
"Marca da tabela de medidas": ""
"Tabela de medidas nativa do canal": "só a pedido"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

O registro de produtos do projeto manda: nome, descrição, preço, custo, tamanhos e SKU saem dele, e o canal é o destino. A quantidade em estoque segue `sincronizar-estoque-dos-canais`. Sem o registro do produto, pergunte uma vez. Não invente nome, tamanho, preço, custo nem SKU: o que falta no registro segue os três parágrafos abaixo. O custo que a pessoa não deu na hora entra vazio, e a resposta diz que falta.

Ache o produto do registro pelo SKU e, sem SKU, pelo título e pelas Variações de nome, com `identificar-duplicata`: produto renomeado guarda o nome antigo nelas.

Antes de publicar ou atualizar, procure cada nome antigo das Variações de nome no título, na descrição e nos campos de SEO do registro e do canal. Achado, avise antes de enviar, mostre o trecho e proponha o texto com o nome atual, no registro e em cada canal. O canal que ainda mostra o nome antigo também entra no aviso, com o endereço antigo redirecionado onde o canal deixa.

Peça de acervo, como a que ficou com alguém da equipe, também tem preço e é publicada em todos os canais, como qualquer produto do registro.

Os canais seguem esta habilidade, cada um pelo adaptador dele. A Shopify tem também `publicar-produto-fisico-na-shopify`, com o que é julgamento só dela, como o slug e a prontidão para o post.

O registro é a fonte da verdade e guarda toda informação possível do produto, para que qualquer canal futuro saia dele. Antes de publicar, leia cada propriedade da página do produto e de cada variante e leve ao canal toda informação útil que achar, mesmo a que o canal não exige, como a composição, a modelagem, o comprimento, como acima do joelho, e o fechamento, como a amarração na cintura. O nome comercial do material, o código do artigo, a fabricante e a fornecedora ficam no registro, como `escrever-texto-de-produto` manda: antes de enviar, procure cada um no título, na descrição, nos campos de SEO, no texto alternativo e nas etiquetas, e avise o que achar. Quando o canal não tem onde receber uma informação, a resposta diz qual ficou de fora.

Um campo que o canal pede, ou um fato genérico do produto, vazio no registro e sem resposta na página, nas variantes nem na fonte das fotos: não invente e não pule. Pergunte à pessoa, uma vez e com todos os campos que faltam, e grave a resposta no registro antes de publicar ou junto com a publicação.

Propriedade do registro nunca se cria, renomeia nem reconfigura sem o OK da pessoa. Quando o registro não tem propriedade para o dado, como o peso e as medidas da embalagem que o formulário de um canal exige por produto, diga que ela falta, recomende a propriedade e peça o OK. Enquanto isso, grave a resposta num comentário datado na página do produto, e leia esse comentário na próxima publicação, em qualquer canal.

A tabela de medidas que um canal pede é o guia de tamanhos do projeto, em imagem, feita pela story com as medidas do registro, como as do `definir-molde`, nunca de memória nem de outra peça. A imagem leva marca e fundo dos parâmetros; a legenda diz se a medida é da peça pronta ou do corpo.

Entra cada tamanho à venda, com o nome da variante. Tamanho sem medida registrada fica fora, e a resposta diz qual. A tabela que o próprio canal monta a partir de campos, como a nativa do TikTok Shop, segue `Tabela de medidas nativa do canal`, porque fica genérica e sem a marca.

Anote num comentário datado na página do produto as medidas usadas e o arquivo da imagem, para a próxima publicação, em qualquer canal, usar a mesma tabela.

### Passo 2

Chegue ao canal pela `Ordem dos canais de execução` das instruções do projeto: MCP conectado, MCP a conectar, linha de comando, API e, por último, o navegador. No navegador, a página serve para descobrir as chamadas que ela faz; descobertas, elas viram operações do adaptador do canal, com teste, e os usos seguintes chamam o adaptador em vez de clicar.

Cada canal tem um adaptador em `scripts/`, com as operações do `port.js`: `find`, `read`, `create`, `update`, `uploadPicture`, `setPicture`, `verify` e `deactivate`. O que o canal não tem fica em `unsupported`: diga à pessoa que o canal não faz aquilo, sem contornar. Operação que falta no adaptador, ou que quebra, entra nele com teste, como `evoluir-habilidade` manda. O adaptador devolve o fato, como um campo que voltou diferente; o que fazer com ele segue estas instruções.

Canal sem adaptador: diga isso, faça pelo caminho que a ordem permitir e proponha o adaptador uma vez.

Nunca leia nem copie o cookie ou o token da sessão para chamar de fora da página. Um token que o canal entrega por login para uso fora do navegador entra no adaptador por variável de ambiente, e nunca aparece na resposta.

### Passo 3

A foto vem de `Fonte da verdade das fotos`, copiada da fonte para o canal pelo adaptador, sem baixar à mão: `setPicture` troca a de uma variante e confere, numa chamada. Antes de enviar, leia o limite de fotos do canal: a `Propriedade do limite de fotos do canal` na página do canal em `Banco dos canais de venda`. Não presuma o número a partir desta habilidade, da memória nem de um envio anterior.

Com mais fotos aprovadas que o limite, envie as primeiras até o limite, a principal antes, e diga quais usou e quais ficaram de fora. Sem limite registrado, ou sem a página do canal no banco, pergunte uma vez ou diga que o limite falta, e envie só a principal. Sem foto na fonte, cadastre sem foto e diga que falta.

Num canal que guarda a foto por variante, ao criar ou atualizar uma, grave a foto também nas outras do produto que estão sem, inclusive a pausada e a sem estoque: `fillPictures` no Mercado Pago, `pictures` e `setPicture` na Shopify. Variantes que só diferem no tamanho usam a mesma foto; as que diferem na cor ou na estampa, a própria.

Gravar a foto não religa a variante: sem o `ok`, mostre o que voltou.

O canal guarda cópia da foto: foto trocada na fonte depois não chega sozinha. Diga isso e regrave quando a pessoa pedir.

A descrição de cada canal sai do registro adaptada por `escrever-texto-de-produto`, que lê se o canal aceita texto rico.

### Passo 4

O nome do produto é o do registro, sem o tamanho. O valor do tamanho é o nome do tamanho no registro, sem tradução, por extenso nem complemento. Variante do registro sem tamanho não se publica: peça o tamanho. Valor de tamanho já publicado em outra grafia é divergência: mostre e mude só depois do sim.

O SKU vem do texto gravado na variante do registro, nunca da fórmula que o sugere. Antes de gravar, passe-o por `productPort.isValidSku`, com todos os SKUs do registro: SKU incompleto, com acento ou espaço, ou igual ao de outro produto não é SKU. Grave a variante sem SKU e diga o que falta no registro. O SKU do canal diferente do registro não se sobrescreve em silêncio: mostre os dois, depois de procurar pelas Variações de nome.

O preço do canal é o de etiqueta, o cheio a prazo, e nunca o preço à vista dado na hora. Quando o registro, outro canal e o que a pessoa disse divergem, pergunte qual vale antes de gravar. Mudança de preço segue `registrar-preco-de-produto-fisico`.

### Passo 5

Antes de criar, procure o SKU no canal com `find`. Achou: é atualização; leia com `read`, mostre a diferença campo a campo e grave só o que a pessoa pediu e a foto que falta, como o Passo 3 manda, com `update`. Não achou: crie com `create`. Nunca crie um segundo produto com o mesmo SKU.

Canal sem SKU declara `find` em `unsupported`: procure pelo nome, com a operação que o adaptador dá, como `findByName`, e pelas Variações de nome. Achado um produto parecido, mostre-o e pergunte antes de criar.

Leia `unexpected` depois de cada `update`: um campo nele diz que o canal gravou outra coisa que a enviada.

### Passo 6

Depois de gravar, rode `verify` com os campos do registro e confira a foto de cada variante do produto pelo que a leitura devolve. Diga o que foi gravado, o que voltou diferente e por quê, e mande o link do produto no painel do canal.

Diga ao fim o que o canal aceita e o registro não tem, como o GTIN, o alerta de estoque mínimo e a categoria. Siga o Passo 1: pergunte o valor, recomende a propriedade e peça o OK, sem criá-la.

O estoque segue `sincronizar-estoque-dos-canais`: diga que ele pode divergir até a próxima sincronização. Venda cobrada no canal segue `lancar-venda`.

### Passo 7

Tirar do ar é desativar, nunca excluir: o canal guarda o produto, para religar depois. Vale para um produto, para uma coleção encerrada e para o fim do contrato com uma marca.

Para uma marca, ache os produtos cuja `Propriedade das marcas do produto` inclui a marca pedida, em todas as coleções dela. Uma coleção de collab entra também, e a resposta diz que ela é de mais de uma marca antes do sim.

Liste as publicações de cada produto no `Banco das publicações de produto` e procure cada um nos canais do `Banco dos canais de venda`, porque uma publicação pode não estar registrada. Mostre a lista por canal e espere o sim antes de desativar.

Desative cada uma com `deactivate` e leia o `ok`, que vem da releitura. Canal que declara `deactivate` em `unsupported` fica na resposta, com o que a pessoa faz nele. Com o `ok`, marque a publicação como encerrada no banco das publicações. Sem o `ok`, mostre o estado que voltou e não marque.

Diga ao fim o que saiu do ar em cada canal, o que ficou e por quê.

### Passo 8

O que pede julgamento só num canal fica aqui ou na habilidade do canal. O Mercado Pago:

- Cadastre sempre com variações, mesmo com uma variante só. O produto único não vira produto com variações, e refazer pede excluí-lo, com o sim da pessoa.
- Só entra a variante com unidade em estoque, ou a que a pessoa pedir.
- O título volta normalizado, sem o apóstrofo e sem a maiúscula no meio da palavra: uma diferença só de caixa vem disso, e o nome do registro não muda.
- O nome e a descrição de um produto criado só mudam pela tela de dados básicos da família; o `PUT` da variante não os muda.
- Nome acima de 60 caracteres ou descrição acima de 2500: mostre o corte proposto e espere o sim.
- `ERROR` sem detalhe na criação veio de uma letra fora do latim comum, como o ẽ: troque e diga o que trocou.
- Listas de preço, planilha e XML não foram validados: não use sem o pedido da pessoa. A categoria é criada pela pessoa no painel.
- O `deactivate` pausa a variante pela ação do próprio painel. A pausada guarda o estoque e traz `paused_by_seller` no `sub_status`; a sem estoque, não.

A BlackZAP e a Shopify têm cada uma a própria habilidade, `publicar-produto-fisico-na-blackzap` e `publicar-produto-fisico-na-shopify`, com o que é julgamento só dela.

### Passo 9

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Foto baixada e subida à mão

Se você baixar a foto e subir de novo pelo seletor, a pessoa tem trabalho que a fonte já resolvia.

1. Copie da fonte com `setPicture`.
2. Diga quais fotos usou quando a fonte passa do limite.

### Foto só na variante nova

Se você gravar a foto só na variante que está publicando, as outras do mesmo produto ficam sem imagem no canal.

1. Siga o Passo 3 em todas as variantes do produto no canal.

### Limite de fotos presumido

Se você enviar fotos pelo número que lembra, o canal recusa as que passam do limite ou fica com menos do que aceitava.

1. Leia o limite no banco dos canais de venda antes de cada envio.
2. Sem limite registrado, diga que falta e recomende o campo.

### Produto achado só pelo título

Se você buscar pelo título e disser que o produto não existe, um produto renomeado fica sem par e o canal recebe um duplicado.

1. Busque pelo SKU e pelas Variações de nome.
2. Só diga que não existe depois dessas buscas.

### Nome antigo no texto

Se você copiar a descrição do registro sem conferir, o produto renomeado vai ao canal com o nome anterior.

1. Compare o texto com as Variações de nome.
2. Avise e proponha a troca antes de enviar.

### Produto duplicado

Se você criar sem procurar o SKU, o canal mostra dois produtos iguais, com quantidades diferentes.

1. Rode `find` antes de `create`.
2. Achou: atualize e mostre a diferença.

### Mecânica escrita na hora

Se você escrever na página o código de uma chamada que o adaptador já tem, ou repetir uma chamada que quebrou, o próximo uso refaz o mesmo erro.

1. Carregue o adaptador e chame a operação.
2. Operação que falta ou quebra entra no adaptador, com teste.

### Cookie lido para chamar de fora

Se você copiar o cookie da sessão para chamar a API fora do navegador, expõe uma credencial que a pessoa não entregou.

1. Chame de dentro da página.
2. Sem navegador logado, peça à pessoa que entre.

### SKU inválido gravado

Se você gravar um SKU que começa em hífen, tem acento ou repete o de outro produto, a variante se liga ao registro errado ou a nenhum.

1. Passe o SKU por `isValidSku` antes de gravar.
2. Inválido: grave sem SKU e diga o que falta no registro.

### Campo do canal vazio no registro

Se você publicar sem o peso ou sem as medidas que o canal exige, ou inventar o valor, o canal recusa o produto ou fica com um dado falso, e o registro continua incompleto para o próximo canal.

1. Leia todas as propriedades do produto e das variantes antes de preencher o canal.
2. Pergunte o que falta e grave a resposta no registro, ou num comentário datado se faltar a propriedade.
3. Recomende a propriedade e peça o OK, sem criá-la.

### Produto excluído para sair do ar

Se você excluir o produto do canal para tirá-lo do ar, perde a foto, a descrição e o histórico, e religar vira um cadastro novo.

1. Use `deactivate`.
2. Exclua só com o pedido da pessoa.

### Preço escolhido em silêncio

Se você grava o primeiro preço que achou, o canal cobra um valor que a pessoa não decidiu.

1. Compare o registro, os outros canais e o que a pessoa disse.
2. Divergiu: pergunte qual vale.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### lance o Colete Asa Curta 16-bit P no Mercado Pago, com a foto do Shopify

Carreguei o `port.js` e o adaptador do Mercado Pago na página do painel. O `find` não achou o SKU. Li o limite de fotos do canal no banco dos canais de venda, que era 1, copiei a única foto da loja virtual com `uploadPicture` e criei, com variações, o "Colete Asa Curta 16-bit" com a variação P, a descrição, o preço, o custo e o SKU. O `verify` não achou diferença. A quantidade ficou para `sincronizar-estoque-dos-canais`. Disse que o registro não tem GTIN nem alerta de estoque mínimo.

### cadastre os produtos da planilha no Mercado Pago

Listei o catálogo e montei cada produto que faltava com o preço da coluna que a pessoa indicou. Subi a foto da loja virtual quando havia e gravei em lotes de uns 10. Gravei sem SKU o que o registro repetia em produtos diferentes. Reli a lista inteira, por página, e disse o que ficou sem foto, sem descrição e sem SKU.

## Casos-limite

- O registro tem as medidas de um tamanho só, e o canal vende outros: peça as medidas que faltam, sem fazer a tabela da grade com um tamanho só.
- Produto sem coleção, ou coleção sem marca: trate como da marca da casa e diga que a coleção não tem marca.
- A variante está prevista no registro e não foi produzida: num canal que cobra na hora, ela não entra sem o pedido da pessoa.
- O produto ainda não está no canal quando o preço muda: diga e pergunte se o lança, com o preço de etiqueta.

## Pegadinhas

- A resposta 201 parece sucesso. No Mercado Pago, o sucesso está no `status` do corpo, e o adaptador já o lê.
- O painel parece ter API pública. Muitos canais só têm as chamadas do próprio painel, e o adaptador as guarda.

## Scripts disponíveis

- `scripts/port.js`: instala `productPort`, com `OPERATIONS`, `isValidSku(sku, skusDoRegistro)`, `compareFields(registro, canal)` e `brandName(marcas)`, que recebe `{ name, house }` de cada marca, e o `productAdapters` que cada adaptador preenche.
- `scripts/mercado-pago.js`: o adaptador do catálogo do Mercado Pago, chamado de dentro do painel com a sessão da pessoa. Os endpoints e as armadilhas estão nos comentários dele.
- `scripts/shopify.js`: o adaptador da Shopify, que monta cada operação GraphQL para o MCP conectado e lê a resposta, com `node shopify.js plan|parse <operação>` e `verify`. Tirar do ar é `plan archive` com o id do produto, seguido de uma leitura, e trocar a marca é `plan changeVendor`. Um teste ou uma página o liga com `connect(execute)`.
- `scripts/contract.test.js`: o teste de contrato que todo adaptador cumpre, com `node --test`.
- `scripts/blackzap.js`: o adaptador do portal de lojistas da BlackZAP, que chama a API sem navegador, com `node blackzap.js <operação>` e o token por variável de ambiente, ou de dentro do portal com `configure({ program })`. Tem também `list`, `findByName` e `activate`.
- `scripts/<canal>.test.js` e `scripts/port.test.js`: os testes de cada adaptador e os do porto.

1. Sirva a pasta `scripts/` num servidor local em `127.0.0.1`, com os cabeçalhos `Access-Control-Allow-Origin` e `Access-Control-Allow-Private-Network`, e carregue de dentro da página, primeiro o `port.js` e depois o adaptador: `(0, eval)(await fetch('http://127.0.0.1:<porta>/port.js').then(r => r.text()))`. Assim o arquivo não passa pelo agente.
2. Sem servidor local, mande o conteúdo dos dois arquivos uma vez pela execução de JavaScript na página.
3. Chame as operações, como `await productAdapters["mercado-pago"].setPicture(id, url, nome)`, e leia `ok`.
4. Num canal alcançado por uma ferramenta que o agente chama, como o MCP conectado, rode o `plan` da operação, mande pela ferramenta e passe a resposta ao `parse`, sem página.
5. Adaptador novo: crie `scripts/<canal>.js`, registre-o em `productAdapters["<canal>"]` e acrescente em `ADAPTERS` do `contract.test.js` o nome e a forma da resposta do canal a uma leitura.
