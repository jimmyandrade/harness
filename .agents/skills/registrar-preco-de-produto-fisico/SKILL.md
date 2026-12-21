---
name: registrar-preco-de-produto-fisico
description: Use essa habilidade sempre que for registrar, mudar, sugerir ou conferir o preço de um ou mais produtos físicos, inclusive o preço dito para um grupo ou o preço anterior e a data da mudança, mesmo sem dizer preço. NÃO use para lançar a venda, cadastrar o produto, mover o estoque nem acompanhar a produção.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.10.0"
  aliases:
    - definir-preco-de-produto
    - definir-preco-da-peca
  related:
    - definir-formato-do-preco
    - evoluir-habilidade
    - gerenciar-estoque
    - sincronizar-estoque-dos-canais
    - procurar-antes-de-perguntar
    - publicar-produto-fisico-na-shopify
    - escrever-valor-monetario
---

# Registrar preço de produto físico

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
"Modo de aprendizado": "perguntar"
# Opções: `banco do Notion`, `Shopify` e `banco do Notion e Shopify`.
"Fonte do histórico de preços": "banco do Notion"
# Opções: `sempre`, `nunca`, `perguntar` e `automático`. `automático` lê as versões só quando a fonte do histórico não responde. O Notion não garante guardar as versões, então diga até onde chegam.
"Leitura do histórico de versões da página": "perguntar"
"Banco de variações": ""
# Nomes de banco e de registro: o projeto define. Banco vazio: use `procurar-antes-de-perguntar` antes de perguntar. Registro vazio: pergunte uma vez e não escolha.
"Banco de produtos": ""
"Banco do histórico de preços": ""
# Banco dos looks, as combinações de peças vendidas como conjunto. Vazio: use `procurar-antes-de-perguntar` antes de perguntar.
"Banco de looks": ""
"Registro de mudança de preço no Shopify": ""
# Vazios: sem valor, pergunte à pessoa e não escolha.
"Destino do preço de um ponto de venda": ""
"Fonte do estoque por local": ""
# Canais de venda que mostram o preço do registro, como a loja virtual e o catálogo de produtos da maquininha. Vazio: pergunte uma vez em quais canais o preço aparece.
"Canais que repetem o preço": []
# O que pesa na justificativa do preço, como o programa de mentoria, a pirâmide de mix, a curva de preço e o posicionamento da marca. Vazio: justifique só com o que a pessoa e as fontes do projeto disseram, sem inventar critério.
"Fontes da justificativa do preço": []
# Onde estão as taxas de recebimento do meio de pagamento, por forma de pagamento e número de parcelas, com a taxa atual, a anterior, o máximo de parcelas e o valor mínimo da parcela. Vazio: pergunte onde estão e não use taxa que você não leu.
"Fonte das taxas de recebimento": ""
```

## Instruções

### Passo 1

O produto fica em `Banco de produtos`. Os nomes das propriedades vêm do mapeamento de dados do projeto. `Banco de produtos` vazio: use `procurar-antes-de-perguntar`, dizendo que o banco guarda os produtos e seus preços.

Produto que não aparece no banco não é, por isso, produto que não existe. Um conjunto vendido junto é um look: procure-o em `Banco de looks`, pelo nome, como "Look X" ou "Conjunto X", e pelas variações de nome, antes de dizer que ele falta. Sem achar em nenhuma fonte, diga em quais procurou, sem afirmar que ele não existe, e pergunte à pessoa que opera a sessão antes de perguntar a outra pessoa.

Produto que não aparece num canal, como a loja virtual, também não prova que ele falta: procure pelo nome atual, pelos nomes antigos e variações de nome do registro e pelo SKU de cada variante antes de dizer que ele não existe ali. Diga os nomes e os SKUs que procurou. O produto de outro tipo que usa o nome antigo, como a kimona, não é o produto procurado.

O look liga os produtos que o compõem e guarda o tamanho, mas não tem campo de preço: não cadastre um produto novo para o conjunto, informe a limitação e recomende o campo. O preço do conjunto parte da soma dos preços dos produtos, e a pessoa confirma antes de gravar. O preço a prazo e o à vista seguem `definir-formato-do-preco`.

Não há habilidade para cadastrar nem renomear look: diga isso à pessoa.

```mermaid
flowchart LR
  Q{O pedido é?} -->|preço anterior ou data da mudança| H[Passo 2]
  Q -->|preço de catálogo novo| R[Passo 3]
  Q -->|preço dito para um grupo| G[Passo 4]
  Q -->|preço sugerido, conferido ou registrado| F[Passos 5 e 6]
  Q -->|venda| V[A skill de venda]
  Q -->|produzir o produto| P[A skill de produção]
  Q -->|insumo| E[gerenciar-estoque]
