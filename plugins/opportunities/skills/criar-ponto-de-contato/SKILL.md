---
name: criar-ponto-de-contato
description: Use essa habilidade sempre que for criar a página de um ponto de contato físico a partir de uma oportunidade que existe, inclusive pop-up e feira, ou corrigir o número, o ciclo, a ordem visual, o status, o início ou a baia de um ponto já criado, mesmo sem dizer criar. NÃO use para cadastrar a oportunidade, planejar o que falta organizar, gravar o evento na agenda, organizar a viagem, nem criar a tarefa.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-create-pages notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.8.0"
  related:
    - criar-oportunidade
    - definir-agenda
    - definir-grupo-de-oportunidades
    - definir-local-fisico
    - definir-negociacao
    - fazer-fechamento
    - lancar-despesa-da-empresa
    - organizar-ponto-de-contato
    - procurar-oportunidade
    - escrever-data
    - usar-whatsapp-web
---

# Criar ponto de contato

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Formato da data com dia da semana": "terça-feira, 01/09/2026"
# `Relação geral padrão das despesas` é a relação que a despesa de uma atividade formativa sem venda usa no lugar do ponto de contato. Vazio: pergunte uma vez.
"Relação geral padrão das despesas": ""
# `Tipos sem número` lista o tipo de ponto de contato físico que não é feira nem pop-up, como uma vitrine ou um showcase. Esse ponto não leva número no título nem ordem visual, e a numeração dos outros não o conta. Vazio, todo ponto leva número.
"Tipos sem número": []
```
## Instruções

As habilidades do plugin `finance` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

As listas e o nome de cada propriedade vêm do mapeamento de dados do projeto.
O ponto de contato nasce de uma oportunidade que existe e que a pessoa nomeou ou colou.
Se a pessoa passou o link, essa é a página.
Sem link, busque o pedaço do nome nas duas listas, a lista de pontos de contato e a lista de oportunidades, em consulta direta e em busca semântica. Uma variação em Variações de nome conta como a mesma oportunidade.
Se uma das listas não estiver no workspace conectado, pare. Não use a lista de outro workspace.

```mermaid
flowchart LR
  R{O que a busca achou?} -->|ponto já existe| E[Use esse e confira o Passo 3]
  R -->|uma oportunidade| U[Passo 2]
  R -->|várias| Q[Mostre e pergunte]
  R -->|nenhuma| C[criar-oportunidade]
