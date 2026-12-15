---
name: rascunhar-mensagem
description: Escreve, mostra e envia a mensagem de WhatsApp depois de a conversa ser lida, com o destino, o texto e a divisão conferidos. Usada quando a pessoa quer responder, mandar ou corrigir uma mensagem. NÃO serve para ler a conversa, redigir no tom de voz, criar a tarefa nem cadastrar a pessoa.
metadata:
  author: jimmyandrade
  version: "0.11.3"
  aliases:
    - entregar-rascunho-de-mensagem
    - rascunhar-mensagem-no-whatsapp
  related:
    - acompanhar-resposta-no-whatsapp
    - acompanhar-veiculo
    - anexar-arquivo-no-whatsapp
    - consultar-responsavel-pela-oportunidade
    - conversar-no-whatsapp
    - corrigir-mensagem-enviada
    - definir-negociacao
    - definir-pessoa
    - definir-tarefa
    - definir-viagem
    - definir-vocabulario
    - dividir-mensagem
    - enviar-comprovante-de-pagamento
    - escrever-link
    - evoluir-habilidade
    - mencionar-pessoa
    - procurar-antes-de-perguntar
    - procurar-agenda
    - rascunhar-pedido-de-suporte
    - retomar-rascunho-pendente
    - redigir-com-tom-de-voz
    - redigir-mensagem-para-uma-pessoa
    - rotular-item
    - transcrever-audio-e-video
    - usar-whatsapp-web
    - definir-janela-de-contato
    - escrever-data
---

# Rascunhar mensagem

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Formato da data na mensagem` vale para o texto que vai a uma pessoa: por extenso, sem zero no dia, não deixa dúvida entre dia e mês.
"Formato da data na mensagem": "terça-feira, 1 de setembro de 2026"
"Modo de aprendizado": "perguntar"
# `Quem se apresenta` é o nome de quem escreve e assina pela organização, que a primeira mensagem usa. Vazio, leia a identidade nas instruções do projeto; sem nome em nenhuma, pergunte antes de rascunhar.
"Quem se apresenta": ""
# `Empresa de quem compra` é o nome, na lista de empresas do projeto, da empresa que compra. O CNPJ e a razão social do pedido de nota fiscal vêm da página dela. Vazio, é a empresa dona do projeto.
"Empresa de quem compra": ""
# `Página de instruções do WhatsApp` é o endereço da página com as regras da conta, como a ferramenta comercial por onde a mensagem sai. Vazio pula a leitura.
"Página de instruções do WhatsApp": ""
# `Horário de trabalho`: o da entrada `Global`. Fora dele, a mensagem pede desculpa pelo horário. Vazio, não pede.
"Horário de trabalho": ""
# Globais: os nomes das propriedades da lista de pessoas que guardam a janela de contato. Vazio não impõe regra.
"Dias sem contato": ""
"Sem contato a partir de": ""
"Sem contato até": ""
```
## Instruções

### Passo 1

A leitura da conversa é de `conversar-no-whatsapp`. Receba dela a conversa de destino, quem mandou a última mensagem e o que o contato respondeu. Sem a leitura, ou com áudio sem transcrição, volte a ela.

O destino do rascunho é quem mandou a mensagem respondida, na conversa que a pessoa indicou. Diga "para X, na conversa Y" antes do texto.

No WhatsApp Web, todo acesso segue `usar-whatsapp-web`: antes de enviar, confira no cabeçalho o nome da conversa. O texto, o destino e o sim do envio são daqui.

Antes de rascunhar e de novo ao enviar, confira a janela de contato de quem recebe, como `definir-janela-de-contato` manda. Fora dela, nada sai: o rascunho espera o próximo horário permitido, ou o envio é agendado.

### Passo 2

Uma empresa que a pessoa só conhece pelo site ou pela busca pode já estar salva no WhatsApp dela, com histórico. Antes do primeiro contato, procure a conversa pelo nome e pelo número. Achada, leia o histórico e continue a conversa, em vez de escrever como se fosse a primeira. Não achada, a conversa ainda não existe: o rascunho é a primeira mensagem e abre a conversa, com a apresentação do Passo 3. Diga isso à pessoa antes do texto e não o trate como falha da busca.

A frase que diz onde atendemos ou entregamos vale para a cidade de quem recebe. Confira a cidade na página da pessoa, na venda ou na conversa e escreva o lugar dela, sem copiar o da cidade do negócio. Sem a cidade, tire a frase ou pergunte, e vale também para o texto que outra sessão já aprovou.

