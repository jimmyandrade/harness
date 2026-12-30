---
name: definir-historia-de-usuario
description: Escreve, revisa e refina a história de usuário de uma demanda que muda a experiência de uma pessoa em qualquer ponto de contato do negócio, não só no site, com os critérios de aceitação e todos os textos da interface no tom de voz. Usada quando a demanda afeta um cliente, um público ou um parceiro, mesmo sem dizer história. NÃO serve para cadastrar a tarefa, abrir a issue nem triar a demanda.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - definir-issue-do-github
    - definir-tarefa
    - procurar-tarefa
    - redigir-com-tom-de-voz
    - escrever-documento-do-repositorio
    - evoluir-habilidade
  models:
    - historia-de-usuario
    - especificacao-de-funcionalidade
---

# Definir história de usuário

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Propriedade de contexto da tarefa` é a propriedade da tarefa que guarda o contexto, a definição de concluído, o impacto, o risco e as pendências. Vazio: a skill pergunta o nome antes de gravar.
"Propriedade de contexto da tarefa": ""
# `Propriedades de evidência da tarefa` são as propriedades da tarefa que guardam a evidência de um bug, como o print, os links e o arquivo. Vazio: a skill pergunta os nomes antes de gravar.
"Propriedades de evidência da tarefa": []
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `voice` citadas aqui só existem com ele instalado. Sem ele, escreva no tom das instruções do projeto e diga que o vocabulário não foi conferido.

### Passo 1

Leia a demanda inteira na fonte: o pedido, a conversa, o print, o vídeo, o registro ou a tarefa. Diga quem vive a experiência e em que ponto de contato, como o site, o WhatsApp, o evento ou o e-mail.

Antes de escrever, procure a história ou a tarefa do mesmo assunto, como `procurar-tarefa` manda. Se ela existe, revise-a em vez de escrever outra.

### Passo 2

Escreva a história no formato do modelo de saída `historia-de-usuario`.

Cada critério de aceitação descreve um resultado que a pessoa consegue conferir, começa com "Dado que" e não diz como implementar.

O que fica de fora agora entra em "Fora do escopo". Não deixe de fora sem dizer.

### Passo 3

Quando a história tem tela, etapa ou formulário, escreva todos os textos que aparecem na interface, na tabela do modelo: o título, a instrução, o label, o placeholder e o texto de ajuda de cada campo, cada opção, os botões, os erros e o sucesso.

Escreva cada texto seguindo `redigir-com-tom-de-voz`, que lê o vocabulário do negócio. Não invente um tom do zero quando o vocabulário ou um texto parecido já existe.

Um texto de uma funcionalidade que ainda não existe também entra, com o estado "Em breve" dito na linha.

### Passo 4

Quando a história vira tarefa, ela vai inteira no corpo da página da tarefa, como artefato que complementa a tarefa. A `Propriedade de contexto da tarefa` continua com o contexto, a definição de concluído, o impacto, o risco e as pendências, como `definir-tarefa` manda.

### Passo 5

Quando a história nasce de um bug, como um erro, um print, um vídeo, um registro ou um relato, a evidência vai para as `Propriedades de evidência da tarefa`, uma por evidência. O corpo da tarefa traz a história, e o relato original entra no máximo como contexto, nunca como o único lugar onde a evidência fica.

### Passo 6

Quando a entrega sai, cada critério de aceitação vira um requisito numerado no `spec.md` da funcionalidade, no modelo de saída `especificacao-de-funcionalidade`. Com o plugin `engineering`, siga `escrever-documento-do-repositorio`. A história continua na tarefa como registro da demanda.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Textos da interface pela metade

Se você escrever só o título e o botão, quem implementa inventa o resto, e a tela sai fora do tom de voz.

1. Preencha cada linha da tabela de textos que a tela usa.
2. Escreva cada texto por `redigir-com-tom-de-voz`.
3. Diga "Em breve" no texto de uma funcionalidade que ainda não existe, em vez de deixá-lo de fora.

### Evidência só no corpo da tarefa

Se você colar o print ou o link do bug só no corpo, a evidência não aparece nas propriedades e some quando o corpo é reescrito.

1. Grave cada evidência na propriedade de evidência certa.
2. Deixe no corpo a história e, se ajudar, o relato como contexto.

### História no lugar do contexto

Se você gravar a história na propriedade de contexto, a definição de concluído e o risco somem atrás de um texto longo.

1. A história vai no corpo da página.
2. A propriedade de contexto guarda o contexto, a definição de concluído, o impacto, o risco e as pendências.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o formulário de cadastro de artista precisa aceitar o link do Deezer

Procurei a tarefa do assunto e não achei. Escrevi a história com "Como artista se inscrevendo", três critérios de aceitação em "Dado que" e a tabela de textos do campo novo, com label, placeholder, ajuda e o erro de link inválido, pelo tom de voz. Ao virar tarefa, a história foi para o corpo, e a definição de concluído ficou na propriedade de contexto.

### a pessoa manda o print de um erro no checkout e pede a história da correção

O print foi para a propriedade de evidência, e o corpo da tarefa ficou com a história, que conta o erro em uma linha de contexto.

## Casos-limite

- A demanda não muda a experiência de ninguém, como uma troca de biblioteca: não é história. Siga `definir-tarefa`, ou `definir-issue-do-github` com o plugin `engineering`.
- A história não tem tela, etapa nem formulário: a seção de textos da interface sai.
- O nome de uma propriedade não está nos parâmetros nem no mapeamento de dados do projeto: pergunte antes de gravar.
- A tarefa já tem uma história no corpo: revise essa, sem escrever outra embaixo.

## Pegadinhas

- O relato do bug parece a história. Ele é a evidência, e a história conta o que a pessoa deve conseguir fazer.
- Um texto de interface "provisório" parece poder esperar. Quem implementa usa o que estiver na história, e o provisório vai para a tela.
- O critério de aceitação parece já ser o requisito da spec. Ele vira requisito quando a entrega sai, no `spec.md` da funcionalidade.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
