---
name: revisar-financas
description: Use essa habilidade sempre que for ver o caixa, o lucro, a DRE, a receita bruta ou o faturamento de um período, o fluxo de caixa, o diagnóstico, a auditoria ou o preço de venda, mesmo sem dizer revisar. NÃO use para registrar a venda ou o gasto, mover o estoque, planejar o mês, nem projetar o caixa das feiras.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.5.1"
  related:
    - definir-lancamento-financeiro
    - definir-planejamento-financeiro
    - gerenciar-estoque
  models:
    - dre-simplificada
    - fluxo-de-caixa
---

# Revisar finanças

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Moeda` é a moeda das tabelas.
"Moeda": "BRL"
# `Habilidade de projeção de caixa` vazia quer dizer que a projeção do caixa fica fora desta habilidade.
"Habilidade de projeção de caixa": ""
# `Apelidos de intervalo` dá nome a intervalos que se repetem, e o negócio pode acrescentar os próprios, como quinzena ou temporada.
"Apelidos de intervalo":
  "semana": "do Início da semana ao dia anterior da semana seguinte"
  "mês": "do dia 1 ao último dia do mês"
# `Início da semana` é o dia em que a semana começa.
"Início da semana": "segunda-feira"
# `Nome do ponto de contato` é como o negócio chama o ponto de contato que se pode recortar, como evento, show ou pop-up.
"Nome do ponto de contato": "ponto de contato"
```
## Instruções

### Passo 1

Ler o caixa, o lucro ou prejuízo, a DRE, o fluxo de caixa, o diagnóstico, a auditoria ou o preço a partir do que já está lançado é esta habilidade. A pessoa informa o data source na execução. Sem essa indicação, use as listas do mapeamento de dados do projeto. Se ele não estiver no workspace conectado, pare. Não use a fonte de outro workspace. Não grave lançamento aqui.

```mermaid
flowchart LR
  Q{O pedido é?} -->|caixa, DRE, fluxo, diagnóstico ou auditoria| A[Lê aqui]
  Q -->|preço| A
  Q -->|registrar venda ou gasto| L[definir-lancamento-financeiro]
  Q -->|estoque| E[gerenciar-estoque]
  Q -->|mês à frente| P[definir-planejamento-financeiro]
  Q -->|projeção do caixa| C[Habilidade de projeção de caixa]
```

### Passo 2

O intervalo e o recorte são escolha de cada pedido, não do negócio. O intervalo é qualquer par de datas, ou um apelido de `Apelidos de intervalo`, que vira datas. O recorte é o negócio inteiro ou um `Nome do ponto de contato`.

```mermaid
flowchart LR
  P{O pedido diz?} -->|datas ou apelido| U[Use esse intervalo]
  P -->|ponto de contato| C[Use o intervalo do ponto]
  P -->|nada| Q[Pergunte o intervalo e ofereça os apelidos]
```

Pergunte antes de ler a fonte. A saída começa pelo intervalo em datas, com o dia da semana de cada uma. O mês dividido por semana traz uma coluna por semana, a partir do `Início da semana`, e o total do mês.

O recorte por ponto de contato lê só os lançamentos que a fonte liga a ele. Sem essa ligação, diga que não consegue recortar. Não estime o resultado do ponto.

A leitura usa o que a fonte já tem. Não refaça os controles do zero e não invente venda, gasto, saldo ou margem. Dado que falta para a conta: pare e peça. A resposta começa por tabelas de entradas, saídas, saldos, resultados ou estoque, na `Moeda`. Depois vêm resumo curto, alertas e orientações práticas.

### Passo 3

Leia o modelo de saída `dre-simplificada` quando for gerar a saída.

### Passo 4

Leia o modelo de saída `fluxo-de-caixa` quando for gerar a saída.

### Passo 5

Diagnóstico, consultoria e auditoria saem quando a pessoa pede, e só com dado suficiente. A auditoria tem três partes: situação do negócio, problemas identificados e recomendações práticas. Cada problema diz qual é, por que é risco, qual impacto financeiro pode ocorrer e qual ação prática tomar. Sem dado suficiente, diga o que falta. Não preencha as três partes com estimativa.

### Passo 6

