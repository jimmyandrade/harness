---
name: pedir-revisao-de-pr-no-slack
description: Redige o pedido de revisão de um pull request para o canal do time no Slack e entrega o rascunho com o link da thread, usando enviar-mensagem-no-slack. Usada quando o PR está pronto e a organização pede revisão pelo Slack, ou quando a pessoa pede apoio para revisar. Não serve para revisar o PR nem para outra mensagem.
metadata:
  author: jimmyandrade
  version: "0.10.1"
  related:
    - criar-pull-request
    - enviar-mensagem-no-slack
    - escrever-link
    - evoluir-habilidade
    - preparar-tarefa-do-pull-request
    - registrar-evidencia-visual
    - registrar-resultados-da-validacao-na-tarefa
---

# Pedir revisão de PR no Slack

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível, depois nas instruções de usuário. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. Um parâmetro vazio não impõe regra.
```yaml
# `Canal dos pedidos de revisão` é o canal em que o time pede revisão, de preferência um canal que outros times leem.
"Canal dos pedidos de revisão": ""
# `Rótulo de pronto para revisão` é o rótulo que o projeto usa para dizer que o PR pode ser revisado, ou vazio quando o projeto usa o estado de rascunho.
"Rótulo de pronto para revisão": ""
# `Linha do PR` e `Linha do card` descrevem como cada link aparece no pedido, como o emoji que abre a linha.
"Linha do PR": ""
# `Linha do PR` e `Linha do card` descrevem como cada link aparece no pedido, como o emoji que abre a linha.
"Linha do card": ""
# `Quem acompanha` lista as pessoas que entram em `cc.` no pedido.
"Quem acompanha": []
# `Exigir card` é `sim` quando o pedido só sai com o link do card do rastreador.
"Exigir card": "sim"
"Autorrevisar o diff antes de pedir": "não"
# `Horário de trabalho` e `Fuso horário` são globais: valem o da entrada `Global` das instruções do projeto, para todas as habilidades que leem horário.
# Fora do `Horário de trabalho`, o pedido é agendado para o início do próximo. Vazio, o pedido sai na hora.
"Horário de trabalho": ""
"Fuso horário": ""
# `Respeitar a agenda`: com `sim`, o horário agendado pula a ausência e o foco da pessoa.
"Respeitar a agenda": "não"
"Modo de aprendizado": "perguntar"
```
## Instruções

As habilidades do plugin `messages` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela. Sem o plugin `voice`, o link leva o título do item e o endereço lido da fonte.

### Passo 1

Leia o PR: estado, rascunho, rótulos, título, descrição, checks e comentários.
Se o PR está fechado ou mesclado, pare e diga isso.
Se está em rascunho, ou falta o `Rótulo de pronto para revisão` quando o projeto o usa, não peça revisão: diga o que falta e pare.
Um PR que a própria descrição marca como não pronto também não vai a pedido.
Um PR que muda o que uma pessoa vê, como tela, componente ou estilo, e não tem imagem na descrição nem no card também não vai: siga `registrar-evidencia-visual` e volte aqui.
Uma tabela de antes e depois só com texto não conta como imagem.
Um PR validado fora dos checks, como num teste local ou num ambiente de teste, sem o registro dos resultados dessa validação no card, também não vai: siga `registrar-resultados-da-validacao-na-tarefa` e volte aqui.
Com `Autorrevisar o diff antes de pedir` em `sim`, leia o diff na interface do GitHub como se fosse de outra pessoa e procure `console.log` esquecido, comentário residual, código morto e teste redundante.
Diga o que achou e peça para a pessoa corrigir antes do pedido.

### Passo 2

Ache o card do PR pela branch, pelo título e pela descrição. Com `Exigir card` em `sim` e sem card, não redija o pedido: siga `preparar-tarefa-do-pull-request` e volte aqui com a chave.

### Passo 3

Confira o canal antes de abrir um post novo. Se já existe uma thread sobre o mesmo problema ou o mesmo PR, o pedido vai nela. Se o PR já foi revisado e os comentários foram ajustados, é uma nova rodada, em resposta na thread, como no Passo 4. Cada PR tem a sua mensagem, nunca vários numa só, e os PRs que se relacionam citam o outro com link no corpo. Quando um deles já foi pedido numa thread, o outro vai como resposta nela: uma linha dizendo que é mais um PR do mesmo assunto, as linhas do PR e do card, e a explicação fica na descrição do PR.

Um follow-up de um pedido sem resposta, em post novo ou na thread, repete o que o PR faz em uma frase e só depois acrescenta o que mudou, como o prazo ou o estado dos checks. O prazo não substitui o contexto: quem lê o follow-up pode não ter visto o pedido.

