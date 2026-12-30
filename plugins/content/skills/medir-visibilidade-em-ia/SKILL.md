---
name: medir-visibilidade-em-ia
description: Use essa habilidade sempre que for medir sessões, pedidos e receita vindos de IA e a visibilidade da marca nas respostas das IAs, como menções, citações, Share of Voice, posição e sentimento, mês a mês e contra a mesma sazonalidade do ano anterior, mesmo sem dizer GEO. NÃO use para decidir o que mudar no site, medir só a busca tradicional nem fixar a meta.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - definir-medicao-de-metrica
    - procurar-data-significativa
    - evoluir-habilidade
---

# Medir visibilidade em IA

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Domínios de origem de IA` são os domínios que identificam uma sessão vinda de uma IA, na origem de campanha ou na referência.
"Domínios de origem de IA":
  - "chatgpt.com"
  - "chat.openai.com"
  - "perplexity.ai"
  - "gemini.google.com"
  - "copilot.microsoft.com"
  - "claude.ai"
  - "meta.ai"
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades dos plugins `calendar` e `tasks` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

Receba o mês, ou o período, e o negócio. Sem período, pergunte e pare.

Leia no mapeamento de dados do projeto, no workspace conectado, a fonte de vendas, a lista de prompts monitorados com o grupo de cada um (sem marca, sazonalidade, presença física) e a lista de métricas. Se a lista não estiver nessa conexão, pare. Não use a lista de outro workspace.

Use o primeiro meio que existir para ler a plataforma da loja, na `Ordem dos canais de execução` das instruções do projeto: o MCP conectado, o MCP a conectar, a linha de comando, a API e, por último, o Claude in Chrome, que gasta mais token.

```mermaid
flowchart LR
  P{O que medir?} -->|sessões de IA| S[Passo 2]
  P -->|pedidos e receita de IA| R[Passo 3]
  P -->|menção, citação, posição, sentimento| V[Passo 4]
