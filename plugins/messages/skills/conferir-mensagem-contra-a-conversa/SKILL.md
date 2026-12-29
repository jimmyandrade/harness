---
name: conferir-mensagem-contra-a-conversa
description: Confere cada pergunta e cada afirmação de uma mensagem contra a conversa de destino e as fontes antes de mostrá-la, tirando o que já foi dito e separando pedidos e ofertas. Usada por quem escreve ou envia uma mensagem a uma pessoa ou organização. NÃO serve para escrever o tom, ler a conversa nem enviar.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  related:
    - acompanhar-veiculo
    - consultar-responsavel-pela-oportunidade
    - definir-tarefa
    - enviar-mensagem-no-whatsapp
    - ler-conversa-no-whatsapp
    - procurar-antes-de-perguntar
    - redigir-mensagem-para-uma-pessoa
    - evoluir-habilidade
---

# Conferir mensagem contra a conversa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Empresa de quem compra` é o nome, na lista de empresas do projeto, da empresa que compra. O CNPJ e a razão social do pedido de nota fiscal vêm da página dela. Vazio, é a empresa dona do projeto.
"Empresa de quem compra": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades dos plugins `opportunities` e `travel` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

Releia a conversa de destino no canal três vezes: antes de rascunhar, antes de mostrar o texto e pedir o sim, e imediatamente antes de enviar. Cada vez é uma leitura nova, desde a última mensagem lida, e não a de antes.

Em cada leitura, confira se a mensagem, ou o pedido dela, já saiu, por quem e quando, inclusive por nós horas antes, e se a outra parte escreveu depois da última leitura. Já enviada: não rascunhe de novo, diga à pessoa o que saiu e o que a outra parte respondeu. Mensagem nova, inclusive depois do sim: o envio para, e o rascunho volta à pessoa respondendo a ela, sem o dado que a conversa já corrigiu.

O que o contato escreveu depois da última mensagem nossa e ficou sem resposta, como uma pergunta, um convite, uma notícia ou um elogio, recebe resposta primeiro, de forma concreta e com o calor dele, e só depois vem o assunto novo. Se a espera passou de alguns dias, o texto pede desculpa pela demora e diz o que mudou desde então.

Antes de escrever, confira cada pergunta do texto contra a conversa de destino inteira, inclusive a mensagem citada. A pergunta já respondida, pelo contato ou pela pessoa na conversa da sessão, sai, mesmo quando outra fonte mais antiga diverge: mostre a divergência à pessoa, não ao contato. Sai também a que o site ou o cadastro da empresa já responde, como o horário de funcionamento.

Quando o contato fala por uma organização, a resposta pode estar na conversa de outra pessoa dela. Antes de perguntar ou cobrar, leia as conversas de todas as pessoas da organização que já falaram conosco, no canal e no histórico que o projeto guarda, como o backup da conversa, os comentários da página do assunto e as notas de reunião. O canal que perdeu mensagens não prova que nada foi dito.

A confirmação vale para a data, o lugar e a edição de que ela falava. Quando um deles mudou depois, o ponto volta a ser pergunta, e o texto diz o que mudou.

Tire o que já foi dito ou confirmado, inclusive o que o contato contou de si, sem listar de volta, e diga antes o que o texto acrescenta. O dado que ele traz sem pergunta nossa e vai na mensagem, como a chave de pagamento, entra como confirmação, não como pergunta. Se tudo já foi dito, não escreva e diga isso.

Leia cada resposta como resposta à pergunta como foi escrita. Uma pergunta sem dia, sem janela e sem condição, respondida com "pode" ou "sim", vale para tudo o que ela cobria. Não estreite a resposta com uma condição que a pergunta não tinha, e não repita a pergunta para pedir mais detalhe.

Palavra de tempo relativo no texto, como "ontem", "hoje" e "agora há pouco", conta a partir do dia e da hora da mensagem que ele responde, comparados com o relógio de agora. Responda à última mensagem do contato, e não a uma anterior. Na dúvida sobre o dia, cite o conteúdo da mensagem, sem dizer quando ela chegou.

Antes de mostrar o texto, diga o que o contato respondeu, com as palavras dele e o horário.

### Passo 2

A mesma pessoa ou empresa pode ter mais de um pedido aberto, como duas impressões em materiais diferentes. Liste os pedidos abertos com ela. A mensagem diz de qual pedido trata, pelo material e pelo uso. Com mais de um, numere cada um, com o material e o que precisa agora, como o prazo. Resposta que não diz a qual pedido responde: confirme de qual ele falava, antes de seguir.

