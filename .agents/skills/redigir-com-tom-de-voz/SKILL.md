---
name: redigir-com-tom-de-voz
description: Use essa habilidade sempre que for criar, redigir, editar, revisar ou responder texto da marca no tom de voz, mesmo sem dizer copy. NÃO use para responder quem conversa com a IA, descrever uma skill, titular tarefa ou oportunidade, cravar a grafia, alterar formato de conteúdo, nem assumir cliente, peça, oportunidade ou histórico.
metadata:
  author: jimmyandrade
  version: "0.35.1"
  aliases:
    - escreva-usando-o-tom-de-voz
  related:
    - enviar-mensagem-no-whatsapp
    - perfilar-tom-de-voz
    - definir-vocabulario
    - consultar-vocabulario
    - ler-conversa-no-whatsapp
    - definir-negociacao
    - redigir-mensagem-para-uma-pessoa
    - evoluir-habilidade
---

# Redigir com tom de voz

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Público` é o público padrão. Vazio, o pedido informa. Se o pedido nomeia outro público, vale o do pedido. As regras de voz ficam nesta habilidade e no vocabulário. Um playbook antigo não é uma segunda fonte: a regra dele entra aqui ou no vocabulário.
"Público": ""
# `Fontes da apresentação da marca` são as páginas ou os textos com a narrativa da marca: quem a representa e como a fonte descreve essa pessoa, o conceito de cada coleção ou linha e os valores que a marca defende. Vazio quer dizer que a habilidade procura essa narrativa no workspace antes de escrever e só pergunta se não achar.
"Fontes da apresentação da marca": []
"Modo de aprendizado": "perguntar"
```
## Instruções

### Passo 1

Criar, redigir, editar, revisar ou responder palavra, termo, expressão, frase e texto longo no tom de voz do projeto é esta habilidade. Entra slogan, headline, legenda, descrição de produto, bio, assunto e prévia de e-mail, WhatsApp, resposta a cliente, campanha, apresentação, inscrição, abordagem comercial, CTA, nome, microcopy e comunicação institucional. A copy segue a linguagem de marca, a identidade verbal, a intenção criativa e a consistência que as instruções do projeto e o vocabulário registram. O título de evento externo entra quando a pessoa pede o tom de voz para esse título. Esta habilidade não grava o evento, não cria a página e não crava a grafia. A grafia que a pessoa ou as instruções do projeto já fecharam entra pronta. O formato de conteúdo que a pessoa apontou permanece. O cadastro de um termo segue `definir-vocabulario`.

```mermaid
flowchart LR
  Q{O pedido é?} -->|texto da marca| A[Redige aqui]
  Q -->|título externo| A
  Q -->|cadastrar termo| V[definir-vocabulario]
  Q -->|formato de conteúdo| F[Para]
```

### Passo 2

Antes de criar, redigir, editar, revisar ou responder, consulte o vocabulário e as regras desta habilidade. O público é o `Público`, salvo quando o pedido nomeia outro. O texto tem contexto, canal, público, as fontes da marca que as instruções do projeto nomeiam, o vocabulário e a intenção criativa. Falta algum desses: pare e peça. Não aprove. Não invente persona, posicionamento, vocabulário nem termo proibido. A pessoa informa a fonte. Se ela não estiver no workspace conectado, pare.

Texto que vai ser enviado por um MCP conectado, como uma resposta de e-mail, depende da ferramenta de envio. Antes de redigir, confira se as configurações da ferramenta a liberam. Sem a liberação, peça-a logo, com o nome da ferramenta, em vez de descobrir o bloqueio só no envio. A liberação não dispensa o sim da pessoa ao texto e ao destino. Se o envio for bloqueado mesmo assim, deixe o rascunho no destino e diga o que bloqueou.

O texto redigido que a pessoa vai aprovar antes do envio, no bloco e no widget, segue `enviar-mensagem-no-whatsapp`.

Todo texto que a pessoa vai aprovar, para enviar ou para gravar, como uma descrição de produto, aparece inteiro na mesma resposta que pede a aprovação, em citação. Um texto mostrado antes, um resumo ou o diff não valem: reexiba o texto atual a cada pedido de aprovação, com a caixa do nome do produto e as correções já aplicadas.

Consulte o vocabulário com `consultar-vocabulario`, com as `tags` de quem fala, do evento, do canal e do formato do texto, no idioma do texto que vai escrever. Ele classifica o texto, consulta cada expressão que o texto pode usar, inteira, e devolve o `when` dos termos permitidos com ressalva, que vale para este texto.

