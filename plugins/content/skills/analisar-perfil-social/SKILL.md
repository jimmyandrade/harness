---
name: analisar-perfil-social
description: Analisa o perfil social de uma pessoa, marca, feira ou evento pela estética, pelos valores, pelo público e pelo risco de marca, e entrega o veredito de fit com a nota por eixo. Usada quando a pessoa quer saber se um perfil combina com a marca antes de fechar uma parceria, uma feira ou um evento. NÃO serve para cadastrar o perfil, medir métrica a fundo nem redigir a abordagem.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.14.0"
  related:
    - capturar-perfil-social
    - definir-perfil-social
    - definir-pessoa
  models:
    - perfil-social
---

# Analisar perfil social

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Posicionamento da marca` é o texto, ou a referência, que descreve a estética, os valores e o público da marca. Vazio quer dizer que a habilidade procura a página no workspace e só pergunta se não achar.
"Posicionamento da marca": ""
# Os parâmetros seguintes valem para `capturar-perfil-social`, que lê a página do perfil. Ficam aqui para quem os definiu na entrada desta habilidade, que continua valendo.
"Posts recentes a olhar": 12
"Leitura do feed inteiro": "automático"
"Limite de posts por varredura": 150
"Teto de posts por leitura": 300
"Leitura dos reposts": "automático"
"Abertura dos posts": "automático um por um"
"Quadros por destaque": 3
"Amostra de destaques": 3
"Destaques com a conta logada": "perguntar"
# `Publicar a análise no perfil social` é `sim` ou `não`. `sim` grava a análise no `Destino da análise`. `não` só entrega a análise na resposta.
"Publicar a análise no perfil social": "sim"
# `Destino da análise` é onde a análise é gravada quando `Publicar a análise no perfil social` é `sim`. O padrão são as anotações do bloco de reunião da página do perfil, na lista de perfis sociais do mapeamento de dados do projeto: o resumo do bloco usa o modelo `perfil-social` como briefing e lê só o que está nas anotações. Um negócio que grava noutro lugar descreve o lugar aqui.
"Destino da análise": "anotações do bloco de reunião da página do perfil social"
# `Quando já existe análise publicada` é `perguntar`, `mesclar`, `substituir`, `nunca substituir` ou `automático`. `perguntar` mostra as duas análises e espera a escolha. `mesclar` grava uma análise só, com o que há de melhor nas duas. `substituir` põe a nova no lugar da anterior. `nunca substituir` deixa a anterior como está e acrescenta a nova abaixo. `automático` mescla quando as duas leem o mesmo perfil no mesmo período e acrescenta abaixo quando o perfil mudou e a comparação no tempo importa.
"Quando já existe análise publicada": "perguntar"
```

## Instruções

### Passo 1

Leia o `Posicionamento da marca` nas instruções do projeto. Sem ele, procure antes de perguntar: busque no workspace a página de posicionamento da marca e os playbooks com critérios para perfis e oportunidades, e use o que achar, com o link. Pergunte só se não achar.

Peça o canal e o perfil, se a pessoa não os trouxe, e o gatilho: por que esse perfil entrou na lista.

Não leia, antes de concluir, a decisão da pessoa, o veredito, a nota de curadoria, a avaliação do regulamento nem uma análise anterior do perfil, da feira ou da oportunidade. A base de comparação é só o `Posicionamento da marca`, e o resto vem do perfil.

Do posicionamento, leia só o que é geral: a seção que cita uma feira ou um evento específico fica fechada até concluir. A ferramenta de leitura de página devolve a página inteira, sem como ler só uma seção, então a seção do caso fica fora do parâmetro, numa página à parte. Se as instruções ou a página já dizem que ela traz seções por caso, não a abra: use as outras do parâmetro e diga em `Limites da análise` que não a leu e por quê.

Um trecho que chegou sem querer antes de concluir não vira sinal: declare-o em `Limites da análise` e na `Comparação com a decisão`.

Ler a decisão antes inclina a nota, e a pessoa não consegue bater a análise com a percepção dela. Se o gatilho trouxer a decisão, não a use na análise.

Um pedido de análise completa de uma feira ou de um evento inclui os perfis que o perfil credita como organização, realização ou produção. Anote-os ao ler a bio, os cartazes e as legendas, e leia e analise cada um, com a própria página e a própria análise. Sem o pedido de análise completa, analise só o perfil dado e liste os perfis creditados em `Limites da análise`, sem lê-los.

Confira que o handle abre no canal antes de ler. O nome de um grupo ou um alias não é handle: procure o perfil oficial na página da oportunidade e na nota do grupo, no post que citou a feira, na busca do próprio canal com a conta logada e na web. Pergunte só se nada disso achar. Se o perfil é do espaço onde a feira acontece, diga isso no contexto e nos sinais vermelhos, porque ele não fala da feira.

