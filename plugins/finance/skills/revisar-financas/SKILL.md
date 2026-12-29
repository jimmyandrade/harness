---
name: revisar-financas
description: Use essa habilidade sempre que for ver o caixa, o lucro, a DRE, a receita bruta ou o faturamento de um período, o fluxo de caixa, o diagnóstico, a auditoria ou o preço de venda, mesmo sem dizer revisar. NÃO use para registrar a venda ou o gasto, mover o estoque, planejar o mês, nem projetar o caixa das feiras.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.11.0"
  related:
    - definir-lancamento-financeiro
    - definir-planejamento-financeiro
    - gerenciar-estoque
  models:
    - dre-simplificada
    - fluxo-de-caixa
---

# Revisar finanças

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Moeda` é a moeda das tabelas.
"Moeda": "BRL"
# `Habilidade de projeção de caixa` vazia quer dizer que a projeção do caixa fica fora desta habilidade.
"Habilidade de projeção de caixa": ""
# `Apelidos de intervalo` dá nome a intervalos que se repetem, e o negócio pode acrescentar os próprios, como quinzena ou temporada.
"Apelidos de intervalo":
  "semana": "do Início da semana ao dia anterior da semana seguinte"
  "mês": "do dia 1 ao último dia do mês"
# `Início da semana` é o dia em que a semana começa.
"Início da semana": "segunda-feira"
# `Nome do ponto de contato` é como o negócio chama o ponto de contato que se pode recortar, como evento, show ou pop-up.
"Nome do ponto de contato": "ponto de contato"
```
## Instruções

As habilidades do plugin `retail` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Ler o caixa, o lucro ou prejuízo, a DRE, o fluxo de caixa, o diagnóstico, a auditoria ou o preço a partir do que já está lançado é esta habilidade. A pessoa informa o data source na execução. Sem essa indicação, use as listas do mapeamento de dados do projeto. Se ele não estiver no workspace conectado, pare. Não use a fonte de outro workspace. Não grave lançamento aqui.

```mermaid
flowchart LR
  Q{O pedido é?} -->|caixa, DRE, fluxo, diagnóstico ou auditoria| A[Lê aqui]
  Q -->|preço| A
  Q -->|registrar venda ou gasto| L[definir-lancamento-financeiro]
  Q -->|estoque| E[gerenciar-estoque]
  Q -->|mês à frente| P[definir-planejamento-financeiro]
  Q -->|projeção do caixa| C[Habilidade de projeção de caixa]
```

### Passo 2

O intervalo e o recorte são escolha de cada pedido, não do negócio. O intervalo é qualquer par de datas, ou um apelido de `Apelidos de intervalo`, que vira datas. O recorte é o negócio inteiro ou um `Nome do ponto de contato`.

```mermaid
flowchart LR
  P{O pedido diz?} -->|datas ou apelido| U[Use esse intervalo]
  P -->|ponto de contato| C[Use o intervalo do ponto]
  P -->|nada| Q[Pergunte o intervalo e ofereça os apelidos]
```

Pergunte antes de ler a fonte. A saída começa pelo intervalo em datas, com o dia da semana de cada uma. O mês dividido por semana traz uma coluna por semana, a partir do `Início da semana`, e o total do mês.

O recorte por ponto de contato lê só os lançamentos que a fonte liga a ele. Sem essa ligação, diga que não consegue recortar. Não estime o resultado do ponto.

A leitura usa o que a fonte já tem. Não refaça os controles do zero e não invente venda, gasto, saldo ou margem. Dado que falta para a conta: pare e peça. A resposta começa por tabelas de entradas, saídas, saldos, resultados ou estoque, na `Moeda`. Depois vêm resumo curto, alertas e orientações práticas.

### Passo 3

O saldo da conta Mercado Pago, o dinheiro a liberar e o extrato recente saem do script `mercado-pago-balance`, antes do navegador. Ele lê o token de `MERCADO_PAGO_ACCESS_TOKEN` e só consulta relatórios: não move dinheiro.

```mermaid
flowchart LR
  T{MERCADO_PAGO_ACCESS_TOKEN definido?} -->|sim| S[Rode o script]
  T -->|não| A{A pessoa já tem a aplicação com credenciais de produção?}
  A -->|sim| P[Peça que ela leia o token no terminal]
  A -->|não| C[Ofereça criar a aplicação]
  C --> P
  P --> S
  S -->|relatório não ficou pronto| N[Diga isso e rode de novo depois]
  S -->|401 ou 403| V[Confira o token e a conta da aplicação]
  C -->|a pessoa recusa| B[Último recurso: a página de saldo no navegador]
```

