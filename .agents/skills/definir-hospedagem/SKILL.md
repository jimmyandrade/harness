---
name: definir-hospedagem
description: Define a hospedagem de uma viagem, da cotação que decide a data até o que ela pede depois da reserva, como nome e documento dos hóspedes, veículo e chegada, e a resposta a quem hospeda, com o sim se leva dado pessoal. Usada quando o anfitrião ou o hotel escreve, ou a pessoa pede para agradecer ou avisar. Não serve para ler a reserva, registrar a viagem nem redigir no tom da marca.
metadata:
  author: jimmyandrade
  version: "0.30.0"
  aliases:
    - responder-pedido-da-hospedagem
  related:
    - acompanhar-veiculo
    - conversar-no-whatsapp
    - definir-empresa
    - definir-perfil-social
    - definir-pessoa
    - definir-politica
    - acompanhar-retornos-pendentes
    - definir-viagem
    - evoluir-habilidade
    - lancar-despesa-da-empresa
    - ler-pagamentos-da-plataforma
    - procurar-email
    - realizar-compra
    - redigir-com-tom-de-voz
---

# Definir hospedagem

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Nome civil na resposta` é `não`, que manda só o nome completo do cadastro, ou `sim`, que acrescenta o nome civil de registro entre parênteses.
"Nome civil na resposta": "não"
"Modo de aprendizado": "perguntar"
# `Política de viagem` é o link da página da política de viagem do negócio, que guarda os critérios de hospedagem. Vazio, a habilidade a procura no workspace conectado e, sem achá-la, pergunta uma vez onde ela está.
"Política de viagem": ""
```

## Instruções

### Passo 1

```mermaid
flowchart LR
  Q{O pedido é?} -->|responder o que a hospedagem pediu| E[Esta habilidade]
  Q -->|cotar antes de decidir a data da viagem| E
  Q -->|agradecer ou avisar quem hospeda| E
  Q -->|achar nome, endereço ou código da reserva| V[definir-viagem]
  Q -->|escrever o texto no tom da marca| R[redigir-com-tom-de-voz]
  Q -->|cadastrar o hóspede| P[definir-pessoa]
```

Esta habilidade cuida da hospedagem, da cotação que antecede a data da viagem até o pedido de dados depois da reserva. Achar a reserva e ligar a hospedagem à viagem segue `definir-viagem`. A reserva feita à mão não deixa rastro no Notion.

Procure o pedido antes de perguntar: na conversa da plataforma, no e-mail da reserva e no WhatsApp ou e-mail do hotel.
Leia o pedido e a data da mensagem.

Para ler a conversa, siga a ordem de `definir-viagem`: CLI, API, MCP, skill e, por último, o navegador na aba em que a pessoa já entrou. Não entre na plataforma por ela.

Hotel responde por e-mail ou WhatsApp, com `procurar-email` ou `conversar-no-whatsapp`. Anfitrião responde na conversa da reserva.

### Passo 2

Junte só o que a hospedagem pediu: a viagem e a hospedagem no Notion, o cadastro de cada pessoa e, para o veículo, o que `acompanhar-veiculo` usa.

Quem viaja vem das pessoas da viagem ou dos hóspedes da hospedagem, e o veículo vem dos veículos da viagem, nas propriedades que o mapeamento de dados do projeto indica.

Sem a lista de quem viaja, pergunte, sem supor pelo histórico de outra viagem.

O nome de cada hóspede é o nome completo do cadastro, que em quem tem nome social é o nome social: a pessoa se cadastra na hospedagem com ele e é tratada por ele.
Com `Nome civil na resposta` em `não`, o nome civil de registro não vai na resposta nem na confirmação, e nenhuma mensagem trata a pessoa por ele. Com `sim`, ele entra entre parênteses só onde o documento o exige, e o tratamento segue o nome social.

Documento, placa e telefone são dados sensíveis: leia do cadastro, mostre na confirmação e só copie para a resposta ou para o formulário do anfitrião.
Dado que falta no cadastro, pergunte uma vez, com o nome da pessoa, e grave a resposta por `definir-pessoa`.

Banco da viagem ou da hospedagem sem propriedade para as pessoas ou para os veículos é limitação do banco: diga isso e recomende uma relação com o banco de pessoas e outra com o de veículos. Não crie nem altere propriedade sem a autorização da pessoa.

Veículo só entra quando a pessoa vai de carro. Sem o transporte definido, pergunte antes de pedir a placa.

