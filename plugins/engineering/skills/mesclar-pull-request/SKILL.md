---
name: mesclar-pull-request
description: Mescla um pull request aberto na branch base e faz o que vem depois do merge, inclusive quando a pessoa avisa que mesclou. Usada quando a pessoa pede para mesclar, colocar na main ou diz que um PR foi mesclado, mesmo sem dizer merge. Não serve para fechar sem merge, abrir ou atualizar o PR nem para responder a revisão.
metadata:
  author: jimmyandrade
  version: "0.8.0"
  related:
    - atender-revisao-de-pull-request
    - atualizar-branch-do-pull-request
    - comunicar-novidade-do-produto
    - criar-pull-request
    - definir-issue-do-github
    - enviar-mensagem-no-slack
    - evoluir-habilidade
    - fatiar-pull-request
    - fechar-pull-request
    - limpar-copias-de-trabalho
    - sincronizar-status-da-tarefa
---

# Mesclar pull request

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. `Repositório` vem do remoto `origin` quando as instruções não dizem.

```yaml
"Repositório": ""
"Tipo de merge": "squash"
"Exigir CI verde": "sim"
# `Exigir aprovação de outra pessoa`: `nunca`, `só sem terminal` ou `sempre`.
"Exigir aprovação de outra pessoa": "só sem terminal"
"Comunicar novidade após o merge": "sim"
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `messages` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Leia o estado do PR agora: aberto, mesclado ou fechado, rascunho ou pronto.
Se a pessoa avisou que mesclou, confirme o estado MERGED e o hash e vá para o Passo 3.
Se ele já foi mesclado sem aviso, diga isso e vá para o Passo 3.
Fechado sem merge: diga isso e pare.
Pedido para fechar sem merge: siga `fechar-pull-request`.

### Passo 2

Mescle só com pedido explícito, como "mescla", "coloca na main" ou "pode mesclar".
Abrir o PR, "faça o PR" e "sobe isso" não pedem merge.

Antes de oferecer o merge, como próximo passo ou numa pergunta, leia os checks do PR. Com check falhando, não ofereça o merge: diga qual falha e por quê, pelo log, e pergunte se a pessoa quer seguir mesmo assim ou corrigir antes.

Ao oferecer o merge, o texto da resposta traz antes o link do PR em questão, `[#123](url)`, porque o quadro do próximo passo não abre link.
O botão ou a resposta sugerida que avisa o merge cita o número do PR, como "Mesclei o 123": sem o número, a pessoa não sabe qual PR mesclar.

```mermaid
flowchart LR
  A{Pedido de merge?} -->|não| B[Dê o link e pare]
  A -->|sim| M{Sem terminal e PR aberto neste pedido?}
  M -->|sim| B
  M -->|não| N{Aprovação exigida e ausente?}
  N -->|sim| P[Diga quem precisa aprovar e pare]
  N -->|não| C{Comentário pendente?}
  C -->|sim| D[atender-revisao-de-pull-request]
  D --> C
  C -->|não| E{Checks}
  E -->|falhando ou pendentes, com Exigir CI verde| F[Diga quais e pare]
  E -->|verdes, ou sem Exigir CI verde| G[Merge com Tipo de merge e delete-branch]
  G -->|negado pelo modo automático| H[Dê o comando e pare]
  G -->|ok| I[Passo 3]
```

A aprovação de `Exigir aprovação de outra pessoa` é de outra pessoa no PR: check verde não conta, e ser dona do repositório não dispensa.
Comentário pendente é thread de revisão sem resolver, revisão que pede mudança ou comentário da conversa sem resposta, de pessoa ou de bot. Aviso de bot que só informa, como link de preview, não conta. Thread que espera decisão da pessoa segura o merge até ela decidir.
Leia os checks uma vez. Pendentes: diga quais faltam e pare, sem esperar em loop. Com `Exigir CI verde` em `não`, mescle e diga quais não passaram.

Check parado na fila espera vaga de runner, e a fila anda por ordem de chegada. Leia a fila do repositório, diga quantas execuções estão na frente e confira o commit de cada execução da branch: o mesmo commit pode já ter uma execução concluída. Execução de um commit que a mesma branch já substituiu só ocupa vaga: proponha cancelar essas, com o comando pronto, e nunca a de outra branch.

Fechar e reabrir o PR não adianta: cria execuções novas no fim da fila, e os checks do PR passam a mostrar essas, mesmo com o commit já aprovado numa execução anterior.
Se o modo automático negar o merge, não tente de outro jeito: nada de auto-merge, API ou outra ferramenta. Entregue o comando pronto e diga que a decisão é da pessoa.

### Passo 3

Depois do merge, feito aqui ou avisado pela pessoa, faça tudo isto na mesma resposta, antes de responder:

- [ ] Confirme o estado MERGED e o hash do commit na base.
- [ ] Compare o último commit mesclado, o `headRefOid`, com a ponta da branch local e da remota. Commit que chegou depois do merge ficou de fora: leve-o num PR novo, a partir da base, e diga isso na resposta.
- [ ] Leia os comentários de revisão que ninguém tratou: thread sem resolver, comentário da conversa sem resposta e revisão pendente, que só aparece para quem a escreveu e não segura o merge. Elogio e aviso que só informa não contam.
- [ ] Procure as tarefas ligadas ao PR: as issues que ele fecha, a chave do card no título ou na branch, e as tarefas que citam o PR.
- [ ] Para cada tarefa achada, siga `sincronizar-status-da-tarefa`.
- [ ] Se não achar nenhuma, escreva na resposta que o PR não tem tarefa ligada e onde você procurou. A pessoa decide se liga uma tarefa ou se o PR não precisa de uma.
- [ ] Se o projeto sincroniza o repositório com outra ferramenta, como as páginas de habilidade no Notion, confira a sincronização. Leia os gatilhos do workflow, como `paths`, e as execuções de todos os workflows no commit mesclado antes de esperar. Mudança fora dos gatilhos não sincroniza: diga isso. Execução concluída: diga o resultado. Em andamento: espere como as instruções do projeto mandam. Execução que o `gh` não mostra: confira pelo navegador.
- [ ] Se alguém espera a mudança para testar, como quem pediu a validação, o aviso do merge vai na conversa do pedido, por `enviar-mensagem-no-slack`, com o link da execução do deploy no ambiente de teste. Quem recebe acompanha o deploy sem perguntar. Sem deploy disparado, o aviso diz isso.
  O link é o da execução, como `/actions/runs/<id>`, nunca o do PR, e fica no texto que nomeia o deploy. O número do PR no mesmo aviso fica sem link ou com o link do PR, para não parecer que é o deploy. O rascunho mostrado à pessoa traz o endereço de cada link, para ela conferir antes do sim.
- [ ] Com `Comunicar novidade após o merge` em `sim`, siga `comunicar-novidade-do-produto` para o PR.
- [ ] Siga `limpar-copias-de-trabalho` para a cópia de trabalho e a branch local do PR, com a conferência de cada espaço de trabalho, inclusive a branch remota, na mesma resposta.
- [ ] Liste o que ficou pendente do mesmo trabalho: o que a conversa deixou para depois, o que a limpeza não tocou, como commit local que nunca subiu, e o passo que o merge liberou. Cada item vai pelo nome exato, com quem faz. Antes de listar, confira na fonte se ele ainda existe. Sem pendência, diga isso.
- [ ] Termine a resposta sugerindo o próximo passo, tirado dessa lista: o item que destrava mais coisa ou que o merge acabou de liberar, com quem faz. A decisão que cabe à pessoa vai como pergunta.

A tarefa do PR nunca fica no status de antes do merge.

O comentário sem tratamento depende de quem abriu o PR.
A pessoa é o login do `gh`.
PR da pessoa: abra um PR novo a partir da base com os ajustes, sem perguntar. Classifique e aplique cada sugestão por `atender-revisao-de-pull-request`, abra por `criar-pull-request` e cite o PR mesclado.
PR de outra pessoa: para cada comentário, a pessoa escolhe uma ação só: resolver a thread, responder perguntando o que foi feito, abrir uma issue com o que ficou de fora por `definir-issue-do-github` ou abrir um PR que cubra o que faltou.
Pergunte pela tela de perguntas do cliente, como a do Claude ou a do Cursor: uma pergunta por comentário, com as quatro ações como opções de escolha única.
Sem essa tela, mande uma lista numerada dos comentários, com as quatro ações, e peça a escolha de cada um.
Espere a resposta antes de agir.

### Passo 4

Se perguntarem "já mesclou?" ou o que vai acontecer com o PR, como "vai corrigir, fechar ou manter?", responda primeiro sim ou não, ou qual das opções, e depois o que falta.
Abra a resposta com uma frase que traz o link do PR, `[#123](url)`, e diz o estado dele (aberto, em rascunho, fechado ou mesclado), o que já foi feito nele, o que falta e quem faz o próximo passo. Outro PR ou outro assunto não entra nessa resposta: vai em outra mensagem.
Depois da frase, diga o hash, o estado de cada item do Passo 3 e, se houver, quem precisa aprovar ou mesclar.
Cada PR, issue e commit citado vai como link clicável em markdown.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Oferta de merge sem o PR

Se você oferecer o merge só com um botão ou uma resposta sugerida, como "Mesclei o PR", a pessoa não vê qual PR mesclar e precisa pedir o link.

1. Ponha no texto, antes do quadro do próximo passo, o link do PR em questão.
2. Cite o número no botão ou na resposta sugerida, como "Mesclei o 123".
3. Com mais de um PR a mesclar, um link e um número por PR, na ordem de dependência.

### Merge negado

Se você repetir o merge por outro caminho depois que o modo automático negou, está contornando a decisão.

1. Pare.
2. Entregue o comando de merge pronto.
3. Diga que a pessoa pode mesclar pelo botão do PR ou liberar o comando nas permissões.

### Aviso de merge tratado como informação

Se você só agradece quando a pessoa diz que mesclou, a tarefa fica no status de antes e a cópia de trabalho sobra.

1. Confirme o estado MERGED.
2. Faça o checklist do Passo 3 inteiro na mesma resposta.

### Merge e limpeza sem as pendências

Se você só confirmar o merge e a limpeza, ou só listar o que falta sem sugerir o próximo passo, a pessoa precisa perguntar o que fazer agora.

1. Feche a resposta com a lista de pendências do Passo 3, item por nome.
2. Sugira o próximo passo a partir da lista, e não só a liste.
3. Confira cada uma na fonte antes de repetir.
4. Sem pendência, escreva que não há e que nada precisa de decisão.

### Merge com conversa aberta

Se você mesclar com thread sem resolver ou comentário sem resposta, a revisão se perde depois do merge.

1. Leia as threads e a conversa antes do merge.
2. Siga `atender-revisao-de-pull-request` e volte.
3. Thread que espera a pessoa segura o merge.

### Resposta que mistura o PR com outro assunto

Se você responder sobre o estado de um PR e trouxer na mesma mensagem o aviso de outro PR, a limpeza de uma cópia ou uma pergunta sobre outra coisa, a pessoa não entende se o PR vai ser corrigido, fechado ou mantido.

1. Abra com uma frase só: o estado do PR, o que foi feito nele, o que falta e quem faz o próximo passo.
2. Deixe o outro PR e o outro assunto para uma mensagem à parte.
3. Termine com uma só pergunta, sobre esse PR.

### Revisão esquecida no merge

Se você só limpar a cópia depois do merge, o comentário que ninguém tratou se perde, ainda mais o de uma revisão pendente.

1. Leia as threads, a conversa e as revisões pendentes do PR mesclado.
2. PR da pessoa: abra o PR dos ajustes a partir da base.
3. PR de outra pessoa: peça uma ação para cada comentário, pela tela de perguntas do cliente ou numa lista numerada.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Só coloca isso na main

O pedido autoriza o merge. Sem PR aberto, `criar-pull-request` abre antes. Sem comentário pendente e com checks verdes, mesclei com `Tipo de merge`, confirmei MERGED, sincronizei a issue ligada e limpei a cópia de trabalho.

### PR #42 mesclado

Confirmei MERGED e o hash. A issue ligada foi para concluído. Nenhum comunicado: a mudança não aparece para quem usa.

### PR #57 mesclado com revisão pendente

O PR mudava a mensagem de erro do CI para uma branch com o prefixo de um agente de código. A revisão pendente da pessoa, nunca enviada, pedia que a mensagem mandasse o agente conferir se as próprias instruções já tinham a regra antes de criá-la. O PR era dela: abri um PR novo a partir da base com a mensagem corrigida, citando o #57, além do resto do Passo 3.

### Vai corrigir, fechar ou manter o PR #65?

"[#65](url) está aberto, com o conflito resolvido e os checks rodando. Falta o merge, que é seu: nada mais muda nele." A resposta não cita outro PR.

## Casos-limite

- O PR está em rascunho: diga isso e pergunte se tira do rascunho antes. O merge não tira sozinho.
- Um PR da pilha está em rascunho: o merge da pilha só aceita PR aberto e fora do rascunho, então pergunte se tira antes.
- A pessoa pede para mesclar a base na branch: isso é `atualizar-branch-do-pull-request`, que usa rebase.
- O PR é de release, como o do Release Please: depois do merge, a tag sai pelo CI. Com a tag publicada, atualize o plugin instalado sem esperar pedido: atualize o marketplace, atualize o plugin e diga que a sessão precisa reiniciar para valer. Vale também para o plugin de um harness de negócio.
- Vários PRs ligados numa pilha do GitHub, como `fatiar-pull-request` monta: mescle a pilha com `gh stack merge`, que a funde de baixo para cima, tudo ou nada. O PR de release nunca está na pilha: mescle-o à parte, depois dos outros.
- Vários PRs sem pilha: mescle na ordem de dependência.
- Em vários PRs, o Passo 2 vale para cada PR até o escolhido, e o Passo 3, para cada PR que entrou.
- A sugestão já está na base, por outro PR: resolva a thread com o link desse PR e não abra outro.

## Pegadinhas

- O botão "Mesclei o PR" parece dizer tudo. Ele não abre link e não diz qual PR: o link vai no texto antes do quadro e o número vai no botão.
- Um PR de bot, como o de pin de dependência, parece pronto para mesclar. O check dele pode estar falhando: leia antes de oferecer o merge.
- Depois do squash, a branch local não aparece como mesclada. Só o estado do PR diz que o trabalho entrou.
- O merge feito pelo botão, ou avisado pela pessoa, pode deixar a branch remota. Só o `fetch --prune` diz se ela sumiu.
- `mergeStateStatus` `BLOCKED` com checks verdes costuma ser aprovação ou check exigido que ainda não rodou. Leia os dois antes de dizer por quê.
- O aviso "mesclado" parece encerrar o assunto. É o gatilho do Passo 3.
- O aviso de outro PR parece útil na mesma resposta. Quem perguntou pelo estado de um PR lê tudo como se fosse sobre ele: o outro PR vai em outra mensagem.
- Fechar e reabrir o PR parece pôr o check na frente da fila. Ele cria execuções novas no fim dela, e a execução anterior do mesmo commit, já concluída, deixa de aparecer nos checks.
- A sincronização parece começar depois do merge. Ela pode já ter terminado, ou nem disparar, quando você vai conferir. Leia o estado e os gatilhos antes de esperar.
- A hora de uma execução não diz o commit dela. Leia o `headSha` antes de chamar uma execução de antiga.
- Uma revisão pendente não aparece para mais ninguém e não segura o merge. Só quem a escreveu a vê, então leia as revisões com o `gh` da pessoa.
- `gh stack merge` parece perguntar até onde mesclar. Sem terminal interativo, ou com `--yes`, ele mescla sem perguntar a pilha inteira, ou até o PR dado, então passe sempre o número do PR.
- O merge da pilha parece apagar as branches como o `--delete-branch`. O comando não tem essa opção, então confira se as branches saíram.

## Scripts disponíveis

- Nenhum.

1. Estado: `gh pr view <número> --repo <Repositório> --json state,isDraft,mergeCommit,headRefOid,mergeStateStatus,reviewDecision,closingIssuesReferences`.
2. Threads, com os comentários da revisão pendente: `gh api graphql -f query='query{repository(owner:"<dono>",name:"<nome>"){pullRequest(number:<número>){reviewDecision reviewThreads(first:100){nodes{isResolved path line comments(first:20){nodes{author{login} body}}}}}}}'`.
3. Checks: `gh pr checks <número> --repo <Repositório>`.
4. Fila: `gh api 'repos/<Repositório>/actions/runs?status=queued' --jq '.total_count'` e `gh run list --repo <Repositório> --branch <branch> --status queued --json databaseId,headSha`. Execução substituída: `gh run cancel <id> --repo <Repositório>`.
5. Execuções do commit mesclado: `gh run list --repo <Repositório> --commit <hash> --json workflowName,status,conclusion`.
6. Merge: `gh pr merge <número> --repo <Repositório> --<Tipo de merge> --delete-branch`.
7. Autor, revisões e conversa: `gh pr view <número> --repo <Repositório> --json author,reviews,comments` e `gh api user --jq .login`.
8. Pilha: `gh stack merge <número do PR> --<Tipo de merge>`. O comando confere só se o PR está aberto e fora do rascunho, e o GitHub avalia as regras da branch na hora do merge.
