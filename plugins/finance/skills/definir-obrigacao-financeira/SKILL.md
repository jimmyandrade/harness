---
name: definir-obrigacao-financeira
description: Use essa habilidade sempre que for cadastrar, revisar ou mudar a situação de um contrato ou dívida que gera cobranças, como plano, consórcio, cartão ou empréstimo. NÃO use para lançar cada fatura ou pagamento, nem para triar a caixa de e-mail.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page notion:notion-create-comment
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.6.0"
  related:
    - lancar-despesa-pessoal
    - procurar-data-significativa
    - lancar-despesa-da-empresa
    - organizar-emails
    - evoluir-habilidade
---

# Definir obrigação financeira

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Moeda": "BRL"
"Situações":
  - "Em dia"
  - "Em atraso"
  - "Em negociação"
  - "Adiada"
  - "A verificar"
  - "Quitada"
# `Agendas por contexto` liga cada contexto à agenda que recebe os lembretes dele.
"Agendas por contexto": []
"Antecedência do lembrete": "1 dia"
"Modo de aprendizado": "perguntar"
```
## Instruções

As habilidades do plugin `calendar` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Obrigação é o compromisso que gera cobranças ao longo do tempo: plano, consórcio, cartão, empréstimo, conta recorrente ou dívida. Cada fatura, parcela ou pagamento dela é uma despesa e fica com `lancar-despesa-pessoal`, ou com `lancar-despesa-da-empresa` quando a obrigação é da empresa. Uma obrigação pode existir sem despesa, como a dívida que ainda não está sendo paga, e uma compra avulsa é despesa sem obrigação.

```mermaid
flowchart LR
  Q{O pedido é?} -->|contrato ou dívida| A[Define aqui]
  Q -->|fatura ou pagamento pessoal| P[lancar-despesa-pessoal]
  Q -->|fatura ou pagamento da empresa| E[lancar-despesa-da-empresa]
  Q -->|triar e-mails de cobrança| O[organizar-emails]
```

### Passo 2

A pessoa informa o data source na execução. Sem essa indicação, use a lista de obrigações do mapeamento de dados do projeto, com os nomes de propriedade dele. Se a lista não estiver no workspace conectado, pare. Não use a lista de outro workspace. Busque a obrigação pelo credor, pelo contrato e pelos remetentes antes de criar. Um credor pode ter mais de uma obrigação.

### Passo 3

Grave credor, tipo, contexto, situação, dia de vencimento, valor da parcela ou da fatura, parcelas pagas e total, remetentes das cobranças e as empresas de cobrança que falam em nome do credor. O contexto vem da finalidade original, não do remetente nem da conta que recebeu o e-mail. Uma separação financeira posterior não muda a finalidade de uma dívida antiga.

A situação é uma das `Situações`. Uma obrigação `Adiada` ou `A verificar` leva a próxima ação e a data de revisão, para continuar no radar. Quando a pessoa amarra a revisão a uma condição, como "quando houver renda", grave a condição na próxima ação e deixe a data vazia. O histórico fica nos comentários da página, não no corpo.

### Passo 4

A situação sai de evidência. Um comprovante quita só o que descreve. Recibo do pagador num boleto não é quitação. Oferta de negociação não é acordo, e o assunto "seu CPF foi notificado" não prova medida formal: leia o corpo. Cobrança enviada por empresa de cobrança não confirma a dívida nem o valor; marque `A verificar` e indique o canal oficial do credor, sem usar os links nem os boletos da mensagem. Fatura de cartão no rotativo pode ter pagamento mínimo igual ao total e parcelamento automático, que o e-mail não confirma.

```mermaid
flowchart LR
  E{Evidência?} -->|comprovante do item| D[Em dia]
  E -->|vencimento passou sem comprovante| T[Em atraso]
  E -->|empresa de cobrança ou valor ausente| V[A verificar]
  E -->|pessoa decidiu esperar| A[Adiada com data de revisão]
  E -->|acordo contratado| N[Em negociação]