Antes de rascunhar, leia a conversa de destino desde a última mensagem lida, como `conversar-no-whatsapp` manda, e confira cada pergunta do rascunho contra ela inteira, inclusive a mensagem citada. A pergunta já respondida, pelo contato ou pela pessoa na conversa da sessão, sai, mesmo quando outra fonte mais antiga diverge: mostre a divergência à pessoa, não ao contato. Sai também a que o site ou o cadastro da empresa já responde, como o horário de funcionamento.

Tire o que já foi dito ou confirmado, inclusive o que ele contou de si, sem listar de volta, e diga antes o que o texto acrescenta. O dado que ele traz sem pergunta nossa e vai na mensagem, como a chave de pagamento, entra como confirmação, não como pergunta. Se tudo já foi dito, não rascunhe e diga isso.

Leia cada resposta como resposta à pergunta como foi escrita. Uma pergunta sem dia, sem janela e sem condição, respondida com "pode" ou "sim", vale para tudo o que ela cobria. Não estreite a resposta com uma condição que a pergunta não tinha, e não repita a pergunta para pedir mais detalhe.

Antes de qualquer rascunho, diga o que o contato respondeu, com as palavras dele e o horário.

A mesma pessoa ou empresa pode ter mais de um pedido aberto, como duas impressões em materiais diferentes. Antes de rascunhar, liste os pedidos abertos com ela. A mensagem diz de qual pedido trata, pelo material e pelo uso. Com mais de um, numere cada um, com o material e o que precisa agora, como o prazo. Resposta que não diz a qual pedido responde: confirme de qual ele falava, antes de seguir.

Confira no manual da oportunidade cada exigência do organizador, como a janela de montagem, e use a que ele dá.
Mensagem a uma organização sobre espaço, formato ou inscrição: `consultar-responsavel-pela-oportunidade`.

A resposta que confirma interesse diz de qual oferta fala, pela organização e pelo formato. Duas ofertas parecidas, no mesmo lugar ou perto das mesmas datas, não entram na mesma frase.

Ao confirmar mobiliário, estrutura ou equipamento, diga quem fornece e quem leva cada item, sem lista única. O que a conversa não diz vira pergunta.

Antes de rascunhar uma mensagem que propõe, aceita ou combina data, hora, lugar, retirada, coleta, entrega, encontro ou prazo, confira a agenda, seguindo `procurar-agenda`, e a viagem ativa ou a próxima, seguindo `definir-viagem`: saída, chegada, a cidade de cada dia e os compromissos que batem.

Se a proposta conflita, como uma retirada numa cidade de onde a pessoa já saiu naquele horário, diga o conflito antes do texto e ofereça o que cabe: outro dia ou horário, outra pessoa ou o correio. Sem acesso à agenda ou à viagem, pare e peça o dado.

Quando o mesmo texto vai para vários destinos, como uma resposta a cada empresa de uma lista, leia a conversa de cada destino antes de montar o texto. Quem já recusou, como a empresa que não faz o serviço, ganha à parte um agradecimento curto, que não repete a nossa recusa, e fica fora do texto comum. Mostre os dois juntos, para aprovar cada um.

Antes de mostrar o rascunho, valide o texto inteiro contra o vocabulário, seguindo `redigir-com-tom-de-voz`: rode a classificação do texto com as tags de quem escreve e do canal, e leia `words` e `expressions`, porque uma expressão de mais de uma palavra vem em `expressions`. Palavra proibida ou muito desaconselhada, como a que marca gênero ou o plural de tratamento, sai do texto e entra a alternativa do vocabulário. Cada correção de um rascunho já mostrado passa pela mesma validação antes de voltar à pessoa.

Abra com a frase de contexto e, se nenhuma mensagem nossa já saudou hoje, a saudação do período. Leia o relógio por comando, como `date`, a cada versão do rascunho, e nunca reaproveite a saudação de uma versão anterior nem a deduza da conversa. Fora do `Horário de trabalho`, peça desculpa pelo horário.

Palavra de tempo relativo no rascunho, como "ontem", "hoje" e "agora há pouco", conta a partir do dia e da hora da mensagem que ele responde, comparados com o relógio de agora. Responda à última mensagem do contato, e não a uma anterior. Na dúvida sobre o dia, cite o conteúdo da mensagem, sem dizer quando ela chegou.

Com `Página de instruções do WhatsApp` preenchida, leia a página antes de rascunhar e siga a conta e as regras dela. Se ela não abrir na conexão, pare e peça.

