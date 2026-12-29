---
name: perfilar-tom-de-voz
description: Perfila o tom de voz de uma pessoa ou de um canal a partir de uma amostra real de mensagens e registra os padrões no vocabulário, com a etiqueta da pessoa ou do canal. Usada quando a pessoa pede para perfilar como alguém conversa ou o tom de um canal, e sempre que entrega o histórico de uma conversa. Não serve para escrever texto, cadastrar um termo solto nem perfilar sem pedido nem entrega de histórico.
metadata:
  author: jimmyandrade
  version: "0.9.0"
  related:
    - definir-negociacao
    - definir-vocabulario
    - enviar-mensagem-no-whatsapp
    - evoluir-habilidade
    - redigir-com-tom-de-voz
    - rotular-conversa
    - validar-plano-de-vocabulario
---

# Perfilar tom de voz

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível, depois nas instruções de usuário. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. Um valor vazio não impõe regra.
```yaml
# `Fonte da amostra` diz onde ler as mensagens, como o histórico da conversa privada ou o de um canal.
"Fonte da amostra": ""
"Mensagens excluídas": "as de quem pede o perfil e as de bot"
# `Tamanho da amostra` diz quantas mensagens ou que período ler.
"Tamanho da amostra": ""
# `Lados da conversa`: `a outra pessoa` lê só quem fala conosco. `os dois` lê também as nossas mensagens, em separado.
"Lados da conversa": "a outra pessoa"
# `Termos a registrar`: `recorrentes` registra só o que se repete. `todos` registra cada palavra da amostra, também as stop words, e gasta mais.
"Termos a registrar": "recorrentes"
# `Onde guardar o resumo do tom` diz onde fica o resumo curto de cada pessoa ou canal.
"Onde guardar o resumo do tom": ""
# `Rótulo de perfilamento em andamento` marca a conversa enquanto o perfil ainda aprende com cada mensagem nova. Liga ao começar e desliga ao finalizar. Vazio, não rotula.
"Rótulo de perfilamento em andamento": ""
"Modo de aprendizado": "perguntar"
```
## Instruções

As habilidades dos plugins `contacts` e `messages` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

Perfile a pedido explícito da pessoa, para uma pessoa ou um canal que ela nomear, ou quando ela entrega o histórico de uma conversa, como uma exportação, um zip, um print ou um texto colado. A entrega é um pedido implícito de duas coisas na mesma rodada, sem perguntar: o perfil do tom de quem fala com a pessoa e o registro do histórico, que segue `definir-negociacao`. Entregar só para ajustar um rascunho não tira nenhuma das duas. Nunca perfile por conta própria sem pedido nem entrega. Se a pessoa pediu o perfil de si mesma, trate como cadastro de termo com `definir-vocabulario`.

Outra habilidade com o estudo do tom ligado nos parâmetros dela também vale como pedido.

Rascunhar uma mensagem para quem já escreveu na conversa não é perfilar, tenha ela perfil ou não. Leia as últimas mensagens dela e acompanhe a saudação, o calor e o emoji, devolvendo o mesmo tratamento carinhoso que ela usa conosco, como "queridos" ou um apelido afetuoso, sem perguntar à pessoa se pode. Um texto seco para quem escreve com carinho soa distante.

Quem faz algo por nós, como uma colaboração, um post, uma compra ou um elogio, é cliente e recebe o agradecimento por esse ato logo na abertura, citando-o. O fim também acompanha o calor: feche com outro agradecimento carinhoso, e não com o próximo passo ou a disponibilidade. Responda primeiro ao que a pessoa viveu e disse, e só depois à logística, como atraso ou proposta de encontro.

Quando ela já tem perfil, usar o perfil dela é aplicar os termos que ele registra, como "te", e também o calor das últimas mensagens da conversa de agora, que o perfil não guarda. Os termos do perfil sozinhos não bastam, e citar o perfil no pedido não é chamar a pessoa pelo nome. Sem perfil e sem histórico entregue, diga que ele falta e proponha perfilar. O registro nasce a pedido ou com a entrega do histórico.

Quando a pessoa pede para ir aprendendo com cada mensagem da conversa, o perfil fica em andamento. Com `Rótulo de perfilamento em andamento` preenchido, aplique-o à conversa por `rotular-conversa` ao começar.

### Passo 2

Leia a amostra na `Fonte da amostra`, no `Tamanho da amostra`. Com histórico entregue, a amostra é todo o histórico. Exclua as `Mensagens excluídas`, que num histórico entregue incluem as mensagens nossas quando `Lados da conversa` é `a outra pessoa`. Num canal, as mensagens de quem pede enviesam a leitura, porque o que se quer é o tom dos outros. As de bot não representam o tom humano do canal. Numa conversa privada entre as duas pessoas, a amostra é essa conversa.

