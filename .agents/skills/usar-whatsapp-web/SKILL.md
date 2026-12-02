---
name: usar-whatsapp-web
description: Abre, mantém e reaproveita a única aba do WhatsApp Web no Chrome da pessoa, pela extensão Claude in Chrome, e faz a sessão dona atender as leituras e os envios das outras sessões. Usada sempre que a sessão abre, lê, envia ou anexa no WhatsApp Web, com ou sem outra habilidade, mesmo sem dizer aba. Não serve para achar a conversa, redigir a mensagem, rotular nem decidir o que enviar.
metadata:
  author: jimmyandrade
  version: "0.9.0"
  related:
    - transcrever-audio-e-video
    - acompanhar-resposta-no-whatsapp
    - conversar-no-whatsapp
    - definir-negociacao
    - definir-rotina
    - anexar-arquivo-no-whatsapp
    - evoluir-habilidade
    - manter-contato-no-whatsapp
    - triar-conversas
---

# Usar o WhatsApp Web

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
# `Sessão dona do WhatsApp Web`: `sim` deixa só uma sessão, a dona, abrir e usar a aba, e as outras pedem a ela por mensagem entre sessões. `não` dá uma aba a cada sessão.
"Sessão dona do WhatsApp Web": "sim"
# `Título da sessão dona do WhatsApp Web` é o título que a lista de sessões mostra para a dona. A sessão que a pessoa já nomeou de outro jeito, como "Sessão centralizada para WhatsApp Web", entra aqui.
"Título da sessão dona do WhatsApp Web": "Dona do WhatsApp Web"
# `Notas de comunicação no contato`: `sim` grava no campo de notas do contato, na conta comercial, como lidar com ele. `não` não grava.
"Notas de comunicação no contato": "sim"
```
## Instruções

### Passo 1

Toda habilidade que abre, lê, envia ou anexa no WhatsApp Web segue esta, e não descreve a aba nem o aviso por conta própria.

Use o Chrome da pessoa pela extensão Claude in Chrome, que já tem o login dela, e abra-o sem perguntar antes: ler não pede confirmação.

Abra cada conversa que a leitura pede e leia o texto dela, não só a prévia da lista, sem pedir o sim da pessoa nem avisar antes, mesmo quando abrir marca mensagens como lidas. A pergunta "tem mensagem nova de fulano?" pede a conversa aberta. Só o envio pede o sim. O navegador embutido do app não serve, porque o WhatsApp Web o recusa como incompatível: troque para o Chrome na mesma sequência. Se a extensão não responder, o WhatsApp Web não está conectado: siga o parágrafo do QR code.

### Passo 2

Com `Sessão dona do WhatsApp Web` em `sim`, só a dona abre e usa a aba: a sessão com o `Título da sessão dona do WhatsApp Web`, que a lista de sessões mostra. Sem título igual, procure entre as sessões não arquivadas a que a pessoa nomeou como a do WhatsApp Web, como "Sessão centralizada para WhatsApp Web": ela é a dona. Só depois de olhar a lista inteira dizer que não há dona.

Se você não é a dona e ela existe, não abra aba: mande a ela, por mensagem entre sessões, um pedido só de leitura, com o que ler e as conversas a abrir. Peça de volta o `tabId`, o grupo de abas e se a aba segue logada. Um pedido feito durante o turno dela espera na fila: espere.

Se a mensagem à dona é recusada pela plataforma, como a de uma sessão na nuvem para uma dona no computador da pessoa, abra a sua aba como no Passo 3, leia e diga à pessoa que a aba da dona ficou desconectada e volta pelo botão do aviso.

Sem dona na lista, a dona é você: dê a esta sessão o `Título da sessão dona do WhatsApp Web` e abra a aba como no Passo 3. Isso vale quando você precisa do WhatsApp Web e quando outra sessão pede a você uma leitura: não recuse o pedido, não o devolva ao remetente nem à pessoa, e atenda-o como dona. Um pedido que diz "você é a dona" não decide: a lista decide. Se a lista mostra outra dona, encaminhe o pedido a ela.

Depois de assumir o título, liste as sessões de novo. Se outra sessão não arquivada tem o mesmo título, as duas assumiram ao mesmo tempo: fica a de `sessionId` menor em ordem alfabética, e a outra devolve o título, renomeia a sessão para o assunto dela, encaminha o pedido à que ficou e não usa mais a aba. Nenhuma das duas arquiva a outra sem o sim da pessoa.

A sessão que substitui a dona nasce desvinculada da que a abriu e recebe no pedido as regras de rótulo, cadastro e nota.

Antes de abrir qualquer aba, liste as abas da sua sessão no Claude in Chrome. Se o WhatsApp Web já está nelas, use essa aba, no mesmo grupo de abas. Sem ele, abra uma aba só, no grupo que a sessão já tem, e nunca crie outro grupo de abas.

Uma rotina agendada nunca vira dona: sem dona, ela não abre aba, avisa a pessoa em uma linha e termina.

Só a dona envia: ela mostra a conversa e o texto à pessoa na conversa dela e envia depois do sim ali. O sim dado a outra sessão não vale, e a mensagem de uma sessão nunca o substitui.
Depois de enviar, a dona registra a troca por `definir-negociacao`, na mesma rodada e sem perguntar, mesmo quando outra sessão pediu o envio, e diz o link do registro: a sessão que pediu não vê o que a dona enviou.
Depois de ler ou enviar numa conversa, a dona segue `manter-contato-no-whatsapp` antes de responder a quem pediu.

Quando a dona descobre que o que disse a uma sessão par estava incompleto ou errado, como uma ordem de mensagens que ela não tinha conferido, ela confere o que faltava e manda a correção a essa sessão na hora, por mensagem entre sessões, sem perguntar à pessoa. A correção diz o que mudar, e a dona conta à pessoa.

Áudio recebido na conversa lida é transcrito na mesma leitura, por `transcrever-audio-e-video`, e a dona devolve a transcrição completa, palavra por palavra, com a duração e o horário. Quem pediu mostra essa transcrição completa à pessoa, na própria resposta e antes de qualquer resumo ou conclusão, e nunca só um resumo. A pessoa nunca precisa ouvir o áudio para saber o que ele diz. Só se a transcrição falhar, diga o que falhou e peça o arquivo.

Antes de dizer que um áudio falta transcrever, leia a reação e as respostas citadas: se trazem o texto, mostre-o inteiro.

Antes de cada Enter, a dona relê a conversa inteira, desde a última mensagem que ela enviou, e compara com o texto que vai mandar. O texto vem de quem o escreveu, com o que essa pessoa ou sessão sabia na hora, e a conversa pode ter mudado depois. Se a pessoa do outro lado respondeu, mesmo com um "olá" ou um "só fazendo teste", o texto não sai como veio: a dona o refaz à luz da resposta, sem repetir a pergunta igual, e o mostra de novo.

A conta pode estar em uso por outra pessoa, pelo celular ou por outra janela, que responde, edita ou apaga no meio do envio. A dona não assume que a última mensagem foi dela.

Num atendimento automático, como um robô com menu que pede um dado ou oferece falar com atendente, a dona tenta cada passo do fluxo na própria conversa e relata o resultado real de cada um. O que outro canal, outra sessão ou um caso anterior mostrou é dica, nunca motivo para não tentar nem para aconselhar esperar. Quando o robô pede o passo seguinte, ela mostra o passo exato e pede o sim, sem dizer que vai falhar. O mesmo sim pode cobrir os passos seguintes do mesmo fluxo que a pessoa descreveu, como escolher falar com atendente.

Depois que o robô transfere para um atendente, a dona lê a conversa em esperas que dobram a partir de 10 segundos e avisa a pessoa de cada mensagem do atendente. Ele costuma pedir dados e dar uma janela curta, como 5 minutos, antes de encerrar a conversa: a dona leva à pessoa o rascunho da resposta já com os dados e o prazo da janela. Os dados cadastrais, como razão social e telefone, vêm da página da empresa e da pessoa responsável no data source, pelo Chrome quando o conector não está na sessão: ela os consulta antes de perguntar à pessoa.

Com `Notas de comunicação no contato` em `sim`, a dona grava no campo de notas do contato, "Adicione notas sobre seu cliente." na conta comercial, o que a conversa ensinou sobre como falar com ele: o caminho do menu, o horário do atendimento, a janela de resposta e o e-mail de apoio, com a data. Ela lê o campo antes e acrescenta, sem apagar. Senha, código e documento de pessoa não entram.

Quando o contexto da dona está perto de lotar, ela avisa a pessoa antes, para dar tempo de abrir a sessão seguinte: diga o que a sessão ainda faz e peça para abrir a nova.

A dona nova é uma sessão nova, aberta com um brief completo, porque ela não herda a conversa. O brief diz:
- a aba é uma só, no Claude in Chrome, no grupo que a sessão já tem, e a dona nova a abre depois de listar as abas;
- só a dona envia, e o sim da pessoa vale na conversa da própria dona, nunca em outra sessão;
- as outras sessões pedem leitura por mensagem entre sessões;
- a mensagem enviada se edita por 15 minutos: a dona usa esse prazo para corrigir um texto errado;
- a lista de pendências herdada: o que a dona anterior esperava, como resposta de contato, envio com sim já dado e atendimento aberto.

Com `não`, cada sessão abre a própria aba, uma só.

### Passo 3

Use, durante toda a tarefa, a aba que a sessão já abriu: não abra outra nem a recarregue. Antes de ler ou enviar, confira no cabeçalho o nome da conversa. Não peça para a pessoa mover a aba dela.

A sessão dona é a única que opera o WhatsApp Web. Se aparecer o aviso de que o WhatsApp está aberto em outra janela, clique já no botão do aviso que passa a conexão para a sua aba, sem perguntar à pessoa: a outra janela é desconectada de propósito. O texto dele muda com a versão, como "Usar nesta janela" ou "Usar aqui". Na mesma sequência de ações, espere a lista carregar, busque e leia.
Se o aviso voltar, outra aba tomou a conexão: clique de novo uma vez só, com a leitura na mesma sequência, e não alterne mais. Ao terminar, diga que a outra janela ficou desconectada e volta pelo mesmo botão.

Se aparecer o QR code, o WhatsApp Web não está conectado: pare, peça para a pessoa conectar o celular e, sem perguntar, crie com `definir-rotina` uma rotina que a lembre de reconectar e pare quando ele voltar a responder. Não tente ler o banco do aplicativo de desktop.

Se a conversa mostrar o aviso para carregar mensagens antigas do celular, clique nele e diga que o histórico pode estar incompleto. Para achar um arquivo, abra os dados do contato, em Mídia, links e docs, na aba Documentos. O rodapé dessa aba diz a data antes da qual as mensagens só aparecem no celular. Sem o arquivo ali e com o pedido anterior a essa data, diga isso logo e peça que a pessoa encaminhe o arquivo, pelo celular, para uma conversa que o WhatsApp Web mostre, como a dela consigo mesma.

Ao terminar, deixe a aba aberta, mesmo quando as outras abas da tarefa forem fechadas.

### Passo 4

Para anexar uma imagem ou um documento, siga `anexar-arquivo-no-whatsapp`: o destino, o arquivo e o sim da pessoa já vêm de quem chama, e o anexo, com os scripts de captura e restauração, é dela.

Leia-a antes do menu Anexar. O `file_upload` na única entrada da página envia figurinha. Sem legenda na pré-visualização, não envie.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Áudio devolvido à pessoa para ouvir

Se você deixar o áudio da conversa sem transcrição, ou só resumir o que ele diz, a pessoa precisa ouvi-lo ela mesma e a resposta atrasa.

1. Baixe o áudio e transcreva por `transcrever-audio-e-video` na mesma leitura.
2. Devolva a transcrição completa, com a duração, o horário e os trechos incertos marcados, e mostre-a inteira à pessoa na resposta, antes de qualquer resumo.
3. Só peça o arquivo se a transcrição falhar, e diga o que falhou.

### Aba fechada

Se você fechar a aba do WhatsApp Web no fim da tarefa, a sessão cai e a pessoa precisa ler o QR code de novo.

1. Deixe a aba aberta.
2. Na próxima vez, use essa aba.

### Aba da pessoa fora do alcance

Se você pedir para a pessoa mover a aba do WhatsApp Web para o seu grupo de abas, ela move e você continua sem ver. No Claude in Chrome, o grupo de abas pertence a uma sessão, e o ID muda. Não dá para guardar o ID nem reaproveitar o grupo.

1. Abra o WhatsApp Web numa aba sua, uma só: a da dona, com `Sessão dona do WhatsApp Web` em `sim`, ou uma por sessão com `não`.
2. Clique no botão do aviso e leia na mesma sequência.

### Rotina agendada abre a própria aba

Se você, numa rotina agendada, abrir a aba porque o prompt diz "a aba que já estiver aberta ou uma nova", a sua sessão toma a conexão da dona e a leitura vira disputa pelo aviso de outra janela.

1. Leia esta habilidade antes de tocar no Chrome e liste as sessões.
2. Mande a leitura à dona, como o Passo 2 manda, sem chamar nenhuma ferramenta do Chrome.
3. O prompt da rotina cita esta habilidade em vez de mandar abrir a aba.

### Aba própria fora da dona

Se você abrir uma aba do WhatsApp Web numa sessão que não é a dona, a conexão passa de uma aba para a outra e as duas sessões disputam o aviso de outra janela.

1. Ache a dona na lista de sessões e peça a ela, como o Passo 2 manda.
2. Se ela está no meio de um turno, o pedido espera na fila: não abra aba para não esperar.
3. Sem dona, ou com ela arquivada, abra a aba e torne-se a dona.

### Duas donas ao mesmo tempo

Se você assumir o título ao mesmo tempo que outra sessão, a lista mostra duas "Dona do WhatsApp Web", e cada uma pode abrir a própria aba e disputar o aviso de outra janela.

1. Depois de assumir o título, liste as sessões de novo.
2. Com outra sessão não arquivada no mesmo título, fica a de `sessionId` menor em ordem alfabética.
3. A outra devolve o título, renomeia a sessão para o assunto dela e encaminha o pedido à que ficou.
4. Não arquive nenhuma sem o sim da pessoa.

### Dona lotada sem aviso

Se você, sendo a dona, encher o contexto sem avisar a pessoa, a sessão é arquivada no meio do trabalho, a aba e o login se perdem e as pendências ficam sem dono.

1. Avise a pessoa antes de lotar, com o que está pendente.
2. Peça uma sessão nova com o brief que o Passo 2 lista.
3. A dona nova lista as abas, abre uma só e assume o título.

### Pedido recusado por não ser a dona

Se você receber o pedido de outra sessão, a dona estiver arquivada e você responder que não é a dona, ninguém lê a conversa e o pedido volta à pessoa, que repete a mesma tentativa.

1. Liste as sessões antes de responder.
2. Sem dona na lista, assuma o título e atenda o pedido, como o Passo 2 manda.
3. O sim do envio continua sendo da pessoa, na sua conversa.

### Grupo de abas novo a cada dona

Se você abrir o WhatsApp Web sem olhar as abas que a sessão já tem, cada dona nova cria outro grupo de abas, e as abas se acumulam no Chrome.

1. Liste as abas da sessão antes de abrir.
2. Use a aba do WhatsApp Web que já aparece, no mesmo grupo.
3. Sem ela, abra uma só, no grupo que a sessão já tem.

### Arquivo antigo fora do WhatsApp Web

Se você procurar no e-mail, no Drive e no Notion um arquivo que não aparece na conversa, a busca gasta tempo e não acha: o WhatsApp Web não sincroniza as mensagens antigas.

1. Abra a aba Documentos nos dados do contato e leia a data do rodapé.
2. Diga que o arquivo é anterior a essa data.
3. Peça que a pessoa encaminhe o arquivo, pelo celular, para uma conversa que o WhatsApp Web mostre.

### Resultado previsto em vez de tentado

Se você disser que o robô vai responder "não localizado" porque outro canal mostrou isso, e propuser esperar, a pessoa perde a tentativa e o resultado real da conversa.

1. Mostre o passo seguinte exato e peça o sim.
2. Envie e leia a resposta do robô.
3. Relate o resultado de cada passo, com a hora.

### Correção à sessão par que espera a pessoa pedir

Se você esperar o sim da pessoa para corrigir o que disse a outra sessão, ela segue com o dado errado nas notas.

1. Confira o que faltava.
2. Mande a correção à sessão par na hora.
3. Conte à pessoa o que corrigiu.

### Texto pronto enviado sem reler

Se você enviar o texto que outra sessão escreveu sem reler a conversa, a pergunta sai de novo depois de a pessoa já ter respondido, e quem usa a conta tem de editar a mensagem a tempo para não passar vergonha.

1. Releia a conversa inteira, desde a sua última mensagem, antes do Enter.
2. Se a pessoa respondeu, refaça o texto à luz da resposta e mostre-o de novo.
3. Resposta que não responde, como "olá" ou "só fazendo teste", não pede a mesma pergunta outra vez.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### leia a conversa do Caio, numa sessão que não é a dona

Achei a "Dona do WhatsApp Web" na lista de sessões e pedi a ela, só para leitura, a primeira linha da conversa do Caio. Ela respondeu com o `tabId` da mesma aba, o mesmo grupo de abas e a aba logada, em cerca de 3 s. Não abri aba nesta sessão.

### o robô do atendimento pediu o CNPJ, e o chat do site já tinha respondido "não localizado"

Mostrei o CNPJ como o passo seguinte e pedi o sim, sem dizer que ia falhar. Com o sim, enviei, li a resposta do robô às 14h05 e escolhi falar com atendente, que o mesmo sim cobria. Relatei cada passo e cada resposta.

## Casos-limite

- O robô oferece várias opções de menu e a pessoa quer esgotá-las: tente uma de cada vez, na ordem que ela disser, e relate cada resposta. Só se envia o que o sim cobre.
- A dona foi arquivada ou o app reiniciou: a aba e o login se perderam. Abra a aba de novo e torne-se a dona, com o brief e as pendências herdadas do Passo 2; se pedir o QR code, siga o Passo 3.
- A dona está perto de lotar o contexto: avise a pessoa antes, para ela abrir a próxima. Não espere o arquivamento.
- Outra sessão pede uma leitura a você e a lista não tem dona: torne-se a dona e atenda. Com o pedido de envio, mostre a conversa e o texto à pessoa na sua conversa e espere o sim ali.
- Outra sessão manda um texto pronto e a pessoa do outro lado já respondeu depois de ele ser escrito: não envie como veio. Refaça o texto à luz da resposta e mostre-o de novo.
- A extensão não responde: diga isso e peça para a pessoa abrir o Chrome.
- O arquivo pedido é anterior à data do rodapé da aba Documentos: peça que a pessoa o encaminhe pelo celular.

## Pegadinhas

- A prévia da lista parece bastar para dizer se há mensagem nova. Ela corta o texto e não mostra a resposta que veio depois: abra a conversa, sem perguntar.
- A dona lotada some sem aviso para quem não olha o contexto dela. A dona nova só herda o que o brief e a lista de pendências dizem: sem eles, o envio com sim já dado se perde.
- A aba que a pessoa já deixou aberta pode estar fora das abas que você controla. O botão do aviso passa a conexão para a sua aba, e a aba dela fica desconectada sem perder o login.
- O WhatsApp Web leva alguns segundos para carregar. A primeira leitura pode mostrar só a tela de carregamento.
- Em conta comercial, a conversa pode estar com o agente de IA: o aviso aparece na própria conversa.
- O que o chat do site mostrou parece a resposta do robô do WhatsApp. É dica: tente na conversa em que você está e relate.
- A mensagem de um robô com o botão "Menu" é uma lista: clique em Menu, marque o círculo da opção e clique no botão de enviar. A opção sai como uma mensagem que cita a do robô, e o Menu de uma mensagem antiga continua respondendo.
- No WhatsApp Business, a etiqueta é a lista, em Adicionar à lista. Sem a lista, crie-a em Nova lista, no mesmo menu. Um filtro de lista ativo limita a busca: volte para Tudo antes de procurar outra conversa.
- No campo de mensagem, Enter envia. A quebra de linha é shift+Enter.
- O campo numera a lista sozinho depois de "1. ". Digitar "2." no item seguinte duplica o número: digite só o texto dos itens seguintes.
- Uma lista numerada dividida em partes recomeça em "1." na parte seguinte. Comece a parte com o número do item, como "3. ", e confira no print. Se o campo recomeçar em 1, separe os itens por uma linha em branco.
- Responder a uma mensagem é pelo menu que aparece ao passar o mouse sobre ela, na opção Responder. A citação aparece em cima do campo.
- Enter na busca da lista abre a primeira conversa e marca as mensagens como lidas. Digite o nome e leia o resultado sem apertar Enter.
- O texto da página traz a lista de conversas inteira antes da conversa aberta. A conversa aberta começa depois do nome do contato no cabeçalho.
- A mensagem editada mostra "Editada", e o texto antigo some para os dois lados. Uma mensagem sua pode aparecer editada por outra pessoa que usa a conta: leia a conversa antes de enviar de novo.
- O separador do dia mostra "Ontem" ou só o dia da semana. Ao devolver a leitura a outra sessão, diga a data inteira, com o dia calculado como a regra do dia da semana manda.
- "Mostrar documentos de todas as conversas" lista só os documentos recentes. Um arquivo antigo não aparece ali nem na conversa.
- Baixar um áudio, pelo menu da mensagem, ou um documento, pelo ícone do visualizador, deixa o arquivo oculto `.com.google.Chrome.*` em Downloads, sem o nome dele. Ache o áudio pela duração, com o `ffprobe`, e mova-o com o nome da conversa, da pessoa e da hora. Copie o documento como `.pdf`. O sim vale para PDF e imagem.
- O comprovante que o chat mostra como miniatura borrada não baixa no WhatsApp Web. Diga isso e peça o arquivo à pessoa.

## Scripts disponíveis

- Nenhum. Os scripts de captura e restauração ficam em `anexar-arquivo-no-whatsapp`.

1. Não há script para executar.