Quem fala vem das instruções do projeto: pergunte só se nenhuma fonte disser. Só diga que o vocabulário não existe depois de consultá-lo.

Mensagem para uma pessoa, que sai da `Pessoa que fala` e continua a conversa que já houve, segue `redigir-mensagem-para-uma-pessoa`. Esta habilidade entrega o vocabulário e a classificação do texto.

Para o tom de quem fala, siga `perfilar-tom-de-voz`.

Intenção clara, recorte específico e conexão humana. O que a pessoa precisa entender para agir. Como o texto se conecta com ela. Se faz ela sentir algo. Não fale para todo mundo. Não escreva fórmula genérica, ritmo previsível nem chamada vazia.

### Passo 3

A copy respeita o tom de voz e o vocabulário, como a fonte diz. Termo proibido, frase genérica, texto com cara de IA e linguagem desalinhada ficam de fora, inclusive a pontuação e o diminutivo que o vocabulário proíbe. Escolha que enfraquece desejo, clareza, personalidade ou potência comercial fica de fora. Revisar e reescrever passam pelo mesmo portão.

Cada termo tem um de cinco níveis:

- `forbidden` nunca entra.
- `strongly_discouraged` sai. Entra só se a pessoa pedir o termo ou se valer a exceção do `when`. No lugar, use a `substitution` ou um termo de `alternatives`.
- `discouraged` entra só com a cena e o contexto que o `when` descreve. Sem essa cena no texto, troque.
- `allowed_with_care` entra como o `when` diz.
- `allowed` entra.

Com as tags do canal e do formato, a consulta já devolve o nível que `allowed_in` e `forbidden_in` mudam. Linha antiga com `situationally_allowed` vale como `allowed_with_care`. Linha sem `description`, `when` ou `substitution` vale pelo nível: infira o uso pelo nível e pelos exemplos, sem criar regra nova. Na dúvida, pergunte.

Termo com tags entra só no texto desse contexto. A fala em primeira pessoa de uma pessoa não vai para o texto de outra. O grito de um evento não vai para outro evento. O `when` da linha continua valendo.

Emoji, combinação de emojis e uso simbólico fazem parte do vocabulário e da identidade verbal. Não são decoração livre. O nível da linha vale como para a palavra. A combinação junta é um termo. Sem essa linha, pare. Não invente a regra de usar ou evitar. O cadastro segue `definir-vocabulario`.

Emoji marcado como evitar, proibido, ruim, desalinhado ou restrito não entra na versão final. Se ele aparecer, diga que é exemplo ruim, restrição ou referência negativa. Dúvida: consulte o vocabulário e pergunte antes de aprovar. Não troque a regra por gosto, tendência de rede ou estética genérica.

Termo da categoria `cliche` não entra como palavra final. A descrição pede imagem, cena, ação, efeito ou situação com a mesma sensação. Use isso. Não troque o clichê por sinônimo. A frase em `rejected` e o termo ligado em `related` também ficam de fora.

Frase que sugere perda consumada, cobrança agressiva, exclusão, capacitismo, ameaça real, culpa ou sensação incompatível com o tom sai do texto. A alternativa mantém desejo, urgência e conversa natural, sem dizer que a pessoa já perdeu a chance. O motivo dessa rejeição fica na descrição do termo no vocabulário. Sem essa linha, não invente o termo.

Afirmação de fato que só vem de uma busca ou de uma leitura sua, como "conferi o código e só X usa Y", não entra como certeza.
Escreva o que você viu ("não vi Z usar") e, quando alguém é dono do assunto, formule a conferência como pergunta a essa pessoa ("só X usa Y, certo?").
Decisão que não é de quem escreve entra como recomendação ("é melhor deixar o campo condicional"), não como o que o time faz.

O fechamento diz o próximo passo concreto, como a reunião já marcada, ou o canal de dúvidas que as instruções do projeto ou a pessoa indicam.
Oferta de disponibilidade no fim não entra em nenhum texto: nem "qualquer dúvida, me chama", nem "se preferir outra coisa, me fala", nem "fico à disposição", nem "qualquer coisa, me avisa".
É clichê de IA e passa uma tarefa a mais para a pessoa.
No lugar, o fechamento pede uma ação simples, como "dá uma olhadinha quando conseguir um tempo", ou deixa a pessoa livre para ajustar, como "fique à vontade para fazer os ajustes".
Sem canal indicado, pergunte.

