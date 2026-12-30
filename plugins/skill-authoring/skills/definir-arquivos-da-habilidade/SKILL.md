---
name: definir-arquivos-da-habilidade
description: Define onde ficam os scripts, referências, modelos e testes de uma skill e escreve Scripts disponíveis. Usada quando a skill ganha, move ou renomeia um arquivo além do SKILL.md, ou quando se propõe um script. Não serve para escrever o texto da skill, a descrição nem gravar no Notion.
metadata:
  author: jimmyandrade
  version: "0.16.1"
  related:
    - criar-habilidade
---

# Definir arquivos da habilidade

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
"Idioma do nome dos scripts": "inglês"
# `Banco de modelos no Notion` é o link do banco de modelos de saída no Notion. Vazio, procure a página pelo título no espaço de trabalho.
"Banco de modelos no Notion": ""
```

## Instruções

### Passo 1

A pasta da skill tem `SKILL.md`. `scripts/`, `references/`, `assets/` e `features/` são opcionais. `features/` é o teste Gherkin, em português. `scripts/` é código executável. `references/` é documentação lida sob demanda.
Script de uma skill fica em `scripts/` dela. No Notion, é arquivo dessa página. O que só as skills de um plugin usam fica em `plugins/<plugin>/scripts/<nome>/`, e o que o core usa ou serve ao repositório, em `scripts/<nome>/` na raiz do core. Num harness de negócio, o que várias skills usam fica em `.agents/scripts/<nome>/`. O que só uma GitHub Action usa fica em `.github/scripts/`, e o teste fica ao lado do script. No Notion, não entra na página de uma skill só.
O nome do script, e o da pasta dele, fica no `Idioma do nome dos scripts`, sem acento e na convenção de nome da linguagem.
O nome e o lugar seguem essa regra desde a proposta, inclusive numa lista na conversa, antes de o arquivo existir.
Antes de propor um script, decida pelo [Passo 3](#passo-3) se ele é preciso: comando curto ou de ferramenta que já resolve fica listado em `Scripts disponíveis`, e só comando longo vira script.
Script devolve informação, como JSON ou texto. Quem a mostra é o agente, num widget ou num artefato, também a de um trabalho longo em tempo real: o script escreve o estado e o agente o lê e o exibe. Não grave página HTML dentro de um script, nem faça o script servir uma página.
Tabela que estoura o limite vai para `references/`, com a condição de leitura. "Leia o material se a API não retornar 200" serve.
Um script acha o projeto pelo `HARNESS_ROOT` ou pela pasta de trabalho, e acha o core pela própria localização. Ele não lê um arquivo do core quando o projeto tem o seu.

Script que roda na página do navegador é JavaScript puro, num arquivo `.js`, com `// @ts-check` no topo e os tipos em comentários JSDoc, sem compilar nem gerar arquivo. Ele instala na página um objeto global com uma função por operação e devolve JSON. Ele chama o site de dentro da página, sem ler nem enviar o cookie da sessão. O teste roda em Node, com um `fetch` ou uma página falsos, e o primeiro reproduz o caso que pediu o script.
Quando o site muda um nome, um endereço ou um botão, o script guarda o caminho antigo como alternativa e acrescenta o novo, para funcionar nas duas versões.

Os dados de uma skill ficam numa pasta com o nome dela. Numa ferramenta com sistema de arquivos e linha de comando, como o Claude Code ou o Cursor, crie a skill antes de mover os dados dela para o projeto: dado numa pasta que nenhuma skill lê não tem dono, e a regra dele se perde.

A skill é agnóstica a onde as coisas são guardadas. O detalhe de um modo de armazenamento, como os campos de um arquivo local, fica no texto da skill, mesmo acima de 95% do limite, e não vai para `references/`. Quando for preciso separar, separe uma responsabilidade que não dependa do armazenamento.

Uma decisão de caso que a skill aprende com a pessoa, como classificar um item ou escolher um destino, fica numa árvore de decisão Mermaid, `flowchart TD`, num arquivo `.mmd` ao lado do `config.yaml`, e um parâmetro cita o arquivo. A árvore é lida de cima para baixo e a primeira pergunta que bater decide. Quando nenhuma bate, a skill pergunta e acrescenta a regra na árvore. O texto da skill guarda só o comportamento geral, nunca a decisão de um caso.

O `README.md` da pasta de skills é o grafo Mermaid de como as skills se relacionam, gerado por script. Num harness de negócio, ele também mostra as skills do core, num grupo próprio. Não edite à mão: gere de novo depois de mudar `metadata.related`. O Lefthook roda a checagem das skills no commit, e ela falha quando esse README está desatualizado. Não commite se ela falhar.

### Passo 2

Modelo de entrada ou saída não entra no corpo, nem quando é curto.
Modelo de saída fica fora da skill. O que só as skills de um plugin usam fica em `plugins/<plugin>/assets/templates/`, junto delas. O que uma skill do core usa, ou skills de mais de um plugin, fica em `plugins/core/assets/templates/`. O nome é único no repositório. A pasta antiga, `.agents/assets/templates/`, ainda vale num harness de negócio e sai na 2.0: não ponha modelo novo nela.
No corpo, cite pelo nome, numa frase e nada antes dela: ``Leia o modelo de saída `<nome>` quando for gerar a saída.`` Não escreva o caminho. Liste o nome em `metadata.models`, um por linha.
Modelo de entrada de uma skill fica em `assets/` dela. Modelo de entrada de várias skills fica em `.agents/assets/`. No corpo: `Leia assets/<modelo> quando for pedir a entrada.` ou `Leia .agents/assets/<modelo> quando for pedir a entrada.`
Ao ler um modelo de saída citado pelo nome, abra o arquivo com esse nome e a extensão `.md` na pasta de modelos de um plugin, no projeto ou no core, ou em `.agents/assets/templates/` do projeto que ainda a usa.
No Notion, o modelo de saída é a página com o mesmo nome no `Banco de modelos no Notion`, ou, sem esse parâmetro, a página com esse título exato no espaço de trabalho, e a frase da skill fica igual. Se não achar o modelo, diga que ele falta e não invente o formato. O modelo de entrada da skill, anexe à página. `assets/<modelo>` viaja com a skill. Nos dois casos, o arquivo entra só quando a frase manda ler.

