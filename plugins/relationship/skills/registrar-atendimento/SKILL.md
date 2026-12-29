---
name: registrar-atendimento
description: Registra um atendimento falado a uma pessoa cliente, com a transcrição bruta, o áudio e o briefing, e liga a pessoa, os produtos, a venda e os interesses. Usada quando a pessoa grava ou transcreve uma conversa de venda presencial. NÃO serve para analisar a venda, responder o cliente nem registrar conversa escrita ou com empresa.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - anexar-arquivo-no-notion
    - consultar-vocabulario
    - definir-cliente-da-loja
    - definir-feedback-de-cliente
    - definir-negociacao
    - definir-pessoa
    - identificar-duplicata
    - procurar-antes-de-perguntar
    - procurar-venda
    - transcrever-audio-e-video
    - evoluir-habilidade
  models:
    - briefing-de-atendimento
---

# Registrar atendimento

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Banco de atendimentos` é o banco que guarda uma linha por atendimento. Vazio: use `procurar-antes-de-perguntar`.
"Banco de atendimentos": ""
# `Origem da transcrição` é `nota de reunião`, `áudio local` ou `perguntar`. `nota de reunião` lê a transcrição que a ferramenta de notas já gravou, `áudio local` transcreve o arquivo no computador e `perguntar` escolhe a cada atendimento.
"Origem da transcrição": "perguntar"
# `Aviso de gravação` é a frase que quem atende diz à pessoa cliente antes de gravar. Vazio: a skill não escreve a frase e pede a do projeto.
"Aviso de gravação": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades dos plugins `data` e `retail` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

Peça o que falta para ligar o atendimento: quem atendeu, o ponto de contato e a data e hora.
Quem atendeu é obrigatório e vem de quem pediu, nunca da voz nem do nome citado na conversa.
Leia `Banco de atendimentos`. Se a nota de reunião já é uma linha do banco, atualize-a em vez de criar outra.

### Passo 2

Escolha a origem pela `Origem da transcrição`, e pergunte quando ela é `perguntar`.

```mermaid
flowchart LR
  O{Origem?} -->|nota de reunião| N[Leia a nota com a transcrição]
  O -->|áudio local| A[Transcreva por transcrever-audio-e-video]
  N --> B[Guarde a transcrição bruta]
  A --> B
