# Funcionalidade: Medir a visibilidade da marca nas respostas de IA

A skill mede, por mês, as sessões, os pedidos e a receita vindos de IA e a visibilidade da marca nas respostas das IAs. Ela diz o que cada fonte não prova e nunca decide a meta.

## Regra: A origem de IA se identifica pela origem de campanha e pela referência

### Exemplo: A IA aparece só na origem de campanha

- Dado que a plataforma registra 21 sessões com a origem de campanha `chatgpt.com` e nenhuma com essa referência
- Quando a skill mede as sessões de IA do mês
- Então ela conta as 21 sessões
- E não conta de novo a sessão que aparece nos dois campos

### Exemplo: Sessão sem origem

- Dado que a maior parte das sessões chega sem origem nenhuma
- Quando a skill responde
- Então ela diz que o número de sessões de IA é um piso
- E não afirma que o resto não veio de IA

## Regra: Visita não é comprador

### Exemplo: O painel do canal diz "compradores"

- Dado que o painel do canal de IA diz "21 compradores"
- Quando a skill confere a métrica
- Então ela lê o número como sessões e confere pedidos e conversão
- E diz na resposta que o painel chama de compradores quem visitou

### Exemplo: Funil sem pedido

- Dado que há sessões de IA, nenhuma com carrinho e nenhum pedido
- Quando a skill responde
- Então ela diz 0 pedidos e 0 receita
- E mostra até que etapa do funil as sessões chegaram

## Regra: A receita vem da fonte de vendas do negócio

### Exemplo: A plataforma está sem os pedidos recentes

- Dado que a plataforma da loja tem menos pedidos do mês do que a fonte de vendas do negócio
- Quando a skill mede a receita de IA
- Então ela lê a receita da fonte de vendas do negócio
- E diz que a plataforma está defasada

### Exemplo: A fonte de vendas não tem a origem do pedido

- Dado que a fonte de vendas do negócio não tem uma propriedade de origem
- Quando a skill tenta ligar um pedido a uma IA
- Então ela diz que não dá para medir a receita por origem
- E propõe ao negócio a propriedade, sem criá-la

## Regra: Visibilidade em prompts vem de uma ferramenta, não de uma consulta à mão

### Exemplo: Sem resultado da ferramenta de monitoramento

- Dado que ninguém trouxe o resultado de uma ferramenta de monitoramento de prompts
- Quando a skill é pedida a medir menções, citações, Share of Voice, posição e sentimento
- Então ela diz que essas métricas não foram medidas
- E não grava a resposta de uma consulta manual a uma IA como métrica

### Exemplo: Resultado por grupo de prompt

- Dado que a ferramenta devolveu os resultados dos prompts sem marca, de sazonalidade e de presença física
- Quando a skill grava a medição
- Então cada métrica vai por grupo de prompt
- E a skill diz a porcentagem de prompts com menção e com citação como fonte

## Regra: Sem histórico, o primeiro mês é a linha de base

### Exemplo: Sem o mesmo período do ano anterior

- Dado que a fonte começou a registrar há poucos meses
- Quando a skill compara com a janela sazonal do ano anterior
- Então ela registra o mês como linha de base
- E diz desde quando o histórico existe, sem chamar a diferença de queda ou de crescimento

## Regra: A skill grava o número e não decide a meta

### Exemplo: A pessoa pede primeiro lugar com 100% de sentimento favorável

- Dado que a pessoa fixou uma meta de posição e de sentimento
- Quando a skill responde
- Então ela mostra a distância entre a medição e a meta
- E não diz que a meta é boa ou ruim nem sugere o que mudar no site
