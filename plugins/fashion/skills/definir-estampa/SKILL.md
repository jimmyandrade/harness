---
name: definir-estampa
description: Use essa habilidade sempre que chegar a foto ou a descrição de um tecido estampado, ou for cadastrar, corrigir ou ligar uma estampa a um tecido, mesmo sem dizer estampa. NÃO use para criar o desenho, cadastrar o tecido, a composição, a aplicação nem o produto.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.5.1"
  related:
    - anexar-arquivo-no-notion
    - definir-composicao-textil
    - definir-tecido
    - identificar-duplicata
    - procurar-fonte-de-dados
---

# Definir estampa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# Nomes de banco e de campo: o projeto define. Vazios, use `procurar-fonte-de-dados` antes de perguntar.
# `Banco de estampas`: uma página por estampa, ligada ao tecido.
"Banco de estampas": ""
# `Campo da foto da estampa`: campo de arquivo que guarda a foto da estampa.
"Campo da foto da estampa": ""
# `Data de corte para cadastro completo`: a estampa criada antes dela não é cobrada do que falta. Vazia, toda estampa é cobrada.
"Data de corte para cadastro completo": ""
# `Formato do nome provisório`: como nomear a estampa que ainda não tem nome.
"Formato do nome provisório": "tema, elemento, versão e data"
```

## Instruções

### Passo 1

Toda estampa criada, revisada ou escolhida para uso tem um registro, um só por estampa.

A estampa é do tecido. Ela se liga ao tecido que a tem e nunca ao produto nem à variante: a variante chega à estampa pelo tecido dela. Um tecido que falta é cadastrado por `definir-tecido` antes da estampa.

Os nomes vêm das instruções do projeto. Com `Banco de estampas` vazio, use `procurar-fonte-de-dados`, dizendo que o banco guarda estampas e que precisa de nome, motivo e foto. Não mude a estrutura do banco.

### Passo 2

Leia de novo o `Banco de estampas` agora, filtrado pelo nome e pelo motivo. Antes de criar, busque com `identificar-duplicata`, comparando também a imagem, o arquivo e as variações, porque nomes parecidos e arquivos repetidos escondem a mesma estampa. Se a estampa já existe, reaproveite-a e ligue ao tecido, sem criar outra.

O motivo, como uma flor, é um campo da estampa. Uma aplicação do mesmo motivo é outro registro, e a estampa não se relaciona com ela.

Uma flor pode ser a estampa de um tecido ou uma aplicação numa variante, e a aplicação de uma variante pode parecer a estampa do tecido de outra. Confira qual é antes de cadastrar: estampa é do tecido, aplicação é da variante.

### Passo 3

Cadastre a estampa com o nome, o motivo, a foto e o tecido. Sem um nome, dê um provisório no `Formato do nome provisório` e diga que ele é provisório. Os nomes das propriedades vêm do mapeamento de dados do projeto. A foto vai em `Campo da foto da estampa`. Com o campo vazio, use `procurar-fonte-de-dados` para achar o campo de arquivo do banco. O arquivo local sobe como `anexar-arquivo-no-notion` manda.

Outra estampa na variante é outro tecido: cadastre a estampa no outro tecido e deixe a do tecido antigo como está. Corrigir uma estampa ligada a mais de um tecido muda todos eles, então avise antes de gravar.

### Passo 4

Registre a linha da marca, quando o projeto tem linhas. Uma estampa não entra numa linha só por ser bonita: pergunte se ela sustenta a linguagem daquela linha ou puxa para outra. Na indecisão sobre a linha ou o uso, registre `Em dúvida` com o motivo, como para qual outra linha ela puxa e por quê. Antes de usar a estampa numa simulação, confira se ela está bloqueada para a linha.

Registre o acabamento ou o efeito que a estampa pede, como textura, brilho ou granulação, porque ele muda os filtros e a finalização.

Registre o estado: em tratamento ou pronta para simulação. Marque ao fim de cada rodada de ajuste. Com a cor ainda em teste, ela está em tratamento e não é simulada em peça como versão final.

Os nomes desses campos e das linhas vêm do mapeamento de dados do projeto. Sem o campo no banco, diga o que ficou sem onde gravar e pergunte se anota no corpo da página.

### Passo 5

Uma mudança que altera muito a aparência, como um filtro ou uma manipulação, cria uma versão nova, `V1`, `V2`, num registro próprio, e a anterior fica para comparar. Versão nova não é duplicata. Corrigir um dado do cadastro continua no mesmo registro.

Um estudo, com várias versões feitas para testar a técnica, também entra: um registro por versão, em tratamento, com a palavra estudo no nome. O corpo leva a receita, como o arranjo, as camadas, a escala, a opacidade e a semente. O que se aprendeu, o que foi descartado e as fontes vão num comentário datado, com a menção às outras versões. O tecido, a linha e as medidas que faltam ficam escritos como pendentes, sem cobrar a pessoa.

Cada versão leva os arquivos que a refazem sozinha: o desenho de origem, os motivos recortados, o módulo, a cartela e o JSON das posições. Um motivo usado em duas versões vai nas duas. Sem campo de arquivo no banco, os arquivos vão no corpo da página, como `anexar-arquivo-no-notion` manda, e a resposta recomenda o campo.

Nunca apague a pasta do computador nem a mova para a Lixeira, nem quando a pessoa pede para removê-la: quem apaga é a pessoa. Baixe cada arquivo do registro, compare com o da pasta e diga que ela já pode ser apagada, com o caminho. No máximo, ofereça o comando para a pessoa executar.

### Passo 6

Cobre da pessoa o que falta de cada estampa nova. Estampa nova é a criada depois de `Data de corte para cadastro completo`. Pergunte o nome, o motivo e o que mais o banco pede, e exija a foto. Não invente o que a foto não mostra.

Sem a foto, a estampa fica pendente: diga o que falta. A estampa criada antes da data de corte não é cobrada e o que falta nela não vira pendência, porque muitas estampas antigas não têm foto isolada.

### Passo 7

Na resposta, dê o link de cada estampa criada ou mudada e do tecido ligado, e diga o que ficou pendente.

## Problemas comuns

### Estampa ligada ao produto

Se você ligar a estampa ao produto ou à variante, outra variante do mesmo produto com outra estampa fica errada.

1. Ligue a estampa ao tecido.
2. A variante chega à estampa pelo tecido dela.

### Estampa criada sem buscar

Se você criar a estampa sem buscar, o banco fica com duas para o mesmo desenho.

1. Leia o banco de novo pelo nome e pelo motivo.
2. Busque com `identificar-duplicata`.
3. Reaproveite a que existe.

### Foto inventada

Se você gravar a estampa sem a foto como se estivesse completa, o cadastro parece pronto sem estar.

1. Cobre a foto.
2. Deixe a estampa pendente até ela chegar.

### Nome de banco inventado

Se você usar um nome de banco que o projeto não definiu, a escrita cai no banco errado.

1. Leia `Banco de estampas` nas instruções do projeto.
2. Vazio, use `procurar-fonte-de-dados`.
3. Não invente um nome.

### Estampa na linha errada

Se você classificar a estampa sem perguntar se ela sustenta a linguagem da linha, ela entra na coleção errada e ninguém lembra por que foi posta ali.

1. Pergunte se ela puxa para outra linha.
2. Na dúvida, registre `Em dúvida` com o motivo.

### Pasta liberada antes da conferência

Se você disser que a pasta pode ser apagada só porque o envio não deu erro, um arquivo esquecido ou danificado se perde.

1. Compare a lista da pasta com a dos registros: nenhum arquivo fica de fora.
2. Baixe cada arquivo do registro e compare com o local.
3. Só então diga que a pasta pode ser apagada. Não a apague nem a mova.

### Versão que apaga a anterior

Se você trocar a foto da estampa por uma muito diferente no mesmo registro, a comparação se perde e o tecido antigo passa a mostrar o desenho novo.

1. Crie a versão nova.
2. Deixe a anterior como está.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Esta é a foto do tecido novo, com flores de papoula

Busquei a estampa pelo nome e pelo motivo e não achei. Perguntei o nome e o que a foto não mostra, cadastrei a estampa com a foto e a liguei ao tecido. Não liguei a estampa ao produto.

### Essa estampa de flores já existe?

Li o banco pelo nome e pelo motivo. A estampa existia: reaproveitei e liguei ao novo tecido, sem criar outra.

### guarda no banco o estudo dessa estampa e apaga a pasta

Criei um registro por versão, com a receita e os arquivos no corpo, porque o banco não tinha campo de arquivo. Comentei o que cada versão ensinou, baixei os arquivos para comparar e disse que a pasta já podia ser apagada, com o comando para a pessoa executar.

## Casos-limite

- O tecido não está cadastrado: cadastre-o por `definir-tecido` antes.
- A estampa é antiga e não tem foto: não cobre, se for anterior à data de corte.
- A estampa serve a mais de um tecido: corrija com aviso, porque a correção vale para todos.
- A pessoa pede para criar ou repetir o desenho: isso não é cadastro.
- O projeto não tem linhas de marca: não pergunte a linha.
- Um parâmetro de banco ou de campo está vazio nas instruções do projeto: use `procurar-fonte-de-dados`.

## Pegadinhas

- O produto parece o dono da estampa. O dono é o tecido, e a variante chega a ela pelo tecido.
- Estampa e aplicação do mesmo motivo parecem uma coisa só. São registros independentes.
- Uma flor parece sempre estampa. Pode ser aplicação, e a aplicação de uma variante pode parecer a estampa do tecido de outra: confira qual é.
- Uma correção parece valer para um tecido só. Vale para todos os que usam a estampa.
- Duas versões da mesma estampa parecem duplicata. A mudança grande de aparência é versão, com registro próprio.
- A foto do tecido não é a foto da estampa isolada. Muitas estampas antigas só têm a foto da peça.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
