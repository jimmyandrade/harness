---
name: escrever-mensagem-de-conversa
description: Escreve a mensagem de WhatsApp a cliente, possível parceria ou pessoa que a marca quer cultivar como conversa, e não comunicado, em primeira pessoa e na ordem de quem fala. Usada na primeira mensagem, no agradecimento por uma compra ou no convite a uma parceria. NÃO serve para aviso de status, comunicado de produto, recusa nem para dividir ou enviar.
metadata:
  author: jimmyandrade
  version: "0.1.1"
  related:
    - rascunhar-mensagem
    - dividir-mensagem
    - redigir-com-tom-de-voz
    - comparar-mensagem-enviada
    - evoluir-habilidade
---

# Escrever mensagem de conversa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Horário de trabalho`: o da entrada `Global`. A mensagem que sai fora dele traz o motivo do horário. Vazio, não traz.
"Horário de trabalho": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Escreva em primeira pessoa, na voz de quem assina, e use "a gente" quando fala pela empresa. A pessoa lê alguém falando, e não a empresa avisando. O nome de quem assina e a apresentação seguem `rascunhar-mensagem`.

### Passo 2

Monte as mensagens na ordem em que uma pessoa falaria, cada ideia numa mensagem curta, que `dividir-mensagem` confere depois:

1. A saudação com o nome da pessoa.
2. O motivo do horário, em mensagem própria, quando ela sai fora do `Horário de trabalho`: diz o que de fato aconteceu, sem desculpa genérica.
3. O agradecimento pelo que aconteceu, como a visita ou a compra com a data, e um desejo para a pessoa.
4. O momento dela, como um fim de ano corrido, reconhecido antes do pedido.
5. O pedido, que diz o que a gente quer e por que combina, em vez de só perguntar quando ela pode.
6. A despedida da hora, como "Boa noite" à noite.

Quando a mensagem responde a uma proposta da pessoa, como um convite para um café, abra pela resposta, como "Vamos sim!", antes do agradecimento e do resto.

### Passo 3

Cite só o que a conversa e o cadastro confirmam: o encontro, a compra, a data. Sem fonte, a frase sai. Nunca escreva um combinado, uma data ou um encontro que ninguém confirmou.

O que depende de quem vende ou presta o serviço, como o que um pagamento cobre ou o que uma nota fiscal inclui, vai como pergunta de confirmação, com "certo?" no fim, e não como afirmação.

Deixe de fora o que a pessoa acabou de dizer e o que ela não pediu para saber, como o valor que ela confirmou ou a agenda interna da marca. Entra só o que ajuda a pessoa a responder.

### Passo 4

Antes de mostrar, valide o texto no vocabulário, como `redigir-com-tom-de-voz` manda. Quem assina pode mandar a própria versão no lugar do rascunho: compare as duas por `comparar-mensagem-enviada` e grave cada diferença.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Comunicado no lugar de conversa

Se você escrever a mensagem a uma possível parceria num bloco só, com agradecimento de praxe e pergunta seca, ela soa como um texto de balcão e quem assina acaba mandando outro por conta própria.

1. Escreva em primeira pessoa, uma ideia por mensagem.
2. Agradeça pelo que a conversa confirma e deixe um desejo.
3. Reconheça o momento da pessoa antes do pedido.

### Combinado inventado

Se você abrir com "como combinamos" ou citar um encontro sem fonte, a pessoa estranha o que nunca houve e perde a confiança no resto.

1. Releia a conversa e o cadastro.
2. Cite só o que eles confirmam.
3. Sem fonte, tire a frase.

### Pedido seco

Se você fechar com "quando a gente pode conversar?", a pessoa responde uma agenda e não sente interesse.

1. Diga o que a gente quer e por que combina com ela.
2. Reconheça o momento dela antes.

### Afirmação onde cabia pergunta

Se você afirmar a quem vende o que o pagamento cobre, a pessoa responde só "sim" ou corrige em silêncio, e o combinado fica sem a confirmação dela.

1. Escreva o fato como pergunta de confirmação, com "certo?" no fim.
2. Guarde a resposta dela no registro da conversa.

### Mensagem com o que ninguém pediu

Se você repetir o valor que a pessoa acabou de confirmar, ou contar a agenda da marca a quem só perguntou o dia, a mensagem se alonga e a pergunta se perde.

1. Corte o que a pessoa já disse.
2. Responda primeiro ao que ela propôs e dê só o dado que ajuda a responder.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Mande o primeiro oi a quem comprou o chaveiro e pode virar parceiro, à meia-noite

Escrevi sete mensagens curtas: a saudação com o nome, o motivo do horário (chegamos em casa da desmontagem), o agradecimento pela visita, o agradecimento pela compra com a data e o desejo de que o chaveiro leve gente até a pessoa, o pedido depois de reconhecer o fim de ano corrido, a razão de a proposta combinar com a gente e a despedida "Boa noite".

## Casos-limite

- O contato é uma pessoa que só pede um dado: responda curto, sem esta ordem.
- A mensagem avisa um status ou uma recusa: não é esta skill.
- O horário passa da meia-noite: a despedida segue a hora do envio.

## Pegadinhas

- Um texto correto parece uma boa mensagem. A possível parceria lê uma conversa, e o texto de balcão não convence.
- "Obrigado por responder" parece educado. Agradeça pelo que a pessoa fez de verdade.
- O rascunho completo parece mais cuidadoso. Jimmy enviou à fornecedora uma versão mais curta, com o fato em pergunta, e à cliente respondeu primeiro ao convite e pediu a semana dela antes de contar a nossa.
- O agradecimento parece completo sem o desejo. Sem o desejo, ele é só praxe.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