Prazo de quem escreve nunca vira ordem, como "me responda assim que puder": peça com "por favor" ou pergunte até quando a pessoa consegue responder.

Assunto, prévia, cabeçalho ou chamada inicial de e-mail, quando a pessoa provavelmente vê o texto como banner no celular, fica curto, pessoal, específico e chamativo. Verbo no imperativo pode faltar. O texto gera gatilho de ação ou de curiosidade. Essa curiosidade não diz que a chance já passou. Clickbait vazio fica de fora.

### Passo 4

Descrição de produto abre pelo produto vendido, com o nome dele. Quando o produto vem com um acessório incluso, como um colete com cinto, o produto principal abre o texto, o acessório e a função, como o cinto ou a fenda, aparecem de leve no meio, e os jeitos de usar fecham o texto, numa lista curta. Um acessório vendido como produto próprio, como um cinto à venda sozinho, é o produto vendido e abre a descrição dele. A funcionalidade fica evidente: a poesia acompanha, não substitui.

A ideia central da descrição, como a de chamar atenção, aparece uma vez. Repetida em outras imagens ao longo do texto, ela soa forçada.

Leia as fontes de storytelling que as instruções do projeto ou a base de conhecimento trazem antes de escrever, e aplique o que elas pedem, como começar perto do momento da cena, ancorar tempo e lugar, usar um objeto simbólico e mostrar a ação em vez de nomear a emoção.

O texto não marca o gênero de quem lê, nem por adjetivo, como "despercebido", nem por objeto, como um item de beleza que só um gênero costuma usar.

Cliente, peça, oportunidade e histórico comercial vêm da fonte que a pessoa indicar. Sem essa consulta, pare. Não assuma o dado na copy.

Texto que apresenta a marca a quem ainda não a conhece, como abordagem, inscrição, mensagem direta ou apresentação, nasce da narrativa da marca, não do tipo de negócio. Leia as `Fontes da apresentação da marca` antes de redigir: quem representa a marca, como a fonte a descreve, o conceito da coleção ou da linha que toca o assunto e os valores que a marca defende. Cruze isso com o que o destinatário faz ou defende, e o texto nomeia, em poucas frases, o ponto em que as duas narrativas se encontram, com o dado da fonte.

Traço pessoal de quem representa a marca, como identidade ou ancestralidade, entra com as palavras que a fonte usa, nunca deduzido. Descrever a marca só pela categoria, como "marca que vende em feiras", não vale.

### Passo 5

```mermaid
flowchart LR
  B{Externo?} -->|não| P[Para]
  B -->|sim| C[Intenção e recorte]
  C --> D[Nome canônico no título]
  D --> K[Título vivo]
```

Evento com convidada, convidado ou organização de fora, quando a pessoa pede o título: o título é vivo, específico e útil para a busca. Guarda o nome canônico que a pessoa ou a fonte já deram. Quando couber, leva edição, data, cidade e contexto curto. Título só com «Reservado», «Evento», «Reunião» ou «Feira», sem qualificador, não entra. Provisório pode começar com «Reservado para» ou «A confirmar» e leva o nome canônico do contexto. Horário, convidados, link e página não entram no título. Se o título criativo dificultar a busca, mantenha o nome canônico e diga isso.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Aprovação pedida sem o texto

Se você perguntar "aprova?" sem mostrar o texto na mesma resposta, a pessoa não tem o que aprovar e repete o pedido.

1. Mostre o texto inteiro, em citação, na mesma resposta que pede a aprovação.
2. Reexiba o texto a cada pedido, com as correções já aplicadas.
3. Não resuma o texto nem aponte uma resposta anterior.

### Copy sem fonte

Se você criar, redigir, editar, revisar ou responder sem contexto, canal, público, fonte da marca, vocabulário ou intenção criativa, a copy sai genérica.

1. Pare e peça o que faltar.
2. Não invente persona, posicionamento, vocabulário nem termo proibido.
3. Não aprove antes da fonte.

### Texto que enfraquece

Se você deixar termo proibido, frase genérica, cara de IA ou linguagem desalinhada, o texto perde desejo, clareza, personalidade ou potência comercial.

1. Tire o que o vocabulário proíbe, o genérico, a cara de IA e o desalinhado.
2. Tire a pontuação e o diminutivo que o vocabulário proíbe.
3. Mantenha a intenção, o recorte e a conexão.

### Clichê trocado por sinônimo

Se você manter a palavra clichê, ou trocar por outro termo da mesma fórmula, o texto continua genérico.