```

### Passo 5

Antes de recomendar ou lançar o pagamento de um tributo ou de uma dívida em atraso, pergunte à pessoa como ela pretende pagar: à vista, parcelado e em quantas parcelas, ou só uma parte agora. O total atualizado não é o que ela vai pagar de uma vez.

Depois, pesquise se há perdão, anistia, desconto ou programa de renegociação do governo vigente para aquele tributo ou credor. Traga a data de corte, quem entra, o que fica de fora, a data em que o benefício passa a valer e a condição para mantê-lo.

Cite a fonte oficial, como o portal do órgão ou a lei publicada. Blog e escritório de contabilidade orientam, mas não confirmam: diga o que não foi confirmado e onde a pessoa verifica antes de decidir. Um benefício que só vale a partir de uma data futura muda o que compensa pagar agora, então mostre as duas opções e deixe a decisão com a pessoa.

### Passo 6

Quando o contrato leva o vencimento de fim de semana ou feriado para o próximo dia útil, ajuste a data de cada fatura. Confira os feriados nacionais e os da cidade de pagamento por `procurar-data-significativa`, e confirme na fonte legal: um feriado pode estar registrado na lista só como data comemorativa.

Toda fatura vencida ou a vencer citada na resposta traz o vencimento e o valor. Sem o valor, diga que falta e onde a pessoa o encontra: o app ou o site do credor. Um PDF protegido por senha não fornece o valor.

### Passo 7

Lembrete de vencimento vai para a agenda do contexto em `Agendas por contexto`, com `Antecedência do lembrete`, como evento privado e sem valor na descrição. Sem agenda para o contexto, pergunte. Não use a agenda de outro contexto.

### Passo 8

Confira a página salva. Entregue a obrigação, a situação, o próximo vencimento com o valor e as pendências. Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Dívida tratada como despesa

Se você lançar uma dívida que ainda não está sendo paga como despesa sem valor nem data, os relatórios de gasto ficam errados.

1. Cadastre a dívida como obrigação.
2. Deixe a despesa para quando houver fatura ou pagamento.

### Cobrança de terceiro aceita

Se você registrar o valor de uma empresa de cobrança como dívida confirmada, a obrigação nasce com um número que o credor não confirmou.

1. Marque `A verificar`.
2. Indique o canal oficial do credor.
3. Não use os links nem os boletos da mensagem.

### Pagamento presumido à vista

Se você apresentar o total atualizado de uma dívida em atraso como o valor a pagar, a pessoa decide sem saber que existe parcelamento, perdão ou desconto.

1. Pergunte como ela pretende pagar.
2. Pesquise o perdão, a anistia ou o programa de renegociação vigente.
3. Cite a fonte oficial e diga o que não foi confirmado.

### Fatura sem valor

Se você avisar de uma fatura vencida sem o valor, a pessoa não consegue decidir o que fazer.

1. Diga o vencimento e o valor.
2. Sem o valor, diga que falta e onde encontrá-lo.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o consórcio do carro é pessoal; a parcela 77 de 100 vence dia 20

Cadastrei o consórcio como obrigação pessoal, em dia, com 100 parcelas. A fatura da parcela 77 seguiu para `lancar-despesa-pessoal`, com vencimento e valor.

### a dívida do banco está no backlog, não vou negociar agora

Cadastrei a dívida como `Adiada`, com a próxima ação e a data de revisão. As ofertas de negociação não mudam a situação.

### chegou uma notificação de dívida do plano de saúde por uma empresa de cobrança, sem valor

Cadastrei como `A verificar`, com a empresa de cobrança entre os remetentes. Indiquei o app e o site oficiais do plano. Não usei o link do e-mail.

### o imposto do MEI está atrasado em vários anos e o total passa de cinco mil reais

Perguntei como a pessoa pretende pagar e pesquisei o perdão e o parcelamento vigentes. Citei o portal da Receita Federal, marquei como não confirmado o que só aparecia em blog e deixei a decisão com ela.

## Casos-limite

- A pessoa já disse como vai pagar: não pergunte de novo, pesquise o benefício e use a resposta dela.
- O credor tem cartão e empréstimo: duas obrigações.
- A obrigação muda de situação: atualize a situação e registre o motivo nos comentários.
- A pessoa não sabe o total de parcelas: grave o que a evidência mostra e deixe o resto pendente.

## Pegadinhas

- O total atualizado parece a conta a pagar. Quem parcela ou espera um perdão paga outro valor.
- Pagamento mínimo parece sempre menor que o total. No rotativo, o mínimo pode ser o total.
- "Recibo do pagador" no boleto parece comprovante. É só a parte destacável do boleto.
- Empresa de cobrança parece o credor. Ela fala em nome dele, mas não confirma o saldo.
- O e-mail chega na caixa pessoal e parece obrigação pessoal. O contexto vem da finalidade.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
