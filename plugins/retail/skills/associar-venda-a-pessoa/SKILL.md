---
name: associar-venda-a-pessoa
description: Decide quem é a pessoa de uma venda, confere o nome, o pagador e o homônimo antes de vincular, etiqueta o contato que pagou e decide quando a venda presencial a consumidor final pessoa física pode ficar sem pessoa identificada. Usada quando uma venda precisa de cliente, mesmo sem dizer cliente. NÃO serve para lançar a venda, cadastrar a pessoa nem emitir nota.
metadata:
  author: jimmyandrade
  version: "0.7.1"
  related:
    - lancar-venda
    - definir-pessoa
    - definir-cliente-da-loja
    - procurar-resposta-pronta
    - enviar-mensagem-no-whatsapp
    - identificar-duplicata
    - rotular-conversa
    - manter-contato-no-whatsapp
    - evoluir-habilidade
    - procurar-antes-de-perguntar
    - definir-janela-de-contato
---

# Associar venda a pessoa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Etiqueta do contato que pagou` é a etiqueta de contato que a pessoa cliente ganha quando a venda está paga. Vazio, a venda não etiqueta a pessoa.
"Etiqueta do contato que pagou": ""
# `Etiqueta do contato com envio` é a etiqueta de contato da venda que tem envio, com postagem. Vazio, a venda não a aplica.
"Etiqueta do contato com envio": ""
# `Playbook da régua de pós-compra` é a página de políticas e playbooks com os contatos depois da compra e o prazo de cada um. Vazio, procure antes de perguntar.
"Playbook da régua de pós-compra": ""
# `Contatos do negócio com clientes` diz por quais ferramentas e números o negócio fala com clientes, por público quando há mais de um, como o WhatsApp Business no celular, o WhatsApp Web no número do negócio, o Meta Business Suite e a integração da loja com o WhatsApp. Cada ferramenta consta nas stacks do projeto. Vazio, procure nas stacks antes de perguntar.
"Contatos do negócio com clientes": ""
# `Horário de contato sem janela cadastrada` é o horário em que o negócio pode mandar o agradecimento e a régua a uma pessoa cliente sem janela de contato na página, como `08:00 a 20:00`. Vazio, procure antes de perguntar.
"Horário de contato sem janela cadastrada": ""
# `Perfis para cruzar com a venda` lista os perfis sociais do negócio, como o do Instagram, cujos seguidores novos se cruzam com o pagador de uma venda. Vazio, a venda não cruza seguidores.
"Perfis para cruzar com a venda": []
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `messages` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

A pessoa cliente de uma venda, no máximo uma, é o histórico de compras. Cadastrar a pessoa segue `definir-pessoa`. Identifique a pessoa sempre que der: a venda sem pessoa é a exceção do Passo 3. Lançar a venda segue `lancar-venda`, que chama esta habilidade para decidir quem é a pessoa.

```mermaid
flowchart LR
  Q{Há pessoa cliente?} -->|achada| C[Passo 2: conferir]
  Q -->|não achada| N{Pode ficar sem pessoa?}
  N -->|sim, Passo 3| A[Relação vazia e comentário datado]
  N -->|não| P[Identificar a pessoa e cadastrar por definir-pessoa]
  C --> E[Passo 4: etiquetar]
  A --> E
  P --> C
```

### Passo 2

Quando a pessoa informa uma venda, procure antes a transação no meio de pagamento, na ordem de meios das instruções do projeto, pelo valor e pelo horário, e leia o pagador. Não pergunte quem comprou antes dessa busca.

Com `Perfis para cruzar com a venda` preenchido, leia também quem começou a seguir cada perfil perto do horário da venda e cruze o nome e o usuário com o pagador e com o que a pessoa disse. O seguidor que bate é candidato: seguir o perfil não prova a compra, então mostre-o com o pagador e pergunte antes de vincular. Seguidor que não bate com ninguém não entra na venda.

Antes de vincular a pessoa cliente, confira quem é, também quando a busca acha uma página só. Vincule apenas quando o nome completo, ou outro dado dito pela pessoa, como a cidade, bate com a página. O primeiro nome não basta.

Quando não bate, pergunte mostrando a página, o que a pessoa disse, o pagador que o meio mostrou e o seguidor candidato. Não diga que ele não mostra o pagador sem abrir a transação. Cartão presencial costuma vir sem cliente associado e o Pix traz o pagador.

