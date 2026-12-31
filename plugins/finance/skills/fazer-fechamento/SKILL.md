---
name: fazer-fechamento
description: Faz o fechamento financeiro de um ponto de contato, como evento, show ou pop-up, ou de um intervalo, na fonte de dados ou numa planilha, e diz quanto pagar a quem e o que falta cobrar. Usada quando a pessoa pede o fechamento, o acerto com o parceiro ou o fechamento de caixa. Não serve para lançar o gasto, ler a DRE nem organizar o ponto de contato.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.7.0"
  related:
    - definir-conta-bancaria
    - consultar-responsavel-pela-oportunidade
    - criar-ponto-de-contato
    - definir-obrigacao-financeira
    - lancar-despesa-da-empresa
    - lancar-venda
    - organizar-ponto-de-contato
    - revisar-financas
---

# Fazer fechamento

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Onde fica o fechamento` é `notion` ou `planilha`, e vazio quer dizer que quem faz o fechamento escolhe a cada pedido.
"Onde fica o fechamento": ""
# `Nome do ponto de contato` é como o negócio chama o que se fecha, como `evento`, `show` ou `pop-up`.
"Nome do ponto de contato": "ponto de contato"
# `Apelidos de intervalo` e `Início da semana` têm os mesmos nomes e padrões de `revisar-financas`.
"Apelidos de intervalo":
  "semana": "do Início da semana ao dia anterior da semana seguinte"
  "mês": "do dia 1 ao último dia do mês"
# `Apelidos de intervalo` e `Início da semana` têm os mesmos nomes e padrões de `revisar-financas`.
"Início da semana": "segunda-feira"
# `Regras de divisão` diz onde fica a regra de divisão com cada parceiro, como a casa de shows.
"Regras de divisão": ""
# `Fontes` lista os documentos que trazem os números, como o borderô da tiqueteira e o relatório de caixa do parceiro.
"Fontes": []
# `Moeda` é a moeda das tabelas.
"Moeda": "BRL"
```
## Instruções

As habilidades dos plugins `opportunities` e `retail` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

O fechamento diz o que fechou, quanto pagar a cada pessoa e o que falta cobrar ou repassar ao parceiro.
O recorte e o intervalo são escolha de cada pedido, não do negócio.

```mermaid
flowchart LR
  P{O pedido diz?} -->|um ponto de contato| U[Feche esse ponto]
  P -->|datas ou apelido| I[Feche cada ponto do intervalo]
  P -->|nada| Q[Pergunte o que fechar e ofereça os apelidos]
```

Pergunte antes de ler ou gravar.
O apelido vira datas.
Um apelido que não está em `Apelidos de intervalo` pede as datas.
A resposta começa pelo ponto de contato ou pelo intervalo, com cada data e o dia da semana.

### Passo 2

Os nomes das listas, das abas, das colunas e das propriedades vêm do mapeamento de dados do projeto.
Com `Onde fica o fechamento` vazio, pergunte se o fechamento fica na fonte de dados ou na planilha.

```mermaid
flowchart LR
  O{Onde fica?} -->|planilha| S[Edite a mesma planilha]
  O -->|notion| N[Grave entradas e custos ligados ao ponto]
  S -->|MCP conectado só lê ou só cria| B[Pare e diga o bloqueio]
```

Sem o link da planilha no pedido nem no mapeamento, procure-a pelo MCP conectado antes de pedir: pelo nome, depois pelo nome das abas no conteúdo, depois entre os arquivos compartilhados com a conta conectada.
Sem achar, diga que buscas rodou e peça que a dona da planilha a compartilhe com a conta do MCP conectado, ou mande o link.
Na planilha, edite o arquivo que já existe.
Não crie arquivo novo: o link muda e o que já foi marcado como pago se perde.
Com `notion`, ligue cada entrada e cada custo ao ponto de contato.
Se a lista ou a planilha não estiver no workspace conectado, pare. Não use a de outro workspace.

### Passo 3

Os pontos de contato fecham em ordem, pelo número do título. Antes de fechar um ponto, confira o caixa do ponto anterior. Sem ele fechado, não feche este: diga qual é o anterior e o que falta nele, como lançamentos ou despesas soltas, e ofereça fechá-lo primeiro.
No intervalo, feche os pontos do menor número para o maior, e o primeiro também confere o anterior a ele.