Sem token, a criação da aplicação também é sua, logado na conta do negócio, pela `Ordem dos canais de execução` das instruções do projeto. O MCP do Mercado Pago, conectado ou a conectar com o login OAuth da pessoa, cria a aplicação com `create_application`. Sem ele, use o painel de aplicações do Mercado Pago Developers no navegador. Não chame `get_credentials`: ele traz o Access Token para a conversa.

Antes de criar, diga o que vai criar e espere o sim da pessoa: criar a aplicação e ativar as credenciais de produção cria uma chave de acesso. Antes de preencher o ramo de atividade, aceitar os termos ou enviar o formulário de ativação, mostre o que vai preencher e espere outro sim. Senha e código de verificação ficam com a pessoa, inclusive a validação de identidade que o painel pede antes de criar a aplicação.

O setor e o site da ativação são dados do negócio: leia-os no cadastro do próprio negócio na fonte do mapeamento de dados, como a lista de empresas, antes de mostrar o formulário. Escolha o setor da lista do formulário pela atividade principal desse cadastro. Pergunte só o que o cadastro não tem.

Pare antes de abrir as credenciais de produção, porque a página mostra o Access Token. O aviso de ativação também mostra o token, mascarado: não clique em ver nem em copiar. A pessoa copia o token, e você não o lê, não o copia e não o digita. Ela o põe no ambiente com o comando de leitura de `Scripts disponíveis`, que não mostra o valor. Depois, rode o script.

O saldo é o último `BALANCE_AMOUNT` do período, com a data dele, não uma leitura ao vivo. Diga essa data. O a pagar agendado não aparece na API: diga isso e não estime.

### Passo 4

Leia o modelo de saída `dre-simplificada` quando for gerar a saída.

### Passo 5

Leia o modelo de saída `fluxo-de-caixa` quando for gerar a saída.

### Passo 6

Diagnóstico, consultoria e auditoria saem quando a pessoa pede, e só com dado suficiente. A auditoria tem três partes: situação do negócio, problemas identificados e recomendações práticas. Cada problema diz qual é, por que é risco, qual impacto financeiro pode ocorrer e qual ação prática tomar. Sem dado suficiente, diga o que falta. Não preencha as três partes com estimativa.

### Passo 7

Preço de venda lê custos e despesas já lançados. Mostre margem, risco de prejuízo, pontos de atenção e sugestão de ajuste. Sugestão de preço pede a margem desejada. Sem ela, pergunte. Não invente a margem nem o custo. Explique como o preço se formou, o impacto no lucro e o cuidado na prática.

### Passo 8

Receita bruta de um período, como a que um cadastro, um edital ou um simulador pede, é a soma do valor das vendas com data no período, sem o frete, na lista de vendas do mapeamento. Calcule antes de perguntar: a lista já responde.

Diga o período em datas, quantas vendas entraram, o total e o repasse a terceiros à parte. Avise que a venda fora do registro, como a de uma plataforma ainda não conciliada, não entra na soma.

## Problemas comuns

### Número que a fonte não tem

Se você completar caixa, margem ou preço com um número que ninguém lançou, o diagnóstico nasce falso.

1. Leia a fonte.
2. Se faltar o dado da conta, peça.
3. Não invente venda, gasto, saldo, margem nem custo.

### Auditoria sem lastro

Se você escrever as três partes da auditoria sem dado suficiente, a recomendação não tem de onde sair.

1. Diga o que falta.
2. Não preencha situação, problemas e recomendações com estimativa.
3. Com dado suficiente, cada problema traz o risco, o impacto e a ação.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### como está o caixa?

Li o que já estava lançado. A tabela trouxe entradas, saídas e saldo, na `Moeda`. Depois vieram o resumo, o alerta e a orientação. Não gravei lançamento.

### monte a DRE e o fluxo do ano

A DRE saiu no modelo, com meses e total anual. O fluxo saiu no modelo, com saldo inicial, recebimentos, pagamentos, resultado do mês e saldo final acumulado. Célula sem fonte ficou vazia.

### faz o resultado financeiro pra mim

O pedido não disse o intervalo nem o ponto de contato. Perguntei qual intervalo, oferecendo a semana e o mês, antes de ler a fonte.

### qual foi o resultado da semana passada?

A semana virou as datas de segunda-feira, 19/10/2026, a domingo, 25/10/2026, e a saída começou por elas. Não perguntei o intervalo, porque o pedido já disse.

### qual foi o resultado do evento de sábado?

O ponto de contato do projeto se chama evento. Li só os lançamentos ligados a esse evento, no intervalo dele, sem perguntar o intervalo.

### qual é o saldo do Mercado Pago?