### Passo 4

Redija o pedido com `enviar-mensagem-no-slack`, em um dos três formatos:

- Pedido curto, num post novo, o padrão: título curto, uma frase de pedido, a linha do PR e a linha do card, sem PS, sem parágrafo de contexto e sem resposta de contexto na thread. O que o PR faz, o motivo e o que foi validado ficam na descrição do PR e no card, que quem revisa abre pelo link.
- Pedido da primeira parte de uma pilha de PRs de que os outros dependem: o pedido curto com uma ou duas frases antes do pedido, que dizem o que muda para quem usa e quem depende dele. A segunda parte em diante volta ao pedido curto.
- Pedido com `cc.`: o pedido curto com `cc.` e as menções de `Quem acompanha`, só quando a pessoa pede.
- Nova rodada, depois de ajustar os comentários, em resposta na thread, sem título e sem PS, nesta ordem: o link do PR, o que ele corrige, o contexto e o alcance, a menção de quem tinha comentado dizendo que já ajustou, e o pedido ao grupo.

O título é curto: a chave do card e o nome do que o PR entrega. A mensagem não repete o que a descrição do PR já diz. As frases do pedido vêm do vocabulário. Cada link vai no identificador, e o PR e o card seguem `Linha do PR` e `Linha do card`.
O pedido leva o preview do PR, que o projeto publica enquanto o PR está aberto, numa linha própria.
O link nunca aponta para a raiz do Storybook publicado, porque a raiz não mostra o que o PR muda.
Ele aponta para as stories que o PR acrescenta ou muda, um link curto por story com o nome dela, e, sem story específica, para a página de docs do componente alterado.
As stories que o PR muda saem do diff dos arquivos de stories.
O índice do Storybook publicado, `index.json`, lista o id de cada story e de cada página de docs, e cada id citado existe nele.
O link de uma story é `<preview>/?path=/story/<id>`, e o da página de docs é `<preview>/?path=/docs/<id>`.
Sem preview publicado, o pedido diz isso.
Quando a validação usa um item criado fora do PR, como uma entrada num CMS de teste ou uma conta de teste, o pedido leva o link direto desse item, numa linha própria, e diz o que o acesso exige, como VPN ou login.
Num PR já mesclado, ele leva o endereço do ambiente onde o trabalho está, como `registrar-resultados-da-validacao-na-tarefa` manda.

### Passo 5

Entregue o rascunho e o link do canal, ou da thread, como diz `enviar-mensagem-no-slack`, e cite o PR no chat como manda `escrever-link`. Não envie sem o sim da pessoa. Fora do `Horário de trabalho`, o pedido não sai na hora: agende-o com a ferramenta de agendamento do Slack para o início do próximo horário de trabalho, no `Fuso horário` e, com `Respeitar a agenda` em `sim`, depois da ausência e do foco.

Antes, mostre o texto exato e o horário agendado no fuso da pessoa: o sim autoriza esse texto e esse horário. Uma mensagem agendada não é resposta numa thread que ainda não existe. A resposta diz o horário agendado.

Quem recebe o pedido por mensagem direta é orientado a usar o canal, para o pedido ter mais visibilidade e entrar no rodízio.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Pedido de PR que não está pronto

Se você redigir o pedido de um PR em rascunho ou sem o rótulo de pronto, o time perde tempo com um PR que ainda vai mudar.

1. Leia o estado e os rótulos no Passo 1.
2. Diga o que falta e pare.
3. Redija o pedido só depois de o PR estar pronto.

### Pedido de PR de interface sem imagem

Se você redigir o pedido de um PR que muda a tela e só descreve a mudança em texto, quem revisa tem de montar o ambiente para ver o resultado, e a revisão atrasa.

1. Leia a descrição e o card no Passo 1 atrás de imagem ou vídeo do resultado.
2. Sem imagem, siga `registrar-evidencia-visual` e pare.
3. Redija o pedido só depois de a evidência estar na descrição e no card.

### Pedido de PR sem o registro da validação

Se você redigir o pedido de um PR validado fora dos checks, como num teste local, e o card não tem o registro, quem revisa não sabe o que foi conferido e o que ficou sem rodar.

1. Leia os comentários do card no Passo 1 atrás do registro da validação.
2. Sem registro, siga `registrar-resultados-da-validacao-na-tarefa` e pare.
3. Redija o pedido só depois de o registro estar no card.

### Pedido sem o endereço do preview

Se você redigir o pedido sem o endereço do preview do PR, quem revisa tem de montar o ambiente para ver o resultado, e a revisão atrasa.

