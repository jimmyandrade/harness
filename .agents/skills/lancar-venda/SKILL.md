---
name: lancar-venda
description: Use essa habilidade sempre que for cadastrar, completar, corrigir ou conciliar uma venda de um ou mais produtos, ou marcar unidades como vendidas, mesmo sem dizer venda. NÃO use para só saber se a venda já foi lançada, lançar um gasto, cadastrar a pessoa ou o produto, definir o preço, mover o estoque, nem vender um bem durável.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page notion:notion-create-comment
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.23.0"
  aliases:
    - definir-venda
  related:
    - conciliar-recebimento
    - definir-lancamento-financeiro
    - associar-venda-a-pessoa
    - registrar-preco-de-produto-fisico
    - evoluir-habilidade
    - gerenciar-estoque
    - sincronizar-estoque-dos-canais
    - identificar-duplicata
    - lancar-despesa-da-empresa
    - procurar-antes-de-perguntar
    - procurar-venda
    - registrar-ciclo-do-ativo
    - escrever-link
    - publicar-produto-fisico-na-loja-virtual
---

# Lançar venda

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. Banco vazio: use `procurar-antes-de-perguntar`. Outro valor vazio: pergunte à pessoa uma vez e não escolha.

```yaml
"Modo de aprendizado": "perguntar"
# Nomes de banco: o projeto define. Os nomes das propriedades vêm do mapeamento de dados do projeto.
"Banco de vendas": ""
# Opcional. Vazio: a venda não vincula unidade, não marca a situação dela e não mexe no saldo, e o produto vendido entra pelo mapeamento.
"Banco de unidades": ""
# `Início da nota no envio`: data, no formato AAAA-MM-DD, a partir da qual a venda com envio exige nota fiscal para transportar a mercadoria.
"Início da nota no envio": ""
# `Forma de entrega sem envio`: a forma de entrega que não transporta a mercadoria e dispensa a nota do envio.
"Forma de entrega sem envio": ""
# `Canais do produto antes da venda` lista onde cada produto vendido precisa estar cadastrado e publicado antes do lançamento, como o registro de produtos, a loja virtual e o catálogo da maquininha. Vazio: pergunte uma vez quais canais o projeto usa.
"Canais do produto antes da venda": []
```

## Instruções

### Passo 1

Cadastrar, completar, corrigir ou conciliar uma venda de um ou mais produtos é esta habilidade. A venda fica em `Banco de vendas`. Este texto usa conceitos, como a data real da venda, o valor inferido e o valor pago, e o mapeamento de dados do projeto diz o nome de cada propriedade.

A página de venda serve para acompanhar a evolução das vendas e o retorno. A evolução usa a data real e as peças. O retorno por ponto de contato usa o ponto já vinculado. Não crie propriedade de retorno e não grave um número para ele.

`Banco de vendas` vazio: use `procurar-antes-de-perguntar`, dizendo que o banco guarda as vendas. Não use a lista de outro workspace.

```mermaid
flowchart LR
  Q{O pedido é?} -->|venda de produtos| A[Lança aqui]
  Q -->|gasto| D[lancar-despesa-da-empresa]
  Q -->|frase mista de caixa| L[definir-lancamento-financeiro]
  Q -->|preço| P[registrar-preco-de-produto-fisico]
  Q -->|insumo| E[gerenciar-estoque]
  Q -->|bem durável| I[registrar-ciclo-do-ativo]
  Q -->|liberação ou extrato| R[conciliar-recebimento]
```

### Passo 2

Antes de criar, siga `procurar-venda` com o número do pedido, o link do pedido e o identificador da transação. Sem nenhum dos três, com a data real, a pessoa cliente e as unidades.

Complete só o que falta. Corrija só o que está errado. Dado válido que já está na propriedade certa permanece. Não reescreva a página. Dado no lugar errado, correção e reversão seguem o Passo 9.

### Passo 3

Conjunto e unidades são páginas que já existem. Quem é a pessoa cliente, a conferência dela, a etiqueta de contato e a venda sem pessoa identificada seguem `associar-venda-a-pessoa`.

Com `Banco de unidades` preenchido, a unidade traz o tamanho e as outras variantes, e esse vínculo é o rastro do estoque. As peças vendidas e os tipos de peças saem dessas unidades. Não preencha. Um conjunto não substitui as unidades. Com o banco vazio, vincule só o produto vendido, pelo mapeamento, e não vincule unidade.

