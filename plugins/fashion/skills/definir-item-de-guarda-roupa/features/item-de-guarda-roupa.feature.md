# Funcionalidade: Definir item de guarda-roupa

O guarda-roupa guarda o que cada pessoa tem para vestir, da marca ou de outra.

## Regra: o item de outra marca não é produto

### Exemplo: Regata de outra marca usada numa foto

- Dado que a pessoa diz que a regata da foto é dela e de outra marca
- Quando a habilidade cadastra o item
- Então ele entra no guarda-roupa da pessoa, ligado à marca dela no banco de marcas
- E não fica ligado a nenhuma unidade nem a um produto

## Regra: o item da marca aponta a unidade

### Exemplo: Colar da marca sem unidade cadastrada

- Dado que o colar é da marca do projeto e não tem unidade no banco de unidades
- Quando a habilidade cadastra o item
- Então ela diz qual unidade ou produto falta
- E não cria nenhum dos dois

### Exemplo: Jaqueta de acervo

- Dado que a jaqueta é uma unidade da marca com a situação de acervo
- Quando a habilidade cadastra o item
- Então o item fica ligado à unidade
- E o produto se lê da unidade

## Regra: tipo, cor e foto reaproveitam os bancos do projeto

### Exemplo: Regata preta

- Dado que o projeto tem banco de tipos de produto e banco de cores
- Quando a habilidade cadastra uma regata preta
- Então o tipo e a cor apontam esses bancos
- E a foto aponta uma mídia bruta

## Regra: a imagem não confirma a marca

### Exemplo: Marca que só aparece na foto

- Dado que só a imagem sugere a marca de um sapato
- Quando a habilidade cadastra o item
- Então a marca fica vazia
- E a resposta pergunta qual é

## Regra: a consulta não altera

### Exemplo: Lista do que uma pessoa tem

- Dado um pedido da lista de sapatos de uma pessoa
- Quando a habilidade consulta o guarda-roupa
- Então ela lista cada item com o link e diz quais são da marca
- E não altera nenhum registro

## Regra: o banco não é criado pela habilidade

### Exemplo: Projeto sem o banco de itens

- Dado que o projeto não tem o banco de itens de guarda-roupa
- Quando a pessoa pede o cadastro de um item
- Então a habilidade diz que o banco falta e mostra os campos
- E não grava o item em outro banco

## Regra: a descrição sugerida vira valor de propriedade

### Exemplo: Gola e cavas de outra cor

- Dado que o aplicativo sugere "regata preta com gola e cavas brancas"
- E que um vídeo da peça confirma as duas cores
- Quando a habilidade atualiza o item
- Então o campo de cor aponta o preto e o branco
- E o item fica ligado às linhas "gola branca" e "cava branca" do banco de cores por parte

### Exemplo: Acabamentos de cores diferentes

- Dado que a peça tem a gola branca e as cavas vermelhas
- Quando a habilidade cadastra o item
- Então ele fica ligado a "gola branca" e a "cava vermelha"
- E cada parte mantém a própria cor

### Exemplo: Projeto sem o banco de cores por parte

- Dado que o projeto não tem onde guardar a cor de cada parte
- Quando a habilidade encontra uma gola de outra cor
- Então ela procura um banco que já sirva
- E propõe a estrutura e espera o sim antes de criá-la