O pedido de nota fiscal é nosso e leva o CNPJ e a razão social da `Empresa de quem compra`, lidos da página dela na lista de empresas do projeto. Nunca pergunte ao vendedor em nome de quem a nota sai, nem peça esses dados à pessoa. Quem pagou o Pix, mesmo de uma conta pessoal, não muda o CNPJ da nota.

Confira no manual da oportunidade cada exigência do organizador, como a janela de montagem, e use a que ele dá.
Mensagem a uma organização sobre espaço, formato ou inscrição: `consultar-responsavel-pela-oportunidade`.

A resposta que confirma interesse diz de qual oferta fala, pela organização e pelo formato. Duas ofertas parecidas, no mesmo lugar ou perto das mesmas datas, não entram na mesma frase.

Ao confirmar mobiliário, estrutura ou equipamento, diga quem fornece e quem leva cada item, sem lista única. O que a conversa não diz vira pergunta.

Antes de propor, aceitar ou combinar data, hora, lugar, retirada, coleta, entrega, encontro ou prazo, o envio confere a agenda e a viagem, como `enviar-mensagem-no-whatsapp` manda. Escreva só o que cabe.

Quando o mesmo texto vai para vários destinos, como uma resposta a cada empresa de uma lista, leia a conversa de cada destino antes de montar o texto. Quem já recusou, como a empresa que não faz o serviço, ganha à parte um agradecimento curto, que não repete a nossa recusa, e fica fora do texto comum. Mostre os dois juntos, para aprovar cada um.

Uma mensagem que diz que um trabalho está em andamento, foi registrado ou foi feito leva o link da tarefa, da página ou do pull request que mostra esse registro. Sem esse registro, crie-o antes, como `definir-tarefa` manda, ou pergunte onde ele está.

O que a pessoa ditou duas vezes sai uma vez, e mensagem que ela não escreveu não entra.

Quando o contato fez um pedido, no grupo, por e-mail ou por mensagem, liste o que ele pediu, item por item, antes de redigir: assunto, nome da marca no corpo, número e tipo de anexos, texto curto de apresentação, prazo e canal. Confira o rascunho contra a lista antes de pedir o sim e diga à pessoa o item que falta, em vez de mandar sem ele.

Quando outra sessão ou ferramenta devolve reescrito um texto que a pessoa já aprovou, compare-o com o aprovado palavra por palavra e mostre a diferença à pessoa antes de enviar.

### Passo 3

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Resposta lida como incompleta

Se você disser que a resposta não cobre o dia ou a janela, e a pergunta não os citava, o texto repete a pergunta e a pessoa vai ler a conversa à mão.

1. Compare a resposta com a pergunta como foi escrita, e não com o que você gostaria de saber.
2. Diga à pessoa a resposta do contato, com as palavras dele e o horário.
3. Pergunte de novo só o que a pergunta anterior não cobria.

### Cobrança do que outra pessoa da organização já respondeu

Se você ler só a conversa de quem vai receber a mensagem, ou só o que o aplicativo ainda mostra, o texto cobra o que uma colega dela já confirmou, ou repete como certo o que deixou de valer.

1. Liste as pessoas da organização que já falaram conosco e leia a conversa de cada uma, no canal e no histórico guardado.
2. Para cada pergunta, anote quem respondeu, quando e sobre qual data ou edição.
3. Tire a já respondida. A que valia para outra data ou outro lugar fica, com o que mudou.

### Pedidos misturados com o mesmo contato

Se você escrever a pergunta sem dizer de qual pedido ela trata, o contato responde pensando em outro.

1. Liste os pedidos abertos com ele e diga na mensagem de qual trata.
2. Com mais de um, numere cada um, com o material e o que precisa agora.
3. Resposta que não diz a qual pedido responde: confirme de qual ele falava.

### Andamento sem o link

Se você escrever que a investigação já começou sem o link da tarefa, quem pediu não tem onde acompanhar e volta a perguntar.

1. Ponha na mensagem o link do registro do trabalho.

### Palavra de tempo errada na mensagem

Se você escrever "ontem" ou "hoje" sem comparar com o dia da mensagem que responde, o texto responde a uma mensagem anterior e mostra que você não leu a conversa até o fim.

