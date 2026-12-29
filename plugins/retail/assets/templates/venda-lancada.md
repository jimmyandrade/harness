---
name: venda-lancada
description: Formato da resposta depois de lançar, completar, corrigir ou conciliar uma venda, ou de marcar unidades como vendidas, com o link de cada venda, unidade, variante e produto.
metadata:
  version: "0.1.1"
---

## Contexto

Use este modelo para responder à pessoa depois de lançar, completar, corrigir ou conciliar uma venda, ou de marcar unidades como vendidas. As habilidades `lancar-venda` e `conciliar-venda` leem este modelo quando geram a saída.

## Formato

- **Venda:** <link da venda, com a data real e o valor pago>
- **O que mudou:** <campos preenchidos, corrigidos ou conciliados, com a fonte de cada um>
- **Unidades:** <link de cada unidade vendida, com o link da variante dela>
- **Produto:** <link de cada produto>
- **Pendências:** <o que ficou aberto, como o tamanho sem fonte, a nota que falta ou a pergunta à pessoa>

## Estilo

Uma resposta por venda, na ordem em que foram lançadas. Também quando só marcou unidades como vendidas, a resposta traz o link de cada unidade, da variante de cada unidade e do produto. Com `Banco de unidades` vazio, sai a linha das unidades e ficam a venda e o produto. Cada link segue `escrever-link`, do plugin `voice`. A linha sem conteúdo sai. Unidade marcada como vendida sem venda vinculada vai em pendências, com a pergunta, e a venda não é criada.
