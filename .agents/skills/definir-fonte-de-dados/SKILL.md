---
name: definir-fonte-de-dados
description: Descreve uma fonte de dados do negócio com JSON Schema e o mapeamento do Notion, marca o campo legado e cria o banco novo no lugar certo. Usada quando um banco, uma lista ou um campo entra, muda ou sai do projeto, mesmo sem dizer schema. NÃO serve para procurar um banco que já existe, ler ou gravar registros, nem escrever o nome ou a descrição do schema.
metadata:
  author: jimmyandrade
  version: "0.2.0"
  related:
    - descrever-habilidade-ou-schema
    - evoluir-habilidade
    - procurar-antes-de-perguntar
---

# Definir fonte de dados

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `skill-authoring` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Descreva a fonte com JSON Schema e um mapeamento do Notion separado, como decide a ADR 0001. O schema usa nomes lógicos e fica igual de um negócio para outro. O mapeamento liga cada nome lógico à lista e às propriedades daquele negócio. O nome e a descrição do schema seguem `descrever-habilidade-ou-schema`.

O schema e o mapeamento de uma fonte do negócio ficam no harness de negócio, nunca no core. Não escreva schema para um banco que o workspace conectado não lê, nem invente os campos dele. Para achar um banco que já existe, siga `procurar-antes-de-perguntar`.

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

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Nome do Notion no schema

Se você escrever no schema o nome da lista ou da propriedade de um negócio, o schema deixa de servir ao outro, que usa outros nomes.

1. Use o nome lógico no schema.
2. Ponha o nome do negócio só no mapeamento.

### Valor opcional no corpo da página

Se você escrever no corpo da página o valor de uma propriedade que o mapeamento não tem, a lista não o filtra e ninguém decidiu criar a propriedade.

1. Liste o valor no fim da resposta.
2. Sugira criar a propriedade e espere a pessoa.

### Campo legado apagado sem o sim

Se você apagar o campo legado porque a migração está em `done`, um dado que ninguém conferiu se perde.

1. Diga que a migração terminou.
2. Espere o sim antes de apagar.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a cidade do evento agora vem da localidade, e não do texto

Marquei o campo de texto como `deprecated`, com a chave `legacy_cidade` no mapeamento, `x-replaced-by` apontando para o campo da localidade e `x-migration` em `pending`. As skills passaram a gravar só na localidade.

### crie um banco de fornecedores

Criei o banco direto no espaço de equipe, com o schema no harness do negócio e o mapeamento ligando cada nome lógico à propriedade do Notion.

## Casos-limite

- A fonte é do próprio core, como as páginas de skill que a sincronização escreve: o schema fica no core, porque não é dado de um negócio.
- O workspace conectado não lê o banco: não escreva o schema e diga isso.
- A migração está em `blocked`: a descrição do campo diz o motivo, e a skill continua gravando no campo novo.
- A ferramenta não cria banco fora de uma página: crie privado e peça à pessoa que o mova.

## Pegadinhas

- O nome de uma propriedade parece estável. Cada negócio dá o próprio nome, e só o mapeamento sabe qual é.
- Um campo legado parece pronto para apagar quando a migração termina. O sim da pessoa é que apaga.
- Uma página que agrupa bancos parece organizar o espaço. O banco dentro dela some da lista do espaço de equipe.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