### Passo 3

Feche com `Scripts disponíveis`: uma lista dos scripts e, em seguida, a lista ordenada de execução. Sem script, a lista é `Nenhum.` e a execução diz que não há script.
Os passos não citam comando nem nome de arquivo.
O passo diz o que será feito.
O comando fica só em `Scripts disponíveis`.
Comando curto fica nessa seção, com versão fixa quando o ecossistema permite.
Comando longo vira script testado em `scripts/`.
Se um pacote já resolve, cite o comando nessa seção e não crie `scripts/`. O pré-requisito também vai em `compatibility`.
No Notion o script pode faltar. A lista ordenada separa os dois caminhos. O passo escolhe no início, sem repetir o comando.

## Problemas comuns

### Script para comando curto

Se você propuser um script para cada comando da tarefa, a skill ganha arquivos que só repetem comandos de ferramentas prontas, e a pessoa pergunta por que não ficaram na skill.

1. Meça cada comando: curto, ou de ferramenta que já resolve, fica listado em `Scripts disponíveis`.
2. Proponha script só para o comando longo, ou com lógica que pede teste.

### Modelo no corpo

Se você descrever o formato em texto corrido ou colar o modelo na skill, o agente deixa de casar a estrutura e o modelo entra em toda execução.

1. Mova o modelo de saída para a pasta de modelos do plugin que o usa ou, se o core ou vários plugins usam, para `plugins/core/assets/templates/`. O de entrada, para `assets/` da skill ou, se várias usam, para `.agents/assets/`.
2. Deixe no corpo só a frase que manda ler o modelo: o de saída pelo nome, o de entrada pelo caminho.
3. Não leia o modelo em nenhum outro passo.

### Script que gera a página

Se você propuser um script com uma página HTML embutida, ou que serve uma página para acompanhar um trabalho, a skill ganha um arquivo de interface que a pessoa não quer manter, e a página some com o script.

1. Faça o script devolver o estado em JSON ou texto, e atualizá-lo a cada passo do trabalho.
2. Leia esse estado e exiba-o como widget ou artefato.
3. Não embuta HTML em Python nem em outra linguagem de script.

### Script compartilhado na skill

Se você deixar em uma skill um script que outras também usam, ele fica preso na página dessa skill.

1. Mova para `plugins/<plugin>/scripts/<nome>/` do plugin que o usa ou, se é do core ou do repositório, para `scripts/<nome>/`. Num harness de negócio, para `.agents/scripts/<nome>/`.
2. Aponte as skills para esse caminho.
3. Não anexe o arquivo à página de uma skill só.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Duas skills passam a rodar o mesmo script de checagem

O script sai de `scripts/` da primeira skill e vai para `plugins/skill-authoring/scripts/check-skill/`. As duas citam o comando em `Scripts disponíveis`, e nenhum passo repete o comando.

## Casos-limite

- O script vale para uma skill: `scripts/` dentro dela. Vale para várias do mesmo plugin: `plugins/<plugin>/scripts/<nome>/`. Num harness de negócio: `.agents/scripts/<nome>/`.
- A skill passaria do limite de linhas ou de tokens do corpo: proponha separar uma responsabilidade que não dependa do armazenamento, com o porquê, o destino de cada trecho e o nome de cada skill. Não mande o detalhe de um modo de armazenamento para `references/` nem para uma skill própria.
- A skill quer mostrar o andamento de um trabalho longo: o script escreve o estado e o agente o exibe, sem página no script.
- O script já existe com o nome em outro idioma: renomeie para o `Idioma do nome dos scripts` e atualize `Scripts disponíveis`.
- Um pacote já resolve: o comando fica em `Scripts disponíveis`, sem `scripts/`.
- A skill não tem script: a lista é `Nenhum.` e a execução diz que não há script.

## Pegadinhas

- Juntar comandos curtos num script só parece mais organizado. Ele esconde o que cada comando faz e pode faltar na página do Notion; listados, os comandos valem nos dois lugares.
- O nome de um script proposto só parece seguir o idioma da skill. Ele segue `Idioma do nome dos scripts`, que tem inglês como padrão, mesmo numa skill em português.
- Modelo de saída não entra no corpo. Fica na pasta de modelos do plugin, e a frase cita o nome, não o caminho.
- Uma página que se atualiza sozinha parece a forma mais simples de acompanhar um trabalho. Ela vira código de interface dentro do script. O script devolve o estado e o agente o exibe.
- No Notion, o script pode faltar na página. A execução precisa de um caminho sem ele.
- O detalhe de um modo de armazenamento parece material de `references/`. A skill é agnóstica ao armazenamento: ele fica no texto dela.

## Scripts disponíveis

- `<pasta do plugin skill-authoring>/scripts/skill-graph/run-graph.sh`: gera o `README.md` da pasta de skills.
- `<pasta do plugin skill-authoring>/scripts/check-skill/run-check.sh`: roda a checagem que o Lefthook roda no commit.

1. Depois de mudar `metadata.related`, rode `<pasta do plugin skill-authoring>/scripts/skill-graph/run-graph.sh`.
2. Antes de commitar, rode `<pasta do plugin skill-authoring>/scripts/check-skill/run-check.sh` quando não houver hook de pre-commit.
