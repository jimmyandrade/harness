---
name: definir-cliente-da-loja
description: Use essa habilidade sempre que for achar, criar ou atualizar o cliente de uma pessoa na loja do projeto, física ou virtual, inclusive de quem só demonstrou interesse num produto, como um lead, e ainda não comprou, ou quando chegar o link de um cliente da loja, mesmo sem dizer cliente. NÃO use para cadastrar a pessoa na lista, venda, pedido, produto, tarefa de retorno nem consentimento de marketing que a pessoa não pediu.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.15.0"
  related:
    - definir-pessoa
    - definir-perfil-social
    - identificar-duplicata
    - definir-tarefa
    - procurar-fonte-de-dados
    - registrar-atendimento
---

# Definir cliente da loja

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Tipo de público de quem demonstrou interesse` é o tipo de público que o projeto dá a quem demonstrou interesse e ainda não comprou. Vazio, o tipo não é preenchido.
"Tipo de público de quem demonstrou interesse": ""
# `Campo do cliente na loja` é o nome da propriedade da lista de pessoas que guarda o link do cliente na base de clientes da loja. Vazio, o link fica nas notas.
"Campo do cliente na loja": ""
# `Metacampos de link do cliente na loja` liga cada link da pessoa ao metacampo de cliente da loja que o guarda, como `"Página no Notion": custom.notion_page` e `WhatsApp: custom.whatsapp`. Vazio, os links ficam na nota do cliente.
"Metacampos de link do cliente na loja": {}
# `Metacampos de tamanho e corpo do cliente na loja` liga o que a pessoa contou ao metacampo de cliente que o guarda: `Tamanhos que usa`, `Tamanho informado em` e `O que a pessoa disse sobre o corpo`. Vazio, esses dados ficam só na página da pessoa.
"Metacampos de tamanho e corpo do cliente na loja": {}
# `Banco de interesses em produtos` é o banco que liga a pessoa ao produto em que ela demonstrou interesse. Vazio: use `procurar-fonte-de-dados`.
"Banco de interesses em produtos": ""
# `Banco dos canais de venda` tem uma página por canal de venda do projeto, que diz se o canal tem cadastro de clientes. Vazio: use `procurar-fonte-de-dados`, dizendo que o banco lista os canais de venda.
"Banco dos canais de venda": ""
# `Propriedade do cadastro de clientes do canal` diz se o canal guarda cadastro de clientes. O nome dela é do negócio. Vazia: procure-a no banco, e só depois pergunte. Não crie a propriedade.
"Propriedade do cadastro de clientes do canal": ""
```
## Instruções

As habilidades dos plugins `relationship` e `tasks` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

Os canais com cadastro de clientes são os que o `Banco dos canais de venda` marca na `Propriedade do cadastro de clientes do canal`. Leia o banco a cada pedido: a resposta muda por canal e não fica nas instruções do projeto nem na memória.
Canal que o banco diz não ter cadastro fica de fora. Canal sem resposta, vazio ou ainda a conferir, também não recebe cadastro nem é presumido: siga com os outros e avise, numa linha da resposta, quais faltam conferir no banco. O aviso não para o cadastro nem vira uma pergunta por canal. Projeto sem banco de canais usa só a loja.

Ache o cliente em cada canal com cadastro de clientes, antes de qualquer escrita, pelo telefone e pelo e-mail da pessoa. Com o link de um cliente no pedido, leia esse cliente: nome, telefone, e-mail e data de criação.
Cliente não é só quem comprou: quem passou na loja física, num ponto de contato ou no site, demonstrou interesse e pediu retorno, ou disse que volta depois, também é cliente.
Use os meios da loja na `Ordem dos canais de execução` das instruções do projeto: MCP conectado, MCP a conectar, linha de comando, API e, por último, o navegador.

### Passo 2

Ache a pessoa na lista de pessoas, como `definir-pessoa` manda: restrita à lista, pelo nome e pelo telefone.
Sem página, cadastre-a por `definir-pessoa` com o nome e o telefone do cliente, e volte aqui para ligar o link.
Quem demonstrou interesse e ainda não comprou entra com o `Tipo de público de quem demonstrou interesse`, sem trocar o tipo que a pessoa já tem.

### Passo 3

Em cada canal, achado o cliente, atualize-o com o que a pessoa trouxe e não crie outro. O nome do cliente leva como a pessoa é chamada e, no sobrenome, o restante do nome civil. Sem cliente no canal, crie com o nome, o telefone, o e-mail e o idioma. O consentimento de marketing por e-mail só entra quando a pessoa pediu para receber a newsletter, com a data do pedido; sem o pedido, o cliente nasce sem consentimento. Cliente que já existe e pede a newsletter é atualizado com o consentimento, sem ser recriado.
Sem e-mail, o pedido de newsletter não grava consentimento: peça o e-mail a quem usa a habilidade e diga na resposta que o pedido ficou pendente.
Canal que a pessoa disse não querer, como o WhatsApp, não recebe consentimento de marketing: grave a recusa em comentário datado na página dela.

