---
name: escrever-documento-do-repositorio
description: Escreve e atualiza os documentos Markdown de um repositório, como o mapa da arquitetura, a lista de funcionalidades, a especificação de cada funcionalidade, o índice de instalação, os runbooks e as decisões de arquitetura. Usada quando um documento do repositório é criado ou muda, mesmo sem dizer documento. NÃO serve para o SKILL.md, as instruções do projeto, o pull request nem o changelog.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  related:
    - evoluir-habilidade
---

# Escrever documento do repositório

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Idioma das decisões de arquitetura` é o idioma em que cada decisão de arquitetura é escrita.
"Idioma das decisões de arquitetura": "inglês"
# `Pasta das especificações` é onde fica a pasta de cada funcionalidade, com o `spec.md` dela.
"Pasta das especificações": "specs"
# `Idioma das especificações` é o idioma em que cada `spec.md` é escrito.
"Idioma das especificações": "inglês"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Escolha o documento pelo que o texto conta. Um assunto fica num documento só, e os outros apontam para ele com um link: não copie um documento para outro.

```mermaid
flowchart LR
  A{O texto conta} -->|lista de arquivos e pastas| X[Nenhum documento: liste pela linha de comando]
  A -->|componentes, fronteiras e como conversam| R[ARCHITECTURE.md]
  A -->|ferramenta que alguém usa diretamente| F[FEATURES.md]
  A -->|comportamento de uma funcionalidade| S[spec.md da funcionalidade]
  A -->|como instalar uma ferramenta| I[Runbook e INSTALL.md]
  A -->|decisão de arquitetura| D[Um arquivo em docs/adr]
