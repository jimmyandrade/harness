---
name: sincronizar-estoque-dos-canais
description: Leva a quantidade em estoque de cada variante, contada no banco de unidades, à loja virtual e ao catálogo do Mercado Pago, e mostra o que divergia. Usada quando o estoque dos canais precisa seguir a venda, a produção ou uma conferência. NÃO serve para publicar o produto, mudar o preço, lançar a venda nem mexer em insumo.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.6.0"
  related:
    - acompanhar-producao-de-produto-fisico
    - evoluir-habilidade
    - gerenciar-estoque
    - identificar-duplicata
    - lancar-venda
    - procurar-antes-de-perguntar
    - publicar-produto-fisico-na-shopify
    - publicar-produto-fisico
---

# Sincronizar estoque dos canais

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

Os nomes dos bancos e das propriedades são do negócio e ficam nas instruções do projeto. Esta habilidade só declara os parâmetros. Banco sem valor: use `procurar-antes-de-perguntar`. Propriedade sem valor: pergunte uma vez e pare, sem usar um nome suposto.
```yaml
# `Banco de unidades` tem uma linha por unidade física, ligada à variante.
"Banco de unidades": ""
# `Propriedade da situação da unidade` diz se a unidade está pronta, vendida ou fora de venda. `Situação que conta como estoque` é o único valor dela que faz a unidade contar como disponível.
"Propriedade da situação da unidade": ""
"Situação que conta como estoque": ""
# `Propriedade do tipo da unidade` separa a unidade de venda da de piloto. `Tipos que não contam como estoque` lista os valores dela que ficam fora da contagem.
"Propriedade do tipo da unidade": ""
"Tipos que não contam como estoque": []
# `Relação da unidade com a variante` liga a unidade à variante, e `Propriedade do SKU da variante` liga a variante aos canais: é uma propriedade de texto gravada, nunca uma fórmula.
"Relação da unidade com a variante": ""
"Propriedade do SKU da variante": ""
# `Propriedade da sugestão do SKU` é a fórmula que monta uma sugestão de SKU, como a partir do produto, da composição e do tamanho. Vazia, o projeto não tem sugestão.
"Propriedade da sugestão do SKU": ""
# `Local do estoque na loja virtual` é o local da loja que recebe a quantidade. Vazio, pergunte uma vez.
"Local do estoque na loja virtual": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `fashion` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

O banco de unidades manda: a quantidade de uma variante é o número de unidades dela com a `Situação que conta como estoque`, sem as de `Tipos que não contam como estoque`. Unidade em elaboração, vendida, de acervo ou descartada não conta. O número do canal nunca decide, e divergência não gera pergunta sobre qual vale.

Ache as unidades pela relação com a variante, nunca pelo título da unidade: o título varia de grafia, como 16-bit e 16bit, e a busca pelo título deixa unidade de fora.

Unidade sem variante não entra em contagem nenhuma: avise quantas são e siga com as outras. Peça o produto ou a variante ao pedido; sem pedido, o alvo é o conjunto de variantes que têm unidade no banco.

Se a pessoa disser que o banco contradiz a realidade, como uma peça que existe sem unidade ou uma unidade ligada à variante errada, não sincronize ainda. A correção da unidade segue `acompanhar-producao-de-produto-fisico`, com o registro do antes e do depois, e só então a contagem entra no plano.

### Passo 2

Ache cada variante nos canais pelo SKU. Sem SKU, procure pelo nome e pelas variações de nome, com `identificar-duplicata`, e diga que o SKU falta. Variante que não está no canal não é criada aqui: a publicação segue `publicar-produto-fisico-na-shopify` ou `publicar-produto-fisico`.

O SKU que liga a variante aos canais é o texto gravado em `Propriedade do SKU da variante`. O valor de uma fórmula muda quando o código do produto, a coleção ou a composição mudam, e o canal fica com um SKU que o registro não repete mais. Se a propriedade for uma fórmula, diga isso e não sincronize essas variantes até a pessoa gravar o valor como texto, copiando o que cada canal já tem. A `Propriedade da sugestão do SKU` é só sugestão: mostre-a ao lado do SKU gravado quando divergirem, e nunca a grave no canal nem sobre o texto gravado sem o sim.

SKU válido tem só letras maiúsculas ASCII, números e hífen, sem segmento vazio. Fica fora do plano, com o motivo dito, a variante cujo SKU começa ou termina em hífen, repete o hífen, tem acento ou espaço, ou é igual ao de uma variante de outro produto. SKU incompleto costuma vir de sugestão a que falta um dado do produto, como a composição: diga qual dado falta.

SKU gravado que difere do que o canal tem não se sobrescreve em nenhum dos lados: mostre os dois, com o produto, a variante e o canal. Antes de chamar de erro, procure pelo nome e pelas variações de nome: o canal pode guardar o nome antigo de um produto renomeado. Produtos de nomes parecidos continuam sendo produtos diferentes, mesmo com o mesmo SKU: o mesmo SKU em dois produtos é um conflito a corrigir no registro, e não motivo para juntá-los.

O tamanho da variante no canal usa o nome do tamanho do registro, sem tradução, por extenso ou abreviado de outro jeito. Grafia diferente entra no plano como divergência de tamanho. Trocar o nome do tamanho no canal segue as habilidades de publicação.

Leia a quantidade de cada canal antes de gravar e monte o plano: variante, SKU, quantidade do banco, quantidade de cada canal e a diferença. Mostre o plano e espere o sim, porque a gravação é em lote e sobrescreve o número do canal.

```mermaid
flowchart LR
  V{A variante tem?} -->|unidade em estoque| G[Grava a contagem nos dois canais]
  V -->|só unidade em elaboração| Z[Grava zero na loja virtual e mantém o catálogo]
  V -->|nenhuma unidade, prevista| P[Zero na loja virtual, fora do catálogo]
  V -->|todas vendidas| S[Grava zero nos dois canais]