O dado que a API de um canal exige pode não ser exigido no painel dele: antes de deixar o canal pendente, confira o formulário do painel, que no meio de pagamento pode pedir só o nome e o telefone. O canal que exige um dado que falta, na API e no painel, não recebe cadastro incompleto: ele vira pendência na resposta e comentário datado na página da pessoa, com o canal e o dado que falta.
Telefone vai no formato internacional. Celular do Brasil tem 9 dígitos depois do DDD, e a loja recusa o de 8. Quando o WhatsApp mostra o número sem o 9, o cliente da loja leva o 9, a página da pessoa guarda o número como o WhatsApp mostra, e um comentário datado na página diz a diferença.

### Passo 4

Grave o link do cliente da loja em `Campo do cliente na loja`, e o dos outros canais nas notas da pessoa, ou tudo nas notas da pessoa quando o parâmetro está vazio. Releia a página antes de dizer que gravou.
O histórico das conversas fica nos comentários da página da pessoa, nunca na nota do cliente.

Grave no cliente da loja cada link de `Metacampos de link do cliente na loja` no metacampo que o parâmetro nomeia, como o link da página da pessoa e o da conversa, `https://wa.me/<número>`. Leia o metacampo antes, troque só ele, e releia depois de gravar. A nota do cliente é da loja e não recebe esses links. Metacampo que a loja não tem vira pendência na resposta, sem ser criado. Só com o parâmetro vazio os links vão à nota do cliente.
Com `Metacampos de tamanho e corpo do cliente na loja` preenchido, grave neles o tamanho que a pessoa disse usar, a data em que ela o informou e o que ela contou do próprio corpo, com as palavras dela. O tamanho novo troca o valor e a data, e a troca entra em comentário datado na página da pessoa, com o valor anterior. Não grave tamanho deduzido de compra ou de foto.

O interesse dela e o combinado, como quem chama quem e quando, entram em comentário datado na página da pessoa. O retorno combinado vira tarefa por `definir-tarefa`.

Interesse num produto também vira uma linha em `Banco de interesses em produtos`, com a data da primeira manifestação, mesmo sem telefone nem e-mail. Antes, procure a linha da mesma pessoa no mesmo produto e atualize-a, sem criar outra.

Quando o interesse nasceu num atendimento registrado por `registrar-atendimento`, ligue a linha ao atendimento de origem, e a linha herda dele o ponto de contato e o local. O interesse que nasce fora de um atendimento, como o de quem viu a peça em outro lugar, fica sem essa ligação, e ela não é condição para criá-lo.

A linha liga a pessoa, o produto e o tamanho pedido, mesmo quando nenhuma variante desse tamanho está prevista: é assim que a demanda por um tamanho ainda não planejado aparece. Com a variante já cadastrada, mesmo só prevista, ligue-a também.

A linha liga o ponto de contato em que o interesse surgiu e, quando ele foi presencial, o local físico com o endereço. O que falta para atender, como a variante ainda não produzida, vai no comentário datado da pessoa e no da variante.

Os nomes das propriedades do banco de interesses vêm do mapeamento de dados do projeto. Quando o banco calcula uma sugestão de título, grave o valor dela no título ao criar a linha, porque a API não aperta o botão que aplica a sugestão. Campo calculado, como os perfis sociais trazidos da pessoa, não se preenche.

### Passo 5

Responda o que foi achado, criado ou atualizado em cada canal, com o link de cada cliente e da página da pessoa, e o que ficou pendente, como o canal que espera o e-mail que nenhuma fonte trouxe.

## Problemas comuns

### Link lido e respondido sem cadastrar

Se você ler o cliente da loja e só disser se a pessoa já está na lista, ela continua fora da lista e o próximo pedido repete a busca.

1. Busque na lista, restrita a ela, pelo nome e pelo telefone.
2. Sem página, cadastre por `definir-pessoa` no mesmo turno, sem perguntar.
3. Grave o link do cliente no campo.

### Link na nota do cliente

Se você gravar o link da página da pessoa ou o da conversa na nota do cliente com `Metacampos de link do cliente na loja` preenchido, o link se mistura com o que a loja escreve, e quem procura pelo metacampo não o acha.

1. Leia `Metacampos de link do cliente na loja`.
2. Grave cada link no metacampo que o parâmetro nomeia.
3. Tire da nota o link que já está no metacampo, sem mexer no resto da nota.

### Cliente repetido na loja

Se você criar o cliente sem procurá-lo, a loja passa a ter dois com o mesmo telefone e a compra cai no que a pessoa não usa.

1. Em cada canal, procure pelo telefone e pelo e-mail antes de criar.
2. Achado, atualize esse cliente.
3. Com dois já existentes, liste-os e pergunte qual vale. Não apague.

### Cadastro sem tipo de público, perfil nem localidade

Se você criar a página só com o nome, o telefone e o link, a pessoa fica sem o tipo de público, sem o WhatsApp nos perfis sociais e sem a cidade, e o próximo contato repete a pergunta.

1. Preencha o tipo de público pelo parâmetro.
2. O WhatsApp que ela passou segue `definir-perfil-social`.
3. Pergunte a cidade a quem usa a habilidade, na resposta do cadastro.