### Passo 3

O rascunho mostrado à pessoa segue este formato:

```
Hospedagem: <nome ou endereço, com o código da reserva>
Canal: <plataforma, e-mail ou WhatsApp em que a resposta vai>
O que a hospedagem pediu: <o pedido em uma linha, com a data da mensagem>

Hóspedes
| Hóspede | Nome completo | Documento | Origem do dado |
| 1 | <nome> | <documento, ou "falta"> | <página do cadastro, ou "informado agora"> |

Veículo: <marca, modelo, cor e placa, ou "não vai de carro">
Chegada: <dia e horário previstos, ou "falta">
Dados que não entram: <o que a hospedagem não pediu>

<texto exato da resposta, num bloco de código>

Falta antes de enviar: <o que a pessoa ainda precisa informar, ou "nada">
Posso enviar? <pergunta que pede o sim>
```
O texto da resposta passa por `redigir-com-tom-de-voz` antes de ser mostrado e traz só o pedido: quem chega, o veículo se foi pedido e o horário previsto.
Quando a pessoa dita o texto, como um agradecimento ou um aviso de chegada, sem dado pessoal nem promessa além do que ela disse, o pedido já é o sim: envie pelo canal da reserva, sem a tela de confirmação, e diga o que enviou.
Quando a hospedagem pede dado de hóspedes já cadastrados na hospedagem do Notion, abra o link do anfitrião sem perguntar e preencha o que o rascunho tem, menos o número do documento, que a pessoa digita. Não conclua o registro sem a pessoa. Dado de quem não está cadastrado espera o sim.

### Passo 4

Com o sim, envie pelo canal em que o pedido chegou e confira na conversa que a mensagem saiu. Na plataforma de hospedagem, a conversa mostra a mensagem como enviada e lida.
Depois de um registro em formulário do anfitrião, capture a tela da conclusão e anexe-a na conversa da reserva, com o texto que diz o que a pessoa preencheu fora do padrão e pede a confirmação do recebimento. Envie o texto só depois que o anexo estiver na conversa.

Registre na hospedagem o envio dos dados e quando, sem repetir o documento nem a placa. Se a hospedagem prometeu algo em troca, como liberar a portaria ou a vaga, registre na viagem o combinado e o prazo.

### Passo 5

Toda reserva com canal de mensagens do anfitrião entra no acompanhamento no mesmo turno, sem perguntar, por `acompanhar-retornos-pendentes`.
Não crie rotina para a reserva: etiquete a conversa do e-mail como aguardando retorno e acrescente uma linha ao registro das pendências.

A hospedagem manda o que falta, como a senha de acesso, perto do check-in: não espere ela escrever primeiro.

Hospedagem com garagem de parceiro: pergunte ao anfitrião, pelo canal da reserva, os dias e os horários em que ela funciona do check-in ao check-out, se é preciso interfonar e se há outra opção quando fecha cedo.
Compare a resposta com a hora mais tarde em que a pessoa volta e registre-a na hospedagem.

A rotina do canal avisa a pessoa a cada mensagem nova e entrega o resumo à sessão que espera. A senha de acesso nunca vai no aviso nem no Notion: o aviso só diz que ela chegou e onde ver.

Quando a hospedagem faz uma pergunta e a pessoa ainda não mandou responder, deixe um rascunho de resposta, sem enviar.
O envio segue o Passo 3.

A cada resposta, registre na hospedagem em quantos minutos ela veio, para saber quando conferir.

### Passo 6

O dado da hospedagem vai nas propriedades da página, nunca no corpo dela.
Uma hospedagem nova nasce do modelo de hospedagem do banco, cujo aviso no topo repete essa regra.
As propriedades da hospedagem seguem o `registro-da-hospedagem`.
Uma viagem pode ter várias hospedagens, cada uma com o seu registro. Viagem longa com poucas noites cadastradas é lacuna: pergunte onde ficou nas outras.

Antes de decidir a data de uma viagem, cote a hospedagem das datas candidatas: cada opção é uma hospedagem em cotação, ligada à viagem, e a data sai da comparação.

Antes de buscar, leia a política de viagem do negócio: os critérios de hospedagem são fatos do negócio e vivem nela e no cadastro de quem viaja, não aqui. Com `Política de viagem` vazio, procure a política no workspace conectado. Sem achá-la, pergunte uma vez onde ela está, em vez de buscar sem critérios.