Quando a pessoa diz que a cliente é outra, a venda não reaproveita a página do homônimo. Cadastre a cliente por `definir-pessoa`, com a localidade dita e o não confundir com ligado ao homônimo, e só então vincule.

Antes de vincular, busque a pessoa cliente com `identificar-duplicata`, pelo nome, pelas variações, pelas notas e pelo nome civil. Sem a página, pare e pergunte. Não crie a pessoa na venda e não escolha entre parecidas.

Antes de mostrar o plano da venda, procure a pessoa cliente também na loja virtual, por `definir-cliente-da-loja`, pelo telefone, pelo e-mail e pelo nome. O plano diz o que já existe, com o link do cliente da loja e o da página, e o pedido vai para o cliente que existe. Sem essa busca, o plano não propõe criar o cliente.

### Passo 3

A venda fica sem pessoa identificada só quando as cinco condições valem juntas: é presencial, a compradora é pessoa física, o pagamento é à vista por Pix ou cartão, ninguém pediu nota fiscal e não há envio, prazo nem sinal. A norma que permite isso é da contabilidade: confirme a regra do regime da empresa com `contabilidade` antes de dizer que vale.

Antes de aceitar a venda sem nome, procure o nome no meio de pagamento, no pagador do Pix, na loja virtual e nos seguidores novos de `Perfis para cruzar com a venda`. Achou o nome: siga o Passo 2.

Pare e identifique a pessoa quando a compradora é pessoa jurídica, há envio, pediram nota, ou a venda é a prazo, encomenda, sinal ou consignação. Troca, devolução, estorno e cancelamento seguem o parecer da `contabilidade`, e a pessoa do pedido original não se perde.

Mesmo anônima, a venda grava os dados mínimos: data real, valor pago, meio de pagamento, ponto de contato e unidades. A relação com a pessoa fica vazia: não crie pessoa nem registro genérico, como "cliente não identificado", para preenchê-la.

Grave num comentário datado da venda que ela é anônima, onde o nome foi procurado, quem confirmou as cinco condições e quando. Quando o nome aparecer depois, vincule a pessoa e comente a mudança.

### Passo 4

Com o pagamento pago, aplique a `Etiqueta do contato que pagou` à pessoa cliente: na conversa dela, por `rotular-conversa`, ou, sem conversa, no contato, pela ferramenta que o guarda. A `Etiqueta do contato com envio` entra só quando a venda tem envio: retirada no local não leva. A venda sem pessoa não leva etiqueta.

### Passo 5

Todo telefone coletado na venda é da pessoa cliente, mesmo sem conversa no WhatsApp, e costuma ser pessoal, o que não é problema. O negócio fala com ela só pelos `Contatos do negócio com clientes`, o do público dela quando há mais de um, e nunca pelo telefone pessoal de sócia, sócio ou equipe. Garanta que a pessoa está cadastrada como cliente em cada canal com cadastro de clientes, por `definir-cliente-da-loja`, com o telefone, também quando o telefone chega depois da venda, e grave na página dela de onde o número veio: a venda, a data, o ponto de contato e quem o coletou.

Com o telefone, o agradecimento pela compra é devido. Procure a resposta pronta de agradecimento por `procurar-resposta-pronta`, rascunhe por `enviar-mensagem-no-whatsapp` com a data da venda e envie com o sim da pessoa, pelo contato do negócio que serve ao público dela, que pode ser a integração da loja com o WhatsApp. Ferramenta ou número usado que não consta nas stacks do projeto vira proposta de cadastro, sem travar o envio. Sem resposta pronta, cadastre-a pelo mesmo caminho antes de rascunhar.

Procure antes a conversa da pessoa pelo número e pelo nome. Quem comprou no presencial e retirou a compra lá pode não ter conversa digital com o negócio: a busca vazia não é falha, é a etapa dela. A interação digital ainda não começou, e o agradecimento é o primeiro contato, que abre a conversa, com a apresentação que `enviar-mensagem-no-whatsapp` manda. Diga essa etapa e a evidência, como a compra no presencial e a falta de conversa, antes do rascunho. A cidade da pessoa vem da página dela ou da venda, e o texto cita só o lugar dela.