```

### Passo 2

Conte como sessão de IA a que tem um dos `Domínios de origem de IA` na origem de campanha ou na referência. Some os dois campos sem contar duas vezes a mesma sessão. Uma IA pode aparecer só num deles, e o nome dela na referência não basta: confira também a origem de campanha.

Sessão sem origem não prova que não veio de IA. Diga que o número é um piso.

Quando o negócio usa um canal agêntico da plataforma, leia o painel dele como pista e não como medida. O painel diz "compradores" para quem visitou: confira o número contra as sessões e leia os pedidos e a conversão ao lado.

Mostre até que etapa do funil as sessões de IA chegaram: sessões, carrinho, checkout, pedido.

### Passo 3

Leia os pedidos e a receita de IA pela fonte de vendas do negócio, não pela plataforma. Compare os pedidos do período nas duas fontes. A plataforma com menos pedidos está defasada: diga isso e use a fonte de vendas.

Ligue o pedido a uma IA pela origem que a fonte de vendas guarda. Sem uma propriedade de origem nela, diga que a receita por origem não pode ser medida e proponha ao negócio a propriedade. Não crie a propriedade.

Zero é um resultado: diga 0 pedidos e 0 receita, com o funil do Passo 2.

### Passo 4

Menções, citações como fonte, Share of Voice, posição média e sentimento vêm do resultado de uma ferramenta de monitoramento de prompts, que a pessoa traz ou que você lê pelo meio do Passo 1. Sem esse resultado, diga que essas métricas não foram medidas.

Não grave a resposta de uma consulta manual a uma IA como métrica. A resposta varia a cada pergunta, e uma consulta é uma amostra de uma.

Por grupo de prompt, diga a porcentagem de prompts com menção e a de prompts com citação como fonte, a posição média, o Share of Voice e o sentimento. Para os prompts de uma sazonalidade, diga quantas menções e citações houve.

### Passo 5

Compare com a mesma janela sazonal do ano anterior, achada por `procurar-data-significativa`, e não com as mesmas datas do calendário: a Black Friday e o Natal mudam de dia. Compare também com o mês anterior.

Sem o histórico, registre o período como linha de base e diga desde quando a fonte registra. Não chame a diferença de queda nem de crescimento.

### Passo 6

Mostre o plano antes de gravar: cada métrica, o grupo de prompt, o período e o valor. Grave cada valor por `definir-medicao-de-metrica`, um por período, com a fonte. O número fica só no histórico de medições.

### Passo 7

Responda com o número, a fonte e o que a fonte não prova. Quando a pessoa tem uma meta, mostre a distância entre a medição e a meta, por grupo de prompt. Não diga se a meta é boa ou ruim e não sugira o que mudar no site: isso é de outro papel.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Visita lida como comprador

Se você repetir "21 compradores" do painel do canal, a pessoa entende que houve compra, e foram 21 sessões sem pedido.

1. Leia o número como sessões.
2. Confira os pedidos e a conversão do mesmo período.
3. Diga que o painel chama de compradores quem visitou.

### Origem só pela referência

Se você filtrar só pela referência, uma IA que se identifica pela origem de campanha fica de fora e o número sai pequeno demais.

1. Confira os dois campos.
2. Some sem contar a mesma sessão duas vezes.
3. Diga que o resultado é um piso.

### Receita lida da plataforma defasada

Se você ler os pedidos só da plataforma da loja, a receita sai menor do que a real e a skill diz que ninguém comprou.

1. Compare os pedidos do período nas duas fontes.
2. Use a fonte de vendas do negócio.
3. Diga que a plataforma está defasada.

### Consulta manual gravada como métrica

Se você perguntar a uma IA onde comprar e gravar a posição dela, a medição muda a cada pergunta e o histórico perde o sentido.

1. Não grave a consulta como métrica.
2. Use o resultado de uma ferramenta de monitoramento de prompts.
3. Sem ele, diga que a métrica não foi medida.

### Linha de base lida como crescimento

Se você comparar um mês com um histórico que não existe, qualquer valor parece crescimento.

1. Registre o período como linha de base.
2. Diga desde quando a fonte registra.
3. Não use "subiu" nem "caiu".

### Meta decidida pela skill

Se você disser que a meta de primeiro lugar com 100% de sentimento favorável é boa ou ruim, ou sugerir o que mudar, a medição vira decisão.

1. Mostre a distância entre a medição e a meta.
2. Deixe a decisão com a pessoa e com o papel que decide o conteúdo.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### quanto tráfego veio de IA nos últimos 30 dias? o painel diz 21 compradores

li os 21 como sessões. Somei a origem de campanha `chatgpt.com` e a referência, sem repetir sessão. Nenhuma chegou ao carrinho e não houve pedido, e a conversão é 0%. Disse que o painel chama de compradores quem visitou e que a sessão sem origem faz do 21 um piso.

### quanto vendemos via IA em novembro?

a plataforma tinha menos pedidos do que a fonte de vendas do negócio, então li a receita da fonte de vendas e disse que a plataforma está defasada. Como a fonte não tem a origem do pedido, disse que a receita por origem não pode ser medida e propus a propriedade, sem criá-la.

### compare a Black Friday com a do ano passado

achei a janela da Black Friday de cada ano por `procurar-data-significativa`. O histórico da fonte começa em fevereiro deste ano, então registrei o período como linha de base e não disse que subiu.

## Casos-limite

- A pessoa traz o resultado da ferramenta de monitoramento: use-o e grave por grupo de prompt.
- Não há resultado da ferramenta: meça só as sessões, os pedidos e a receita, e diga que a visibilidade não foi medida.
- A fonte de vendas não está no workspace conectado: pare.
- O negócio não usa canal agêntico: pule o painel e meça pelas sessões.
- O pedido é só a busca tradicional: a skill não cobre. Diga isso.
- A pessoa pede o que mudar no site: devolva a medição e diga que a decisão é de outro papel.

## Pegadinhas

- O painel do canal de IA diz "compradores" e conta sessões.
- Uma IA pode se identificar só pela origem de campanha. A referência sozinha esconde sessões.
- A plataforma da loja pode estar sem os pedidos recentes. A receita vem da fonte de vendas.
- Uma consulta a uma IA é uma amostra de uma. A resposta muda a cada pergunta.
- A Black Friday e o Natal mudam de dia no calendário. Compare a janela sazonal.
- Sem origem não quer dizer sem IA. Sessões de IA contadas são um piso.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