Nome antigo no produto ou na variante, dito pela pessoa ou por uma fonte: troque já pelo atual no produto e em cada variante e guarde o antigo nas variações de nome, nunca só no corpo ou no motivo da venda.

Antes de vincular, busque com `identificar-duplicata`. Sem a página, ou sem a variante na unidade, pare e pergunte. Não crie o produto, a unidade nem a variante na venda. Não escolha entre parecidos.

Antes do lançamento, cada produto vendido está publicado em cada canal de `Canais do produto antes da venda`, com a variante vendida. Produto em rascunho ou ausente num canal deixa o pedido sem par: não lance nada, diga o que falta por canal e acerte primeiro com a habilidade de publicação do canal, como `publicar-produto-fisico-na-loja-virtual`.

Quando o comprovante não traz o tamanho, a unidade vinculada depende do tamanho que a pessoa confirma. Pergunte quem viu a peça sair e como conferiu o tamanho: medida, etiqueta ou memória. Grave num comentário datado da venda quem confirmou, o meio e a data.

Tamanho lido só da etiqueta da peça, ou de memória, fica como pendência aberta e não como confirmado, porque a etiqueta pode trazer o tamanho de outra variante. Nunca marque o item como confirmado sem dizer por quem e como.

Com `Banco de unidades` preenchido, marque cada unidade vinculada como vendida, na propriedade de situação da unidade, e releia a unidade para conferir que ela aponta para a venda. Unidade que já consta como vendida em outra venda: pare e pergunte.

Depois de vincular, releia o valor inferido e o desconto aplicado. Valor vazio, ou desconto igual ao valor pago, diz que o cálculo lê uma relação que falta: ache-a na fórmula e vincule, como as vendas anteriores.

A situação da unidade não é a quantidade dos canais, que segue `sincronizar-estoque-dos-canais` depois da marcação. Não a altere aqui.

### Passo 4

A data real da venda fica na data e hora da venda. Ponto de contato entra quando a venda aconteceu nele. O projeto chega por esse ponto, e a ordem do projeto é calculada. Não preencha.

Venda que também vai para a loja on-line, inclusive a presencial que a pessoa pede para registrar lá: crie antes o pedido na loja, com a pessoa cliente, o valor pago e a entrega, e só depois a venda no Notion. A venda nasce com o pedido, o ID da confirmação, o link e a data do lançamento na loja. Mostre o plano das duas gravações e espere o sim.

Produto que não existe na loja entra no pedido como item avulso, com o nome da variante e o preço pago, e o pedido não baixa estoque. Sem permissão para criar o pedido direto, crie um pedido em rascunho, conclua-o como pago e registre a entrega da retirada, sem avisar a cliente.

Quando o pedido da loja on-line é lançamento retroativo de uma venda que já ocorreu, siga `procurar-venda` para achar a venda original pela data real, pelo cliente e pelas unidades. Vincule o pedido nessa página. Não crie outra. Sem a venda original, pare e pergunte.

A data da loja fica no campo de lançamento na loja. Pedido, ID da confirmação e link do pedido entram para conciliar com o canal. Data real, meio de pagamento, valor e contexto permanecem. Contexto é cliente, unidades, conjunto, ponto de contato, local e forma de entrega. O meio e o valor do lançamento tardio não substituem os da venda real.

Pedido, ID da confirmação e ID da transação são três dados separados. O número do pedido não confirma a venda nem identifica a transação.

### Passo 5

O preço nominal é o valor inferido da venda, calculado das peças. O desconto comercial aplicado também é calculado. Grave só o motivo do desconto. Definir o preço de catálogo segue `registrar-preco-de-produto-fisico`.

O motivo diz o porquê de cada parte do desconto, como o ajuste ao preço dos vizinhos ou o desconto do Pix à vista, e quem concedeu, quando a pessoa disse. Um rótulo como "preço do evento" não basta. Quando o porquê muda com a coleção do produto, leia a coleção na página do produto antes de perguntar.

O valor pago pelos produtos fica no valor real da venda, sem o frete: é o bruto que a pessoa cliente pagou, sem tirar a taxa. O valor recebido pela empresa é o líquido liberado e segue `conciliar-recebimento`. O meio efetivo é o meio de pagamento da venda real. O crédito da loja utilizado é só o crédito usado, sem somar o pagamento novo.

Taxa de transação inferida, valor líquido final, valor real com frete, peças vendidas e tipos de peças são calculados. Não preencha. Taxa, repasse e erro de lançamento não entram como desconto. Sem repasse de espaço ou de evento, o repasse fica zero.

### Passo 6

