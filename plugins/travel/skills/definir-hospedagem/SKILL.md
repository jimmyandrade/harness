---
name: definir-hospedagem
description: Define a hospedagem de uma viagem depois da escolha, com o estado dela e o que ela pede depois da reserva, como documento, veículo e chegada, e responde a quem hospeda, com o sim se leva dado pessoal. Usada quando o anfitrião ou o hotel escreve, ou a pessoa pede para agradecer ou avisar. Não serve para cotar candidatas, ler a reserva nem redigir no tom da marca.
metadata:
  author: jimmyandrade
  version: "0.41.0"
  aliases:
    - responder-pedido-da-hospedagem
  related:
    - acompanhar-veiculo
    - anexar-arquivo
    - cotar-hospedagem
    - ler-conversa-no-whatsapp
    - definir-pessoa
    - definir-politica
    - acompanhar-retornos-pendentes
    - definir-viagem
    - evoluir-habilidade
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
```

## Instruções

As habilidades dos plugins `contacts`, `messages`, `purchases`, `retail` e `voice` citadas aqui só existem com eles instalados. Sem `contacts`, `messages`, `purchases` ou `retail`, pule essa parte e diga qual plugin falta. Sem `voice`, escreva no tom das instruções do projeto e diga que o vocabulário não foi conferido.

### Passo 1

```mermaid
flowchart LR
  Q{O pedido é?} -->|responder o que a hospedagem pediu| E[Esta habilidade]
  Q -->|cotar ou comparar candidatas antes de reservar| C[cotar-hospedagem]
  Q -->|agradecer ou avisar quem hospeda| E
  Q -->|achar nome, endereço ou código da reserva| V[definir-viagem]
  Q -->|escrever o texto no tom da marca| R[redigir-com-tom-de-voz]
  Q -->|cadastrar o hóspede| P[definir-pessoa]
