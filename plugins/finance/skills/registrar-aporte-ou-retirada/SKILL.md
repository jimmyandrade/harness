---
name: registrar-aporte-ou-retirada
description: Registra o dinheiro que uma pessoa ligada à empresa põe nela ou tira dela, como aporte, empréstimo, devolução e retirada, depois do parecer do agente de contabilidade. Usada quando um Pix ou comprovante leva dinheiro de uma conta pessoal à da empresa, ou o contrário, ou quando a pessoa paga direto a terceira um gasto da empresa. NÃO serve para venda, despesa, bem durável nem dívida com cobranças.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - definir-lancamento-financeiro
    - lancar-venda
    - lancar-despesa-da-empresa
    - definir-ativo-imobilizado
    - definir-obrigacao-financeira
    - definir-conta-bancaria
    - evoluir-habilidade
    - escrever-valor-monetario
---

# Registrar aporte ou retirada

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Banco de movimentações` é a lista das movimentações de dinheiro entre pessoas ligadas e a empresa. Vazio, a pessoa informa o data source na execução.
"Banco de movimentações": ""
# `Naturezas` lista as naturezas que o parecer pode dar. `A confirmar` vale enquanto o parecer não fechar.
"Naturezas":
  - "A confirmar"
  - "Empréstimo de pessoa"
  - "Devolução de empréstimo"
  - "Aporte de capital"
  - "Adiantamento para futuro aumento de capital"
  - "Reembolso"
  - "Doação"
  - "Retirada de lucro"
  - "Retirada de capital"
"Modo de aprendizado": "perguntar"
```
## Instruções

As habilidades do plugin `retail` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Registrar o dinheiro que passa entre uma pessoa ligada à empresa e a empresa, e encaminhar o que não é isso, é esta habilidade. Isso inclui o gasto da empresa que a pessoa paga direto à terceira, sem passar pela conta da empresa: a despesa é de `lancar-despesa-da-empresa`, e a contrapartida entre a pessoa e a empresa é daqui. O data source vem de `Banco de movimentações` ou da pessoa, na execução. Se ele não estiver no workspace conectado, pare. Não use o de outro workspace.

```mermaid
flowchart LR
  T{O que chegou?} -->|dinheiro de pessoa ligada para a empresa, ou da empresa para ela, ou gasto da empresa pago direto por ela| A[Aqui]
  T -->|venda| V[lancar-venda]
  T -->|gasto pago pela conta da empresa, inclusive pró-labore| D[lancar-despesa-da-empresa]
  T -->|bem durável| I[definir-ativo-imobilizado]
  T -->|contrato ou dívida com cobranças| O[definir-obrigacao-financeira]
  T -->|entre contas do mesmo titular| N[Não é movimentação: não grave]
```

Sem a lista, diga a limitação e sugira a estrutura do Passo 4. Não crie banco nem propriedade antes do sim da pessoa. Grave a ocorrência num comentário datado na página da conta que recebeu ou enviou o dinheiro.

### Passo 2

Leia a evidência antes de perguntar: valor, data e hora no fuso da conta de origem, quem enviou e quem recebeu, as duas contas, o ID da transação e a finalidade que a pessoa disse. Confira, no cadastro da conta por `definir-conta-bancaria`, a conta de destino: o documento da chave Pix do comprovante tem de bater. Na entrada de dinheiro, ela é da empresa. No pagamento direto à terceira, o destino é a recebedora do gasto e a conta de origem é pessoal, pelo CPF do comprovante.

Na entrada por cobrança no cartão, pela maquininha ou por link do meio de pagamento, abra o detalhe da cobrança: valor bruto, taxas, líquido, cartão, parcelas e o número da cobrança. O meio de pagamento chama essa cobrança de venda, mas ela não é venda: no registro, no comentário e na resposta, chame de cobrança.

Sem a finalidade, ou sem saber se haverá devolução, pergunte uma vez. Não conclua a natureza pelo valor, redondo ou não.

### Passo 3

Antes de gravar, chame o agente `contabilidade` com os fatos do Passo 2 e leve o parecer à pessoa, com o que ele não conseguiu confirmar. A natureza sai do parecer e da decisão da pessoa. Enquanto faltar o que decide, ela fica `A confirmar`, lida de `Naturezas`.

O parecer diz o que o enquadramento da empresa permite. Uma empresa sem sócio, como o MEI, não tem capital social, e aporte de capital não cabe nela.

### Passo 4

Procure antes de criar, pelo ID da transação ou da cobrança e, sem eles, por valor, data e pessoa. Achada, complete a página e não duplique. Crie uma página por movimentação, com os nomes de propriedade lidos nas instruções do projeto:

- título, sentido (entrada ou saída da empresa), natureza e valor;
- data e hora, conta de origem, conta de destino (vazia no pagamento direto à terceira) e pessoa;
- ID da transação no extrato e, em campo separado, ID da cobrança no cartão (vazio no Pix);
- comprovante, finalidade, forma de devolução e situação de conciliação;
- empréstimo que a devolução quita e saldo a devolver;
- viagem, despesa ou venda relacionada.

Propriedade que falta não é criada. Diga a limitação, grave o dado num comentário datado e sugira o campo.

### Passo 5

A devolução em dinheiro é outra movimentação, de sentido contrário, ligada ao empréstimo que quita. O saldo a devolver sai da soma lida na lista, nunca refeito pela conversa. A devolução em produtos é venda: siga `lancar-venda` com o parecer e ligue a venda à movimentação.