Exigência nova que a pessoa dita durante a busca vai primeiro para a política, por `definir-politica`, e só então se aplica. Necessidade de quem viaja vai para o cadastro dela, por `definir-pessoa`.

As datas candidatas vêm das preferências de viagem: leia os dias para não viajar e os preferenciais da localidade, e os melhores dias de cada pessoa que viaja, nas propriedades que o mapeamento de dados do projeto indica. Data que cai num dia a evitar não é candidata. Sem essas propriedades no mapeamento, diga a limitação e pergunte os dias. Siga também as regras gerais da política já lida, como a antecedência e o dia da volta.

Leia também no cadastro de cada pessoa que viaja as necessidades e as preferências, como cama, climatização e sensibilidades, e pergunte uma vez só o que nem o cadastro nem a política dizem, como o transporte e a cama desta viagem. De carro, a hospedagem precisa de estacionamento e o veículo entra na viagem.

O teto por noite é o da política ou, sem ele, o que a pessoa disser. Sem os dois, não pergunte: use o maior valor por noite das hospedagens anteriores da mesma localidade, lido nas propriedades de preço e de noites que o mapeamento de dados do projeto indica, e diga que o teto veio do histórico. Sem histórico da localidade ou sem essas propriedades no mapeamento, diga a limitação e pergunte o teto.
Busque pelo endereço exato do compromisso, não pelo bairro: centre o mapa nele e anote a distância de cada candidata até o local. Filtre a busca pelo que a política, o cadastro e a pessoa pedem. Candidata que quebra uma cláusula da política ou o que o cadastro exige não entra na tabela, e segue o registro da recusa abaixo.

Classifique cada candidata lendo primeiro as avaliações mais baixas, para ver o risco. Na plataforma que ordena as avaliações, ordene pelas mais baixas e leia as piores, em vez de ler as mais relevantes.

Leia cada avaliação baixa inteira, abrindo o "Mostrar mais", porque a queixa costuma vir no fim, depois dos elogios. Uma de 4★ ou 3★ pode trazer o problema e vale tanto quanto uma de 1★. Nunca declare "sem queixa" por trecho cortado. Leia também a resposta do anfitrião a cada avaliação baixa: culpar o hóspede, ignorar a queixa ou colar texto de IA é sinal de risco.

Guarde toda candidata lida na sessão, sem esperar pedido, no formato do `registro-da-hospedagem`. A que não atende um critério da política é gravada como descartada, com o motivo na propriedade de motivo, dito pela cláusula da política que ela quebra, ou pela decisão da pessoa, com quem decidiu e quando. Esse registro é o histórico de recusas. De toda hospedagem usada, guarde o link do anúncio na própria hospedagem, para a pessoa poder voltar a ela.

Cadastre também o anfitrião de toda candidata lida: o perfil da plataforma, por `definir-perfil-social`, com o ID do perfil como chave, ligado à hospedagem. A pessoa, por `definir-pessoa`, só entra com nome e sobrenome. Anfitrião empresa liga o perfil à empresa, por `definir-empresa`. Outro anúncio de anfitrião conhecido: diga que é o mesmo e o que já se sabe dele.

Confira na página de comodidades de cada candidata, uma a uma, se o que a política e o cadastro tratam como necessidade existe e não aparece como indisponível: o filtro da busca não garante, e a candidata que passou no filtro pode listar a comodidade como indisponível. Avaliação que relata um problema que a política ou o cadastro tratam como motivo de recusa descarta a candidata, pela cláusula que ela quebra.

Com poucas avaliações, leia todas, diga que a evidência é pouca e não trate a nota máxima como segurança. Verifique o anfitrião com pouca história pelos outros anúncios dele. Descarte a que cair numa regra da política ou numa sensibilidade de quem viaja, lida no cadastro de cada pessoa.

Toda vez que citar uma hospedagem, na tabela ou no texto, cite-a como link, e todo link leva as datas da viagem e o número de hóspedes já preenchidos, como `?check_in=AAAA-MM-DD&check_out=AAAA-MM-DD&adults=N` no Airbnb, para a pessoa abrir o preço e a disponibilidade do período. Sem esse formato, mostre o link simples e avise que as datas não vêm.

O preço de uma candidata é o total do período lido na página do anúncio, não no cartão da busca; com desconto, cite o total e o original. Com duas ou mais candidatas vivas, ofereça o `comparativo-de-hospedagens`.

