---
name: formalizar-decisao
description: Leva uma decisão de comportamento a quem decide, com a dúvida, a hipótese e o que já está definido, e formaliza a resposta na tarefa e no pull request, em qualquer canal ou documento e em qualquer momento, do refinamento ao desk check. Usada quando surge uma dúvida ou uma escolha de comportamento que não é sua, mesmo sem dizer decisão. Não serve para dúvida de código, status de entrega nem para escrever o texto da mensagem.
metadata:
  author: jimmyandrade
  version: "0.12.1"
  aliases:
    - abrir-thread-de-decisao
  related:
    - definir-tarefa
    - ler-conversa-no-whatsapp
    - criar-pull-request
    - definir-registro-de-reuniao
    - anexar-arquivo-no-whatsapp
    - enviar-mensagem-no-slack
    - preparar-tarefa-do-pull-request
    - registrar-evidencia-visual
    - escrever-link
---

# Formalizar decisão

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível, depois nas instruções de usuário. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. Um parâmetro vazio não impõe regra.
```yaml
# `Ferramentas de comunicação` lista as ferramentas em que o negócio conversa, como o Slack ou o WhatsApp, e a habilidade de mensagem de cada uma. Vazio, pergunte em qual conversar.
"Ferramentas de comunicação": ""
# `Registro de decisão` diz onde e em que formato a decisão formalizada é registrada, como um bloco próprio da ferramenta de tarefas. Vazio, é uma seção Decisões na descrição da tarefa, da issue e do pull request.
"Registro de decisão": ""
# `Título da thread própria` descreve o título do post que abre a thread em ferramentas como o Slack. Vazio, o título leva a chave da tarefa, a pessoa e o assunto.
"Título da thread própria": ""
# `Fontes antes de perguntar` lista onde procurar a resposta antes de perguntar, como a ferramenta de desenho, os registros de reunião e de refinamento, os cards e a conversa. Vazio, procure em todas as fontes que o projeto tem.
"Fontes antes de perguntar": ""
```
## Instruções

As habilidades do plugin `messages` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela. Sem o plugin `voice`, o link leva o título do item e o endereço lido da fonte.

### Passo 1

Reconheça a decisão: uma dúvida, uma hipótese ou uma escolha entre opções sobre o comportamento, como o visual, um limite, um token ou uma regra de negócio, que não é sua. Diga quem decide. Ela surge em qualquer momento: no refinamento, depois dele, numa demonstração no meio da tarefa ou no desk check. Dúvida de código vai para o pull request. Status de entrega fica fora.

### Passo 2

Antes de perguntar, procure a resposta em `Fontes antes de perguntar`: os comentários, as páginas e os arquivos ligados do desenho, o que ele liga a tokens e a variáveis, a data da última mudança, os registros de refinamento e de reunião, o card com os comentários dele, cada ata ou página que o card cita, a busca no rastreador por cards do mesmo assunto e a conversa.
Leia o desenho pela estrutura: o nome de cada linha, de cada coluna e de cada estado, a posição de cada quadro e as notas dizem qual é cada um.
Um quadro com cara de desenho à parte pode ser só um estado de outro, como o hover. Só trate como opção a decidir o que a estrutura não explica.
Uma fonte que responde, com data e autor, vira decisão já tomada: siga o Passo 7 e não pergunte.
Uma fonte que responde só em parte reduz a pergunta ao que falta.
Fontes que se contradizem entram no pedido como contradição, cada uma com o seu link.

Uma proposta de implementação que difere de uma decisão já registrada, como um contrato de dados que não segue a história, não é contradição entre fontes nem pergunta a quem decidiu.
Aponte a diferença a quem propôs, cite a fonte da decisão e peça o ajuste.
Pergunte a quem decide só o que nenhuma fonte responde.