Preço de venda lê custos e despesas já lançados. Mostre margem, risco de prejuízo, pontos de atenção e sugestão de ajuste. Sugestão de preço pede a margem desejada. Sem ela, pergunte. Não invente a margem nem o custo. Explique como o preço se formou, o impacto no lucro e o cuidado na prática.

### Passo 7

Receita bruta de um período, como a que um cadastro, um edital ou um simulador pede, é a soma do valor das vendas com data no período, sem o frete, na lista de vendas do mapeamento. Calcule antes de perguntar: a lista já responde.

Diga o período em datas, quantas vendas entraram, o total e o repasse a terceiros à parte. Avise que a venda fora do registro, como a de uma plataforma ainda não conciliada, não entra na soma.

## Problemas comuns

### Número que a fonte não tem

Se você completar caixa, margem ou preço com um número que ninguém lançou, o diagnóstico nasce falso.

1. Leia a fonte.
2. Se faltar o dado da conta, peça.
3. Não invente venda, gasto, saldo, margem nem custo.

### Auditoria sem lastro

Se você escrever as três partes da auditoria sem dado suficiente, a recomendação não tem de onde sair.

1. Diga o que falta.
2. Não preencha situação, problemas e recomendações com estimativa.
3. Com dado suficiente, cada problema traz o risco, o impacto e a ação.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### como está o caixa?

Li o que já estava lançado. A tabela trouxe entradas, saídas e saldo, na `Moeda`. Depois vieram o resumo, o alerta e a orientação. Não gravei lançamento.

### monte a DRE e o fluxo do ano

A DRE saiu no modelo, com meses e total anual. O fluxo saiu no modelo, com saldo inicial, recebimentos, pagamentos, resultado do mês e saldo final acumulado. Célula sem fonte ficou vazia.

### faz o resultado financeiro pra mim

O pedido não disse o intervalo nem o ponto de contato. Perguntei qual intervalo, oferecendo a semana e o mês, antes de ler a fonte.

### qual foi o resultado da semana passada?

A semana virou as datas de segunda-feira, 19/10/2026, a domingo, 25/10/2026, e a saída começou por elas. Não perguntei o intervalo, porque o pedido já disse.

### qual foi o resultado do evento de sábado?

O ponto de contato do projeto se chama evento. Li só os lançamentos ligados a esse evento, no intervalo dele, sem perguntar o intervalo.

### sugira o preço desta peça

Não havia margem desejada. Perguntei. Não inventei o custo.

## Casos-limite

- A fonte não está no workspace conectado: pare. Não use a fonte de outro workspace.
- Registrar venda ou gasto: `definir-lancamento-financeiro`. A lista de estoque: `gerenciar-estoque`. Mês à frente: `definir-planejamento-financeiro`. Projeção do caixa: a `Habilidade de projeção de caixa`, quando as instruções do projeto a indicarem.
- Sem dado para a margem: não calcule. Sem margem desejada: pergunte antes de sugerir o preço.
- Auditoria sem dado suficiente: diga o que falta. Não estime as três partes.
- Pedido sem intervalo e sem ponto de contato: pergunte o intervalo e ofereça os apelidos.
- Apelido que não está em `Apelidos de intervalo`: pergunte as datas. Não invente o intervalo.
- Semana que atravessa a virada do mês, no mês dividido por semana: ela entra inteira no mês em que começa, e a coluna diz as duas datas.
- Ponto de contato sem lançamentos ligados na fonte: diga que não consegue recortar. Não estime.

## Pegadinhas

- O faturamento que um formulário pede parece um dado só da pessoa. Ele sai da lista de vendas, e a pessoa só confirma o que falta no registro.
- DRE simplificada parece outra conta. O modelo é a estrutura com meses e total anual. A explicação é que fica simples.
- A projeção do caixa parece este fluxo. Ela segue a `Habilidade de projeção de caixa`, quando as instruções do projeto a indicarem.
- Preço parece sair do custo sozinho. Sem a margem desejada, pergunte. Não invente.
- O mês parece o intervalo de sempre. Sem intervalo e sem ponto de contato no pedido, pergunte.
- A data do ponto de contato parece pedir pergunta. O intervalo é o do próprio ponto, a não ser que a pessoa peça outro.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
