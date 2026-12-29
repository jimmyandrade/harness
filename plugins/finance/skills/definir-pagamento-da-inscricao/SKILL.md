---
name: definir-pagamento-da-inscricao
description: Use essa habilidade sempre que for tratar o prazo, o valor, o sinal ou a chave Pix para pagar uma inscrição ou a vaga numa feira ou evento, ou antes de pagar a um terceiro, mesmo sem dizer pagamento. Cobre também o post de divulgação da organização, depois do pagamento. NÃO use para gravar o status da inscrição, lançar a despesa depois de paga, preencher o formulário nem pagar pela pessoa.
allowed-tools: notion:notion-ai-search notion:notion-fetch
compatibility: Precisa de internet e, para conferir o titular, do app de pagamento da empresa aberto no navegador.
metadata:
  author: jimmyandrade
  version: "0.9.0"
  related:
    - criar-enquete
    - definir-inscricao
    - definir-negociacao
    - definir-tarefa
    - enviar-email
    - lancar-despesa-da-empresa
    - procurar-email
    - enviar-mensagem-no-whatsapp
    - comentar-em-post
    - definir-agenda
    - usar-whatsapp-web
    - escrever-valor-monetario
---

# Definir pagamento da inscrição

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Prazo curto para pagar` é o tempo que falta até o prazo máximo de pagamento, abaixo do qual o prazo conta como em cima da hora. Com o prazo curto, a mensagem à organização não pergunta de desconto nem de condição.
"Prazo curto para pagar": "48 horas"
# `Design system do e-mail` é o design system com que o e-mail do comprovante à organização é montado. Vazio, o e-mail sai em texto simples.
"Design system do e-mail": ""
```

## Instruções

As habilidades dos plugins `calendar`, `content`, `messages` e `tasks` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

Ao tratar participação, reserva de vaga, taxa, sinal, boleto ou lista de espera, procure o prazo máximo para responder ou confirmar interesse e o prazo máximo para pagar, e diferencie os dois.

Procure em todas as fontes: propriedades, comentários datados, e-mail por `procurar-email`, canal já registrado, edital, regulamento, formulário, site e PDF. Uma regra relativa, como "até 2 dias após a confirmação", não responde o prazo de confirmação.

Sem data nem regra confiável, sinalize isso antes de qualquer recomendação, sugira perguntar à organização e não considere a participação segura, salvo se já estiver confirmada e paga. Nunca invente a data. Toda pendência acionável vira tarefa por `definir-tarefa`.

### Passo 2

A vaga se confirma depois do pagamento. Antes dele, a mensagem à organização pede só o que falta para pagar, como o valor, a chave Pix e o titular. Depois de enviar o comprovante, ela pede que a organização confirme que a vaga está reservada. Perguntar da reserva antes de pagar não faz sentido.

Para confirmar o valor, a mensagem pede que a organização o informe e não repete o valor que a marca calculou, porque o valor dela pode ser outro e a conta da marca soaria como uma exigência. A conta da marca fica para a pessoa conferir contra a resposta.

A moeda de um valor da organização com cifrão e sem sigla, como "$100,00", vem da ordem de `escrever-valor-monetario` e não se pergunta à organização.

O espaço que a mensagem cita, como meia baia, baia inteira ou o número da baia, é o que a pessoa escolheu para esta edição. O espaço de uma edição anterior, mesmo registrado, não entra no texto: a organização pode vender outro formato agora. Sem a escolha, pergunte à pessoa antes de rascunhar.

Quando a organização manda dois dados de pagamento diferentes, como duas chaves Pix, a mensagem pede que ela diga qual vale, com uma enquete de resposta única por `criar-enquete`, uma opção por chave, escrita como ela mandou e com o horário da mensagem. Ninguém paga antes da resposta, e a chave marcada ainda passa pela conferência do titular do Passo 3.

Com o prazo de pagamento dentro de `Prazo curto para pagar`, a mensagem não pergunta de desconto nem de outra condição: o desconto que a organização já ofereceu por escrito vale como ela disse, e a mensagem pede só o que falta para pagar. Qualquer dúvida sobre o desconto fica para depois do pagamento, com o comprovante.

### Passo 3