O ponto de contato é o lugar em que a venda aconteceu, como uma feira ou um evento. Sem o lugar dito pela pessoa, pergunte o ponto de contato antes de criar a venda e, na retirada, o local. O ponto das vendas vizinhas, ou o único evento em andamento, não é o lugar dito: pergunte também nesse caso. O canal usado para achar a cliente, como o WhatsApp dela, não é o ponto da venda: não o grave no título, no ponto nem no corpo.

Não copie esse ponto para o local da retirada, que é só onde a pessoa retirou os produtos. O ponto que originou o crédito não é o ponto da venda, a origem do estoque nem o local da retirada.

Origem do estoque, destino do envio e local de processamento não são propriedades da venda. Não grave esses papéis em ponto de contato, local da retirada nem no ponto que originou o crédito. Sugira a propriedade que falta e espere o sim. Não crie. Um lugar da venda diferente do ponto de contato também não entra nesse ponto.

Entrega em mãos no ponto de contato: o custo de frete para a loja pode ficar vazio ou zero. Comprovante vai no campo de comprovantes, não no corpo. O status do pagamento é a definir ou pago.

### Passo 7

Concilie a loja on-line, o comprovante, o relato e qualquer outra fonte da mesma venda, por campo. O valor recebido segue `conciliar-recebimento`. O valor com frete pode vir da loja. O valor inferido vem das peças.

Fonte que diverge: mostre o diff por campo antes de alterar o valor ambíguo. A pessoa confirma qual valor e qual fonte são canônicos naquele campo. Essa confirmação não vale para os outros campos. Não escolha uma fonte para todos os campos. A decisão canônica segue o Passo 9, antes da alteração.

### Passo 8

Grave a forma de entrega em toda venda. A situação da nota fiscal é calculada pela data de emissão, pela forma de entrega e pela data da venda. Não preencha.

Venda a partir de `Início da nota no envio` com forma de entrega diferente de `Forma de entrega sem envio` precisa de nota fiscal antes da postagem, mesmo para pessoa física. Nessa venda, diga se a nota falta e peça a emissão antes da etiqueta. A data de emissão só entra quando a nota existe.

Um dos dois parâmetros vazio: pergunte uma vez se o projeto exige a nota no envio e não imponha regra. Quando um deles mudar, proponha trocar os mesmos valores no começo da fórmula da situação da nota e espere o sim.

### Passo 9

Migração, correção, reversão e decisão de conciliação registram a trilha num comentário da página, antes de apagar, mover ou reverter. O comentário diz o que mudou, por que mudou, qual fonte foi usada e quando a alteração aconteceu. Completar um campo vazio não exige esse comentário. O chat não substitui o comentário.

Propriedade que não existe: sugira e espere o sim. Não crie. Um caso isolado não remodela a lista.

### Passo 10

A resposta de cada venda lançada, completada, corrigida ou conciliada, e de cada unidade marcada como vendida, traz o link do Notion de cada venda, de cada unidade, da variante de cada unidade e do produto, para a pessoa navegar e conferir. Com `Banco de unidades` vazio, traz o link da venda e do produto. Cada link segue `escrever-link`.

Unidade marcada como vendida sem venda vinculada: diga qual é e pergunte. Não crie a venda.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Venda gravada antes do pedido da loja

Se você criar a venda antes do pedido na loja, ela nasce sem os dados do pedido e pede uma segunda edição.

1. Com o sim do plano, crie o pedido na loja primeiro.
2. Crie a venda já com os dados dele.

### Venda duplicada pelo retroativo

Se você criar uma página nova porque o pedido da loja chegou depois, a venda original e o canal ficam separados.

1. Siga `procurar-venda` com a data real, o cliente e as unidades.
2. Vincule o pedido nessa página. Grave a data da loja, o pedido, a confirmação e o link.
3. Deixe data real, pagamento, valor e contexto como estão. Sem a venda original, pare e pergunte.

### Diff pulado

Se você alterar um valor ambíguo sem mostrar o diff, a venda troca de fonte sem a pessoa ver.

1. Mostre o valor atual, o proposto e a fonte de cada campo.
2. A pessoa confirma o valor e a fonte canônicos daquele campo. A confirmação não vale para os outros.
3. Não escolha uma fonte como superior para todos os campos.

### Lugar no papel errado

Se você gravar origem do estoque, destino do envio ou processamento em ponto de contato ou local da retirada, a etapa fica no lugar errado.

