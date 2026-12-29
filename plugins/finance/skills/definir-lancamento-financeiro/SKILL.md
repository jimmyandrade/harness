---
name: definir-lancamento-financeiro
description: Use essa habilidade sempre que chegar uma venda, um gasto ou outra movimentação financeira de dinheiro em frase simples ou numa lista de transações, como um extrato, mesmo sem dizer lançamento financeiro. NÃO use para montar a DRE, o fluxo de caixa, o preço, o planejamento do mês, cadastrar o bem durável, nem projetar o caixa. NÃO confunda com lançamento musical ou de produto.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.7.0"
  aliases:
    - definir-lancamento
  related:
    - definir-ativo-imobilizado
    - definir-obrigacao-financeira
    - definir-planejamento-financeiro
    - gerenciar-estoque
    - lancar-despesa-da-empresa
    - lancar-despesa-pessoal
    - lancar-venda
    - registrar-aporte-ou-retirada
    - revisar-financas
    - escrever-valor-monetario
---

# Definir lançamento financeiro

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Moeda` é a moeda das contas e das respostas.
"Moeda": "BRL"
# `Moedas estrangeiras` lista as outras moedas em que a empresa paga, como o serviço de tecnologia cobrado em dólar.
"Moedas estrangeiras": []
# `Habilidade de venda` e `Habilidade de projeção de caixa` vazias quer dizer que a venda e a projeção do caixa ficam fora desta habilidade.
"Habilidade de venda": ""
# `Habilidade de venda` e `Habilidade de projeção de caixa` vazias quer dizer que a venda e a projeção do caixa ficam fora desta habilidade.
"Habilidade de projeção de caixa": ""
"Classes do gasto":
  Custos:
    - mercadorias para revenda
    - matéria-prima
    - frete de compra
    - embalagens
  "Despesas comerciais":
    - comissões de venda
    - marketing
    - propaganda
    - taxas de cartão
    - taxas de marketplace
    - impostos sobre vendas
  "Despesas operacionais":
    - encargos trabalhistas
    - aluguel
    - internet
    - telefone
    - salários administrativos
    - contador
    - energia
    - material de escritório
  "Despesas financeiras":
    - juros
    - multas
    - tarifas bancárias
    - empréstimos
    - financiamentos
```
## Instruções

As habilidades do plugin `retail` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Interpretar uma venda, um gasto ou outra movimentação de dinheiro em frase simples ou numa lista de transações, e encaminhar o que não é esse lançamento, é esta habilidade. A pessoa informa o data source na execução. Se ele não estiver no workspace conectado, pare. Não use a fonte de outro workspace.

Uma lista de transações segue o Passo 6, e cada linha dela passa pelos Passos 1 a 5.

```mermaid
flowchart LR
  T{O que chegou?} -->|gasto da empresa| D[lancar-despesa-da-empresa]
  T -->|venda| V[Habilidade de venda]
  T -->|pessoal| P[lancar-despesa-pessoal]
  T -->|aporte, empréstimo de pessoa, devolução ou retirada| A[registrar-aporte-ou-retirada]
  T -->|falta dado| Q[Pergunte e não grave]
  T -->|estoque| E[gerenciar-estoque]
  T -->|DRE, fluxo ou preço| R[revisar-financas]
  T -->|planejamento do mês| M[definir-planejamento-financeiro]
  T -->|projeção do caixa| C[Habilidade de projeção de caixa]
  T -->|bem durável| I[definir-ativo-imobilizado]
```

### Passo 2

Sem dizer se é da empresa ou pessoal, se é venda ou gasto, ou a forma de recebimento ou pagamento, pergunte. Parcelado sem o número de parcelas ou o valor de cada uma: pergunte. Não grave ainda. Não invente esses dados. Gasto numa moeda de `Moedas estrangeiras`: grave o valor na moeda original, o câmbio, a data e a fonte do câmbio, e o valor convertido na `Moeda`. O câmbio sai do comprovante ou da fatura, que no cartão já traz o valor convertido com as taxas. Sem o câmbio, pergunte. Não invente o câmbio. Moeda fora da `Moeda` e de `Moedas estrangeiras`: pergunte antes de gravar.

### Passo 3

Pessoal fica fora da fonte da empresa e segue `lancar-despesa-pessoal`. Gasto da empresa segue `lancar-despesa-da-empresa`. Não crie uma segunda página. Venda segue a `Habilidade de venda`, quando as instruções do projeto a indicarem. Sem ela, diga que a venda fica fora desta habilidade e não grave. Não use a lista de despesas e investimentos para venda. Não invente a fonte.

Aporte, empréstimo de pessoa, devolução e retirada seguem `registrar-aporte-ou-retirada`, que chama o agente `contabilidade` e leva o parecer à pessoa antes de gravar.