Numa conversa parada, veja o e-mail com o mesmo contato desde a última mensagem e alinhe os pedidos.

Pedido ao suporte sobre uma tela: `rascunhar-pedido-de-suporte`.

### Passo 3

Todo rascunho de mensagem aparece na resposta do chat, no modelo de saída `rascunho-de-mensagem`, e fecha com a pergunta que pede o sim para esta conversa e este texto.

O rascunho que não sai no mesmo turno segue `retomar-rascunho-pendente`: ela o mostra inteiro sempre que é citado, confere a conversa antes de oferecê-lo de novo e mantém a página dos rascunhos pendentes.

Uma mensagem que diz que um trabalho está em andamento, foi registrado ou foi feito leva o link da tarefa, da página ou do pull request que mostra esse registro. Sem esse registro, crie-o antes, como `definir-tarefa` manda, ou pergunte onde ele está.

Depois de escrever o texto, siga `dividir-mensagem` para decidir como ele sai, em mensagens curtas, numa só ou em partes numeradas pelo limite. O sim da pessoa vale para o texto mostrado, com todas as partes numeradas. Envie na mesma ordem, uma de cada vez.

A resposta a uma mensagem específica do contato, como um "?" de assunto que você não conhece, sai pelo Responder do WhatsApp, citando-a como `usar-whatsapp-web` diz, e vai direto ao motivo da dúvida, em uma frase.
A mensagem que responde a um áudio usa o Responder dele e quebra a transcrição em trechos, cada um com a resposta logo abaixo. Um `> ` só abre o trecho, que é uma linha, e uma linha em branco o separa da resposta. Tudo o que a pessoa falou entra em algum trecho e recebe resposta: o trecho sem pergunta recebe uma frase curta de retorno.
Numa conversa já aberta com a pessoa, a mensagem não diz quem escreve nem de qual empresa: o nome da conversa já diz. Quem ainda não conhece quem escreve é apresentado uma vez, na primeira mensagem, com o nome de uma pessoa (`Quem se apresenta`) e a empresa. A empresa sozinha não apresenta ninguém, em especial quando o contato é uma pessoa com quem pode haver parceria, e não só cliente. Depois, nem a abertura repete a apresentação nem o fim leva assinatura.
O texto a quem pode virar parceria, ou a quem a marca quer manter por perto, é escrito como `redigir-mensagem-para-uma-pessoa` manda.
A saudação usa o nome com que a pessoa pede para ser chamada, e não o do pagamento. Procure o apelido na página dela, no perfil social e na conversa; sem fonte, escreva sem nome.
A saudação e o texto se dirigem só a quem está na conversa aberta: quem ela não alcança, como a outra pessoa que assina a organização, entra na terceira pessoa. Quem só fica a par recebe, na conversa dele, um aviso curto, sem as perguntas de quem decide.

Num grupo, quem o texto chama, responde ou cita vai com a menção real, como `mencionar-pessoa` manda, já no rascunho mostrado. Quem é chamado só pelo cargo e não se sabe quem é fica pelo cargo.

O comprovante de pagamento segue `enviar-comprovante-de-pagamento`.

O pedido de nota fiscal é nosso e leva o CNPJ e a razão social da `Empresa de quem compra`, lidos da página dela na lista de empresas do projeto. Nunca pergunte ao vendedor em nome de quem a nota sai, nem peça esses dados à pessoa. Quem pagou o Pix, mesmo de uma conta pessoal, não muda o CNPJ da nota.

Para responder ou enviar, mostre a conversa de destino, o texto exato e, se for resposta, a mensagem citada. Envie só depois do sim da pessoa a esse texto e a essa conversa. Uma parte nova ou alterada pede outro sim.

Se a conversa estiver com um agente de IA, avise antes de enviar: ele responde à próxima mensagem do contato. No WhatsApp Web, veja isso como `usar-whatsapp-web` manda, inclusive num robô com menu: tente cada passo, não preveja o resultado.

Uma conversa que está fluindo continua no WhatsApp, e a resposta sai rápido. Um e-mail, formulário ou telefone que o atendimento cite é dica, não motivo para trocar de canal: tente cada passo do fluxo na conversa. Só com a conversa parada, depois de dizer o tempo de espera, ofereça outro canal, como complemento.

Toda data no rascunho vai no `Formato da data na mensagem`. Calcule o dia da semana como `escrever-data` manda. O link segue `escrever-link`.

