---
name: definir-planejamento-financeiro
description: Use essa habilidade sempre que for montar ou rever o planejamento financeiro do mês, mesmo sem dizer planejar. NÃO use para registrar a venda ou o gasto, montar a DRE, mover o estoque, nem projetar o caixa das feiras.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - definir-lancamento-financeiro
    - gerenciar-estoque
    - revisar-financas
---

# Definir planejamento financeiro

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Moeda` é a moeda das tabelas.
"Moeda": "BRL"
# `Habilidade de projeção de caixa` vazia quer dizer que a projeção do caixa fica fora desta habilidade.
"Habilidade de projeção de caixa": ""
```
## Instruções

As habilidades do plugin `retail` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Montar ou rever o planejamento financeiro de um mês é esta habilidade. A pessoa informa o data source na execução. Sem essa indicação, use as listas do mapeamento de dados do projeto. Se ele não estiver no workspace conectado, pare. Não use a fonte de outro workspace. Não grave lançamento aqui.

```mermaid
flowchart LR
  Q{O pedido é?} -->|planejar o mês| A[Planeja aqui]
  Q -->|registrar venda ou gasto| L[definir-lancamento-financeiro]
  Q -->|DRE ou fluxo do ocorrido| R[revisar-financas]
  Q -->|estoque| E[gerenciar-estoque]
  Q -->|projeção do caixa| C[Habilidade de projeção de caixa]
```

### Passo 2

O plano traz previsão de vendas, previsão de gastos, meta de lucro, controle de caixa e ações práticas. A base é o que a fonte já tem. Previsão ou meta que a pessoa não disse: pergunte. Não invente a venda do mês, o gasto do mês nem a meta. Não apague o histórico. A resposta começa por tabelas, na `Moeda`. Depois vêm resumo curto, alertas e orientações.

## Problemas comuns

### Meta inventada

Se você escolher a meta de lucro ou a previsão de vendas que a pessoa não disse, o plano deixa de ser o dela.

1. Use o que a fonte já tem como base.
2. Peça a previsão e a meta que faltarem.
3. Não invente venda, gasto nem meta do mês.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### planeje o mês que vem

Li o que já estava lançado. Faltava a meta de lucro. Perguntei. Não inventei a previsão de vendas.

## Casos-limite

- A fonte não está no workspace conectado: pare. Não use a fonte de outro workspace.
- Registrar venda ou gasto: `definir-lancamento-financeiro`. DRE ou fluxo do que já ocorreu: `revisar-financas`. A lista de estoque: `gerenciar-estoque`. Projeção do caixa: a `Habilidade de projeção de caixa`, quando as instruções do projeto a indicarem.
- Previsão ou meta ausente: pergunte. Não grave lançamento neste plano.

## Pegadinhas

- Planejar o mês parece projetar o caixa. A projeção segue a `Habilidade de projeção de caixa`, quando as instruções do projeto a indicarem.
- O histórico da conversa parece base suficiente. A base é a fonte. O que a pessoa não previu, pergunte.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