Com `Publicar a análise no perfil social` em `sim`, confira antes de ler o perfil que o `Destino da análise` está ao alcance: a lista existe no workspace conectado e a ferramenta escreve nela. Sem isso, pare e diga, antes de gastar a leitura. A análise não é feita para ficar só na conversa.

### Passo 2

Defina o tipo do perfil e escolha as seções do modelo de saída `perfil-social`.

```mermaid
flowchart LR
  T{Tipo do perfil} -->|pessoa| P[Todas as seções]
  T -->|marca, feira ou evento| F[Sem Corpo, estilo e encaixe com o produto e sem Interesse real e aproximação]
```

Leia o modelo de saída `perfil-social` quando for gerar a saída.

### Passo 3

Capture o perfil com `capturar-perfil-social`, passando o canal, o perfil e o tipo do Passo 2. Ela devolve a evidência, com o post ou o destaque e a data de cada item, e os limites da leitura. Escreva esses limites em `Limites da análise`, sem tirar nenhum.

Perfil privado, bloqueado ou fora do ar: diga que não analisou e por quê, e não deduza estética nem valores do nome.

### Passo 4

Preencha cada seção só com o que o perfil mostra. Cada sinal cita o post ou o destaque e a data que o sustenta.

Conte na lista ou na tela antes de escrever um número, como as contas que um post marca. Escreva só a data que leu: sem ela, escreva o mês ou a idade que a plataforma mostra.

A data de nascimento é a exceção: quando o perfil mostra o dia do aniversário e a idade completada, calcule o ano e escreva a data inteira, marcada como deduzida, com o post. Grave-a também no cadastro da pessoa, por `definir-pessoa`, do plugin `contacts`. Sem o plugin, diga que o cadastro ficou sem ela.

Nome de perfil ou de pessoa que a captura não deixa ler não entra: escreva que não conseguiu ler. Conteúdo cujo sentido depende de contexto que o perfil não dá fica como hipótese: diga o que está visível, liste as leituras possíveis e não afirme a intenção da pessoa nem o valor que ela defende. A decisão é de quem lê a análise.

O rótulo de conteúdo de IA entra como sinal, com o post e a data, e não como acusação: ele diz o que a plataforma marcou. Os contadores servem para medir o engajamento contra o tamanho do perfil.

### Passo 5

Escreva o veredito. A nota de estética e a nota de valores e discurso ficam separadas, sem nota única, porque um eixo forte esconde o fraco. Liste até 5 sinais verdes e até 5 vermelhos, o perfil em uma frase e o próximo passo, com o eixo que pesou.

Diga em `Limites da análise` o que o perfil não mostra. Numa feira ou num evento, o perfil não mostra como é a presença no local: a leitura é da apresentação digital.

Só depois do veredito, leia a decisão registrada da pessoa, se houver, e preencha `Comparação com a decisão` do modelo. Não mude uma nota para coincidir com a decisão.

### Passo 6

Entregue a análise no modelo. Com mais de uma análise na conversa, feche com os `Padrões` do modelo.

Com `Publicar a análise no perfil social` em `sim`, a análise não termina na conversa: grave no `Destino da análise` e dê o link na resposta. Com o destino padrão, são as anotações do bloco de reunião da página do perfil analisado. Cada canal tem a própria página de perfil e a própria análise: não grave na página da pessoa nem da empresa, porque a leitura muda de um canal para outro.

Grave só no `Destino da análise`. Não deixe a análise num arquivo local, numa página solta, num comentário ou só na conversa.

No bloco de reunião, o texto entra dentro das anotações, e nunca acima ou abaixo do bloco. Página sem o bloco: crie-o já com a análise nas anotações e diga que o formato do resumo falta ser escolhido. Se a ferramenta não criar o bloco, grave no corpo e diga isso.

Depois de gravar, abra a página e confira que o texto está lá, dentro do `Destino da análise`. A resposta abre com o link da página. Se não gravou, a primeira linha diz "Não publicada" e o motivo, e o texto vai na resposta para a pessoa guardar.

A resposta traz também o link do que deu origem à análise: a oportunidade ou o grupo de oportunidades da página do canal, e o post ou o perfil de onde o perfil saiu, quando o gatilho foi um post. O link da oportunidade vem da página do perfil ou do grupo. Sem o link do post, diga qual era o post e onde o achou.

Com `sim`, publique sempre, também quando a execução é um teste da skill ou da análise. Quem não quer a publicação define `não` ou diz antes de rodar. Não decida por conta própria deixar de publicar.

Perfil sem página na lista: cadastre-o com `definir-perfil-social` antes de publicar. Página que já tem uma análise: siga `Quando já existe análise publicada`, depois de concluir a sua e de ler a análise anterior inteira. A anterior pode estar fora do `Destino da análise`, como solta no corpo ou numa propriedade: procure nos dois.

