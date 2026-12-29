---
name: pedir-cotacao-ao-fornecedor
description: Prepara e envia o primeiro contato de cotação a cada empresa que pode vender ou fazer o item, e lê e responde o que ela devolve. Usada quando uma pesquisa de compra chega à hora de falar com a empresa, mesmo sem dizer cotação. NÃO serve para pesquisar opções, cadastrar a empresa, registrar o orçamento recebido nem pagar.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  related:
    - anexar-arquivo-no-whatsapp
    - ler-conversa-no-whatsapp
    - definir-empresa
    - definir-negociacao
    - definir-orcamento-de-fornecedor
    - definir-requisito-de-compra
    - definir-viagem
    - evoluir-habilidade
    - gerenciar-estoque
    - pesquisar-compra
---

# Pedir cotação ao fornecedor

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Empresa de quem compra` é o nome, na lista de empresas do projeto, da empresa que compra. O CNPJ e o e-mail que toda mensagem de cotação traz vêm da página dela. Vazio, é a empresa dona do projeto.
"Empresa de quem compra": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades dos plugins `finance`, `messages`, `retail` e `travel` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

O primeiro contato é por mensagem, pelo WhatsApp, pelo e-mail ou pelo formulário da empresa, e sai em qualquer hora: a loja fechada não adia a mensagem. Ligação é o último recurso, só quando a empresa não tem canal de texto.
A empresa que só tem telefone fixo no site, sem WhatsApp, recebe o primeiro contato pelo e-mail ou pelo formulário dela, quando existir, e não fica sem contato nem espera a ligação.
Prepare a mensagem para cada empresa de uma vez e peça o sim da pessoa a todas.

Antes do primeiro envio a cada empresa, ela precisa estar cadastrada, com o rótulo no WhatsApp e o link da página dela na nota do contato. A pressa não adia esses três.
Antes de contatar, veja se já houve conversa com ela, seguindo `ler-conversa-no-whatsapp`, e diga o que o histórico já responde.

### Passo 2

A primeira mensagem explica o que é o item e para que a pessoa o usa, com o link do anúncio ou da compra quando houver. Uma empresa que não conhece o item não consegue dizer se atende: explique antes de pedir indicação.
A mensagem já traz o que a empresa vai perguntar: o material, o formato, a medida, a quantidade e o prazo. Antes de enviar, confira nos registros o que já se sabe e pergunte à pessoa só o que falta, como a quantidade, para a empresa não abrir uma segunda rodada de perguntas.
A mensagem leva como exigência só o que a especificação marca como firme. A cor, o acabamento ou a arte que a pessoa só preferiu entre opções, ou que dependem de uma arte que ela ainda vai mandar, passam antes pela pessoa: pergunte se entram na mensagem e como.

Uma empresa que já fez este item para a marca, como a que consta nas despesas, no estoque ou numa conversa anterior, não recebe a pergunta se faz ou se atende. Pergunte só o que mudou, como horário, disponibilidade ou prazo, e não proponha à pessoa uma pergunta que esse histórico já responde.

Toda mensagem de cotação traz o CNPJ e o e-mail de quem compra, no fim, para a empresa emitir o orçamento sem perguntar. Leia os dois na página da `Empresa de quem compra`, na lista de empresas do mapeamento de dados do projeto, e nunca os peça à pessoa.
Só quando a página não tem um dos dois, diga qual falta e peça só esse, depois de procurar no site, no perfil e nas notas fiscais dela.

O que a mensagem traz vem da especificação fechada em `definir-requisito-de-compra` e do cadastro do item lido na pesquisa, como a medida de um bem que já temos. A empresa que pede um dado que um dos dois cobre o recebe dele, sem perguntar à pessoa.
A que pede um dado que nenhum cobre leva a dúvida de volta a `definir-requisito-de-compra`, com a pergunta à pessoa. A foto do item segue `anexar-arquivo-no-whatsapp`, com o sim da pessoa.

### Passo 3

Quando a compra é por quantidade, a empresa tem um pedido mínimo (MOQ), e a primeira mensagem o pergunta a cada uma. O mínimo que a empresa responde vai para as notas da página dela, com a data.
O mínimo de uma empresa não vale para outra e não decide a quantidade da pessoa. Quando o mínimo da empresa passa da quantidade necessária, diga à pessoa o excesso que sobraria.

Quando o insumo é para peças que a própria marca produz, como etiqueta ou embalagem, a quantidade a orçar vem das unidades dessas peças: as produzidas mais as previstas, menos as já vendidas.
Leia essas contagens nos dados do projeto, seguindo `gerenciar-estoque`, e leve o total à pessoa para confirmar antes do envio. A mensagem leva essa quantidade, e nunca um número tirado de costume, de memória ou do mínimo de outra empresa.

### Passo 4

A mensagem diz à empresa só o que ela precisa para orçar e a disponibilidade da pessoa: quando ela pode retirar ou levar. Não conte que a pessoa viaja, onde está nem quando chega.
Confira a disponibilidade no momento do envio, na viagem de `definir-viagem` e no que a pessoa disse hoje, porque uma frase dita horas antes pode ter deixado de valer.

A cidade de entrega por envio é a do endereço de entrega da `Empresa de quem compra`, lido na página dela. A viagem de `definir-viagem` só decide a retirada ou a entrega em mãos, e uma viagem ainda não confirmada não vale sem a pessoa dizer que vai. Nunca deduza a cidade da conversa. Diga à pessoa qual cidade usou e de onde ela veio.

Quem assina a mensagem é quem as instruções do projeto definem como remetente, e não quem opera a sessão. Leia o pronome e o artigo dessa pessoa no cadastro antes de redigir, e flexione as frases de quem fala, como "interessada" ou "interessado". Sem pronome cadastrado, use linguagem neutra.

Uma mensagem enviada com dado errado ou a mais se corrige editando-a, não mandando outra. Se não der, diga à pessoa quais empresas ficaram assim.

### Passo 5

A empresa recebe cada informação num canal só. Quando uma pessoa da empresa já respondeu no WhatsApp, a conversa segue nesse chat, e o mesmo texto não vai também ao chat geral da empresa.
Antes de enviar a mesma informação a dois chats da mesma empresa, leia o que já foi dito em cada um e mande só o que falta, no chat onde a resposta já começou.

Quando a empresa responde, leia a resposta e responda com os fatos que já se sabe, sem pedir à pessoa o que a conversa já tem. Delegue a leitura e a resposta à habilidade de conversa.
Só leve à pessoa a decisão que é dela: aceitar preço ou orçamento, pagar, combinar data e hora de retirada ou entrega, e passar dado pessoal ou fiscal. Nesses casos, diga as palavras da empresa e a opção que você recomenda.
O orçamento que chega segue `definir-orcamento-de-fornecedor`. A recusa se registra como `definir-negociacao` manda, no mesmo turno.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Empresa deixada sem contato por ter só telefone fixo

Se você deixar sem mensagem a empresa cujo site traz só telefone fixo, ela fica fora da rodada embora tenha e-mail ou formulário, e a pessoa descobre depois.

1. Procure o e-mail e o formulário no site.
2. Prepare a mensagem para esse canal, com o mesmo texto das outras e o sim da pessoa.
3. Só sem nenhum canal de texto a ligação entra, como último recurso, e a resposta diz isso.

### Cotação sem CNPJ e e-mail

Se você enviar a cotação sem o CNPJ e o e-mail de quem compra, a empresa pergunta os dois antes de orçar e a resposta atrasa.

1. Leia o CNPJ e o e-mail na página da `Empresa de quem compra`, na lista de empresas do projeto.
2. Não os peça à pessoa: a página tem os dois.
3. Ponha os dois no fim da mensagem.

### Mesma informação em dois chats da empresa

Se você mandar o mesmo texto ao chat geral da empresa e ao da pessoa que já respondeu, a empresa lê duas vezes e responde em dois lugares, e a conversa se divide.

1. Leia os dois chats antes de enviar.
2. Siga no chat onde a pessoa da empresa já respondeu e mande só o que falta.
3. Registre a troca na discussão da empresa, como `definir-negociacao` manda.

### Empresa consultada sem a especificação

Se você contatar a empresa antes de fechar a especificação, ela pergunta o que a pessoa ainda não decidiu e abre uma segunda rodada.

1. Feche a especificação com `definir-requisito-de-compra`.
2. Leve na primeira mensagem o material, o formato, a medida, a quantidade e o prazo.

### Mínimo de uma empresa tomado como quantidade

Se você usar o mínimo de uma empresa como a quantidade a orçar, a pessoa compra mais do que precisa e a outra empresa orça outro número.

1. Calcule a quantidade pelas unidades das peças, como o Passo 3 manda.
2. Pergunte o mínimo a cada empresa e diga o excesso que sobraria.

### Cidade ou gênero deduzidos na mensagem

Se você escrever a cidade de entrega ou uma frase no feminino ou no masculino sem ler a viagem, a sede e o cadastro de quem assina, a mensagem afirma o que não vale e a empresa orça para o lugar errado.

1. Leia a cidade no endereço de entrega da `Empresa de quem compra`, e na viagem só para retirada ou entrega em mãos.
2. Leia o pronome de quem assina no cadastro e flexione as frases dele.
3. Diga à pessoa a cidade e a fonte, e marque como deduzido só o que nenhuma fonte deu.

### Preferência de uma opção levada como exigência

Se você escrever na mensagem a cor ou o acabamento que a pessoa só preferiu entre as opções de uma pesquisa, como "o preto é menos pior", a empresa entende que não há outra cor, e a pessoa trava com uma arte que ainda vai mandar.

1. Leve como exigência só o que a especificação marca como firme.
2. Antes de redigir, pergunte à pessoa se a cor, o acabamento e a arte entram na mensagem, e leia o que a especificação diz de arte e conteúdo.
3. O que depende de uma arte que a pessoa ainda vai mandar fica fora como exigência: diga que a arte vem depois e pergunte à empresa qual material aceita estampa.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### peça cotação de etiqueta às duas gráficas que achamos

Conferi o cadastro, o rótulo e a nota de cada empresa, li as conversas antigas e preparei uma mensagem por empresa, com o item, a medida, a quantidade confirmada, o pedido mínimo, o CNPJ e o e-mail de quem compra. Peguei o sim da pessoa a todas antes de enviar.

### a gráfica já respondeu no chat do atendente, e o chat geral ainda não tem nada

Segui no chat do atendente e mandei só o que faltava. Não repeti o texto no chat geral da empresa.

## Casos-limite

- A empresa só tem telefone fixo: use o e-mail ou o formulário. Ligue só sem canal de texto.
- A página da empresa de quem compra não tem o CNPJ ou o e-mail: procure no site, no perfil e nas notas fiscais, e peça à pessoa só o que continuar faltando.
- A empresa pede um dado que a especificação não cobre: volte a `definir-requisito-de-compra`.
- O mínimo da empresa passa da quantidade necessária: diga o excesso à pessoa, sem mudar a quantidade.
- A mensagem saiu com dado a mais: edite a mensagem e não mande outra.

## Pegadinhas

- A mesma informação parece mais segura em dois chats da empresa. Ela é lida duas vezes e respondida em dois lugares: siga no chat onde a pessoa da empresa já respondeu.
- A empresa que pergunta o CNPJ e o e-mail mostra que a cotação saiu sem eles. Leve os dois em toda mensagem, lidos da página de quem compra, sem perguntar à pessoa.
- O mínimo de uma empresa parece o padrão do mercado. Ele vale só para ela e não decide a quantidade da pessoa.
- Uma frase dita horas antes sobre a disponibilidade pode ter deixado de valer. Confira no momento do envio.
- A cidade da conversa parece a de entrega, e o nome de quem opera a sessão parece o de quem assina. A cidade vem do endereço de entrega da empresa, e o pronome vem do cadastro de quem assina.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