Qualquer outra entrada ou saída que não é venda nem gasto, e que nenhuma habilidade cobre, vai direto ao agente `contabilidade`. O parecer vai à pessoa antes de qualquer gravação, e a fonte sem lugar para o movimento não ganha estrutura nova: diga a limitação e não grave.

### Passo 4

Classifique o gasto numa classe de `Classes do gasto`. Se a fonte não tiver essa classe, pergunte. Não crie a categoria. Empréstimos e financiamentos ficam em despesas financeiras.

### Passo 5

Não apague lançamento anterior. Não refaça saldo, vendas, despesas nem resultado a partir da conversa. Leia o que a fonte já tem, some este lançamento e atualize saldo de caixa, total de vendas, total de despesas e resultado acumulado. A resposta começa pela tabela de entradas, saídas e saldo, na `Moeda`. Depois vêm resumo curto, alerta e orientação.

### Passo 6

Uma lista de transações, como o extrato ou as atividades de um meio de pagamento, é percorrida linha a linha. A pessoa informa o período e de onde ler. Sem isso, pergunte. Leia a lista inteira antes de gravar.

Classifique cada linha pelo que a evidência mostra, não pelo sinal do valor, e encaminhe pelo Passo 1:

```mermaid
flowchart LR
  L{Que linha é?} -->|entrada de venda| V[Habilidade de venda]
  L -->|saída da empresa| D[lancar-despesa-da-empresa]
  L -->|saída pessoal| P[lancar-despesa-pessoal]
  L -->|tarifa ou taxa do meio de pagamento| T[Gasto da empresa, em despesas comerciais ou financeiras]
  L -->|transferência entre contas do titular| N[Não é receita nem gasto: não grave]
  L -->|transação não aprovada| X[Fica fora: rejeitada, cancelada ou devolvida]
  L -->|aporte, empréstimo de pessoa, devolução ou retirada| A[registrar-aporte-ou-retirada]
  L -->|empréstimo, entrada ou parcela| E[Pergunta: da empresa ou pessoal]
  L -->|entrada e saída parecida logo depois| S[Pergunta: pode ser saque no cartão de crédito]
  L -->|liberação sem venda, estorno, rendimento ou dúvida| Q[Pergunta]
```

Só a transação aprovada conta. Uma tentativa rejeitada ou cancelada não é gasto nem venda, mesmo repetida várias vezes no mesmo minuto, e fica fora da contagem de valores.

O par de uma entrada e de uma saída de valor próximo, feitas em minutos, segue a regra do saque com cartão de crédito de `lancar-venda`: a entrada não é venda até a pessoa responder.

A parcela de um contrato de empréstimo, depois da resposta, segue `definir-obrigacao-financeira`.

Cada habilidade dona busca antes de criar, então uma linha que já tem lançamento não vira outro, e rodar a mesma lista de novo não duplica. Não grave pela conversa.

Compare a data e a hora no fuso da conta de origem. A fonte pode guardar o horário em UTC, e um lançamento do fim do dia cai no dia seguinte quando o fuso não é convertido.

As linhas que pedem pergunta vão juntas numa só, com a linha, o valor, a data e as opções. As outras seguem sem esperar a resposta, e as da pergunta não são gravadas até ela chegar.

A resposta começa pela tabela do Passo 5 e traz a contagem por destino: lançadas, já existentes, fora dos registros e à espera de resposta.

## Problemas comuns

### Aporte respondido de memória

Se você responder a natureza do aporte ou da retirada de memória, ou mandar a pessoa perguntar ao contador, o parecer sai sem a conferência do agente e a pessoa faz o trabalho dele.

1. Siga `registrar-aporte-ou-retirada`, que chama o agente `contabilidade` antes de responder.
2. Leve o parecer dele à pessoa, com o que ele não conseguiu confirmar.
3. Não grave antes da decisão da pessoa.

### Lista tratada como uma frase

Se você pedir uma pergunta por linha ou gravar a lista inteira sem classificar, a pessoa responde dezenas de vezes ou a transferência entre contas vira despesa.

1. Classifique cada linha antes de gravar, pelo Passo 6.
2. Deixe de fora a transação não aprovada e compare as datas no fuso da conta.
3. Junte o que depende de resposta numa pergunta só.
4. Grave o que está claro e entregue a contagem por destino.

### Venda gravada como despesa

Se você lançar a venda na lista de despesas e investimentos, a saída vira entrada.

1. Siga a `Habilidade de venda`, quando houver.
2. Não use a lista de despesas e investimentos para venda.
3. Não invente a fonte.

### Lançamento com buraco

