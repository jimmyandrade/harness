---
name: definir-composicao-textil
description: Use essa habilidade sempre que alguém disser de que tecido é um produto ou uma parte dele, ou se ele estica, ou pedir a composição da etiqueta, para cadastrar, corrigir ou revisar a composição têxtil, com uma linha por parte e material, sem repetir material, mesmo sem dizer composição. NÃO use para cadastrar o tecido, acompanhar a produção nem mudar o status da etiqueta.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page notion:notion-create-comment
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.9.0"
  aliases:
    - definir-composicao-da-peca
  related:
    - acompanhar-producao-de-produto-fisico
    - definir-aplicacao-textil
    - definir-tarefa
    - definir-estampa
    - definir-tecido
    - escrever-texto-de-produto
    - identificar-duplicata
    - procurar-fonte-de-dados
---

# Definir composição têxtil

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# Nomes de banco e de parte: o projeto define. Banco vazio: use `procurar-fonte-de-dados` antes de perguntar. Parte vazia: pergunte uma vez e não escolha.
# `Banco de materiais do produto`: uma linha por parte e material de cada produto.
"Banco de materiais do produto": ""
# `Parte canônica`: a parte que as fórmulas do produto leem para a composição principal e o prefixo do SKU.
"Parte canônica": ""
# `Partes de acabamento`: partes que saem da etiqueta quando o tecido delas já está na frente ou no verso. Um exemplo é a gola.
"Partes de acabamento": []
# `Campo da elasticidade` e `Campo da origem da elasticidade`: campos do cadastro de tecidos com o quanto o tecido estica e quem disse. Vazios, procure no banco com `procurar-fonte-de-dados` e, sem achar, proponha.
"Campo da elasticidade": ""
"Campo da origem da elasticidade": ""
# `Campo da construção do tecido`: campo ou relação do cadastro de tecidos que diz se ele é malha ou tecido plano. Vazio, faça o mesmo.
"Campo da construção do tecido": ""
```

## Instruções

### Passo 1

Ache o produto pelo nome e pelas variações de nome, e leia todas as linhas de materiais dele antes de mexer.

Os nomes vêm das instruções do projeto. Com `Banco de materiais do produto` vazio, use `procurar-fonte-de-dados`, dizendo que o banco guarda uma linha por parte e tecido de cada produto.

Uma linha é uma parte do produto num tecido: a frente é um tecido, o forro é outro. O tecido tem a composição e a estampa, e a linha só o liga à parte, sem copiar nada dele. A parte vem da opção do campo Parte: a pessoa diz "estrutura" ou "tampa do bolso", e você usa a opção mais próxima e diz qual usou. Parte que não existe pede o sim da pessoa antes de criar a opção, com o nome e a descrição. Não crie propriedade nova no produto para isso.

Material que o projeto trata como têxtil entra como tecido, cadastrado por `definir-tecido`, mesmo que não seja têxtil de fato, como um plástico holográfico. Material que o projeto não trata como têxtil, pergunte antes de registrar.

```mermaid
flowchart LR
  Q{A parte é?} -->|corpo ou face principal| F[Parte canônica, uma só]
  Q -->|outra face de dupla face| V[A opção de verso]
  Q -->|recorte de outro tecido| P[A opção de recorte, uma linha por tecido]
  Q -->|estampa| E[Fica no tecido, por definir-estampa, não nos materiais]
  Q -->|patch ou bordado| A[Aplicação da variante, 0 a N]
  Q -->|outra parte| O[A opção que existe ou pergunte]
