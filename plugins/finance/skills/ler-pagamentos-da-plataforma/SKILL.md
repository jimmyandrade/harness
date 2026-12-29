---
name: ler-pagamentos-da-plataforma
description: Lê a lista de pagamentos e os recibos de uma plataforma, como o Airbnb, na conta em que a pessoa está logada e devolve, por pagamento, data, valor, forma, referência, período e parcelamento. Usada quando uma despesa pede o valor ou o comprovante de um pedido ou reserva. NÃO serve para pagar, ler a conversa do anfitrião, lançar a despesa nem cadastrar a hospedagem.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  aliases:
    - ler-pagamentos-do-airbnb
  related:
    - anexar-arquivo-no-notion
    - cotar-hospedagem
    - definir-hospedagem
    - definir-viagem
    - evoluir-habilidade
    - identificar-pagamento
    - lancar-despesa-da-empresa
---

# Ler pagamentos da plataforma

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `travel` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Siga a ordem de `definir-viagem`: MCP conectado, MCP a conectar, CLI, API, skill e, por último, o navegador na aba em que a pessoa já entrou.
Não entre na plataforma por ela.

A conta logada pode não ser a de quem comprou ou reservou: abra as informações pessoais da conta, leia o nome legal e diga qual conta é.
Se o pedido não aparece na lista, peça à pessoa que entre na conta certa, sem trocar de usuário por ela.

Quando só o navegador atende, diga uma vez que a leitura depende dele e proponha achar nas requisições de rede a API que a página chama, para chamá-la sem o navegador.

### Passo 2

A lista de pagamentos fica nas configurações da conta. Cada linha é um pagamento: situação (pago ou reembolsado), data, forma com os últimos dígitos, descrição do pedido ou da reserva, período e valor.

O período e a descrição da linha podem ser os do pedido ou da reserva como estão hoje, não os daquele pagamento.
Uma reserva prorrogada mostra o período novo em todas as linhas, inclusive na do pagamento inicial.
Nunca conclua pela lista que um pagamento inclui outro: some as linhas do mesmo pedido e compare com o recibo de cada uma.

No Airbnb, o caminho é este:

```mermaid
flowchart LR
  A[Configurações da conta] --> B[Pagamentos e recebimentos]
  B --> C[Seus pagamentos]
  C --> D[Linha do pagamento]
  D --> E[Recibo em PDF]
```

Cada linha traz a situação (Pago ou Reembolsado), a forma e o final, a cidade, o período da reserva e o valor.

### Passo 3

Abra o recibo clicando na linha da lista, na mesma sessão.
O link do recibo pode levar tokens da sessão e dar 404 fora dela: não o grave nem o cite como fonte.
Na aba do navegador, não acione a ação de imprimir, que trava a aba.

Leia do recibo o ID, a data e a hora do pagamento, a referência do pedido ou da reserva, quem vendeu ou hospedou, quem consta como comprador ou viajante, as unidades ou noites e o período do pagamento, o preço por unidade, o desconto, o total, o plano de parcelamento, a forma e o final do cartão.
Um campo que o recibo não mostra fica como "não lido", nunca completado de memória.

O comprador ou viajante e o final do cartão não dizem quem arcou com o dinheiro nem quem é o titular.
Isso se confirma no extrato do cartão ou da conta, por `identificar-pagamento`.

Quando a pessoa manda o extrato do cartão ou o comprovante Pix, case cada um com a linha da lista pelo código da reserva na descrição da cobrança, pelo valor e pela data.
No Airbnb, a descrição vem como `AIRBNB * <código da reserva>`, o mesmo código do recibo.
O comprovante Pix traz o nome e o CPF parcial de quem pagou: compare-os com o cadastro da pessoa, por `identificar-pagamento`.
O final de cartão que um extrato identifica serve aos outros recibos com o mesmo final, mas não prova que cada cobrança aparece nele.

### Passo 4