```

### Passo 2

Nenhum documento grava a lista de arquivos e pastas, nem como árvore, nem como tabela. Ela muda a cada mudança e envelhece no texto, e o agente que precisa dela lista pela linha de comando e lê o estado do momento, como `Scripts disponíveis` mostra. Uma árvore achada num documento sai na mesma mudança, e a checagem de skills reprova o documento que ainda a tiver.

O `ARCHITECTURE.md` descreve os componentes, as fronteiras e como as partes conversam, no formato ARCHITECTURE.md, sem a seção de estrutura de pastas. Os outros documentos apontam para ele. Atualize-o na mesma mudança em que um componente ou uma fronteira muda.

O `FEATURES.md` lista as ferramentas que uma pessoa ou um repositório usa diretamente. Cada funcionalidade ocupa uma linha, com o nome, a estabilidade e o link para o `spec.md` dela. O comportamento não entra na linha: entra na especificação. Cada skill tem a própria entrada, escrita à mão, no `FEATURES.md` da pasta de skills. Quando uma skill vem de um harness de negócio para o core, a entrada dela vem junto.

O comportamento de uma funcionalidade fica num `spec.md` próprio, em `Pasta das especificações`, no `Idioma das especificações`, no formato do modelo de saída `especificacao-de-funcionalidade`. A especificação diz o que a funcionalidade faz, em requisitos numerados e testáveis, e aponta para o `ARCHITECTURE.md`, as decisões de arquitetura e os runbooks, que guardam o como. Uma mudança de comportamento muda o requisito na mesma mudança que muda o código.

Uma linha do `FEATURES.md` que já descreve o comportamento, com caminhos, filas ou comandos, vai para a especificação da funcionalidade numa mudança própria, sem misturar com outra. A linha fica só com o nome, a estabilidade e o link.

### Passo 3

O `INSTALL.md` é o índice dos runbooks de instalação em `docs/runbooks/`, um por ferramenta. Cada runbook é uma lista de passos, cada um com um comando e uma verificação. Um harness de negócio aponta para os runbooks do core e guarda no próprio `INSTALL.md` só os valores do negócio.

Um runbook copia um arquivo de configuração de `examples/` em vez de mostrá-lo no texto. A versão fixada num exemplo é `vX.Y.Z`, que o runbook troca. O título de um passo de runbook não leva número, para a âncora não mudar quando um passo entra ou sai.

### Passo 4

Cada decisão de arquitetura é um arquivo próprio em `docs/adr/`, no `Idioma das decisões de arquitetura`, nunca um arquivo que junte várias, no core ou num harness de negócio.

Em `docs/adr/` fica só a decisão que vale. Quando uma decisão substitui outra inteira, apague a antiga. Quando substitui só uma parte, tire essa parte da antiga. A decisão nova conta o que mudou e por quê, e o histórico do git guarda o texto antigo.

### Passo 5

Em todo documento Markdown, confira antes de terminar:

1. O frontmatter declara o `locale`, menos no changelog, que o Release Please reescreve; na licença, que não muda; no arquivo do Claude que só importa as instruções do projeto; nas instruções do projeto, cujo idioma é o parâmetro `Idioma das instruções do projeto`; e em cada `SKILL.md`, que segue o formato de skill.
2. Um passo ou uma seção citada, do mesmo documento ou de outro, aparece pelo nome, com um link relativo e a âncora, nunca pelo número.
3. Nenhuma release aparece no texto, como `v1.2.3`, fora do changelog. Cite o arquivo que fixa a versão, como o `package.json`, e use `vX.Y.Z` como exemplo. O Renovate move a versão fixada e não o texto, que fica velho na release seguinte.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Árvore de pastas no documento

Se você gravar a lista de arquivos e pastas num documento, ela envelhece na próxima mudança, e o agente que a lê confia numa estrutura que não existe mais.

1. Tire a árvore do documento.
2. Para saber a estrutura, liste pela linha de comando.
3. No documento, descreva só o componente e a fronteira.

### Versão escrita no texto

Se você escrever a release atual num runbook ou num exemplo, o texto fica velho na release seguinte, porque o Renovate não o move.

1. Cite o arquivo que fixa a versão.
2. Use `vX.Y.Z` no exemplo.

### Decisão nova ao lado da antiga

Se você criar uma decisão que substitui outra e deixar a antiga inteira, quem lê `docs/adr/` segue as duas.

1. Apague a antiga, ou só a parte substituída.
2. Conte na nova o que mudou e por quê.

### Comportamento escrito no FEATURES.md

Se você descrever o comportamento de uma funcionalidade na linha dela no `FEATURES.md`, a linha cresce a cada mudança, e o diff de uma regra nova mostra a linha inteira.

1. Escreva o comportamento no `spec.md` da funcionalidade, como requisito numerado.
2. Deixe na linha só o nome, a estabilidade e o link.
3. Mova uma linha longa que já existe numa mudança própria, sem misturar com outra.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### acrescente uma pasta de scripts de importação

Criei a pasta e não mudei nenhum documento: ela não cria componente nem fronteira, e quem precisar dela a vê ao listar os arquivos.

### a decisão de guardar os parâmetros num arquivo troca só a parte do arquivo único da decisão anterior

Escrevi a decisão nova em inglês, num arquivo próprio, e tirei da anterior só o trecho que proibia o arquivo separado. A nova conta o que mudou e por quê.

### a sincronização passa a preencher um campo vazio a partir de outro campo

Acrescentei um requisito numerado no `spec.md` da funcionalidade, com um cenário de aceitação, e o teste novo cita o ID dele. A linha do `FEATURES.md` não mudou.

## Casos-limite

- O documento é o changelog: não edite à mão, o Release Please escreve.
- O projeto não tem `ARCHITECTURE.md`: crie-o no formato ARCHITECTURE.md, só com os componentes e as fronteiras.
- O formato ARCHITECTURE.md pede a estrutura de pastas: deixe a seção de fora e diga que a lista vem da linha de comando.
- A seção citada é de um passo de runbook: o link usa a âncora do título, que não leva número.
- Um exemplo precisa de uma versão: use `vX.Y.Z`.
- A funcionalidade ainda não tem `spec.md` e a mudança é de outro assunto: escreva o requisito novo no `spec.md` que você cria para ela, e deixe a mudança da linha longa do `FEATURES.md` para a mudança própria.

## Pegadinhas

- Uma árvore de pastas parece ajudar quem chega. O agente lista os arquivos pela linha de comando em segundos, e a árvore escrita mostra a estrutura de quando foi escrita.
- O número de um passo parece um jeito curto de citá-lo. A âncora muda quando um passo entra ou sai, e o link quebra.
- A versão do momento parece ajudar quem lê. O Renovate move só o arquivo que fixa a versão, e o texto fica velho na release seguinte.
- Um arquivo que junta as decisões parece mais fácil de ler. Cada decisão num arquivo deixa apagar ou tirar a parte que perdeu valor sem mexer nas outras.

- Uma frase a mais na linha do `FEATURES.md` parece a menor mudança. A linha vira um bloco de milhares de caracteres, e ninguém acha a regra que mudou.

## Scripts disponíveis

- `git ls-files`: os arquivos versionados, para o Passo 2.
- `ls -R <pasta>`: a estrutura de uma pasta, versionada ou não, para o Passo 2.

1. Não há script para executar: liste pela linha de comando quando precisar da estrutura.
