---
name: completar-despesa-de-compra
description: Use essa habilidade sempre que uma despesa vier de uma compra online ou no cartão e faltar a recebedora, o comprovante ou quem pagou, mesmo sem dizer completar. NÃO use para lançar o gasto, cadastrar a empresa ou o cartão, nem para venda.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.5.0"
  related:
    - anexar-arquivo-no-notion
    - definir-cartao
    - definir-empresa
    - evoluir-habilidade
    - identificar-duplicata
    - lancar-despesa-da-empresa
---

# Completar despesa de compra

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```
## Instruções

### Passo 1

A despesa de uma compra online ou no cartão já foi lançada por `lancar-despesa-da-empresa`. Completar a recebedora, o comprovante e quem pagou, a partir do pedido da compra, é esta habilidade. Se a despesa ainda não existe, volte para `lancar-despesa-da-empresa`.

```mermaid
flowchart LR
  A{O que falta na despesa?} -->|recebedora| R[Passo 2]
  A -->|comprovante| C[Passo 3]
  A -->|cartão, conta ou pagador| P[Passo 4]
  A -->|lançar o gasto| L[lancar-despesa-da-empresa]
```

### Passo 2

Antes de completar, confira que o pedido é o desta despesa, pelo número, pelo valor e pela data. Dúvida ou confusão com outra despesa, como dois pedidos na mesma loja: compare as duas. Distintas, ligue-as em `Não confundir com` e comente em ambas, como `identificar-duplicata` e `lancar-despesa-da-empresa` mandam. Sem prova, pergunte antes de anexar.

Compra de outra conta da plataforma, que a conta aberta na sessão não vê, devolve acesso negado: use o texto que a pessoa colou e os arquivos da nota que ela baixou: leia o XML com o script e anexe o PDF e o XML. O que ela não enviou, como o vendedor e o link, fica como pendência num comentário datado, sem pedir a conta de outra pessoa.

Quando a evidência traz só o nome da fatura do cartão ou o da plataforma, abra o pedido da compra e o anúncio, só para ler, e procure o vendedor. A plataforma e a instituição de pagamento não são a recebedora quando o vendedor é outro.

Uma compra de marketplace pode ter mais de um envio, cada um com o seu vendedor e a sua nota fiscal. Leia o vendedor e a nota de cada envio, e não só os do checkout: a despesa liga uma recebedora por emitente, e o bem não leva a vendedora como empresa proprietária, que é a dona do bem. As vendedoras de uma mesma compra também se ligam entre si em `Não confundir com`, nas duas páginas, e a relação se confere nas duas. Quando a relação da recebedora aceita uma só empresa, não mude a lista: ligue a do maior valor e registre as outras num comentário datado, com o motivo.

A nota fiscal do pedido traz a razão social e o CNPJ de quem emitiu. Com eles, siga `definir-empresa` para cadastrar a recebedora e ligue-a à despesa. Sem a nota, deixe a recebedora como pendência e diga o que a resolve. Uma verificação de segurança do site não se contorna: espere que passe sozinha e, se não passar, peça à pessoa que a conclua.

### Passo 3

Compra com nota fiscal: baixe o PDF e o XML de cada nota, de todos os envios, sem pedir o sim, e anexe os arquivos com `anexar-arquivo-no-notion`. Numa sessão em que baixar arquivo exige o sim da pessoa, peça uma vez, nomeando o PDF e o XML de cada nota, para não anexar só um dos dois. A nota fica no arquivo da despesa, junto com os comprovantes que já estão. Comprovante que não abre ou não sobe segue `lancar-despesa-da-empresa`: diga o motivo e não marque como anexado.

Compare o valor de cada nota com o preço registrado do bem e a soma das notas com o total pago. Diferença: leia o item, o frete, o desconto e o tipo de pagamento de cada nota com `scripts/nfe_summary.py`, mostre as contas e as hipóteses, e deixe o preço do bem como está até a pessoa decidir qual vale. Não deixe a diferença como pendência sem essa leitura.

Compare o destinatário da nota com a pessoa ou a empresa que comprou. Quando a nota sai em nome de pessoa física numa compra da empresa, diga isso na resposta e grave num comentário datado da página da despesa, não na observação nem no corpo. É um fato do cadastro, não uma orientação fiscal. Quando a pessoa decide manter a nota assim, registre a decisão e a data.

Compra paga com o dinheiro que já estava numa conta de pagamento, como o saldo de um marketplace, tem o meio de saldo de conta de pagamento: o valor sai na hora, sem fatura nem parcela, e não é Pix nem cartão. A conta de pagamento vai em quem pagou. Se ela financiou ou parcelou a compra, o meio é o do crédito. Sem esse meio na lista de meios, deixe-o vazio, diga qual é o mais próximo e não mude a lista.
Sem nota fiscal, capture as telas dos detalhes da compra, com valor, data, situação, meio de pagamento, número da transação e produto, e anexe como comprovante mínimo. Confira os anexos na página salva antes de marcar a conciliação como comprovada.

### Passo 4

Compra paga no cartão: siga `definir-cartao` para achar ou cadastrar o cartão e ligar a despesa a ele. A pessoa titular do cartão é quem arcou com o dinheiro, e a conta vinculada ao cartão é a conta que pagou, quando a pessoa confirma. A compra continua da empresa, e a regra de quem pagou de `lancar-despesa-da-empresa` vale para a dívida com a pessoa.

Grave o final do cartão e as parcelas nas observações da despesa quando a lista não tem campo para elas. Confira o vínculo salvo nos dois lados antes de dizer que ligou.

### Passo 5

Responda com o link da despesa e diga, para cada ponto, o que foi completado e o que ficou pendente: recebedora, comprovante, cartão, conta e pagador.

O histórico da conferência, a decisão da pessoa e cada pendência entram como comentário datado na página da despesa, um por conferência, nunca como texto que substitui a observação anterior. Uma pendência resolvida na observação ganha a data e o desfecho, e a conversa fica no comentário.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Recebedora deixada como a plataforma

Se você vincular a despesa à plataforma da compra porque o nome dela está no comprovante, a despesa fica sem o vendedor e sem o CNPJ.

1. Abra o pedido e leia o vendedor e a nota fiscal.
2. Cadastre o emitente com `definir-empresa`.
3. Ligue essa empresa como recebedora.

### Vendedor do checkout para todos os envios

Se você ligar uma só recebedora à compra porque o checkout mostra um vendedor, a vendedora de outro envio fica sem ligação.

1. Abra a página de cada envio e leia o vendedor e a nota fiscal dele.
2. Cadastre cada emitente com `definir-empresa` e ligue as recebedoras à despesa. A relação que aceita uma só empresa fica com uma, e as outras vão num comentário datado.
3. Ligue as vendedoras entre si em `Não confundir com`, nas duas páginas.
4. Sem a nota de um envio, deixe a recebedora dele como pendência e registre num comentário datado o que a resolve.

### Só um dos dois arquivos da nota

Se você anexar só o XML, ou só o PDF, a despesa fica com meia comprovação, e a pessoa cobra o outro.

1. Peça o sim, quando a sessão o exige, uma vez, para o PDF e o XML de cada nota.
2. Anexe todos, somando aos que já estão.
3. Releia a propriedade e diga o que está anexado.

### Nota fiscal pedida à pessoa

Se você pedir o sim para baixar a nota fiscal, a pessoa responde o que já disse, e o comprovante demora.

1. Baixe o PDF e o XML da nota.
2. Anexe os dois à despesa.
3. Diga o que foi anexado.

### Compra sem comprovante em arquivo

Se você deixar a despesa sem anexo porque não há PDF, a conciliação fica sem prova.

1. Capture as telas dos detalhes da compra.
2. Anexe como comprovante mínimo.
3. Confira os anexos na página antes de marcar a conciliação.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### completa a despesa da galoneira: falta a empresa, o comprovante e quem pagou

Abri o pedido no marketplace e a nota fiscal trouxe o emitente e o CNPJ. Cadastrei a empresa e a liguei como recebedora. Baixei o PDF e o XML da nota e os anexei. A nota saiu em nome de pessoa física, e anotei isso. Achei o cartão de pessoa física na lista de cartões, liguei a despesa a ele e registrei as 10 parcelas nas observações.

## Casos-limite

- A compra tem mais de um envio e cada um mostra um vendedor: ligue uma recebedora por emitente e registre a diferença num comentário datado.
- O pedido não mostra o vendedor nem tem nota fiscal: deixe a recebedora como pendência e anexe as telas como comprovante mínimo.
- O valor de uma nota difere do preço pago do bem: mostre as contas e as hipóteses, não altere o preço e não escreva ao vendedor sem a decisão da pessoa.
- A nota fiscal ainda não foi gerada: anexe as telas e volte quando ela existir.
- O cartão não está na lista: siga `definir-cartao` para cadastrá-lo.
- A despesa já tem comprovantes: some os novos, sem tirar os que já estão.

## Pegadinhas

- O nome que aparece no cartão ou na plataforma parece a recebedora. O vendedor e o CNPJ estão na nota fiscal do pedido.
- A nota fiscal parece pedir autorização para baixar. A pessoa já autorizou o PDF e o XML.
- O vendedor do checkout parece valer para a compra toda. Cada envio de um marketplace tem o seu vendedor e a sua nota.
- Um dos arquivos da nota parece bastar. O PDF e o XML de cada nota entram juntos.
- Uma compra sem PDF parece sem comprovante. As telas do detalhe valem como comprovante mínimo.

## Scripts disponíveis

- `python3 scripts/nfe_summary.py <nota.xml>...`: o emitente, o destinatário, os itens, os totais e o tipo de pagamento de cada nota, e a soma dos totais.

1. Rode o script nos XML das notas antes de comparar com o preço pago.
