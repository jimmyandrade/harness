---
name: enviar-mensagem-no-whatsapp
description: Confere o destino, mostra o texto para a aprovação da pessoa, divide, envia e acompanha a mensagem de WhatsApp, depois de a conversa ser lida e o texto ser escrito. Usada quando a pessoa quer responder, mandar ou corrigir uma mensagem. NÃO serve para ler a conversa, escrever o texto (use redigir-mensagem-para-uma-pessoa), criar a tarefa nem cadastrar a pessoa.
metadata:
  author: jimmyandrade
  version: "0.7.2"
  aliases:
    - entregar-rascunho-de-mensagem
    - rascunhar-mensagem-no-whatsapp
    - rascunhar-mensagem
  related:
    - acompanhar-resposta-no-whatsapp
    - anexar-arquivo-no-whatsapp
    - conversar-no-whatsapp
    - definir-janela-de-contato
    - definir-negociacao
    - definir-viagem
    - definir-vocabulario
    - dividir-mensagem
    - enviar-email
    - evoluir-habilidade
    - procurar-agenda
    - rascunhar-pedido-de-suporte
    - redigir-mensagem-para-uma-pessoa
    - retomar-rascunho-pendente
    - rotular-item
    - usar-whatsapp-web
---

# Enviar mensagem no WhatsApp

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
# `Canal do comprovante` é `e-mail na mesma conversa` (e-mail em resposta à organização, com o arquivo anexado; o WhatsApp só avisa), `WhatsApp` (arquivo na conversa) ou `e-mail e WhatsApp` (nos dois).
"Canal do comprovante": "WhatsApp"
# `Página de instruções do WhatsApp` é o endereço da página com as regras da conta, como a ferramenta comercial por onde a mensagem sai. Vazio pula a leitura.
"Página de instruções do WhatsApp": ""
# Globais: os nomes das propriedades da lista de pessoas que guardam a janela de contato. Vazio não impõe regra.
"Dias sem contato": ""
"Sem contato a partir de": ""
"Sem contato até": ""
```
## Instruções

### Passo 1

A leitura da conversa é de `conversar-no-whatsapp`. Receba dela a conversa de destino, quem mandou a última mensagem e o que o contato respondeu. Sem a leitura, volte a ela. O texto é de `redigir-mensagem-para-uma-pessoa`: receba-o escrito e validado no vocabulário.

O destino da mensagem é quem mandou a mensagem respondida, na conversa que a pessoa indicou. Diga "para X, na conversa Y" antes do texto.

No WhatsApp Web, todo acesso segue `usar-whatsapp-web`: antes de enviar, confira no cabeçalho o nome da conversa. O destino e o sim do envio são daqui.

Antes de mostrar o texto e de novo ao enviar, confira a janela de contato de quem recebe, como `definir-janela-de-contato` manda. Fora dela, nada sai: o texto espera o próximo horário permitido, ou o envio é agendado.

### Passo 2

Uma empresa que a pessoa só conhece pelo site ou pela busca pode já estar salva no WhatsApp dela, com histórico. Antes do primeiro contato, procure a conversa pelo nome e pelo número. Achada, leia o histórico e continue a conversa, em vez de escrever como se fosse a primeira. Não achada, a conversa ainda não existe: o rascunho é a primeira mensagem e abre a conversa, com a apresentação que `redigir-mensagem-para-uma-pessoa` manda. Diga isso à pessoa antes do texto e não o trate como falha da busca.

A frase que diz onde atendemos ou entregamos vale para a cidade de quem recebe. Confira a cidade na página da pessoa, na venda ou na conversa e escreva o lugar dela, sem copiar o da cidade do negócio: para quem mora em outra cidade, "qualquer lugar de São Paulo e do Brasil", e não "qualquer lugar de Belo Horizonte". Sem a cidade, tire a frase ou pergunte, e vale também para o texto que outra sessão já aprovou.

Antes de mostrar uma mensagem que propõe, aceita ou combina data, hora, lugar, retirada, coleta, entrega, encontro ou prazo, confira a agenda, seguindo `procurar-agenda`, e a viagem ativa ou a próxima, seguindo `definir-viagem`: saída, chegada, a cidade de cada dia e os compromissos que batem.

Se a proposta conflita, como uma retirada numa cidade de onde a pessoa já saiu naquele horário, diga o conflito antes do texto e ofereça o que cabe: outro dia ou horário, outra pessoa ou o correio. Sem acesso à agenda ou à viagem, pare e peça o dado.

Com `Página de instruções do WhatsApp` preenchida, leia a página antes de mostrar o texto e siga a conta e as regras dela. Se ela não abrir na conexão, pare e peça.

Numa conversa parada, veja o e-mail com o mesmo contato desde a última mensagem e alinhe os pedidos.

Pedido ao suporte sobre uma tela: `rascunhar-pedido-de-suporte`.

### Passo 3

Toda mensagem aparece na resposta do chat antes de sair. Mostre a conversa de destino, uma linha do que o texto acrescenta ao que já foi dito e, em cada mensagem que responde a algo, a mensagem citada, com a data. Fecha a mostra a pergunta que pede o sim para esta conversa e este texto, com a frequência e o prazo do acompanhamento quando a mensagem espera resposta.
Com duas versões, recomende uma e peça o sim a ela.

O texto que não sai no mesmo turno segue `retomar-rascunho-pendente`: ela o mostra inteiro sempre que é citado, confere a conversa antes de oferecê-lo de novo e mantém a página dos rascunhos pendentes.

Com a ferramenta de widget na sessão, o widget vem sempre, além dos blocos: o destinatário, um campo editável por mensagem com a altura do texto inteiro, um botão para copiar e um botão que manda o texto aprovado de volta ao chat. Se a pessoa editar, a versão dela substitui o texto e aparece de novo antes do sim. Vale mesmo quando a sessão só mostra e outra envia, como a dona do WhatsApp Web, e mesmo quando a ferramenta aparece como carregável. Sem a ferramenta, diga que a sessão não a tem.

Depois de escrever o texto, siga `dividir-mensagem` para decidir como ele sai, em mensagens curtas, numa só ou em partes numeradas pelo limite. O sim da pessoa vale para o texto mostrado, com todas as partes numeradas. Envie na mesma ordem, uma de cada vez.

O comprovante de pagamento segue `Canal do comprovante`. O e-mail do comprovante é o que a organização já mandou para o pagamento, inclusive uma chave Pix em forma de e-mail: a mensagem diz para onde o comprovante vai, sem perguntar se o endereço serve. Pergunte só quando a conversa e o cadastro não trazem nenhum e-mail.
O e-mail sai por `enviar-email`, com o arquivo anexado e o sim da pessoa, e o WhatsApp só avisa que foi por e-mail e pede a confirmação. Com `e-mail e WhatsApp`, o arquivo vai também na conversa, antes do aviso. Sem conversa de e-mail com a organização, mande o arquivo no WhatsApp e diga isso.

Para responder ou enviar, mostre a conversa de destino, o texto exato e, se for resposta, a mensagem citada. Envie só depois do sim da pessoa a esse texto e a essa conversa. Uma parte nova ou alterada pede outro sim.

Se a conversa estiver com um agente de IA, avise antes de enviar: ele responde à próxima mensagem do contato. No WhatsApp Web, veja isso como `usar-whatsapp-web` manda, inclusive num robô com menu: tente cada passo, não preveja o resultado.

Uma conversa que está fluindo continua no WhatsApp, e a resposta sai rápido. Um e-mail, formulário ou telefone que o atendimento cite é dica, não motivo para trocar de canal: tente cada passo do fluxo na conversa. Só com a conversa parada, depois de dizer o tempo de espera, ofereça outro canal, como complemento.

Antes de enviar, tire um print do campo e confira o texto, a lista e a mensagem citada. Se a formatação sair diferente do aprovado, limpe o campo e digite de novo.
Imagem e arquivo seguem `anexar-arquivo-no-whatsapp`, depois do sim. Abra essa habilidade antes de tocar no menu Anexar: o `file_upload` na entrada de arquivo que já existe na página envia figurinha, e a imagem nunca vai por ela.
Depois de enviar, leia a conversa de novo, confira se a mensagem aparece e diga o horário.
Compare o que saiu com o que você mostrou. Cada diferença que a pessoa fez antes de enviar vira termo por `definir-vocabulario`. Se não souber se a diferença é regra ou escolha do momento, pergunte.

Para corrigir uma mensagem já enviada, edite-a e marque a palavra corrigida com um asterisco no fim, como `Chegaremos*`. Não mande outra mensagem só para corrigir. A edição também pede o sim.

### Passo 4

Quando a mensagem espera resposta, como uma pergunta, um pedido ou um prazo, siga `acompanhar-resposta-no-whatsapp`. A pergunta que pede o sim do Passo 3 já diz que a resposta vai ser acompanhada, com a frequência e até quando.

Depois do envio, atualize os rótulos de cada conversa em que enviou, e rotule a do e-mail do comprovante. Passe quem age agora e o contexto entre `Etiquetas de contexto`. Diga na resposta os rótulos que ficaram.

Depois de cada envio, e depois de cada resposta lida, registre a troca em comentário datado na discussão da página do assunto, seguindo `definir-negociacao`, na mesma rodada e sem perguntar. Nunca grave a conversa no corpo da página nem nas notas.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Texto fora da vista

Se você disser que o texto está pronto sem mostrá-lo, ou o mostrar só num bloco de código, a pessoa não confere nem corrige antes do envio, pergunta pela prévia, não consegue editar cada mensagem e precisa copiar o texto à mão.

1. Mostre o texto inteiro de todas as mensagens na resposta, num bloco de código, também quando só uma mudou.
2. Com a ferramenta de widget na sessão, mostre sempre também o texto editável, com copiar e aprovar. O widget não substitui o bloco. Faça isso também na sessão que só mostra, como a dona do WhatsApp Web.
3. Pergunte se pode enviar só depois do texto, na mesma resposta. A versão editada no widget substitui o texto.

### Frase de entrega com a cidade do negócio

Se você mandar "entregamos em qualquer lugar de Belo Horizonte" a quem mora noutra cidade, a mensagem promete o que não vale para ela e mostra que ninguém conferiu quem recebe.

1. Confira a cidade da pessoa antes de mostrar o rascunho.
2. Troque o lugar da frase pelo dela, ou tire a frase sem a cidade.
3. Confira também o texto que veio pronto de outra sessão ou da resposta pronta.

### Mensagem cortada com "Ler mais"

Se você mandar um texto acima de `Limite de caracteres por mensagem` numa mensagem só, o fim some atrás de "Ler mais".

1. Conte os caracteres e, acima do limite, divida em partes numeradas, com a contagem de cada uma.

### E-mail do comprovante perguntado

Se você perguntar à organização se o e-mail que ela mandou para o pagamento serve para o comprovante, repete o que ela já disse e atrasa a formalização.

1. Use o e-mail que a organização mandou, inclusive uma chave Pix em forma de e-mail.
2. Diga na mensagem para onde o comprovante vai.
3. Pergunte só quando a conversa e o cadastro não trazem nenhum e-mail.

### Envio fora da janela de contato

Se você enviar sem conferir a janela de contato de quem recebe, a mensagem chega num dia ou num horário em que a pessoa pediu para não ser procurada.

1. Confira a janela antes de mostrar o texto e de novo ao enviar.
2. Fora dela, nada sai: o texto espera o próximo horário permitido, ou o envio é agendado.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Responda ao Caio que podemos falar às 15h

Mostrei a conversa do Caio e o texto "Podemos falar 15h00?". Enviei depois do sim. A conversa estava com o agente de IA da conta comercial, e avisei antes. Li a conversa de novo e a mensagem aparece às 14h05.

### Mande uma mensagem só com as duas perguntas e o resumo da conversa (800 caracteres)

Contei 800 caracteres, acima do limite de 600. Avisei antes do sim que vai em duas partes, cortadas entre os itens: a Mensagem 1 com a saudação e o item 1 (410 caracteres) e a Mensagem 2 com o item 2 e o fechamento (390). Enviei uma depois da outra, com o sim às duas.

### escrevi chegamos, mas a gente ainda não chegou

Mostrei a edição "Chegaremos*" e editei depois do sim, sem outra mensagem.

## Casos-limite

- Uma frase ou um item numerado sozinho passa do limite: não corte no meio. Proponha encurtar o texto.
- A leitura da conversa não foi feita: volte a `conversar-no-whatsapp` antes de mostrar o texto.
- O texto não foi escrito: siga `redigir-mensagem-para-uma-pessoa` antes de mostrar.

## Pegadinhas

- Um bloco de código parece prévia suficiente. Com a ferramenta de widget, a pessoa também espera o widget editável, com copiar e aprovar.
- Ao dividir uma lista numerada, o campo pode renumerar o item solto e a parte que continua a lista voltar para "1.". Confira no print e, no WhatsApp Web, siga `usar-whatsapp-web`.
- Uma chave Pix em forma de e-mail parece só um destino de pagamento. Quando a organização a mandou para pagar, o comprovante vai para esse endereço, e perguntar se ele serve repete o que ela já disse.
- Mostrar o texto para o sim parece uma formalidade. Ele vale só para o texto e a conversa mostrados: uma parte nova ou alterada pede outro sim.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
