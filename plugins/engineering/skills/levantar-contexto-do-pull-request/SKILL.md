---
name: levantar-contexto-do-pull-request
description: Levanta o contexto de um pull request antes de revisar, responder ou ajustar. Cobre o estado, as convenções do repositório, os comentários já feitos, o card e as conversas ligados, o propósito e o trabalho parecido. Usada em PR de outra pessoa e no seu. Não serve para revisar o diff nem publicar texto.
metadata:
  author: jimmyandrade
  version: "0.12.0"
  related:
    - criar-pull-request
    - definir-registro-de-reuniao
    - evoluir-habilidade
    - levantar-ambiente-do-repositorio
    - mesclar-pull-request
    - rotular-item
---

# Levantar contexto do pull request

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível, depois nas instruções de usuário. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Fontes do card` diz onde estão os cards, como o rastreador de tarefas do projeto.
"Fontes do card": ""
# `Fontes de conversa` diz onde ler as conversas citadas.
"Fontes de conversa": ""
# `Fontes de registro de reunião` diz onde estão os registros de reunião.
"Fontes de registro de reunião": ""
# `Repositórios vizinhos` lista, separados por vírgula, os repositórios onde procurar trabalho parecido.
"Repositórios vizinhos": ""
# `Contexto privado por repositório` diz onde ficam as notas pessoais de cada repositório, com a parte técnica, a sensível e o status combinado de PRs específicos.
"Contexto privado por repositório": ""
# `Buscar o refinamento técnico` é `sim` ou `não`: com `sim`, o Passo 4 procura a ata ou o registro do refinamento técnico do trabalho e a ficha o trata como base da revisão.
"Buscar o refinamento técnico": "não"
# `Criar o registro de refinamento que falta` é `sim`, `perguntar` ou `não`, e só vale quando a busca não achou nada. Um valor vazio usa só o que o PR cita.
"Criar o registro de refinamento que falta": "não"
# `Rótulo do PR sem rótulo` é `aplicar` ou `sugerir`: com `aplicar`, o Passo 1 põe no PR o rótulo que serve quando você pode escrever no repositório. Com `sugerir`, só sugere.
"Rótulo do PR sem rótulo": "aplicar"
"Modo de aprendizado": "perguntar"
```
## Instruções

As habilidades do plugin `meetings` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Peça o número ou o link do pull request. Veja o estado dele: aberto, mesclado ou fechado, rascunho ou pronto, autor, rótulos e checks. Diga o estado logo na primeira linha. Um PR mesclado ou fechado muda o que vale a pena fazer: avise quem chamou antes de seguir.

O número que a pessoa passou pode estar com os dígitos trocados.
Quando o PR, a issue ou o card lido não tem a ver com o assunto que ela descreveu, não pergunte ainda.
Monte as permutações dos dígitos do número, como 258, 285, 528, 582, 825 e 852.
Busque todas de uma vez, uma consulta com a lista de chaves nas `Fontes do card` ou `gh pr view` e `gh issue view` para PR e issue.
Compare o título e a descrição de cada uma com o assunto.
Se só uma combina, siga com ela e diga na primeira frase que o número veio trocado e qual você usou.
Se mais de uma combina, ou nenhuma, mostre as candidatas com o título e pergunte qual vale, sem seguir com nenhuma.

Um PR aberto sem rótulo recebe um antes de qualquer proposta de merge. Escolha o rótulo que descreve a mudança pelo tipo do Conventional Commits, como `criar-pull-request` manda: `fix` usa o de bug, `docs` o de documentação. Sem tipo no título, o tipo segue o que a mudança faz.

Com `Rótulo do PR sem rótulo` em `aplicar` e permissão de escrita, siga `rotular-item` para o PR, com essa escolha e `Criar rótulo que falta` em `não`, e diga qual rótulo ficou. Com `sugerir`, sem permissão ou sem rótulo que sirva, sugira o rótulo, o mais próximo ou um novo, e pergunte. A proposta de merge espera o rótulo.

