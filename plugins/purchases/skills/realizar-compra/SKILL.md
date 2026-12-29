---
name: realizar-compra
description: Leva até a tela final o pedido de compra que a pessoa mandou fazer, decide os extras do checkout e finaliza só com o sim dela ao item, ao total e ao pagamento. Vale para link de pagamento e boleto de frete, e depois manda o comprovante a quem cobrou. Usada ao comprar ou pagar, mesmo sem dizer checkout. Não serve para pesquisar opções nem registrar a compra paga.
compatibility: Precisa de navegador.
metadata:
  author: jimmyandrade
  version: "0.7.0"
  related:
    - ler-conversa-no-whatsapp
    - definir-ativo-imobilizado
    - completar-despesa-de-compra
    - definir-negociacao
    - anexar-arquivo-no-whatsapp
    - definir-pagamento-da-inscricao
    - definir-rotina
    - evoluir-habilidade
    - gerenciar-estoque
    - lancar-despesa-da-empresa
    - pesquisar-compra
    - redigir-com-tom-de-voz
---

# Realizar compra

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades dos plugins `finance`, `messages`, `retail`, `tasks` e `voice` citadas aqui só existem com eles instalados. Sem `finance`, `messages`, `retail` ou `tasks`, pule essa parte e diga qual plugin falta. Sem `voice`, escreva no tom das instruções do projeto e diga que o vocabulário não foi conferido.

### Passo 1

Confirme que a pessoa pediu a compra deste item. Recomendação, aprovação de uma opção ou "me ajuda a entender se vale a pena" não são o pedido. Sem o pedido, volte a `pesquisar-compra`.

Abra a página do anúncio e confira que o item, o vendedor, a variação, a voltagem e o preço são os que a pessoa escolheu. Diferença de preço ou de variação volta à pessoa antes de seguir.

Quando a compra é um link de pagamento que a fornecedora mandou pela conversa, a página é uma fatura: confira quem recebe, o documento e o total, e o parcelamento que a conversa combinou. A fatura quase nunca lista os itens, e quem mandou o link nem sempre conhece o pedido. Procure a lista de itens, as quantidades e a finalidade nas conversas com todas as pessoas da fornecedora e nos registros do projeto, com `ler-conversa-no-whatsapp` e `definir-negociacao`. O que ainda faltar vai à pessoa antes de registrar a despesa. Não deduza item, metragem nem finalidade pelo total.

### Passo 2

Leve o pedido até a tela final de revisão, sem pagar. Use o navegador em que a pessoa já está logada e nunca contorne verificação de conta, captcha ou login: peça que ela os resolva.

Na revisão, leia e guarde o endereço de entrega, a forma e o prazo de entrega, o frete, o total, o nome e o documento da nota, os extras oferecidos e a hora limite da oferta. Confira a entrega com o prazo que a pessoa pediu, como entrega no dia seguinte.

### Passo 3

O que o checkout oferece além do item, como seguro, garantia estendida, assinatura ou frete mais caro, é decisão da pessoa. Não aceite nem recuse sozinho: mostre cada extra, o preço e a opção que o site marca por padrão, e espere a resposta.

A pergunta vem como enquete, com uma alternativa para cada opção do site, com o nome, a cobertura e o preço, e uma para seguir sem o extra. Quando as opções variam em tempo de cobertura, como o seguro de 1, 1,5 e 2 anos, a alternativa de maior tempo leva a marca "tempo máximo" no nome. Antes dela, ponha o navegador embutido à frente, aberto na tela do checkout onde as opções aparecem, para a pessoa conferir com os próprios olhos. Texto corrido numa resposta, sem enquete e sem a tela à vista, não conta como perguntar.

O endereço, o nome da nota e o meio de pagamento também são dela. Diga o que o site mostra, aponte o que difere do que a pessoa disse, como a nota em nome de outra pessoa, e espere. Não digite número de cartão, código de segurança, CPF nem senha.