O agradecimento e cada contato da régua só saem dentro da janela de contato da pessoa, como `definir-janela-de-contato` manda, conferida ao rascunhar e de novo na hora do envio. Sem janela na página, vale o `Horário de contato sem janela cadastrada`. Fora do horário, nada sai: o rascunho espera o próximo horário permitido, e o pedido de enviar já, feito de madrugada, não o substitui.

A régua do `Playbook da régua de pós-compra` manda um contato depois da compra a cada prazo dela. Confira na página da pessoa e na conversa quais contatos já saíram e rascunhe o que venceu, do mais atrasado ao mais recente, inclusive de venda antiga. Diga à pessoa cada contato que não saiu, com a data em que venceu. A venda sem telefone e sem conversa não tem o que enviar: diga isso.

### Passo 6

Antes de encerrar, releia a página da pessoa e diga o resultado de cada item: a etiqueta do Passo 4, a localidade, o tipo de público, o cliente na loja com o link, o telefone, e o contato no WhatsApp salvo, rotulado e com a nota que abre com o link da página, por `manter-contato-no-whatsapp`. O contato é da sessão dona do WhatsApp Web: peça-o a ela no mesmo pedido da leitura ou do envio, com o link da página, o nome no padrão e os rótulos. Item sem resultado é feito agora ou dito como pendente, nunca omitido.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Cliente ligada pelo primeiro nome

Se você vincular a pessoa cliente porque a busca pelo primeiro nome achou uma página só, a venda pode ir para a homônima e o histórico de compras muda de dono.

1. Siga o Passo 2: compare o nome completo e a cidade, leia o pagador no meio de pagamento e, sem resposta lá, pergunte.
2. Cliente que não é a página achada: cadastre-a por `definir-pessoa`, com o não confundir com ligado ao homônimo.

### Comprador perguntado antes da busca

Se você perguntar quem comprou antes de abrir o meio de pagamento e os seguidores novos, a pessoa responde o que a transação já mostrava, e a venda presencial fica anônima sem necessidade.

1. Ache a transação pelo valor e pelo horário e leia o pagador.
2. Cruze o pagador com os seguidores novos de `Perfis para cruzar com a venda`.
3. Mostre o candidato e pergunte antes de vincular.

### Pessoa duplicada

Se você criar uma cliente que já existe, a venda aponta para o registro errado.

1. Busque com `identificar-duplicata` antes de vincular.
2. Sem a página, pare e pergunte.
3. A pessoa se cadastra por `definir-pessoa`.

### Anônima sem a conferência

Se você deixar a venda sem pessoa só porque ninguém disse o nome, uma venda com envio, nota pedida ou prazo fica sem a identificação que ela exige.

1. Procure o nome no meio de pagamento, no pagador do Pix, na loja virtual e nos seguidores novos.
2. Confira as cinco condições do Passo 3.
3. Falhou uma: pare e identifique a pessoa.

### Registro genérico no lugar da pessoa

Se você vincular um registro como "cliente não identificado" à venda anônima, a relação aponta para uma pessoa que não existe, e o histórico de compras mistura clientes diferentes.

1. Deixe a relação com a pessoa vazia.
2. Comente a venda com a data, onde procurou o nome e quem confirmou as condições.
3. Não crie pessoa para a venda anônima.

### Telefone sem agradecimento

Se você vincular a pessoa e parar na etiqueta, o telefone que a venda coletou fica sem o agradecimento e sem a régua, e a cliente não tem como nos achar.

1. Cadastre a cliente na loja virtual com o telefone e grave de onde o número veio.
2. Rascunhe o agradecimento com a resposta pronta e envie com o sim da pessoa.
3. Confira a régua de pós-compra e diga cada contato atrasado.

### Agradecimento com a cidade do negócio

Se você mandar o agradecimento pronto a quem comprou no presencial e mora noutra cidade, a frase de entrega cita a cidade do negócio, e a primeira mensagem da cliente promete o que não vale para ela.

1. Procure a cidade na página da pessoa e na venda.
2. Troque o lugar da frase pelo dela, ou tire a frase sem a cidade.
3. Diga que a conversa não existe e que o agradecimento é o primeiro contato.

### Contato de pós-compra enviado de madrugada