A pessoa só paga depois de conferir o titular da chave. Com a chave Pix em mãos, consulte o nome do titular, o documento e o banco na tela de conferência do app de pagamento da empresa, sem pagar. Pare nessa tela: não confirme valor, não digite senha e feche a aba. Diga à pessoa o que a tela mostrou.

Todo aviso, pergunta ou pendência que depende de a pessoa pagar, como "você já pagou ou vai pagar?", leva na mesma mensagem tudo o que ela precisa para pagar sem procurar: a chave Pix inteira como veio da fonte, com o tipo da chave e o favorecido quando a fonte os diz, o valor exato, para quem é, o motivo e o link da conversa de onde a chave veio. A chave aparece só na conversa com a pessoa que paga: comentário do Notion, memória, commit e pull request levam a chave mascarada ou nem a citam.

Compare o titular e o banco com o nome da organização e com o que ela informou. Se não batem, ou se a organização não os informou, peça a ela a confirmação do nome do titular e do banco antes do pagamento, e só então devolva a decisão à pessoa. Pagar é sempre a decisão e o ato da pessoa.

### Passo 4

Com o pagamento aprovado, abra o comprovante no app e baixe o arquivo sem pedir o sim: é o comprovante da própria empresa e o download não tira nada da conta. Guarde-o na pasta da sessão, anexe-o na fonte de dados e confira o valor, o titular e o horário nele antes de enviar.

Envie o comprovante à organização pelos dois canais. Pelo WhatsApp, o arquivo vem antes do texto que pede a confirmação do recebimento e da vaga, por `enviar-mensagem-no-whatsapp`. Por e-mail, por `enviar-email`, com o comprovante em anexo e o corpo montado com o `Design system do e-mail`. Sem o e-mail da organização, procure-o nas fontes, como o regulamento, o formulário e o histórico, e diga que não achou se for o caso. Cada texto passa pelo vocabulário e segue o sim da pessoa a ele.

Registre o resultado como comentário datado na discussão da página da pessoa ou da empresa, por `definir-negociacao`. O pagamento feito vai por `lancar-despesa-da-empresa`, com o comprovante.

### Passo 5

Depois do pagamento e do evento na agenda, procure o post de divulgação da organização: a pessoa passa o link, ou você o acha. A organização costuma divulgar primeiro no grupo da feira no WhatsApp, que a sessão dona do WhatsApp Web lê por `usar-whatsapp-web`, e depois no perfil dela no Instagram. Leia o grupo antes do perfil e não diga que não achou sem ter olhado os dois. Com o post, proponha um comentário do perfil da marca nele, para dar visibilidade à marca. Sem post, não proponha nada.

Leia o post pelo navegador: o texto, a data, o horário, o local e os comentários que já existem, em tom e tamanho. Use esses dados para completar o evento na agenda, por `definir-agenda`, e o registro do evento, conferindo contra o que já está lá. Dado que diverge do que já está registrado vai à pessoa, não se grava sozinho.

Com o post lido e o evento completo, o comentário da marca nele segue `comentar-em-post`, com o link do post e o motivo, a visibilidade da marca. Quem redige, pede o sim, publica e registra o comentário é essa habilidade.

## Problemas comuns

### Pedido à organização antes do pagamento

Se você perguntar da reserva antes de pagar, escrever o valor da marca no pedido de confirmação ou perguntar do desconto com o prazo curto, a organização estranha o pedido, esconde o valor dela atrás de um sim ou gasta o tempo que falta.

1. Antes do pagamento, peça só o que falta para pagar, e que a organização informe o valor, sem escrever o número da marca.
2. Dentro de `Prazo curto para pagar`, não toque no desconto.
3. Confira a resposta contra a conta da marca: se divergirem, mostre os dois à pessoa e não pague. A reserva e a dúvida do desconto vão na mensagem do comprovante.

### Comprovante pedido ou enviado por um canal só

Se você pedir o sim para baixar o comprovante, ou enviá-lo só pelo WhatsApp, a pessoa repete o pedido e a organização fica sem o documento por e-mail.

1. Baixe o comprovante assim que o pagamento for aprovado.
2. Envie pelo WhatsApp e por e-mail, com o e-mail montado no `Design system do e-mail`.
3. Registre o envio dos dois canais na fonte de dados.

### Cobrança de pagamento sem os dados