```

Guarde a transcrição bruta, inteira e sem correção, como arquivo da linha. Ela é a fonte de quem analisa o atendimento depois, e o briefing é só um resumo dela.
Guarde o áudio como arquivo da linha, por `anexar-arquivo-no-notion`. Na nota de reunião, confira se a ferramenta guardou o áudio e diga o que achou, sem presumir.

### Passo 3

Separe quem atendeu da pessoa cliente pelo que cada fala diz, porque a transcrição atribui as vozes sem saber quem é quem.
Se a fala não decide, pergunte e não escreva o briefing.
Corrija a marca pela `consultar-vocabulario` e cada produto pelo cadastro de produtos, por `procurar-antes-de-perguntar`. Um produto que o cadastro não tem não é inventada: confira com a pessoa.
A correção vale só no briefing. A transcrição bruta continua como saiu.

Quando a pessoa que atendeu descreve um produto sem dizer o nome, como "o colete de fundo preto com um pássaro", ache o produto no cadastro e confirme com ela que é esse. Confirmado, grave a descrição dela nas variações de nome do produto, para a próxima busca achar o produto pelas características.
Grave também, nas variações de nome, cada grafia com que a transcrição escreveu o nome falado, como a que ouviu "jacaré" para "iacaRé", e a pronúncia que a pessoa contar, como o h falado com som de R.
Leia as variações antes de gravar: acrescente ao que já está, sem repetir uma variação nem apagar outra. O nome da propriedade vem do mapeamento de dados do projeto, como `identificar-duplicata` manda. Produto não confirmado não recebe nada.

### Passo 4

Escreva o briefing no modelo de saída `briefing-de-atendimento`. Leia o modelo de saída `briefing-de-atendimento` quando for gerar a saída.
Ele vai no corpo da linha do atendimento, abaixo da nota. O resumo automático da nota não se edita.

### Passo 5

Grave a linha com data e hora, duração, quem atendeu, ponto de contato, produtos apresentados, perguntas e objeções e o resultado que a conversa mostra.
Resultado que a conversa não mostra fica vazio, e a resposta diz isso.
O que cabe numa propriedade do cadastro vai nela, e não em texto livre, que só completa com contexto, evidência ou nuance, sem repetir. Um dado recorrente ou acionável sem propriedade vai no melhor lugar que existe, e a resposta propõe a propriedade, sem criá-la.
A pessoa cliente liga por `definir-pessoa` quando ela se identificou. A venda liga por `procurar-venda` quando o atendimento terminou em venda.
O aviso de gravação só fica marcado quando a conversa ou a pessoa confirma que foi dado. Sem isso, deixe desmarcado e diga na resposta.

### Passo 6

Para cada produto em que a pessoa cliente demonstrou interesse, chame `definir-cliente-da-loja`: ela acha ou cria o interesse, que herda deste atendimento o ponto de contato e o local, e o atendimento é ligado a ele.
Sem interesse na conversa, não crie nenhum e diga isso. Um interesse que já existe fora de um atendimento ganha a ligação, sem ser repetido.

### Passo 7

Responda com o link da linha, o que ficou vazio, se o áudio e o aviso foram confirmados e os interesses ligados.
Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Briefing no lugar da transcrição

Se você guardar só o briefing, o dado que o resumo perdeu some, e quem analisa o atendimento depois avalia um resumo.

1. Guarde a transcrição bruta inteira, sem correção, antes de escrever o briefing.
2. Escreva o briefing como resumo, sem substituir a transcrição.

### Quem atendeu tratado como cliente

Se você aceitar a atribuição de vozes da transcrição ou do resumo automático, quem atendeu aparece como pessoa cliente e a análise avalia a pessoa errada.

1. Separe as vozes pelo conteúdo das falas e por quem a pessoa disse que atendeu.
2. Na dúvida, pergunte e não escreva o briefing.

### Produto com nome inventado

Se você escrever o nome que a transcrição ouviu, o produto não existe no cadastro e o interesse fica sem produto.

1. Procure o nome mais próximo no cadastro de produtos.
2. Confira com a pessoa e liste a troca nas correções do briefing.

### Descrição e grafia que não chegam ao cadastro

Se você achar o produto pela descrição ou pela grafia que a transcrição escreveu e não gravar isso nas variações de nome dele, a próxima conversa descreve o mesmo produto e a busca não o acha.

1. Com o produto confirmado pela pessoa, grave a descrição dela e cada grafia ouvida nas variações de nome.
2. Leia as variações antes e acrescente, sem repetir nem apagar.
3. Sem confirmação, não grave.

### Aviso de gravação presumido

Se você marcar o aviso porque a pessoa gravou, a linha afirma um consentimento que ninguém confirmou.

1. Marque só com a conversa ou a pessoa confirmando.
2. Diga na resposta quando ficou sem confirmação.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### registre o atendimento da nota de reunião que gravei na feira, quem atendeu fui eu

Atualizei a linha que a nota já era, com a transcrição bruta guardada e o áudio conferido. Separei quem atendeu da pessoa cliente, troquei a grafia errada da marca no briefing e listei a troca. Liguei o produto pelo nome do cadastro e criei o interesse dela, com o ponto de contato. O resultado ficou vazio, porque a conversa não mostra se houve compra, e o aviso de gravação ficou sem confirmação.

## Casos-limite

- A conversa é escrita, como WhatsApp ou e-mail: não rode. Siga `definir-negociacao` ou `definir-feedback-de-cliente`.
- O atendimento é com uma empresa e não com uma pessoa cliente: não rode. Siga `definir-negociacao`.
- A pessoa cliente não se identificou: grave sem pessoa, e o interesse fica sem pessoa até ela se identificar.
- O áudio local falha na transcrição: pare e diga, sem escrever o briefing de um texto vazio.
- A nota de reunião não tem a transcrição: pare e peça o áudio.

## Pegadinhas

- A ferramenta de notas escreve um resumo com campos de reunião, como tarefas da sprint. Esse resumo não vale como briefing e não se edita.
- A transcrição erra o nome da marca e atribui as falas à voz errada. O briefing corrige os dois, e a transcrição bruta guarda como saiu.
- A grafia errada que a transcrição deu a um produto parece lixo a descartar. É a forma como a próxima transcrição vai escrever o produto, então vai para as variações de nome do produto.
- Gravar a conversa pede aviso e consentimento da pessoa cliente. O `Aviso de gravação` é a frase do projeto, e esta skill não a escreve.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
