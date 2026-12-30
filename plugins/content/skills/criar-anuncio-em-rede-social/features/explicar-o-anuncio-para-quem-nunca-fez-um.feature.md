# Funcionalidade: Explicar o anúncio para quem nunca fez um

## Regra: o nome mostra de qual post é o anúncio

### Exemplo: Conjunto com o nome automático

- Dado que a habilidade montou um rascunho
- E que o conjunto ficou com o nome automático da plataforma
- Quando ela confere o formulário
- Então ela põe o ID do post entre colchetes no começo do nome da campanha, do conjunto e do anúncio
- E completa com o post, o objetivo e as datas

### Exemplo: Post sem ID

- Dado que o post não tem página no banco de conteúdos
- Quando a habilidade monta o nome
- Então ela usa a data de publicação e diz que falta o ID
- Mas não inventa um número

### Exemplo: Anúncio antigo com nome ruim

- Dado que um anúncio já publicado tem o nome automático
- Quando a pessoa pergunta de qual post ele é
- Então a habilidade diz qual é o post e propõe o nome novo
- Mas não troca o nome sem o sim da pessoa

## Regra: a pessoa sabe se precisa tocar no botão

### Exemplo: Botão com número depois de publicar

- Dado que a pessoa já publicou o anúncio novo
- E que o botão "Conferir e publicar" mostra o número 1
- Quando ela pergunta se precisa tocar nele
- Então a habilidade lê de qual anúncio é a edição pendente
- E começa a resposta dizendo que não precisa
- Mas não publica nem descarta a edição

## Regra: o gasto vem com o anúncio e a explicação

### Exemplo: Números diferentes na mesma noite

- Dado que a pessoa viu um gasto e a tela mostra alguns centavos de diferença
- Quando ela pede para confirmar
- Então a habilidade diz de qual anúncio é o gasto, os dois números e a hora da leitura
- E explica que a plataforma ainda está fechando o valor
