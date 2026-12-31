---
name: carrossel-do-instagram
description: Briefing do carrossel do Instagram, com cada propriedade a preencher na lista de posts e o conteúdo de cada slide.
metadata:
  version: "0.1.1"
  aliases:
    - carrossel
---

## Contexto

Este briefing traz as informações que compõem um carrossel do Instagram. A IA do Claude, a do Notion e a habilidade `criar-carrossel-do-instagram` o usam para criar ou atualizar a página do carrossel na lista de posts.

## Formato

### Propriedades

#### Assunto

<resumo curto, só para achar o carrossel com facilidade>

#### Legenda revisada pela IA

<legenda sugerida pela IA, a partir do que ela sabe>

<contagem: N de M caracteres>

#### Legenda redigida por humanos

Fica intacta, mesmo vazia. Só uma pessoa escreve aqui.

#### Data e hora da postagem

<obrigatória: a data e a hora que a pessoa deu>

#### Hashtags

<uma por linha, na quantidade ideal do registro do formato>

<contagem: N de M>

#### Perfil social autor

<exatamente 1 perfil da lista de perfis sociais, o que assina e publica o carrossel>

#### Eixo narrativo

<ao menos um eixo da lista de eixos>

#### Créditos e collabs

<quem fez as fotos, os vídeos ou a arte, e quem entra como collab>

#### Texto alternativo

<um texto por slide, aprovado pela pessoa>

### Conteúdo

#### Slide <n>: <função do slide>

- Texto na arte: <texto exato>
- Imagem ou vídeo: <o que aparece, com o arquivo ou a foto do acervo>

## Estilo

- Cada propriedade é preenchida no campo dela. O conteúdo não repete a legenda, as hashtags nem o eixo narrativo.
- A legenda não leva hashtag nem o nome do eixo narrativo.
- Collab não entra em Perfil social autor.
- Os callouts com instruções para a IA continuam na página. Escreva abaixo deles.
- Data que a pessoa não deu é perguntada, nunca inventada.
- Se as imagens ainda não existem, crie com `criar-imagem-para-rede-social`. Os arquivos vão na propriedade de mídias, não no conteúdo.