Antes de marcar o checklist, confira o status do ponto de contato com a data e com as pendências.
Um status de caixa fechado não prova que o caixa fechou: ele pode ter sido posto antes da hora.
Status que não bate com o que falta: mostre e pergunte qual vale, como `criar-ponto-de-contato` manda.

Para cada ponto de contato, marque este checklist:

- [ ] Entradas, pelas `Fontes`.
- [ ] Custos ligados ao ponto. Custo que ninguém lançou segue `lancar-despesa-da-empresa`.
- [ ] Pessoas a pagar, com o valor combinado e o Pix. Pix que falta segue `definir-conta-bancaria`.
- [ ] Regra de divisão do parceiro, em `Regras de divisão`.
- [ ] Total do fechamento, quanto pagar a cada pessoa e quanto cobrar ou repassar ao parceiro.

Nos custos, procure primeiro as despesas que citam o ponto, pelo nome, pelas datas ou pela viagem, e que não estão ligadas a ele.
Mostre cada uma e ligue ao ponto depois do sim, dizendo que estava solta.
Procure também o consumo de alimentação nas datas do ponto, e o que não foi lançado segue `lancar-despesa-da-empresa`.
Tire da lista só o custo que a pessoa disser que não houve, como a taxa de inscrição ou o aluguel de estrutura, e não o pergunte de novo.

Nas entradas, uma fonte que nenhuma conexão alcança, como a operadora de pagamento, é dita pelo nome.
Ofereça o navegador da pessoa ou um extrato, e não conclua que a venda não existe.
Um contato que a pessoa coletou no ponto não é canal de venda: a venda segue `lancar-venda`.

Sem a regra de divisão, não calcule a divisão. Diga que a regra do parceiro está pendente.
Ofereça perguntar ao responsável, por `consultar-responsavel-pela-oportunidade`, e não suponha que não há repasse.
Dado que falta, como o borderô, o caixa do parceiro ou o Pix: diga o que falta e de quem. Não estime o valor.
O cálculo não depende de onde o fechamento fica. O mesmo ponto fechado na fonte de dados e na planilha dá os mesmos totais, pagamentos e cobranças.

### Passo 4

O ponto de contato com caixa, como uma pop-up, compara o caixa contado com as vendas registradas, por forma de pagamento.
Mostre a diferença, quando houver. Não ajuste a venda para o caixa bater.

### Passo 5

Antes de gravar, mostre o plano: o que vai para cada lista ou aba, linha por linha.
Confira o plano com o que a fonte já tem. Grave depois do sim da pessoa.
Grave só nos campos que o mapeamento libera para o fechamento.
O status de pagamento, a data do pagamento e o comprovante ficam como estão, mesmo quando o valor muda.
Valor que muda numa linha já paga: não grave. Mostre a diferença e pergunte.

### Passo 6

Quando o ponto tem objetivo e metas, mostre o resultado de cada uma ao lado do mínimo, do esperado e do ótimo. O ponto que não tinha vender como objetivo principal não é julgado só pelo caixa.
No intervalo, some o que ficou para pagar e para cobrar de todos os pontos.
O gasto do intervalo sem ponto de contato aparece à parte. Ele não entra em nenhum ponto.
O acerto com o parceiro que passa do prazo segue `definir-obrigacao-financeira`.
O lucro, a DRE e o fluxo de caixa do intervalo seguem `revisar-financas`.

## Problemas comuns

### Arquivo novo a cada fechamento

Se você gerar uma planilha nova porque o MCP conectado não edita a que existe, o link muda e quem marcou os pagamentos perde o que marcou.

1. Edite a planilha que já existe.
2. Sem permissão de edição, pare e diga o bloqueio.
3. Não crie arquivo novo.

### Pagamento apagado

Se você regravar a linha inteira de um pagamento, o status, a data e o comprovante somem.

1. Grave só os campos que o mapeamento libera.
2. Mantenha o status, a data e o comprovante.
3. Valor diferente numa linha paga: mostre e pergunte.

### Divisão estimada

Se você supor o percentual do parceiro, o valor a cobrar ou repassar sai errado e vira cobrança indevida.

1. Leia a regra em `Regras de divisão`.
2. Sem regra, diga que está pendente.
3. Não estime.

### Custo solto e status adiantado

Se você fechar só com o que já está ligado ao ponto e aceitar o status que a página mostra, o fechamento sai sem um custo que a pessoa lançou e não ligou, ou sobre um caixa que não fechou.

