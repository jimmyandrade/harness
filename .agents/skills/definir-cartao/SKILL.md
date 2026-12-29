---
name: definir-cartao
description: Use essa habilidade sempre que for cadastrar, revisar ou atualizar um cartão de crédito ou débito, PF ou PJ, ou ligar um gasto ao cartão que o pagou, mesmo sem dizer cartão. NÃO use para lançar o gasto, cadastrar a conta, a empresa ou a pessoa titular, nem só checar se o cartão já existe.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - completar-despesa-de-compra
    - definir-conta-bancaria
    - definir-empresa
    - definir-pessoa
    - evoluir-habilidade
    - identificar-duplicata
    - lancar-despesa-da-empresa
---

# Definir cartão

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Padrão do nome do cartão` é o molde do título da página do cartão. Os campos entre `<>` vêm do cadastro.
"Padrão do nome do cartão": "Crédito <banco> — <titular> — <bandeira> final <final>"
"Modo de aprendizado": "perguntar"
```
## Instruções

As habilidades do plugin `finance` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Cadastrar, revisar ou atualizar um cartão na lista de cartões, e ligar a ele os gastos que ele pagou, é esta habilidade. A pessoa informa o data source na execução, ou o endereço da lista. Sem isso, use a lista do mapeamento de dados do projeto. Se a lista não estiver no workspace conectado, pare. Não use a lista de outro workspace.

```mermaid
flowchart LR
  Q{O que é?} -->|cartão ou gasto pago por ele| A[Define aqui]
  Q -->|só saber se existe| I[identificar-duplicata]
  Q -->|conta do titular| C[definir-conta-bancaria]
  Q -->|pessoa titular ausente| P[definir-pessoa]
  Q -->|empresa titular ausente| E[definir-empresa]
  Q -->|lançar o gasto| D[lancar-despesa-da-empresa]
```

### Passo 2

Antes de dizer que a lista de cartões não existe, abra a que a pessoa indicou e procure pelo nome com as variações, como cartão, cartões e cartão de crédito. Uma busca por uma palavra não acha a lista de outro nome. Só peça o endereço depois de tentar essas buscas.

Antes de criar, busque o cartão pelo final, pela bandeira, pelo banco e pelo titular. O mesmo cartão volta a ser usado, e um cartão de outra pessoa com o mesmo final é outro cartão. Resultado ambíguo: pergunte antes de criar ou ligar.

Quando a pessoa cita um final que a lista não tem, procure antes um cartão do mesmo titular, do mesmo banco e da mesma conta, sem perguntar o que a lista já responde. Um cartão virtual, ou a segunda via, tem final próprio e pode ser do mesmo crédito de um cartão que já existe. Cadastre-o como cartão à parte, com o titular, a conta e a bandeira do cartão irmão marcados como deduzidos até a pessoa confirmar, e diga na observação de cada um que ele não se confunde com o outro.

Os dois cartões do mesmo crédito se ligam pela propriedade de desambiguação que o mapeamento de dados do projeto indica, o `Não confundir com`, em cada lado. Sem essa propriedade na lista, avise, recomende criá-la e não a crie antes do sim da pessoa. Até lá, a observação de cada cartão faz o papel dela.

### Passo 3

Cartão tem página própria, separada da conta. Grave o titular, a bandeira e os quatro últimos dígitos. Nunca grave o número completo, a validade nem o código de segurança, mesmo que a pessoa os envie.

O nome da página segue `Padrão do nome do cartão`. A conta vinculada é a conta do titular no banco emissor. Nome do titular e banco, sozinhos, indicam uma candidata, não a conta do cartão: ligue quando a pessoa confirmar ou quando os dados da conta aparecerem na evidência.

### Passo 4

O tipo do cartão segue o titular. Cartão de pessoa física liga a pessoa titular e a conta de pessoa física, e cartão de pessoa jurídica liga a empresa titular e a conta da empresa. Um cartão de pessoa física que pagou compra da empresa continua de pessoa física, e a observação do cartão diz que ele é usado em compras da empresa.