Quando alguém cita trabalho de outra pessoa, como "o Luan ia olhar isso", procure o card ou a issue desse trabalho antes de registrar um ponto em aberto.
Busque no rastreador pela palavra do assunto e pela pessoa, e leia o que o card achado diz.
Achado, cite o card no ponto em aberto. Não achado, diga onde procurou.

Monte o pedido: o que já está definido e onde você achou, o que foi procurado e não respondeu, a dúvida ou a hipótese, as opções e a sua recomendação quando houver, e a evidência de cada caso, como uma imagem ou um número. Faça uma pergunta só, no fim.

### Passo 3

Leve a quem decide só o que as fontes não responderam, no canal que o momento pede:

- Reunião ou refinamento: pergunte ao vivo e registre o que foi decidido, como diz `definir-registro-de-reuniao`.
- Depois do refinamento, na demonstração ou no desk check: leve a pergunta quando a dúvida aparece. Não espere o próximo refinamento.
- Ferramenta com thread, como o Slack: abra uma thread nova só dessa decisão, com o título de `Título da thread própria`, e nunca use a thread de status de uma entrega. Responda em mensagens curtas, uma ideia por mensagem, cada caso com a sua imagem, e a pergunta na última.
- Ferramenta ou conversa sem thread, como o WhatsApp ou uma mensagem direta: uma mensagem curta, com a imagem e a pergunta. No WhatsApp, a imagem segue `anexar-arquivo-no-whatsapp`, depois do sim.

Antes de abrir a conversa, confira o propósito do canal no registro de canais do projeto.
Um canal interno do time não serve para consultar a pessoa de negócio.
Quem escreve e envia o texto é a habilidade de mensagem da ferramenta, em `Ferramentas de comunicação`.

### Passo 4

Diga a quem participa que a conversa serve para decidir e que a decisão será formalizada na tarefa e no pull request.

### Passo 5

Quando a resposta chegar, em qualquer canal, formalize:

1. Registre a decisão na área de decisões da tarefa, da issue e do pull request, como diz `Registro de decisão`.
2. Cada entrada traz o que foi decidido, quem decidiu, quando decidiu, onde decidiu e o permalink da conversa, que pode ser a ata, a thread ou a mensagem.
Quando outra pessoa concorda, a entrada diz quem decidiu e quem concordou, e cada mensagem que sustenta a decisão entra com o seu permalink.
3. A área só lista decisão tomada e formalizada. Decisão pendente fica fora dela.
4. Atualize os critérios de aceite da tarefa, como manda `preparar-tarefa-do-pull-request`.
5. Escreva o porquê na descrição do pull request, como manda `criar-pull-request`. Esta e a do item 4 vêm do plugin `engineering`: sem ele, faça as duas atualizações direto, no modelo que a tarefa e o pull request já usam.
6. Atualize o teste, a story e a evidência que a decisão muda.
7. Diga a quem participou onde a decisão ficou registrada.

Antes de dizer quem respondeu, concordou ou reagiu, leia quem foi.
A leitura da thread mostra de uma reação só o emoji e a contagem: peça à ferramenta a lista de quem reagiu.
Sem essa lista, diga que não sabe quem foi.
Nunca atribua uma reação, nem uma resposta, a quem você esperava que a desse: a pessoa pode ir perguntar a ela.

Se a resposta não deixa claro qual das opções foi escolhida, ela não é uma decisão tomada.
Pergunte de novo e deixe a decisão pendente.
Quando a decisão substitui outra, registre a nova, diga qual ela substitui e marque a antiga como substituída, sem apagá-la.
A conversa nunca é o registro.

### Passo 6

Sem resposta ainda, não reescreva a descrição da tarefa, os critérios de aceite nem a descrição do pull request.
O texto muda uma vez, depois da resposta, como o Passo 5 manda.
A pendência, com quem decide e o que depende dela, fica na conversa e na resposta à pessoa, e não entra na área de decisões.

### Passo 7