A despesa que o dinheiro financia segue `lancar-despesa-da-empresa`. Paga pela conta da empresa, o dinheiro da pessoa não vira despesa. Paga direto pela pessoa, a despesa leva a pessoa como quem pagou, o caixa bancário da empresa não muda e a movimentação registra só a contrapartida. Histórico, decisão e conversa vão em comentário datado na página, nunca no corpo.

A página citada no comentário, como a movimentação ligada ou a conta, entra como menção nativa da ferramenta, não como código nem link solto. Depois de gravar, releia o comentário e confira que cada menção virou menção. Se ela aparecer como texto, corrija o comentário.

### Passo 6

A resposta abre com a tabela de movimentação, sentido, natureza, valor e saldo a devolver. Depois vêm o parecer, o que falta decidir e o link da página.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Natureza decidida de memória

Se você disser que o dinheiro é aporte, empréstimo ou doação sem chamar o agente de contabilidade, ou mandar a pessoa perguntar ao contador, a natureza sai sem conferência e a pessoa faz o trabalho do agente.

1. Chame o agente `contabilidade` com os fatos do Passo 2.
2. Leve o parecer à pessoa, com o que ficou sem confirmação.
3. Deixe a natureza `A confirmar` até a decisão.

### Entrada lançada como despesa ou venda

Se você gravar o dinheiro que entrou na lista de despesas ou na de vendas, a entrada inverte o sinal ou vira receita que não houve.

1. Siga o Passo 1: movimentação de pessoa ligada vem aqui.
2. Venda e despesa seguem as habilidades delas.
3. Receita só existe quando a devolução em produtos vira venda.

### Estrutura criada sem pedir

Se você criar o banco ou uma propriedade porque a lista não tem lugar para o dado, a pessoa acorda com estrutura que não decidiu.

1. Diga a limitação.
2. Sugira o banco ou o campo.
3. Grave o dado em comentário datado e espere o sim.

### Saldo refeito pela conversa

Se você somar o saldo a devolver só com o que foi dito, uma devolução já gravada some do cálculo.

1. Leia as movimentações que a lista já tem.
2. Some só esta.
3. Não apague movimentação anterior.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Pix de R$ 191,43 da minha conta pessoal para a da empresa, para pagar a gasolina da volta

A conta de destino era da empresa, pelo documento da chave Pix. Chamei o agente `contabilidade`, que apontou mútuo como natureza provável e deixou a devolução em aberto. A natureza ficou `A confirmar`. A lista não existia: disse a limitação, sugeri o banco e gravei um comentário datado na conta da empresa.

### Pix de R$ 560,00 da minha conta pessoal direto para a organizadora da feira, para pagar a tenda da empresa

O comprovante mostrava CPF na origem e a recebedora no destino, sem conta da empresa. A despesa ficou em `lancar-despesa-da-empresa`, com a pessoa como quem pagou e a conta pessoal como conta que pagou. O agente `contabilidade` apontou a contrapartida como empréstimo, reembolso ou doação, e a natureza ficou `A confirmar`.

### Devolvi os R$ 191,43 em dinheiro

Criei uma movimentação de saída ligada ao empréstimo e li o saldo a devolver na lista, que ficou em zero.

## Casos-limite

- O data source não está no workspace conectado: pare. Não use o de outro workspace.
- A lista não tem propriedade para um dado: diga a limitação e grave num comentário datado.
- A empresa não tem sócio: o parecer diz o que muda na natureza. Não grave aporte de capital.
- A devolução vai ser em produtos: é venda. Siga `lancar-venda` com o parecer antes de entregar.
- O comprovante mostra duas contas do mesmo titular: não é movimentação. Não grave.
- A pessoa pagou direto à terceira um gasto da empresa: lance a despesa e registre a movimentação `A confirmar`, sem conta de destino da empresa.
- O mesmo comprovante chega de novo: busque pelo ID da transação e não duplique.
- O parecer não fechou: a natureza fica `A confirmar` e a resposta diz o que falta.

## Pegadinhas

- Um Pix de uma pessoa ligada parece transferência entre contas. Só é entre contas do mesmo titular quando o titular é o mesmo. Outra pessoa na origem é movimentação.
- O valor com centavos parece pagamento de algo, e o redondo parece aporte. O valor não diz a natureza: o parecer diz.
- Aporte parece sempre capital. Empresa sem sócio não tem capital social, e o dinheiro de terceiro costuma ser empréstimo, reembolso ou doação.
- A despesa que o dinheiro paga parece a própria movimentação. São duas páginas, e a despesa sai da conta da empresa ou direto da pessoa.
- O pagamento direto da pessoa à terceira parece não ter movimentação, porque a conta da empresa não foi usada. A empresa passa a dever à pessoa, ou a receber uma doação, e isso é movimentação.
- O nome do banco de movimentações não é padrão do core. Ele vem das instruções do projeto ou da pessoa.
- A cobrança no cartão parece venda, porque o meio de pagamento a chama assim. É o caminho do dinheiro da pessoa até a empresa: o número dela fica separado do ID do extrato e nunca leva o nome de venda.
- O Notion lê o trecho entre dois cifrões sem barra como fórmula: o valor em reais num texto segue `escrever-valor-monetario`.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
