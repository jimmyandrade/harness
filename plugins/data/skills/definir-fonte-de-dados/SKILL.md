---
name: definir-fonte-de-dados
description: Descreve uma fonte de dados do negócio com JSON Schema e o mapeamento do Notion, marca o campo legado e cria o banco novo no lugar certo. Usada quando um banco, uma lista, um campo ou uma fórmula entra, muda ou sai do projeto, mesmo sem dizer schema. NÃO serve para procurar um banco que já existe, ler ou gravar registros, nem escrever o nome ou a descrição do schema.
metadata:
  author: jimmyandrade
  version: "0.9.0"
  related:
    - descrever-habilidade-ou-schema
    - procurar-fonte-de-dados
    - consultar-vocabulario
---

# Definir fonte de dados

## Parâmetros de configuração

Esta habilidade não tem parâmetros.

## Instruções

As habilidades do plugin `skill-authoring` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Descreva a fonte com JSON Schema e um mapeamento do Notion separado, como decide a ADR 0001. O schema usa nomes lógicos e fica igual de um negócio para outro. O mapeamento liga cada nome lógico à lista e às propriedades daquele negócio. O nome e a descrição do schema seguem `descrever-habilidade-ou-schema`.

O schema e o mapeamento de uma fonte do negócio ficam no harness de negócio, nunca no core. Não escreva schema para um banco que o workspace conectado não lê, nem invente os campos dele. Para achar um banco que já existe, siga `procurar-fonte-de-dados`.

### Passo 2

Uma skill do core que lê a fonte fala de conceitos, como o título da edição ou o grupo de uma edição, e lê os nomes no mapeamento.

```mermaid
flowchart LR
  A{O conceito falta no mapeamento?} -->|não| B[Grave com o nome do mapeamento]
  A -->|sim, e sem ele o registro não existe| C[Pare antes de escrever e diga qual falta]
  A -->|sim, e ele é opcional| D[Liste no fim, com a sugestão de criar a propriedade]
```

A skill nunca cria o schema nem escreve no corpo da página o valor que não tem propriedade.

### Passo 3

Um campo legado leva `"deprecated": true` no schema, e a chave dele no mapeamento começa com `legacy_`. Quando outro campo o substitui, `"x-replaced-by"` traz a chave do campo novo, ou `<schema>.<chave>` quando ele fica em outra fonte.

Quando ainda há dado a levar, `"x-migration"` diz `pending`, `blocked` ou `done`, e com `blocked` a descrição diz o motivo. Campo legado sem dado a levar não tem `x-migration`.

Nenhuma skill grava dado novo num campo `deprecated`: o dado vai para o campo de `x-replaced-by`. Apagar o campo legado na fonte, mesmo com `done`, espera o sim da pessoa.

### Passo 4

Um banco novo no Notion fica direto no espaço de equipe, sem página que o agrupe. Se a ferramenta só cria banco dentro de uma página, crie-o privado no workspace e peça à pessoa que o mova para o espaço de equipe.

Mande o link do banco assim que ele existir, com o nome dele como texto clicável. Repita o link em toda resposta que cita o banco, e sempre junto do pedido de mover: um banco privado não aparece onde a pessoa procura. Um quadro de pergunta ou um botão não deixa clicar, então o link também vai no texto da resposta.

### Passo 5

O nome de uma propriedade nova diz de que valor se trata, sem depender da descrição: "Data de envio da resposta", e não "Data". Cada propriedade guarda um significado só. Se o valor muda de sentido conforme o tipo do registro, são duas propriedades.

Mostre os nomes propostos à pessoa antes de criar. Renomear mantém os valores, e o mapeamento muda junto.

### Passo 6

A fórmula de um banco, nova ou corrigida, vai inteira na resposta, num bloco de código pronto para colar no lugar da atual, e nunca só o trecho que mudou.

Dê nome com `lets` a cada propriedade ou conta que a fórmula usa mais de uma vez, e escreva o corpo com esses nomes.

Leia antes a fórmula que está no banco e mantenha o que ela já faz além do que foi pedido. Fórmula que não rodou no banco é dita como não testada.

A data que a fórmula mostra a uma pessoa, como a de um título, leva o dia da semana junto, no idioma do projeto, calculado na própria fórmula a partir da data. Quando a formatação da data não escreve o nome do dia nesse idioma, monte o nome pelo número do dia da semana.