```

### Passo 2

Antes de perguntar um preço anterior ou a data da mudança, leia a fonte do histórico, conforme `Fonte do histórico de preços`.

O que for anterior às linhas dessa fonte pode estar no histórico de versões da página, conforme `Leitura do histórico de versões da página`:

- `sempre`: leia a fonte e as versões da página.
- `automático`: leia as versões só quando a fonte não responde.
- `perguntar`: quando a fonte não responde, pergunte se lê as versões e espere.
- `nunca`: não leia as versões.

Leia as versões da página do produto e, quando as variantes têm preços diferentes por outro motivo que o tamanho, as da variante pedida. `Banco de variações` vazio: use `procurar-antes-de-perguntar`. Não leia as da unidade.

O Notion limita o prazo das versões. Diga a partir de que data a página tem versões. Pergunte só o que nada respondeu e diga qual fonte consultou.

A loja virtual pode ter uma ferramenta de sugestão de preço por IA. O histórico de publicações dela mostra, por produto, o preço antigo, o preço novo, a data e hora e o tipo, como redução. Ele só se lê no painel da loja, porque não há API, e alcança mudanças que as versões da página já não guardam. Leia-o quando a fonte do histórico não responde e a loja usa a ferramenta.

### Passo 3

Ao registrar uma mudança de preço de catálogo, acrescente uma linha na fonte do histórico. No banco do Notion, é uma linha em `Banco do histórico de preços`. No Shopify, é o `Registro de mudança de preço no Shopify` do produto. Com `Banco do histórico de preços` vazio, use `procurar-antes-de-perguntar`. Com o registro do Shopify vazio, pergunte onde acrescentar.

Nunca edite nem apague uma linha antiga: a correção vai numa linha nova.

Grave também a definição de preço e de custo num comentário datado na página do produto ou da variante, sem a pessoa pedir. O corpo não leva histórico. Histórico achado no corpo: copie para comentários datados, confira e só então peça para limpar o corpo.

Antes de gravar o preço na página do produto, garanta o histórico completo: o produto e cada variante do pedido têm linha, e o que não tem recebe a carga inicial antes da gravação.

Preço achado numa propriedade do produto ou da variante sem linha no histórico vai para o histórico na mesma passada em que você o vê, como carga inicial, mesmo sem mudança de preço. A resposta diz o que moveu.

Produto sem nenhuma linha no histórico: antes de registrar a mudança, acrescente a linha de carga inicial. Ela leva o preço de hoje como preço novo, o preço anterior vazio, motivo e origem de carga inicial, a vigência da data mais antiga que uma fonte prova e a fonte na justificativa.

Sem fonte para o que veio antes, não invente preço nem data: a carga inicial leva o preço atual e a data da fonte, e a resposta diz que o histórico anterior não existe. Uma mudança mais antiga que uma fonte mostrar depois, como a publicação da ferramenta de sugestão, entra como linha própria, na ordem da vigência.

A remarcação publicada pela ferramenta de sugestão entra com a data e hora da publicação. Quem decidiu é quem aceitou a sugestão, e a ferramenta não é quem decidiu.

Campos da linha, ligados às propriedades pelo mapeamento de dados do projeto:

- o produto, as variantes que a mudança cobre e o canal, varejo ou atacado. O preço vigente fica na variante quando o mapeamento tem a propriedade nela, e só no produto quando não tem. Variantes de mesmo preço, como as de tamanho, entram na mesma linha, ainda que o custo difira;
- o motivo, obrigatório, e quem decidiu, obrigatório;
- o preço anterior e o novo, à vista e a prazo, cada um na sua propriedade mapeada. Sem a propriedade do a prazo, pare e recomende o campo; nunca grave o a prazo no campo do à vista;
- a vigência, a partir de que data;
- o custo da variante na data, copiado no dia e nunca recalculado;
- o preço de comparação, que não passa do menor preço praticado nos 30 dias anteriores à redução.

A justificativa da linha leva o racional do Passo 6, inclusive o cálculo das taxas quando o preço de etiqueta sai do à vista.

Falta motivo ou quem decidiu: pergunte antes de acrescentar. Preço de comparação acima do menor preço provado dos 30 dias: mostre esse preço e não acrescente.

Sem venda nem linha que prove o preço de comparação nesse prazo, grave o que a loja mostra e escreva na justificativa que ele não pôde ser provado.

Com a linha acrescentada, leve o preço novo aos canais, como o Passo 8 manda.

### Passo 4

Um preço dito para um grupo, como "o grupo ficou por 250 no local", vale só para os produtos que estavam naquele local e ainda tinham estoque. O grupo é definido pelo estoque do local, não pelo nome.

Liste os produtos pela `Fonte do estoque por local` e tire os vendidos antes. Mostre a lista e espere a confirmação da pessoa. Produto que não foi ao local, ou que já saiu do estoque, não muda de preço.

Para listar o estoque, o banco de unidades precisa dar as unidades de um local e a finalidade de cada uma. Piloto, figurino e acervo não contam como estoque de venda. Peça de acervo fica fora do preço dito para um grupo, mas tem preço registrado, como qualquer produto.

### Passo 5

Ao sugerir, conferir, validar ou registrar um preço de venda, o formato do preço, redondo ou quebrado, e a terminação seguem `definir-formato-do-preco`, antes de dar o número.

### Passo 6

Justifique todo preço que sugerir, conferir, validar ou registrar, na resposta e antes de atualizar o banco de produtos. Escreva como uma pessoa mentora, que orienta a decisão com senso crítico, clareza e visão de negócio, e não só devolve um número.

A justificativa explica por que o preço faz sentido para a peça, com os critérios que você de fato usou, como custo, markup, curva de preço, posição da peça na coleção, pirâmide de mix, complexidade produtiva, valor percebido, coerência comercial e posicionamento da marca. Leia o conhecimento de `Fontes da justificativa do preço`. Não cite como usado um critério que você não consultou, nem invente um que a fonte não traz.

Diga quais critérios pesaram mais. Não valide um preço sem isso.

Quando o preço de etiqueta sai do preço à vista, a justificativa traz o cálculo feito com `Fonte das taxas de recebimento`: o número de parcelas escolhido, com o máximo de parcelas e o valor mínimo da parcela que o limitam, a taxa aplicada, se atual ou anterior, o arredondamento e a conferência de que o líquido não fica abaixo do à vista.

### Passo 7

Onde registrar o preço de um ponto de venda é `Destino do preço de um ponto de venda`. Com ele vazio, pergunte à pessoa onde registrar e não escolha. `Fonte do estoque por local` vazia também se pergunta.


### Passo 8

O preço novo vale em cada canal de `Canais que repetem o preço`, na mesma passada. O preço que vai aos canais é o de etiqueta, o cheio a prazo, e nunca o preço à vista. Antes de gravar, mostre o preço que o produto tem em cada canal. A loja virtual segue `publicar-produto-fisico-na-shopify`.

Achado por nome antigo, o produto do canal está desatualizado: com o sim, renomeie título e endereço com redirecionamento, como `publicar-produto-fisico-na-shopify` manda, e acerte slug e link no registro.

Produto que falta num canal é cadastrado nele sempre como produto com variações, uma variação por variante do registro, mesmo quando só uma existe. Cadastre só as variantes que já foram produzidas, com o preço do registro. Não invente custo nem SKU: o campo que o registro não traz fica vazio, e a resposta diz o que faltou. A quantidade em estoque segue `sincronizar-estoque-dos-canais`.

Todo produto cadastrado num canal leva foto. Use a foto do produto isolado, de frente, do registro de fotos do produto. Sem essa foto no registro, diga que falta.

Envie a foto pela ferramenta de envio de arquivo do navegador, com o caminho do arquivo, numa sessão que tem o arquivo e o navegador no mesmo computador. Sem essa ferramenta na sessão, abra uma no computador da pessoa antes de desistir. Não preencha o campo de arquivo com script na página: a checagem de permissões bloqueia. Só sem nenhum desses meios, entregue a foto à pessoa e diga onde clicar.

Depois de salvar, releia o nome no canal: ele pode trocar maiúsculas e recusar o nome que só difere nelas. Tente a correção uma vez, no produto que agrupa as variações, e releia depois de recarregar. Se o canal voltar a trocar, deixe o nome dele e diga isso na resposta, sem nome provisório.

A resposta diz, por canal, o preço antes e depois, ou que o produto foi cadastrado.

### Passo 9

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Preço do grupo aplicado ao nome

Se você mudar o preço de todos os produtos com o nome citado, os que não estavam no local ou já tinham sido vendidos ficam com um preço que ninguém disse.

1. Liste os produtos pelo estoque do local.
2. Tire os vendidos antes.
3. Mostre a lista e espere a confirmação.

### Pergunta que a fonte respondia

Se você perguntar o preço anterior sem ler a fonte do histórico, a pessoa repete o que o registro já guarda.

1. Leia a fonte do histórico de preços.
2. Para o que vem antes dela, siga `Leitura do histórico de versões da página` e leia o histórico de publicações da ferramenta de sugestão de preço da loja, quando ela existe.
3. Responda com o que achou e diga qual fonte consultou.
4. Pergunte só o que nenhuma responde.

### Produto dado como inexistente

Se você disser que um produto não existe porque o banco não o achou, a pessoa que conhece o negócio precisa corrigir, e a pergunta a outra pessoa sai com a dúvida errada.

1. Procure também pelos nomes antigos e pelo SKU de cada variante, em cada canal. Diga que não achou e em quais nomes e fontes procurou.
2. Pergunte à pessoa que opera a sessão antes de perguntar a outra pessoa.
3. Conjunto: procure o look em `Banco de looks`, parta da soma dos preços dos produtos e peça a confirmação.

### Linha antiga editada

Se você editar ou apagar uma linha do histórico, o registro deixa de provar o que mudou.

1. Acrescente uma linha nova com a correção.
2. Deixe a linha antiga como está.

### Tamanhos com preços diferentes

Se você achar preços diferentes entre variantes que só diferem pelo tamanho, trata como mudança de preço o que é erro de cadastro, e o histórico guarda o erro como se fosse decisão.

1. Mostre a diferença e não a grave como mudança.
2. Pergunte qual preço vale.
3. Corrija com uma linha de correção de cadastro, que cobre todas as variantes de tamanho.

### Histórico começado pela mudança

Se você registrar a mudança de um produto, ou gravar o preço na página dele, sem nenhuma linha no histórico, o histórico começa com um preço anterior que nada prova.

1. Acrescente antes a linha de carga inicial, com o preço de hoje e a fonte.
2. Leia as fontes do Passo 2 e diga até onde cada uma chega.
3. Não invente o preço nem a data do que veio antes.

### Preço sem justificativa

Se você devolver só o número, a pessoa não sabe o que pesou e não tem como discordar.

1. Escreva a justificativa antes de atualizar o banco de produtos.
2. Diga os critérios que você usou e quais pesaram mais.
3. Não valide o preço sem isso.

### Preço de etiqueta sem o cálculo da taxa

Se você derivar o preço de etiqueta do à vista e gravar só o número, a pessoa não vê como a taxa de parcelamento entrou, e o racional se perde do histórico.

1. Leia as taxas em `Fonte das taxas de recebimento`.
2. Escreva o número de parcelas, a taxa, o arredondamento e a conferência do líquido, na resposta e na justificativa da linha.
3. Fonte vazia: pergunte onde estão as taxas.

### Preço novo só no registro

Se você registrar o preço e não levar aos canais, a loja e a maquininha cobram o preço antigo, e a venda parece ter desconto.

1. Leia o produto em cada canal de `Canais que repetem o preço`.
2. Grave o preço novo, ou cadastre o produto que falta como produto com variações.
3. Releia o nome e o preço no canal.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o grupo de camisetas ficou por 80 no evento

Listei as camisetas pelo estoque do evento e tirei as vendidas antes. Mostrei a lista e esperei o sim antes de mudar o preço. A camiseta que não foi levada não mudou de preço.

### qual era o preço da camiseta antes e quando mudou?

Li o banco do histórico de preços, que começa em março. A mudança era de janeiro, então li as versões da página, que mostravam o preço e a data. Disse até onde cada fonte chega e não perguntei nada.

### registra o colete que o cadastro mostra a 450 e a loja a 338

O produto não tinha linha no histórico. Li as versões da página, que só chegavam a um mês atrás e não mostravam mudança de preço, e o histórico de publicações da ferramenta de sugestão da loja, que mostrava a redução de 450 para 338 numa data e hora. Acrescentei a carga inicial com 450 e depois a remarcação com a data e hora da publicação, com quem aceitou a sugestão em quem decidiu. Disse que o preço de comparação de 450 não pôde ser provado por venda.

### baixa o preço da caneca de 60 para 50

Perguntei o motivo e quem decidiu. Acrescentei uma linha com o canal, os preços, a vigência e o custo na data. Não editei a linha antiga.

### a regata passa a custar 220 em qualquer canal

Acrescentei a linha no histórico e mudei a variante da loja virtual de R$ 350 para R$ 220. A regata não estava no catálogo da maquininha: cadastrei como produto com variações, só com o tamanho produzido, a R$ 220, com a foto do produto isolado de frente, sem custo nem estoque. O canal trocou "beRá" por "Berá" e voltou a trocar depois da correção, então deixei o nome dele e avisei na resposta.

### qual o preço do conjunto de bermuda e jaqueta?

Não achei o conjunto no banco de produtos. Procurei o look em `Banco de looks` e achei, ligado às duas peças e sem campo de preço. Disse isso, recomendei o campo e parti da soma dos preços: R$ 300 mais R$ 350, R$ 650, com a confirmação da pessoa e o valor a prazo por definir pelas regras de formato.

## Casos-limite

- O preço de etiqueta sai do à vista: a justificativa e a linha do histórico levam o cálculo da taxa. Sem `Fonte das taxas de recebimento`, pergunte onde estão.
- Um conjunto vendido junto é um look: procure-o em `Banco de looks` antes de dizer que não existe, e não cadastre produto novo para ele. Sem achar, pergunte à pessoa que opera a sessão e parta da soma dos preços dos produtos.
- Nenhuma fonte chega até a mudança: diga qual consultou, até onde cada uma chega, e pergunte só o que ficou antes.
- O produto não tem linha no histórico: acrescente a carga inicial antes da mudança e antes de gravar o preço na página do produto.
- Variantes que diferem só pelo tamanho com preços diferentes: é divergência de cadastro. Mostre e pergunte qual vale.
- Variantes que diferem por outro motivo, como a cor, com preços diferentes: uma linha por preço, cada uma com as variantes que ele cobre.
- A mudança veio da ferramenta de sugestão de preço da loja: use a data e hora da publicação e grave como quem decidiu quem aceitou a sugestão.
- A lista do grupo fica vazia: diga isso e não mude nenhum preço.
- A pessoa diz o preço de um produto só: confirme o produto e o preço antes de mudar.
- O banco ou o workspace não está conectado: pare e peça.
- O destino do preço do ponto de venda está vazio: pergunte onde registrar.
- `Canais que repetem o preço` está vazio: pergunte uma vez em quais canais o preço aparece.
- O produto falta num canal: procure antes pelo nome antigo e pelo SKU, e então cadastre como produto com variações, mesmo com uma variação só, e com a foto do produto isolado.

## Pegadinhas

- Um produto que a busca não acha parece um produto que não existe. O conjunto não é produto, é look: procure-o em `Banco de looks`. Num canal, o nome pode ser o antigo: procure também por ele e pelo SKU, e só então diga que a busca não achou.
- O nome do produto parece o grupo inteiro. Quem define o grupo é o estoque do local.
- O preço dito no local parece valer para todos os produtos daquele tipo. Vale só para os que estavam lá e ainda tinham estoque.
- A sugestão de preço por IA da loja parece não deixar rastro. O histórico de publicações do app guarda produto, preços, data, hora e tipo, e só se vê no painel.
- O histórico de versões da página parece guardar tudo. O plano do Notion limita o prazo, e o preço mais antigo pode ficar fora dele.
- A página do produto parece só ter o preço de hoje. As versões do produto e da variação guardam preços antigos que o banco do histórico ainda não tem.
- O produto com uma variação só parece pedir o cadastro de produto único. O cadastro é sempre com variações, para a variação nova entrar no mesmo produto.
- O Notion lê o trecho entre dois cifrões sem barra como fórmula: o valor em reais num texto segue `escrever-valor-monetario`.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