Na análise completa, cadastre também, com `definir-perfil-social`, cada perfil que o perfil credita como organização, realização, produção ou apoio, como órgão público e patrocinador. Os de organização, realização e produção levam a própria análise. Os de apoio ficam cadastrados, sem análise, e a resposta os lista como não lidos. Antes de dizer que a análise está completa, confira que todos têm página.

Com `mesclar`, grave uma análise só, com a data nova no título. Cada sinal mantém o post ou o destaque e a data de onde veio, seja da análise anterior ou da nova. Um sinal da anterior só sai quando a evidência nova o contradiz, e a análise diz o que mudou. A anterior que estava fora do destino sai do lugar antigo só depois de a mesclada ser conferida, e um comentário datado na página diz de onde ela saiu.

Quando as notas divergem, a nota segue a leitura que cobriu mais do perfil. Em `Limites da análise`, diga o que cada leitura cobriu e por que as notas diferem, e registre as notas anteriores com a data.

Com `automático`, diga na resposta o caminho escolhido e por quê. Com `perguntar`, não grave antes da resposta.

Ligue o perfil ao que ele representa, como `definir-perfil-social` manda.

## Problemas comuns

### Perfil da feira pedido à pessoa

Se você parar e perguntar o perfil de uma feira que o grupo não traz, a pessoa responde o que a busca do canal já mostrava, e a análise atrasa.

1. Procure na página da oportunidade e na nota do grupo, no post que citou a feira, na busca do canal com a conta logada e na web.
2. Achou mais de um perfil: leia o que bate com o nome, a cidade e as datas da feira, e diga na resposta qual escolheu.
3. Só o perfil do espaço ou da promotora de outra edição apareceu: analise-o, diga que ele não fala desta feira e deixe a ligação em aberto.
4. Pergunte só se nada achar.

### Nota única

Se você der uma nota só, a estética alta esconde um discurso que destoa da marca, ou o contrário.

1. Dê a nota de estética e a de valores e discurso separadas.
2. Diga no próximo passo qual eixo pesou.

### Conclusão sem evidência

Se você escrever "estética inconsistente" sem apontar onde, quem lê não consegue conferir nem discordar.

1. Cite o post ou o destaque e a data.
2. Sem evidência visível, deixe a resposta vazia ou como hipótese.

### Hipótese escrita como fato

Se você afirmar a intenção ou o valor de uma pessoa a partir de um post ambíguo, a análise acusa sem base.

1. Descreva o que está visível.
2. Liste as leituras possíveis e deixe a decisão para quem lê.

### Análise que não chega ao destino

Se você entregar a análise só na conversa, ou gravar num lugar que não é o `Destino da análise`, ela se perde, e a leitura gasta não serve a ninguém.

1. Antes de ler, confira que o destino está ao alcance. Sem isso, pare.
2. Grave só no `Destino da análise` e confira abrindo a página.
3. Abra a resposta com o link, ou com "Não publicada" e o motivo.

### Publicação pulada por ser teste

Se você não publicar porque a execução parece um teste, a análise fica só na conversa, e a pessoa descobre depois que a página do perfil não existe.

1. Com `Publicar a análise no perfil social` em `sim`, cadastre o perfil, se falta, e publique.
2. Para não publicar, o parâmetro é `não` ou a pessoa diz antes de rodar.
3. Não decida a omissão por conta própria. Se tiver dúvida, pergunte antes de rodar.

### Análise publicada na página errada

Se você publicar a análise na página da pessoa ou da empresa do perfil, ela mistura canais diferentes e a leitura de um canal passa pela de outro.

1. Publique no `Destino da análise`, na página do perfil do canal analisado.
2. Deixe a página da pessoa e a da empresa como estão.
3. Dê o link da página do perfil na resposta.

### Análise fora do bloco de reunião

Se você gravar a análise no corpo, abaixo do bloco de reunião, ou numa propriedade, as anotações ficam vazias e o resumo com o modelo `perfil-social` não tem o que resumir.

1. Abra a página e ache o bloco de reunião antes de gravar.
2. Grave dentro das anotações dele e releia o bloco, não só a página.
3. Tire do lugar errado o que já está nas anotações, depois de conferir.

### Realização creditada sem análise

Se você analisar só o perfil da feira num pedido de análise completa, quem organiza, realiza ou produz fica sem leitura, e o encaixe é decidido sem saber quem está por trás.

1. Anote os perfis creditados como organização, realização ou produção na bio, nos cartazes e nas legendas.
2. Analise cada um, com a própria página e a própria análise, e cadastre também os de apoio.
3. Antes de dizer que está completa, confira que todos têm página. Sem o pedido de análise completa, liste-os em `Limites da análise`, sem ler.