1. Tire a palavra literal e a frase em `rejected`.
2. Escreva imagem, cena, ação, efeito ou situação com a mesma sensação.
3. O termo ligado em `related` também fica de fora.

### Expressão ignorada na classificação

Se você ler só `words` na resposta de `classify_text`, uma expressão de mais de uma palavra passa no rascunho, porque a classificação a devolve em `expressions`, onde `case_matches` falso marca a caixa diferente da cadastrada.

1. Depois de rascunhar, classifique o texto inteiro, com o trecho que já existia, e leia `words` e `expressions`.
2. Antes de rascunhar, consulte inteiras, com `lookup_terms`, as expressões que o texto pode usar, como o nome do produto.
3. Tire a que voltar proibida ou a evitar, com a troca da linha. A de `case_matches` falso vai como o termo cadastrado.

### Fala de outra pessoa

Se você consultar o vocabulário sem as tags do texto, a fala em primeira pessoa de uma pessoa, ou o grito de um evento, entra no texto de outro contexto.

1. Diga quem fala, o evento e o canal do texto.
2. Consulte com essas tags.
3. Use só o que a consulta devolver, e respeite o `when` da linha.

### Emoji de enfeite

Se você espalhar emoji sem a linha do vocabulário, o texto ganha um símbolo que a marca não definiu.

1. Consulte o vocabulário.
2. Siga o nível da linha, como para a palavra.
3. Sem linha, pare. Não invente se o emoji pode.

### Busca escrita como certeza

Se você escrever "conferi" e uma afirmação fechada sobre o que uma busca ou leitura sua mostrou, quem é dono do assunto lê um fato que ninguém garantiu.

1. Escreva o que você viu, como "não vi Z usar".
2. Pergunte a quem é dono do assunto, como "só X usa Y, certo?".
3. Decisão que não é sua entra como recomendação, não como o que o time faz.

### Dado comercial assumido

Se você preencher cliente, peça, oportunidade ou histórico comercial de memória, a copy afirma um fato que a fonte não confirmou.

1. Consulte a fonte que a pessoa indicou.
2. Sem ela, pare.
3. Não assuma o dado.

### Marca reduzida à categoria

Se você apresentar a marca só pelo tipo de negócio, como "marca que vende em feiras", quem lê não vê o que liga a marca a ela, e a marca parece mais uma barraca.

1. Leia as `Fontes da apresentação da marca` antes de redigir. Sem elas, procure a narrativa no workspace e, sem achar, pare e peça.
2. Escreva quem representa a marca, o conceito da coleção ou da linha e o valor que encontra o do destinatário, cada um com o dado da fonte.
3. O fato de apoio, como a venda em feiras, entra depois da narrativa, nunca no lugar dela.

### Formato de conteúdo alterado

Se você alterar o formato de conteúdo que a pessoa apontou, o formato muda junto com a copy.

1. Redija a copy.
2. Deixe o formato como está.
3. Não o altere.

### Título que parece anúncio

Se você escrever um título publicitário e tirar o nome canônico, a busca deixa de achar o compromisso.

1. Guarde o nome canônico mais buscável que a pessoa ou a fonte já deram.
2. Deixe o título específico, sem publicidade exagerada.
3. Quando couber, leve edição, data, cidade e contexto curto. Horário, convidados, link e página continuam fora do título.

### Assunto de e-mail longo

Se você escrever o assunto como parágrafo, ou com clickbait vazio, a notificação no celular perde o gancho.

1. Encurte. Deixe pessoal, específico e chamativo.
2. Gere ação ou curiosidade.
3. Não diga que a chance já passou. Clickbait vazio fica de fora.

### Fórmula genérica

Se você gravar "Reunião com X" ou uma frase que agrada todo mundo, o título não tem recorte.

1. Responda o que a pessoa precisa entender, como o texto se conecta e se faz sentir algo, antes de escrever.
2. Recorte para essa pessoa e esse encontro.
3. Se o título vivo criar ambiguidade, mantenha o nome canônico.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Lapide esta legenda. O público e o canal ainda não estão no pedido.

Consultei o vocabulário e as regras desta habilidade. Pedi contexto, canal, público, as fontes da marca e a intenção. Não aprovei. Não assumi cliente, peça, oportunidade nem histórico. O formato de conteúdo ficou como está.

### Escreva a abertura de outra pessoa no palco do Festival de Verão.

Consultei o vocabulário com as tags de quem fala, do festival e do palco. As falas de Maria Silva em primeira pessoa ficaram de fora. O grito VERÃO! (CHEGOU!) entrou, com a plateia, como o when diz.