Na falta de candidata boa, ou antes de buscar na plataforma, procure entre as hospedagens anteriores da mesma localidade a avaliada como voltaria. Mostre a distância em km dela até o compromisso e compare, lado a lado, o preço da diária, a distância e a avaliação.

Quem volta a uma hospedagem em que já ficou tem o endereço exato registrado. Antes de medir a distância por um ponto aproximado, leia a propriedade de endereço em texto do cadastro da anterior, o e-mail ou o evento de agenda do check-in e, se faltar, a página da reserva na plataforma. Só a hospedagem nova ainda não reservada não o tem. Grave o endereço também na hospedagem nova.

Antes de reservar de novo no mesmo anúncio ou anfitrião, confira se há avaliação pendente dele, em Viagens ("Como foi sua estadia?") e nas Mensagens ("Deixar avaliação"). Havendo, avalie antes, pelo Passo 7.

Antes de reservar, leia a política de cancelamento na página do anúncio e diga-a à pessoa junto do total.

O preço de uma hospedagem anterior vem da despesa dela, ligada à viagem: some as despesas de hospedagem da viagem e divida pelas noites. Sem a despesa, leia o valor, as noites e as taxas com `ler-pagamentos-da-plataforma` e registre-a por `lancar-despesa-da-empresa`, com o recibo.

Antes de sugerir onde ficar, leia a avaliação e o motivo de todas as hospedagens anteriores, de qualquer lugar, porque um incidente de uma cidade vale para as outras. A avaliada como evitar não é sugerida, e a avaliada como talvez vem com o motivo.

Antes de apresentar uma candidata, procure nas hospedagens já cadastradas o mesmo anúncio, o mesmo anfitrião ou o mesmo estabelecimento. Havendo recusa anterior, mostre o motivo registrado e não a proponha de novo sem a pessoa pedir.
A avaliação tem o motivo, o dia e quem avaliou, cada um na sua propriedade. Grave quando a pessoa a disser, com o nome de quem decidiu. A casa de um parente segue a mesma regra.
Incidente que a pessoa conta é motivo da avaliação da hospedagem em que aconteceu: pergunte qual foi se não souber, e não o deixe só numa política, porque as avaliações são a fonte que guia a busca seguinte. O critério que o incidente ensina vai à política do negócio, por `definir-politica`.
Avaliação da hospedagem no Notion que a pessoa ainda não fez fica como pendência: não a preencha por ela. A avaliação pública segue o Passo 7.

Antes de gravar a avaliação ou uma despesa, e antes de criar uma página, procure a hospedagem já cadastrada nas hospedagens da viagem pelas datas e pelo código, porque o cadastro pode ter só o anfitrião no título. Identifique-a pela reserva, com o nome do anúncio, o código e as datas, e não pelo bairro que a pessoa citou. A linha do extrato só traz o valor, as datas e a cidade, então abra a reserva antes de perguntar à pessoa.
Estadia deixada antes do fim ou trocada registra o check-out do dia em que a pessoa saiu, e o motivo da troca vai no motivo da avaliação.

### Passo 7

Para completar viagens passadas, leia o histórico de reservas na conta da plataforma de quem reservou, numa aba em que a pessoa já esteja logada. A conta pode não ser a da sessão: peça à pessoa que entre na conta certa e não troque de usuário por ela.
Leia só datas, horários e o primeiro nome do anfitrião e compare com o Notion antes de gravar. A reserva vale mais que a cotação: a data e o status vêm dela.
Hospedagem paga por terceiro não aparece na plataforma: pergunte quem foi e quem pagou, em vez de concluir que falta.
A tabela do que achou cita, em cada linha, a viagem e o ponto de contato, ou diz que não há. Viagem sem ponto de contato também é viagem, e se cadastra por `definir-viagem`.
Com só o primeiro nome do anfitrião, não cadastre a pessoa: fica o perfil da plataforma ligado à hospedagem.
Grave só depois que a pessoa aprovar a tabela.
Na tela de pagamento de uma reserva, não escolha, não troque nem confirme a forma de pagamento e não pague: quem paga é a pessoa. A forma marcada pela plataforma, ou listada só pelos quatro últimos dígitos, não vale como resposta. Pergunte a forma e a conta, mostre o total e pare. A compra de um item segue `realizar-compra`.

No Airbnb, as conversas mais antigas ficam em Mensagens, na seção "Recentes", e a página Viagens mostra o código da reserva. Reserva cancelada tem conversa própria, separada da estadia que a substituiu.

