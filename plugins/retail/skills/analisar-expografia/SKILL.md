---
name: analisar-expografia
description: Compara as expografias de um ponto de contato físico pela taxa de cada etapa do funil do estande e pelo tempo da visita, com e sem apresentação do produto, e sugere a próxima expografia a testar. Usada quando a pessoa quer saber qual montagem vendeu mais ou o que mudar no estande, mesmo sem dizer funil. NÃO serve para cadastrar a expografia, registrar as visitas nem lançar a venda.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - definir-expografia
    - evoluir-habilidade
    - registrar-funil-da-expografia
---

# Analisar expografia

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Mínimo de visitas por expografia` é o número de visitas abaixo do qual a expografia sai marcada como amostra insuficiente.
"Mínimo de visitas por expografia": 30
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Peça o ponto de contato e as expografias a comparar. Sem escolha, compare as duas últimas expografias encerradas do ponto, como `definir-expografia` grava. Expografias de pontos diferentes não se comparam: o público de uma feira e o de uma loja não são o mesmo.

### Passo 2

Leia as visitas de cada expografia na lista de visitas do mapeamento de dados do projeto, como `registrar-funil-da-expografia` grava. De cada visita, tire as etapas alcançadas, se teve apresentação do produto e o tempo no estande. A visita ainda aberta fica fora. A visita reconstituída de uma venda entra, e a resposta diz quantas foram.

### Passo 3

Rode o comparador de `Scripts disponíveis` com as visitas e o `Mínimo de visitas por expografia`. Com `errors`, pare e diga o motivo.

Para cada expografia, mostre:

- a taxa de cada etapa sobre as visitas, de Passando a Comprou, e as de No espelho e Provando à parte;
- a etapa que perde a maior parte das pessoas, com quantas se perderam;
- a mediana do tempo no estande;
- a conversão com e sem apresentação do produto;
- a marca de amostra insuficiente, quando houver.

### Passo 4

Só com `best`, sugira a próxima expografia a testar. Ela parte da expografia que converteu mais e muda uma coisa só, mirando a etapa em que essa expografia perde mais gente. Escreva a hipótese e o motivo, citando a expografia de origem. Uma mudança por teste: com duas, não dá para saber qual delas mexeu na conversão.

Sem `best`, diga que a amostra não basta para concluir e quantas visitas faltam para o mínimo. Não sugira mudança com base nela.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Conclusão com poucas visitas

Se você declarar a vencedora com 8 visitas de cada lado, uma pessoa a mais muda o resultado, e a próxima feira testa uma montagem que nunca foi melhor.

1. Marque a amostra insuficiente.
2. Diga quantas visitas faltam e não sugira mudança.

### Etapa opcional no meio do funil

Se você puser o espelho e o provador na linha do funil, quem comprou sem provar parece ter pulado uma etapa, e a perda sai inventada.

1. Use a linha Passando, Parou, Tocou, Peça na mão e Comprou.
2. Mostre No espelho e Provando à parte.

### Apresentação misturada

Se você juntar as visitas com e sem apresentação, a expografia que teve mais atendimento parece vender mais pela montagem.

1. Mostre a conversão de cada grupo.
2. Diga quando a diferença entre as expografias some ao separar os grupos.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Qual montagem vendeu mais no sábado, a da manhã ou a da tarde?

A da tarde converteu 25% das 40 visitas, e a da manhã, 5% das 40. As duas perdem mais gente entre Passando e Parou: metade da tarde e três quartos da manhã passaram sem parar. Na tarde, as 10 compras vieram de visitas com apresentação. Sugestão: repetir a montagem da tarde com a mesa de frente para o corredor, para mais gente parar. A hipótese é que a peça vista de fora faz parar.

## Casos-limite

- Uma expografia só: mostre o funil dela, sem vencedora nem sugestão.
- Empate na conversão: a primeira da lista fica como origem, e a resposta diz que houve empate.
- Expografia sem nenhuma visita: entra marcada como amostra insuficiente.
- As expografias têm horários diferentes, como manhã e tarde: diga que o movimento do horário pesa na comparação.

## Pegadinhas

- A taxa de uma etapa é sobre todas as visitas, não sobre a etapa anterior. A perda, sim, é sobre a etapa anterior.
- A visita que comprou direto da arara conta em Tocou e Peça na mão. Ela passou por elas no caminho, mesmo sem o registro.
- A expografia com mais vendas pode ter só mais visitas. Compare a conversão, não o número de vendas.

## Scripts disponíveis

- `scripts/comparison.js`: compara expografias. Lê pela entrada padrão `{ minVisits, displays }`, em que cada expografia tem `id`, `contactPoint` e `visits`, e cada visita tem `reached`, `presented` e `durationSeconds`, como `replayVisit` de `registrar-funil-da-expografia` devolve.

  Devolve `errors`; `displays`, com `stages`, `conversion`, `biggestLoss`, `medianDurationSeconds`, `insufficientSample`, `withPresentation` e `withoutPresentation`; `best`, a que converteu mais entre as de amostra suficiente; e `suggestion`, com a expografia de origem em `display` e a etapa a mirar em `from` e `to`. O teste é `scripts/comparison.test.js`, em Node.

1. Rode `node scripts/comparison.js` com as expografias na entrada padrão.
2. Para testar, rode `node --test` na pasta `scripts/`.
