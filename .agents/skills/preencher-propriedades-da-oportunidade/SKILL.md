---
name: preencher-propriedades-da-oportunidade
description: Preenche as propriedades de uma edição de oportunidade com o que a fonte diz, como ingresso, taxa, links, local, etiqueta de e-mail e regra de participação por dia. Usada no cadastro da edição ou quando chega um dado novo dela. NÃO serve para cadastrar a edição, revisar o corpo, criar o grupo nem inscrever.
allowed-tools: notion:notion-fetch notion:notion-update-page notion:notion-create-comment
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - criar-oportunidade
    - revisar-oportunidade
    - definir-grupo-de-oportunidades
    - definir-local-fisico
    - definir-localidade-geografica
    - definir-empresa
    - organizar-emails
    - escrever-data
    - evoluir-habilidade
---

# Preencher propriedades da oportunidade

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```
## Instruções

### Passo 1

A lista de oportunidades e o nome de cada propriedade vêm do mapeamento de dados do projeto, no workspace conectado. Se a lista não estiver nessa conexão, pare. Não use a lista de outro workspace. Este texto usa os conceitos: o ingresso do visitante, a taxa do expositor, as taxas por duração, a taxa variável, o link de inscrição, o e-mail da organização, os links não oficiais, a empresa ou local, a localidade, a etiqueta de e-mail do grupo, a etiqueta de e-mail da edição e a regra de participação por dia.

Quando `criar-oportunidade` chama esta habilidade, os valores entram na mesma gravação da edição nova. Numa edição que já existe, grave na página dela. Um valor sem propriedade no mapeamento fica na lista do fim, como `criar-oportunidade` manda, e não vai no corpo.

### Passo 2

O ingresso do visitante é o que paga quem visita. A taxa do expositor é o que paga quem expõe. Gratuidade para um público restrito, como compradores credenciados, não preenche nenhuma das duas.

Quando a taxa da marca varia entre 1 dia e 2 dias, preencha os dois campos numéricos de taxa por duração. O campo de texto da taxa só recebe taxa variável ou condicional, como a partir de, lote, porcentagem ou metragem. A propriedade de taxa é a fonte prioritária: o valor achado em notas, transcrição, PDF ou formulário migra para ela e some da nota quando fica redundante, mas a fonte fica se for preciso para auditoria. Taxa nunca vai no corpo.

### Passo 3

Sem URL no texto, o link de inscrição fica vazio. O e-mail da organização vai na propriedade dele. Links não oficiais recebem só URL.

Quando a pessoa envia o link completo de uma página específica de uma plataforma de ingressos e o link oficial ou o de inscrição está vazio, genérico ou menos específico, troque-o pelo específico na oportunidade existente, sem criar outra. Duas URLs da mesma plataforma com o mesmo identificador são a mesma oportunidade.

### Passo 4

O local e a localidade seguem `definir-local-fisico`, que confirma o nome do espaço e o endereço e cadastra a empresa do local pelo `definir-empresa`. A empresa fora da lista, com o nome do espaço e o endereço vindos da fonte, é cadastrada na mesma resposta, sem perguntar. A localidade que falta segue `definir-localidade-geografica`. Esta habilidade não cria empresa nem localidade por conta própria: chama essas habilidades e vincula o resultado. Nunca use o estado como aproximação da cidade.

### Passo 5

A etiqueta de e-mail da edição guarda o nome inteiro da etiqueta que a caixa aplica às conversas desta data, não o identificador: a busca da caixa usa o nome, e o identificador muda de uma conta para outra. Quando a etiqueta é renomeada, o campo muda junto.

Grave o nome da etiqueta de e-mail da edição mesmo sem conversa ainda: a etiqueta de e-mail do grupo, uma barra, a data da edição em AAAA-MM-DD, um hífen e o nome da edição. A etiqueta em si é criada pela primeira conversa que a recebe, por `organizar-emails`, ou agora, quando a sessão tem o e-mail conectado. O Gmail não leva a etiqueta do grupo junto com a da edição: a conversa recebe as duas, e a que trata de mais de uma edição recebe a de cada uma.

### Passo 6

A regra de participação por dia diz se a edição aceita a marca numa parte dos dias ou exige todos. Grave-a só com fonte: o regulamento, o formulário, o cartaz ou a palavra da organização. Um formulário que só oferece o pacote de todos os dias exige todos, mesmo sem dizer.

O trecho e a página, ou quem disse, vão num comentário da edição, com a data no formato que `escrever-data` manda. Sem fonte, a regra fica não informada e a pendência vai nas notas de curadoria. Não copie a regra de outra edição do grupo nem de outra feira. O grupo só recebe a regra quando a organização diz que ela vale para toda edição, por `definir-grupo-de-oportunidades`.

### Passo 7

Diga na resposta os valores gravados e, para a regra de participação por dia, a fonte. Liste os valores que ficaram sem propriedade.

### Passo 8

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Entrada trocada

Se você marcar a taxa do expositor ou o ingresso do visitante porque um público restrito entra de graça, a taxa ou o ingresso sai errado.

1. Gratuidade para um público restrito não preenche essas duas.
2. Deixe as duas vazias quando o texto não disser a taxa de quem expõe nem o ingresso de quem visita.
3. Não invente o valor.

### Edição sem etiqueta de e-mail

Se você deixar a etiqueta de e-mail da edição vazia, as conversas dela ficam só na pasta geral das oportunidades e a pessoa não as acha por edição.

1. Grave o nome da etiqueta junto com as outras propriedades.
2. A etiqueta fica dentro da do grupo, com a data da edição em AAAA-MM-DD e o nome da edição.
3. Grupo com a etiqueta de e-mail vazia: pare e passe para `definir-grupo-de-oportunidades`, que grava o nome dela.

### Regra de participação deduzida

Se você gravar que a edição aceita um dia só porque outra edição ou outra feira aceitava, a marca se inscreve ou pede uma data que a organização não oferece.

1. Grave a regra só com fonte desta edição, citada num comentário com a data.
2. Sem fonte, deixe não informada e anote a pendência nas notas de curadoria.
3. Não copie do grupo, a não ser que a organização diga que vale para toda edição.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### cadastre o Festival Rota Sul de sábado, 12/12/2026 e domingo, 13/12/2026. O grupo existe, com a etiqueta de e-mail `Projetos/Oportunidades/Festival Rota Sul`.

a edição recebeu a etiqueta de e-mail `Projetos/Oportunidades/Festival Rota Sul/2026-12-12 - Festival Rota Sul`, na mesma gravação do cadastro. A etiqueta no Gmail fica para a primeira conversa que a receber.

### o formulário da Feira Exemplo só oferece o pacote de 23 a 25/01

a regra de participação por dia ficou como só todos os dias, com o trecho do formulário e a data da leitura num comentário da edição. A resposta disse a regra e a fonte.

## Casos-limite

- O texto não traz URL: o link de inscrição fica vazio.
- A empresa do local não está na lista e a fonte traz o nome do espaço e o endereço: cadastre por `definir-local-fisico`, sem perguntar. Sem o endereço, ou com a localidade fora da lista, a pergunta é a dela.
- A edição tem um dia só: a regra de participação por dia fica não informada, a não ser que a fonte diga.
- A organização responde que aceita um dia só: grave a regra com quem disse e a data, num comentário.

## Pegadinhas

- Entrada gratuita para um público restrito parece o ingresso do visitante ou a taxa do expositor. Não é nenhuma das duas.
- "Link na bio" parece um endereço. Sem URL, o campo fica vazio.
- A etiqueta de e-mail parece nascer quando chega a primeira conversa. O nome dela é da edição desde o cadastro.
- Um formulário que só lista o pacote completo não diz que exige todos os dias. Exige, porque não há como escolher uma parte.
- A regra de uma edição parece valer para a próxima do mesmo grupo. As regras variam de uma oportunidade para outra.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