Se você gravar sem empresa ou pessoal, sem venda ou gasto, ou sem a forma, o lançamento nasce incompleto.

1. Pergunte o que falta.
2. Parcelado sem parcelas ou sem valor de cada uma: pergunte.
3. Não grave ainda. Não invente.

### Controle refeito do zero

Se você recalcular o caixa só com a conversa, ou apagar o que já estava lançado, o histórico some.

1. Leia o que a fonte já tem.
2. Some só este lançamento.
3. Não apague lançamento anterior.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Venda da empresa de R$ 200,00 recebida na hora

A venda seguiu a habilidade de venda. Não gravei na lista de despesas e investimentos.

### Gasto da empresa de R$ 80,00 pago na hora

Era gasto da empresa, pago na hora. Classifiquei e segui `lancar-despesa-da-empresa`. Não apaguei o que já estava lançado.

### Gasto da empresa de R$ 300,00 parcelado

Faltavam as parcelas e o valor de cada uma. Perguntei. Não gravei.

### paguei o aluguel de casa

Era pessoal. Ficou fora da fonte da empresa e seguiu `lancar-despesa-pessoal`.

### As atividades do mês no Mercado Pago, com 43 linhas

Três tentativas rejeitadas do mesmo Pix ficaram de fora. Cada linha aprovada foi classificada. As vendas seguiram a habilidade de venda, os gastos da empresa seguiram `lancar-despesa-da-empresa`, e uma transferência entre contas do titular ficou de fora. Uma entrada de R$ 1.000,00 seguida de uma saída de R$ 950,00 dois minutos depois, os empréstimos e os gastos sem dono claro entraram na pergunta única. A resposta trouxe a tabela e a contagem por destino.

### Pix de R$ 191,43 de uma conta pessoal para a conta da empresa

Não era venda nem gasto. Segui `registrar-aporte-ou-retirada`, que chamou o agente `contabilidade`, e levei o parecer dele à pessoa antes de gravar.

### Assinatura cobrada em dólar

O valor em dólar, o câmbio, a data e a fonte do câmbio vieram da fatura. O valor convertido ficou na `Moeda`. Segui `lancar-despesa-da-empresa`.

## Casos-limite

- A fonte não está no workspace conectado: pare. Não use a fonte de outro workspace.
- Falta empresa ou pessoal, venda ou gasto, ou a forma: pergunte. Não grave.
- Venda: a `Habilidade de venda`, quando houver. Não use a lista de despesas e investimentos.
- Pessoal: fora da fonte da empresa, e segue `lancar-despesa-pessoal`.
- A lista não traz o período ou de onde ler: pergunte. Não grave.
- A lista traz uma transação rejeitada, cancelada ou devolvida: não grave e não some o valor.
- A lista traz um empréstimo, na entrada ou na parcela: pergunte se é da empresa ou pessoal antes de gravar.
- Aporte, empréstimo de pessoa, devolução ou retirada: siga `registrar-aporte-ou-retirada`. Outra entrada ou saída que não é venda nem gasto e que nenhuma habilidade cobre vai ao agente `contabilidade`, com o parecer à pessoa antes de gravar.
- A mesma lista chega de novo: cada habilidade dona busca antes de criar. Não duplique.
- A classe não existe na fonte: pergunte. Não crie a categoria.
- A lista de estoque segue `gerenciar-estoque`. DRE, fluxo, diagnóstico, auditoria e preço seguem `revisar-financas`. O mês à frente segue `definir-planejamento-financeiro`.
- A projeção do caixa segue a `Habilidade de projeção de caixa`, quando houver. Bem durável segue `definir-ativo-imobilizado`.

## Pegadinhas

- Venda recebida na hora parece gasto. A lista de despesas e investimentos não recebe venda.
- Aluguel parece sempre da empresa. Aluguel de casa é pessoal e fica fora da fonte da empresa.
- Empréstimo e financiamento parecem custo. Na chave `Classes do gasto`, ficam em despesas financeiras.
- Aporte parece transferência entre contas do titular. Quando a pessoa que envia não é o titular da conta que recebe, é movimento de patrimônio e segue `registrar-aporte-ou-retirada`.
- Uma transferência entre contas do titular parece saída e entrada. Não é gasto nem receita, e fica fora dos registros.
- A tarifa do meio de pagamento parece ruído do extrato. É gasto da empresa.
- A conversa parece o histórico. O saldo sai da fonte. Lançamento anterior permanece.
- A fatura em dólar parece já estar na `Moeda`. O valor original, o câmbio e o valor convertido ficam juntos. Sem o câmbio, pergunte.
- O Notion lê o trecho entre dois cifrões sem barra como fórmula: o valor em reais num texto segue `escrever-valor-monetario`.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