Para decisões já tomadas, numa conversa antiga como a thread de status de uma entrega, ou num documento que quem decide enviou, como apontamentos de ajuste num Google Docs, leia a conversa ou o documento inteiro.
Liste cada decisão e cada discussão.
Leve cada uma ao card ou à issue que a implementa ou que ela afeta.
Registre como no Passo 5, com o permalink de cada mensagem que a sustenta, ou com o link do documento, com o título dele como texto, como `escrever-link` manda.
O que ficou ambíguo fica pendente, como o Passo 6 manda.

Um documento não é o registro, e quem o escreveu não precisa mudar de canal: formalizar é de quem implementa.
Trate os pontos antes de responder, porque um "recebi" não fecha o assunto.
Cada card e cada pull request afetado recebe o link do documento e os critérios de aceite atualizados, cada ponto ganha teste e evidência visual, como `registrar-evidencia-visual`, do plugin `engineering`, manda, e o link de preview ou de ambiente que vai à pessoa é aberto antes, para conferir que ela consegue acessá-lo, sem VPN, login ou permissão que falte.
A resposta diz onde cada decisão ficou e traz esse link.

## Problemas comuns

### Pergunta que a fonte já respondia

Se você perguntar a uma pessoa o que o desenho, o registro de refinamento, o card ou a conversa já diziam, ela responde de memória, perde tempo, e a resposta pode contradizer a fonte sem ninguém notar.

1. Procure em `Fontes antes de perguntar` antes de montar o pedido, e leia o desenho pela estrutura.
2. Achou a resposta, com data e autor: formalize pelo Passo 7 e não pergunte.
3. Não achou, ou achou em parte: pergunte só o que falta e diga na pergunta o que foi procurado e onde.

### Decisão só na conversa

Se você deixar a resposta só na conversa, quem abrir a tarefa ou o pull request depois não encontra a decisão.

1. Atualize os critérios de aceite da tarefa e a descrição do pull request.
2. Linke a origem nos dois.
3. Diga a quem participou onde a decisão ficou.

### Decisão sem quem, quando e onde

Se você registrar só o que foi decidido, quem lê depois não sabe quem decidiu nem onde conferir.

1. Escreva quem decidiu, quando e onde.
2. Linke o permalink da conversa.
3. Sem o permalink, diga que falta e peça.

### Pendente na área de decisões

Se você pôr na área de decisões o que ainda espera resposta, quem lê entende que está decidido.

1. Deixe só a decisão tomada na área.
2. Não reescreva a tarefa nem o pull request enquanto a resposta não chega. Diga à pessoa o que está pendente e com quem.
3. Passe para a área, e acerte os critérios e a descrição, quando a resposta chegar.

### Resposta ambígua registrada como decisão

Se você registrar como decidido o que a pessoa respondeu de um jeito que cabe em duas leituras, a decisão registrada pode ser a errada.

1. Pergunte à pessoa qual das opções ela escolheu.
2. Deixe a decisão pendente até a resposta.
3. Registre só a opção confirmada.

### Consulta sobre o que já estava decidido

Se você perguntar a quem decide o que a história, o desenho ou uma ata já respondeu, ou tratar uma proposta de implementação como se fosse uma dúvida de produto, a pessoa repete uma decisão que já tinha dado e o time vê a consulta como falta de leitura.

1. Abra cada ata ou página que o card cita, além do card e do desenho, antes de escrever a pergunta.
2. Compare a proposta com a decisão registrada. Se ela difere, aponte a diferença a quem propôs, com a fonte, e peça o ajuste.
3. Leve a quem decide só o que nenhuma fonte responde, e marque o resto como já decidido, com o link.

### Ponto em aberto sem procurar o card

Se você registrar como ponto em aberto o que alguém disse que outra pessoa ia olhar, sem buscar o card, o time vê um item solto que talvez já tenha dono, causa e evidência no rastreador.

1. Busque no rastreador pela palavra do assunto e pela pessoa citada.
2. Leia o card achado e cite-o no ponto em aberto, com o que ele já mostra.
3. Sem card, diga onde procurou e que não achou.