### Rascunhe a resposta. O texto pode usar uma expressão de duas ou mais palavras.

Classifiquei o texto inteiro, com o trecho que já existia: uma expressão voltou proibida em `expressions` e o nome do produto voltou com `case_matches` falso. Troquei a primeira pela linha e escrevi o nome como o termo cadastrado. Ler só `words` teria deixado as duas passarem.

### Escreva o assunto do e-mail. A pessoa vê isso no celular.

O assunto ficou curto, pessoal e específico. Sem verbo no imperativo. O gancho gera curiosidade. Não disse que a chance já passou. Clickbait vazio ficou de fora.

### Escreva o título do encontro com a organização de fora.

O título ficou específico, com o nome canônico que a fonte já tinha. Não virou anúncio. Horário e convidado ficaram fora do título.

### Escreva a mensagem que apresenta a marca a um festival de arte.

Li as fontes da narrativa da marca antes de redigir. A mensagem trouxe quem representa a marca, como a fonte a descreve, o conceito da coleção e o valor que o festival também defende, cada um com o dado da fonte. A venda em feiras ficou como fato de apoio, depois da narrativa. Classifiquei o texto inteiro no vocabulário.

## Casos-limite

- O pedido altera um formato de conteúdo: pare. A copy não muda esse formato.
- O texto apresenta a marca e nenhuma fonte de narrativa existe no workspace: pare e peça a fonte. Não apresente a marca só pela categoria.
- Título só «Reservado», «Evento», «Reunião» ou «Feira»: leve o nome canônico. Provisório pode abrir com «Reservado para» ou «A confirmar».
- A grafia ainda não foi conferida: pare. Use a grafia que a pessoa ou as instruções do projeto já fecharam. Não grave a forma do pedido.
- O rascunho tem uma expressão de mais de uma palavra, como o nome do produto: `classify_text` a devolve em `expressions`, fora de `words`. Leia as duas listas, classifique o texto inteiro e consulte a expressão inteira com `lookup_terms`. `case_matches` falso é grafia errada, mesmo com nível `allowed`.

## Pegadinhas

- Descrever o negócio parece apresentar a marca. A categoria diz o que a marca vende, e a narrativa diz por que o destinatário se importaria. A apresentação leva as duas, com a narrativa primeiro.
- Um texto mostrado antes parece aprovado por já ter sido lido. Depois de uma correção, o texto mudou: a aprovação pede o texto atual, inteiro, na mesma resposta.
- Texto fluido parece aprovado. Sem contexto, canal, público, fonte da marca, vocabulário e intenção, a copy espera.
- Pontuação e diminutivo parecem neutros. Os que o vocabulário proíbe saem quando enfraquecem desejo, clareza, personalidade ou potência comercial.
- Uma frase cadastrada parece valer para qualquer texto. A fala em primeira pessoa de uma pessoa só entra no texto dela.
- Emoji parece enfeite de legenda. Ele é vocabulário. O nível vem da linha. Sem linha, a copy espera.
- Um emoji na moda parece melhor que a regra. Evitar, proibido, ruim, desalinhado e restrito saem da versão final.
- Um sinônimo parece resolver o clichê. A troca é imagem, cena, ação, efeito ou situação. A palavra literal, a frase rejeitada e o termo ligado ficam de fora.
- Assunto de e-mail parece legenda. No celular ele é notificação: curto, pessoal e com curiosidade.
- Oferecer disponibilidade no fim parece cortesia. "Se preferir, me fala" e "qualquer dúvida, me chama" deixam a pessoa com mais uma tarefa. Peça uma ação simples ou deixe-a livre para ajustar.
- Título publicitário parece o tom de voz. O texto pede intenção, recorte e conexão, e recusa a fórmula genérica. A busca precisa continuar achando o nome canônico.
- "Reunião com X" parece claro. Em evento externo, o título diz o encontro e guarda o nome mais buscável.
- A classificação do rascunho parece listar só palavras. A expressão de mais de uma palavra vem em `expressions`, fora de `words`: ler só `words` a deixa passar. O trecho que já existia parece conferido, mas entra na classificação junto com o novo.
- Guardar o comando da CLI numa variável de shell parece encurtar a chamada. O zsh não separa as palavras da variável e a chamada falha. Escreva o comando inteiro.
- Criatividade parece substituir o campo estruturado. Edição, data, cidade e contexto curto podem entrar no título quando ajudam a busca. Horário, convidados, link e página continuam fora do título.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