Antes de enviar, tire um print do campo e confira o texto, a lista e a mensagem citada. Se a formatação sair diferente do aprovado, limpe o campo e digite de novo.
Imagem e arquivo seguem `anexar-arquivo-no-whatsapp`, depois do sim: a imagem nunca vai pela Nova figurinha.
Depois de enviar, leia a conversa de novo, confira se a mensagem aparece e diga o horário.

A primeira resposta de uma conta comercial costuma ser automática, como a saudação com link do Instagram. Ela não responde a pergunta. Depois de enviar, leia a conversa de novo, conte as mensagens que chegaram, diga à pessoa qual é automática e qual é de uma pessoa, e releia até a de uma pessoa chegar ou até o prazo de `acompanhar-resposta-no-whatsapp`. Numa pergunta com prazo curto, como o horário de fechamento de hoje, releia a cada minuto e avise a pessoa na hora em que a resposta chegar, antes de registrar e rotular.
Cada diferença que a pessoa fez antes de enviar vira termo por `definir-vocabulario`. Se não souber se a diferença é regra ou escolha do momento, pergunte.

O que a pessoa ditou duas vezes sai uma vez, e mensagem que ela não escreveu não entra.

Para corrigir uma mensagem já enviada, siga `corrigir-mensagem-enviada`.

### Passo 4

Quando a mensagem espera resposta, como uma pergunta, um pedido ou um prazo, siga `acompanhar-resposta-no-whatsapp`. A pergunta que pede o sim do Passo 3 já diz que a resposta vai ser acompanhada, com a frequência e até quando.

Depois do envio, atualize os rótulos de cada conversa em que enviou. Passe quem age agora e o contexto entre `Etiquetas de contexto`. Diga na resposta os rótulos que ficaram.

Depois de cada envio, e depois de cada resposta lida, registre a troca em comentário datado na discussão da página do assunto, seguindo `definir-negociacao`, na mesma rodada, sem perguntar se a pessoa quer o registro. Diga na resposta o que registrou, com o link da página, e o que não registrou e por quê. Nunca grave a conversa no corpo da página nem nas notas.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Dia da semana errado

Se você converter "sexta-feira" contando a partir de outro dia que não hoje, ou escrever "vale até quarta" calculando de cabeça, a data sai um dia errada e a pessoa perde o prazo.

1. Conte a partir de hoje e pegue o último dia com esse nome antes de hoje.
2. Escreva a data no `Formato da data na mensagem`, com o dia da semana calculado como a regra manda.
3. Confira o rascunho antes de pedir o sim.


### Pedidos misturados com o mesmo contato

Se você escrever a pergunta sem dizer de qual pedido ela trata, o contato responde pensando em outro.

1. Liste os pedidos abertos com ele e diga na mensagem de qual trata.
2. Com mais de um, numere cada um, com o material e o que precisa agora.
3. Resposta que não diz a qual pedido responde: confirme de qual ele falava.


### Resposta lida como incompleta

Se você disser que a resposta não cobre o dia ou a janela, e a pergunta não os citava, o rascunho repete a pergunta e a pessoa vai ler a conversa à mão.

1. Compare a resposta com a pergunta como foi escrita, e não com o que você gostaria de saber.
2. Diga à pessoa a resposta do contato, com as palavras dele e o horário.
3. Pergunte de novo só o que a pergunta anterior não cobria.


### Rascunho sem validar no vocabulário

Se você mostrar o rascunho sem classificá-lo, ele traz palavra que o vocabulário desaconselha, a pessoa corrige à mão e a mesma palavra volta no rascunho seguinte.

1. Valide o texto inteiro antes de mostrar, como o Passo 2 manda.
2. Troque cada palavra proibida ou muito desaconselhada pela alternativa do vocabulário.
3. Valide de novo o texto corrigido, e mostre só a versão validada.

### Apresentação só com o nome da empresa

Se você abrir a primeira mensagem com "Aqui é a empresa", o contato não sabe com quem fala, e uma pessoa com possível parceria recebe um texto de balcão.

1. Abra com o nome de quem escreve, de `Quem se apresenta`, e a empresa.
2. Sem esse nome no parâmetro nem nas instruções do projeto, pergunte antes de mostrar o rascunho.
3. Não assine no fim: a apresentação da abertura basta.

### Rascunho fora da vista

Se você disser que o rascunho está pronto sem mostrar o texto, ou o mostrar só num bloco de código, a pessoa não confere nem corrige antes do envio, pergunta pela prévia, não consegue editar cada mensagem e precisa copiar o texto à mão.