### Reação atribuída a quem não reagiu

Se você disser que uma pessoa reagiu ou concordou sem ler a lista de quem reagiu, a atribuição pode estar errada, e a pessoa que pediu a consulta vai confirmar com quem não fez nada.

1. Leia a lista de quem reagiu antes de citar um nome.
2. Sem a lista, diga que não sabe quem foi.
3. Reação sozinha é sinal fraco, e só conta como resposta de quem decide a uma pergunta de sim ou não.

### Consulta no canal interno

Se você abrir a thread num canal interno do time, a pessoa de negócio pode nem estar nele, e a consulta precisa ser refeita.

1. Confira o propósito do canal no registro de canais do projeto.
2. Abra a thread no canal em que a pessoa decide.
3. Registre o canal no registro de canais, para não repetir.

### Pergunta sem hipótese nem evidência

Se você perguntar "o que acha?" sem dizer o que já está definido e sem mostrar o caso, a pessoa responde de memória ou pede para ver.

1. Diga o que já está definido, a dúvida e as opções.
2. Mostre cada caso com a imagem ou o número.
3. Termine com uma pergunta só.

### Documento de ajustes respondido só com um recebi

Se você responder com um "recebi" a um documento de apontamentos e deixar os pontos só nele, ninguém acha a decisão no card nem no pull request, e a pessoa ainda precisa montar o ambiente para testar.

1. Leia o documento inteiro e leve cada ponto ao card ou ao pull request que ele afeta, como o Passo 7 manda, com o link do documento.
2. Atualize os critérios de aceite, o teste e a evidência de cada ponto, e confira que o link que vai à pessoa abre para ela.
3. Responda depois, dizendo onde cada decisão ficou. Não peça que ela passe a escrever no card.

### Decisão numa thread geral

Se você levar a consulta para a thread de status de uma entrega, numa ferramenta com thread, a decisão se perde no meio do resto.

1. Abra uma thread nova, com a chave da tarefa, a pessoa e o assunto no título.
2. Faça as perguntas ali.
3. Depois da resposta, formalize na tarefa e no pull request.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o divisor entre a barra de aviso e o cabeçalho some no tema sazonal, pergunte à Ana

Abri uma thread nova na ferramenta de comunicação, com a chave da tarefa, a pessoa e o assunto no título.
Escrevi que a conversa serve para decidir e que o resultado vai para a tarefa e para o pull request.
Mostrei o tema padrão, com a linha entre os dois, e o tema sazonal, sem ela, cada um com a sua imagem, e terminei com uma pergunta: segue assim ou entra um divisor?
Não usei a thread de status da entrega.
Depois da resposta da Ana, registro a decisão na área de decisões da tarefa e do pull request, com o que foi decidido, quem decidiu, quando, onde e o link da thread, e atualizo o critério da tarefa e a descrição do pull request.

### o desenho do cartão é a versão final? pergunte à Ana

Antes de escrever para a Ana, procurei no arquivo do desenho: os comentários da página, as páginas vizinhas, o que o cartão liga a tokens e a data da última mudança. Procurei também nos registros de refinamento e nos comentários do card.
O desenho trazia uma nota dela datada e nenhum comentário depois. O registro de refinamento deixava a mesma dúvida em aberto.
Perguntei só o que as fontes não respondiam: "A nota de 12/03 é a versão final?", com o que procurei e onde, os links e uma pergunta no fim.

### a designer mandou um documento com os ajustes do card ABC-12

Li o documento inteiro e listei quatro pontos. Linkei o documento, com o título dele, no card ABC-12 e no pull request, e registrei cada ponto na área de decisões, com a Ana como quem decidiu e a data do documento. Atualizei os critérios de aceite, acrescentei um teste e uma imagem por ponto, e abri o link de preview na rede em que ela está, para ver que ele abre. Só então respondi à Ana, dizendo onde cada decisão ficou e com o link do preview. Ela continua mandando por documento.

