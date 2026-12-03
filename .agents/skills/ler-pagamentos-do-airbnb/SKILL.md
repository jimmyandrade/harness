---
name: ler-pagamentos-do-airbnb
description: Lê a lista de pagamentos e os recibos do Airbnb na conta em que a pessoa já está logada e devolve, por pagamento, data, valor, forma, reserva, período e parcelamento. Usada quando uma despesa ou uma conciliação de hospedagem pede o valor ou o comprovante de uma reserva. NÃO serve para pagar, ler a conversa do anfitrião, lançar a despesa nem cadastrar a hospedagem.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - anexar-arquivo-no-notion
    - definir-hospedagem
    - definir-viagem
    - evoluir-habilidade
    - identificar-pagamento
    - lancar-despesa-da-empresa
---

# Ler pagamentos do Airbnb

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Siga a ordem de `definir-viagem`: CLI, API, MCP, skill e, por último, o navegador na aba em que a pessoa já entrou.
Não entre na plataforma por ela.

A conta logada pode não ser a de quem reservou: abra as informações pessoais da conta, leia o nome legal e diga qual conta é.
Se a reserva não aparece na lista, peça à pessoa que entre na conta certa, sem trocar de usuário por ela.

Quando só o navegador atende, diga uma vez que a leitura depende dele e proponha achar nas requisições de rede a API que a página chama, para chamá-la sem o navegador.

### Passo 2

A lista de pagamentos fica em configurações da conta, em pagamentos e recebimentos, em seus pagamentos.
Cada linha é um pagamento: situação (pago ou reembolsado), data, forma com os quatro últimos dígitos, cidade, período e valor.

O período e a cidade da linha são os da reserva como ela está hoje, não os daquele pagamento.
Uma reserva prorrogada mostra o período novo em todas as linhas, inclusive na do pagamento inicial.
Nunca conclua pela lista que um pagamento inclui outro: some as linhas da reserva e compare com o recibo de cada uma.

### Passo 3

Abra o recibo clicando na linha da lista, na mesma sessão.
O link do recibo leva tokens da sessão e pode dar 404 fora dela: não o grave nem o cite como fonte.
Na aba do navegador, não acione a ação de imprimir, que trava a aba.

Leia do recibo o ID, a data e a hora do pagamento, o código da reserva, o anfitrião, o viajante, as noites e o período do pagamento, o preço por noite, o desconto, o total, o plano de parcelamento, a forma e o final do cartão.
Um campo que o recibo não mostra fica como "não lido", nunca completado de memória.

O viajante e o final do cartão não dizem quem arcou com o dinheiro nem quem é o titular.
Isso se confirma no extrato do cartão ou da conta, por `identificar-pagamento`.

### Passo 4

Baixe o PDF do recibo só quando for lançar a despesa ou a pessoa pedir; sem isso, pergunte antes.
O arquivo sobe como `anexar-arquivo-no-notion` manda, e o lançamento segue `lancar-despesa-da-empresa`.

### Passo 5

Entregue uma linha por pagamento: ID do recibo, data, valor, forma, parcelas, reserva, período do pagamento e o que ficou como "não lido".
Diga em qual conta a leitura foi feita.
A hospedagem e a despesa são gravadas por quem chamou esta habilidade, como `definir-hospedagem` e `lancar-despesa-da-empresa` mandam.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Pagamento tratado como soma de outros

Se você ler duas linhas com o mesmo período e concluir que uma junta a outra, a despesa sai com o valor e o período trocados.

1. Leia o recibo de cada linha.
2. Use o período e as noites do recibo, não os da lista.
3. Some as linhas só para conferir o total da reserva.

### Link de recibo guardado

Se você guardar o link do recibo como fonte da despesa, a próxima leitura dá 404 e a despesa fica sem comprovante.

1. Abra o recibo pela lista, na sessão da pessoa.
2. Anexe o PDF à despesa.
3. Na fonte do registro, cite a lista de pagamentos, não o link do recibo.

### Viajante tomado por quem pagou

Se você grava como pagador o viajante do recibo, a despesa atribui o dinheiro a quem pode não tê-lo pago.

1. Grave o viajante e o final do cartão como lidos.
2. Deixe quem pagou como pendência.
3. Confirme no extrato do cartão ou da conta.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a despesa diz que o recibo deu 404 e que o extrato junta o período inicial e a diária extra

Abri a lista na conta logada e confirmei o nome legal.
Li o recibo de cada linha: o de R$ 900,00 cobre 4 noites e o de R$ 180,00 é a diária extra, as duas com o mesmo período na lista porque a reserva foi prorrogada.
Entreguei uma linha por pagamento, com o viajante e o final do cartão como lidos e quem pagou como pendente.

## Casos-limite

- A conta logada não é a de quem reservou: diga qual é a conta e peça à pessoa que entre na certa.
- O recibo não abre pela lista: diga o erro e o que foi tentado, e não recorra a um link guardado.
- O pagamento foi reembolsado: entregue a linha com a situação e a data do reembolso, sem somá-la ao total pago.
- A forma de pagamento é Pix: o recibo traz só os últimos dígitos da chave, que não identificam quem pagou.

## Pegadinhas

- A lista parece mostrar o período de cada pagamento. Ela mostra o período atual da reserva em todas as linhas.
- O viajante do recibo parece ser quem pagou. Ele é só o nome do hóspede da reserva.
- O link do recibo parece estável. Ele leva tokens da sessão e pode dar 404 em outra aba ou depois.
- O cartão listado parece identificar o titular. A plataforma mostra só o final e a validade.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