1. Compare o dia e a hora da mensagem respondida com o relógio de agora.
2. Responda à última mensagem do contato.
3. Na dúvida sobre o dia, cite o conteúdo, sem dizer quando chegou.

### Rascunho sobre conversa desatualizada

Se você mostrar o texto e pedir o sim sem reler a conversa, ela pode já ter o mesmo pedido, enviado por nós, e mensagens novas da outra parte. O rascunho repete o pedido e traz um dado que a conversa já corrigiu.

1. Releia a conversa no canal antes de rascunhar, antes de pedir o sim e imediatamente antes de enviar.
2. Confira se a mensagem, ou o pedido dela, já saiu, por quem e quando, e se a outra parte escreveu depois da última leitura.
3. Já enviada: não rascunhe, diga o que saiu e o que a outra parte respondeu. Mensagem nova: o rascunho responde a ela.

### Rascunho que ignora o que ficou pendente

Se você tratar só do assunto novo, a mensagem ignora o que o contato escreveu e ficou sem resposta, e soa distante de quem esperou dias.

1. Leia a conversa desde a última mensagem nossa e liste o que ele perguntou ou contou.
2. Responda a isso primeiro, de forma concreta e com o calor dele, e depois entregue o assunto novo.
3. Com a espera de alguns dias ou mais, peça desculpa pela demora e diga o que mudou.

### Pedido do contato esquecido

Se você rascunhar sem listar o que o contato pediu, o texto sai sem um item, como o texto curto de apresentação, e o envio é refeito.

1. Liste o pedido item por item: assunto, nome da marca no corpo, número e tipo de anexos, texto de apresentação, prazo e canal.
2. Confira o rascunho contra a lista antes do sim.
3. Diga à pessoa o item que falta.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o Pedro respondeu "Pode sim, já adicionamos aqui" à pergunta sobre o carro entrar na montagem, sem citar o dia

Li a resposta como a da pergunta: o carro pode entrar na montagem, em qualquer janela. Citei à pessoa as palavras dele e o horário e tirei a pergunta do texto. Perguntei só o que faltava.

### Cobre da Ana a confirmação da feira remarcada; o Caio, da mesma organização, também fala conosco, e o aplicativo perdeu o histórico

Li o backup das duas conversas. A Ana já tinha garantido o valor pago na nova data, e essa pergunta saiu. O Caio tinha confirmado o endereço, mas o da data cancelada, que foi interditado: perguntei qual é o novo.

### Peça o reenvio dos documentos à pousada, no chat da plataforma

Reli o chat antes do texto: a pessoa já tinha pedido os documentos às 9h, e a pousada respondeu às 11h com a lista corrigida. Não rascunhei de novo: disse o que saiu e o que a pousada respondeu, e perguntei se ela queria responder à lista nova.

### Confirme a Flora para a feira de março; ela perguntou como estamos e elogiou a última edição, há duas semanas

Respondi primeiro ao que ela deixou: pedi desculpa pela demora, contei como estamos e agradeci o elogio, com o calor dela. Só depois confirmei março.

### Mande as três fotos para a organização, que pediu também um texto apresentando a marca

Listei o pedido: três fotos, texto curto de apresentação, assunto específico e nome da marca no corpo. O rascunho não tinha o texto de apresentação: disse isso à pessoa e só pedi o sim depois de ele entrar.

## Casos-limite

- Tudo o que o texto diria já foi dito: não escreva e diga isso.
- A fonte mais antiga diverge da resposta do contato: mostre a divergência à pessoa, não ao contato.
- A outra parte escreveu depois do sim: não envie. Devolva o rascunho à pessoa com a mensagem nova.

## Pegadinhas

- "A mesma mensagem para cada uma" parece pedir um texto só. Quem já recusou não precisa ouvir nossa recusa: leia cada conversa e prepare antes o texto à parte.
- Uma resposta curta parece incompleta quando não repete o detalhe que a conversa já traz. Ela responde a pergunta como foi escrita: confira o texto dela antes de achar que falta algo.
- O dado que o contato pede, como a placa do carro, parece pedir resposta da pessoa. Ele costuma estar no cadastro: procure antes por `acompanhar-veiculo` e `procurar-antes-de-perguntar`.

- A leitura feita para rascunhar parece valer até o envio. Entre o rascunho e o sim, a conversa pode ter ganhado o mesmo pedido, mandado por nós, ou uma correção da outra parte: leia de novo.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