## Casos-limite

- A decisão sai numa reunião: formalize pela ata e pela tarefa, sem abrir thread.
- A ferramenta não tem thread, como o WhatsApp: uma mensagem curta, com a imagem e a pergunta, e a formalização igual. No WhatsApp, a imagem segue `anexar-arquivo-no-whatsapp`.
- `Ferramentas de comunicação` vazio: pergunte em qual ferramenta conversar e grave a resposta.
- A ferramenta já tem uma thread própria sobre a tarefa e a pessoa: responda nela.
- A decisão aparece perto do fim da tarefa: formalize antes de fechar o pull request, com o critério e a evidência atualizados.
- A ferramenta de tarefas não tem bloco de decisão: use a seção Decisões em texto, com os mesmos campos.
- A ferramenta de tarefas aceita criar o bloco de decisão por API: crie por ela, no estado de decidido, e confira na tela.
- A decisão aparece num artigo ou numa página de documentação: registre-a do mesmo jeito, no `Registro de decisão`, com os mesmos campos.
- Quem decide manda os ajustes num documento, sem ter sido perguntada: siga o Passo 7 e não peça que ela use o card ou o pull request.
- A tarefa ainda não existe: siga `preparar-tarefa-do-pull-request`, ou `definir-tarefa` sem o plugin `engineering`, antes de formalizar.
- A dúvida é de código: ela vai para o pull request, não para esta habilidade.
- A fonte que responde é mais antiga que uma mudança posterior no mesmo assunto: não a use como decisão. Leve a data das duas à pessoa.
- A proposta de quem implementa difere da história, do desenho ou de uma ata: não consulte quem decidiu. Aponte a diferença a quem propôs e peça o ajuste.
- Alguém diz que outra pessoa ia olhar um assunto: busque o card antes de registrar o ponto em aberto, e cite o que achar ou onde procurou.
- A thread mostra uma reação e a ferramenta não lista quem reagiu: diga que não sabe quem foi e não a atribua a ninguém.
- A ferramenta de desenho não mostra o histórico de versões: diga que não foi possível ler, com o que o arquivo mostra no lugar, e não conclua que o desenho é final.

## Pegadinhas

- Uma thread geral de status parece o lugar mais rápido para perguntar. A decisão se perde nela.
- Escrever a dúvida na descrição do pull request e nos critérios logo depois de perguntar parece deixar tudo em dia. O texto muda duas vezes, e a primeira versão pode contar o que a resposta desmente.
- Uma proposta de implementação que não bate com a história parece uma dúvida de produto. A decisão já existe, e quem propôs ajusta.
- "O fulano ia olhar" parece um ponto em aberto novo. O trabalho pode já ter card, com causa e evidência, e a busca no rastreador acha antes de a pessoa precisar apontar.
- Um joinha numa thread parece vir de quem foi consultado. A leitura da thread não diz quem reagiu: leia a lista antes de citar um nome.
- O Slack parece a única ferramenta. O negócio pode conversar também em outra, com ou sem thread.
- Um documento de apontamentos parece o registro, porque tem autor e data. Ele só vale como origem: a decisão entra no card e no pull request, com o link dele.
- A resposta na conversa parece registrar a decisão. O registro é a área de decisões da tarefa e do pull request.
- A decisão tomada no desk check parece pequena demais para formalizar. Ela muda o critério e a evidência do mesmo jeito.
- Um post novo parece barulho no canal. Uma thread por assunto mantém cada decisão achável.
- Um quadro do desenho com cara de terceira opção parece uma escolha para a designer. Pela linha, pela coluna e pelo estado, pode ser o hover de outro quadro, e a pergunta nem existe.
- Perguntar parece mais seguro que procurar. A pessoa responde de memória, e a fonte já tinha a resposta com data e autor.
- A ausência de comentário depois da nota parece prova de versão final. Ela só mostra que ninguém comentou, e a pergunta continua valendo, dita com o que foi procurado.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
