---
name: procurar-fonte-de-dados
description: Acha o banco, a lista ou o campo que o projeto não define, e procura na lixeira o que sumiu. Usada quando outra habilidade precisa de um banco ou campo sem valor nos parâmetros, ou quando a busca de uma página ou registro não acha nada, mesmo sem dizer procurar. Não serve para ler ou gravar registros nem criar o banco sem o sim.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  aliases:
    - procurar-antes-de-perguntar
    - procurar-banco-de-dados
  related:
    - definir-fonte-de-dados
    - evoluir-habilidade
    - identificar-duplicata
---

# Procurar fonte de dados

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Para um banco, quem chamou diz o nome do parâmetro vazio, para que serve o banco e as propriedades que ele precisa ter. Sem isso, peça a quem chamou. Se o parâmetro ou o mapeamento de dados do projeto já definem o banco, ele vale: não procure. Uma lista, como a de uma ferramenta que não a chama de banco, segue o mesmo caminho.

Procure só entre bancos, pelo nome do parâmetro e por sinônimos curtos, primeiro entre os ativos. Não varra o conteúdo das páginas nem o workspace inteiro: essa busca gasta mais créditos. Leia a estrutura de cada candidato e compare com as propriedades pedidas: o nome parecido não basta, e um banco sem as propriedades essenciais fica fora. Não use o banco de outro workspace.

### Passo 2

```mermaid
flowchart LR
  Q{Quantos bancos servem?} -->|um| U[Use e diga qual, com o link]
  Q -->|mais de um| C[Mostre e peça a escolha]
  Q -->|nenhum ativo| T[Procure na lixeira e nos arquivados]
  T -->|achou| R[Mostre e pergunte se restaura]
  T -->|nada| N[Peça o banco ou sugira criá-lo]
```

Um só: devolva-o com o link e diga qual usou. Mais de um de nome igual ou parecido: mostre cada um, com o nome, o link e as propriedades, e peça a escolha. Nenhum ativo: procure pelo mesmo nome na lixeira e entre os arquivados, como no Passo 3. Se a ferramenta não alcança esses lugares, pergunte se o banco foi arquivado ou apagado. Nada, nem ali: peça que a pessoa informe o banco e sugira criá-lo, com o nome e as propriedades esperadas, sem criar antes do sim. Com o sim, siga `definir-fonte-de-dados`.

Um campo dentro do banco segue o mesmo caminho: um só do tipo esperado, devolva; mais de um, peça a escolha; nenhum, sugira criar o campo, sem criar antes do sim. Devolva a quem chamou o banco ou o campo, com o link, e diga o valor para a pessoa poder fixá-lo nas instruções do projeto. Não o grave sozinha.

### Passo 3

A primeira busca de um objeto, como uma página ou um registro, deixa de fora a lixeira e os itens arquivados. Sem resultado, proponha à pessoa uma segunda busca na lixeira e nos arquivados antes de dizer que o objeto não existe: alguém pode tê-lo apagado ou arquivado sem avisar. Mostre o objeto achado ali, com o link e onde está, e não o restaure nem o use sem o pedido da pessoa.

### Passo 4

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Busca no workspace inteiro

Se você varrer o conteúdo do workspace atrás de um banco, a busca gasta créditos e traz páginas no lugar de bancos.

1. Busque só entre bancos, pelo nome.
2. Use poucos sinônimos curtos.

### Nome parecido aceito

Se você devolver um banco só porque o nome lembra o pedido, a escrita cai num banco que não tem as propriedades.

1. Leia a estrutura de cada candidato.
2. Descarte o que não tem as propriedades essenciais.

### Objeto dado como inexistente

Se você disser que o objeto não existe depois da primeira busca, um item apagado ou arquivado por engano fica perdido, e alguém cria um repetido.

1. Procure, ou proponha procurar, na lixeira e nos arquivados.
2. Restaure só com o sim.

### Criação sem o sim

Se você criar o banco ou o campo quando nada serve, o workspace ganha uma estrutura que ninguém pediu.

1. Sugira a criação, com o nome e as propriedades.
2. Espere o sim.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Há dois bancos de tecidos no workspace

Mostrei os dois, com o link e as propriedades de cada um, e pedi que a pessoa escolhesse. Não escolhi sozinha.

### O banco de tecidos não está entre os ativos

Achei um banco com esse nome na lixeira, com as propriedades certas. Mostrei o link, disse que pode ter sido apagado por engano e perguntei se a pessoa o restaura.

## Casos-limite

- Não há workspace conectado: diga isso e peça o banco à pessoa.
- Um banco ativo e outro igual na lixeira: use o ativo e não procure na lixeira.
- Quem chamou não disse as propriedades esperadas: peça antes de comparar.
- O que falta é um registro dentro de um banco conhecido: a busca é da habilidade daquele registro. Use só o Passo 3 quando ela não achar nada.

## Pegadinhas

- O banco achado parece o certo pelo nome. Só as propriedades dizem.
- A falta de um objeto ativo parece provar que ele não existe. Ele pode estar na lixeira ou arquivado por engano.
- O valor achado parece poder ser gravado para a próxima vez. Quem fixa o parâmetro é a pessoa.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
