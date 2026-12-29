---
name: lancar-despesa-pessoal
description: Use essa habilidade sempre que for buscar ou registrar um gasto pessoal, como compra, fatura, parcela ou boleto de uma pessoa, mesmo sem dizer lançar. NÃO use para gasto da empresa, nem para cadastrar o contrato ou a dívida.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page notion:notion-update-data-source notion:notion-create-comment
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.7.0"
  related:
    - anexar-arquivo-no-notion
    - definir-grafia
    - definir-obrigacao-financeira
    - evoluir-habilidade
    - identificar-duplicata
    - lancar-despesa-da-empresa
    - escrever-valor-monetario
---

# Lançar despesa pessoal

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
"Moeda": "BRL"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Gasto pessoal é esta habilidade: compra, fatura, parcela, boleto ou pagamento de uma pessoa. Gasto da empresa fica com `lancar-despesa-da-empresa`, e o contrato ou a dívida que gera as cobranças fica com `definir-obrigacao-financeira`. A despesa pessoal nunca entra na lista da empresa, mesmo quando a pessoa é sócia.

```mermaid
flowchart LR
  Q{O gasto é?} -->|pessoal| A[Lança aqui]
  Q -->|da empresa| E[lancar-despesa-da-empresa]
  Q -->|incerto| P[Pergunta a finalidade]
  A --> O{Vem de contrato ou dívida?}
  O -->|sim| D[definir-obrigacao-financeira]
  O -->|não| C[Despesa avulsa]
```

### Passo 2

A pessoa informa o data source na execução, que é a lista de despesas dela. Sem essa indicação, use a lista do mapeamento de dados do projeto, com os nomes de propriedade dele. Se a lista não estiver no workspace conectado, pare. Não use a lista de outra pessoa nem de outro workspace. Busque antes de criar, pelo recebedor, valor, vencimento e parcela. Fatura e comprovante da mesma cobrança são uma despesa só.

Dúvida ou confusão entre duas despesas, em qualquer passo: compare recebedor, pedido ou fatura, valor, datas e parcela. Distintas, ligue as duas em `Não confundir com` e comente em ambas, como `identificar-duplicata` manda. Sem a relação na lista, crie a autorrelação `Não confundir com`, sem pedir o sim. Sem prova de que são distintas, pergunte e não ligue.

### Passo 3

Antes de qualquer gravação, confira e marque este checklist com o que a evidência e o contexto já sustentam:

- [ ] Produto ou serviço exato e finalidade do gasto, confirmados pela pessoa ou discriminados na evidência.
- [ ] Natureza pessoal ou da empresa, sem confundir quem pagou com quem deve.
- [ ] Dados necessários à categoria e aos vínculos aplicáveis no mapeamento: por exemplo, o veículo ou a obrigação a que o gasto pertence.
- [ ] Valor, datas e situação do pagamento sustentados pela evidência, conforme o tipo de cobrança.
- [ ] Busca de duplicata concluída antes de criar.

O recebedor e a modalidade Pix não identificam o produto nem sua finalidade. Dizer apenas “despesa pessoal” ou “despesa da empresa” só confirma a natureza. Consulte o contexto e os registros relacionados; reúna as perguntas que faltam, espere as respostas e só depois grave. Não repita perguntas já respondidas nem exija campos sem relação com o gasto. Não use nome genérico de recebedor como substituto da identificação.

Use apenas categorias e relações existentes, sustentadas pelos dados confirmados. Sem propriedade de categoria no mapeamento, informe a limitação; não crie a propriedade nem grave uma categoria inventada no corpo. Isso não impede registrar um gasto já identificado com os vínculos disponíveis. Uma informação opcional ausente não substitui a identificação obrigatória do produto e da finalidade.

```mermaid
flowchart LR
  A[Confere a identificação e a classificação] --> B{Falta informação necessária?}
  B -->|sim| C[Pergunta e aguarda sem gravar]
  C --> A
  B -->|não| D[Grava ou complementa o lançamento existente]
```

Grave o nome curto, o valor original, o vencimento e, quando houver, a parcela no formato número/total e a obrigação de origem. Fatura em aberto não tem data de pagamento. Pagamento só entra com comprovante: data, valor pago, e juros ou multa como a diferença entre o pago e o original. Recibo do pagador num boleto não é comprovante. Quando outra pessoa paga, registre quem pagou, separado de quem deve. Não invente valor, data nem parcela. O histórico fica nos comentários, não no corpo.
O arquivo do comprovante fica na propriedade de arquivos da despesa, e a despesa é a fonte dele. O arquivo local sobe como `anexar-arquivo-no-notion` manda.
Não deixe o comprovante só no chat nem num arquivo temporário.

Todo comprovante fica na fonte de dados antes de ir por e-mail ou mensagem: primeiro grave, depois envie.

