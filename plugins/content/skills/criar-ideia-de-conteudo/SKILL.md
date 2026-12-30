---
name: criar-ideia-de-conteudo
description: Use essa habilidade sempre que for cadastrar uma ideia de post ou de conteúdo para rede social, mesmo sem dizer ideia, Reel ou carrossel. NÃO use para publicar o post, escrever a legenda, agendar a postagem, cadastrar o perfil, nem criar a tarefa.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.5.0"
---

# Criar ideia de conteúdo

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
"Formato da data com dia da semana": "terça-feira, 01/09/2026"
```

## Instruções

### Passo 1

A lista de ideias de conteúdo, o nome de cada propriedade e as opções de status vêm do mapeamento de dados do projeto, no workspace conectado. Este texto usa os conceitos: a ideia, que é o título, a descrição, a URL do conteúdo original, a data da captura, a data prevista e o status, com as opções em rascunho, em produção e transformado em conteúdo. Se a lista não estiver nessa conexão, pare. Não use a lista de outro workspace.

O post com roteiro, legenda e data de publicação fica na lista de posts. Esta habilidade não cria essa página. Não escreva a legenda. Não agende. Não crie tarefa. Não cadastre o perfil.

### Passo 2

Antes de criar, busque o pedaço do título e o link que a pessoa trouxe. O mesmo conteúdo é a mesma ideia. Uma cena parecida com outro conteúdo é outra ideia: mostre a página parecida e siga o cadastro.

Busque pelo código do conteúdo, que fica no caminho do link, e não pelo link inteiro. O parâmetro de rastreio, como `utm_source`, `igsh` ou `knvt`, muda a cada compartilhamento, e o mesmo post chega com links diferentes. O parâmetro que diz qual é o conteúdo, como o `v` de um vídeo do YouTube, conta.

Procure o mesmo assunto também na lista de posts, quando o mapeamento tiver uma, só para ler. Um post já escrito sobre o assunto não impede a ideia: cite-o na descrição e diga em que a ideia é diferente.

Se a ideia que já existe tem só o link, com o código no título ou a descrição vazia, ofereça completá-la. Com o sim, leia a referência e escreva o título e a descrição nessa página. O link, a data da captura e o status não mudam.

```mermaid
flowchart LR
  A[Busca título e código do link] --> B{Mesmo conteúdo?}
  B -->|sim| F{Tem só o link?}
  F -->|não| C[Mostra a página]
  F -->|sim| G[Oferece completar]
  B -->|não| E[Lê a referência]
  E --> D[Cria em rascunho]
