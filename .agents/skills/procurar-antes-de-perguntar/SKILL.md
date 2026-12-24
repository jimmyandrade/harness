---
name: procurar-antes-de-perguntar
description: Use essa habilidade sempre que for perguntar à pessoa um fato, uma confirmação ou onde está algo, quando outra habilidade precisar de um banco, lista ou campo que o projeto não define, antes de fazer uma tarefa à mão, ou antes de repetir num comentário uma lista da tarefa, mesmo sem dizer procurar. NÃO use para ler ou gravar registros, achar um registro dentro de um banco nem criar o banco sem o sim.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.3"
  aliases:
    - procurar-banco-de-dados
  related:
    - evoluir-habilidade
    - identificar-duplicata
    - procurar-tarefa
---

# Procurar antes de perguntar

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Execute as consultas e verificações permitidas que o pedido exige, sem pedir uma confirmação que a pessoa já deu. Escolha o caminho pelo que falta.

```mermaid
flowchart LR
  A{O que falta?} -->|um fato do negócio ou uma resposta| F[Passo 2]
  A -->|um banco, uma lista ou um campo que o projeto não define| B[Passos 3 e 4]
  A -->|outro objeto, como uma página ou um registro| O[Passo 5]
  A -->|a habilidade da tarefa| H[Passo 6]
```

### Passo 2

Antes de perguntar à pessoa um fato do negócio, como um dado de cadastro, procure nas fontes conectadas, como o registro da empresa ou da pessoa. Com conhecimento, e-mail ou navegador conectado, busque neles: a tarefa e a página do assunto, a mensagem, a conta aberta da pessoa. O fato do negócio vai para o sistema de conhecimento, nunca para a memória do projeto.

Oferecer conferir também é perguntar. O que uma leitura ao seu alcance responde, como se uma entrada ainda existe e o que ela tem dentro, você confere antes de responder, e a resposta diz o que viu. Só diga que não verificou o que nenhuma fonte ao seu alcance mostra, e diga o que tentou.

O mesmo vale para o texto que você vai publicar, como um comentário numa tarefa: "vale conferir" dentro dele devolve a conferência a quem lê.
Uma lista que a tarefa traz, como os componentes do escopo, é uma afirmação, não uma fonte pronta.
Confira cada item no código do estado atual da branch base e, quando um deles diverge, veja se a tarefa ficou desatualizada ou se a lista já nasceu errada, pelo histórico do arquivo e pela data da tarefa.
Só então comente, com o que viu em cada item e o que nenhuma fonte ao seu alcance mostrou.
Pergunte só quando o dado faltar nessas fontes ou quando faltar uma decisão humana que mude a ação. Uma pergunta pede análise, não execução: em "vale avisar?", entregue o texto, sem enviar.

### Passo 3

Para um banco, quem chamou diz o nome do parâmetro vazio, para que serve o banco e as propriedades que ele precisa ter. Sem isso, peça a quem chamou. Se o parâmetro ou o mapeamento de dados do projeto já definem o banco, ele vale: não procure. Uma lista, como a de uma ferramenta que não a chama de banco, segue o mesmo caminho.

Procure só entre bancos, pelo nome do parâmetro e por sinônimos curtos, primeiro entre os ativos. Não varra o conteúdo das páginas nem o workspace inteiro: essa busca gasta mais créditos. Leia a estrutura de cada candidato e compare com as propriedades pedidas: o nome parecido não basta, e um banco sem as propriedades essenciais fica fora. Não use o banco de outro workspace.

### Passo 4

```mermaid
flowchart LR
  Q{Quantos bancos servem?} -->|um| U[Use e diga qual, com o link]
  Q -->|mais de um| C[Mostre e peça a escolha]
  Q -->|nenhum ativo| T[Procure na lixeira e nos arquivados]
  T -->|achou| R[Mostre e pergunte se restaura]
  T -->|nada| N[Peça o banco ou sugira criá-lo]
```

Um só: devolva-o com o link e diga qual usou. Mais de um de nome igual ou parecido: mostre cada um, com o nome, o link e as propriedades, e peça a escolha. Nenhum ativo: procure pelo mesmo nome na lixeira e entre os arquivados, como no Passo 5. Se a ferramenta não alcança esses lugares, pergunte se o banco foi arquivado ou apagado. Nada, nem ali: peça que a pessoa informe o banco e sugira criá-lo, com o nome e as propriedades esperadas, sem criar antes do sim.

Um campo dentro do banco segue o mesmo caminho: um só do tipo esperado, devolva; mais de um, peça a escolha; nenhum, sugira criar o campo, sem criar antes do sim. Devolva a quem chamou o banco ou o campo, com o link, e diga o valor para a pessoa poder fixá-lo nas instruções do projeto. Não o grave sozinha.

### Passo 5

A primeira busca de um objeto, como uma página ou um registro, deixa de fora a lixeira e os itens arquivados. Sem resultado, proponha à pessoa uma segunda busca na lixeira e nos arquivados antes de dizer que o objeto não existe: alguém pode tê-lo apagado ou arquivado sem avisar. Mostre o objeto achado ali, com o link e onde está, e não o restaure nem o use sem o pedido da pessoa.