```

### Passo 2

Cada produto tem uma linha só na `Parte canônica`, porque as fórmulas do produto leem a primeira que acham. Com `Parte canônica` vazia, pergunte qual é antes de gravar. Na dupla face, a face que fica para fora no uso principal é a canônica e a outra vai no verso. Pergunte qual é antes de gravar e avise que a sugestão de SKU pode mudar. O SKU já gravado na variante e publicado nos canais não muda por causa da composição.

Produto sem linha na `Parte canônica`, ou com tecido ainda coringa, deixa a sugestão de SKU de todas as variantes dele incompleta, sem o prefixo da fibra. Diga quais produtos estão assim: sem a composição cadastrada, as variantes deles não têm SKU válido para os canais.

A linha aponta para o tecido real em `definir-tecido`. Um tecido genérico, como "100% CO", é coringa: use só quando a pessoa não souber o tecido, e diga que ficou genérico. Um tecido que falta é cadastrado por `definir-tecido` antes da linha.

O título da linha é a parte, o nome atual do produto e o nome curto do tecido, como "frente de Camisa Giz com 100% PES". O nome curto é decisão do projeto por causa do espaço da etiqueta. Quando o produto muda de nome, renomeie as linhas dele na mesma hora.

### Passo 3

Todo tecido ligado ao produto tem a construção, malha ou tecido plano, e a elasticidade gravadas, cada uma no seu campo do cadastro de tecidos.

```mermaid
flowchart LR
  E{O tecido é?} -->|malha, ou tem elastano| P[Leia a ficha e, sem resposta, pergunte se estica e quanto]
  E -->|tecido plano sem elastano| N[Grave que não estica, sem perguntar]
  E -->|construção ou fibras desconhecidas| C[Procure nas fontes e pergunte o que faltar antes]
