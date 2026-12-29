---
name: gerenciar-estoque
description: Use essa habilidade sempre que for gerenciar item esgotável, consumível ou controlável por quantidade, metragem, unidade, lote, rolo, pacote, kit ou volume, mesmo sem dizer estoque. NÃO use para cadastrar bem durável, registrar o pagamento nem criar a categoria de custo.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  related:
    - definir-ativo-imobilizado
    - definir-lancamento-financeiro
    - identificar-duplicata
    - mesclar-registro
---

# Gerenciar estoque

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
"Unidades do saldo": "metro, unidade, pacote, rolo, kit"
```

## Instruções

As habilidades do plugin `finance` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Entrada, saída, saldo e reposição de item esgotável é esta habilidade. A pessoa informa o data source na execução. Sem essa indicação, use a lista do mapeamento de dados do projeto. O nome de cada propriedade vem desse mapeamento. Se a lista de estoque não estiver no workspace conectado, pare. Não use a lista de outro workspace.

```mermaid
flowchart LR
  M{O movimento é?} -->|entrada ou saída| A[Atualiza o saldo]
  M -->|pagamento| L[definir-lancamento-financeiro]
  M -->|bem durável| I[definir-ativo-imobilizado]
  M -->|categoria nova| P[Pergunte e não crie]
```

### Passo 2

Entrada soma a quantidade ao saldo atual. Saída subtrai. A unidade do saldo segue a chave `Unidades do saldo`. Lote e volume não entram nessa propriedade. Se a pessoa falar lote ou volume, pergunte qual unidade da chave usar. Não grave lote nem volume. A quantidade adquirida é a quantidade comprada. Não use esse campo como saldo. Saldo desconhecido: deixe o saldo atual vazio. Não invente. Saída maior que o saldo conhecido: pergunte. Não grave saldo negativo.

O valor total é o do recibo, da nota ou do Pix. Um valor dito que difere deles, ou da leitura da reunião, não substitui a fonte: mostre a diferença e pergunte antes de gravar. Item que vem em pacote de N unidades se usa por unidade: grave a quantidade em unidades, a unidade `unidade` e o valor unitário como o valor do pacote dividido por N, e diga a conta. O valor total fica o do pacote.

Na nota fiscal, a quantidade vem com três casas decimais e a vírgula é decimal: "1,000" é 1 e "2,000" é 2, nunca mil nem dois mil. Leia a quantidade junto da unidade da nota, que pode ser UN, PCT, kg, m, cm ou mm, e da descrição, que diz quantas peças o pacote tem.

### Passo 3

Antes de criar outro item, busque com `identificar-duplicata`. Provável: mostre o que bate e o que diverge e peça confirmação. Não crie duplicata. Dois registros do mesmo item seguem `mesclar-registro` só depois do sim.

### Passo 4

O efeito no caixa segue `definir-lancamento-financeiro`. A despesa relacionada aponta o lançamento que já existe. Sem ele, não invente o pagamento. Não grave o pagamento aqui. Não crie a categoria de custo. Reposição sem a quantidade que a pessoa quer comprar: informe o saldo e pergunte. Não invente o quanto repor.

Item que chegou junto de outra compra, como o rolo de etiquetas que vem com a impressora, entra no estoque ligado ao lançamento que já existe, sem novo pagamento e sem criar despesa. O custo do item vem de um valor de referência que a pessoa dá, como o preço do rolo avulso. Sem ele, pergunte; não divida o valor da compra por conta própria.

## Problemas comuns

### Saldo inventado

Se você preencher o saldo atual que ninguém informou, ou gravar a saída acima do saldo, o estoque mente.

1. Some ou subtraia só a quantidade dita.
2. Saldo desconhecido: deixe vazio.
3. Saída maior que o saldo conhecido: pergunte. Não grave negativo.

### Pagamento no estoque

Se você registrar o pagamento nesta habilidade, o caixa e o item se misturam.

1. Atualize quantidade e saldo aqui.
2. O dinheiro segue `definir-lancamento-financeiro`.
3. Não crie a categoria de custo.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### entraram 3 unidades deste tecido

Somei 3 ao saldo atual, na unidade. O pagamento seguiu `definir-lancamento-financeiro`. Não criei categoria.

### saíram 3 unidades e o saldo era 1

Perguntei. Não gravei saldo negativo.

### repõe este item

Informei o saldo. A quantidade a comprar não estava dita. Perguntei. Não inventei a reposição.

### Valor do pacote gravado como total errado

Se você gravar o valor que a pessoa disse sem conferir com o recibo ou a reunião, ou gravar o pacote sem dividir o valor pelas unidades, o total e o valor unitário ficam errados e a nota fiscal não bate.

1. Compare o valor dito com o recibo, o Pix e a reunião, e pergunte quando diferem.
2. Pacote de N unidades: quantidade em unidades, valor unitário igual ao valor do pacote dividido por N, total igual ao do pacote.
3. Diga a conta na resposta.

## Casos-limite

- A lista de estoque não está no workspace conectado: pare. Não use a lista de outro workspace.
- Bem durável: `definir-ativo-imobilizado`. Não cadastre o ativo aqui.
- Lote ou volume: pergunte a unidade da chave `Unidades do saldo`. Não grave lote nem volume.
- Item provável já existe: mostre e confirme. Não duplique.
- Pagamento: `definir-lancamento-financeiro`. Sem o lançamento, não invente a despesa relacionada.

## Pegadinhas

- Lote e volume parecem unidade do saldo. A chave `Unidades do saldo` aceita metro, unidade, pacote, rolo e kit.
- A quantidade "1,000" da nota fiscal parece mil. É 1 na unidade da nota, como 1 pacote de 1000 peças.
- A quantidade adquirida parece o saldo. Ela é a quantidade comprada. O disponível é o saldo atual.
- Todo item de estoque parece ter a própria compra. O que veio junto de outra compra aponta para o lançamento dela e não cria despesa.
- Compra de estoque parece incluir o pagamento. O dinheiro segue `definir-lancamento-financeiro`.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