Baixe o PDF de cada recibo lido, sem perguntar, e anexe-o à despesa que já existe ou à que vai ser lançada, como `anexar-arquivo-no-notion` manda.
A leitura sem o PDF anexado não terminou.
No Chrome, baixe um recibo por vez e espere o arquivo chegar à pasta de downloads antes do próximo: o download pode levar minutos, e o segundo seguido na mesma aba pode ser descartado.
Se o arquivo não chegar em um minuto, repita numa aba nova.
O lançamento segue `lancar-despesa-da-empresa`.

### Passo 5

Entregue uma linha por pagamento: ID do recibo, data, valor, forma, parcelas, referência, período do pagamento e o que ficou como "não lido".
Diga em qual conta e em qual plataforma a leitura foi feita.
A hospedagem e a despesa são gravadas por quem chamou esta habilidade, como `cotar-hospedagem`, `definir-hospedagem` e `lancar-despesa-da-empresa` mandam.

Plataforma que ainda não tem caminho aqui: leia pela mesma sequência, a partir da lista de pagamentos da conta, e proponha acrescentar o caminho dela por `evoluir-habilidade`.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Pagamento tratado como soma de outros

Se você ler duas linhas com o mesmo período e concluir que uma junta a outra, a despesa sai com o valor e o período trocados.

1. Leia o recibo de cada linha.
2. Use o período e as unidades do recibo, não os da lista.
3. Some as linhas só para conferir o total do pedido.

### Recibo lido sem o PDF

Se você ler o recibo e perguntar se baixa o PDF, a despesa fica sem comprovante e a pessoa manda refazer a leitura.

1. Baixe o PDF de cada recibo lido, sem perguntar.
2. Anexe-o à despesa que já existe.
3. Confira que o arquivo chegou à pasta de downloads e à despesa.

### Link de recibo guardado

Se você guardar o link do recibo como fonte da despesa, a próxima leitura dá 404 e a despesa fica sem comprovante.

1. Abra o recibo pela lista, na sessão da pessoa.
2. Anexe o PDF à despesa.
3. Na fonte do registro, cite a lista de pagamentos, não o link do recibo.

### Comprador tomado por quem pagou

Se você grava como pagador o comprador ou o viajante do recibo, a despesa atribui o dinheiro a quem pode não tê-lo pago.

1. Grave o comprador e o final do cartão como lidos.
2. Deixe quem pagou como pendência.
3. Confirme no extrato do cartão ou da conta.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a despesa diz que o recibo deu 404 e que o extrato junta o período inicial e a diária extra

Abri a lista na conta logada e confirmei o nome legal.
Li o recibo de cada linha: o de R$ 900,00 cobre 4 noites e o de R$ 180,00 é a diária extra, as duas com o mesmo período na lista porque a reserva foi prorrogada.
Baixei o PDF de cada recibo, sem perguntar, e anexei à despesa dele.
Entreguei uma linha por pagamento, com o viajante e o final do cartão como lidos e quem pagou como pendente.

## Casos-limite

- A conta logada não é a de quem comprou ou reservou: diga qual é a conta e peça à pessoa que entre na certa.
- O recibo não abre pela lista: diga o erro e o que foi tentado, e não recorra a um link guardado.
- O pagamento foi reembolsado: entregue a linha com a situação e a data do reembolso, sem somá-la ao total pago.
- A forma de pagamento é Pix: o recibo traz só os últimos dígitos da chave, que não identificam quem pagou.
- A plataforma não tem lista de pagamentos na conta: diga que a leitura não é possível por aqui e peça o comprovante à pessoa.

## Pegadinhas

- A lista parece mostrar o período de cada pagamento. Ela pode mostrar o período atual do pedido ou da reserva em todas as linhas.
- O comprador ou viajante do recibo parece ser quem pagou. Ele é só o nome registrado no pedido.
- O link do recibo parece estável. Ele pode levar tokens da sessão e dar 404 em outra aba ou depois.
- O cartão listado parece identificar o titular. A plataforma mostra só o final e a validade.
- O PDF parece opcional na leitura. Ele é o comprovante da despesa e se baixa a cada recibo lido.
- O download parece imediato. O Chrome pode levar minutos e descartar o segundo seguido na mesma aba.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