1. Ponto de contato é o lugar em que a venda aconteceu.
2. Local da retirada é só a retirada. O ponto do crédito não entra nesses dois.
3. Origem do estoque, destino do envio e local de processamento: sugira a propriedade e espere o sim. Não crie. Não misture.

### Concessão misturada

Se você gravar taxa, repasse ou erro de lançamento como desconto, o resultado da venda muda de natureza.

1. Deixe o preço nominal e o desconto comercial aplicado calculados. Grave o motivo.
2. Separe valor pago pelos produtos, valor recebido, crédito usado e meio efetivo.
3. Taxa e repasse ficam nos campos deles. Divergência segue o Passo 7.

### Fórmula preenchida

Se você editar o valor inferido ao registrar o desconto, o cálculo das peças se perde.

1. Grave o motivo e o valor pago nas propriedades editáveis.
2. Deixe as fórmulas e os rollups como estão.
3. Não preencha valor inferido, desconto aplicado nem taxa calculada.

### Dado válido apagado

Se você reescrever a venda ao completar um campo, o dado válido que já existia some.

1. Complete só o que falta.
2. Corrija só o que está errado.
3. Deixe o dado válido na propriedade em que já está.

### Peça ou saldo escritos na venda

Se você preencher as peças vendidas ou alterar o saldo, o histórico e o rastro saem da unidade.

1. Vincule a pessoa cliente, o conjunto e as unidades com as variantes que já existem, e marque cada unidade como vendida.
2. Deixe as peças vendidas e os tipos de peças calculados.
3. Deixe a quantidade dos canais em `sincronizar-estoque-dos-canais`.

### Resposta sem os links

Se você responder só com o resumo da venda, ou só disser que marcou as unidades como vendidas, a pessoa precisa procurar cada página no Notion para conferir.

1. Ponha o link de cada venda, de cada unidade, da variante de cada unidade e do produto, também quando só marcou unidades como vendidas.
2. Com `Banco de unidades` vazio, ponha o link da venda e do produto.
3. Escreva cada link como `escrever-link` manda.

### Tamanho confirmado sem fonte

Se você marcar o tamanho como confirmado sem dizer por quem e como, a venda guarda um tamanho que ninguém sabe de onde veio, e a unidade errada fica como vendida.

1. Pergunte quem viu a peça sair e como conferiu o tamanho.
2. Grave o comentário datado da venda com a pessoa, o meio e a data.
3. Tamanho lido só da etiqueta ou de memória fica como pendência aberta.

### Venda de produto em rascunho

Se você lançar o pedido com um produto em rascunho, o pedido fica sem par, e a loja não acusa erro.

1. Confira cada produto em cada canal antes do plano.
2. Acerte o canal primeiro e releia.

### Unidade duplicada

Se você criar uma unidade que já existe, a venda aponta para o registro errado.

1. Busque com `identificar-duplicata` antes de vincular.
2. Sem a página, pare e pergunte.
3. Não crie o produto nem a unidade. A pessoa cliente segue `associar-venda-a-pessoa`.

### Retorno inventado

Se você criar uma propriedade de retorno ou gravar um número para ele, a lista ganha um campo que ela não tem.

1. Deixe a evolução na data real e nas peças.
2. Deixe o retorno por ponto de contato no ponto já vinculado.
3. Não crie propriedade de retorno.

### Auditoria só no chat

Se você deixar migração, correção, reversão ou decisão de conciliação só no chat, a trilha some.

1. Comente na página o que mudou, por que mudou, a fonte e quando a alteração aconteceu.
2. Faça isso antes de apagar, mover ou reverter.
3. Não crie propriedade por um caso isolado.

### Nome de banco inventado

Se você escolher um banco ou uma propriedade que o projeto não definiu, a venda vai para a lista errada.

1. Leia o parâmetro e o mapeamento de dados do projeto.
2. Parâmetro vazio: pergunte uma vez e espere.
3. Não escreva nome de banco nesta habilidade.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Registre esta venda para eu acompanhar a evolução e o retorno.

A venda ficou nas vendas, com a data real e as peças. Não criei propriedade de retorno.

### Cadastre esta venda de duas peças.

Vinculei as unidades que já existiam. Não criei pessoa nem produto. O valor inferido continuou calculado. A resposta trouxe o link da venda, das duas unidades, da variante de cada uma e do produto.

### O pedido foi lançado retroativamente na loja. Preserve a data real da venda.

A data real ficou na data e hora da venda. A data da loja ficou no lançamento na loja. O meio de pagamento real não foi trocado.

### Concilie esta venda. Os valores divergem entre as fontes.