Antes de avaliar uma estadia, leia todo o histórico de conversa com o anfitrião na plataforma e baseie a avaliação nele. Não copie senha, Wi-Fi nem outro dado sensível. Vale para toda avaliação.
O texto público que cita outra hospedagem diz "outra acomodação do Airbnb", nunca "outro anfitrião".
A avaliação publicada não pode ser editada no Airbnb: o formulário passa a dizer que já foi enviada. Confira o texto e mostre o rascunho à pessoa antes de publicar.

Depois que a pessoa pagar, confira a conversa com o anfitrião no intervalo que ela disser e registre no Notion o que ele responder sobre as pendências, até ele aceitar ou recusar.

### Passo 8

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Mensagem do anfitrião sem ninguém lendo

Se você deixar para a pessoa abrir a conversa, a mensagem com a senha ou uma exigência fica sem leitura.

1. Etiquete a conversa e acrescente a linha ao registro, sem criar rotina.
2. Registre o tempo de resposta da hospedagem.

### Busca sem a política

Se você buscar sem ler a política, o negócio perde o critério e a pessoa vê de novo a candidata já recusada.

1. Leia a política antes de buscar e procure o histórico de recusas.
2. Leve a exigência nova à política, por `definir-politica`, antes de aplicá-la.
3. Grave a recusa com o motivo.

### Dado inventado

Se você preencher quem viaja com a pessoa da última viagem ou completar um documento, a hospedagem libera o acesso à pessoa errada.

1. Leia quem viaja na viagem do Notion e marque o que falta como falta.
2. Pergunte só isso, uma vez.

### Documento fora da tela de confirmação

Se você enviar o documento ou a placa sem mostrá-los antes, a pessoa não decide o que sai.

1. Mostre o rascunho completo com cada dado sensível e espere o sim.
2. Envie só depois dele.

### Resposta fora do canal

Se você responder fora do canal do pedido, a hospedagem não vê a resposta.

1. Responda no canal do pedido.
2. Sem acesso, entregue o texto e diga onde colar.

### Rascunho no lugar do envio

Se você devolver só o rascunho de um texto que a pessoa ditou, o anfitrião fica sem resposta.

1. Texto ditado, sem dado pessoal: envie pelo canal da reserva e confira que saiu.
2. Dado de hóspede cadastrado: monte o rascunho pronto e a pessoa digita o documento.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o anfitrião pediu, na conversa da reserva, o nome do segundo hóspede, o CPF de ambos e os dados do carro

A viagem não traz o segundo hóspede nem o transporte: perguntei quem é e se vão de carro. Com as respostas, montei o rascunho, mostrei o CPF de cada um e a placa e esperei o sim. Com ele, enviei, conferi que saiu e registrei o envio, sem repetir os documentos.

### a pessoa dita uma exigência nova no meio da cotação

Levei a exigência à política por `definir-politica`, só então a apliquei e gravei as candidatas que a quebram como descartadas, com o motivo. Uma recusada antes veio com o motivo e não foi proposta de novo.

## Casos-limite

- A hospedagem pede um dado que o cadastro não tem e a pessoa não sabe: avise a pessoa, não envie a resposta pela metade e registre a pendência na viagem.
- A pessoa já respondeu à mão: leia a conversa e registre o envio, sem repetir os dados.
- Nenhuma política achada no workspace: pergunte uma vez onde ela está e não busque sem critérios.
- A pessoa pede uma candidata recusada antes: apresente-a com o motivo e registre a nova decisão, com quem decidiu e quando.
- O pedido é só uma pergunta de confirmação, sem dado pessoal: responda sem o modelo.

## Pegadinhas

- A reserva da plataforma parece mostrar a estadia vivida. Quem trocou de lugar no meio mostra o período reservado, e o vivido é o que a pessoa conta.
- A conta logada parece ter todas as reservas. Cada pessoa tem a sua.
- A vaga oferecida parece valer a qualquer hora. A garagem de parceiro tem horário e pode pedir interfone.
- O nome civil de quem tem nome social só sai como `Nome civil na resposta` manda, ou se a pessoa pedir.
- O pedido de documento some com a tradução automática: leia a mensagem original.
- Dado sensível não vira memória, nota nem comentário: fica no cadastro e na resposta enviada.
- A exigência dita no meio da busca parece valer só para esta conversa. É critério do negócio: vai à política antes de ser aplicada.


## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
