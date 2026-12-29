---
name: conciliar-venda
description: Use essa habilidade sempre que a mesma venda chegar por mais de uma fonte, como o pedido da loja on-line lançado depois da venda real, o comprovante e o relato, ou quando os valores dessas fontes divergirem, mesmo sem dizer conciliar. NÃO use para cadastrar uma venda nova, conciliar a liberação ou o extrato do meio de pagamento, nem só saber se a venda existe.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-update-page notion:notion-create-comment
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.2.0"
  aliases:
    - conciliar-pedido-da-loja
  models:
    - venda-lancada
  related:
    - lancar-venda
    - procurar-venda
    - conciliar-recebimento
    - evoluir-habilidade
---

# Conciliar venda

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Banco de vendas` é o mesmo de `lancar-venda`: sem valor aqui nem na `Global`, vale o da entrada dela. Os nomes das propriedades vêm do mapeamento de dados do projeto.
"Banco de vendas": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `finance` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Juntar a mesma venda vinda de várias fontes é esta habilidade. Fonte é a loja on-line, o comprovante, o relato da pessoa ou qualquer outro registro da mesma venda. Cadastrar, completar ou corrigir a venda fica com `lancar-venda`.

```mermaid
flowchart LR
  Q{O pedido é?} -->|outra fonte da mesma venda| A[Concilia aqui]
  Q -->|venda nova, completar ou corrigir| L[lancar-venda]
  Q -->|liberação ou extrato| R[conciliar-recebimento]
  Q -->|saber se a venda existe| P[procurar-venda]
```

### Passo 2

Quando o pedido da loja on-line é lançamento retroativo de uma venda que já ocorreu, siga `procurar-venda` para achar a venda original pela data real, pelo cliente e pelas unidades. Vincule o pedido nessa página. Não crie outra. Sem a venda original, pare e pergunte.

A data da loja fica no campo de lançamento na loja. Pedido, ID da confirmação e link do pedido entram para conciliar com o canal. Data real, meio de pagamento, valor e contexto permanecem. Contexto é cliente, unidades, conjunto, ponto de contato, local e forma de entrega. O meio e o valor do lançamento tardio não substituem os da venda real.

Pedido, ID da confirmação e ID da transação são três dados separados. O número do pedido não confirma a venda nem identifica a transação.

### Passo 3

Concilie a loja on-line, o comprovante, o relato e qualquer outra fonte da mesma venda, por campo. O valor recebido segue `conciliar-recebimento`. O valor com frete pode vir da loja. O valor inferido vem das peças.

Fonte que diverge: mostre o diff por campo antes de alterar o valor ambíguo, com o valor atual, o proposto e a fonte de cada um. A pessoa confirma qual valor e qual fonte são canônicos naquele campo. Essa confirmação não vale para os outros campos. Não escolha uma fonte para todos os campos.

### Passo 4

Antes de alterar, comente na página da venda o que mudou, por que mudou, qual fonte foi usada e quando a alteração aconteceu. O chat não substitui o comentário. Completar um campo vazio não exige esse comentário.

Propriedade que não existe: sugira e espere o sim. Não crie.

### Passo 5

Leia o modelo de saída `venda-lancada` quando for gerar a saída.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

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

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### O pedido foi lançado retroativamente na loja. Preserve a data real da venda.

A data real ficou na data e hora da venda. A data da loja ficou no lançamento na loja. O meio de pagamento real não foi trocado.

### Concilie esta venda. Os valores divergem entre as fontes.

Mostrei o diff por campo, inclusive da outra fonte. A pessoa confirmou o valor e a fonte canônicos de cada campo. Não usei uma fonte para a venda inteira.

## Casos-limite

- Lançamento retroativo sem a venda original na lista: pare e pergunte. Não crie uma segunda venda a partir do pedido tardio.
- Há outra fonte da mesma venda: ela entra no diff do campo em que diverge. O canônico daquele campo não vale para os outros.
- Taxa, repasse ou diferença sem explicação: não grave como desconto. Mostre o diff e pergunte.
- Entrada no extrato sem venda ou liberação a conciliar: `conciliar-recebimento`.

## Pegadinhas

- O pedido tardio na loja parece uma venda nova. Ele vincula a venda original. Data, pagamento, valor e contexto reais permanecem.
- O número do pedido parece identificar a transação. Pedido, confirmação e transação são três dados, e só a transação liga a venda ao meio de pagamento.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
