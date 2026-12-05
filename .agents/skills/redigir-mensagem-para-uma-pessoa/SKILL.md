---
name: redigir-mensagem-para-uma-pessoa
description: Escreve a mensagem que sai de uma pessoa, a `Pessoa que fala`, e continua a conversa que já houve, com a conversa lida, o perfil de tom de quem recebe, o tratamento, o nome e a saudação conferidos. Usada quando o texto vai para uma pessoa, mesmo sem dizer rapport. NÃO serve para texto da marca para o público, enviar a mensagem, ler a conversa nem cadastrar a pessoa.
metadata:
  author: jimmyandrade
  version: "0.3.1"
  aliases:
    - escrever-mensagem-de-conversa
  related:
    - redigir-com-tom-de-voz
    - enviar-mensagem-no-whatsapp
    - dividir-mensagem
    - comparar-mensagem-enviada
    - conversar-no-whatsapp
    - definir-negociacao
    - definir-pessoa
    - definir-tarefa
    - escrever-data
    - escrever-link
    - definir-vocabulario
    - procurar-agenda
    - perfilar-tom-de-voz
    - evoluir-habilidade
---

# Redigir mensagem para uma pessoa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Pessoa que fala`: quem assina a mensagem para uma pessoa, com a empresa. Vazio, pergunte quem fala.
"Pessoa que fala": ""
"Modo de aprendizado": "perguntar"
# `Formato da data na mensagem` vale para o texto que vai a uma pessoa: por extenso, sem zero no dia, não deixa dúvida entre dia e mês.
"Formato da data na mensagem": "terça-feira, 1 de setembro de 2026"
# `Horário de trabalho`: o da entrada `Global`. Fora dele, a mensagem traz o motivo do horário e pede desculpa. Vazio, não traz.
"Horário de trabalho": ""
```

## Instruções

### Passo 1

Mensagem para uma pessoa sai de uma pessoa, nunca da empresa: pessoas falam com pessoas. Quem fala é a `Pessoa que fala`, e o pedido de outra pessoa do time endereça a mensagem como se fosse dela. A mensagem nunca abre com "aqui é a empresa".

Quando a pessoa ainda não sabe quem escreve, a abertura é "Aqui é <nome> da <empresa>", com o nome de quem fala. Para quem já conhece a empresa, que já conversou conosco ou nos convidou, o melhor é não se apresentar e abrir pelo assunto. Se for preciso dizer quem fala, diga a pessoa e depois a empresa.

### Passo 2

Antes de rascunhar para quem já conversou conosco, inclusive a conversa que alguém do time mandou à mão, leia a conversa, com `conversar-no-whatsapp`, `definir-negociacao` ou o canal dela. Continue de onde ela parou, no mesmo fluxo, sem se apresentar de novo nem recomeçar o assunto.

Leia também as mensagens de hoje: a saudação do período sai uma vez por dia, quando a conversa recomeça. Com saudação nossa já enviada hoje, ou conversa em andamento, com troca de mensagens nos últimos minutos, a seguinte começa direto, sem bom dia, boa tarde nem boa noite, mesmo que a pessoa tenha saudado: responda ao que ela perguntou.

### Passo 3

Consulte o perfil de tom de quem recebe, no vocabulário, com a etiqueta dela. Sem perfil, diga isso junto do rascunho e proponha perfilar por `perfilar-tom-de-voz`. Rascunhe com o rapport das últimas mensagens dela e não perfile sem o pedido da pessoa.

Para uma organização ou marca que a empresa já analisou, leia a seção de vocabulário e tom de voz da análise do perfil dela. Use um tom parecido, dentro do vocabulário da marca, e apresente o que a marca tem que atende ao que o perfil diz procurar.

### Passo 4

Chame a pessoa como o cadastro de `definir-pessoa` diz que ela é chamada. Um apelido que a pessoa nunca usou conosco e que o cadastro não confirma, mesmo vindo de quem pede o texto, fica de fora: diga isso e use o nome do cadastro. Sem cadastro, use o nome que a pessoa usa para se apresentar.

Sem nenhum dos dois, não chame por nome: o nome de um perfil ou de uma conta, como o de uma organização, não é o de quem responde.

### Passo 5

O tratamento carinhoso que a própria pessoa usa conosco, como "meu querido", "amiga" ou um diminutivo afetuoso, volta na mesma medida: é rapport, e não apelido inventado. Leia as últimas mensagens dela antes de rascunhar e devolva o mesmo calor, também o do conteúdo (agradecimento, entusiasmo, exclamações), a risada e o emoji, dentro do vocabulário, sem perguntar se pode.

Quem é cordial e formal recebe o mesmo tom, e o calor não se oferece a quem não o deu primeiro. A mensagem longa e calorosa não recebe só o pedido: abra com um retorno ao que disse.

Isso vale também quando a pessoa tem perfil de tom: os termos do perfil, como "te", entram, e o calor vem das últimas mensagens da conversa de agora, que o perfil não guarda. Pedir "o perfil dela" não é pedir que a mensagem a chame pelo nome.

A saudação com que ela abre uma conversa que recomeça volta igual, com a mesma grafia e o mesmo alongamento de vogal, como "Oieee", mesmo que ela a tenha usado uma vez só: isso é rapport, e não padrão a cadastrar no vocabulário.

### Passo 6

Na primeira mensagem a uma organização, apresente a empresa e diga por que ela se interessou, sem pedir nada além de uma resposta. Ao citar quem indicou, não diga o parentesco nem o nome: diga como a empresa a conheceu, como "uma colega que a gente conheceu em um evento".

Diga a cidade onde a empresa produz, e não "aqui". Apresente o slogan com uma frase que o introduz, como "Nosso slogan diz:", e não solto. O assunto começa pela marca e nomeia a organização, como "<marca> na <organização>". O fecho é uma frase calorosa e não um pedido para a organização conferir algo.

### Passo 7

A mensagem não revela contexto interno que a pessoa não precisa saber e que pode deixá-la desconfortável, como a troca frequente de pessoas no papel que ela assume. O motivo neutro entra no lugar, como uma mudança na padronização. A mensagem abre pelo que muda para ela.

### Passo 8

A mensagem a quem pode virar parceria, ou a quem a marca quer manter por perto, é uma conversa e não um comunicado. Cada ideia vai numa mensagem curta, que `dividir-mensagem` confere depois, e quem fala pela empresa diz "a gente".

Monte as mensagens na ordem em que uma pessoa falaria:

1. A saudação com o nome da pessoa.
2. O motivo do horário, em mensagem própria, quando ela sai fora do `Horário de trabalho`: diz o que de fato aconteceu, sem desculpa genérica, e pede desculpa pelo horário.
3. O agradecimento pelo que aconteceu, como a visita ou a compra com a data, e um desejo para a pessoa.
4. O momento dela, como um fim de ano corrido, reconhecido antes do pedido.
5. O pedido, que diz o que a gente quer e por que combina, em vez de só perguntar quando ela pode.
6. A despedida da hora, como "Boa noite" à noite.

Quando a mensagem responde a uma proposta da pessoa, como um convite para um café, abra pela resposta, como "Vamos sim!", antes do agradecimento e do resto.

Cite só o que a conversa e o cadastro confirmam: o encontro, a compra, a data. Sem fonte, a frase sai. Nunca escreva um combinado, uma data ou um encontro que ninguém confirmou.

O que depende de quem vende ou presta o serviço, como o que um pagamento cobre ou o que uma nota fiscal inclui, vai como pergunta de confirmação, com "certo?" no fim, e não como afirmação.

Deixe de fora o que a pessoa acabou de dizer, como o valor que ela confirmou. Entra só o que ajuda a pessoa a responder.

### Passo 9

Antes de escrever, confira cada pergunta do texto contra a conversa de destino inteira, inclusive a mensagem citada. A pergunta já respondida sai, mesmo quando outra fonte mais antiga diverge: mostre a divergência à pessoa, não ao contato. Sai também a que o site ou o cadastro da empresa já responde, como o horário de funcionamento.

Tire o que já foi dito ou confirmado, inclusive o que o contato contou de si, sem listar de volta, e diga antes o que o texto acrescenta. O dado que ele traz sem pergunta nossa e vai na mensagem, como a chave de pagamento, entra como confirmação, não como pergunta. Se tudo já foi dito, não escreva e diga isso.

Leia cada resposta como resposta à pergunta como foi escrita. Uma pergunta sem dia, sem janela e sem condição, respondida com "pode" ou "sim", vale para tudo o que ela cobria. Não estreite a resposta com uma condição que a pergunta não tinha, e não repita a pergunta para pedir mais detalhe.

Antes de qualquer texto, diga o que o contato respondeu, com as palavras dele e o horário.

A mesma pessoa ou empresa pode ter mais de um pedido aberto, como duas impressões em materiais diferentes. Liste os pedidos abertos com ela. A mensagem diz de qual pedido trata, pelo material e pelo uso. Com mais de um, numere cada um, com o material e o que precisa agora, como o prazo. Resposta que não diz a qual pedido responde: confirme de qual ele falava, antes de seguir.

Confira no manual da oportunidade cada exigência do organizador, como a janela de montagem, e use a que ele dá.

A resposta que confirma interesse diz de qual oferta fala, pela organização e pelo formato. Duas ofertas parecidas, no mesmo lugar ou perto das mesmas datas, não entram na mesma frase.

Ao confirmar mobiliário, estrutura ou equipamento, diga quem fornece e quem leva cada item, sem lista única. O que a conversa não diz vira pergunta.

Antes de propor, aceitar ou combinar data, hora, lugar, retirada, coleta, entrega, encontro ou prazo, o envio confere a agenda e a viagem, como `enviar-mensagem-no-whatsapp` manda. Escreva só o que cabe.

Quando o mesmo texto vai para vários destinos, como uma resposta a cada empresa de uma lista, leia a conversa de cada destino antes de montar o texto. Quem já recusou, como a empresa que não faz o serviço, ganha à parte um agradecimento curto, que não repete a nossa recusa, e fica fora do texto comum. Mostre os dois juntos, para aprovar cada um.

Uma mensagem que diz que um trabalho está em andamento, foi registrado ou foi feito leva o link da tarefa, da página ou do pull request que mostra esse registro. Sem esse registro, crie-o antes, como `definir-tarefa` manda, ou pergunte onde ele está.

O que a pessoa ditou duas vezes sai uma vez, e mensagem que ela não escreveu não entra.

### Passo 10

Abra com a frase de contexto e, se nenhuma mensagem nossa já saudou hoje e a conversa não está em andamento, a saudação do período, lida no relógio. Fora do `Horário de trabalho`, peça desculpa pelo horário.

Palavra de tempo relativo no texto, como "ontem", "hoje" e "agora há pouco", conta a partir do dia e da hora da mensagem que ele responde, comparados com o relógio de agora. Responda à última mensagem do contato, e não a uma anterior. Na dúvida sobre o dia, cite o conteúdo da mensagem, sem dizer quando ela chegou.

Toda data no texto vai no `Formato da data na mensagem`. Calcule o dia da semana como `escrever-data` manda. O link segue `escrever-link`.

O texto não usa Markdown: negrito é um asterisco de cada lado, itálico é sublinhado, e não há título nem link entre colchetes.

A mensagem que responde a um áudio usa o Responder dele e quebra a transcrição em trechos, cada um com a resposta logo abaixo. Um `> ` só abre o trecho, que é uma linha, e uma linha em branco o separa da resposta. Tudo o que a pessoa falou entra em algum trecho e recebe resposta: o trecho sem pergunta recebe uma frase curta de retorno.

A saudação e o texto se dirigem só a quem está na conversa aberta: quem ela não alcança, como a outra pessoa que assina a organização, entra na terceira pessoa. Quem só fica a par recebe, na conversa dele, um aviso curto, sem as perguntas de quem decide.

### Passo 11

Antes de mostrar o texto, valide-o inteiro contra o vocabulário, seguindo `redigir-com-tom-de-voz`: rode a classificação do texto com as tags de quem escreve e do canal, e leia `words` e `expressions`, porque uma expressão de mais de uma palavra vem em `expressions`. Palavra proibida ou muito desaconselhada, como a que marca gênero ou o plural de tratamento, sai do texto e entra a alternativa do vocabulário. Cada correção de um texto já mostrado passa pela mesma validação antes de voltar à pessoa.

O texto validado segue `enviar-mensagem-no-whatsapp` para ser mostrado e enviado. Quem assina pode mandar a própria versão no lugar do texto: compare as duas por `comparar-mensagem-enviada` e grave cada diferença.

### Passo 12

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Mensagem da empresa para uma pessoa

Se você abrir como a empresa ("aqui é a empresa") ou ignorar a conversa que já aconteceu, a mensagem soa artificial e a pessoa sente que recomeçou do zero.

1. Escreva como a `Pessoa que fala`, e como a pessoa do pedido quando o pedido vem de outra.
2. Leia a conversa antes de rascunhar e continue de onde ela parou.
3. Apresente-se só quando a pessoa ainda não sabe quem escreve.

### Destinatária sem perfil de tom

Se você rascunhar sem consultar o perfil de tom de quem recebe, a pessoa não sabe que o perfil falta e perde a chance de pedi-lo.

1. Consulte o vocabulário com a etiqueta dela antes de rascunhar.
2. Sem perfil, diga isso junto do rascunho e proponha perfilar.
3. Rascunhe com o rapport das últimas mensagens dela e não perfile sem o pedido da pessoa.

### Tratamento carinhoso não devolvido

Se você escrever num tom neutro ou formal para quem nos trata com carinho, como "meu querido", o texto sai correto e frio, e a pessoa percebe que não houve rapport.

1. Leia as últimas mensagens dela antes de rascunhar.
2. Devolva o mesmo tratamento, a mesma saudação, com o mesmo alongamento de vogal, e o mesmo grau de calor, dentro do vocabulário.
3. Não transforme isso em pergunta à pessoa que escreve, e não use apelido que ela não usou.
4. Com perfil de tom, aplique os termos dele e, além deles, o calor das últimas mensagens: o perfil sozinho deixa o texto frio.

### Nome ou saudação que a conversa já resolveu

Se você chamar o contato pelo nome do perfil ou repetir a saudação que já saiu hoje, o texto soa descuidado e a pessoa corrige de novo.

1. Chame por nome só quem se apresentou ou consta no cadastro. O nome da conta não vale.
2. Leia as mensagens nossas de hoje na conversa antes de abrir o texto.
3. Com saudação já enviada hoje, ou com a conversa em andamento, comece direto pelo assunto.

### Comunicado no lugar de conversa

Se você escrever a mensagem a uma possível parceria num bloco só, com agradecimento de praxe e pergunta seca, ela soa como texto de balcão e quem assina acaba mandando outro por conta própria.

1. Escreva em primeira pessoa, uma ideia por mensagem, na ordem do Passo 8.
2. Agradeça pelo que a conversa confirma e deixe um desejo.
3. Reconheça o momento da pessoa e diga o que a gente quer antes de perguntar o dia.

### Combinado inventado

Se você abrir com "como combinamos" ou citar um encontro sem fonte, a pessoa estranha o que nunca houve e perde a confiança no resto.

1. Releia a conversa e o cadastro.
2. Cite só o que eles confirmam.
3. Sem fonte, tire a frase e avise antes do sim.

### Afirmação onde cabia pergunta

Se você afirmar a quem vende o que o pagamento cobre, a pessoa responde só "sim" ou corrige em silêncio, e o combinado fica sem a confirmação dela.

1. Escreva o fato como pergunta de confirmação, com "certo?" no fim.
2. Guarde a resposta dela no registro da conversa.

### Mensagem com o que ninguém pediu

Se você repetir o valor que a pessoa acabou de confirmar, ou contar a agenda da marca a quem só perguntou o dia, a mensagem se alonga e a pergunta se perde.

1. Corte o que a pessoa já disse.
2. Responda primeiro ao que ela propôs e dê só o dado que ajuda a responder.

### Dia da semana errado

Se você converter "sexta-feira" contando a partir de outro dia que não hoje, ou escrever "vale até quarta" calculando de cabeça, a data sai um dia errada e a pessoa perde o prazo.

1. Conte a partir de hoje e pegue o último dia com esse nome antes de hoje.
2. Escreva a data no `Formato da data na mensagem`, com o dia da semana calculado como a regra manda.
3. Confira o texto antes de pedir o sim.

### Pedidos misturados com o mesmo contato

Se você escrever a pergunta sem dizer de qual pedido ela trata, o contato responde pensando em outro.

1. Liste os pedidos abertos com ele e diga na mensagem de qual trata.
2. Com mais de um, numere cada um, com o material e o que precisa agora.
3. Resposta que não diz a qual pedido responde: confirme de qual ele falava.

### Resposta lida como incompleta

Se você disser que a resposta não cobre o dia ou a janela, e a pergunta não os citava, o texto repete a pergunta e a pessoa vai ler a conversa à mão.

1. Compare a resposta com a pergunta como foi escrita, e não com o que você gostaria de saber.
2. Diga à pessoa a resposta do contato, com as palavras dele e o horário.
3. Pergunte de novo só o que a pergunta anterior não cobria.

### Texto sem validar no vocabulário

Se você mostrar o texto sem classificá-lo, ele traz palavra que o vocabulário desaconselha, a pessoa corrige à mão e a mesma palavra volta no texto seguinte.

1. Valide o texto inteiro antes de mostrar, como o Passo 11 manda.
2. Troque cada palavra proibida ou muito desaconselhada pela alternativa do vocabulário.
3. Valide de novo o texto corrigido, e mostre só a versão validada.

### Andamento sem o link

Se você escrever que a investigação já começou sem o link da tarefa, quem pediu não tem onde acompanhar e volta a perguntar.

1. Ponha na mensagem o link do registro do trabalho.

### Palavra de tempo errada na mensagem

Se você escrever "ontem" ou "hoje" sem comparar com o dia da mensagem que responde, o texto responde a uma mensagem anterior e mostra que você não leu a conversa até o fim.

1. Compare o dia e a hora da mensagem respondida com o relógio de agora.
2. Responda à última mensagem do contato.
3. Na dúvida sobre o dia, cite o conteúdo, sem dizer quando chegou.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Responda a mensagem dela. Ela abriu com "Oieee, meu querido!" e já saudamos hoje.

A resposta devolveu o "Oieee" com o mesmo alongamento e o "meu querido" na mesma medida, e abriu com um retorno ao que ela disse. Não repetiu o bom dia. Não se apresentou, porque ela já nos conhece.

### Mande o primeiro oi a quem comprou o chaveiro e pode virar parceira, à meia-noite

Escrevi mensagens curtas, uma ideia em cada: a saudação com o nome, o motivo do horário (chegamos em casa da desmontagem), o agradecimento pela compra com a data e o desejo de que o chaveiro leve gente até ela, o fim de ano corrido reconhecido antes do pedido, o pedido com a razão de combinar com a gente e a despedida "Boa noite".

### o Pedro respondeu "Pode sim, já adicionamos aqui" à pergunta sobre o carro entrar na montagem, sem citar o dia

Li a resposta como a da pergunta: o carro pode entrar na montagem, em qualquer janela. Disse à pessoa as palavras dele e o horário, e tirei a pergunta do carro do texto. Perguntei só o que a conversa ainda não respondia.

## Casos-limite

- O pedido vem de outra pessoa do time: a mensagem sai como a `Pessoa que fala`.
- Sem perfil de tom: rascunhe com o rapport das últimas mensagens e diga que o perfil falta.
- A pessoa ainda não conhece a empresa: a abertura é "Aqui é <nome> da <empresa>".
- Contato que só cumprimentou formalmente: o tom fica cordial e formal, sem calor que ela não deu.
- A pessoa usa apelido que o cadastro não confirma: use o nome do cadastro e diga isso.
- O contato só pede um dado: responda curto, sem a ordem do Passo 8.
- A mensagem avisa um status ou uma recusa: não segue a ordem do Passo 8.
- O horário passa da meia-noite: a despedida segue a hora do envio.

## Pegadinhas

- A empresa parece a autora natural de uma mensagem de marca. Para uma pessoa, quem escreve é uma pessoa, a `Pessoa que fala` por padrão. A conversa anterior parece contexto opcional: ela decide se há apresentação e por onde a mensagem continua.
- Um apelido inventado por quem escreve parece deixar a mensagem calorosa, mas pode soar íntimo demais: só o cadastro confirma como a pessoa é chamada. O tratamento carinhoso que ela usa conosco é rapport e volta.
- O motivo verdadeiro de uma mudança parece transparência. Contado a quem chega, como a troca frequente de pessoas no papel, ele é contexto interno e gera desconforto. O motivo neutro entra no lugar.
- O rascunho completo parece mais cuidadoso. Jimmy enviou a uma fornecedora uma versão mais curta, com o fato em pergunta, e a uma cliente respondeu primeiro ao convite e pediu a semana dela antes de contar a nossa.
- "Obrigado por responder" parece educado. Agradeça pelo que a pessoa fez de verdade, e o agradecimento só fecha com o desejo.
- "A mesma mensagem para cada uma" parece pedir um texto só. Quem já recusou não precisa ouvir nossa recusa: leia cada conversa e prepare antes o texto à parte.
- O texto parece certo porque soa natural. Soar natural não é estar no vocabulário: a classificação mostra a palavra que a pessoa já recusou, como a forma que marca gênero.
- O nome de quem atendeu parece óbvio. O nome que o cadastro ou a conversa antiga traz pode não ser o de quem falou na visita. Confirme com quem a pessoa falou antes de usar o nome, e sem fonte escreva a mensagem sem nome.
- Uma resposta curta parece incompleta quando não repete o detalhe que a conversa já traz. Ela responde a pergunta como foi escrita: confira o texto dela antes de achar que falta algo.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