Mostrei o diff por campo, inclusive da outra fonte. A pessoa confirmou o valor e a fonte canônicos de cada campo. Não usei uma fonte para a venda inteira.

### Confirme onde a venda aconteceu, onde a pessoa retirou e para onde foi o envio.

O ponto de contato ficou no lugar em que a venda aconteceu. A retirada ficou no local da retirada. O destino do envio não entrou nesses campos. Sugeri a propriedade e esperei o sim.

### Registre o pagamento desta venda, com desconto e crédito.

O preço nominal e o desconto comercial continuaram calculados. Gravei o motivo, o valor pago pelos produtos, o valor recebido, o crédito usado e o meio efetivo. Taxa e repasse não entraram como desconto.

## Casos-limite

- O banco de vendas não está no workspace conectado: pare. Não use a lista de outro workspace.
- Venda provável já existe: atualize. Não duplique. Dúvida, ou várias parecidas: mostre e confirme.
- Venda existente com um campo ausente e os demais válidos: preencha o ausente. Os válidos permanecem.
- Conjunto ou unidade ausente: pare e pergunte. O conjunto e a unidade não se criam aqui. Pessoa cliente ausente: `associar-venda-a-pessoa`.
- Comprovante sem tamanho e tamanho dito só pela etiqueta ou de memória: grave a fonte no comentário datado e deixe a pendência aberta.
- Unidade sem a variante dita: pare e pergunte. Não invente a variante na venda. O saldo não muda aqui.
- Taxa, repasse ou diferença sem explicação: não grave como desconto. Mostre o diff e pergunte.
- Retirada sem local, ou venda sem o ponto de contato em que aconteceu: confirme antes de gravar.
- Origem do estoque, destino do envio, local de processamento ou um local da venda diferente do ponto de contato: não grave em ponto de contato nem em local da retirada. Sugira e espere o sim.
- Há outra fonte da mesma venda: ela entra no diff do campo em que diverge. O canônico daquele campo não vale para os outros.
- Lançamento retroativo sem a venda original na lista: pare e pergunte. Não crie uma segunda venda a partir do pedido tardio.
- Reversão ou decisão de conciliação: o comentário da página vem antes da alteração e traz o que mudou, o porquê, a fonte e quando.
- Entrada no extrato sem venda ou liberação a conciliar: `conciliar-recebimento`.
- `Banco de unidades` vazio: não vincule unidade, não marque a situação dela e não mexa no saldo.
- Gasto: `lancar-despesa-da-empresa`. Frase mista de caixa: `definir-lancamento-financeiro`. Insumo: `gerenciar-estoque`. Venda de bem durável: `registrar-ciclo-do-ativo`.

## Pegadinhas

- O pedido tardio na loja parece uma venda nova. Ele vincula a venda original. Data, pagamento, valor e contexto reais permanecem.
- Um tamanho dito com segurança parece confirmado. Sem a fonte e sem medida, é só um tamanho dito, e a etiqueta pode estar errada.
- Vincular a unidade parece terminar a venda. A unidade continua em estoque até alguém marcar a situação dela como vendida.
- Relacionar o produto parece preencher as peças vendidas. A peça sai da unidade, e a variante está nessa unidade. A quantidade dos canais fica em `sincronizar-estoque-dos-canais`.
- Valor pago, valor recebido e preço nominal parecem o mesmo número. Preço nominal é o valor inferido. Valor pago pelos produtos é o bruto que a pessoa cliente pagou, sem o frete e sem tirar a taxa. Valor recebido é o líquido liberado, lido por `conciliar-recebimento`.
- O endereço de envio parece local da retirada. Retirada é onde a pessoa retirou. Destino do envio, origem do estoque e local de processamento não são propriedades da venda.
- O histórico da página parece a trilha. Migração, correção, reversão e decisão de conciliação ficam num comentário, com o que mudou, o porquê, a fonte e quando.
- O valor inferido parece um campo para editar o desconto. Ele é calculado a partir das peças. O motivo é que se escreve.
- O comprovante no corpo parece guardado. O arquivo fica no campo de comprovantes.
- Um campo faltando parece motivo para criar a propriedade. Sem o sim, a lista não muda.
- Completar um campo parece reescrever a venda. O dado válido que já está na propriedade certa permanece.
- Uma fonte parece superior para a venda inteira. O canônico é por campo, e quem confirma é a pessoa.
- A dispensa da nota na venda a pessoa física parece dispensar o envio. Contribuinte do ICMS precisa de nota fiscal para transportar a mercadoria, e a declaração de conteúdo é recusada.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