```

Não invente a página. Não crie outro ponto com o nome de um que já existe.

Antes de criar ou relacionar o ponto, distinga a oportunidade do ponto de venda. Ponto de venda é a feira, o pop-up, o corner, a loja física, a loja virtual, o social commerce, o marketplace ou outra operação em que produtos do negócio são oferecidos à venda. Uma oportunidade, um programa ou um evento com aulas, cursos, oficinas, palestras, mentorias, reuniões, encerramentos ou outra atividade formativa não prova venda. A despesa, o deslocamento, a alimentação, a hospedagem, o cronograma ou a participação ligados a eles também não provam. Inscrição, local, data ou custo idem.

1. Pergunte à pessoa se a atividade também funcionou como ponto de venda físico ou digital do negócio. Explique que «feira» aqui é qualquer ponto de venda físico ou digital, não qualquer evento.
2. Houve venda: siga o Passo 2.
3. Não houve venda: não crie nem associe ponto de contato. A atividade fica ligada à oportunidade e ao cronograma. Oriente `lancar-despesa-da-empresa` a usar a `Relação geral padrão das despesas`.
4. Ambiguidade: interrompa e peça a confirmação explícita. Não decida sozinho.

### Passo 2

O título vai em Nome, no padrão de título dos pontos vizinhos.
Ligue a oportunidade, uma só, e as demais relações que o mapeamento do ponto de contato exige, copiando-as da página da oportunidade.
Grupo de oportunidade que não veio fica com `definir-grupo-de-oportunidades`. Não invente.
Não preencha fórmula, rollup nem botão. Não escreva a oportunidade nem o contrato no corpo da página.

O número do título segue a ordem do início da execução, com data e hora: o ponto que começa antes tem o número menor, mesmo no mesmo dia. O ponto que começa depois de todos recebe o maior número que aparece no nome dos pontos da lista mais um.
O ponto que começa antes de um ponto já numerado fica com o número desse ponto, e ele e cada ponto seguinte sobem um, no nome e na ordem visual, sem perguntar. Só pontos com o mesmo início, ou sem horário no mesmo dia, mantêm a ordem de criação. Diga o que renumerou.
Ponto de um dos `Tipos sem número` fica sem número no título e sem ordem visual. Releia os nomes antes de numerar: a pessoa pode ter renumerado os pontos.

Ponto com o status de cancelado perde o número: o nome fica sem ele e a ordem visual fica vazia, e não deixa lacuna na numeração. Ao cancelar um ponto numerado, tire o número dele e renumere os seguintes, no nome e na ordem visual, sem perguntar. Diga o que renumerou.
Cada página que o cancelamento ou a renumeração mudou recebe um comentário datado, para a auditoria: o que mudou, de qual número para qual e por quê. O comentário vai na página, nunca no corpo nem numa propriedade, e a resposta diz que ele foi gravado.
A ordem visual pode estar vazia num ponto antigo, e uma ordenação a põe por último. Leia também os nomes antes de numerar e não repita o número de outro ponto.
Preencha a ordem visual com o mesmo número do título.
Preencha o ciclo com o período que contém a data de início da execução, ou a da oportunidade quando o ponto não tem data. O ciclo do trimestre anterior esconde o ponto no trimestre certo.
Ponto sem ciclo ou sem ordem visual some das visões da lista, que filtram e ordenam por esses campos.

O status começa em Não iniciada, salvo se a pessoa disser outro que a lista já tem.
Com a inscrição confirmada ou a taxa paga e o ponto ainda por começar, o status começa no de pré-produção, quando a lista o tem: a preparação já começou. Uma reserva provisória não muda o status.

O início da execução só entra quando a pessoa disse a data ou quando a oportunidade a traz confirmada. O fim só entra com a data dita.
Uma reserva provisória não é data confirmada: pergunte, ou deixe vazio e diga que ficou vazio.
O dia do lembrete não é a data do ponto.
A pessoa que disse o dia, ou a reunião que traz o horário de abertura, já bastam: grave o início com data e hora.
Sem horário, grave só a data, como data única. Não grave intervalo do dia com ele mesmo.

### Passo 3

Vale ao criar e ao achar um ponto que já existe.

1. Sem ciclo: preencha o ciclo sem perguntar, pela data de início do ponto ou da oportunidade, e diga o que preencheu. Sem data para escolher, pergunte.
2. Ordem visual vazia: preencha com o número do nome, quando nenhum outro ponto o usa.
3. Número repetido no nome, ou fora da ordem do início da execução: renumere sem perguntar pela ordem do início, como o Passo 2 manda, no nome e na ordem visual. Diga o que renumerou.
4. Início da execução vazio: diga isso, com o que falta para preencher. Com o dia e o horário sabidos, grave.
5. Início em intervalo do dia com ele mesmo e sem horário: troque por data única.
6. Início já passado com status de fase anterior à execução: troque pelo de em andamento, quando a lista o tem, sem perguntar, e diga o que trocou. O ponto segue em andamento até o caixa fechar. O status de caixa fechado só entra pelo fechamento, em `fazer-fechamento`.
7. Despesa já lançada que cita o evento, pelo nome, pelas datas ou pela viagem, e não tem ponto: ligue ao ponto sem perguntar e diga quais ligou.
8. Espaço ocupado vazio, como a baia, o estande ou a mesa: procure-o nos comentários, nas notas de reunião e na conversa com a organização, e ligue o ponto à página de cada espaço, na lista de espaços da empresa do local, pela relação do mapeamento do ponto de contato. O espaço sem página é cadastrado por `definir-local-fisico`, sem perguntar. A troca de lugar liga os dois espaços, com a troca num comentário datado.

Sem a lista de espaços ou a relação no mapeamento, não crie estrutura: diga a limitação, recomende a lista com a relação e grave o espaço no comentário datado até lá.

O que a organização combinou para a edição, como o espaço, o valor, o prazo do pagamento, a troca de lugar e uma restrição como a de arara, fica no ponto de contato da edição, num comentário datado por bloco, na mesma rodada em que é lido, como `definir-negociacao` manda. Assim ninguém precisa reabrir a conversa para saber o que valeu.

No WhatsApp, leia a conversa desde o início, rolando até a primeira mensagem, por `usar-whatsapp-web`, antes de dizer que o histórico está incompleto. Peça a exportação só do que o WhatsApp Web não mostra, como a conversa feita por outro número, e diga quais edições ficaram sem fonte.

### Passo 4

Mostre o nome, o status e o link do que criou ou corrigiu, com o que preencheu sem perguntar.
Diga o que ficou vazio e o que depende de uma resposta.
A data do evento na resposta sai no formato da data com dia da semana. Calcule o dia da semana com a data, o horário e o fuso, como `escrever-data` manda, antes de responder. Não copie esse dia para o início da execução.
Não marque a tarefa como concluída.
Os itens do cronograma de horários, como montagem, início, fim, desmontagem e blocos, ligam sempre à oportunidade e, havendo ponto de contato correspondente, também a ele. A atividade formativa sem ponto de venda liga só à oportunidade.
Gravar o evento na agenda fica com `organizar-ponto-de-contato`, que segue `definir-agenda`.

## Problemas comuns

### Status ou data inventados na criação

Se você criar o ponto com o status da fase que a oportunidade sugere, ou com a data de uma reserva provisória, a página nasce com um fato que a pessoa não disse.

1. O status começa em Não iniciada, ou no de pré-produção com a inscrição confirmada ou a taxa paga, salvo o que a pessoa disser.
2. O início da execução só entra quando a pessoa disse a data ou a oportunidade a traz confirmada.
3. Reserva provisória não é data: pergunte, ou deixe vazio e diga que ficou vazio.
4. Início vazio: diga na resposta. Sem horário, grave só a data, como data única.

### Ponto criado fora das visões

Se você numerar só pela ordem visual, sem olhar o início dos outros pontos, ou deixar o ciclo e a ordem visual vazios, o número se repete, sai fora da ordem dos eventos e o ponto não aparece na visão por trimestre.

1. Numere pela ordem do início da execução, com data e hora: quem começa depois de todos recebe o maior número nos nomes mais um, e quem começa antes de um ponto numerado fica com o número dele e empurra os seguintes.
2. Preencha a ordem visual com esse número e o ciclo do período da data de início.
3. Ao achar ponto existente sem ciclo, preencha sem perguntar e diga. Número repetido ou fora da ordem do início: renumere sem perguntar e diga.

### Status que ficou para trás

Se você deixar o status de fase anterior num ponto cuja data já passou, a lista mostra uma fase que acabou.

1. Troque pelo de em andamento, sem perguntar, e diga o que trocou.
2. Não marque caixa fechado: ele depende do fechamento, em `fazer-fechamento`, que fecha os pontos em ordem.

### Negociação que só o WhatsApp sabe

Se você deixar a baia, o valor e a restrição combinados só na conversa, a próxima pergunta sobre a edição obriga a reabrir o WhatsApp, e o que foi negociado por outro número se perde.

1. Ligue o ponto à página do espaço e grave o combinado num comentário datado do ponto da edição, na mesma rodada.
2. Leia a conversa até a primeira mensagem antes de pedir a exportação.
3. Diga quais edições ficaram sem fonte e de onde viria cada uma.

### Atividade formativa virou ponto de venda

Se você criar o ponto de contato porque a oportunidade tem inscrição, cronograma, local, data ou custo, a lista ganha um ponto comercial em que nada foi vendido.

1. Pergunte se houve venda física ou digital antes de criar ou relacionar.
2. Sem venda, não crie nem associe o ponto. A atividade fica na oportunidade e no cronograma.
3. Oriente a despesa a usar a `Relação geral padrão das despesas`.

### Página repetida

Se você criar outro ponto com o nome de um que já existe, a lista ganha a edição duas vezes.

1. Busque o pedaço nas duas listas antes de criar.
2. Se já existe, use essa página e confira o Passo 3.
3. Se houver várias, pergunte. Não invente.

### Início vazio em silêncio

Se você terminar a criação com o início da execução vazio e não disser nada, a pessoa só descobre quando procura a data.

1. Diga na resposta que ficou vazio.
2. Diga o que falta para preencher.

### Despesa solta

Se você criar ou achar o ponto e não procurar as despesas que citam o evento, elas ficam sem ponto, e o fechamento sai sem esses custos.

1. Busque as despesas que citam o evento e não têm ponto.
2. Ligue-as ao ponto e diga quais ligou.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### crie a página nos pontos de contato dessa oportunidade

Busquei o pedaço do nome nas duas listas e achei uma oportunidade.
O ponto começava depois de todos, então numerei pelo maior número nos nomes mais um e liguei a oportunidade.
Preenchi a ordem visual e o ciclo do período da data.
Deixei o status em Não iniciada e o início vazio, porque a data era só uma reserva provisória.
Mostrei o nome, o status e o link, disse que o início ficou vazio e perguntei a data.

### esse ponto não aparece na visão por trimestre

O ponto estava sem ciclo e sem ordem visual.
Preenchi o ciclo pela data de início e a ordem visual pelo número do nome, e disse o que preenchi.

### os dois pontos estão com o número 34

Renumerei pela ordem do início: o que começa antes ficou com o 34, e o outro subiu, junto com os pontos seguintes, no nome e na ordem visual. Disse o que mudou.

### a feira de sábado ao meio-dia ficou com número maior que a festa de sábado às 14h

Os dois são no mesmo dia, mas a feira começa antes. Troquei os números no nome e na ordem visual, sem perguntar, e disse o que mudou.

### em quais baias a gente já ficou nessa feira?

Li os pontos de contato do grupo da feira e a conversa com a organização, desde a primeira mensagem. Liguei cada edição à página da baia, na lista de espaços do Mercado, somando as duas baias de um domingo em que mudamos de lugar, e pus num comentário datado de cada ponto o valor, o pagamento e a restrição de arara. Disse que duas edições foram negociadas por outro número e ficaram sem baia.

### o evento já passou e o ponto está em pré-produção

O caixa ainda não fechou. Troquei o status pelo de em andamento e disse o que mudou. Não marquei caixa fechado.

## Casos-limite

- A lista não está no workspace conectado: pare. Não use a lista de outro workspace.
- Nenhuma oportunidade: não crie aqui. Cadastrar fica com `criar-oportunidade`.
- Várias oportunidades com o mesmo pedaço: pergunte. Não escolha sozinho.
- O ponto já existe: não crie outro. Confira o Passo 3.
- A pessoa não deu a data e a oportunidade não a traz: crie sem início e diga que ficou vazio. O ciclo, sem data, a pessoa responde.
- A data é só reserva provisória: início vazio, dito na resposta.
- O dia da semana da fonte não bate com a data: sinalize. Não grave esse dia no campo do início.
- O pedido é saber se a oportunidade existe: siga `procurar-oportunidade`.
- O pedido é o que falta organizar, o evento na agenda ou a viagem: siga `organizar-ponto-de-contato`.
- Aula, curso, oficina, reunião ou outra atividade em que a empresa não vende: as instruções do projeto podem restringir o que vira ponto de contato. Na dúvida, confirme com a pessoa antes de criar.
- A pessoa confirma que não houve venda: não crie nem associe ponto de contato, e a despesa usa a `Relação geral padrão das despesas`. Sem esse valor, pergunte uma vez.

## Pegadinhas

- Existir oportunidade, inscrição, cronograma, local, data ou custo parece provar que houve venda. Não prova: pergunte.
- Participação confirmada ou taxa paga parece pedir o status de em andamento. O ponto ainda não começou: o status é o de pré-produção, salvo o que a pessoa disser.
- O próximo número parece sempre o maior mais um. O número segue o início da execução, com a hora: o ponto que começa antes de outro já numerado fica com o número dele.
- O ponto cancelado parece manter o número que já tinha. Ele perde o número e o seguinte ocupa o lugar.
- Renumerar parece só ajustar o nome e a ordem visual. Sem o comentário datado em cada página mudada, a auditoria não vê o que mudou nem por quê.
- Todo ponto de contato físico parece um pop-up numerado. Um showcase ou uma vitrine é ponto de contato sem ser feira, e não leva número.
- A ordem visual parece dizer o próximo número. Ela pode estar vazia num ponto antigo. O número vem do nome.
- O ciclo parece detalhe. Sem ele o ponto some da visão por trimestre.
- O ciclo do trimestre atual parece servir. O ciclo é o do período da data de início.
- Uma reserva na agenda parece data de execução. Reserva provisória não é data confirmada.
- O dia do lembrete parece a data do ponto. É o prazo da tarefa.
- Uma despesa lançada para o evento parece ligada a ele. Sem a relação, ela não entra no fechamento.
- Um intervalo de um dia só parece data. Sem horário, é data única.
- O WhatsApp Web parece guardar o combinado. Só o ponto de contato o mostra sem reabrir a conversa, e o que foi negociado por outro número nem aparece ali.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