Leia a descrição do PR por inteiro, o corpo e não só o título: ela diz o escopo, o que ficou fora, o que está simulado ou atrás de uma chave de funcionalidade e como testar.
Registre na ficha que a descrição foi lida, para quem revisa poder dizer isso com verdade.
Descrição vazia ou genérica entra na ficha como vazia, com a pergunta aberta para o autor.

Liste os checks pelo nome, com o resultado de cada um: passou, falhou ou pendente.
Leia a lista inteira com `gh pr checks`, não a contagem de um resumo, como a do aplicativo, que pode deixar de fora um check que ainda não começou.
Não conclua sobre um check pendente: diga qual está rodando.
Quando a pessoa avisa que um check está rodando, leia a lista de novo antes de responder.

### Passo 2

Leia as convenções do repositório do PR:

- as instruções do repositório e as seções que elas citam para PR, branch e revisão;
- as habilidades do próprio repositório, em qualquer pasta de agentes, e o template de PR; quando a revisão ou o ajuste vai rodar código, chame `levantar-ambiente-do-repositorio`;
- o arquivo de contexto do projeto para esse repositório, se as instruções do projeto o citarem;
- o `Contexto privado por repositório`, se existir: a parte técnica calibra o que vira achado, a sensível calibra a postura com a pessoa, e o status combinado evita revisar o que ficou combinado não revisar. É conteúdo privado, como no Passo 4: nada da parte sensível aparece em texto publicado, e o texto nunca diz que o documento existe.

Liste a pasta `.github` antes de concluir que o repositório não tem convenções.

### Passo 3

Leia tudo o que já foi dito no PR, de qualquer pessoa e de qualquer bot, inclusive o seu: as threads de revisão com o estado de cada uma (resolvida, desatualizada), as respostas, o corpo de cada revisão e os comentários gerais. Para cada ponto, diga quem falou por último, se o autor respondeu e se ainda está aberto.
Confira sempre se cada thread de revisão está resolvida, também no PR já mesclado, e diga quantas seguem abertas e onde. Sem essa leitura, não diga que o PR está sem pendência.

Abra cada comentário de outra pessoa, inclusive a resposta dentro de uma thread, e leia quem disse o quê. Contar os comentários sem abrir não basta.
O que já foi dito não se repete. Se alguém levantou o mesmo ponto e ele está aberto, quem chamou responde na thread dele.

Quando a resposta do autor sustenta a decisão com um caso real de produção, como uma página de produto, uma tela ou um número, abra esse caso em produção, no navegador, antes de entregar a ficha, e diga o que viu.
Sem link, procure o caso pelo nome no próprio site.
Se não achar, a ficha diz que não achou e onde procurou, e pede o link ao autor.
A ficha nunca dá o argumento por válido nem por falso sem ter visto o caso.

### Passo 4

Procure a chave do card no título, no corpo e no nome da branch, e os links de conversa no PR e no card. Leia o card pelas `Fontes do card`: descrição, critérios, cards irmãos e decisões registradas. Leia as conversas citadas pelas `Fontes de conversa`.
Procure também onde o autor pediu a revisão, nas `Fontes de conversa`, leia a thread inteira e ponha o link dela na ficha. Sem achar, a ficha diz que não achou e onde procurou.
Procure nos registros de reunião pelo nome do repositório e pelo tema, pelas `Fontes de registro de reunião`, e leia o registro inteiro quando achar.

Marque cada fonte como pública ou privada. Conteúdo de conversa privada, de mensagem direta e de registro de reunião só calibra o que quem chamou pergunta. Nunca vai citado nem parafraseado em texto publicado.

Com `Buscar o refinamento técnico` em `sim`, procure o refinamento técnico do trabalho nesta ordem, parando no primeiro lugar que tiver o que serve:

1. O próprio card: descrição, comentários e links. Uma ata, um registro de reunião de refinamento ou uma seção de referência técnica entra aqui. Abra e leia cada link inteiro.
2. Os cards ligados, pelas `Fontes do card`: o card pai ou o épico, os cards irmãos do mesmo pai e os cards do mesmo tema, achados pelo nome do componente, do repositório ou da área. Leia os comentários e os links deles do mesmo jeito.
3. Os registros de reunião, pelas `Fontes de registro de reunião`, por reunião de refinamento que citou o repositório, o componente ou a chave do card, inclusive a de um card irmão.

