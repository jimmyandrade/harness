# Funcionalidade: Publicar no Instagram um post já aprovado

## Regra: nada sai sem o sim ao conjunto montado

### Exemplo: Arte aprovada sem sim para publicar

- Dado que a pessoa aprovou a arte e a legenda
- E que o rascunho está montado
- Quando a habilidade chega ao botão de publicar
- Então ela mostra o perfil, as mídias, a legenda, os colaboradores e os textos alternativos
- E espera o sim da pessoa
- Mas não toca no botão

### Exemplo: Botão sem resposta

- Dado que a habilidade tocou no botão uma vez depois do sim
- Quando a tela não muda
- Então ela procura o post no perfil
- Mas não toca de novo

## Regra: toda mídia sai com o texto alternativo aprovado

### Exemplo: Falta um texto

- Dado que uma das mídias não tem texto alternativo aprovado
- Quando a habilidade confere o registro do post
- Então ela leva o que falta para a pessoa aprovar
- Mas não publica

### Exemplo: Voltar uma etapa

- Dado que os textos alternativos já estavam preenchidos
- Quando a habilidade volta para trocar uma mídia
- Então ela compara as miniaturas com a ordem aprovada
- E preenche de novo todos os textos alternativos

## Regra: a legenda publicada é a aprovada

### Exemplo: Sugestão troca a hashtag

- Dado que a sugestão de hashtag trocou a última palavra da legenda
- Quando a habilidade lê a legenda de volta
- Então ela cola a legenda aprovada outra vez
- E fecha a sugestão antes de seguir
