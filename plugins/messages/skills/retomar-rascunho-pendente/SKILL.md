---
name: retomar-rascunho-pendente
description: Guarda e retoma o rascunho de mensagem não enviado, mostrado inteiro sempre que é citado, em resposta ou em registro, e conferido na conversa antes de ser oferecido de novo. Usada quando um rascunho fica para outro turno ou a pessoa pergunta por um texto que ficou para trás. Não serve para escrever, dividir nem enviar a mensagem.
metadata:
  author: jimmyandrade
  version: "0.1.3"
  related:
    - enviar-mensagem-no-whatsapp
    - ler-conversa-no-whatsapp
    - evoluir-habilidade
---

# Retomar rascunho pendente

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Entrega dos rascunhos` é `chat` ou `artefato`. Com `artefato`, os rascunhos pendentes ficam numa página única, aberta no painel da sessão, com uma caixa de marcar o que já foi enviado.
"Entrega dos rascunhos": "chat"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Receba de `enviar-mensagem-no-whatsapp` o rascunho que não saiu no turno: o texto, a conversa de destino e a mensagem citada.

O texto redigido e não enviado volta inteiro, num bloco, com o destino, na mensagem final de toda resposta que o cita, junto com o pedido do sim, e vai de novo em cada turno que deixa o envio pendente.

O quadro de próximo passo, que mostra só a pergunta, não substitui o bloco: com a aprovação perguntada nele, o texto ainda vai inteiro na mensagem final, e o escrito antes do quadro pode ser cortado.

Isso vale também quando a resposta só pergunta se o rascunho segue, muda ou é descartado. Chamá-lo pelo assunto, como "o rascunho sobre a Ana", não basta, porque a pessoa pode não lembrar o que ele dizia.

O texto inteiro vai também quando o pedido é outra ação sobre o rascunho, como gravá-lo num arquivo ou conferir se já foi enviado, e quando o rascunho entra num registro que outra sessão ou a pessoa vai ler, como a lista de rascunhos de um relatório de leitura. Registro com só o título do rascunho obriga quem lê a pedir o texto.

### Passo 2

Antes de oferecer de novo um rascunho que ficou pendente, numa pergunta ou num botão, leia a conversa de destino desde que ele foi redigido, como `ler-conversa-no-whatsapp` manda.

O texto que a pessoa já mandou por conta própria, ou de um assunto que se resolveu, sai da pergunta e da lista, e a resposta diz quando ele foi enviado ou resolvido.

O que ainda falta volta para `enviar-mensagem-no-whatsapp`, que tira do texto o que já foi dito e pede o sim de novo.

### Passo 3

Com `Entrega dos rascunhos` em `artefato`, o rascunho nunca fica só no chat: uma página única, aberta no painel, guarda cada rascunho como registro num banco dela, com a ordem, o título, o destino com link, o texto, uma nota, se foi enviado e quando, e uma caixa de marcar como enviado.

O rascunho novo entra no fim e o enviado desce para `Já enviados`. Atualize a mesma página, leia a marca de cada registro antes de mudar a lista e nunca desmarque o que a pessoa marcou. A resposta cita a página.

Sem a ferramenta de página, entregue no chat e diga isso.

### Passo 4

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Rascunho chamado pelo assunto

Se você perguntar se "o rascunho sobre a Ana" segue, sem o texto, a pessoa não lembra o que ele dizia e precisa perguntar qual era.

1. Mostre o texto inteiro, num bloco, com o destino.
2. Faça a pergunta depois do texto, na mesma resposta.

### Rascunho citado numa ação que não é o envio

Se você perguntar "posso gravar os dois rascunhos?" ou listar rascunhos num relatório só pelo nome, a pessoa e a sessão que lê não sabem quais são, e a pergunta fica sem resposta.

1. Mostre o texto inteiro de cada rascunho, num bloco, com o destino, antes de pedir a decisão.
2. No registro que outra sessão vai ler, grave o texto inteiro, nunca só o título.
3. Rascunho cujo texto você não tem mais, como depois de um resumo da conversa: diga isso e procure o texto no registro antes de citá-lo.

### Rascunho antigo oferecido sem conferir

Se você oferecer enviar um rascunho de dias atrás sem ler a conversa, a pessoa pode reenviar o que já mandou por conta própria, ou falar de um assunto que já se resolveu.

1. Leia a conversa de destino desde que o rascunho foi redigido.
2. Tire da pergunta o que já foi enviado ou resolvido, e diga quando.
3. Ofereça só o que ainda falta.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### descarto o rascunho para a Ana e cuido do outro pedido?

Antes de perguntar, li a conversa da Ana desde o dia do rascunho. A pessoa já tinha mandado a mesma informação no grupo, e o assunto tinha se resolvido dois dias depois. Disse isso, com as datas, e não ofereci o envio.

### Posso gravar os dois rascunhos e conferir se foram enviados?

A pergunta citava "os rascunhos da Cmanequim e da Zabe" sem texto, e a pessoa respondeu "Quais rascunhos?". Refiz a resposta com o texto inteiro de cada um, o destino e o motivo, e só então pedi a decisão.

## Casos-limite

- O rascunho foi enviado em outra sessão: a conversa mostra o envio. Tire da lista e diga o horário.
- A conversa não carrega as mensagens do dia do rascunho: diga que o histórico pode estar incompleto antes de oferecer o envio.

## Pegadinhas

- O widget parece guardar o rascunho. Ele sobe com a conversa e some, e a pessoa não acha o que ficou pendente. O artefato com os rascunhos pendentes fica no mesmo endereço.
- Um rascunho chamado pelo assunto parece identificado. Dias depois, a pessoa não lembra o texto.
- Citar o rascunho para gravar, conferir ou descartar parece falar de algo que a pessoa já conhece. Ela pode não lembrar, e a sessão que lê o registro nunca o viu: o texto vai inteiro em toda citação.
- Um rascunho antigo que não saiu desta conversa parece ainda por enviar. A pessoa pode tê-lo mandado por conta própria, ou o assunto pode ter se resolvido.
- A caixa de marcar parece só do agente. A pessoa também a marca, e a marca dela não se desfaz.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