```

Esta habilidade cuida da hospedagem depois da escolha: o registro, o estado e o pedido de dados depois da reserva. Cotar e comparar candidatas antes de reservar segue `cotar-hospedagem`. Achar a reserva e ligar a hospedagem à viagem segue `definir-viagem`. A reserva feita à mão não deixa rastro na fonte de dados.

Procure o pedido antes de perguntar: na conversa da plataforma, no e-mail da reserva e no WhatsApp ou e-mail do hotel.

Para ler a conversa, siga a ordem de `definir-viagem`, com o navegador por último, na aba em que a pessoa já entrou. Não entre na plataforma por ela.

Hotel responde por e-mail ou WhatsApp, com `procurar-email` ou `ler-conversa-no-whatsapp`. Anfitrião responde na conversa da reserva.

### Passo 2

Junte só o que a hospedagem pediu: a viagem e a hospedagem na fonte de dados, o cadastro de cada pessoa e o que `acompanhar-veiculo` usa.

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
Quando a hospedagem pede dado de hóspedes já cadastrados na hospedagem da fonte de dados, abra o link do anfitrião sem perguntar e preencha o que o rascunho tem, menos o número do documento, que a pessoa digita. Não conclua o registro sem a pessoa. Dado de quem não está cadastrado espera o sim.

### Passo 4

Com o sim, envie pelo canal em que o pedido chegou e confira na conversa que a mensagem saiu. Sem acesso ao canal, entregue o texto e diga onde colar.
Depois de um registro em formulário do anfitrião, capture a tela da conclusão e anexe-a na conversa da reserva, com o texto que diz o que a pessoa preencheu fora do padrão e pede a confirmação do recebimento. Envie o texto só depois do anexo.

Registre na hospedagem o envio e quando, sem repetir o documento nem a placa. Se ela prometeu algo em troca, como liberar a vaga, registre na viagem o combinado e o prazo.

### Passo 5

Toda reserva com canal de mensagens do anfitrião entra no acompanhamento no mesmo turno, sem perguntar, por `acompanhar-retornos-pendentes`.
Não crie rotina para a reserva: etiquete a conversa do e-mail como aguardando retorno e acrescente uma linha ao registro das pendências.

A hospedagem manda o que falta, como a senha de acesso, perto do check-in: não espere ela escrever primeiro.

Antes de perguntar ao anfitrião sobre acesso e garagem, leia a conversa da reserva, a mensagem automática de boas-vindas dele e a acomodação, com as estadias anteriores nela, e não pergunte o que já foi respondido ou combinado.

O acesso tem camadas: a portaria do prédio, a garagem e a unidade, cada uma com o seu meio, como Face ID, interfone, teclado numérico ou chave. O método de check-in que a plataforma mostra fala de uma camada só, em geral a unidade. Antes de perguntar, leia as propriedades de acesso da acomodação, pelos nomes do mapeamento de dados do projeto. A pergunta cita cada camada pelo nome e nunca põe o meio de uma camada como alternativa ao de outra, como "Face ID ou teclado" quando o Face ID abre a garagem e o teclado abre a porta.

Do que falta, pergunte os dias e os horários da garagem de parceiro, se é preciso interfonar e se há outra opção quando fecha cedo. Compare a resposta com a hora mais tarde em que a pessoa volta e registre-a.

Quando a chegada prevista difere do check-in da reserva, avise o anfitrião com os dois horários explícitos, junto das perguntas que a chegada tarde torna necessárias, como se o acesso já cadastrado basta ou se o primeiro acesso passa pela portaria, e se o check-in nesse horário é possível. Agradeça de novo a gentileza anterior, se houve.

Antes de propor ao anfitrião uma data nova, como remarcar a reserva, abra o anúncio com o período proposto e o número de hóspedes, confira que as datas estão livres e anote o preço que a plataforma mostra. Quem decide é a caixa de reserva do anúncio, com o total e o botão de reservar, não o calendário: um dia marcado como disponível pode estar preso ao check-out de outra reserva. Proponha só o período livre e diga à pessoa o preço lido. Com o período ocupado, mostre à pessoa as datas livres mais próximas antes do rascunho.

O que a mensagem de boas-vindas pede, como dado dos hóspedes e do veículo, vai nessa mesma mensagem, pelo Passo 3. Toda mensagem com dado termina pedindo que o anfitrião confirme que recebeu e que o check-in está certo.

A rotina do canal avisa a pessoa a cada mensagem nova. A senha nunca vai no aviso nem na fonte de dados: o aviso só diz que ela chegou e onde ver.

Pergunta da hospedagem sem ordem de resposta fica como rascunho, sem enviar, e o envio segue o Passo 3.

Registre em quantos minutos cada resposta veio, para saber quando conferir.

### Passo 6

O dado da hospedagem vai nas propriedades da página, nunca no corpo dela.

O lugar e a estadia são dois registros, nas duas listas que o mapeamento de dados do projeto indica. A acomodação guarda o lugar: o anúncio, o endereço e o complemento, o anfitrião, o acesso por camada e a avaliação do lugar. A estadia guarda uma ida ou uma cotação: a viagem, o estado, as datas, os hóspedes, o código da reserva, a política de reembolso e a avaliação daquela estadia, e se liga a uma acomodação.

Antes de criar a estadia, procure a acomodação pelo link do anúncio, pelo anfitrião ou pelo endereço e, sem ela, crie-a. Voltar ao mesmo lugar é estadia nova ligada à mesma acomodação, que já traz o acesso e o histórico, sem copiar nada. Sem a lista de acomodações no mapeamento, grave o lugar na própria estadia e recomende a lista.
Uma hospedagem nova nasce do modelo de hospedagem do banco, cujo aviso no topo repete essa regra.
As propriedades da hospedagem seguem o `registro-da-hospedagem`.
O meio de acesso de cada camada vai na propriedade de acesso dela, na acomodação, e o passo a passo, com a fonte, nas instruções de acesso da acomodação, pelos nomes do mapeamento. O que muda a cada reserva, como o anfitrião cadastrar o Face ID de novo, vai em comentário datado na estadia. Senha, código e Wi-Fi nunca vão para a fonte de dados. O código da reserva vai na propriedade própria, nunca no complemento do endereço. Sem a propriedade, diga a limitação e recomende-a.
Uma viagem pode ter várias hospedagens, cada uma com o seu registro. Viagem longa com poucas noites cadastradas é lacuna: pergunte onde ficou nas outras.

O estado da hospedagem é uma máquina de estados, e a habilidade lê o nome de cada opção no mapeamento de dados do projeto; sem o nome, pare e peça. Os estados são: em cotação, em análise, em espera, aprovada, reserva pedida, reservada e os finais reprovada, cancelada e concluída. Aprovada diz que a pessoa gostou da hospedagem, não que decidiu reservar nela.

As transições até a decisão são de `cotar-hospedagem`: ela cria a candidata em cotação, a passa a em análise ao ler as avaliações e a reprova quando quebra uma cláusula da política. A pessoa a aprova, a deixa em espera ou a reprova.

Só a pessoa decide reservar: a habilidade registra o pedido enviado como reserva pedida e, com a confirmação da plataforma ou do hotel, como reservada. Reservada vira concluída depois do check-out. Cancelada é só a reserva efetuada e depois cancelada; a recusada antes de reservar é reprovada, com o motivo. De toda hospedagem usada, guarde o link do anúncio na acomodação, para a pessoa poder voltar a ela.

A política de reembolso é dado estruturado, não texto. A data da reserva, até quando o reembolso é integral, até quando é parcial e o percentual do parcial vão nas propriedades da seção de política de reembolso da hospedagem, lidas no mapeamento de dados do projeto, e o complemento do endereço nunca guarda nenhum deles. A hora que a plataforma não mostra fica vazia, nunca estimada, e a situação do cancelamento é calculada, não digitada. Sem a propriedade, diga a limitação e recomende-a, sem gravar noutro campo e sem criar a propriedade sem a autorização da pessoa.

A avaliação tem o motivo, o dia e quem avaliou, cada um na sua propriedade. Grave quando a pessoa a disser, com o nome de quem decidiu. A casa de um parente segue a mesma regra.
Incidente que a pessoa conta é motivo da avaliação da hospedagem em que aconteceu: pergunte qual foi se não souber, e não o deixe só numa política, porque as avaliações são a fonte que guia a busca seguinte. O critério que o incidente ensina vai à política do negócio, por `definir-politica`.
Avaliação na fonte de dados que a pessoa não fez fica pendente: não a preencha por ela. A avaliação pública segue o Passo 7.

Antes de gravar a avaliação ou uma despesa, ou de criar uma página, procure a hospedagem já cadastrada na viagem pelas datas e pelo código: o cadastro pode ter só o anfitrião no título. Identifique-a pela reserva (anúncio, código e datas), não pelo bairro que a pessoa citou. A linha do extrato só traz valor, datas e cidade: abra a reserva antes de perguntar.
Estadia deixada antes do fim registra o check-out do dia em que a pessoa saiu, e o motivo da troca vai no da avaliação.

### Passo 7

Para completar viagens passadas, leia o histórico de reservas na conta de quem reservou, numa aba em que a pessoa já esteja logada. Se a conta não for a certa, peça que ela entre; não troque de usuário por ela.
Leia só datas, horários e o primeiro nome do anfitrião e compare com a fonte de dados. A reserva vale mais que a cotação: a data e o status vêm dela.
Hospedagem paga por terceiro não aparece na plataforma: pergunte quem pagou.
A tabela do que achou cita, em cada linha, a viagem e o ponto de contato, ou diz que não há. Viagem sem ponto de contato também é viagem, e se cadastra por `definir-viagem`.
Com só o primeiro nome do anfitrião, não cadastre a pessoa: fica o perfil da plataforma ligado à acomodação.
Grave só depois que a pessoa aprovar a tabela.
Na tela de pagamento de uma reserva, não escolha, não troque nem confirme a forma de pagamento e não pague: quem paga é a pessoa. A forma marcada pela plataforma não vale como resposta. Pergunte a forma e a conta, mostre o total e pare. A compra de um item segue `realizar-compra`.

No Airbnb, as conversas mais antigas ficam em Mensagens, na seção "Recentes", e a página Viagens mostra o código da reserva. Reserva cancelada tem conversa própria, separada da estadia que a substituiu.

Antes de avaliar uma estadia, leia todo o histórico de conversa com o anfitrião e baseie a avaliação nele, sem copiar senha, Wi-Fi nem outro dado sensível.
O texto público que cita outra hospedagem diz "outra acomodação do Airbnb", nunca "outro anfitrião".
A avaliação publicada não pode ser editada no Airbnb: confira o texto e mostre o rascunho à pessoa antes de publicar.

Depois que a pessoa pagar, confira a conversa com o anfitrião no intervalo que ela disser e registre o que ele responder sobre as pendências, até aceitar ou recusar.

### Passo 8

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Mensagem do anfitrião sem ninguém lendo

Se você deixar a conversa para a pessoa abrir, a senha ou a exigência fica sem leitura.

1. Etiquete a conversa e acrescente a linha ao registro, sem criar rotina.

### Dado inventado

Se você preencher quem viaja com a pessoa da última viagem ou completar um documento, a hospedagem libera o acesso à pessoa errada.

1. Leia quem viaja na viagem da fonte de dados e marque o que falta como falta.
2. Pergunte só isso, uma vez.

### Documento fora da tela de confirmação

Se você enviar documento ou placa sem mostrá-los, a pessoa não decide o que sai.

1. Mostre o rascunho completo com cada dado sensível e espere o sim.
2. Envie só depois dele.

### Rascunho no lugar do envio

Se você devolver só o rascunho de um texto ditado, o anfitrião fica sem resposta.

1. Texto ditado, sem dado pessoal: envie pelo canal da reserva e confira que saiu.
2. Dado de hóspede cadastrado: monte o rascunho pronto e a pessoa digita o documento.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o anfitrião pediu, na conversa da reserva, o nome do segundo hóspede, o CPF de ambos e os dados do carro

A viagem não traz o segundo hóspede nem o transporte: perguntei quem é e se vão de carro. Com as respostas, montei o rascunho, mostrei o CPF de cada um e a placa e esperei o sim. Com ele, enviei, pedi a confirmação do recebimento e registrei o envio, sem repetir os documentos.

## Casos-limite

- A hospedagem pede um dado que o cadastro não tem e a pessoa não sabe: avise a pessoa, não envie a resposta pela metade e registre a pendência na viagem.
- A pessoa já respondeu à mão: leia a conversa e registre o envio, sem repetir os dados.
- O pedido é só uma pergunta de confirmação, sem dado pessoal: responda sem o modelo.

## Pegadinhas

- A reserva da plataforma parece mostrar a estadia vivida. Quem trocou de lugar no meio mostra o período reservado, e o vivido é o que a pessoa conta.
- A conta logada parece ter todas as reservas. Cada pessoa tem a sua.
- A vaga oferecida parece valer a qualquer hora. A garagem de parceiro tem horário e pode pedir interfone.
- Voltar ao mesmo anúncio parece pedir uma hospedagem copiada da anterior. É estadia nova ligada à mesma acomodação, e o acesso, o endereço e o anfitrião ficam só nela.
- O método de check-in da plataforma parece o acesso inteiro. Ele fala de uma camada, e a garagem e o prédio podem ter outro meio.
- O nome civil de quem tem nome social só sai como `Nome civil na resposta` manda, ou se a pessoa pedir.
- O pedido de documento some com a tradução automática: leia o original.
- Dado sensível não vira memória, nota nem comentário: fica no cadastro e na resposta enviada.
- A candidata recusada antes de reservar parece cancelada. Cancelada é só a reserva efetuada; a recusada é reprovada.


## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