### Cliente só na loja virtual

Se você cadastrar o cliente só na loja virtual, a pessoa fica fora do meio de pagamento e dos outros canais com cadastro de clientes, e a próxima cobrança ou cupom nesse canal não acha ninguém.

1. Leia no `Banco dos canais de venda` quais canais têm cadastro de clientes.
2. Procure e crie o cliente em cada um deles.
3. O canal que pede um dado que falta vira pendência na resposta e comentário datado na página da pessoa.

### Newsletter pedida e não gravada

Se você criar o cliente sem consentimento porque a regra é nunca consentir, a pessoa que pediu a newsletter não a recebe e acha que foi ignorada.

1. Confira se ela pediu para receber a newsletter e se tem e-mail.
2. Pediu e tem e-mail: grave o consentimento por e-mail com a data do pedido.
3. Pediu e não tem e-mail: deixe pendente e peça o e-mail.

### Interesse só no comentário

Se você registrar o interesse num produto só em comentário, a lista de quem espera o produto fica vazia, e ninguém é avisado quando ele fica pronto.

1. Procure a linha da mesma pessoa no mesmo produto em `Banco de interesses em produtos`.
2. Sem linha, crie-a com a pessoa, o produto e a data.
3. Ligue o tamanho, a variante que existir, o ponto de contato e o local físico.
4. Ponha o que falta no comentário da pessoa e no da variante.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a Dani Exemplo passou na loja física, gostou de uma peça e pediu que a gente chame na semana que vem

Busquei o cliente na base da loja pelo telefone que ela deixou e não achei. Busquei na lista de pessoas, restrita a ela, e também não. Cadastrei a página por `definir-pessoa`, pelo modelo da lista, com o tipo de público de quem demonstrou interesse e o WhatsApp dela como perfil social. Criei o cliente sem consentimento de marketing e gravei o link no campo. O interesse e o combinado entraram em comentário datado, e o retorno virou tarefa por `definir-tarefa`. Perguntei a cidade dela, que nenhuma fonte trouxe.

### o link do cliente da loja de Caio Exemplo, que acabou de ser criado

Li o cliente: nome Caio Exemplo e um telefone, sem e-mail. Busquei na lista de pessoas, restrita a ela, pelo nome, pelo sobrenome e pelo telefone, e nenhuma casou. Cadastrei a página por `definir-pessoa` e gravei o link do cliente no campo. Não criei outro cliente. Ficaram pendentes o e-mail, a empresa e a localidade.

## Casos-limite

- O cliente existe e a pessoa não: cadastre a pessoa e grave o link. Não crie outro cliente.
- A pessoa existe e o cliente não, e `Cadastro na loja` está em `sim`: crie o cliente e grave o link.
- A pessoa não deixou telefone nem e-mail: não crie o cliente em nenhum canal. O tamanho e o que ela contou do corpo ficam na página da pessoa, e a gravação na loja vira pendência em comentário até o contato chegar. Registre o interesse no banco e em comentário, e diga o que falta.
- A pessoa quer um tamanho sem variante prevista: ligue o tamanho e deixe a variante vazia.
- A pessoa só demonstrou interesse e não comprou: cadastre mesmo assim, com o interesse e o combinado em comentário.
- A pessoa pediu a newsletter e recusou o WhatsApp: grave só o consentimento por e-mail e registre a recusa do WhatsApp em comentário.
- O banco não diz se um canal tem cadastro de clientes, ou diz que falta conferir: siga com os outros canais e avise numa linha. Quem preenche a página do canal é a pessoa.
- Dois clientes com o mesmo telefone: liste os dois e pergunte qual vale.
- Um canal exige o e-mail, na API e no painel, e a pessoa só deixou o telefone: cadastre nos outros canais e deixe esse como pendência, na resposta e em comentário datado da pessoa.
- O telefone ou o e-mail chega depois da venda, como pelo link da bio ou por DM: no mesmo turno em que o dado entra na página da pessoa, procure e cadastre o cliente em cada canal com cadastro de clientes, e resolva a pendência que o dado destrava.

## Pegadinhas

- A nota do cliente parece o lugar dos links da pessoa. Com `Metacampos de link do cliente na loja` preenchido, cada link vai ao seu metacampo.
- O cliente nasce na loja antes da pessoa na lista: uma compra ou um cadastro do site cria o cliente sozinho.
- Loja parece só a loja virtual, e cliente parece só quem comprou. A loja pode ser física, e quem só demonstrou interesse também entra na base.
- O número do WhatsApp parece completo. Num celular do Brasil ele pode vir sem o 9, e a loja recusa o de 8 dígitos: lá vai com o 9, e a lista fica como o WhatsApp mostra.
- A linha do tempo do cliente parece o lugar da conversa. A API da loja pode não gravar comentário nela: a conversa fica na página da pessoa.
- A busca sem resultado no workspace inteiro parece prova de que a pessoa não existe. Ela pode não alcançar a lista de pessoas: restrinja a busca à lista.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
