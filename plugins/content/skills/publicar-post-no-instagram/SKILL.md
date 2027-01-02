---
name: publicar-post-no-instagram
description: Monta no site do Instagram um carrossel ou uma imagem única já aprovados, com mídias, legenda, colaboradores e texto alternativo, e publica depois do sim. Usada quando pedem para postar, subir ou publicar, mesmo sem dizer Instagram. NÃO serve para criar a arte ou a legenda, publicar Reel ou Story nem impulsionar.
compatibility: Precisa de internet e de um navegador em que a pessoa já entrou no perfil da marca.
metadata:
  author: jimmyandrade
  version: "0.4.1"
  related:
    - contornar-falha-de-ferramenta
    - criar-carrossel-do-instagram
    - criar-imagem-para-rede-social
    - escrever-legenda-do-post
    - escrever-texto-alternativo-da-foto
    - planejar-calendario-de-conteudo
    - usar-gerenciador-de-senhas
---

# Publicar post no Instagram

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Perfil que publica` é o nome de usuário do perfil da marca no Instagram. Vazio, use o perfil autor do registro do post.
"Perfil que publica": ""
```

## Instruções

As habilidades do plugin `connections` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta.

### Passo 1

Leia o post na lista de posts do projeto e confira o que já está aprovado: as mídias, na ordem de publicação, a legenda com as hashtags, os colaboradores e o texto alternativo de cada mídia. Mídia que só existe numa pasta do computador sobe antes ao registro. O que falta volta para `criar-carrossel-do-instagram` ou `escrever-legenda-do-post`. Não escreva nem corrija aqui.

Confira também se o post já saiu, na lista de posts e no perfil. Já no ar, não publique outro: mostre o link.

### Passo 2

O meio segue `contornar-falha-de-ferramenta`, do que gasta menos para o que gasta mais. No navegador, o site do Instagram basta: ele devolve texto, e o espelhamento do celular gasta uma imagem por passo.

Abra o perfil que publica e confira que ele mostra o botão de editar o perfil. Sem esse botão, a conta é outra: pare e diga qual está aberta. Uma tela de login segue `usar-gerenciador-de-senhas`.

Procure na aba um rascunho já aberto. Se houver, leia-o antes de mexer: ele pode ser de outra sessão ou da pessoa.

### Passo 3

```mermaid
flowchart LR
  A[Criar] --> B[Criar novo post] --> C[Cortar: Original] --> D[Editar] --> E[Legenda e colaboradores] --> F[Acessibilidade] --> G{Sim da pessoa?}
  G -->|sim| H[Compartilhar]
  G -->|não| I[Deixe o rascunho parado e diga]
```

Envie os arquivos direto à entrada de arquivo do diálogo. Não clique em "Selecionar do computador", que abre uma janela do sistema fora do seu alcance.

A ordem do post é a do envio. Se os arquivos passarem do limite da ferramenta, envie em partes, na ordem, pelo botão de mais da galeria de mídia, que tem uma entrada de arquivo própria. Se uma imagem ainda não couber, converta o PNG em JPEG de qualidade alta, a partir da arte original.

Em Cortar, escolha "Original" uma vez, que vale para todas. Passe por todas as mídias e confira a ordem e o corte, em imagem reduzida para gastar menos.

### Passo 4

Cole a legenda de uma vez, em vez de digitar: digitar abre sugestões a cada hashtag. Para trocar uma legenda que já está lá, selecione-a inteira antes de colar.

Depois de colar, clique numa área vazia do diálogo, para fechar a sugestão de hashtag, e só então leia a legenda de volta. Ela precisa ser igual à aprovada, caractere por caractere.

Acrescente cada colaborador pela busca e confira o nome de usuário antes de escolher. Localização, rótulo de IA, Threads e agendamento ficam como estão, a não ser que a pessoa peça. Diga a ela o que está ligado.

### Passo 5

O texto alternativo é o último campo a preencher, porque voltar uma etapa o apaga. Abra Acessibilidade e compare as miniaturas, uma a uma, com a ordem aprovada. Só depois preencha um texto por mídia, inclusive nos vídeos, e leia todos de volta.

### Passo 6

Publicar é ato público. Mostre à pessoa o perfil, as mídias na ordem, a legenda, os colaboradores e os textos alternativos, e diga o que o site não faz, como marcar produto. Só publique com o sim dela a esse conjunto. A aprovação da arte ou da legenda não é esse sim.

Antes de tocar em Compartilhar, confira de novo:

- [ ] O perfil é o que publica.
- [ ] As miniaturas estão na ordem, sem repetição.
- [ ] A legenda e os textos alternativos, lidos agora, são iguais aos aprovados.
- [ ] Os colaboradores são os aprovados.

Toque uma vez e espere o aviso de que o post foi compartilhado. Com vídeos, ele pode levar perto de um minuto. Sem o aviso, não toque de novo: procure o post no perfil antes.