Com `os dois`, separe a amostra por quem escreveu e nunca misture os lados: o que é nosso leva a etiqueta de quem assinou, e o que é da pessoa leva a dela. A nossa mensagem mostra o que usamos, e não o que o vocabulário aprova.

### Passo 3

Extraia os padrões observáveis, só os que se repetem. De uma pessoa: saudações, abreviações, uso de risada e de emoji, alongamento de vogais, formalidade e o jeito de pedir as coisas. De um canal, o tom ambiente: formalidade, se as pessoas contextualizam antes do pedido ou vão direto ao ponto, saudação e despedida, densidade de emoji e extensão média das mensagens.

### Passo 4

Escreva um resumo curto do tom em `Onde guardar o resumo do tom`. Registre com `definir-vocabulario` só os padrões concretos e recorrentes, com a etiqueta da pessoa ou do canal, e prefira termos pequenos e reutilizáveis a frases inteiras: se uma frase decompõe em fragmentos, cada fragmento vira o próprio termo. Mantenha a frase inteira só quando ela é uma expressão fixa que perde o sentido se partida.

Com `Termos a registrar` em `todos`, cada palavra, emoji e stop word da amostra vira candidato, mesmo que apareça uma vez. Isso muda o cadastro, e não o resumo, que continua só com o que se repete.

1. Leia de uma vez quais já existem no vocabulário. Termo que já existe não se muda: a nossa mensagem que usa um termo proibido é um achado para a pessoa, e não uma permissão.
2. Tire nome de pessoa e de empresa, dado pessoal e erro de digitação.
3. Separe o que sobrou em stop words, palavras comuns e marcas de estilo, como o alongamento e a abreviação.
4. Mostre a quantidade de cada grupo, o nível proposto e os exemplos, e peça um sim por grupo, não por palavra.

O resumo fica onde `Onde guardar o resumo do tom` manda, como as notas do contato no WhatsApp e o cadastro da pessoa. Com histórico entregue, grave o resumo nas notas do contato e na página da pessoa, e use-o nos próximos rascunhos. Quem for escrever para ela consulta esse resumo, por `redigir-com-tom-de-voz`.

### Passo 5

Perfil em andamento: leia cada mensagem nova da pessoa na conversa e acrescente só o padrão novo e recorrente ao termo e ao resumo. O perfil só é final quando a pessoa disser que finalizou: nesse momento, tire o rótulo por `rotular-conversa` e diga que o resumo é o definitivo.

Anote a origem do perfil: quantas mensagens, de que período, que as de quem pediu foram excluídas e o que ficou de fora, como um áudio não transcrito. Mostre à pessoa o que foi derivado, para ela corrigir se não bateu.

Perfilar com um rascunho esperando o sim não tira o rascunho da vista. Na mesma resposta que mostra o perfil, volte ao rascunho por `enviar-mensagem-no-whatsapp`: o texto inteiro num bloco, conferido contra o perfil, com o pedido do sim. Mostre-o também quando o perfil não o mudou.

### Passo 6

Conteúdo de conversa privada serve para derivar o padrão e para dar exemplo aos termos. A frase real só sai da conversa para os `examples` do vocabulário, com marcador no lugar de nome e de dado pessoal, como `validar-plano-de-vocabulario` diz. Nunca reproduza um trecho literal dela em outro contexto, como o resumo do tom, uma mensagem, uma issue ou um PR. Um link da amostra nunca entra no termo nem no exemplo: no lugar dele vai um marcador, como `[link da tarefa]`.

### Passo 7

Com histórico entregue, registre-o na mesma rodada, por `definir-negociacao`, sem duplicar o que já está. Ao terminar, diga o que o perfil registrou, o que o histórico persistiu e o que ficou de fora, com o motivo.

### Passo 8

Siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Perfil enviesado pelo próprio estilo

Se você incluir as mensagens de quem pediu ao perfilar um canal, o tom ambiente sai parecido com o dela e não com o do canal.

1. Exclua as mensagens de quem pediu.
2. Exclua as de bot.
3. Anote a exclusão na origem.

### Frase inteira cadastrada

Se você cadastrar uma frase completa como termo, o vocabulário vira um catálogo de frases e não serve em outro texto.

1. Decomponha a frase em fragmentos reutilizáveis.
2. Cadastre cada fragmento.
3. Mantenha a frase inteira só se ela for fixa.

### Rascunho seco para quem escreve com calor

Se você rascunhar para quem já escreveu na conversa sem ler como ela escreve, o texto sai correto e frio, e a pessoa percebe o contraste com a conversa. Ter o perfil dela não muda isso: aplicar só os termos do perfil, como "te", deixa o texto frio.

