---
name: cadastrar-colecao
description: Cadastra, atualiza e revisa uma coleção ou um drop, com conceito, resumo e histórico das mudanças. Usada quando a pessoa quer criar, renomear, planejar ou conferir uma coleção ou drop. NÃO serve para cadastrar look ou peça nem definir preço.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - cadastrar-look
    - identificar-duplicata
    - procurar-antes-de-perguntar
    - evoluir-habilidade
---

# Cadastrar coleção

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# Nomes de banco: o projeto define. Vazios, use `procurar-antes-de-perguntar` antes de perguntar.
"Banco de coleções": ""
"Banco de drops": ""
"Banco de produtos": ""
"Banco de personas": ""
"Banco de cores": ""
"Bancos de materiais": []
"Banco de estampas": ""
"Banco de aplicações": ""
"Banco de tendências": ""
# `Banco de ciclos` guarda o que ficou para os próximos ciclos de criação.
"Banco de ciclos": ""
# `Fontes de referência de coleção` são as páginas de método a ler, em ordem de prioridade.
"Fontes de referência de coleção": []
# `Propriedade dos arquivos da coleção` é onde ficam mídias e documentos gerais da coleção.
"Propriedade dos arquivos da coleção": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Antes de criar, procure no `Banco de coleções` e no `Banco de drops` pelo nome, pelas variações de nome e pelo código, com `identificar-duplicata`. Registros parecidos e distintos ficam separados, marcados como "não confundir" quando o banco tem essa relação.

Na coleção, todas as peças têm o mesmo conceito, e ela começa e termina. O drop puxa elementos de outras coleções e cria elementos novos, para uma ação ou um momento. Sem saber qual dos dois é, pergunte.

### Passo 2

Leia as `Fontes de referência de coleção`, na ordem. O que os bancos já têm, como peças, personas, cores, materiais, estampas, aplicações e tendências, vem deles. Uma coleção ou uma peça pode ainda não estar lá.

A narrativa vem antes das peças. Com a história ainda aberta, diga que pesquisa falta, como a do público, dos hábitos e dos lugares que ele frequenta, e não trate o conceito como fechado.

Uma aposta que não se liga à narrativa é apontada antes de entrar na coleção.

### Passo 3

Leia o modelo de saída `resumo-de-colecao` quando for gerar a saída. Preencha com o que a pessoa ou a fonte afirmou, e deixe o resto como pergunta aberta.

Na matriz de implantação, o que não cabe no prazo ou no esforço de agora ganha um substituto, para não ficar um buraco, ou vai para o `Banco de ciclos`.

Grave cada valor na propriedade própria do registro, como nome, variações, código, tipo, conceito, slogan, data de lançamento e relações, no formato que ela descreve.

### Passo 4

Arquivos da coleção e do cronograma dela, como referências, PDFs, planilhas, apresentações, croquis, fotos de tecidos e moodboards, ficam na `Propriedade dos arquivos da coleção`, e não só no corpo. O que pertence a uma peça, produção, custo ou oportunidade fica também no banco dela, quando ele tem propriedade para isso.

Antes de concluir a criação ou a revisão do cronograma, confira os arquivos anexados e diga o que falta. Sem arquivo aplicável, siga sem anexo vazio.

### Passo 5

Mudança de arquitetura é criar, renomear, fundir, separar, mover, relacionar ou reclassificar uma coleção, um drop ou um agrupamento. Vale também para variação de nome, código, tipo, hierarquia, desambiguação, conceito estrutural e status. Ao renomear, guarde o nome antigo nas variações.

Na mesma execução, comente na página de cada entidade afetada: data, hora e fuso, valor anterior, valor novo, motivo, quem pediu ou aprovou e relações afetadas, com as alternativas rejeitadas que ajudam a entender a decisão. O corpo da página e a resposta da conversa não substituem o comentário.

Antes de dizer que terminou, confira as propriedades e os comentários em todas as páginas afetadas. Sem o comentário, a mudança não está concluída: diga o que falta.

### Passo 6

Entregue o link de cada registro, o que ficou sem preencher e os arquivos que faltam. Os looks da coleção seguem `cadastrar-look`.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Drop cadastrado como coleção

Se você cadastrar como coleção uma ação que mistura coleções anteriores, o catálogo ganha um conceito que não existe.

1. Confira se as peças têm o mesmo conceito e se há começo e fim.
2. Sendo ação com elementos de outras coleções, cadastre o drop.

### Mudança sem comentário

Se você só trocar o valor, ninguém sabe depois o que mudou nem por quê.

1. Comente em cada página afetada, com o valor anterior e o novo.
2. Confira os comentários antes de concluir.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### cria a coleção Aurora

Procurei nos dois bancos, não achei, registrei o nome e o conceito informado e deixei a narrativa como aberta, com a pesquisa que falta.

## Casos-limite

- A pessoa não sabe o motivo da mudança: registre que não foi informado.
- O banco não tem uma propriedade, como código: diga qual falta e não a crie sem o sim.
- A pessoa só quer consultar: responda e não altere nada.

## Pegadinhas

- O corpo da página parece servir de arquivo e de histórico. Arquivo vai na propriedade, e a mudança vai no comentário.
- Uma coleção com história incompleta parece pronta para virar peça. A aposta solta é a que depois parece ter sido ruim.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