Registre na ficha uma seção "Refinamento técnico": onde achou, o que ficou decidido, o que ficou em aberto e a restrição que vale para o PR. Marque cada fonte como pública ou privada. O que veio do card e de uma página compartilhada é público e pode ser citado pelo link. Um registro de reunião é privado, como acima.

Se nenhum dos três tiver refinamento, diga isso na ficha e siga o `Criar o registro de refinamento que falta`: com `não`, só diga. Com `perguntar`, pergunte a quem chamou se houve um refinamento a registrar. Com `sim`, ou com a resposta sim, chame `definir-registro-de-reuniao` com o que a pessoa trouxer. Não invente decisão nem conteúdo: sem material, o registro não é criado.

Se uma fonte citada não abrir, diga qual e continue. Não invente o contexto que não achou.

### Passo 5

Escreva, só para quem chamou, uma frase: qual problema este PR resolve e para quem, entre quem usa o produto, o time que consome o código e quem o mantém. Depois confronte o PR com ela, sem olhar linha a linha:

- o PR resolve esse problema?
- existe um caminho mais simples?
- ele promete mais ou menos do que entrega?

Pendências declaradas, decisões abertas com outras equipes e divergências com o combinado entram na ficha. Sem contexto para montar a frase, registre uma pergunta aberta para o autor.

### Passo 6

Procure o que existe além do diff, antes de quem chamou concluir:

- PRs abertos do mesmo autor ou do mesmo tema, e os arquivos que eles têm em comum com este;
- implementações parecidas no repositório, procurando pelo nome do componente ou da função;
- PRs abertos parecidos e trabalho parecido já feito nos `Repositórios vizinhos`.

Cite cada achado pelo endereço do PR ou do arquivo. Quando dois PRs criam o mesmo arquivo, diga isso, porque um deles dará conflito ao entrar.

### Passo 7

Entregue a ficha, com uma seção por passo: estado, checks e a descrição lida, convenções, comentários existentes, card e conversas com a visibilidade de cada fonte, a frase de propósito com as três perguntas, o refinamento técnico quando a busca está ligada, e o que existe além do diff. Em cada seção que não achou nada, escreva "Não achei".

Comece pelo que muda o que quem chamou vai fazer. O rótulo aplicado ou sugerido no Passo 1 vem antes de qualquer proposta de merge. A ficha não opina sobre o diff nem escreve texto para publicar.

### Passo 8

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Convenções que parecem não existir

Se você concluir que o repositório não tem convenções porque não achou um arquivo de instruções, passa uma revisão sem as regras que ele tem em outra pasta.

1. Liste a pasta `.github` e as pastas de habilidades.
2. Leia o template de PR.
3. Só então diga que não achou.

### Só o diff

Se você ler só o diff, perde as pendências, as decisões abertas e o trabalho parecido que estão fora dele.

1. Leia o card e as conversas ligados.
2. Escreva a frase de propósito.
3. Procure PRs parecidos antes de entregar.

### Conteúdo privado na ficha pública

Se você misturar conversa privada com pública sem marcar, quem chama cita o que não podia.

1. Marque a visibilidade de cada fonte.
2. Deixe o conteúdo privado só como calibragem.

### Número trocado

Se você levantar o contexto do item que a pessoa colou sem conferir o assunto, a ficha sai de um item que não era o que ela pedia.

1. Compare o título e a descrição do item com o assunto descrito.
2. Se não têm a ver, busque as permutações dos dígitos antes de perguntar.
3. Diga na primeira frase que o número veio trocado e qual você usou, ou mostre as candidatas e pergunte.

### Merge proposto sem rótulo

Se você propuser o merge de um PR sem rótulo, ele entra na base sem a classificação que as notas da release e os filtros usam.

1. Escolha o rótulo pelo tipo da mudança.
2. Aplique por `rotular-item` ou sugira um, conforme `Rótulo do PR sem rótulo`.
3. Só então proponha o merge.