Quando o meio que a pessoa escolheu não está entre os que o checkout mostra, abra a lista completa antes de dizer que falta. Um cartão que a conta não guarda entra por "novo cartão": abra o formulário, pare nele e peça que a pessoa preencha, porque os dados são dela. As parcelas e os juros de um cartão só aparecem depois que o número é digitado, então não diga que há parcelamento sem juros antes disso.

### Passo 4

Antes de pagar, peça o sim da pessoa a três coisas juntas: o item, o total e o meio de pagamento. Só então marque o meio e finalize. Uma aprovação anterior de outro total ou de outro meio não vale.

Depois de finalizar, confira a confirmação do site e diga o número do pedido, o total pago, o endereço e a data de entrega. Sem confirmação visível, diga que o pagamento não foi confirmado e não repita a compra.

A página de pagamento que pede número do cartão, código de segurança ou captcha é da pessoa: pare nela, diga o total e o parcelamento que a página mostra e peça que ela pague. Num pagamento por Pix, `definir-pagamento-da-inscricao` manda os dados do pagamento na mesma mensagem. Quando ela avisar que pagou, recarregue a mesma página: a confirmação é o saldo zerado e a data de recebimento que a plataforma mostra, e não o aviso dela.

Quando a pessoa avisa que finalizou o checkout por conta própria, confira a compra na lista de compras da loja: o número, a data e a situação são a confirmação. A tela de confirmação do checkout não mostra total, cartão nem parcelas, e o Passo 5 diz onde achá-los.

### Passo 5

Com o pagamento confirmado pelo site, registre a despesa no mesmo turno, sem perguntar, seguindo `lancar-despesa-da-empresa`. Capture as telas da revisão, do seguro e da confirmação enquanto estão abertas e anexe todas como evidência.

Pagamento confirmado de um boleto ou de uma cobrança que uma pessoa de fora mandou, como o frete de uma transportadora, fecha a conversa no mesmo turno, sem perguntar: o pedido de pagar já é o sim a mandar o comprovante a quem cobrou. Vá com `anexar-arquivo-no-whatsapp`, em PDF, junto do que quem cobrou esperava receber, como a confirmação do endereço de entrega.

Quando a mercadoria do frete vem de uma fornecedora com quem a conversa do pedido corre, as pessoas dela que a conversa e os registros mostram recebem o mesmo comprovante, a título de conhecimento, com um texto curto que diz que o frete foi pago. Abra o comprovante antes e confira que ele não mostra dado interno além do pagamento. Cada texto passa por `redigir-com-tom-de-voz`, e cada troca entra no registro por `definir-negociacao` na mesma rodada.

Antes de perguntar o total pago, o cartão, as parcelas, o vendedor ou o documento dele, leia o e-mail do resumo da compra, o e-mail da nota fiscal e o print ou a notificação do pagamento que a pessoa mandou. O e-mail traz o vendedor, o documento dele e se a nota já está disponível. O print traz o total, os quatro últimos dígitos do cartão e se a compra pode ser parcelada. O cartão virtual tem número diferente do físico: vale o da transação. Pergunte só o que nenhuma dessas fontes diz.

O insumo vai para `gerenciar-estoque` e o bem durável para `definir-ativo-imobilizado` quando chegarem, como o Passo 7 de `pesquisar-compra` manda: o item pago e ainda a caminho não é imobilizado. Diga à pessoa que o bem espera a entrega.

Compra com entrega futura ganha, no mesmo turno, uma rotina que acompanha a entrega, seguindo `definir-rotina`: ao confirmar a entrega ela cria o ativo, avisa a pessoa e se pausa. A rotina também pede a nota fiscal ao vendedor, porque o chat do marketplace só abre depois do recebimento. O pedido da nota é texto da marca e passa por `redigir-com-tom-de-voz` antes de ir para a rotina.

O meio de pagamento da despesa segue `completar-despesa-de-compra`: compra paga com o saldo de uma conta de pagamento tem o meio de saldo de conta de pagamento. Se a lista não tem o meio usado, deixe-o vazio, diga qual é o mais próximo e não mude a lista.

