---
name: dividir-mensagem
description: Decide como o rascunho de uma mensagem sai, em mensagens curtas por ideia, numa só ou em partes numeradas pelo limite de caracteres, e devolve as mensagens na ordem do envio com a contagem de cada uma. Usada quando um texto de WhatsApp vai ser mostrado ou enviado, ou quando passa do limite. Não serve para escrever o texto, enviar a mensagem nem decidir o tom.
metadata:
  author: jimmyandrade
  version: "0.4.1"
  related:
    - enviar-mensagem-no-whatsapp
    - comunicar-novidade-do-produto
    - evoluir-habilidade
---

# Dividir mensagem

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Dividir em mensagens curtas`: `sim` divide o rascunho em mensagens, uma por ideia. `não` não divide por ideia: o rascunho vai inteiro, até o `Limite de caracteres por mensagem`.
"Dividir em mensagens curtas": "sim"
# `Vários assuntos no rascunho` vale quando o rascunho tem mais de um assunto. `mensagens separadas` manda uma mensagem por assunto, na ordem do envio. `lista numerada` manda uma mensagem, dentro do `Limite de caracteres por mensagem`, com a abertura e um item numerado por assunto, para a pessoa responder pelo número.
"Vários assuntos no rascunho": "mensagens separadas"
# `Mensagem única para` lista os tipos de mensagem que não se dividem por ideia e vão numa mensagem, dentro do `Limite de caracteres por mensagem`, como um status de demanda para alguém do time.
"Mensagem única para": []
# `Comunicado numa mensagem só`: `sim` não divide o comunicado de produto por ideia, e ele vai numa mensagem dentro do `Limite de caracteres por mensagem`. `não` segue `Dividir em mensagens curtas`.
"Comunicado numa mensagem só": "sim"
# `Fechamento em mensagem separada`: `sim` manda o fechamento numa mensagem própria, depois das outras. `não` deixa a despedida no fim da última mensagem. Com `Última mensagem que convida a abrir` em `sim`, o fechamento é a frase que convida a abrir, e a despedida vai no fim da mensagem anterior.
"Fechamento em mensagem separada": "sim"
# `Última mensagem que convida a abrir`: `sim` faz da última mensagem enviada uma frase curta que desperta na pessoa a vontade de abrir a conversa, porque a lista de conversas mostra só a última. `não` deixa a última mensagem como o rascunho a trouxe.
"Última mensagem que convida a abrir": "sim"
# `Limite de caracteres da última mensagem` é o tamanho máximo da frase que convida a abrir, para ela caber inteira na prévia da lista de conversas.
"Limite de caracteres da última mensagem": 60
# `Limite de caracteres por mensagem` é o tamanho acima do qual o canal corta a mensagem com "Ler mais" e quem lê perde o fim. Cada mensagem enviada cabe nele, e o padrão vale quando o projeto não muda o número. O limite vale para todo tipo de rascunho.
"Limite de caracteres por mensagem": 600
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

O endereço vai numa mensagem própria, só com ele, para quem recebe copiar de uma vez: rua, número, complemento, bairro e, quando houver, cidade e CEP, sem saudação, frase de abertura nem pontuação no fim.
Ela vem logo depois da mensagem que o anuncia, e vale para todo rascunho, também com `Dividir em mensagens curtas` em `não`, em tipo de `Mensagem única para`, no comunicado e na lista numerada.

Com `Dividir em mensagens curtas` em `sim`, como as pessoas costumam escrever no WhatsApp, divida o rascunho em mensagens, uma por ideia.

Dois assuntos, como uma análise que se espera e uma extensão que se pede, nunca dividem o mesmo parágrafo. Eles seguem `Vários assuntos no rascunho`, e não a divisão por ideia.

Um aviso com o anexo, o pedido de confirmação dele e uma pergunta sobre outro tema são três assuntos. Com `mensagens separadas`, o aviso vai com o anexo numa mensagem, o pedido de confirmação noutra, e o outro tema numa terceira, nessa ordem. A saudação do período fica só na primeira.

Um rascunho de um tipo listado em `Mensagem única para` não se divide por ideia: vai numa mensagem, com uma linha em branco entre as ideias, até o limite, com o endereço à parte.

Com `Comunicado numa mensagem só` em `sim`, o comunicado de produto também não se divide por ideia, como `comunicar-novidade-do-produto`, do plugin `engineering`, manda. Um pedido que acompanha o anúncio vai em outra mensagem, depois do comunicado.

Com `Fechamento em mensagem separada` em `sim`, o fechamento vai numa mensagem própria, a última.

Com `Última mensagem que convida a abrir` em `sim`, a última mensagem enviada é uma frase curta, até `Limite de caracteres da última mensagem`, que desperta na pessoa a vontade de abrir, porque a lista de conversas mostra só ela.
A frase nasce do próprio texto, como a pergunta que a pessoa quer ver respondida ou o próximo passo que a espera, e não promete o que o texto não traz nem inventa urgência.

A despedida, como um abraço ou um agradecimento, vai no fim da mensagem anterior, e a frase que convida a abrir não repete o que a mensagem anterior já disse. Um rascunho de uma mensagem só ganha essa frase como segunda mensagem. O limite do Passo 2 vale para a frase.

Quando o texto termina num pedido, o pedido é a própria frase que convida a abrir: ele sai como a última mensagem, curto e com o motivo de a pessoa responder já, e não fica num parágrafo da mensagem anterior. O agradecimento e o resto ficam na mensagem anterior. Mostre o rascunho já dividido assim, em blocos separados, e não numa mensagem só.

### Passo 2

Conte os caracteres de cada mensagem do texto aprovado. Acima de `Limite de caracteres por mensagem`, divida em partes que cabem no limite, na mesma ordem, cortando só entre parágrafos ou entre itens de lista, nunca no meio de uma frase nem de um item numerado. Numa lista numerada, cada parte mantém o número do item.

A saudação fica na primeira parte, e o fechamento pode ser uma parte à parte.

O limite vale para todo rascunho, inclusive os de `Mensagem única para`, o comunicado e a lista numerada, e mesmo quando o pedido diz "uma mensagem só" ou "sem dividir". Nesse caso avise uma vez, antes do sim, que o texto passa do limite e vai em partes. Envie como mensagem única só se a pessoa insistir por escrito depois do aviso.

### Passo 3

Devolva as mensagens na ordem do envio, numeradas (Mensagem 1, Mensagem 2), com a contagem de caracteres de cada uma, para o sim da pessoa valer para elas. Cada parte sai inteira, depois da anterior, uma de cada vez.

Mostre cada mensagem num bloco de código próprio, na ordem do envio, para o texto inteiro ficar à vista e a formatação do canal sobreviver à cópia. Uma mensagem por assunto quando o texto vai dividido. Um texto em partes leva "Mensagem N de M" e a contagem de caracteres de cada bloco.

### Passo 4

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Endereço dentro da frase

Se você escrever o endereço no meio de um parágrafo, quem recebe precisa selecionar o trecho à mão ou copiar a mensagem inteira e apagar o resto.

1. Tire o endereço da frase e deixe nela só o anúncio, como "A entrega pode ser neste endereço:".
2. Ponha o endereço na mensagem seguinte, sozinho.
3. Mostre as duas em blocos separados, com a contagem de cada uma.

### Texto acima do limite enviado inteiro

Se você mandar numa mensagem só o texto que passa do limite, o canal corta o fim com "Ler mais" e a pessoa que lê perde o pedido.

1. Conte os caracteres de cada mensagem antes de pedir o sim.
2. Acima do limite, divida entre parágrafos ou itens de lista.
3. Mostre as partes numeradas com a contagem de cada uma.

### Pedido escondido no parágrafo da mensagem anterior

Se você mostrar o rascunho numa mensagem só, com o pedido num parágrafo do meio, a pessoa que aprova corrige à mão e a lista de conversas mostra um texto longo.

1. Divida antes de mostrar: o agradecimento numa mensagem, o pedido noutra.
2. Feche com o pedido curto e o motivo de responder já, como "Pode nos confirmar o valor à vista? Só falta essa informação para fazermos o Pix".
3. Mostre as duas mensagens em blocos separados, com a contagem de cada uma.

### Dois assuntos no mesmo parágrafo

Se você juntar um pedido de resposta com outro no mesmo parágrafo, a pessoa responde um e esquece o outro.

1. Siga `Vários assuntos no rascunho`.
2. Em mensagens separadas, mande uma por assunto, na ordem: o aviso com o anexo, o pedido de confirmação e depois o outro tema. Um assunto sigiloso vai só na conversa de quem pode saber dele.
3. Na lista numerada, abra com o contexto e dê um item por assunto.

### Última mensagem que só se despede

Se você terminar com "um abraço" ou "obrigado" sozinho, a lista de conversas mostra a despedida e a pessoa não vê motivo para abrir.

1. Ponha a despedida no fim da mensagem anterior.
2. Termine com uma frase curta, dentro de `Limite de caracteres da última mensagem`, que desperte a vontade de abrir.
3. Tire a frase do texto: a pergunta a responder ou o próximo passo, sem urgência inventada.

### Pedido junto do comunicado

Se você puser o pedido na mesma mensagem do comunicado de produto, o comunicado perde a leitura limpa e o pedido passa despercebido.

1. Mande o comunicado numa mensagem só.
2. Mande o pedido em outra mensagem, depois.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### um aviso de pagamento, o comprovante e um pedido de confirmação, com despedida

Dividi por ideia: o aviso numa mensagem e o pedido noutra, com a despedida no fim do pedido. Fechei com uma frase curta que convida a abrir, tirada do pedido ("Consegue confirmar hoje?"). Todas cabiam no limite. Mostrei as três numeradas, com a contagem de cada uma.

### o comprovante de um pagamento, o pedido de confirmação e uma pergunta sobre tecido

Eram três assuntos, então saíram três mensagens, nesta ordem: o aviso com o comprovante e a saudação, o pedido para confirmar que está tudo certo e a pergunta sobre o tecido. Nenhuma ficou como parágrafo da outra. Mostrei as três numeradas, com a contagem de cada uma.

### um texto de 900 caracteres com saudação, três parágrafos e despedida

Passava do limite. Cortei entre parágrafos em duas partes, deixei a saudação na primeira e a despedida no fim da segunda. Acrescentei a frase curta que convida a abrir como terceira mensagem. Mostrei as três com a contagem, para o sim valer para as três.

## Casos-limite

- O pedido diz "uma mensagem só" e o texto tem um endereço: o endereço vai à parte mesmo assim, e a resposta diz isso antes do sim.
- O pedido diz "uma mensagem só" e o texto passa do limite: avise uma vez, antes do sim, e envie em partes. Só envie inteiro se a pessoa insistir por escrito.
- O rascunho é de um tipo em `Mensagem única para` e passa do limite: o limite vale, e ele vai em partes.
- A lista numerada passa do limite: corte entre itens e mantenha o número de cada item.
- Uma frase sozinha passa do limite: corte no fim de uma frase anterior, nunca no meio.
- O texto não tem pergunta nem próximo passo para virar a frase que convida a abrir: use uma frase curta com o assunto da mensagem e não invente urgência. Se nada cabe sem prometer o que o texto não traz, deixe a última mensagem como o rascunho trouxe e diga isso à pessoa.
- A frase que convida a abrir passa de `Limite de caracteres da última mensagem`: encurte, sem cortar no meio de uma palavra.

## Pegadinhas

- O endereço parece parte da frase que o anuncia. Junto dela, a cópia leva a frase inteira.
- "Uma mensagem só" parece pedir para ignorar o limite. O limite vale para todo rascunho, e o aviso vem uma vez, antes do sim.
- O comunicado numa mensagem só parece isento do limite. Ele também vai em partes quando passa.
- A despedida sozinha parece o fechamento certo. Com `Última mensagem que convida a abrir` em `sim`, a despedida vai no fim da mensagem anterior, e o fechamento é a frase curta que desperta a vontade de abrir.
- A frase que convida a abrir parece licença para chamar a atenção a qualquer custo. Ela nasce do texto e não inventa urgência nem promete o que ele não traz.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
