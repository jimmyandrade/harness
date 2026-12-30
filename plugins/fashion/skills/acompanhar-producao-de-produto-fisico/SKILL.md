---
name: acompanhar-producao-de-produto-fisico
description: Use essa habilidade sempre que for lembrar que um produto precisa ser produzido, ou registrar que ele foi cortado ou produzido, ou corrigir o tamanho, a variante, o título ou a etiqueta de uma unidade já cadastrada, por unidade e tamanho, inclusive molde, piloto e etiqueta, mesmo sem dizer produção. NÃO use para criar a tarefa, lançar a venda, mover o estoque de insumo, nem definir o preço.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.10.0"
  aliases:
    - acompanhar-producao-de-produto
    - acompanhar-producao-de-peca
  related:
    - anexar-arquivo-no-notion
    - definir-tarefa
    - evoluir-habilidade
    - gerenciar-estoque
    - identificar-duplicata
    - procurar-antes-de-perguntar
---

# Acompanhar produção de produto físico

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

Os nomes dos bancos e das propriedades são do negócio e ficam nas instruções do projeto. Esta habilidade só declara os parâmetros e não traz valor. Banco sem valor: use `procurar-antes-de-perguntar`. Propriedade sem valor: pergunte uma vez e pare, sem usar um nome suposto.

```yaml
"Modo de aprendizado": "perguntar"
# Bancos.
"Banco de produtos": ""
"Banco de variações e produção": ""
# `Banco de unidades`: uma linha por unidade física, ligada à variação.
"Banco de unidades": ""
# Propriedades do banco de variações e produção.
"Relação com o produto": ""
"Quantidade prevista": ""
"Quantidade cortada": ""
"Quantidade produzida": ""
# Propriedades do banco de produtos.
"Variações de nome": ""
"Status da produção": ""
"Status do piloto": ""
"Molde": ""
"Molde-base": ""
"Falta produção": ""
# Propriedades do banco de unidades.
"Relação da unidade com a variação": ""
# `Número da unidade na produção`: o número da unidade dentro da variação. O número de série da unidade sai dele e do nome da variação.
"Número da unidade na produção": ""
# `Quem escreve o título da unidade`: `automação` quando uma automação do projeto gera o título e a skill não o escreve. `à mão` quando a skill o escreve, no padrão das unidades do mesmo produto. Vazio: pergunte uma vez e pare.
"Quem escreve o título da unidade": ""
# `Detalhe que distingue a peça`: onde fica o detalhe que só aquela peça tem, como uma marca ou um acabamento, para localizá-la.
"Detalhe que distingue a peça": ""
# `Etiquetas impressas` e `Etiquetas costuradas` são seleções múltiplas com um tipo de etiqueta por opção.
"Etiquetas impressas": ""
"Etiquetas costuradas": ""
# `Etiquetas exigidas` lista os tipos que precisam estar costurados para a unidade contar como etiquetada.
"Etiquetas exigidas": []
# `Ligação com o estoque` vazia quer dizer que esta habilidade não move nem lê estoque.
"Ligação com o estoque": ""
```

## Instruções

As habilidades dos plugins `retail` e `tasks` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

A produção fica nos registros do produto, não em tarefa. O produto fica no `Banco de produtos`. Cada tamanho dele é uma linha do `Banco de variações e produção`, ligada ao produto pela `Relação com o produto`, com a quantidade prevista, a cortada e a produzida.

Cada unidade física é uma linha do `Banco de unidades`, ligada à variação pela `Relação da unidade com a variação`. A etiqueta fica nela.

Banco sem valor: use `procurar-antes-de-perguntar` para cada um, dizendo para que serve. Não use a lista de outro workspace.

```mermaid
flowchart LR
  Q{O pedido é?} -->|produzir, cortar ou produziu| T[Confirma produto e tamanho]
  Q -->|molde, molde-base ou medida final| T
  Q -->|piloto| P[Atualiza o produto]
  Q -->|etiqueta| U[Atualiza a unidade]
  Q -->|corrigir tamanho, variante, título ou etiqueta de unidade cadastrada| K[Corrige e comenta com data]
  Q -->|entrega sem produto, como compra ou reunião| D[definir-tarefa]
  Q -->|venda do produto| V[A skill de venda]
  Q -->|tecido, aviamento ou insumo| E[gerenciar-estoque]
```

### Passo 2

Ache o produto pelo nome e pelas `Variações de nome`. Antes de criar uma linha, busque com `identificar-duplicata`. Não crie o produto aqui. Se ele não existir, diga e pergunte.

Confirme o tamanho de cada unidade, como XGG. O tamanho é do produto, não estimativa de tarefa. Se vier mais de um, confirme todos. Se faltar algum, pergunte antes de gravar. Molde, molde-base e medida final também pedem cada tamanho.