```

### Passo 3

Com o link de uma referência, abra-a antes de criar a página. Leia a conta, a legenda, o formato e cada quadro do carrossel ou a cena do vídeo. É só leitura: não curta, comente, salve nem siga.

Se a rede pede login ou não entrega o post, tente o navegador da sessão que já está logado, quando houver um. Não peça a senha. Se nada abrir, crie a página com o que a pessoa disse, escreva na descrição que a referência não foi lida e, na resposta, peça à pessoa uma captura ou uma frase sobre o que chamou a atenção nela.

### Passo 4

Crie a página só com o que a pessoa afirmou e com o que a referência mostra.

1. A ideia é o título, curto, no feitio das ideias que a lista já tem. Ele diz a ideia, nunca o código do link. O formato entra no título quando a pessoa nomeou, como Reel.
2. A descrição guarda a cena e o que a pessoa pediu para aparecer. Não vira roteiro nem legenda. Com uma referência lida, ela separa o que é do conteúdo original, com a conta e nas suas palavras, do que é a ideia para o negócio. A sua sugestão entra só como sugestão, e a resposta diz qual é.
3. A URL do conteúdo original recebe o link como a pessoa escreveu. O nome da propriedade entra sem prefixo. Não deixe o link só na descrição.
4. A data da captura inclui a data e a hora do instante do cadastro. O campo é data com hora. Essa hora separa ideias cadastradas no mesmo dia. Não grave só o dia. Não invente uma hora diferente da do cadastro.
5. O status é em rascunho. Os status desta lista são em rascunho, em produção e transformado em conteúdo, com os nomes que o mapeamento dá.
6. A data prevista fica vazia, salvo se a pessoa deu a data.

Não invente data de postagem, perfil, hashtag, eixo narrativo nem nome do áudio.

### Passo 5

Mostre o título, o status, a data da captura e o link. Com uma referência, diga também o que não deu para ver ou ouvir nela. Na resposta, a data sai no formato da data com dia da semana e a hora, calculados a partir do instante do cadastro. A resposta não pede para nomear a habilidade.

## Problemas comuns

### Ideia que vira post

Se você criar a página na lista de posts, a ideia ganha data de postagem, formato e legenda que a pessoa não deu.

1. Cadastre na lista de ideias de conteúdo.
2. Deixe a lista de posts para o post que já tem data e hora de publicação.
3. Não escreva roteiro nem legenda nesta habilidade.

### Link só na descrição

Se você guardar a URL só na descrição, a mesma referência entra de novo.

1. Grave o link na URL do conteúdo original.
2. A descrição fica com a cena.
3. Antes de criar, busque o código do conteúdo que está nessa URL.

### Referência que vira só um código

Se você cadastrar a referência sem abrir o link, a ideia entra com o código do post no título e a descrição vazia, e ninguém lembra por que ela está na lista.

1. Abra a referência antes de criar a página.
2. Escreva no título a ideia, e na descrição a cena.
3. Sem conseguir abrir, registre isso na descrição e peça à pessoa uma captura ou uma frase.

### URL com prefixo

Se você prefixar o nome da propriedade ao criar a página, a chamada falha e a ideia não entra.

1. Use o nome da propriedade da URL do conteúdo original, sem prefixo.
2. O valor é o link, como a pessoa escreveu.
3. Se a chamada falhar por prefixo, repita sem o prefixo. Não crie outra página.

### Captura sem hora

Se você gravar só o dia, ideias cadastradas no mesmo dia ficam indistinguíveis.

1. Grave a data e a hora do instante do cadastro.
2. Marque o campo como data com hora.
3. Não invente uma hora diferente da do cadastro.

### Status de outra lista

Se você gravar o status de outra lista, como rascunho, planejado ou publicado de uma lista de posts, o status não é o desta lista.

1. Use em rascunho numa ideia nova.
2. Em produção e transformado em conteúdo só quando a pessoa disser essa etapa.
3. Não use o nome que uma view antiga mostra se ele não for um desses três.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### quero criar uma ideia de um Reel em que eu mostro os bastidores do ensaio, com esse áudio de fundo https://www.instagram.com/reels/audio/1234567890/

A ideia entrou na lista de ideias de conteúdo, com status em rascunho. O título resume o Reel dos bastidores do ensaio. A descrição guarda a cena e o áudio de fundo. A URL ficou na URL do conteúdo original. A data da captura inclui a hora do cadastro. A data prevista ficou vazia. Não criei página na lista de posts.

## Casos-limite

- A lista de ideias de conteúdo não está no workspace conectado: pare.
- O mesmo conteúdo já está numa ideia, ainda que com outro parâmetro de rastreio no link: mostre essa página e não crie outra.
- A ideia que existe tem só o link: ofereça completá-la, na mesma página.
- Um post da lista de posts já trata do assunto: cite-o e diga a diferença.
- Cena parecida com outro conteúdo: mostre a página e crie esta.
- A pessoa mandou só o link: leia a referência e proponha o título a partir dela.
- A referência não abriu: crie com o que a pessoa disse e diga que ela não foi lida.
- A pessoa não deu data prevista: o campo fica vazio.
- Várias ideias no mesmo dia: cada uma guarda a própria hora de captura.
- A pessoa não nomeou o áudio: não invente o nome. O link basta.
- O pedido é publicar, legendar ou agendar: pare nesta habilidade.

## Pegadinhas

- A lista de posts parece o lugar do Reel. Sem data e hora de publicação, o registro é ideia e fica na lista de ideias de conteúdo.
- Uma ideia com a mesma cena e outro conteúdo parece a mesma. O código do conteúdo no link separa as referências.
- O mesmo post com outro link parece outra referência. Só o parâmetro de rastreio mudou.
- O status em rascunho desta lista parece o rascunho da lista de posts. São listas diferentes.
- Uma view pode citar um status que o cadastro não aceita. A ideia nova entra em rascunho.
- O nome da propriedade parece precisar de prefixo na chamada. A URL do conteúdo original entra pelo nome do mapeamento, e o valor é o link.
- O dia da captura parece bastar. Várias ideias no mesmo dia só se separam pela hora.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