Comprovante de Pix para um prestador que fatura, como a tag de pedágio, não traz a fatura: ache-a no portal do prestador, no navegador da pessoa, pelo valor pago e pela data, e leia a fatura e a nota fiscal. O portal e a nota podem divergir: o valor original é o da nota fiscal e o valor pago é o do comprovante. Uma diferença que nenhum documento explica fica dita na descrição como não explicada e entra nas pendências. Não a grave como juros nem como multa.

O selo de situação do portal, como vencida, pode não ter mudado depois do pagamento: não o use como prova de que a cobrança segue em aberto.

Quando a pessoa que pagou não é a que deve, grave quem pagou em `Pago por`, separado de quem deve, e diga que o reembolso entre elas está pendente. A obrigação de reembolso existente muda só com o sim da pessoa.

A lista pessoal ou da empresa segue o histórico da obrigação: uma despesa do mesmo contrato já lançada numa lista decide onde esta entra. Se a fatura traz passagens de viagem da empresa, diga que a finalidade de cada passagem está pendente, sem trocar de lista sozinho.

A lista sem essa propriedade é limitação do banco: diga isso e recomende uma propriedade de arquivos.
A propriedade só é criada com a autorização da pessoa, e ela passa a ser regra da lista.

Para anexar o comprovante a uma mensagem ou a um e-mail, use o arquivo da despesa.

### Passo 4

Ao citar uma fatura vencida ou a vencer, diga o vencimento e o valor. Sem o valor, diga que falta e onde a pessoa o encontra.

### Passo 5

Confira a página salva e o anexo lido de volta. Ligue a despesa à obrigação, nos dois lados, somando à lista de despesas dela sem apagar as que já estão, e atualize a próxima ação da obrigação com o que mudou. Entregue a despesa, a obrigação ligada e as pendências. Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Comprovante sem identificação do gasto

Se você gravar só com recebedor, valor e data, a despesa entra sem saber o que foi comprado nem como categorizá-la.

1. Confira o checklist antes de gravar, inclusive ao complementar um registro.
2. Pergunte o produto ou serviço, a finalidade e os dados de classificação ainda ausentes.
3. Espere a resposta e atualize o mesmo lançamento, preservando o comprovante e sem duplicar.

### Comprovante só no chat

Se você gravar o pagamento e deixar o arquivo do comprovante só na conversa, a despesa perde a prova e o próximo anexo depende de a pessoa mandar o arquivo de novo.

1. Anexe o arquivo na propriedade de arquivos da despesa antes de qualquer envio.
2. Sem essa propriedade, diga a limitação, recomende a propriedade e crie-a só com a autorização da pessoa.
3. Ao anexar a um e-mail ou a uma mensagem, pegue o arquivo da despesa.

### Pessoal na lista da empresa

Se você lançar o gasto pessoal de uma pessoa sócia na lista da empresa, a contabilidade da empresa mistura as duas finanças.

1. Lance na lista de despesas da pessoa.
2. Pergunte a finalidade quando ela não estiver clara.

### Diferença entre o pago e a nota tratada como multa

Se você gravar a diferença entre o comprovante e a nota fiscal como juros ou multa sem documento que a separe, o registro afirma um fato que ninguém provou.

1. Grave o valor original da nota fiscal e o valor pago do comprovante.
2. Diga na descrição que a diferença não foi explicada e ponha a confirmação com o prestador nas pendências.
3. Preencha juros ou multa só quando um documento os separar.

### Fatura marcada como paga

Se você preencher a data de pagamento a partir da fatura, a cobrança some do radar antes de ser paga.

1. Deixe a data de pagamento vazia.
2. Complete quando chegar o comprovante.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### fatura da parcela 77 de 100 do consórcio do carro, vence dia 20

Lancei a despesa com o valor original, o vencimento e a parcela 77/100, ligada à obrigação do consórcio. A data de pagamento ficou vazia até o comprovante.

### lentes de contato para fantasia, já pagas

Lancei como despesa avulsa, sem obrigação, com o valor e a data de pagamento do comprovante.

## Casos-limite

- O valor está num PDF protegido por senha: lance com o vencimento, deixe o valor pendente e diga onde a pessoa o encontra.
- Pago com juros: o valor original fica o da fatura e o valor pago, o do comprovante.
- A finalidade era da empresa: siga `lancar-despesa-da-empresa`.

## Pegadinhas

- O comprovante identifica a transferência, não necessariamente a compra. Recebedor e Pix não são produto nem finalidade.
- Ser sócia da empresa parece tornar o gasto da empresa. A finalidade decide.
- Fatura com vencimento parece despesa paga. Sem comprovante, ela segue em aberto.
- O Pix parece completo sem a fatura. Ele só prova o valor e a data: a composição está no portal do prestador.
- O total do portal parece o valor original. A nota fiscal é a fonte do original, e o portal pode somar encargos que ela não tem.
- Quem aparece como origem do Pix parece uma pessoa estranha ao caso. O comprovante traz o nome civil: confira no cadastro, por `definir-grafia`, antes de dizer quem pagou.
- O Notion lê o trecho entre dois cifrões sem barra como fórmula: o valor em reais num texto segue `escrever-valor-monetario`.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