1. Procure as despesas que citam o ponto e não têm ponto, e ligue-as depois do sim.
2. Procure o consumo de alimentação nas datas do ponto.
3. Confira o status com a data e as pendências antes de calcular.

### Fechamento fora de ordem

Se você fechar um ponto com o anterior ainda aberto, um lançamento que chega depois ao anterior muda um caixa que já foi dado como fechado.

1. Confira o caixa do ponto anterior pelo número do título.
2. Aberto: pare, diga o que falta nele e ofereça fechá-lo primeiro.
3. No intervalo, feche do menor número para o maior.

### Fonte fora do alcance

Se você não achar a fonte de uma entrada e disser que a venda não existe, o fechamento perde dinheiro que entrou.

1. Diga qual fonte nenhuma conexão alcança.
2. Ofereça o navegador da pessoa ou um extrato.
3. Não estime o valor.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### faz o fechamento

O pedido não disse o ponto de contato nem o intervalo. Perguntei o que fechar, oferecendo `semana` e `mês`, antes de ler.

### fecha a semana passada na planilha

A semana virou as datas de segunda-feira, 19/10/2026, a domingo, 25/10/2026. Fechei os dois eventos dela na mesma planilha, depois do sim ao plano. Um artista estava sem Pix: o pagamento dele ficou como pendente.

### fecha o ponto que a página já mostra como caixa fechado

Conferi o status com a data e as pendências antes de calcular.
Achei uma despesa que citava o ponto e estava solta, e o consumo de alimentação da data sem lançamento.
Mostrei as duas, liguei a despesa depois do sim e mandei o consumo para `lancar-despesa-da-empresa`.

### fecha o caixa do pop-up 40

O pop-up 39 ainda estava em andamento, com lançamentos por fazer. Não fechei o 40: disse o que faltava no 39 e ofereci fechá-lo primeiro.

### faz o fechamento de caixa da pop-up de sábado

O caixa contado deu 40,00 a menos que as vendas registradas em dinheiro. Mostrei a diferença e não ajustei a venda.

## Casos-limite

- Pedido sem ponto de contato e sem intervalo: pergunte o que fechar.
- Ponto anterior com caixa aberto: não feche este. Diga o que falta no anterior e ofereça fechá-lo primeiro.
- Ponto sem número, de um tipo sem número: não entra na ordem e não espera nenhum outro.
- `Onde fica o fechamento` vazio: pergunte se fica na fonte de dados ou na planilha.
- A planilha sem link: procure pelo MCP conectado antes de pedir. Sem achar, diga as buscas e peça o compartilhamento ou o link.
- O MCP conectado da planilha só lê ou só cria arquivo: pare e diga o bloqueio. Não crie arquivo novo.
- Parceiro sem regra de divisão: não calcule a divisão. Diga que está pendente.
- Pessoa a pagar sem Pix: o pagamento fica pendente, com o pedido do Pix.
- Linha já paga com valor diferente: mostre a diferença e pergunte.
- Gasto do intervalo sem ponto de contato: à parte.
- Despesa que cita o ponto e não está ligada a ele: mostre e ligue depois do sim.
- Fonte de entrada que nenhuma conexão alcança: diga qual, e ofereça o navegador ou um extrato.

## Pegadinhas

- O MCP conectado que lê e cria arquivos no Drive parece editar a planilha. Ele não edita um arquivo que já existe. A edição pede um MCP conectado de planilha com edição.
- A planilha de outra pessoa não aparece na busca do MCP conectado até ser compartilhada com a conta conectada. Achar nada não prova que ela não existe.
- A API do Notion devolve o resultado de uma fórmula, mas não o código dela. O total de uma propriedade de fechamento não mostra a regra. Confira o total com as entradas e os custos ligados ao ponto.
- Cada ponto parece fechar sozinho. O caixa fecha em ordem: o anterior aberto segura o seguinte.
- O status de caixa fechado parece o fim do trabalho. Ele pode ter sido posto antes da hora, e o fechamento confere.
- A despesa que a pessoa lançou parece ligada ao ponto. Ela pode estar solta, e só a busca pelo nome e pelas datas a acha.
- O ponto de contato do negócio pode ter outro nome, como `evento` ou `show`. O nome vem de `Nome do ponto de contato`.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