Se você perguntar "você já pagou ou vai pagar?" sem a chave, o valor, o favorecido e o link da conversa, a pessoa precisa pedi-los e procurar na conversa antes de pagar.

1. Ponha na mesma mensagem a chave inteira como veio, o tipo e o favorecido quando a fonte os diz, o valor, para quem, o motivo e o link da conversa.
2. Mostre a chave só a quem paga, e mascare-a em comentário, memória, commit e pull request.

### Pagamento sem conferir o titular

Se você entregar a chave Pix sem o titular e o banco, a pessoa paga a um nome que não reconhece e descobre o erro depois.

1. Consulte o titular e o banco na tela de conferência, sem pagar.
2. Compare com o nome da organização e diga o resultado.
3. Sem batida, peça à organização a confirmação do nome e do banco antes do pagamento.

### Post da organização sem comentário da marca

Se você registrar a taxa e o evento e deixar o post de divulgação da organização passar, a marca perde a visibilidade que a participação dá.

1. Com o post, leia-o pelo navegador e complete o evento na agenda e no registro do evento.
2. Passe o comentário da marca a `comentar-em-post`.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### A Loja Exemplo vai pagar o sinal da feira e a organização passou só a chave Pix, um e-mail.

Consultei a chave na tela de conferência do app de pagamento, sem pagar. O titular era uma pessoa física com um nome diferente do da organização, e o banco não tinha sido informado. Disse isso à pessoa, registrei a consulta na discussão da página da organização e propus pedir à organização o nome do titular e o banco antes do pagamento.

### a pessoa precisa pagar o sinal e você vai perguntar se ela já pagou

Escrevi na mesma mensagem a chave Pix inteira, o tipo e o favorecido que a organização informou, o valor exato, para quem é, que era o sinal da vaga, e o link da conversa onde a organização mandou a chave. No comentário do Notion registrei só o pagamento, com a chave mascarada.

### A taxa da feira foi paga, o evento está na agenda e a pessoa passou o link do post de divulgação da organização.

Li o post pelo navegador: o texto, a data, o horário e o local. Conferi a data e o horário contra o evento e completei o local que faltava. Passei o comentário da marca a `comentar-em-post`, com o link do post.

## Casos-limite

- O prazo de pagamento está dentro de `Prazo curto para pagar`: peça só o que falta para pagar, sem perguntar de desconto.
- A organização já informou titular e banco por escrito e a tela mostra os mesmos: diga que batem e devolva a decisão à pessoa.
- A tela de conferência não abre ou pede senha: não digite nada. Diga o que falhou e peça a confirmação à organização.
- A organização mandou duas chaves Pix diferentes: pergunte qual vale por enquete, uma opção por chave, e não pague antes da resposta.
- A edição anterior foi de meia baia e a organização agora só vende a baia inteira: a mensagem cita o espaço que a pessoa escolheu agora.
- A chave é de um CNPJ e o nome da tela é um MEI com o número no nome: é o formato normal desse cadastro. Compare o documento e o banco com o que a organização disse.
- A pessoa pergunta o que falta para pagar: responda com os mesmos dados da cobrança, sem pedir que ela os procure.
- A fonte não diz o tipo da chave nem o favorecido: mostre a chave como veio e diga que a fonte não os traz.
- Não há post de divulgação da organização, ou a pessoa não passou o link e o perfil da organização não o mostra: não proponha comentário.

## Pegadinhas

- Perguntar da reserva ou do desconto parece prudência antes de pagar. A reserva vem do pagamento, e com o prazo curto o desconto já oferecido por escrito vale como foi dito.
- Perguntar se a pessoa já pagou parece curto e educado. Sem a chave e o valor na mesma mensagem, a pergunta a faz procurar o que a sessão já tinha.
- Consultar a chave parece o primeiro passo de pagar. A tela de conferência só mostra o titular: pagar começa em "Continuar", e quem continua é a pessoa.
- A busca na internet pelo titular costuma voltar vazia para MEI. A tela de conferência do app de pagamento é a fonte.
- O perfil da organização no Instagram parece o único lugar da divulgação. O grupo da feira no WhatsApp costuma receber o post antes, e a sessão que não é dona pede a leitura à dona em vez de pular o grupo.
- O post da organização parece só divulgação. Ele também traz data, horário e local que completam o evento e o registro.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