### Passo 7

Feche o aviso, abra o post pela grade do perfil e compare com o aprovado: a ordem, o corte, a legenda e o texto alternativo de cada imagem, que a página do post traz. Uma diferença vai à pessoa antes de qualquer correção.

O colaborador recebe um convite, e o post mostra que ele ainda não aceitou. Avise a pessoa, porque só com o aceite o post aparece também no perfil dele.

Registre na lista de posts o link, a data, a hora e o status de publicado, como `planejar-calendario-de-conteudo` conta um post no ar. Anote em cada foto onde ela saiu, como `criar-imagem-para-rede-social` manda. Diga o que fica para o aplicativo, como marcar os produtos.

## Problemas comuns

### Slide repetido depois de voltar

Se você voltar a Cortar e avançar de novo, uma mídia pode aparecer duas vezes, no lugar de outra, e isso só se vê na última etapa.

1. Compare as miniaturas de Acessibilidade com a ordem aprovada.
2. Volte a Cortar, abra na galeria a mídia que está errada, feche a galeria e avance.
3. Compare de novo e preencha outra vez os textos alternativos.

### Hashtag trocada pela sugestão

Se você clicar em outro campo com a sugestão de hashtag aberta, o clique troca a última hashtag da legenda.

1. Cole a legenda outra vez, com a antiga selecionada.
2. Clique numa área vazia do diálogo.
3. Leia a legenda de volta antes de seguir.

### Dois cliques no mesmo ponto

Se você clicar duas vezes seguidas em Avançar, o segundo clique cai em Compartilhar, que fica no mesmo lugar, e o post sai sem o sim.

1. Dê um clique por etapa.
2. Leia o título da etapa antes do próximo clique.

### Uma mídia mudou com o rascunho montado

Se você descartar o rascunho por causa de uma mídia, perde a legenda e os colaboradores.

1. Volte a Cortar e abra a galeria de mídia.
2. Exclua só a mídia antiga, confirme e envie a nova pelo botão de mais. Ela entra no fim.
3. Arraste a miniatura dela, uma posição por vez, até o lugar certo. As outras mídias não precisam sair.
4. Confira a ordem e refaça os textos alternativos. A legenda continua lá.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### pode subir o carrossel que a gente aprovou?

Li o registro do post, conferi o perfil da Loja Exemplo e montei o rascunho com 10 mídias, a legenda igual à aprovada, um colaborador e os 10 textos alternativos. Parei antes de Compartilhar, mostrei o conjunto e perguntei se publicava. Avisei que o site não marca produto.

## Casos-limite

- Falta texto alternativo em uma mídia: não publique. O texto que falta sai por `escrever-texto-alternativo-da-foto`, do plugin `photos`, e volta para a pessoa aprovar.
- A pessoa prefere publicar pelo celular: entregue as mídias na ordem, a legenda e os textos alternativos prontos para copiar.
- A pessoa quer produto marcado desde o primeiro minuto: diga que o site não tem essa opção e sugira o aplicativo.
- O pedido é um Reel ou um story: esta habilidade não cobre. Diga isso.
- O post é uma imagem única: o caminho é o mesmo, mas só o carrossel já foi montado com ele. Confira cada etapa.

## Pegadinhas

- O campo de texto alternativo parece ter um nome fixo. O nome some quando o campo recebe texto, e quem procura por ele acha menos campos do que mídias.
- O vídeo parece não aceitar texto alternativo. No carrossel, ele tem o campo, como a imagem.
- O texto alternativo do vídeo parece ter se perdido depois de publicar. A página do post não o mostra, só o das imagens. O do primeiro slide aparece na grade do perfil.
- O corte parece respeitar a proporção do arquivo. O diálogo abre em quadrado e corta o texto da arte.
- A ferramenta de envio parece ler qualquer pasta. Ela pode recusar arquivo fora da pasta em que a sessão começou: copie as mídias para lá.
- A capa do vídeo parece escolhida. Ela é o primeiro quadro, então ele precisa ser igual à arte aprovada.

## Scripts disponíveis

- `scripts/instagram_post.js`: roda na página do Instagram, na etapa da legenda, e instala `instagramPost`. `pasteCaption` cola a legenda, `fillAltTexts` preenche os textos alternativos e `read` lê tudo de volta. Cada um diz o que ficou diferente. Ele não toca em botão nenhum, nem no de publicar.

1. No Passo 4, com o cursor na legenda, rode `pasteCaption`, clique na área vazia e rode `read`.
2. No Passo 5, com Acessibilidade aberta, rode `fillAltTexts`. Com `count-differs`, nada foi escrito: abra a seção ou confira o número de mídias.
3. No Passo 6, rode `read` antes de publicar. Sem o script, como no Notion, preencha pela tela e leia de volta do mesmo jeito.
