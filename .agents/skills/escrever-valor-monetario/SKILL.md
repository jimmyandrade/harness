---
name: escrever-valor-monetario
description: Escreve um valor em dinheiro no formato da moeda do projeto, com o número cru na propriedade numérica e o cifrão escapado no Notion, e decide a moeda de um cifrão sem sigla lido. Usada sempre que um registro traz um valor em reais ou outra moeda, como "$100,00", mesmo sem dizer formato. NÃO serve para decidir o preço, calcular o valor nem converter a moeda sem fonte.
metadata:
  author: jimmyandrade
  version: "0.1.1"
  related:
    - definir-formato-do-preco
    - evoluir-habilidade
---

# Escrever valor monetário

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Moeda` é o código ISO da moeda do projeto, como `BRL`.
"Moeda": "BRL"
# `Formato do valor monetário` é o formato de um valor na `Moeda`, com o símbolo, o separador de milhar e o de centavos.
"Formato do valor monetário": "R$ 1.234,56"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Escreva o valor no `Formato do valor monetário`, com o símbolo, o espaço, o separador de milhar e duas casas de centavos. Uma faixa repete o símbolo em cada ponta, como "de R$ 150,00 a R$ 300,00".

O valor vem da fonte, como o comprovante, o orçamento ou o registro. Não arredonde nem tire os centavos: o preço de venda redondo é decisão de `definir-formato-do-preco`.

### Passo 2

```mermaid
flowchart LR
  A{Onde o valor é gravado?} -->|propriedade numérica| N[Só o número, sem símbolo]
  A -->|texto no Notion| T[Cifrão com barra invertida]
  A -->|outro texto| O[Formato do Passo 1]
```

Uma propriedade numérica recebe só o número, sem símbolo e com o separador decimal que a ferramenta espera. O formato de moeda fica na configuração da propriedade.

Todo texto gravado no Notion, numa propriedade ou no corpo, escreve o cifrão com barra invertida, como `R\$ 62,87`. O Notion lê o trecho entre dois cifrões sem barra como fórmula, e o texto sai ilegível. Releia o campo depois de gravar.

### Passo 3

Um valor lido de um texto em português do Brasil, com cifrão e sem sigla, como "$100,00", é um valor em reais: quem escreve no Brasil usa o cifrão para o real e quase nunca escreve "R$". A moeda só é outra quando o contexto mostra, como "US$", "USD", "dólar" ou uma organização de outro país.

Quando o projeto guarda a moeda de cobrança de quem cobra, ela vale antes de perguntar. Sem esse dado, e com a dúvida mudando uma decisão ou um pagamento, pergunte a quem escreveu o valor qual é a moeda. Escreva o valor com a moeda que a fonte confirmou. Sem a confirmação, escreva em reais com a ressalva "cifrão sem sigla, lido como reais".

Um valor em outra moeda, já confirmada, leva o código ou o símbolo dela e não é convertido sem uma fonte da cotação, com a data. A conversão diz a cotação usada.

### Passo 4

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Valor que virou fórmula no Notion

Se você gravar "de R$ 10 a R$ 20" sem barra, o Notion mostra uma fórmula entre os dois cifrões, e o texto some.

1. Escreva `R\$` em cada valor.
2. Releia o campo depois de gravar.

### Símbolo na propriedade numérica

Se você gravar "R$ 62,87" numa propriedade de número, a gravação falha ou o valor vira zero, e a soma da lista sai errada.

1. Grave só o número.
2. Deixe o símbolo para a configuração da propriedade.

### Centavos perdidos

Se você arredondar o valor de um comprovante, o fechamento não bate com o extrato.

1. Escreva os centavos da fonte.
2. Arredonde só o preço de venda, como `definir-formato-do-preco` manda.

### Cifrão lido como dólar

Se você ler "$100,00" numa mensagem de quem escreve em português do Brasil e registrar 100 dólares, o valor sai errado e o pagamento pode ser decidido sobre a moeda errada.

1. Leia o cifrão sem sigla como reais, salvo pista de outra moeda no contexto.
2. Com a dúvida mudando uma decisão ou um pagamento, pergunte a quem escreveu qual é a moeda.
3. Escreva o valor com a moeda que a fonte confirmou.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### anota na negociação que a taxa vai de R$ 150 a R$ 300

Gravei "a taxa vai de R\$ 150,00 a R\$ 300,00" no texto da negociação e reli a propriedade: os dois valores apareceram como texto.

### lança o combustível de 62,87

Gravei 62.87 na propriedade numérica do valor e escrevi "R\$ 62,87" na descrição.

### a organização mandou "garanta a vaga com $100,00"

O texto estava em português do Brasil e sem pista de outra moeda. Registrei "R\$ 100,00" com a ressalva "cifrão sem sigla, lido como reais" e, antes de pagar, perguntei à organização se eram reais.

## Casos-limite

- O texto tem um só cifrão no Notion: a barra continua, para o próximo valor não fechar uma fórmula.
- O valor vai num bloco de código no Notion: o Notion não lê fórmula ali, e a barra apareceria no texto.
- A fonte não traz os centavos: escreva ",00".
- A moeda do valor não é a do projeto: escreva o código dela e não converta sem fonte.
- O valor vem num texto em português do Brasil com cifrão e sem sigla: é em reais, salvo pista de outra moeda. Pergunte a moeda só quando a dúvida muda uma decisão ou um pagamento.

## Pegadinhas

- Um texto com valores em reais parece seguro para colar no Notion. Dois cifrões na mesma linha viram uma fórmula.
- Uma propriedade numérica parece aceitar o valor como ele é escrito. Ela quer o número cru.
- Um valor redondo parece mais limpo. O valor de um comprovante tem os centavos dele.
- O cifrão sozinho parece dólar. Quem escreve no Brasil o usa para o real, então o valor é em reais até uma pista mostrar outra moeda.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
