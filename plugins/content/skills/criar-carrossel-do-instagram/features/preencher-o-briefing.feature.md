# Funcionalidade: Preencher o briefing do carrossel

## Regra: cada informação tem um lugar só

### Exemplo: Hashtags e eixo narrativo

- Dado que o registro do formato pede 5 hashtags
- E a legenda está pronta
- Quando a habilidade preenche a página do carrossel
- Então a propriedade de hashtags tem as 5 que o registro pede
- E o eixo narrativo fica na propriedade dele
- Mas nenhum dos dois aparece na legenda nem no conteúdo

### Exemplo: A quantidade de hashtags muda no registro

- Dado que alguém mudou a quantidade ideal no registro do formato
- Quando a habilidade preenche a página do carrossel
- Então ela usa a quantidade nova
- Mas ninguém precisa mudar a habilidade

### Exemplo: Carrossel em collab

- Dado que duas contas assinam o carrossel
- Quando a habilidade preenche o perfil social autor
- Então ele tem só o perfil que publica
- E a outra conta fica nas collabs

## Regra: o que é da pessoa fica com ela

### Exemplo: Legenda redigida por humanos vazia

- Dado que a legenda redigida por humanos está vazia
- Quando a habilidade sugere uma legenda
- Então a sugestão vai na legenda revisada pela IA
- E a legenda redigida por humanos continua vazia

### Exemplo: Sem data

- Dado que a pessoa não deu a data nem a hora da postagem
- Quando a habilidade vai gravar a página
- Então ela pergunta a data e a hora
- Mas não inventa nenhuma

### Exemplo: Página com callout de instruções

- Dado que a página abre com um callout de instruções para a IA
- Quando a habilidade atualiza o conteúdo
- Então o callout continua no lugar
- E o conteúdo novo fica abaixo dele
