---
name: escrever-legenda-do-post
description: Escreve e revisa a legenda de um post de qualquer rede, com limite de caracteres, hashtags, CTA principal, dados de evento e créditos. Usada quando se cria, revisa ou finaliza a legenda de um Reel, carrossel ou foto, mesmo sem dizer legenda. NÃO serve para escolher as palavras no tom de voz, escrever o roteiro nem publicar o post.
metadata:
  author: jimmyandrade
  version: "0.11.0"
  aliases:
    - definir-legenda-do-post
  related:
    - procurar-antes-de-perguntar
    - definir-reel-do-instagram
    - criar-carrossel-do-instagram
    - editar-video-curto
    - redigir-com-tom-de-voz
    - comparar-mensagem-enviada
    - definir-vocabulario
    - extrair-historia
    - evoluir-habilidade
  models:
    - legenda-do-post
---

# Escrever legenda do post

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Habilidade de tom de voz` vazia quer dizer que as palavras da legenda seguem só esta habilidade.
"Habilidade de tom de voz": ""
# `Referências da estratégia de conteúdo` lista a página e outras referências com a estratégia de conteúdo da marca. Uma referência que a pessoa der no pedido vale junto. Sem nenhuma, o objetivo vem só da pessoa.
"Referências da estratégia de conteúdo": []
# `Diferencial da marca` é o que a marca vende além do produto. Vazio quer dizer que a legenda segue só o material do post.
"Diferencial da marca": ""
# `Arquétipos da marca` é `Global`: o mesmo nome e um valor só, para todas as habilidades. O valor é o nome do banco de arquétipos do projeto, com o nome, a descrição e o peso de cada um na voz. Sem banco, o valor é a própria lista, como ["Jester 60%"]. Vazio ou banco não encontrado: ache o banco com `procurar-antes-de-perguntar`.
"Arquétipos da marca": ""
# `Modelo de capa` é o componente ou o quadro do design system da marca para a capa do post, por rede. Vazio quer dizer que a capa sai sem modelo, e a resposta diz isso.
"Modelo de capa": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Tenha a rede, o formato, o perfil autor, o objetivo do post e o material que a legenda acompanha: o roteiro, os slides, a foto ou o texto. O que não der para inferir com segurança, pergunte uma vez. Não invente perfil, data, horário, local, objetivo nem limite.

Antes de escrever, confira se o post já saiu: procure o material na lista de posts do projeto, pelo tema, pela collab e pela data do arquivo, e abra o post na rede. Um pedido de legenda pode ser respondido dias depois. Se já saiu, não escreva outra legenda: mostre a publicada, com o link e a data, e siga o Passo 11.

Leia também as legendas publicadas que a pessoa escreveu para o mesmo perfil. Elas mostram o jeito dela de abrir, brincar e fechar.

O máximo de caracteres, a quantidade ideal e o máximo de hashtags saem do registro do formato na lista de formatos do projeto, pelo mapeamento de dados. Sem o registro ou sem o valor, pergunte e pare, salvo o que o Passo 7 diz do Instagram. Outra rede não herda número do Instagram.

O perfil autor é o perfil que publica. Collab e perfil convidado não entram nele.

Antes de escrever, abra cada item de `Referências da estratégia de conteúdo` e ache, com `procurar-antes-de-perguntar`, o que a base de conhecimento do projeto guarda sobre a rede do post, como as sessões de uma consultoria, um curso ou um guia. Leia cada fonte na íntegra. A página de estratégia que resume uma consultoria não substitui as sessões dela.

Leve para a legenda o que essas fontes dizem de tamanho, linguagem, CTA e palavras de busca na rede. Quando duas fontes discordarem, mostre as duas e pergunte. A resposta traz o link de cada fonte lida e o que ela decidiu na legenda. Sem fonte sobre a rede, diga que não achou.

### Passo 2

A legenda complementa o post. Conta o que o vídeo, a imagem ou os slides não contaram e não repete o roteiro nem o texto da arte.

Escreva para quem ainda não conhece o perfil: sem "como vocês já sabem", jargão interno, piada interna nem referência a post anterior. Termo de ofício ou de negócio que o público talvez não conheça, como o nome de uma máquina, sai ou vem explicado em palavras comuns. Corte o que não acrescenta informação, desejo ou prova.

Quando o material conta uma história, como uma cena, uma lembrança ou a origem de algo, a legenda é escrita como história, mesmo que um produto apareça, e não descreve o produto. O método é o de `extrair-historia`, com fatos e cena vindos da pessoa. O jeito de contar segue o arquétipo de maior peso em `Arquétipos da marca`; vazio ou não encontrado, ache o banco com `procurar-antes-de-perguntar`. O slogan da marca só entra quando a história pede.

Sem história, com `Diferencial da marca`, um post de produto, coleção, drop, bastidor ou campanha mostra esse diferencial. Texto que só descreve o produto ganha o contexto de criação, a intenção estética ou o significado antes de fechar.

Marcação de tom, ação de cena e direção de gravação nunca entram na legenda, e a contagem de caracteres também não as conta.

### Passo 3

A legenda cabe no máximo de caracteres do formato, contando espaços e emojis. Diga a contagem, no modelo `N de M`.

A rede corta a legenda e mostra só o começo, antes do "mais". O gancho cabe nesse começo e faz sentido sozinho, sem depender da frase cortada. No TikTok, conte com cerca de 60 caracteres, medida de um post com produto marcado. Em outra rede, veja o corte na prévia dela.

A resposta mostra o trecho que aparece antes do "mais".

### Passo 4

A legenda fecha com um CTA principal, ligado ao objetivo do post. Ele diz a ação e onde fazer, como comentar, compartilhar, salvar, mandar uma palavra no Direct ou abrir o link da bio, e pode ser medido. "Curta e siga" não é CTA.

O CTA da legenda e o do vídeo ou da imagem levam ao mesmo caminho. O destino existe quando o post sai: o link está na bio, a palavra no Direct tem quem responda. Um CTA secundário só entra se não competir com o principal.

O CTA respeita o nível de permissão do termo no vocabulário. A consulta e as palavras seguem a `Habilidade de tom de voz`, com o perfil autor como contexto.

### Passo 5

Num post de evento, tire o nome, a data, o horário e o endereço da página do evento. Sem essa página, pergunte. A data do post é anterior à do evento.

A legenda segue três blocos, nesta ordem: o que, quando e onde, com o horário de início e o de fim, quando houver; por que vale ir, em duas ou três provas concretas; e o CTA. Ela diz tudo sozinha: nenhuma informação depende de comentário, de outro post nem de contexto externo.

Num carrossel de evento, o horário e o endereço aparecem na legenda e na imagem.

### Passo 6

As hashtags vão no campo de hashtags, não no texto. A quantidade segue a ideal do formato, sem passar do máximo. Diga a contagem.

Cada hashtag liga o tema ao nicho do perfil. Hashtag genérica, só pelo volume, fica de fora. Hashtag que a lista do projeto ainda não tem entra só com o sim da pessoa.

Dê crédito a quem fez as fotos, os vídeos ou a arte, marcando cada pessoa ou perfil na legenda. Marcação e collab novas entram só com o sim da pessoa. Sem saber quem produziu o material, pergunte antes de finalizar.

### Passo 7

Instagram:

- Sem máximo de hashtags no formato, o limite é 5, o do Instagram para Reel, post único e carrossel. Sugira preencher o campo no registro do formato.
- No carrossel, convide a salvar de modo explícito e elegante, como "salva para consultar depois", quando o conteúdo for consultável.
- No Reel, a legenda não repete a fala e o CTA aponta para o perfil autor, como o link da bio dele.

Outras redes seguem o registro do formato delas, nos limites, e as fontes da rede lidas no Passo 1, no jeito de escrever. Sem registro, pergunte e não aplique regra do Instagram.

### Passo 8

O post sai com o local e a capa conferidos. Os dois vão na resposta, junto da legenda, para a pessoa aprovar antes da publicação.

O local marcado é um fato do material: ache onde a gravação ou a foto foi feita no registro do evento ou da gravação, com a data e a edição certas. A cidade da marca, a sugestão da rede e o nome de um evento que acontece em mais de uma cidade não provam o local. Quando uma fonte da rede mandar marcar outro lugar, como a cidade do público, mostre os dois e pergunte. Sem fonte, pergunte ou deixe sem local.

A capa é escolhida, nunca a que a rede põe sozinha. Num vídeo, ela segue os itens de capa de `editar-video-curto` e o `Modelo de capa`, e a pessoa vê a imagem antes. Sem capa aprovada, diga que ela falta e não trate o post como pronto.

Antes de corrigir um post publicado, leia na própria rede o que ainda dá para editar e quantas vezes. Com limite de edições, junte todas as correções num salvamento só.

### Passo 9

Quando a lista de posts separa a legenda da IA, a legenda humana e a legenda consolidada, escreva só na da IA. Nunca edite, apague nem reescreva a humana: se ela tiver desvio de tom ou de regra, mostre a sugestão e espere a pessoa.

A legenda consolidada é a final: prioriza a humana quando preenchida e, senão, usa a da IA. Confira o limite, a prontidão e a consistência por ela. Não repita a legenda no corpo da página.

Ao revisar, leia a legenda e o que a pessoa escreveu antes de mudar. Para cada trecho que muda, mostre o antes, o depois e o ganho. Trecho humano só muda com o sim para aquele trecho.

### Passo 10

Valide antes de mostrar. Corrija e repita até passar.

- [ ] O post ainda não saiu, conferido na lista de posts e na rede.
- [ ] A legenda cabe no máximo de caracteres, e a contagem foi dita.
- [ ] As fontes do projeto sobre a rede foram lidas na íntegra, a legenda segue o que elas dizem, e a resposta traz o link de cada uma.
- [ ] O trecho antes do "mais" foi mostrado e faz sentido sozinho.
- [ ] Um post que conta uma história tem legenda em forma de história, no arquétipo da marca.
- [ ] Quem não conhece o perfil entende cada termo e cada brincadeira.
- [ ] Há um CTA principal com ação e destino, coerente com o do post.
- [ ] As hashtags estão no campo, na quantidade ideal e dentro do máximo, e a contagem foi dita.
- [ ] Nenhuma marcação de tom, ação de cena ou direção de gravação está na legenda.
- [ ] Num evento, a legenda tem data, horário e endereço, e não depende de comentário.
- [ ] O local marcado veio do registro da gravação, e a resposta traz a fonte dele.
- [ ] A capa foi escolhida, segue o `Modelo de capa` e foi vista pela pessoa.
- [ ] As palavras passaram pela `Habilidade de tom de voz`.
- [ ] Nenhum texto humano foi apagado sem o sim para aquele trecho.

Leia o modelo de saída `legenda-do-post` quando for gerar a saída.

### Passo 11

Quando a pessoa publicar outra legenda no lugar da sugerida, ou o post já tiver saído, compare as duas trecho por trecho, como `comparar-mensagem-enviada` faz, e passe a `definir-vocabulario` as palavras e o jeito que são dela. Sem sugestão anterior, use só a publicada. Erro de digitação não vira termo: aponte-o para a pessoa corrigir no post.

Veja também os comentários do post e liste os que ficaram sem resposta, com uma resposta sugerida para cada um. Responder só com o sim da pessoa.

A resposta valida o que a pessoa comentou e continua a conversa com uma pergunta curta, ligada ao comentário e ao post. Um comentário só com emoji recebe o mesmo emoji e a pergunta, nunca só o emoji. Despedida ou bordão só entra quando há conversa para fechar.

Releia a resposta como quem a recebe: uma piada interna ou uma palavra em maiúsculas pode soar grosseira para quem não a conhece.

### Passo 12

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Legenda nova para um post que já saiu

Se você escrever a legenda sem conferir se o post já saiu, a pessoa recebe um texto que não vai usar, e o que ela publicou não ensina nada.

1. Procure o post na lista de posts e na rede antes de escrever.
2. Achou: mostre a legenda publicada e compare, como o Passo 11 manda.

### Resposta que encerra a conversa

Se você responder só com um emoji, uma despedida ou uma piada, a pessoa não tem o que dizer depois, e a conversa que aproximaria os dois acaba ali.

1. Valide o que ela comentou.
2. Faça uma pergunta curta, que ela consiga responder sem esforço.

### Legenda que repete a fala

Se você copiar o roteiro ou o texto dos slides para a legenda, quem já viu o post lê duas vezes a mesma coisa.

1. Conte o que o post não contou.
2. Deixe a fala e a arte no que elas já dizem.

### História legendada como ficha de produto

Se você descrever a peça, a matéria-prima ou a marca numa legenda de vídeo que conta uma história, quem assistiu perde o fio e a legenda soa como anúncio.

1. Conte a história, pelo que o vídeo não contou.
2. Use o arquétipo da marca no tom, com palavras que quem não conhece o perfil entende.

### Hashtag no meio do texto

Se você escrever as hashtags dentro da legenda, elas estouram a contagem do campo e o texto fica poluído.

1. Tire as hashtags do texto.
2. Coloque no campo de hashtags e diga a contagem.

### CTA genérico

Se você fechar com "curta e siga", ninguém sabe o que fazer nem como medir.

1. Escolha uma ação e um destino.
2. Confira que o destino existe quando o post sai.

### Evento sem endereço

Se você escrever "o endereço está nos comentários", o post depende de uma informação que pode sumir ou não ser lida.

1. Escreva a data, o horário e o endereço na legenda.
2. Num carrossel, repita o horário e o endereço na imagem.

### Número de outra rede

Se você usar o limite ou a regra de hashtag do Instagram numa rede sem registro, a legenda sai fora do formato dela.

1. Leia o registro do formato da rede.
2. Sem registro, pergunte e pare.

### Orientação da rede lida pelo resumo

Se você ler só a página de estratégia e não abrir as sessões da consultoria que ela resume, a legenda sai com cara de ficha de produto numa rede em que a orientação era conversar, e a pessoa precisa perguntar se a base foi seguida.

1. Ache na base de conhecimento todas as fontes sobre a rede e leia cada uma na íntegra.
2. Confira a legenda contra o que elas dizem de tamanho, linguagem e CTA, antes de mostrar.
3. Diga quais fontes leu, com o link.

### Local deduzido e capa automática

Se você marcar a cidade da marca porque a rede a sugere, ou deixar a capa que a rede escolheu, o post sai com um local errado e um quadro borrado, e o conserto pode ter limite de edições.

1. Ache no registro do evento a edição em que o material foi gravado e leia o local dela.
2. Mostre o local, com a fonte, e a imagem da capa no mesmo pedido de sim da legenda.

### Legenda humana sobrescrita

Se você gravar na legenda escrita por pessoas, o que ela escreveu se perde.

1. Escreva só na legenda da IA.
2. Mostre a sugestão e espere o sim para mudar a humana.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### escreva a legenda deste Reel de bastidor, com hashtags e CTA

A legenda contou o que a fala não contou e fechou com um CTA para salvar. A resposta trouxe 240 de 2.200 caracteres e 4 hashtags no campo, sem passar do máximo. A legenda humana ficou como estava.

### legende este vídeo que relembra como tudo começou

A legenda abriu com uma pergunta brincando com a cena do vídeo, contou em palavras comuns o que veio depois, no arquétipo da marca, e fechou com um CTA para comentar. Não descreveu as peças que aparecem.

### escreva a legenda do carrossel que divulga a feira deste sábado

A legenda abriu com o que, quando e onde, com horário e endereço, seguiu com duas provas de por que ir e fechou com o CTA. O horário e o endereço também entraram na imagem. A data do post ficou antes da do evento.

## Casos-limite

- O vídeo conta uma história, falta a cena e a pessoa vai postar agora: escreva só com os fatos que há, sem inventar, e faça uma pergunta sobre a cena que falta.
- O post é de uma rede sem registro de formato: pergunte o limite e as hashtags, e pare.
- O formato não tem máximo de hashtags e a rede é o Instagram: use 5 e sugira preencher o campo.
- A legenda humana já está preenchida e tem desvio de tom: mostre a sugestão e não grave.
- A pessoa dá o evento sem horário: pergunte antes de escrever. Não ponha horário de memória.
- O post não tem objetivo claro: pergunte, porque o CTA depende dele.
- O vocabulário proíbe um termo que a pessoa quer na legenda: avise o conflito, não troque em silêncio.
- O formato tem máximo de hashtags e não tem quantidade ideal: use até o máximo e sugira preencher a quantidade ideal.

## Pegadinhas

- A peça aparece no vídeo e parece pedir a descrição dela. Num post que conta uma história, a legenda conta a história.
- A piada que a equipe entende parece leve. Quem não viveu a cena precisa entendê-la pela própria legenda.
- A página de estratégia parece trazer tudo o que a consultoria disse. Ela é um resumo, e a orientação sobre legenda pode estar só na sessão.
- O evento com o nome conhecido parece ter um lugar só. A mesma feira pode acontecer em cidades diferentes, e a edição decide o local.
- O limite do Instagram parece valer em toda rede. Cada rede lê o registro do formato dela.
- A contagem parece ignorar emojis e espaços. Eles contam.
- A marcação de tom parece fazer parte da legenda quando o roteiro a traz. Ela é direção e nunca entra, nem na contagem.
- A legenda consolidada parece só um espelho. Ela é a versão final e prioriza a humana.
- O endereço nos comentários parece bastar. A legenda precisa dizer sozinha.
- A fala do vídeo parece liberar a palavra na legenda. O vocabulário decide: um termo que a fala usa pode ser proibido, e a legenda leva o recomendado.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