1. Leia as últimas mensagens dela antes de rascunhar, com ou sem perfil.
2. Acompanhe a saudação, o calor e o emoji, e devolva o tratamento carinhoso que ela usa conosco, dentro do vocabulário. Abra e feche com agradecimento carinhoso pelo que ela fez por nós.
3. Com perfil, some a isso os termos dele. Sem perfil, diga que o perfil falta e proponha perfilar, sem registrar nada por conta própria.

### Histórico entregue só lido

Se você ler o histórico que a pessoa entregou só para ajustar o rascunho, o tom não fica perfilado, o histórico não vai para a fonte de dados e a pessoa tem de cobrar, de novo, o que a entrega já pedia.

1. Perfile o tom na mesma rodada, com o histórico todo como amostra, e grave o resumo nas notas do contato e na página da pessoa.
2. Registre o histórico por `definir-negociacao`, sem perguntar.
3. Diga o que persistiu e o que ficou de fora, com o motivo.

### Rótulo de perfilamento esquecido

Se você deixar o rótulo ligado depois de a pessoa finalizar, a conversa parece ainda em perfilamento e o agente segue acrescentando padrão a um perfil fechado.

1. Ao finalizar, tire o rótulo por `rotular-conversa`.
2. Diga que o resumo é o definitivo.
3. Sem `Rótulo de perfilamento em andamento`, não rotule.

### Trecho privado reproduzido

Se você citar uma mensagem da conversa privada no resumo ou numa mensagem a outra pessoa, o conteúdo privado aparece em outro contexto.

1. Descreva o padrão com suas palavras.
2. Deixe o trecho literal só nos `examples` do vocabulário, com os marcadores.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Perfile o tom do canal de suporte

Li as últimas 200 mensagens do canal, sem as suas e sem as de bot, e anotei isso na origem. O tom é informal, vai direto ao ponto, com pouca saudação e emoji só em agradecimento. Registrei dois termos pequenos com a etiqueta do canal e um resumo de três linhas. Mostrei o que derivei.

### Segue o zip da conversa com a Bia

Li o histórico inteiro, sem as nossas mensagens, e anotei o alcance: de março a setembro, com dois áudios não transcritos de fora. Gravei o resumo do tom nas notas do contato e na página da Bia, e registrei os blocos de conversa e de combinados por `definir-negociacao`, um comentário por bloco, sem a chave Pix. Disse o que ficou de fora e por quê.

### Perfile como a Ana conversa comigo

Li o histórico da nossa conversa privada. Ela alonga as vogais, abrevia "pra" e "tá" e pede as coisas em forma de pergunta. Registrei termos curtos com a etiqueta dela, cada um com a frase em que apareceu e `[nome]` no lugar dos nomes. O resumo não cita nenhuma mensagem.

## Casos-limite

- A pessoa não pediu o perfil nem entregou um histórico: não perfile. Entregou um histórico: perfile e registre na mesma rodada, sem perguntar. Ao rascunhar para quem já escreveu na conversa, acompanhe o calor das mensagens dela, com ou sem perfil. Sem perfil, proponha perfilar.
- A amostra tem poucas mensagens: diga isso e registre só o que se repete.
- O canal só tem mensagens de bot: diga isso e pare.
- Um padrão apareceu uma vez só: não o ponha no resumo. Com `Termos a registrar` em `recorrentes`, também não o registre.
- O histórico traz áudio, imagem ou trecho que não dá para ler: perfile o que se lê e diga o que ficou de fora.
- `Rótulo de perfilamento em andamento` vazio: perfile e acompanhe sem rotular.

## Pegadinhas

- Perguntar "envio?" logo depois de mostrar o perfil parece bastar, porque a pessoa já viu o rascunho antes. O rascunho pendente volta inteiro a cada resposta que o cita, e perfilar não é exceção.
- Um texto correto e sem erro parece pronto. Para quem escreve com carinho, ele soa seco: compare o tom do rascunho com o das mensagens dela.
- Usar o perfil de uma pessoa parece ser só aplicar os termos dele. O perfil não guarda o calor de agora: leia as últimas mensagens dela, e o perfil nunca vira o nome com que a chamamos.
- O perfil de uma pessoa não vale para outra, nem o de um canal para uma pessoa.
- Uma palavra que usamos numa mensagem antiga parece aprovada. Ela pode ser proibida hoje: o vocabulário decide, e não a conversa.
- Uma frase que a pessoa disse uma vez parece um padrão. Só entra no resumo o que se repete.
- A conversa privada parece não poder dar exemplo. A frase real entra nos `examples` de um vocabulário privado, com marcador, e em nenhum outro lugar.
- O histórico entregue parece só contexto para o rascunho. Ele pede o perfil e o registro na fonte de dados na mesma rodada.
- Uma conversa com o rótulo ligado parece perfil pronto. Ela ainda aprende: só a pessoa a finaliza.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