Quando nem a plataforma nem o print do pagamento mostram o número do cartão, o meio é o cartão de crédito e a conta que pagou fica vazia até a pessoa dizer qual cartão foi. A soma dos itens pela lista de preços pode não fechar com o total pago: grave a diferença nas observações, sem inventar a causa, como frete ou imposto.

Quando a fornecedora avisa que vai mandar um tecido ou item sem custo para teste, esse item não entra no valor da despesa. A mensagem a ela diz o que o vocabulário do projeto manda dizer, e a conversa só o cita para quem a pessoa disse que pode saber.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Extra do checkout decidido sozinho

Se você recusar ou aceitar o seguro, a garantia estendida ou outro extra sem perguntar, a pessoa paga o que não quis ou fica sem a cobertura que queria.

1. Pare na oferta, ponha o checkout à frente no navegador e abra a enquete com cada opção, o preço e a opção que o site marca por padrão.
2. Espere a resposta antes de marcar ou recusar.
3. Só depois siga para o pagamento.

### Despesa deixada para depois

Se você perguntar se deve registrar a despesa de uma compra que o site confirmou, a pessoa repete o que já pediu e o lançamento atrasa.

1. Registre a despesa no mesmo turno da confirmação.
2. Anexe as telas do checkout como evidência.
3. Deixe o bem durável para a entrega.

### Comprovante esperando um sim que já foi dado

Se você pagar o boleto que a pessoa mandou pagar e perguntar se pode enviar o comprovante a quem cobrou, ou esquecer a fornecedora da mercadoria, a transportadora segue sem liberar a carga e a fornecedora não sabe que o frete saiu.

1. Envie o comprovante a quem cobrou no mesmo turno do pagamento, com o que ela pediu na conversa.
2. Avise, a título de conhecimento, as pessoas da fornecedora da mercadoria.
3. Registre cada troca e a despesa na mesma rodada.

### Pagamento sem o sim ao total

Se você finalizar com a aprovação de uma recomendação, a pessoa paga um total ou um meio que não confirmou.

1. Mostre item, total e meio de pagamento juntos.
2. Espere o sim a esses três.
3. Finalize só depois.

### Nota ou endereço de outra pessoa

Se você seguir sem avisar que a nota sai no nome de outra pessoa ou que o endereço não é o dito, a pessoa descobre depois do pagamento.

1. Compare o que o site mostra com o que ela disse.
2. Aponte a diferença e espere a decisão.

### Dados da despesa pedidos à pessoa

Se você perguntar o total, o cartão ou as parcelas depois da compra, sem ler o e-mail da compra e o print do pagamento, a pessoa repete o que já está na caixa de entrada e na tela que ela mandou.

1. Leia o e-mail do resumo da compra, o da nota fiscal e o print ou a notificação do pagamento.
2. Pergunte só o que nenhum deles diz.
3. Registre a despesa no mesmo turno.

### Cartão fora da lista do checkout

Se você disser que o cartão que a pessoa escolheu não existe, ou prometer parcelas sem juros que ainda não apareceram, ela decide o pagamento com um dado que a página não deu.

1. Abra a lista completa de meios de pagamento.
2. Abra o formulário de novo cartão, pare nele e peça que a pessoa o preencha.
3. Leia as parcelas e os juros só depois que ela digitar o número.

### Itens pedidos só a quem mandou o link

Se você perguntar à pessoa quais itens a fatura cobre, ou procurar só na conversa de quem mandou o link, ela repete o que já disse a outra vendedora e a despesa atrasa.

1. Leia a conversa com cada pessoa da fornecedora e os registros do projeto.
2. Pergunte só o que nenhuma fonte diz, com a lista do que já achou.
3. Não deduza metragem pelo total nem registre item sem a pessoa confirmar.

### Tela do cartão preenchida por você

Se você tentar digitar o cartão ou resolver o captcha da página de pagamento, a página recusa e a pessoa descobre que o pagamento não saiu.