1. Ache o endereço do preview no PR, no comentário de um bot ou no check de deploy.
2. Ponha o preview numa linha própria do pedido, com o link das stories como o Passo 4 manda.
3. Sem preview publicado, diga isso no pedido.

### Pedido sem o link do item de teste

Se você citar no pedido um item de teste criado fora do PR e não pôr o link dele, quem revisa tem de procurá-lo no sistema onde ele foi criado, e a revisão atrasa.

1. Ache o endereço direto do item, na tela que o mostra.
2. Ponha o link numa linha própria do pedido, com o que o acesso exige, como VPN ou login.
3. Se o preview do PR não mostra o item, diga isso na mesma linha.

### Preview que aponta para a raiz

Se você pôr no pedido só o endereço da raiz do Storybook publicado, quem revisa cai numa página que não mostra o que o PR muda e tem de achar sozinha a story certa.

1. Leia no diff do PR os arquivos de stories e ache as stories acrescentadas ou mudadas.
2. Confira no índice do Storybook publicado que cada id existe.
3. Ponha um link curto por story, com o nome dela. Sem story específica, aponte para a página de docs do componente.

### Post novo onde já existia thread

Se você abrir um post novo para um PR que já tem thread, a conversa se divide e quem comentou antes não vê o pedido.

1. Procure no canal uma thread sobre o PR ou o problema.
2. Responda nela. Se o PR já foi revisado, é uma nova rodada.

### Vários PRs numa mensagem só

Se você juntar dois PRs num pedido, quem revisa não sabe qual abrir primeiro nem qual aprovou.

1. Escreva uma mensagem por PR.
2. Cite o outro PR com link no corpo, quando eles se relacionam.

### Contexto que já está na descrição do PR

Se você escrever na mensagem o que o PR faz, por que existe e o que ainda não aparece, quem pede repete o que a descrição já diz, e a mensagem vira um segundo texto para manter.

1. Leia a descrição do PR e o card no Passo 1 e confira que o contexto está lá. Se faltar, complete a descrição, não a mensagem.
2. Redija o pedido curto: título, frase de pedido, linha do PR e linha do card.
3. Só a primeira parte de uma pilha, de que os outros PRs dependem, leva uma ou duas frases de contexto antes do pedido.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### peça revisão do PR 120 no Slack

O PR 120 está aberto, fora do rascunho, com o card PAY-45. O canal não tem thread sobre ele. Redigi um pedido curto num post novo, com a frase de pedido, o link do PR e do card e a linha do preview com um link por story que o PR acrescentou. O que o PR faz ficou na descrição dele, não na mensagem. O rascunho está no chat, com o link do canal. Não enviei: espero o seu sim.

### peça revisão do PR 121, que ajustei depois dos comentários da Ana

O PR 121 já tem uma thread no canal. Redigi uma nova rodada em resposta nela, com o link do PR, o que ele corrige, a menção da Ana dizendo que já ajustei e o pedido ao grupo. Sem título e sem PS.

## Casos-limite

- O PR está em rascunho: não redija o pedido. Diga o que falta.
- O card não existe e `Exigir card` é `sim`: siga `preparar-tarefa-do-pull-request` antes.
- Dois PRs do mesmo problema: duas mensagens, cada uma com o link da outra, e a segunda como resposta na thread da primeira, se a primeira já foi postada. Fora do `Horário de trabalho`, as duas ficam agendadas, cada uma como post novo.
- O PR muda um componente sem acrescentar nem mudar story: o preview aponta para a página de docs dele.
- O PR é a segunda parte, ou uma parte seguinte, de uma pilha: pedido curto, sem contexto. Só a primeira parte leva as frases de contexto.
- O canal não está configurado: pergunte uma vez em qual canal pedir e pare.
- O canal é compartilhado com outra organização e o Slack recusa o rascunho: entregue o texto pronto, como diz `enviar-mensagem-no-slack`.

## Pegadinhas

- Uma mensagem agendada parece poder ser resposta numa thread. A thread só existe depois da primeira postagem.
- Um pedido por mensagem direta parece resolvido, mas ninguém mais vê. Oriente a usar o canal.
- Um PR sem o rótulo de pronto parece pronto pelo estado. Confira o rótulo quando o projeto o usa.
- A thread de um PR já revisado parece pedir um post novo. É uma nova rodada na thread.
- Explicar o PR na mensagem parece ajudar quem revisa. A descrição do PR já faz isso, e o pedido só aponta para ela.
- Um follow-up parece só um lembrete do prazo. Ele continua dizendo o que o PR faz.
- O endereço do preview parece o link certo. A raiz do Storybook publicado não mostra o que o PR muda: aponte para a story ou para a docs.
- Citar um PR só pelo número é erro. Escreva o link como manda `escrever-link`.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
