---
name: escrever-documento-do-repositorio
description: Escreve e atualiza os documentos Markdown de um repositório, como o mapa da arquitetura, a lista de funcionalidades, o índice de instalação, os runbooks e as decisões de arquitetura. Usada quando um documento do repositório é criado ou muda, mesmo sem dizer documento. NÃO serve para o SKILL.md, as instruções do projeto, o pull request nem o changelog.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - evoluir-habilidade
---

# Escrever documento do repositório

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Idioma das decisões de arquitetura` é o idioma em que cada decisão de arquitetura é escrita.
"Idioma das decisões de arquitetura": "inglês"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Escolha o documento pelo que o texto conta. Um assunto fica num documento só, e os outros apontam para ele com um link: não copie um documento para outro.

```mermaid
flowchart LR
  A{O texto conta} -->|arquivos, componentes e fronteiras| R[ARCHITECTURE.md]
  A -->|ferramenta que alguém usa diretamente| F[FEATURES.md]
  A -->|como instalar uma ferramenta| I[Runbook e INSTALL.md]
  A -->|decisão de arquitetura| D[Um arquivo em docs/adr]
```

### Passo 2

O `ARCHITECTURE.md` é o mapa de arquivos, componentes e fronteiras, no formato ARCHITECTURE.md. A organização não é descrita em outro documento, que aponta para ele. Atualize-o na mesma mudança em que uma pasta, um componente ou uma fronteira muda.

O `FEATURES.md` lista as ferramentas que uma pessoa ou um repositório usa diretamente. Cada skill tem a própria entrada, escrita à mão, no `FEATURES.md` da pasta de skills. Quando uma skill vem de um harness de negócio para o core, a entrada dela vem junto.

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

### Mapa repetido em outro documento

Se você descrever as pastas também no README ou no guia de contribuição, as duas descrições divergem na próxima mudança.

1. Deixe a descrição só no `ARCHITECTURE.md`.
2. No outro documento, aponte para ele com um link.

### Versão escrita no texto

Se você escrever a release atual num runbook ou num exemplo, o texto fica velho na release seguinte, porque o Renovate não o move.

1. Cite o arquivo que fixa a versão.
2. Use `vX.Y.Z` no exemplo.

### Decisão nova ao lado da antiga

Se você criar uma decisão que substitui outra e deixar a antiga inteira, quem lê `docs/adr/` segue as duas.

1. Apague a antiga, ou só a parte substituída.
2. Conte na nova o que mudou e por quê.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### acrescente uma pasta de scripts de importação

Criei a pasta e, na mesma mudança, acrescentei a linha dela na árvore do `ARCHITECTURE.md`. O README só aponta para o mapa e não mudou.

### a decisão de guardar os parâmetros num arquivo troca só a parte do arquivo único da decisão anterior

Escrevi a decisão nova em inglês, num arquivo próprio, e tirei da anterior só o trecho que proibia o arquivo separado. A nova conta o que mudou e por quê.

## Casos-limite

- O documento é o changelog: não edite à mão, o Release Please escreve.
- O projeto não tem `ARCHITECTURE.md`: crie-o no formato ARCHITECTURE.md antes de descrever a organização em outro lugar.
- A seção citada é de um passo de runbook: o link usa a âncora do título, que não leva número.
- Um exemplo precisa de uma versão: use `vX.Y.Z`.

## Pegadinhas

- O número de um passo parece um jeito curto de citá-lo. A âncora muda quando um passo entra ou sai, e o link quebra.
- A versão do momento parece ajudar quem lê. O Renovate move só o arquivo que fixa a versão, e o texto fica velho na release seguinte.
- Um arquivo que junta as decisões parece mais fácil de ler. Cada decisão num arquivo deixa apagar ou tirar a parte que perdeu valor sem mexer nas outras.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
