# Funcionalidade: Guardar o motivo de deixar de seguir

A pessoa decide quem deixa de seguir. O perfil guarda a data e o motivo, para ela avaliar depois se segue de novo.

## Regra: A data e o motivo ficam no perfil

### Exemplo: A pessoa diz o motivo

- Dado que existe a propriedade do motivo na lista de perfis sociais
- E que a pessoa diz que deixou de seguir perfilexemplo porque o perfil só posta sorteio
- Quando a skill registra a mudança
- Então o perfil recebe a data em que a pessoa parou de seguir
- E a propriedade do motivo recebe a data, a conta e o porquê nas palavras da pessoa

### Exemplo: A pessoa não diz o motivo

- Dado que a pessoa diz só que deixou de seguir perfilexemplo
- Quando a skill registra a mudança
- Então o perfil recebe a data em que a pessoa parou de seguir
- E a skill pergunta o motivo numa linha
- E não deduz o motivo

### Exemplo: A lista não tem a propriedade do motivo

- Dado que a lista de perfis sociais não tem a propriedade do motivo
- Quando a pessoa conta por que deixou de seguir um perfil
- Então a skill propõe criar a propriedade e espera o sim
- E grava o motivo num comentário datado enquanto a propriedade não existe

## Regra: A decisão na rede é da pessoa

### Exemplo: A pessoa pede para a skill deixar de seguir

- Dado que a pessoa pede para deixar de seguir perfilexemplo por ela
- Quando a skill recebe o pedido
- Então a skill não muda nada na rede
- E diz que registra a data e o motivo depois que a pessoa deixar de seguir

## Regra: O motivo ajuda a avaliar se a pessoa segue de novo

### Exemplo: A pessoa volta a seguir

- Dado que perfilexemplo tem a data em que a pessoa parou de seguir e o motivo
- Quando a pessoa diz que voltou a seguir o perfil
- Então o perfil recebe a data em que ela passou a seguir
- E a data em que ela parou de seguir fica vazia
- E o motivo antigo continua na propriedade, com a volta e a data abaixo dele

### Exemplo: A pessoa pede a lista para avaliar

- Dado que há perfis com a data em que a pessoa parou de seguir
- E que um deles está marcado para não contatar
- Quando a pessoa pede para avaliar quem seguir de novo
- Então a skill lista os perfis com o motivo ao lado
- E diz quais estão sem motivo
- E não apresenta como candidato o perfil marcado para não contatar