### Análise inclinada pela decisão

Se você ler a decisão, a nota de curadoria ou a análise anterior antes de concluir, a nota segue o que a pessoa já pensa, e ela não tem como conferir a própria percepção.

1. Conclua com o posicionamento da marca e o perfil, sem ler a decisão.
2. Só depois, preencha `Comparação com a decisão`.
3. Não ajuste uma nota para coincidir.

### Página de posicionamento com a seção do caso analisado

Se você abrir o playbook que cita a feira que vai analisar, a ferramenta devolve a seção junto com o resto, e a regra de não ler o caso antes de concluir se quebra sem querer.

1. Se as instruções ou a página já dizem que ela traz seções por caso, não a abra e use as outras páginas do parâmetro.
2. Diga em `Limites da análise` que não leu essa página e por quê.
3. Se o trecho já chegou, não o use como sinal. Declare a leitura em `Limites da análise` e na `Comparação com a decisão`.

### Gatilho citado sem link

Se você disser que o perfil veio de um post ou de uma oportunidade e não puser o link, a pessoa precisa procurar o que você já tinha aberto.

1. Dê o link da oportunidade ou do grupo no workspace e o do post no canal, junto do link da página do perfil.
2. Com o gatilho só em texto, busque o link antes de responder.
3. Sem achar o link do post, diga qual era e onde o viu.

### Análise anterior coberta pela nova

Se você grava a análise nova sem ler a que a página já tinha, uma leitura rasa pode cobrir uma funda, ou as duas ficam com notas que se contradizem sem explicação.

1. Depois de concluir a sua, leia a análise anterior inteira e siga `Quando já existe análise publicada`.
2. Só substitua com `substituir`. Com `nunca substituir`, a anterior não muda.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Antes de fechar a Feira Exemplo, analise o Instagram dela

Li o posicionamento da marca, abri a bio, os destaques e todos os 40 posts, e usei as seções que valem para feira. Um destaque de 2024 tem conteúdo político que destoa dos valores da marca, citado com a data como hipótese. Estética 3/10 e valores 4/10, próximo passo descartar pelo eixo da estética. Avisei que o perfil não mostra a presença no local. Publiquei a análise na página do perfil `feiraexemplo` e dei o link.

### análise completa do perfil da Feira Exemplo, que credita a Produtora Exemplo como realização e a Prefeitura como apoio

Analisei o perfil `feiraexemplo` e também o `produtoraexemplo`, cada um com a própria análise na página do perfil. Cadastrei o perfil da Prefeitura, sem ler, e o listei em `Limites da análise` como não lido. Conferi que os três têm página antes de dizer que a análise está completa e dei os três links.

## Casos-limite

- O perfil é de pessoa: use todas as seções do modelo.
- O perfil é de feira, evento ou marca: omita o encaixe com o produto e a aproximação.
- O grupo não traz o perfil da feira: procure nas fontes do Passo 1, na busca do canal e na web antes de perguntar.
- Mais de um perfil da mesma feira ou pessoa: analise cada um e junte no veredito.
- Análise completa de uma feira cujo cartaz credita uma produtora e órgãos de apoio: analise a produtora, cadastre os órgãos de apoio sem lê-los e liste-os como não lidos.
- A pessoa quer cadastrar o perfil analisado: siga `definir-perfil-social`.
- O perfil analisado não tem página na lista de perfis sociais: cadastre-o com `definir-perfil-social` antes de publicar.
- `Publicar a análise no perfil social` está em `não`: entregue só na resposta.
- O gatilho foi um post ou uma oportunidade: a resposta leva o link de cada um, e não só o nome.

## Pegadinhas

- A página da pessoa ou da empresa parece o lugar natural da análise. A estética e o público mudam de um canal para outro, então a análise fica na página do perfil de cada canal.
- O grupo sem perfil parece pedir uma pergunta à pessoa. A busca do canal logado costuma achar o perfil em segundos, e a pergunta fica para quando ela não achar.
- A recusa ao acrescentar blocos nas anotações parece falta de acesso. No Notion, o bloco de reunião de página inteira não aceita blocos novos pela API de blocos, e a edição da página em Markdown grava dentro das anotações.
- A estética do feed parece a estética do evento. O perfil mostra a apresentação digital, não a presença no local.
- O perfil da feira parece bastar para a análise completa. A organização, a realização e a produção creditadas nele também entram, cada uma com a própria análise.
- Um número de seguidores alto parece bom sinal. A qualidade da conversa nos comentários pesa mais.
- Citar o post pelo nome parece bastar para a pessoa. Ela quer abrir o post e a oportunidade com um clique, então o link entra na resposta.
- Um perfil sem post recente parece abandonado. Pode ser um perfil que publica só perto da edição, e a frequência é um sinal, não um veredito.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