### Comentários que ficaram de fora

Se você ler só as threads de revisão, perde o resumo que um bot publica no corpo da revisão e os comentários gerais.

1. Leia as threads, os corpos das revisões e os comentários gerais.
2. Inclua o que você mesmo disse antes.

### Argumento de produção aceito sem ver

Se você repetir na ficha que "em produção já é assim" porque o autor disse, quem revisa responde ou aprova em cima de um dado que ninguém viu.

1. Abra o caso em produção, no navegador, antes de entregar a ficha.
2. Sem link e sem achar o caso pela busca do site, diga isso e peça o link ao autor.
3. Só então a ficha diz se o argumento se confirma.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Levante o contexto do PR da Ana que adiciona a exportação de relatórios

O PR está aberto, pronto para revisão, com um check pendente. Ele cita o card de exportação, que pede manter as colunas atuais. Há uma thread aberta do Caio sobre a mensagem de erro e uma resposta da Ana, que ainda não foi resolvida. O propósito é permitir que quem administra exporte o relatório sem pedir ao time. O PR cobre isso, mas também muda o formato da data, que o card não cita. Outro PR aberto da Ana cria o mesmo arquivo de utilidades.

### Levante o contexto do meu PR antes de eu ajustar

O PR é seu e está aberto. Há quatro comentários: dois de pessoas, um de bot, um geral. Dois estão abertos. O card pede mais um critério que o PR ainda não cumpre. Os checks passaram.

### Levante o contexto do PR 258, que a Ana abriu para exportar relatórios

O PR 258 é de outro assunto. Busquei o 285, o 528, o 582, o 825 e o 852, e só o 825 trata da exportação de relatórios. A ficha abre dizendo que o número veio trocado e que o contexto é do PR 825.

### Levante o contexto do PR em que a Ana diz que a lista já quebra em produção

Na thread, a Ana sustenta a decisão com uma página de produto de produção, sem link. Busquei o produto pelo nome no site e não achei. A ficha diz onde procurei e pede o link, sem dar o argumento por válido nem por falso.

## Casos-limite

- O PR não cita card nem conversa: entregue a ficha com "Não achei" e peça o card, se faltar.
- O PR é seu: o roteiro é o mesmo. Aponte o que está aberto para você tratar.
- O PR é um rascunho: diga isso na primeira linha.
- O repositório está fora dos `Repositórios vizinhos`: procure só no próprio repositório.
- A fonte exige acesso que você não tem: diga qual fonte não abriu e siga.
- O PR está sem rótulo e nenhum do repositório serve: sugira o mais próximo ou um novo e pergunte antes de propor o merge. Não crie o rótulo sem a resposta.
- O PR já tem rótulo: não troque nem acrescente.
- Mais de uma permutação trata do assunto, ou nenhuma: mostre as candidatas com o título e pergunte. Não escolha.
- O autor cita um caso de produção sem link e a busca do site não o acha: a ficha diz onde procurou e pede o link, sem confirmar nem contestar o argumento.

## Pegadinhas

- A chave do card pode estar só no nome da branch.
- O resumo que um bot publica fica no corpo da revisão, não numa thread.
- Uma thread resolvida pode ter a última fala de quem revisou, sem resposta do autor.
- Um check pendente não é um check que falhou.
- Dois PRs que criam o mesmo arquivo a partir da mesma base conflitam no segundo a entrar.
- O mesmo assunto pode estar numa conversa pública e numa privada. Cite só a pública.
- O número parece certo porque o item existe. Um item existente de outro assunto é o sinal de que os dígitos podem estar trocados.
- Um PR de bot, como o que configura uma ferramenta de dependências, costuma vir sem tipo no título e sem rótulo. O tipo segue o que a mudança faz.
- "Em produção já é assim" parece um fato do PR. É a palavra do autor até alguém abrir o caso.

## Scripts disponíveis

- `gh label list --repo <repositório>`: rótulos do Passo 1.
- A aplicação do rótulo usa os comandos de `rotular-item`.

1. Leia os rótulos para escolher ou sugerir, e aplique por `rotular-item` quando o Passo 1 manda.