Com `MERCADO_PAGO_ACCESS_TOKEN` definido, rodei o script dos últimos 30 dias. A tabela trouxe o saldo com a data do último movimento, o extrato e o dinheiro a liberar com a data de cada liberação. Avisei que o a pagar agendado não vem da API. Não abri o navegador.

### sugira o preço desta peça

Não havia margem desejada. Perguntei. Não inventei o custo.

## Casos-limite

- A fonte não está no workspace conectado: pare. Não use a fonte de outro workspace.
- Registrar venda ou gasto: `definir-lancamento-financeiro`. A lista de estoque: `gerenciar-estoque`. Mês à frente: `definir-planejamento-financeiro`. Projeção do caixa: a `Habilidade de projeção de caixa`, quando as instruções do projeto a indicarem.
- Sem dado para a margem: não calcule. Sem margem desejada: pergunte antes de sugerir o preço.
- Auditoria sem dado suficiente: diga o que falta. Não estime as três partes.
- Pedido sem intervalo e sem ponto de contato: pergunte o intervalo e ofereça os apelidos.
- Apelido que não está em `Apelidos de intervalo`: pergunte as datas. Não invente o intervalo.
- Semana que atravessa a virada do mês, no mês dividido por semana: ela entra inteira no mês em que começa, e a coluna diz as duas datas.
- Ponto de contato sem lançamentos ligados na fonte: diga que não consegue recortar. Não estime.
- Saldo do Mercado Pago sem `MERCADO_PAGO_ACCESS_TOKEN`: ofereça criar a aplicação. A pessoa lê o token no terminal. Não o grave em arquivo, nas instruções nem na memória. O navegador fica para quando a pessoa recusa.
- O script responde 401 ou 403: o token é de exemplo, de teste ou de uma aplicação de outra conta. Peça o Access Token de produção de uma aplicação criada na conta do negócio.
- Relatório do Mercado Pago que não ficou pronto: diga isso e rode de novo depois. Não use o saldo de outro período.
- Relatório do Mercado Pago com `config_not_found_for_user`: a conta ainda não tem a configuração desse relatório. Criá-la muda a conta, e o script não a cria. Mostre à pessoa as colunas que o script usa, o prefixo do arquivo e a frequência que a referência exige, e espere o sim. Com o sim, entregue o `POST` de `/config` para ela rodar no terminal onde está o token. Não chame o agendamento.
- Um dos relatórios do Mercado Pago recusado: o script devolve o outro, com a parte que falta em `null` e o motivo em `errors`. Mostre o que veio e diga o que faltou e por quê. Não estime a parte que falta.

## Pegadinhas

- O faturamento que um formulário pede parece um dado só da pessoa. Ele sai da lista de vendas, e a pessoa só confirma o que falta no registro.
- DRE simplificada parece outra conta. O modelo é a estrutura com meses e total anual. A explicação é que fica simples.
- A projeção do caixa parece este fluxo. Ela segue a `Habilidade de projeção de caixa`, quando as instruções do projeto a indicarem.
- Preço parece sair do custo sozinho. Sem a margem desejada, pergunte. Não invente.
- O mês parece o intervalo de sempre. Sem intervalo e sem ponto de contato no pedido, pergunte.
- O saldo do script parece ao vivo. Ele é o do último movimento do período, e a resposta diz a data.
- O site da ativação parece pergunta para a pessoa. Ele está no cadastro do negócio na fonte.
- Criar a aplicação parece tarefa só da pessoa. Você a cria com o sim dela e para antes da página que mostra o token.
- O 404 do relatório parece falta de habilitação da conta. Leia o `error` da resposta: `config_not_found_for_user` é só a configuração que falta.
- Um comando com `!` no chat parece rodar no terminal da pessoa. Ele roda no shell da sessão, onde o token não está, e a API responde 403.
- O a pagar parece vir no relatório. Ele só aparece quando é cobrado.
- A data do ponto de contato parece pedir pergunta. O intervalo é o do próprio ponto, a não ser que a pessoa peça outro.

## Scripts disponíveis

- `read -rs "MERCADO_PAGO_ACCESS_TOKEN?Token: " && export MERCADO_PAGO_ACCESS_TOKEN`: a pessoa cola o token no terminal dela, sem que ele apareça na tela nem no chat.
- `node .agents/scripts/mercado-pago-balance/mercado-pago.ts --from <AAAA-MM-DD> --to <AAAA-MM-DD>`: devolve em JSON o saldo do fim do período, o extrato e as liberações futuras da conta Mercado Pago. Sem as datas, lê os últimos 30 dias.

1. Confira que `MERCADO_PAGO_ACCESS_TOKEN` está no ambiente, sem mostrar o valor. Sem ele, a pessoa roda o comando de leitura.
2. Rode o script com o intervalo do pedido.
3. Monte as tabelas a partir do JSON.