1. Pare na página e diga o total e o parcelamento.
2. Peça que a pessoa pague.
3. Recarregue a página e confira o saldo zerado e a data de recebimento antes de registrar.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### pague o link que a fornecedora mandou pela conversa

Abri a fatura e li quem recebe, o total e as 4 parcelas sem juros que a conversa combinou. A fatura não listava os itens: procurei nas conversas com as duas vendedoras e nos registros, e perguntei só o que faltava. A página pedia número do cartão e captcha: parei e pedi que a pessoa pagasse. Quando ela avisou, recarreguei a página e vi o saldo zerado e a data de recebimento. Registrei a despesa com a tela como comprovante e deixei o cartão e a conta pendentes.

### pague o boleto do frete que a transportadora mandou pela conversa

Li o boleto na conversa, conferi beneficiária, valor e vencimento na tela de revisão e paguei com o saldo da conta depois do sim da pessoa. No mesmo turno enviei à transportadora o comprovante em PDF com o endereço de entrega que ela pedira, enviei o mesmo comprovante a duas pessoas da fornecedora do tecido, a título de conhecimento, lancei a despesa e registrei as três trocas.

### realize a compra desta impressora, entrega amanhã na minha casa

Abri o anúncio e conferi o item e o preço. Fui até a revisão: endereço, entrega no dia seguinte e total. O checkout ofereceu seguro: deixei a tela das opções à frente e abri a enquete com cada plano e o preço. A nota estava no nome de outra pessoa, e avisei. Perguntei o meio de pagamento e finalizei só depois do sim ao item, ao total e ao meio.

### a pessoa finalizou a compra e mandou o link da confirmação

Conferi a compra na lista de compras: número, data e situação. A tela de confirmação não trazia total nem cartão. Li o e-mail do resumo da compra e o da nota fiscal, e o print do pagamento que a pessoa mandou, que mostrava o total, os quatro últimos dígitos do cartão virtual e que a compra não podia ser parcelada. Registrei a despesa com esses dados e perguntei só o que nenhum deles dizia.

## Casos-limite

- A pessoa só aprovou uma recomendação: não compre, volte a `pesquisar-compra`.
- O total ou a variação mudou desde a aprovação: pergunte de novo.
- A loja pede verificação de conta ou captcha: peça que a pessoa resolva.
- A oferta tem hora limite: diga o prazo, e não pague para ganhar tempo sem o sim.
- A confirmação não aparece: não repita a compra, diga que não foi confirmada.
- O link de pagamento chegou pela conversa e a fatura não lista os itens: procure nas conversas com a fornecedora e nos registros, e pergunte só o que faltar.
- O boleto é de frete e a mercadoria vem de uma fornecedora: o comprovante vai também às pessoas dela que a conversa do pedido mostra, a título de conhecimento.
- A pessoa avisa que pagou: confira na própria página de pagamento antes de registrar a despesa.
- O cartão escolhido não está salvo na conta da loja: abra o formulário de novo cartão e peça que a pessoa o preencha.
- A pessoa mandou o print do pagamento ou o link da confirmação: leia os e-mails da compra e o print antes de perguntar o total, o cartão ou as parcelas.

## Pegadinhas

- Recusar o seguro parece a escolha neutra. É dinheiro da pessoa, e quem decide é ela.
- O endereço da conta parece o da entrega. Confira o que o site mostra e o que a pessoa disse.
- O nome da nota é o da conta logada, que pode não ser o de quem compra.
- Quem mandou o link parece conhecer o pedido. A lista de itens pode estar com outra vendedora da mesma fornecedora, ou só com a pessoa.
- A soma da lista de preços parece fechar com o total pago. Uma diferença sem causa na conversa fica nas observações como diferença, sem nome de frete ou imposto.

- A tela de confirmação do checkout parece trazer tudo. Ela não mostra total, cartão nem parcelas: o e-mail e o print do pagamento mostram.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