Toda variação tem tamanho, escolhido entre os tamanhos que o projeto cadastrou. Variação sem tamanho, como a que o título mostra só o nome do produto, fica sem SKU válido e fora do estoque e dos canais: pergunte o tamanho dela e grave-o na variação, sem deduzi-lo pelo título, pelo SKU nem pelas variações de nome. Tamanho que o projeto não cadastrou, como um tamanho maior que a grade, é cadastrado antes, com o sim da pessoa.

Unidade cadastrada na variante errada se corrige religando-a à variante certa. Com `Quem escreve o título da unidade` em `à mão`, acerte também o título, no padrão das outras unidades do produto. Em `automação`, não o escreva: a automação o gera. A variante que ficou sem unidade continua cadastrada, porque pode ser produzida e está ligada aos canais.

Escreva um comentário datado na página da unidade com o antes e o depois do título e da variante, o motivo e quem pediu, e releia a unidade depois de salvar. O comentário sai na mesma passada da correção, sem esperar a pessoa pedir. Com `automação` e o título sem mudar, diga e pergunte, sem escrevê-lo.

### Passo 3

```mermaid
flowchart LR
  A{Produto e tamanho têm linha?} -->|sim| S[Soma à linha]
  A -->|não| N["Cria com produto, tamanho e a quantidade"]
  S --> C{A quantidade é?}
  N --> C
  C -->|precisa produzir| PV[Quantidade prevista]
  C -->|cortou| CT[Quantidade cortada]
  C -->|produziu| PD[Quantidade produzida]
  PD --> M{Passa da prevista?}
  M -->|sim| R[Pergunte antes de gravar]
  M -->|não| F[Mostre a falta de produção]
```

Some só a quantidade dita. Sem número, a quantidade é 1 só quando a pessoa falou de uma unidade. Caso contrário, pergunte. Não preencha o título da linha: ele é gerado.

Unidade com variação e sem `Número da unidade na produção` não gera número de série, nem título quando a automação o gera. Ao achar uma, não invente o número: proponha o próximo livre da variação, pela ordem de criação das unidades, mostre o plano e espere o sim. Sem outra unidade na variação, o número é 1. Nunca repita um número que já existe nela nem renumere a que já tem.

Detalhe que distingue a peça, dito pela pessoa, como uma marca ou um acabamento que só ela tem, ajuda a localizá-la. Confira se ele já está em `Detalhe que distingue a peça` da unidade. Se não estiver, proponha acrescentá-lo e espere o sim. Parâmetro vazio: pergunte onde guardar e pare, sem usar um nome suposto.

Pedido para conferir as unidades de um produto: liste as que têm o título fora do padrão, o gerado pela automação ou o das outras unidades do produto, e as que não têm número, cada uma pelo nome e pela variação, e corrija só o que a pessoa confirmar.

Antes de criar linhas no `Banco de unidades`, compare a quantidade cortada e a produzida da variação com as unidades que já existem ligadas a ela. O número da unidade entra no número de série da etiqueta e do QR, então a próxima numeração só sai dessa conta. Se a quantidade da variação for maior que a de unidades cadastradas, ou menor, pare, mostre a diferença e pergunte antes de numerar. Não renumere unidade que já existe sem o sim da pessoa.

Variação ou unidade criada aqui, e unidade religada a outra variante, recebe a foto aprovada do produto como ícone e capa por `anexar-arquivo-no-notion`, na mesma passada e sem esperar a pessoa pedir. Se o produto ou outra variante dele estiver sem ela, ponha lá também. Sem foto aprovada, grave o registro do mesmo jeito e diga que a foto falta.

### Passo 4

Molde e molde-base são relações do produto. Relacione o registro que já existe. O molde-base é o ponto de partida. O molde é o final do produto, mesmo quando é o mesmo registro. Não crie o molde sem pedir.

O status do piloto muda só quando a pessoa disser.

A etiqueta é da unidade, no `Banco de unidades`, e não do produto. Uma unidade pode ter várias etiquetas, uma por tipo. Quando a pessoa disser que imprimiu ou costurou, acrescente o tipo em `Etiquetas impressas` ou em `Etiquetas costuradas` de cada unidade citada. Sem o tipo, pergunte qual foi. Não tire um tipo que já está marcado, a não ser na troca de uma etiqueta errada, que segue o parágrafo seguinte.