O texto fixo que a fórmula escreve, separadores inclusive, segue o vocabulário do projeto, consultado por `consultar-vocabulario`, do plugin `voice`. O que o vocabulário proíbe também é trocado, na própria fórmula, no valor que vem de uma propriedade. Sem esse plugin, mostre o texto fixo e pergunte se a pessoa quer mudar algum.

O lugar que o título montado pela fórmula mostra vai entre parênteses, com o nome do local e a cidade com a UF, como `(Nome do local, São Paulo - SP)`. Sem o nome do local, ficam a cidade e a UF, e sem lugar nenhum não sobra parêntese.

## Problemas comuns

### Propriedade com nome genérico

Se você criar uma propriedade chamada "Data", "Status" ou "Link", a pessoa pergunta de quê, e a descrição não aparece na tabela.

1. Diga no nome o acontecimento ou a coisa a que o valor se refere.
2. Leia o nome sozinho, sem a descrição. Se ainda cabe a pergunta "de quê?", troque-o.

### Nome do Notion no schema

Se você escrever no schema o nome da lista ou da propriedade de um negócio, o schema deixa de servir ao outro, que usa outros nomes.

1. Use o nome lógico no schema.
2. Ponha o nome do negócio só no mapeamento.

### Valor opcional no corpo da página

Se você escrever no corpo da página o valor de uma propriedade que o mapeamento não tem, a lista não o filtra e ninguém decidiu criar a propriedade.

1. Liste o valor no fim da resposta.
2. Sugira criar a propriedade e espere a pessoa.

### Banco criado sem o link

Se você disser que criou o banco, ou pedir que a pessoa o mova, sem o link na mesma resposta, ela precisa procurar um banco que ainda não está no espaço dela.

1. Pegue o endereço que a ferramenta devolveu ao criar.
2. Abra o endereço ou leia o banco por ele antes de mandar.
3. Ponha o link no texto, no nome do banco.

### Campo legado apagado sem o sim

Se você apagar o campo legado porque a migração está em `done`, um dado que ninguém conferiu se perde.

1. Diga que a migração terminou.
2. Espere o sim antes de apagar.

### Trecho da fórmula no lugar dela inteira

Se você mandar só as linhas que mudaram, a pessoa precisa achá-las no editor e juntar as partes, e um parêntese fica sobrando.

1. Mande a fórmula inteira num bloco de código.
2. Nomeie com `lets` o que se repete.

### Data no título sem o dia da semana

Se você mostrar na fórmula só o número da data, a pessoa precisa contar no calendário para reconhecer a linha.

1. Ponha o dia da semana antes de cada data, calculado na fórmula.
2. Sem data no registro, não deixe vírgula nem nome de dia sobrando.

### Fórmula que escreve o que o vocabulário proíbe

Se você juntar o título da fórmula com um separador proibido, ou copiar esse separador de uma propriedade, cada linha do banco repete o erro.

1. Consulte o vocabulário para cada texto fixo e separador.
2. Use a substituição que ele indica e troque o proibido também no valor da propriedade.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a cidade do evento agora vem da localidade, e não do texto

Marquei o campo de texto como `deprecated`, com a chave `legacy_cidade` no mapeamento, `x-replaced-by` apontando para o campo da localidade e `x-migration` em `pending`. As skills passaram a gravar só na localidade.

### crie um banco de fornecedores

Criei o banco `[Fornecedores](<link do banco>)` direto no espaço de equipe, com o schema no harness do negócio e o mapeamento ligando cada nome lógico à propriedade do Notion.

### a fórmula do título repete a data quando o evento é de um dia só

Li a fórmula do banco e mandei a fórmula inteira corrigida, com o início e o fim nomeados no `lets`. Disse que ela não foi testada.

## Casos-limite

- A fonte é do próprio core, como as páginas de skill que a sincronização escreve: o schema fica no core, porque não é dado de um negócio.
- O workspace conectado não lê o banco: não escreva o schema e diga isso.
- A migração está em `blocked`: a descrição do campo diz o motivo, e a skill continua gravando no campo novo.
- A ferramenta não cria banco fora de uma página: crie privado e peça à pessoa que o mova, com o link no mesmo pedido.

## Pegadinhas

- O nome de uma propriedade parece estável. Cada negócio dá o próprio nome, e só o mapeamento sabe qual é.
- Um campo legado parece pronto para apagar quando a migração termina. O sim da pessoa é que apaga.
- Uma página que agrupa bancos parece organizar o espaço. O banco dentro dela some da lista do espaço de equipe.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
