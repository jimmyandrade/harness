# Funcionalidade: Registrar o anúncio em propriedades

## Regra: cada dado tem a propriedade dele

### Exemplo: Anúncio publicado

- Dado que a pessoa publicou o anúncio
- E que o projeto tem uma lista de anúncios
- Quando a habilidade registra o anúncio
- Então ela lê as propriedades e as descrições da lista antes de gravar
- E grava o local, o raio e os outros detalhes do público em propriedades separadas
- E grava o nome da campanha, do conjunto e do anúncio como estão na plataforma
- Mas não escreve esses dados no corpo da página

### Exemplo: A lista não tem a propriedade

- Dado que um dado do anúncio não tem propriedade na lista
- Quando a habilidade registra o anúncio
- Então ela diz o dado na resposta e sugere criar a propriedade
- Mas não cria a propriedade nem escreve no corpo

### Exemplo: Rascunho

- Dado que o anúncio ainda não foi publicado
- Quando a habilidade termina a montagem
- Então ela não registra a linha

## Regra: o resultado é medição

### Exemplo: Fim do anúncio

- Dado que o anúncio terminou
- Quando a habilidade lê o gasto e as impressões
- Então ela grava uma medição por métrica, ligada ao anúncio
- E escreve em o que aprendemos o que repetir ou mudar
- Mas não repete os números nesse texto