Etiqueta errada, como a aproveitada de outra peça, se troca sem apagar o rastro. Pergunte qual tipo está errado e confirme que a etiqueta certa já está na peça. O tipo que continua existindo na unidade continua marcado depois da troca. Um tipo que ficaria sem etiqueta sai só com o sim da pessoa, e o tipo que a unidade ainda não tem entra como acréscimo normal.
Escreva um comentário datado na página da unidade com a etiqueta de antes e de onde veio, a de depois, o motivo e quem pediu, e releia a unidade depois de salvar.

Etiqueta errada ainda na peça não conta como costurada: não marque o tipo enquanto a certa não entrar.

Quando a etiqueta traz o tamanho, confira que é o da variante da unidade antes de marcar o tipo como impresso ou costurado, e diga na resposta que conferiu. Sem a conferência, pergunte antes de marcar. Etiqueta com o tamanho de outra variante é etiqueta errada: quem lê a peça pelo tamanho impresso passa a achar que ela é de outra variante, e esse erro contamina estoque e venda.

A unidade conta como etiquetada quando todos os tipos de `Etiquetas exigidas` estão em `Etiquetas costuradas`. A etiqueta corre em paralelo e não muda o status da produção.

### Passo 5

O status da produção é o macro do produto. Mude só quando a pessoa disser, ou proponha com base na falta de produção e espere o sim. Não marque o produto como produzido enquanto a falta de produção mostrar unidade faltando.

### Passo 6

Com `Ligação com o estoque` preenchida, siga o que ela diz. Vazia, não mova nem leia estoque, nem invente campo de estoque. Insumo segue `gerenciar-estoque`.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Produção virou tarefa

Se você criar uma tarefa para lembrar de produzir um produto, a produção sai do banco de produtos e o tamanho vira estimativa.

1. Grave na quantidade prevista, na linha do produto e do tamanho.
2. Não crie tarefa.
3. Só a entrega que não é o produto segue `definir-tarefa`.

### Unidade corrigida sem rastro

Se você mudar o título ou a variante de uma unidade sem registrar o antes, ninguém sabe depois por que o número de série e a contagem do estoque mudaram. Corrigir sem abrir esta habilidade, porque o pedido parece só editar um cadastro, deixa a pessoa descobrir a falta ao perguntar por que não há comentário.

1. Escreva o comentário datado na página da unidade, com o antes, o depois, o motivo e quem pediu.
2. Releia a unidade e confira o título e a variante.
3. Não apague a variante que ficou sem unidade.

### Etiqueta trocada sem rastro

Se você trocar ou tirar um tipo de etiqueta da unidade sem registrar o antes, ninguém sabe depois se a etiqueta que está na peça é a certa.

1. Escreva o comentário datado na página da unidade, com a etiqueta de antes e de onde veio, a de depois, o motivo e quem pediu.
2. Tire um tipo só com o sim da pessoa.
3. Releia a unidade e confira os tipos.

### Etiqueta com o tamanho de outra variante

Se você marcar a etiqueta como costurada sem comparar o tamanho impresso com o da variante, a peça passa a ser lida pelo tamanho errado, e estoque e venda herdam o engano.

1. Compare o tamanho impresso na etiqueta com o da variante da unidade.
2. Divergiu ou não deu para conferir: não marque e pergunte.
3. Etiqueta que já está errada na peça segue o tratamento de etiqueta errada, com o comentário datado.

### Detalhe da peça só na conversa

Se você deixar o detalhe que a pessoa contou só na conversa, a peça fica sem esse sinal para ser achada depois.

1. Confira se o detalhe já está no registro da unidade.
2. Se não estiver, proponha acrescentá-lo e espere o sim.
3. Releia a unidade depois de salvar.

### Título tratado contra o parâmetro

Se você escrever o título com `Quem escreve o título da unidade` em `automação`, a próxima edição o gera de novo e o texto some ou diverge. Se você o deixar sem escrever em `à mão`, a unidade fica com o título velho.

1. Leia `Quem escreve o título da unidade` antes de mexer no título. Vazio: pergunte uma vez e pare.
2. `automação`: mude a variante ou o número, releia a unidade e confira se o título acompanhou.
3. `à mão`: escreva o título no padrão do produto e releia.
4. Unidade sem número: proponha o número e espere o sim.

### Variação ou unidade sem a foto

Se você criar a variação ou a unidade e deixar a página sem ícone e sem capa, a pessoa não a reconhece na lista e precisa abrir cada uma.

1. Ponha a foto aprovada do produto nas duas, por `anexar-arquivo-no-notion`.
2. Sem foto aprovada, diga que ela falta.

### Unidade sem tamanho

Se você gravar a unidade sem o tamanho, ela não cai em nenhuma linha e o SKU perde a variante.

1. Pergunte cada tamanho, como XGG.
2. Grave só depois da resposta.

### Variação sem tamanho

