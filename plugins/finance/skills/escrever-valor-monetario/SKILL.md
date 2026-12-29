---
name: escrever-valor-monetario
description: Escreve um valor em dinheiro no formato da moeda do projeto, com o número cru na propriedade numérica e o cifrão escapado no Notion, e decide a moeda de um cifrão sem sigla lido. Usada sempre que um registro traz um valor em reais ou outra moeda, como "$100,00", mesmo sem dizer formato. NÃO serve para decidir o preço, calcular o valor nem converter a moeda sem fonte.
metadata:
  author: jimmyandrade
  version: "0.2.0"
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
# `Moeda do cifrão sem sigla` é o código ISO da moeda que um cifrão sem sigla, lido de um texto, quer dizer, quando nenhuma fonte do projeto traz a moeda.
"Moeda do cifrão sem sigla": "BRL"
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `retail` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Escreva o valor no `Formato do valor monetário`, com o símbolo, o espaço, o separador de milhar e duas casas de centavos. Uma faixa repete o símbolo em cada ponta, como "de R$ 150,00 a R$ 300,00".

O valor vem da fonte, como o comprovante, o orçamento ou o registro. Não arredonde nem tire os centavos: o preço de venda redondo é decisão de `definir-formato-do-preco`.

O preço unitário escrito a uma pessoa leva "cada", sobretudo quando dois ou mais itens custam o mesmo, como "as duas peças ficam em R$ 450,00 cada": sem isso, o preço parece cobrir todos.

### Passo 2

```mermaid
flowchart LR
  A{Onde o valor é gravado?} -->|propriedade numérica| N[Só o número, sem símbolo]
  A -->|texto no Notion| T[Cifrão com barra invertida]
  A -->|outro texto| O[Formato do Passo 1]
```

Uma propriedade numérica recebe só o número, sem símbolo e com o separador decimal que a ferramenta espera. O formato de moeda fica na configuração da propriedade.

Todo texto gravado no Notion, numa propriedade, no corpo ou num comentário, escreve o cifrão com barra invertida, como `R\$ 62,87`. O Notion lê o trecho entre dois cifrões sem barra como fórmula, e o texto sai ilegível.

Releia o campo ou o comentário depois de gravar. O cifrão certo volta da leitura com a barra, e o que volta sem ela pode ter virado fórmula: grave de novo com a barra.

Ao editar um texto que já existe, como um comentário regravado inteiro, ponha a barra em cada cifrão, também nos trechos que você não mudou.

### Passo 3

Um valor lido de um texto, com cifrão e sem sigla, como "$100,00", tem a moeda resolvida nesta ordem, e a primeira que existir vale:

1. O que a pessoa que opera a sessão já disse, como a moeda dita na conversa com ela.
2. A moeda de negociação do grupo da oportunidade, quando o projeto guarda essa informação. A lista e a propriedade vêm do mapeamento de dados do projeto ou dos parâmetros do harness de negócio. Isso cobre a oportunidade de outro país.
3. A `Moeda do cifrão sem sigla`.
4. Só quando há pista de outra moeda, como "US$", "USD" ou "dólar", e nada acima a resolve, pergunte à pessoa que opera a sessão.

Nunca pergunte a moeda a quem mandou o valor. Escreva o valor com a moeda resolvida e diga qual foi a fonte dela.

Um valor em outra moeda, já confirmada, leva o código ou o símbolo dela e não é convertido sem uma fonte da cotação, com a data. A conversão diz a cotação usada.

### Passo 4

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Valor que virou fórmula no Notion

Se você gravar "de R$ 10 a R$ 20" sem barra, o Notion mostra uma fórmula entre os dois cifrões, e o texto some.

1. Escreva `R\$` em cada valor, também num comentário e no texto antigo que você regrava.
2. Releia o campo ou o comentário depois de gravar e confira que cada cifrão volta com a barra.

### Símbolo na propriedade numérica

Se você gravar "R$ 62,87" numa propriedade de número, a gravação falha ou o valor vira zero, e a soma da lista sai errada.

1. Grave só o número.
2. Deixe o símbolo para a configuração da propriedade.

### Centavos perdidos

Se você arredondar o valor de um comprovante, o fechamento não bate com o extrato.

1. Escreva os centavos da fonte.
2. Arredonde só o preço de venda, como `definir-formato-do-preco` manda.

### Cifrão lido como dólar ou perguntado ao contato

Se você ler "$100,00" e registrar dólares por palpite, o valor sai errado. Se perguntar a moeda ao contato, a pessoa já tinha respondido e a mensagem sai com uma dúvida que ela não tem.

1. Resolva a moeda na ordem do Passo 3: a fala da pessoa, a moeda do grupo da oportunidade e a `Moeda do cifrão sem sigla`.
2. Só pergunte quando há pista de outra moeda e nada resolve.
3. Pergunte à pessoa que opera a sessão, nunca ao contato.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### anota na negociação que a taxa vai de R$ 150 a R$ 300

Gravei "a taxa vai de R\$ 150,00 a R\$ 300,00" no texto da negociação e reli a propriedade: os dois valores apareceram como texto.

### lança o combustível de 62,87

Gravei 62.87 na propriedade numérica do valor e escrevi "R\$ 62,87" na descrição.

### a organização mandou "garanta a vaga com $100,00"

O projeto não guarda a moeda do grupo da oportunidade e não há pista de outra moeda. Registrei o valor na `Moeda do cifrão sem sigla`, disse que foi essa a fonte e não perguntei a moeda à organização.

### corrija o dia da semana no comentário da reserva

O comentário trazia dois valores em reais, e a leitura os devolveu sem barra. Regravei o texto inteiro com o dia certo e `R\$` nos dois valores, e reli: os dois voltaram com a barra.

## Casos-limite

- O texto tem um só cifrão no Notion: a barra continua, para o próximo valor não fechar uma fórmula.
- O valor vai num bloco de código no Notion: o Notion não lê fórmula ali, e a barra apareceria no texto.
- A fonte não traz os centavos: escreva ",00".
- A moeda do valor não é a do projeto: escreva o código dela e não converta sem fonte.
- O valor vem com cifrão e sem sigla: a moeda sai da ordem do Passo 3 e não se pergunta ao contato. A oportunidade de outro país tem a moeda do grupo, quando o projeto a guarda.

## Pegadinhas

- Um texto com valores em reais parece seguro para colar no Notion. Dois cifrões na mesma linha viram uma fórmula.
- O texto lido do Notion parece pronto para regravar. O cifrão sem barra que ele traz vira fórmula de novo.
- Uma propriedade numérica parece aceitar o valor como ele é escrito. Ela quer o número cru.
- Um valor redondo parece mais limpo. O valor de um comprovante tem os centavos dele.
- O cifrão sozinho parece dólar ou real. Nenhum dos dois vale por palpite: a moeda vem da ordem do Passo 3, e só a dúvida que ela não resolve vai à pessoa, nunca ao contato.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