1. Mostre o texto inteiro de todas as mensagens na resposta, num bloco de código, também quando só uma mudou.
2. Com a ferramenta de widget na sessão, mostre sempre também o texto editável, com copiar e aprovar. O widget não substitui o bloco. Faça isso também na sessão que só rascunha, como a dona do WhatsApp Web.
3. Pergunte se pode enviar só depois do texto, na mesma resposta. A versão editada no widget substitui o rascunho.


### Andamento sem o link

Se você escrever que a investigação já começou sem o link da tarefa, quem pediu não tem onde acompanhar e volta a perguntar.

1. Ponha na mensagem o link do registro do trabalho.


### Frase de entrega com a cidade do negócio

Se você mandar "entregamos em qualquer lugar de Belo Horizonte" a quem mora noutra cidade, a mensagem promete o que não vale para ela e mostra que ninguém conferiu quem recebe.

1. Confira a cidade da pessoa antes de mostrar o rascunho.
2. Troque o lugar da frase pelo dela, ou tire a frase sem a cidade.
3. Confira também o texto que veio pronto de outra sessão ou da resposta pronta.

### Mensagem cortada com "Ler mais"

Se você mandar um texto acima de `Limite de caracteres por mensagem` numa mensagem só, o fim some atrás de "Ler mais".

1. Conte os caracteres e, acima do limite, divida em partes numeradas, com a contagem de cada uma.


### Palavra de tempo errada na mensagem

Se você escrever "ontem" ou "hoje" sem comparar com o dia da mensagem que responde, o texto responde a uma mensagem anterior e mostra que você não leu a conversa até o fim.

1. Compare o dia e a hora da mensagem respondida com o relógio de agora.
2. Responda à última mensagem do contato.
3. Na dúvida sobre o dia, cite o conteúdo, sem dizer quando chegou.

### Registro que espera pergunta

Se você enviar a mensagem e perguntar se a pessoa quer registrar a troca, a negociação fica sem o que foi enviado e a pessoa tem de pedir o que o Passo 4 já manda.

1. Registre a troca na mesma rodada do envio, sem perguntar, e também a resposta lida do contato.
2. Diga na resposta o que registrou, com o link, e o que não registrou e por quê.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Responda ao Caio que podemos falar às 15h

Mostrei a conversa do Caio e o texto "Podemos falar 15h00?". Enviei depois do sim. A conversa estava com o agente de IA da conta comercial, e avisei antes. Li a conversa de novo e a mensagem aparece às 14h05.


### Mande uma mensagem só com as duas perguntas e o resumo da conversa (800 caracteres)

Contei 800 caracteres, acima do limite de 600. Avisei antes do sim que vai em duas partes, cortadas entre os itens: a Mensagem 1 com a saudação e o item 1 (410 caracteres) e a Mensagem 2 com o item 2 e o fechamento (390). Enviei uma depois da outra, com o sim às duas.


### Mande um oi para o dono da loja que levou nosso chaveiro e pode virar parceiro

O rascunho abria com "Aqui é a empresa" e foi recusado. Reescrevi a abertura com o nome de quem escreve e a empresa, sem assinatura no fim, e mostrei de novo antes do sim.

## Casos-limite

- Uma frase ou um item numerado sozinho passa do limite: não corte no meio. Proponha encurtar o texto.
- A leitura da conversa não foi feita: volte a `conversar-no-whatsapp` antes de rascunhar.

## Pegadinhas

- "A mesma mensagem para cada uma" parece pedir um texto só. Quem já recusou não precisa ouvir nossa recusa: leia cada conversa e prepare antes o rascunho à parte.
- O rascunho parece certo porque soa natural. Soar natural não é estar no vocabulário: a classificação mostra a palavra que a pessoa já recusou, como a forma que marca gênero.
- O nome de quem atendeu parece óbvio. O nome que o cadastro ou a conversa antiga traz pode não ser o de quem falou na visita. Confirme com quem a pessoa falou antes de usar o nome, e sem fonte escreva a mensagem sem nome.
- O dado que o contato pede, como a placa do carro, parece pedir resposta da pessoa. Ele costuma estar no cadastro: procure antes por `acompanhar-veiculo` e `procurar-antes-de-perguntar`.
- Uma resposta curta parece incompleta quando não repete o detalhe que a conversa já traz. Ela responde a pergunta como foi escrita: confira o texto dela antes de achar que falta algo.
- Ao dividir uma lista numerada, o campo pode renumerar o item solto e a parte que continua a lista voltar para "1.". Confira no print e, no WhatsApp Web, siga `usar-whatsapp-web`.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