Se você enviar o agradecimento ou um contato da régua porque a pessoa pediu para mandar, sem conferir o horário, a cliente recebe a mensagem de madrugada.

1. Confira a janela da pessoa, ou o `Horário de contato sem janela cadastrada`, ao rascunhar e na hora do envio.
2. Fora do horário, deixe o rascunho esperando e diga o próximo horário permitido.
3. Envie nesse horário, com o sim da pessoa, pelo contato do negócio.

### Venda vinculada e cadastro parado

Se você vincular a pessoa e parar no agradecimento, a página fica sem localidade, etiqueta, cliente na loja e contato salvo, e a pessoa completa tudo à mão.

1. Cadastre a pessoa por `definir-pessoa`, com o modelo e todas as propriedades que uma fonte responde.
2. Aplique a etiqueta, cadastre o cliente na loja e peça o contato à dona do WhatsApp Web.
3. Releia a página e diga o resultado de cada item, como o Passo 6 manda.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### A cliente do cartão presencial não tem nome na venda.

Procurei o pagador no meio de pagamento, no Pix, na loja virtual e nos seguidores novos e não achei. A venda era presencial, à vista, sem nota nem envio, para pessoa física. Deixei a relação com a pessoa vazia, gravei os dados mínimos e comentei a venda com a data, onde procurei o nome e quem confirmou.

### Vendemos agora uma bolsa por Pix.

Achei o Pix no meio de pagamento pelo valor e pelo horário, com o nome do pagador. Entre os seguidores novos do perfil, um tinha o mesmo nome. Mostrei os dois e perguntei antes de vincular.

### A venda com envio chegou sem cliente.

Há envio, então a venda não pode ficar anônima. Parei e perguntei quem é a destinatária.

### A cliente pagou por Pix e deixou o telefone na venda presencial.

Vinculei a pessoa, cadastrei-a na loja virtual com o telefone e gravei na página dela que o número veio da venda daquele dia, no ponto de contato. Achei a resposta pronta de agradecimento, rascunhei com a data da venda e pedi o sim. A régua tinha mais um contato vencido, que listei com a data.

## Casos-limite

- A busca acha uma página só, e o nome completo não bate: não vincule. Leia o pagador e pergunte.
- Cliente, unidade ou conjunto ausente: pare e pergunte. A cliente se cadastra por `definir-pessoa`, e o conjunto e a unidade não se criam aqui.
- Pedido de enviar o agradecimento ou a régua fora do horário de contato: o rascunho espera o próximo horário permitido. O pedido não muda a janela.
- Telefone coletado, mesmo sem conversa no WhatsApp: é da pessoa. Cadastre na loja virtual, grave a origem e rascunhe o agradecimento e os contatos vencidos da régua.
- Cartão presencial sem o nome do pagador: cruze os seguidores novos pelo horário e pergunte. Sem candidato, siga o Passo 3.
- Venda anônima: a relação com a pessoa fica vazia. Não crie pessoa nem registro genérico para ela.
- Pessoa jurídica, envio, pedido de nota, prazo, encomenda, sinal ou consignação: identifique a pessoa. Não deixe a venda anônima.
- O nome aparece depois de a venda ficar anônima: vincule a pessoa por este passo e comente a mudança com a data.
- Troca, devolução, estorno ou cancelamento de venda anônima: siga o parecer da `contabilidade`.

## Pegadinhas

- A pessoa cliente sem página no projeto parece nova também na loja virtual. Ela pode já ser cliente da loja, cadastrada no caixa: procure lá antes do plano.
- O WhatsApp usado para achar a cliente parece o canal da venda. Ele só identifica a pessoa. O ponto de contato vem da pessoa, perguntado antes de criar, e `lancar-venda` o grava.
- Nome de cliente que parece completo pode ser só o primeiro nome com a cidade errada. A página achada só vale com o nome completo ou outro dado dito.
- O pedido de mandar já parece valer a qualquer hora. O agradecimento e a régua seguem o horário de contato, e de madrugada o rascunho espera.
- Um seguidor novo com o nome do pagador parece o comprador. Seguir o perfil não prova a compra: mostre e pergunte antes de vincular.
- Venda anônima parece venda sem dado nenhum. Data real, valor, meio de pagamento, ponto de contato e unidades continuam obrigatórios.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