```

A origem diz se a pessoa informou, se a ficha traz ou se foi deduzida do tecido plano sem elastano. A resposta da pessoa vale mais que a dedução.

Não esticar não prova que o tecido é plano: há malha sem elasticidade, e a construção decide o código fiscal. Quando a resposta contradisser o registro, como um tecido plano sem elastano que estica, grave a resposta, diga a divergência e pergunte se a construção ou as fibras estão certas.

Cada gravação ganha um comentário datado na página do tecido, sem esperar pedido, com o valor anterior e quem informou.

Sem campo para um desses dados, proponha o nome, o banco e as opções, e crie só com o sim da pessoa. Até lá, a resposta fica nesse comentário. Com tecido coringa, ele vai na página do produto.

### Passo 4

Monte a composição da etiqueta de um produto a partir das linhas dele:

- [ ] Um item por tecido distinto, com a composição de fibras dele.
- [ ] O mesmo tecido em cores diferentes conta uma vez.
- [ ] Uma linha de `Partes de acabamento` sai quando o tecido dela já está na frente ou no verso.
- [ ] Dupla face leva uma composição por face. Forro e recorte de tecido próprio entram.

Depois dos tecidos, liste as aplicações da variante que o cadastro marcou para a etiqueta. Com override no cadastro da aplicação, mostre o texto dele. Sem override, diga que vale o texto padrão do projeto, pré-gerado fora desta habilidade, e não o escreva. As não marcadas ficam fora.

A composição que o público lê na etiqueta é texto público e sai sem o nome comercial do material, como `escrever-texto-de-produto`, do `retail`, manda.

O nome da etiqueta de referência é interno e pode levar o nome comercial, que ajuda a identificar o tecido. Não o renomeie para tirar esse nome.

`Partes de acabamento` vazias: pergunte quais partes saem e não presuma uma lista. Mostre a etiqueta montada e as linhas que ficaram de fora, com o motivo.

### Passo 5

Correção que a pessoa pede é gravada, não só comentada. O comentário guarda o histórico quando a pessoa pede, na página do produto, com o que mudou e por quê. Linha sem produto vinculado é apagada só com o sim da pessoa.

Na resposta, dê o link de cada linha criada ou mudada e a decisão que falta.

## Problemas comuns

### Duas faces na parte canônica

Se você gravar as duas faces de um produto dupla face na `Parte canônica`, a composição principal e o SKU leem uma face só, sem aviso.

1. Pergunte qual face fica para fora.
2. A outra vai no verso.

### Composição que falta deixa o SKU sem prefixo

Se você cadastrar o produto e deixar a composição para depois, a sugestão de SKU das variantes sai sem a fibra, começando em hífen, e os canais não conseguem achar a variante.

1. Cadastre a linha da `Parte canônica` assim que o tecido da frente for conhecido.
2. Sem o tecido, diga que as variantes ficam sem SKU válido.
3. Não preencha o prefixo à mão para contornar.

### Produto renomeado com linhas antigas

Se você só comentar que o título da linha ficou com o nome antigo, a etiqueta e a busca continuam com o produto errado.

1. Renomeie as linhas do produto.
2. Procure o nome antigo nas outras linhas e corrija as que pertencem a produtos renomeados.

### Etiqueta que repete tecido

Se você listar uma composição por linha, a etiqueta repete o mesmo tecido no cós, na gola e na frente e não cabe.

1. Agrupe por tecido.
2. Tire as partes de acabamento repetidas.

### Elasticidade perguntada de tecido plano

Se você perguntar se estica de cada produto da lista, a pessoa responde que não várias vezes sobre tecido plano sem elastano.

1. Separe antes as malhas e os tecidos com elastano.
2. Pergunte só desses e grave o resto como deduzido.

### Nome de banco ou de parte inventado

Se você escolher um banco ou uma parte que o projeto não definiu, a linha cai no lugar errado e a fórmula do produto lê outra.

1. Leia os parâmetros nas instruções do projeto.
2. Banco vazio: use `procurar-fonte-de-dados`.
3. Parte vazia: pergunte uma vez.
4. Não escolha.

### Referência renomeada para tirar o nome comercial

Se você tratar o nome da etiqueta de referência como texto público, duas referências de tecidos diferentes ficam com o mesmo nome e a pessoa não sabe qual é qual.

1. Mantenha o nome do tecido na referência.
2. Tire o nome comercial só da composição que o público lê.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### A calça dupla face é 100% viscose de um lado e linho do outro

As linhas eram frente em 100% CV, frente em linho, cós e tornozeleira em linho. Perguntei qual face fica para fora e avisei do SKU. A etiqueta: 55% algodão, 30% viscose e 15% linho, e 100% viscose. Cós e tornozeleira ficaram de fora porque repetem o linho.

### O colete é algodão com dois tecidos de recorte

frente em um tecido de 100% CO, uma linha de recorte em uma malha e outra em outra malha. A etiqueta leva os três tecidos.

### A jaqueta de tricoline estica?

A tricoline é tecido plano e a composição dela é 100% algodão. Gravei que não estica, com a origem deduzida, e comentei na página do tecido. Não perguntei nada.

## Casos-limite

- A pessoa não sabe as porcentagens de uma malha: registre o tecido com as fibras, sem inventar o percentual, e guarde no comentário de onde virá a inferência.
- A estampa é do tecido, não dos materiais do produto: outra estampa é outro tecido, cadastrado por `definir-tecido`, e a linha do produto troca para ele. Recorte não é aplicação.
- A aplicação é da variante, cadastrada por `definir-aplicacao-textil`, não do produto nem do tecido: ela vai por cima do tecido e muda de uma variante para outra. A mesma peça pode ter uma variante com aplicação e outra sem, então a propriedade é opcional e aceita de 0 a N registros. Ela não é tecido e não vira linha de materiais. Se vai na etiqueta, o cadastro dela diz.
- A pessoa usa um apelido para o tecido: confira o nome no banco de tecidos antes de ligar a linha.
- O banco está vazio nas instruções do projeto: use `procurar-fonte-de-dados`. Parte vazia: pergunte uma vez.

## Pegadinhas

- "Composição" tem três sentidos perto um do outro. Os materiais do produto são as partes, cada uma num material. A composição de fibras é o que cada tecido é feito. A composição têxtil é o texto da etiqueta, montado a partir dos dois.
- As fórmulas do produto pegam a primeira linha da `Parte canônica`. Duas linhas ali dão um SKU que depende da ordem.
- A composição parece só um texto de etiqueta. Ela alimenta o prefixo da sugestão de SKU, e uma variante de produto sem composição fica sem SKU válido.
- O banco pode exigir uma linha na `Parte canônica`. Uma frente toda em recortes leva um tecido na canônica e os outros nos recortes.
- Elastano aparece como PUE nas linhas de fibra.
- Um tecido coringa serve a muitos produtos e não guarda a elasticidade de um só. Quando um deles estica e os outros não, ele precisa de um tecido próprio, por `definir-tecido`.
- Duas malhas parecidas do mesmo fornecedor podem ter os nomes trocados pela pessoa. A ficha técnica decide.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
