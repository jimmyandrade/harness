# Funcionalidade: Não deixar rascunho de anúncio sobrando

## Regra: todo rascunho termina publicado ou descartado

### Exemplo: Sobrou o rascunho de um anúncio encerrado

- Dado que a lista mostra uma edição não publicada de um anúncio que já acabou
- Quando a habilidade confere a conta
- Então ela compara a edição com a versão que foi ao ar e diz o que muda
- E recomenda o descarte, avisando que não tem volta
- Mas não descarta sem o sim da pessoa

### Exemplo: A pessoa disse sim ao descarte

- Dado que a pessoa disse sim ao descarte daquele rascunho
- Quando a habilidade descarta
- Então ela confere que o número sumiu do botão
- E que o anúncio no ar continua igual

### Exemplo: Rascunho de outra pessoa

- Dado que o rascunho nunca foi publicado e pode ser de outra pessoa da conta
- Quando a habilidade o encontra
- Então ela pergunta de quem é
- Mas não propõe o descarte antes da resposta

## Regra: a mudança dita é a mudança vista

### Exemplo: O rótulo não diz o que mudou

- Dado que a tela marca o rascunho só como "Criativo"
- Quando a pessoa pergunta o que mudou
- Então a habilidade compara campo por campo antes de responder