```

### Passo 3

Variante prevista, sem unidade cortada nem produzida, entra na loja virtual com estoque zero, para mostrar a disponibilidade futura. O zero é esperado, e a resposta diz que a variante é prevista. No catálogo do Mercado Pago ela fica de fora, salvo pedido da pessoa: então entra com estoque zero.

Variante cujas unidades foram todas vendidas fica nos dois canais com estoque zero. Variante sem unidade, como a de um tamanho previsto, também fica cadastrada. Não exclua nem arquive nenhuma: ela está ligada aos canais, e apagá-la quebra essa ligação. Apagar é decisão da pessoa.

### Passo 4

Na loja virtual, grave a quantidade de cada variante no `Local do estoque na loja virtual`. Com mais de um local e o parâmetro vazio, pergunte qual recebe a quantidade. A gravação de estoque exige uma chave de idempotência em cada chamada, e sem ela a chamada falha. Use o ajuste de quantidade absoluta, nunca o de soma.

No catálogo do Mercado Pago, o acesso segue o Passo 2 de `publicar-produto-fisico`, de dentro do painel e sem copiar o cookie. Mude só a quantidade pelo `update` do adaptador do canal, que envia o SKU junto e relê a variante, porque o corpo lido e devolvido já apagou o SKU de uma variante. Na tela, o ajuste pede um motivo: para corrigir um saldo errado, é `Recontagem`.

### Passo 5

Releia a quantidade, o SKU e o status de cada variante em cada canal depois de gravar e compare com o plano. Variante que não bateu volta à pessoa com o canal, o valor esperado e o valor lido.

O catálogo do Mercado Pago costuma pausar o anúncio sozinho quando a quantidade chega a zero, mas uma variante zerada na tela já continuou ativa: leia o status e a quantidade antes de dizer que ela está à venda. Não reative sem pedido: diga na resposta quais anúncios ficaram pausados e que, quando a variante voltar a ter unidade, o anúncio precisa ser reativado junto com a quantidade.

Venda cobrada na maquininha ou pedido da loja pode não baixar a quantidade do canal: o catálogo do Mercado Pago manteve 1 numa variante vendida pelo QR Code. Nenhum canal é fonte, e só a unidade marcada como vendida corrige o banco. Unidade vendida e ainda não marcada faz a próxima sincronização devolver a quantidade ao canal: marque-a antes, seguindo `lancar-venda`.

### Passo 6

Na resposta, mostre a tabela do Passo 2 com o antes e o depois de cada canal e o link de cada variante no banco, na loja e na lista de produtos do painel do Mercado Pago. Diga o que ficou de fora e por quê: unidade sem variante, variante sem SKU, variante com SKU inválido ou divergente, variante que não está no canal e variante prevista. Mostre à parte cada divergência de tamanho entre o registro e o canal.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Número do canal escolhido em silêncio

Se você gravar no banco o número que o canal mostrava, ou perguntar qual número vale, a fonte da verdade deixa de mandar e o canal continua errado.

1. Conte as unidades pelo banco, como o Passo 1 manda.
2. Mostre a diferença no plano e grave a contagem do banco depois do sim.

### Unidade vendida ainda em estoque

Se você sincronizar com unidades vendidas que ainda constam em estoque, o canal volta a mostrar quantidade que não existe.

1. Antes de contar, confira se há venda lançada com unidade ainda em estoque.
2. Marque a unidade como vendida seguindo `lancar-venda` e só então grave nos canais.

### Quantidade somada em vez de definida

Se você somar ou subtrair a quantidade no canal, a diferença antiga se repete a cada sincronização.

1. Grave sempre a quantidade absoluta, a contagem do banco.
2. Releia o valor gravado e compare com o plano.

### SKU apagado no catálogo

Se você enviar ao catálogo o corpo lido sem o SKU, a variante perde a ligação com o banco.

1. Envie o SKU junto com a quantidade.
2. Releia o SKU depois de gravar.

### SKU que muda sozinho

Se você ligar a variante ao canal por um SKU calculado por fórmula, uma mudança de código, de coleção ou de composição do produto troca o SKU no registro, e a variante some do canal sem aviso.

1. Confira se `Propriedade do SKU da variante` é texto gravado.
2. Sendo fórmula, não sincronize e peça a gravação do valor como texto, copiado do canal.
3. Mostre a sugestão ao lado do SKU gravado, sem gravá-la.

### SKU inválido sincronizado

Se você aceitar um SKU que começa em hífen, tem acento ou repete o de outro produto, a variante se liga ao produto errado ou a nenhum.

1. Deixe a variante fora do plano e diga o motivo.
2. Diga qual dado falta no registro, como a composição.
3. Dois produtos com o mesmo SKU são um conflito do registro: não os junte.

### Variante prevista tratada como esgotada

Se você disser que uma variante prevista está esgotada, a pessoa conclui que ela vendeu tudo, e ela ainda não foi produzida.

1. Diga que a variante é prevista e que o zero é esperado.
2. Na loja virtual ela entra com zero. No catálogo do Mercado Pago ela fica de fora, salvo pedido.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### sincronize o estoque do Colete Asa Curta 16-bit com a loja e a maquininha

Achei as unidades pela relação com a variante, contei as em estoque de cada tamanho, sem as de piloto, e li as quantidades na loja e no catálogo. A única unidade em estoque estava na variante M, que a pessoa disse nunca ter sido produzida: parei, corrigi a unidade pelo registro de produção e só então montei o plano. Mostrei o plano com a diferença de cada tamanho e esperei o sim. Gravei a quantidade absoluta nos dois canais, com o SKU junto no catálogo, reli os valores e mandei a tabela com o antes, o depois e os links.

### o estoque da loja está diferente do da maquininha

Tratei o banco de unidades como a fonte e não perguntei qual canal estava certo. Achei duas unidades vendidas na feira ainda em estoque, pedi a marcação delas pelo lançamento da venda e só então gravei a contagem nos dois canais.

## Casos-limite

- A variante prevista não tem unidade: loja virtual com zero, fora do catálogo do Mercado Pago, salvo pedido.
- Todas as unidades da variante foram vendidas: zero nos dois canais, sem excluir a variante.
- A variante nunca teve unidade e a pessoa pensa em apagá-la: não apague. Ela pode ser produzida, e apagá-la quebra a ligação com os canais.
- A variante volta a ter unidade e o anúncio dela no catálogo está pausado: grave a quantidade e diga que o anúncio segue pausado até a pessoa pedir a reativação.
- A pessoa diz que uma unidade está na variante errada: corrija a unidade antes de sincronizar.
- A unidade não tem variante: fica fora da contagem, e a resposta diz quantas são.
- A variante não tem SKU no canal: procure por nome e variações de nome e diga que falta o SKU.
- O SKU do registro difere do SKU do canal: mostre os dois e não grave em nenhum lado.
- O canal escreve o tamanho de outro jeito que o registro, traduzido ou por extenso: é divergência de tamanho, que entra no plano sem bloquear a quantidade.
- A variante não está no canal: não crie aqui, aponte a skill de publicação.
- A loja tem mais de um local e o parâmetro está vazio: pergunte qual recebe a quantidade.
- O pedido é de insumo, como tecido ou aviamento: use `gerenciar-estoque`.
- A pessoa pede para baixar o estoque por uma venda: use `lancar-venda`, que marca a unidade, e depois sincronize.
- A unidade vendida na feira ainda não tem venda lançada: avise e não grave antes da marcação.

## Pegadinhas

- O estoque zero numa variante parece produto esgotado. Pode ser variante prevista, que mostra a disponibilidade futura e ainda não foi produzida.
- O canal parece a fonte quando a venda acabou de acontecer nele. A quantidade do canal pode não descer, como no QR Code do Mercado Pago, e o banco só desce quando a unidade é marcada como vendida.
- O título da unidade parece achar todas as unidades do produto. Ele varia, como 16-bit e 16bit, e a busca pelo título deixa unidade de fora.
- A unidade em elaboração parece estoque porque integra o estoque contábil. Ela não é disponível para venda e não conta.
- O piloto parece uma unidade de venda. Os tipos de `Tipos que não contam como estoque` ficam fora da contagem.
- Zerar a quantidade no catálogo do Mercado Pago parece só mudar o número. O anúncio da variante também costuma passar de ativo para pausado, e a quantidade nova depois não o reativa.
- A API de estoque da loja exige uma chave de idempotência em cada gravação. Sem ela, a chamada falha.
- O catálogo do Mercado Pago não acompanha a loja virtual nem o banco. O número dele só muda quando alguém grava.
- O `PUT` do catálogo com o corpo lido pode apagar o SKU. A quantidade vai com o SKU junto.
- Uma propriedade chamada SKU parece guardar o SKU. Pode ser uma fórmula que o recalcula, e só o texto gravado é estável.
- O mesmo SKU em dois produtos parece prova de que são o mesmo produto. É um conflito do registro, e cada produto mantém o próprio cadastro.
- A gravação de quantidade absoluta apaga uma venda que entrou entre a leitura e a gravação. Releia a quantidade do canal logo antes de gravar.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