Se você deixar uma variação sem tamanho, o SKU dela sai sem o sufixo, a unidade não cai em nenhuma linha de tamanho e os canais não a encontram.

1. Pergunte o tamanho, sem deduzi-lo pelo título ou pelo SKU.
2. Grave-o na variação e releia.
3. Tamanho fora dos cadastrados: peça o sim para cadastrá-lo antes.

### Numeração sem conferir a variação

Se você numerar as unidades novas pelas linhas do `Banco de unidades` sem olhar a quantidade cortada e a produzida da variação, uma peça que nunca foi cadastrada fica de fora e o número do QR sai errado.

1. Compare a quantidade da variação com as unidades ligadas a ela antes de criar a primeira.
2. Se divergirem, mostre a diferença e pergunte, antes de criar e não depois.
3. Renumerar o que já foi criado só com o sim da pessoa.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### preciso produzir 2 camisetas GG

Somei 2 na quantidade prevista da linha da camiseta GG. Não criei tarefa.

### terminei a calça jeans

Perguntei o tamanho antes de gravar.

### fiz o molde da camisa no XGG

Confirmei o tamanho XGG e relacionei o molde da camisa. Não criei tarefa.

### costurei a etiqueta padrão e a do QR Code na blusa M

Acrescentei os dois tipos em Etiquetas costuradas da unidade da blusa M. O status da produção ficou como estava.

### troquei a etiqueta de cuidados da unidade, que era de outra peça, e acrescentei a de instruções em texto

Perguntei qual tipo estava errado. O tipo de cuidados continuou marcado e acrescentei o de instruções em Etiquetas costuradas. Escrevi o comentário datado com o antes, o depois, o motivo e quem pediu, e reli a unidade.

### corrija a unidade Kimona Kohaku M #01, porque na verdade é M e nunca existiu Kohaku G

Abri esta habilidade antes de editar. Religuei a unidade à variante M, conferi que o título acompanhou e escrevi o comentário datado com o antes, o depois, o motivo e quem pediu, na mesma passada. Reli a unidade e disse que a etiqueta física, se já costurada, precisa de conferência.

### a calça tem uma faixa dourada na lateral e só existe uma

A unidade não tinha número e era a única da variação, então propus o número 1. O detalhe da faixa não estava no registro, então propus acrescentá-lo em `Detalhe que distingue a peça` e esperei o sim.

### confere as unidades do colete

Listei as unidades com título fora do padrão e as que têm a variação e não têm número, cada uma pelo nome. Propus o próximo número livre de cada variação e esperei o sim antes de gravar.

### cadastra 10 unidades da variação que marca 2 cortadas e tem 1 unidade no banco

Mostrei a diferença, uma peça sem cadastro, e perguntei se ela entra antes de numerar as 10 novas. Não criei nenhuma antes da resposta.

## Casos-limite

- A quantidade da variação não bate com as unidades cadastradas: pergunte antes de numerar. Não renumere o que existe sem o sim.
- A pessoa diz que a unidade está no tamanho errado: religue à variante certa, trate o título como `Quem escreve o título da unidade` manda e registre o antes e o depois em comentário. A variante antiga continua cadastrada.
- Banco de produtos ou de variações e produção fora do workspace conectado: pare.
- O produto não existe: diga e pergunte. Não crie aqui.
- Produzidas passaria de previstas: pergunte antes de gravar.
- Vários tamanhos no mesmo pedido: uma linha por tamanho.
- Uma variação já cadastrada não tem tamanho: pergunte o tamanho e grave na variação.
- O tamanho pedido não está entre os cadastrados do projeto: cadastre-o com o sim da pessoa antes de ligar a variação.
- A etiqueta de uma unidade está errada e foi trocada: o comentário datado guarda o antes e o depois, e o tipo só sai com o sim da pessoa.
- A etiqueta traz o tamanho de outra variante: não marque o tipo como costurado e siga a troca de etiqueta errada.
- A etiqueta é citada sem a unidade, como "etiquetei as blusas": pergunte quais unidades e quais tipos.
- O pedido é uma entrega que não é o produto: `definir-tarefa`.

## Pegadinhas

- O produto tem o status da produção, mas a quantidade por tamanho fica no banco de variações e produção.
- Falta de produção, total produzido, total previsto e progresso são fórmulas. Não grave nelas.
- Numerar a partir da última unidade parece certo. A variação pode ter peça que nunca virou unidade, e o número vai para a etiqueta e o QR.
- Etiquetar parece conferir o tamanho. A etiqueta pode trazer o tamanho de outra variante, e só a comparação com a variante da unidade mostra isso.
- Imprimir parece etiquetar. A unidade só conta como etiquetada com os tipos exigidos em `Etiquetas costuradas`.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
