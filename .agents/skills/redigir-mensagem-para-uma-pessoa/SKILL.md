---
name: redigir-mensagem-para-uma-pessoa
description: Escreve a mensagem que sai de uma pessoa, a `Pessoa que fala`, e continua a conversa que já houve, com a conversa lida, o perfil de tom de quem recebe, o tratamento, o nome e a saudação conferidos. Usada quando o texto vai para uma pessoa, mesmo sem dizer rapport. NÃO serve para texto da marca para o público, enviar a mensagem, ler a conversa nem cadastrar a pessoa.
metadata:
  author: jimmyandrade
  version: "0.9.0"
  aliases:
    - escrever-mensagem-de-conversa
  related:
    - conferir-mensagem-contra-a-conversa
    - mencionar-pessoa
    - redigir-com-tom-de-voz
    - enviar-mensagem-no-whatsapp
    - dividir-mensagem
    - comparar-mensagem-enviada
    - ler-conversa-no-whatsapp
    - definir-negociacao
    - definir-pessoa
    - definir-tarefa
    - escrever-data
    - escrever-link
    - definir-vocabulario
    - procurar-agenda
    - perfilar-tom-de-voz
    - escolher-canal-de-resposta
    - evoluir-habilidade
---

# Redigir mensagem para uma pessoa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Pessoa que fala`: quem assina a mensagem para uma pessoa, com a empresa. Vazio, leia a identidade nas instruções do projeto; sem nome nelas, pergunte quem fala.
"Pessoa que fala": ""
"Modo de aprendizado": "perguntar"
# `Formato da data na mensagem` vale para o texto que vai a uma pessoa: por extenso, sem zero no dia, não deixa dúvida entre dia e mês.
"Formato da data na mensagem": "terça-feira, 1 de setembro de 2026"
# `Horário de trabalho`: o da entrada `Global`. Fora dele, a mensagem traz o motivo do horário e pede desculpa. Vazio, não traz.
"Horário de trabalho": ""
```

## Instruções

Sem o plugin `voice`, escreva no tom das instruções do projeto.

### Passo 1

Mensagem para uma pessoa sai de uma pessoa, nunca da empresa: pessoas falam com pessoas. Quem fala é a `Pessoa que fala`, e o pedido de outra pessoa do time endereça a mensagem como se fosse dela. A mensagem nunca abre com "aqui é a empresa".

Quando a conversa anterior com quem recebe foi de uma pessoa do time, na mensagem que ela mandou ou no encontro que o registro mostra, a mensagem sai no nome dessa pessoa, e não da `Pessoa que fala`. Quem conheceu o contato fala por si, em primeira pessoa: o texto nunca conta a conversa dela em terceira pessoa, como "o Fulano conversou com você". Sem registro de quem conversou, pergunte antes de assinar.

A dúvida sobre o que uma pessoa disse num grupo é dela: a pergunta sai no próprio grupo, dirigida a ela e com ela marcada por menção real, como `mencionar-pessoa` manda no WhatsApp. Cite a mensagem dela. A menção avisa a pessoa, e o nome sem `@` se perde entre as mensagens.

Quando a pessoa ainda não sabe quem escreve, a abertura é "Aqui é <nome> da <empresa>", com o nome de quem fala. Para quem já conhece a empresa, que já conversou conosco ou nos convidou, o melhor é não se apresentar e abrir pelo assunto. Se for preciso dizer quem fala, diga a pessoa e depois a empresa. O fim não leva assinatura: a apresentação da abertura basta.

### Passo 2

Antes de rascunhar para quem já conversou conosco, inclusive a conversa que alguém do time mandou à mão, leia a conversa, com `ler-conversa-no-whatsapp`, `definir-negociacao` ou o canal dela. Continue de onde ela parou, no mesmo fluxo, sem se apresentar de novo nem recomeçar o assunto.

Quando a conversa só tem uma mensagem nossa, sem resposta, ou o número não é confirmado como o da pessoa, a abertura confirma o número antes de qualquer pedido: diga o nome, lembre quando vocês se falaram e pergunte se esse ainda é o telefone dela, com o nome completo. O pedido vem depois, na mesma mensagem, chamando-a pelo primeiro nome. Quem receber o texto sem ser ela entende a pergunta e não vê o assunto como se fosse dele.

Leia também as mensagens de hoje: a saudação do período sai uma vez por dia, quando a conversa recomeça. Com saudação nossa já enviada hoje, ou conversa em andamento, com troca de mensagens nos últimos minutos, a seguinte começa direto, sem bom dia, boa tarde nem boa noite, mesmo que a pessoa tenha saudado: responda ao que ela perguntou.

O canal e o envio de produto seguem `escolher-canal-de-resposta`.

### Passo 3

Consulte o perfil de tom de quem recebe, no vocabulário, com a etiqueta dela. Sem perfil, diga isso junto do rascunho e proponha perfilar por `perfilar-tom-de-voz`. Rascunhe com o rapport das últimas mensagens dela e não perfile sem o pedido da pessoa.

Para uma organização ou marca que a empresa já analisou, leia a seção de vocabulário e tom de voz da análise do perfil dela. Use um tom parecido, dentro do vocabulário da marca, e apresente o que a marca tem que atende ao que o perfil diz procurar.

### Passo 4

Chame a pessoa como a conversa já a chama: a forma curta ou o apelido que as nossas mensagens anteriores usaram com ela, lidas no Passo 2, ou que as notas da conversa ou da oportunidade registram como o jeito de a equipe chamá-la, volta no rascunho, mesmo que o cadastro de `definir-pessoa` traga só o nome inteiro. Quando o cadastro não tem essa forma, diga isso na resposta e proponha registrá-la em `definir-pessoa`, no campo de como a pessoa é chamada. Procure também na página dela e no perfil social: o nome do pagamento não é o jeito como ela pede para ser chamada.

Um apelido que nunca foi usado com ela, nem nas nossas mensagens nem nas notas, e que o cadastro não confirma, mesmo vindo de quem pede o texto, fica de fora: diga isso e use o nome do cadastro. Sem cadastro, use o nome que a pessoa usa para se apresentar; sem nenhuma fonte, a saudação sai sem nome.

Sem nenhum dos dois, não chame por nome, nem numa correção: o nome de um perfil, conta comercial ou empresa não é o de quem responde.

### Passo 5

O tratamento carinhoso que a própria pessoa usa conosco, como "meu querido", "amiga" ou um diminutivo afetuoso, volta na mesma medida: é rapport, e não apelido inventado. Leia as últimas mensagens dela antes de rascunhar e devolva o mesmo calor, também o do conteúdo (agradecimento, entusiasmo, exclamações), a risada e o emoji, dentro do vocabulário, sem perguntar se pode.

Quem é cordial e formal recebe o mesmo tom, e o calor não se oferece a quem não o deu primeiro. A mensagem longa e calorosa não recebe só o pedido: abra com um retorno ao que disse.

Isso vale também quando a pessoa tem perfil de tom: os termos do perfil, como "te", e a forma dele, como uma ideia por mensagem, entram, e o calor vem das últimas mensagens da conversa de agora, que o perfil não guarda. Pedir "o perfil dela" não é pedir que a mensagem a chame pelo nome.

A saudação com que ela abre uma conversa que recomeça volta igual, com a mesma grafia e o mesmo alongamento de vogal, como "Oieee", mesmo que ela a tenha usado uma vez só: isso é rapport, e não padrão a cadastrar no vocabulário.

Isso vale também quando a pessoa dita o conteúdo: o ditado fixa o fato, e não o tom. Ao mostrar o rascunho, diga em que pontos acompanhou o calor de quem recebe, como a saudação, a exclamação e o emoji, e como cada traço do perfil entrou ou por que ficou de fora.

### Passo 6

A mensagem não revela contexto interno que a pessoa não precisa saber e que pode deixá-la desconfortável, como a troca frequente de pessoas no papel que ela assume. O motivo neutro entra no lugar, como uma mudança na padronização. A mensagem abre pelo que muda para ela.

O que fazemos com a resposta também é contexto interno, como cadastrar uma feira, uma pessoa ou uma oportunidade nos nossos registros. A pergunta vai sem esse motivo, e num grupo, que todos leem, nunca o diz.

### Passo 7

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

O que depende de quem vende ou presta o serviço, como o que um pagamento cobre ou o que uma nota fiscal inclui, vai como pergunta de confirmação, com "certo?" no fim. O dado que o cadastro não traz, como uma inscrição, não vira "a gente não tem": pergunte à pessoa antes e diga ao contato que confirma e manda.

Deixe de fora o que a pessoa acabou de dizer, como o valor que ela confirmou. Entra só o que ajuda a pessoa a responder.

### Passo 8

Antes de escrever, siga `conferir-mensagem-contra-a-conversa`: cada pergunta e cada afirmação do texto passam pela conversa de destino e pelas fontes, e o que já foi dito sai.

### Passo 9

Abra com a frase de contexto e, se nenhuma mensagem nossa já saudou hoje e a conversa não está em andamento, a saudação do período. Leia o relógio por comando, como `date`, a cada versão do texto, e nunca reaproveite a saudação de uma versão anterior nem a deduza da conversa. Fora do `Horário de trabalho`, peça desculpa pelo horário.

Na época das festas, da segunda quinzena de dezembro à primeira semana de janeiro, a mensagem fecha com o voto de boas festas ou de bom ano, conforme o dia, mesmo quando só traz um pedido. O voto sai uma vez por conversa e fica fora de assunto grave, como um luto.

Toda data no texto vai no `Formato da data na mensagem`. Calcule o dia da semana como `escrever-data` manda. O link segue `escrever-link`.

O texto não usa Markdown: negrito é um asterisco de cada lado, itálico é sublinhado, e não há título nem link entre colchetes.

A mensagem que responde a um áudio usa o Responder dele e quebra a transcrição em trechos, cada um com a resposta logo abaixo. Um `> ` só abre o trecho, que é uma linha, e uma linha em branco o separa da resposta. Tudo o que a pessoa falou entra em algum trecho e recebe resposta: o trecho sem pergunta recebe uma frase curta de retorno.

A saudação e o texto se dirigem só a quem está na conversa aberta: quem ela não alcança, como a outra pessoa que assina a organização, entra na terceira pessoa. Quem só fica a par recebe, na conversa dele, um aviso curto, sem as perguntas de quem decide.

### Passo 10

Antes de mostrar o texto, valide-o inteiro contra o vocabulário, seguindo `redigir-com-tom-de-voz`: rode a classificação do texto com as tags de quem escreve e do canal, e leia `words` e `expressions`, porque uma expressão de mais de uma palavra vem em `expressions`. Palavra proibida ou muito desaconselhada, como a que marca gênero ou o plural de tratamento, sai do texto e entra a alternativa do vocabulário. Cada correção de um texto já mostrado passa pela mesma validação antes de voltar à pessoa.

O texto validado segue `enviar-mensagem-no-whatsapp` para ser mostrado e enviado. Quem assina pode mandar a própria versão no lugar do texto: compare as duas por `comparar-mensagem-enviada` e grave cada diferença.

### Passo 11

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Mensagem da empresa para uma pessoa

Se você abrir como a empresa ("aqui é a empresa") ou ignorar a conversa que já aconteceu, a mensagem soa artificial e a pessoa sente que recomeçou do zero.

1. Escreva como a `Pessoa que fala`, e como a pessoa do pedido quando o pedido vem de outra.
2. Leia a conversa antes de rascunhar e continue de onde ela parou.
3. Apresente-se só quando a pessoa ainda não sabe quem escreve.
4. Assine com quem conversou com ela antes, quando o registro mostra isso.

### Número que ainda não é da pessoa

Se você abrir o pedido para um número que não respondeu nunca, ou que ninguém confirmou, e contar a conversa antiga em terceira pessoa, o texto soa estranho para ela e expõe o assunto a quem não é ela.

1. Abra dizendo quem escreve e quando vocês se falaram, em primeira pessoa.
2. Pergunte se esse ainda é o telefone dela, com o nome completo.
3. Só então, na mesma mensagem, faça o pedido, chamando-a pelo primeiro nome.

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

Se você chamar o contato pelo nome do perfil, ou pelo nome inteiro do cadastro quando a conversa já o chama de outro jeito, ou repetir a saudação que já saiu hoje, o texto soa descuidado e a pessoa corrige de novo.

1. Chame por nome só quem se apresentou ou consta no cadastro. O nome da conta não vale.
2. Leia as mensagens nossas na conversa e as notas dela antes de abrir o texto: a forma curta ou o apelido que a equipe já usou com a pessoa volta no rascunho. Se o cadastro não a tem, diga isso e proponha registrá-la.
3. Com saudação já enviada hoje, ou com a conversa em andamento, comece direto pelo assunto.

### Pergunta a uma pessoa do grupo sem marcá-la

Se você perguntar no grupo sobre o que uma pessoa escreveu e só citar o primeiro nome dela, ela não é notificada e a pergunta se perde.

1. Dirija a pergunta a ela, citando a mensagem dela.
2. Marque a pessoa com a menção real do WhatsApp, como `mencionar-pessoa` manda.
3. Um grupo continua sem receber o trabalho interno, como o Passo 6 manda.

### Motivo interno dito na pergunta

Se você explicar numa mensagem, sobretudo num grupo, o que fazemos com a resposta, como "estamos cadastrando a feira", o grupo lê o nosso trabalho interno.

1. Pergunte pelo assunto, sem dizer o que faremos com a resposta.
2. Num grupo, releia o texto como se todos fossem a ler.
3. O motivo neutro entra só quando a pessoa precisa dele para responder.

### Comunicado no lugar de conversa

Se você escrever a mensagem a uma possível parceria num bloco só, com agradecimento de praxe e pergunta seca, ela soa como texto de balcão e quem assina acaba mandando outro por conta própria.

1. Escreva em primeira pessoa, uma ideia por mensagem, na ordem do Passo 7.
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

### Texto sem validar no vocabulário

Se você mostrar o texto sem classificá-lo, ele traz palavra que o vocabulário desaconselha, a pessoa corrige à mão e a mesma palavra volta no texto seguinte.

1. Valide o texto inteiro antes de mostrar, como o Passo 10 manda.
2. Troque cada palavra proibida ou muito desaconselhada pela alternativa do vocabulário.
3. Valide de novo o texto corrigido, e mostre só a versão validada.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Escreva à Ana Souza, que só recebeu um "oi" do Caio em 29/09/2026 e nunca respondeu.

A mensagem saiu no nome do Caio, que a conheceu. Abriu com "Oi, Ana! Aqui é o Caio, da empresa. A gente se falou em 29 de setembro. Esse ainda é o telefone da Ana Souza?" e só depois, em "Ana, queria te pedir uma ajuda", veio o pedido. Não disse "o Caio conversou com a Ana".

### Responda a mensagem dela. Ela abriu com "Oieee, meu querido!" e já saudamos hoje.

A resposta devolveu o "Oieee" com o mesmo alongamento e o "meu querido" na mesma medida, com um retorno ao que ela disse. Não repetiu o bom dia.

### Responda ao Roberto. As notas e a conversa já o chamam de "Beto", e o cadastro só tem "Roberto".

O rascunho abriu com "Oi, Beto!", como a equipe já o chama. A resposta disse que o cadastro só tem "Roberto" e propôs registrar "Beto" em `definir-pessoa`.

### Mande o primeiro oi a quem comprou o chaveiro e pode virar parceira, à meia-noite

Escrevi mensagens curtas, uma ideia em cada: saudação com o nome, motivo do horário (chegamos em casa da desmontagem), o agradecimento pela compra com a data e o desejo de que o chaveiro leve gente até ela, o fim de ano corrido reconhecido, o pedido com a razão e a despedida "Boa noite".

## Casos-limite

- O pedido vem de outra pessoa do time: a mensagem sai como a `Pessoa que fala`, salvo quando outra pessoa do time já conversou com quem recebe: aí sai no nome dela.
- O número nunca respondeu ou não está confirmado: a abertura pergunta se é o telefone da pessoa, e o pedido vem depois.
- A pessoa ainda não conhece a empresa: a abertura é "Aqui é <nome> da <empresa>".
- Contato que só cumprimentou formalmente: o tom fica cordial e formal, sem calor que ela não deu.
- O contato só pede um dado: responda curto, sem a ordem do Passo 7.
- A mensagem avisa um status ou uma recusa: não segue a ordem do Passo 7.
- O horário passa da meia-noite: a despedida segue a hora do envio.

## Pegadinhas

- Quem pede o texto parece ser quem assina. Se outra pessoa do time conheceu o contato, a mensagem sai no nome dela, em primeira pessoa, mesmo que o pedido venha de quem opera a sessão.
- A empresa parece a autora natural de uma mensagem de marca. Para uma pessoa, quem escreve é uma pessoa, a `Pessoa que fala` por padrão.
- Um apelido inventado por quem escreve parece deixar a mensagem calorosa, mas pode soar íntimo demais: só o cadastro, ou o jeito que a equipe já a chamou na conversa e nas notas, confirma como a pessoa é chamada. O nome inteiro do cadastro parece o mais seguro, mas volta frio a quem a equipe já chama pela forma curta. O tratamento carinhoso que ela usa conosco é rapport e volta.
- O motivo verdadeiro de uma mudança parece transparência. Contado a quem chega, como a troca frequente de pessoas no papel, ele é contexto interno e gera desconforto. O motivo neutro entra no lugar.
- O rascunho completo parece mais cuidadoso. A versão curta, com o fato em pergunta e a resposta primeiro ao que a pessoa propôs, é a que costuma sair.
- "Obrigado por responder" parece educado. Agradeça pelo que a pessoa fez de verdade, e o agradecimento só fecha com o desejo.
- O texto parece certo porque soa natural. Soar natural não é estar no vocabulário: a classificação mostra a palavra que a pessoa já recusou, como a forma que marca gênero.
- O nome de quem atendeu parece óbvio. O nome que o cadastro ou a conversa antiga traz pode não ser o de quem falou na visita. Confirme com quem a pessoa falou antes de usar o nome, e sem fonte escreva a mensagem sem nome.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