Se a lista não tem propriedade para marcar pessoa física ou jurídica, avise, recomende criá-la e não a crie antes do sim da pessoa. Até lá, o tipo fica na observação.

### Passo 5

Ao ligar um gasto ao cartão, use a relação mapeada e confira o vínculo salvo nos dois lados. O cartão não muda de quem é o gasto: uma despesa da empresa paga no cartão de pessoa física segue da empresa, com a pessoa titular como quem pagou, como `lancar-despesa-da-empresa` manda. As parcelas ficam nas observações do gasto quando a lista de despesas não tem campo para elas.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Lista de cartões dada como inexistente

Se você disser que não há lista de cartões depois de procurar por uma palavra só, a pessoa precisa mandar o endereço de uma lista que já existia.

1. Abra a lista que a pessoa indicou, ou procure pelo nome e pelas variações.
2. Só peça o endereço depois de tentar.
3. Cadastre o cartão nessa lista.

### Dado do cartão demais

Se você gravar o número completo, a validade ou o código de segurança, a lista passa a guardar o que permite uma compra.

1. Grave só os quatro últimos dígitos.
2. Apague o que sobrou na página, com o sim da pessoa.
3. Avise a pessoa de que o dado entrou.

### Cartão de pessoa física tratado como da empresa

Se você marcar como pessoa jurídica o cartão de pessoa física que pagou a compra da empresa, o histórico perde quem arcou com o dinheiro.

1. Deixe o cartão com a pessoa titular e a conta de pessoa física.
2. Diga na observação que ele é usado em compras da empresa.
3. Mantenha o gasto como da empresa.

### Final virtual tomado pelo físico

Se você gravar o gasto no cartão que a lista já tem quando a pessoa pagou no virtual, a fatura e o histórico apontam o final errado.

1. Use o final que a pessoa disse, não o do cartão que a lista já tem.
2. Cadastre o final que falta como cartão à parte, ligado ao irmão pela propriedade de desambiguação.
3. Sem a propriedade, recomende-a e escreva a distinção na observação dos dois.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a máquina foi paga no Visa final 1234 de um banco, no cartão da pessoa titular

Busquei o cartão pelo final, pela bandeira e pelo titular, e não achei. Cadastrei com a pessoa titular, a conta de pessoa física do mesmo banco e a observação de que o cartão é usado em compras da empresa. Liguei a despesa ao cartão e conferi o vínculo nos dois lados.

### paguei no final 8033, que é o cartão virtual do mesmo crédito do final 8025

Busquei o final 8033 e não achei. Achei o 8025, do mesmo titular, do mesmo banco e da mesma conta, e cadastrei o 8033 como cartão à parte, com titular, conta e bandeira deduzidos do 8025. A observação de cada um diz que não se confunde com o outro, e recomendei criar a propriedade de desambiguação, que a lista não tinha.

### a lista de cartões não existe

Abri o endereço que a pessoa mandou e achei a lista com o nome "Cartões". Cadastrei lá.

## Casos-limite

- A lista não tem propriedade de tipo, pessoa física ou jurídica: avise e recomende. Não crie a propriedade.
- A pessoa informa só o final e o banco, sem o titular: pergunte o titular antes de criar.
- O mesmo final aparece em dois cartões de titulares diferentes: são dois cartões.
- A empresa ainda não tem cartão de pessoa jurídica: não crie um. Os gastos pagos em cartão de pessoa física ficam ligados a ele.
- A conta do titular não está cadastrada: siga `definir-conta-bancaria` e volte.

- O mesmo crédito tem dois finais, um físico e um virtual: são dois cartões, ligados pela propriedade de desambiguação.

## Pegadinhas

- Uma busca por "cartão" parece cobrir a lista de cartões. O banco pode se chamar "Cartões", e a busca por uma palavra não o acha.
- O banco e o titular parecem identificar a conta do cartão. Eles indicam uma candidata.
- O final que a lista não tem parece cartão novo de outro crédito. O cartão virtual e a segunda via têm final próprio e o mesmo crédito do irmão.
- O cartão de pessoa física parece tornar o gasto pessoal. O gasto continua da empresa.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