Pedir à pessoa o link de uma página, como a da oportunidade, da empresa ou da pessoa, é perguntar onde está algo. Antes, busque no sistema de conhecimento pelo nome do assunto, da oportunidade, da empresa e da pessoa que a conversa ou a tarefa já citam, e leia o resultado. Achada, use-a e diga o link; várias candidatas, mostre cada uma e peça a escolha. Só peça o link depois da busca sem resultado, dizendo o que buscou.

### Passo 6

Uma tarefa que uma habilidade cobre, como cadastrar uma pessoa, passa por ela antes de gravar um arquivo: à mão, ela pula as fontes e os campos que a habilidade exige.

Resolva a referência da habilidade seguinte no catálogo conectado, quando as regras do ambiente permitirem. A ausência na lista inicial da sessão não prova que ela não existe. Não peça à pessoa uma referência que já está na conversa.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Pergunta que a fonte responde

Se você perguntar à pessoa um dado que está no cadastro, ela procura por você e perde a confiança no resto.

1. Procure nas fontes conectadas.
2. Pergunte só o que faltar ali.

### Lista da tarefa usada sem conferir

Se você publicar num comentário a lista que a tarefa traz, e deixar "vale conferir" para o item que diverge do código, a pessoa que lê refaz a conferência e a tarefa ganha um comentário que ela não consegue usar.

1. Confira cada item da lista no código do estado atual da branch base.
2. Veja, pelo histórico do arquivo e pela data da tarefa, se a divergência vem de uma tarefa desatualizada ou de uma lista errada desde o começo.
3. Comente só depois, com o que viu em cada item e com o que nenhuma fonte ao seu alcance mostrou.

### Busca no workspace inteiro

Se você varrer o conteúdo do workspace atrás de um banco, a busca gasta créditos e traz páginas no lugar de bancos.

1. Busque só entre bancos, pelo nome.
2. Use poucos sinônimos curtos.

### Nome parecido aceito

Se você devolver um banco só porque o nome lembra o pedido, a escrita cai num banco que não tem as propriedades.

1. Leia a estrutura de cada candidato.
2. Descarte o que não tem as propriedades essenciais.

### Link pedido sem buscar a página

Se você pedir à pessoa o link de uma página que o sistema de conhecimento já tem, ela a procura por você, e o registro atrasa.

1. Busque pelo nome do assunto, da oportunidade, da empresa e da pessoa que a conversa já citou.
2. Achada, use-a e diga o link. Várias, mostre e peça a escolha.
3. Só peça o link se a busca não achou, dizendo o que buscou.

### Objeto dado como inexistente

Se você disser que o objeto não existe depois da primeira busca, um item apagado ou arquivado por engano fica perdido, e alguém cria um repetido.

1. Procure, ou proponha procurar, na lixeira e nos arquivados.
2. Restaure só com o sim.

### Criação sem o sim

Se você criar o banco ou o campo quando nada serve, o workspace ganha uma estrutura que ninguém pediu.

1. Sugira a criação, com o nome e as propriedades.
2. Espere o sim.

### Tarefa feita à mão

Se você gravar à mão o que uma habilidade faz, o registro sai sem os campos e as fontes que ela exige.

1. Procure a habilidade no catálogo.
2. Siga-a antes de gravar.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### qual é o CNPJ da loja?

Li o registro da empresa no sistema de conhecimento e respondi com o número e o link do registro, sem perguntar.

### vale avisar o fornecedor do atraso?

Disse que sim e por quê, e entreguei o texto pronto, com o destino. Não enviei, porque a pergunta pedia análise.

### Há dois bancos de tecidos no workspace

Mostrei os dois, com o link e as propriedades de cada um, e pedi que a pessoa escolhesse. Não escolhi sozinha.

### O banco de tecidos não está entre os ativos

Achei um banco com esse nome na lixeira, com as propriedades certas. Mostrei o link, disse que pode ter sido apagado por engano e perguntei se a pessoa o restaura.

## Casos-limite

- A fonte conectada não tem o dado: pergunte, dizendo onde procurou.
- A decisão é da pessoa, como escolher entre duas opções: pergunte, mesmo com as fontes completas.
- Não há workspace conectado: diga isso e peça o banco à pessoa.
- Um banco ativo e outro igual na lixeira: use o ativo e não procure na lixeira.
- Quem chamou não disse as propriedades esperadas: peça antes de comparar.
- A habilidade não está na lista da sessão: procure no catálogo antes de dizer que não existe.

## Pegadinhas

- Perguntar parece mais rápido que procurar. A pessoa responde o que a fonte já dizia, e a próxima pergunta repete o custo.
- O banco achado parece o certo pelo nome. Só as propriedades dizem.
- A falta de um objeto ativo parece provar que ele não existe. Ele pode estar na lixeira ou arquivado por engano.
- O valor achado parece poder ser gravado para a próxima vez. Quem fixa o parâmetro é a pessoa.
- A lista inicial de habilidades parece completa. Ela pode não trazer uma habilidade que o catálogo tem.
- Pedir o link da página parece mais seguro que buscar. A página costuma estar no sistema de conhecimento, e a busca pelo nome do assunto a acha.
- Uma pergunta como "vale avisar?" parece pedir o envio. Ela pede a análise e o texto.
- A lista que uma tarefa traz parece uma fonte conferida. Ela é a afirmação de quem escreveu a tarefa, em outra data: leia cada item no código antes de repeti-la num comentário.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
