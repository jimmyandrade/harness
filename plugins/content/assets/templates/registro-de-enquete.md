---
name: registro-de-enquete
description: Formato do registro de uma enquete publicada, com o que vai no post, em cada opção e em cada voto, e onde fica o resultado.
metadata:
  version: "0.2.0"
---

## Contexto

Use este modelo para gravar ou revisar uma enquete. A habilidade `registrar-enquete` lê a parte do post e da opção, e `coletar-interacoes-do-instagram`, a do voto. Os nomes das propriedades vêm do mapeamento de dados do projeto.

## Formato

No post:

- Opções de enquete: <relação com cada opção, preenchida pelo outro lado>
- Orientações: <só briefing, notas internas e diretrizes, nunca o resultado>

Em cada opção, uma página:

- Título: <o texto da opção, exatamente como foi publicado>
- Texto combinado: <só quando a opção saiu com erro: o que ela queria dizer, com a nota do erro. Sem propriedade para isso, vai no corpo da página>
- Conteúdos: <relação com cada post em que a opção apareceu>
- Votos: <relação com cada voto, preenchida pelo outro lado>
- Total de votos: <calculado a partir dos votos, sem preencher à mão>

Em cada voto, uma linha no banco de interações:

- Tipo de interação: <o item de voto em enquete>
- Opção de enquete: <relação com a opção escolhida>
- Conteúdo: <o post em que a pessoa votou>
- Perfil que interagiu: <o perfil de quem votou>
- Posição na lista: <o número do voto na opção, a partir de 1, sem repetir>
- Conteúdo bruto: <o texto da opção, como foi publicado>

## Estilo

O texto da opção é cópia: maiúsculas, minúsculas, acentos, emojis, pontuação e espaços ficam como saíram. "trabalhando 💻" não vira "Trabalhando 💻". A opção não leva cidade nem perfil no título, porque o post já os separa.
