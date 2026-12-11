---
name: evoluir-habilidade
description: Muda uma skill ou as instruções do projeto a pedido ou pelo feedback de uma execução, como falha ou correção da pessoa, e abre o pull request no repositório de origem. Usada ao pedir uma regra nova, mesmo sem dizer evoluir, e ao fim de cada skill. Não serve para testar a skill, criar a primeira versão, ver se a descrição dispara, só revisar nem gravar no Notion.
metadata:
  author: jimmyandrade
  version: "0.38.1"
  related:
    - criar-commit
    - criar-habilidade
    - criar-pull-request
    - definir-arquivos-da-habilidade
    - definir-instrucoes-do-projeto
    - definir-vocabulario
    - descrever-habilidade-ou-schema
    - medir-habilidade
    - revisar-habilidade
    - testar-habilidade
  models:
    - skill-md
---

# Evoluir habilidade

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Tokens do corpo": 5000
# `Modo de aprendizado` é `não`, `perguntar` ou `sim`. `não` encerra. `perguntar` e `sim` gravam a lição e abrem o pull request, sem perguntar se a pessoa quer o commit. A abertura segue `Criar pull request ao terminar` de `criar-pull-request`.
"Modo de aprendizado": "perguntar"
"Pasta das habilidades": ".agents/skills"
# `Cópia de trabalho` é `Global` e cada skill pode sobrescrevê-lo. `worktree` edita num git worktree novo a partir da `main`, nunca no clone da pessoa.
"Cópia de trabalho": "worktree"
```
## Instruções

### Passo 1

```mermaid
flowchart LR
  Q{O pedido é?} -->|testar| T[testar-habilidade]
  Q -->|mudar uma regra| M[Edite já e abra o pull request]
  T -->|resultado da execução| P[Passo 2]
```

Exija a skill, pelo nome ou pelo caminho. Antes de editar, confira de onde ela vem. O repositório não é uma entrada: a skill fica em `Pasta das habilidades`, no repositório de origem. A cópia que um projeto recebe pronta, por dependência ou plugin, não se edita: a próxima instalação apaga a alteração. Um pedido para testar uma skill segue `testar-habilidade`, que volta aqui com o resultado da execução.

Um pedido para acrescentar, tirar ou trocar uma regra também entra aqui e só exige a skill e a mudança. Edite já no repositório de origem, seguindo `Cópia de trabalho`. Suba `metadata.version` e atualize o que a mudança deixa desatualizado.

```mermaid
flowchart LR
  A{Mudança?} -->|vazia| V["0.0.x só título"]
  A -->|correção| P[patch]
  A -->|nova ou renomear| M[minor]
  A -->|breaking| B{3 evals validados?}
  B -->|sim| C["major zera minor e patch"]
  B -->|não| D["0.x sobe o 2º"]
```

Renomear uma skill não quebra, porque cada nome anterior entra em `metadata.aliases`, sem tirar os que já existiam, mesmo numa skill ainda não mesclada: o alias guarda o histórico, e a branch não é reescrita para esconder o nome antigo. A versão sobe como mudança nova, e o assunto do commit não leva `!`. Tirar um alias ou renomear sem manter o nome antigo quebra: siga o fluxo de breaking, com `!` e `BREAKING CHANGE:` com o nome antigo e o novo.

Antes de commitar o rename, procure o nome antigo em `FEATURES.md`, em `README.md` e nas `related` de toda skill, na branch da mudança e em cada branch de PR aberto que a carrega, como as camadas de uma pilha de PRs. O PR aberto que ainda o cita vai na resposta com o link, para a pessoa decidir como atualizá-lo.

Antes de cada commit e de cada push numa branch que já teve PR, inclusive a segunda lição do mesmo pedido, confira o estado do PR como o Passo 4 manda.

No mesmo turno, grave o commit e abra o pull request seguindo `criar-commit` e `criar-pull-request`. Não pergunte se a pessoa quer a lição em um commit. `Criar pull request ao terminar` decide a abertura: `rascunho` abre em rascunho, `sim` abre pronto, `não` não publica e a resposta diz o nome da branch.

Depois, proponha um caso real, de um pedido ou registro da pessoa, nunca montado com um título de sessão ou dado visto de passagem. Sem caso real, peça um. Sem execução, a mudança não conta como validada.

Um feedback sobre o comportamento do agente também entra aqui. O alvo é a skill da tarefa em que o comportamento aconteceu, como a que redige a mensagem ou a que publica a resposta. As instruções do projeto não recebem regra nova, nem a de toda tarefa (ADR 0029): sem skill que a cubra, crie uma com `criar-habilidade`. Nelas muda só o valor de um parâmetro, seguindo `definir-instrucoes-do-projeto`, e `metadata.version` sobe.

### Passo 2

A skill é um documento vivo. A iteração parte do feedback. Resultado inconsistente, falha de chamada e correção da pessoa: melhore a instrução e acrescente o tratamento do erro.

Antes de editar, confira de onde a skill vem e leia a skill inteira, as `related` e os parâmetros. Leia o modelo de saída `skill-md` quando for gerar a saída. A cópia instalada por dependência ou plugin não se edita.

A frase nova não contradiz nenhuma: quando a regra muda, reescreva a frase que já existe e cada repetição dela em `Problemas comuns`, `Exemplos de entrada e saída`, `Casos-limite` e `Pegadinhas`. Não acrescente exceção noutro lugar.

Valor que muda de um projeto para outro, como pasta ou caminho, vira parâmetro; o passo cita a chave. O nome de uma lista ou de uma propriedade não é padrão do core: a skill fala de conceitos e lê os nomes no mapeamento de dados do projeto. Onde a ferramenta não lê o mapeamento, como o Notion, o harness de negócio define o parâmetro nas próprias instruções, e a skill do core não escreve um nome padrão. Sem o nome no mapeamento nem no parâmetro, a skill para e pede. A explicação do parâmetro fica nos comentários YAML acima da chave, nunca no texto do passo.

Fato do negócio, como uma data, a situação de uma conta ou o que aconteceu num caso, não vira regra nem parâmetro: fica no data source, e o passo manda consultá-lo. O fato entra no máximo como exemplo, como `criar-habilidade` manda. A regra que o caso ensina é o que entra no passo, como alerta ou pergunta à pessoa.

Decisão sobre palavra, como usar um termo ou outro, ou como escrever uma frase, não entra na skill nem num parâmetro: vai para o vocabulário, por `definir-vocabulario`.

Subdisparo e sobredisparo vão para `descrever-habilidade-ou-schema`.

O resultado de `testar-habilidade` edita a skill validada no repositório de origem, na mesma conversa do teste. Sem essa edição, o teste não vale. Incorpore todos os resultados, não só as falhas. A edição vem do que a execução mostrou.

Pergunte o que gerou falso positivo, o que passou despercebido e o que pode sair. Se a execução já mostrou a resposta, edite com ela. Quando a pessoa responder o que ainda faltava, edite de novo na mesma conversa.

Leia o registro da execução, não só o resultado final. Se o agente gasta tempo em etapa improdutiva, a instrução está vaga, não se aplica à tarefa, ou oferece opções sem escolha padrão.

Se o próximo trecho deixar o corpo sem folga abaixo de `Tokens do corpo`, veja antes se ele é a forma de uma saída, como a estrutura de um arquivo: a forma vira um modelo de saída citado pelo nome, sem skill nova. O que não é forma vira outra habilidade, com a responsabilidade separada antes de escrever. Antes de mover para um modelo ou separar, mostre por que, para onde vai cada trecho e o nome de cada modelo ou habilidade, e espere a escolha da pessoa.

Antes de commitar, rode a checagem que o lefthook roda no pre-commit. Sem `.git/hooks/pre-commit`, rode `.agents/scripts/check-skill/run-check.sh`. Falha, ou corpo no limite, barra o commit e o push. Não diga que está pronto. O tamanho e o profiling seguem `medir-habilidade`.

Checagem que não roda no ambiente, como por bloqueio de rede, não reprova a skill: rode-a numa sessão no computador da pessoa, com o repositório de origem. A mudança não fica só num arquivo de patch, porque o destino dela é o pull request. Quando ela chega a um pull request, apague o arquivo de patch que ficou para trás e ofereça apagar a branch duplicada.

Antes de commitar, releia as linhas que a edição acrescentou. Cada parágrafo trata de um tema, e só as frases que fazem sentido juntas ficam na mesma linha, como o modelo de saída `skill-md` manda. Um tema novo é um parágrafo novo, nunca emendado num parágrafo que já existe. Um bloco de várias frases em uma linha é refeito antes do commit, sem tirar nenhuma regra.

### Passo 3

Sempre que a skill for executada, compare os rastros do agente entre os casos. Se ele reinventar sozinho a mesma lógica em cada execução, como gerar um gráfico, analisar um formato ou validar a saída, avise a pessoa.
Script escrito na hora para uma execução não morre com a sessão: teste-o uma vez, grave-o no mesmo turno em `scripts/` quando só esta skill usa, ou em `.agents/scripts/<nome>/` quando várias usam, liste-o em `Scripts disponíveis` da skill e passe a chamá-lo. A resposta diz onde ele ficou. A lógica deixa de ser reescrita a cada execução, e o token de montar o script não se gasta de novo. O script que valida as próprias skills é o caso global: a checagem roda igual, em vez de o agente rederivar as regras.

Script que quebra, escrito na hora ou já salvo, não se corrige só para a sessão: evolua o script no repositório de origem, para ele cobrir o caso que quebrou e mais de uma situação, e suba a versão da skill. A resposta diz por que ele quebrou e que agora cobre também esse caso, como "o script quebrou com arquivo fora de ordem; evoluí o script e ele também reordena".

Um passo no navegador que roda como código na página vira script salvo já na primeira execução, e cada execução o evolui: a falha vira caso tratado, e o sucesso que pediu passo extra vira o caminho direto.

O nome e o lugar do script, desde a proposta, seguem `definir-arquivos-da-habilidade`, inclusive o `Idioma do nome dos scripts`.

### Passo 4

Quando outra habilidade chega aqui ao terminar, siga `Modo de aprendizado`. Com `não`, encerre. Com `perguntar` ou `sim`, grave cada lição como um commit numa branch com nome em inglês e siga `criar-pull-request`. Não pergunte se a pessoa quer a lição em um commit.

Antes de gravar numa branch que já teve PR, confira o estado dele no GitHub. Aberto, a lição entra nessa branch. Mesclado ou fechado, a lição vai numa branch nova a partir da base atualizada, com PR próprio, e a descrição do PR mesclado não muda.

`Criar pull request ao terminar` decide a abertura: `rascunho` abre em rascunho, `sim` abre pronto, `não` não publica. O comando já leva a pessoa atribuída e o rótulo. Com `rascunho`, tire do rascunho quando a pessoa encerrar a sequência.

Depois do push, uma vez, confira o título e a descrição. Várias lições no mesmo push não repetem a conferência.

## Problemas comuns

### Pergunta antes do pull request

Se você perguntar se a pessoa quer a lição em um commit, o pull request não existe e a resposta não tem link.

1. Grave a lição e siga `criar-pull-request`.
2. Não pergunte.
3. `Criar pull request ao terminar` em `rascunho` abre em rascunho. Em `sim`, abre pronto. Em `não`, não publique e diga o nome da branch.

### Lição na branch mesclada

Se você gravar a lição na branch de um PR que já foi mesclado, o commit não chega à base e a descrição do PR passa a contar o que não entrou.

1. Antes do commit e antes de cada push, confira o estado do PR da branch no GitHub, também quando a lição chega por pedido direto.
2. Mesclado ou fechado: crie uma branch nova a partir da base atualizada e abra outro PR, com o link do anterior.
3. Não edite a descrição do PR mesclado para incluir a lição nova.

### Conferência a cada lição

Se você conferir o título e a descrição a cada lição, a conferência se repete no mesmo push.

1. Grave as lições e envie a branch.
2. Depois do push, uma vez, confira o título e a descrição, como `criar-pull-request` manda.

### Skill publicada acima do limite

Se você disser que a edição está pronta sem a checagem, o pull request sobe com o corpo acima de `Tokens do corpo`.

1. Rode a checagem antes do commit.
2. Acima do limite, mova a forma para um modelo de saída ou separe a responsabilidade, como o Passo 2 manda. Não enxugue regra que a pessoa pediu para ficar.
3. Não faça push e não diga que está pronto.

### Falha de execução anotada

Se você vir resultado inconsistente, falha de chamada ou correção da pessoa, e só anotar, a próxima execução repete o erro.

1. Melhore a instrução.
2. Acrescente o tratamento do erro.
3. Subdisparo e sobredisparo vão para `descrever-habilidade-ou-schema`.

### Patch deixado para trás

Se você guardar a mudança num arquivo de patch e não abrir o pull request, ou deixar o arquivo depois que a mudança entrou num pull request, a pessoa acha que ainda falta publicar algo.

1. Checagem que não roda no ambiente: rode-a no computador da pessoa e abra o pull request.
2. Mudança já num pull request: apague o arquivo de patch.
3. Branch duplicada: ofereça apagá-la.

### Repositório pedido à pessoa

Se você pedir o repositório numa cópia, sincronizada ou instalada por dependência ou plugin, a pessoa responde o que a skill já diz e a mudança não sai.

1. Confira as conexões e a pasta de trabalho antes de dizer que falta acesso. Uma chamada que falhou não prova falta de acesso.
2. Sem o repositório de origem nem uma conexão que escreva nele, entregue a mudança pronta: a skill, o passo e o texto novo. A cópia instalada não é esse repositório.
3. Diga que a gravação acontece numa sessão com o repositório de origem, no Claude, no Cursor ou em outro harness, e que essa sessão segue `criar-commit` e `criar-pull-request`.

### Regra contraditória

Se você acrescentar uma frase sem ler o resto da skill, ela pode mandar o oposto de outra, e o agente escolhe uma das duas.

1. Confira de onde a skill vem e leia a skill inteira, as `related` e os parâmetros antes de editar. A cópia instalada por dependência ou plugin não se edita.
2. Reescreva a frase que já existe e cada repetição dela. Não acrescente exceção noutro lugar.
3. Valor que muda de um projeto para outro vira parâmetro. O passo cita a chave. Fato do negócio fica no data source, e o passo manda consultá-lo.

### Feedback de comportamento nas instruções do projeto

Se você gravar nas instruções do projeto a regra de uma tarefa que uma skill cobre, o agente que executa a skill não a lê, e a regra repete o erro que o feedback queria evitar.

1. Ache a skill da tarefa em que o comportamento aconteceu, mesmo quando o pedido nasce numa conversa sobre outra coisa.
2. Edite essa skill. Valor que muda de um projeto para outro vira parâmetro dela.
3. As instruções do projeto não recebem regra nova. Sem skill que cubra a regra, crie uma com `criar-habilidade`.

### Rename sem o nome antigo

Se você renomear o `name` e não gravar o nome antigo em `metadata.aliases`, quem chama a skill pelo nome antigo perde o acesso sem aviso.

1. Grave cada nome anterior em `metadata.aliases` e mantenha os que já existiam.
2. Suba a versão como mudança nova, sem `!` no assunto.
3. Se o nome antigo não puder ficar, trate como breaking: suba o major e zere minor e patch, ou o segundo número em `0.x`, ponha `!` depois do tipo e comece o rodapé com `BREAKING CHANGE:`, citando o nome antigo e o novo.
4. Procure o nome antigo nos arquivos e nos PRs abertos, como o Passo 1 manda. Um `FEATURES.md` de outra branch que ainda o cita faz a pessoa achar que o rename ficou pela metade.

### Feedback sem edição

Se você só anotar o teste, ou só anotar o que a pessoa respondeu, e não editar a skill validada, a próxima execução repete o mesmo resultado.

1. Edite a skill validada no repositório de origem, na mesma conversa do teste.
2. Se a pessoa responder o que ainda faltava, edite de novo.
3. Suba a versão.

### Lógica reinventada

Se você deixar o agente reescrever a mesma lógica em cada caso, a saída muda sem mudança na tarefa, e cada execução gasta token de novo.

1. Compare os rastros entre os casos.
2. Grave o script em `scripts/`, ou em `.agents/scripts/<nome>/` se várias skills usam, com o nome e o lugar que `definir-arquivos-da-habilidade` manda, e diga à pessoa onde ficou.
3. Teste o script uma vez e passe a chamá-lo.

### Script consertado só na sessão

Se você corrigir um script que quebrou só na cópia da sessão, a próxima execução quebra do mesmo jeito, e a lógica de consertar se gasta de novo.

1. Evolua o script no repositório de origem, para cobrir o caso que quebrou e outros parecidos.
2. Suba a versão da skill que o chama.
3. Diga por que ele quebrou e que agora cobre também esse caso.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### corrija-se pra sempre abrir o PR sem perguntar se eu quero a lição em um commit

A skill mudou no repositório de origem e o pull request saiu no mesmo turno, em rascunho, porque `Criar pull request ao terminar` estava em `rascunho`. A resposta trouxe o link e propôs um caso real para validar.

## Casos-limite

- O pedido não traz nome nem caminho da skill: pare e peça.
- A mesma lógica aparece numa execução só: não proponha script, salvo o código que roda na página do navegador.
- A pessoa recusa o script: a lógica fica na instrução.
- O script já existe: chame o script em vez de reescrever a lógica. Se ele quebrar, evolua-o, como o Passo 3 manda.
- O pedido é testar a skill: use `testar-habilidade`. O resultado volta aqui e edita a skill validada no repositório de origem, na mesma conversa.
- O pedido é saber se um prompt dispara a skill: use `descrever-habilidade-ou-schema`.
- O pedido é só revisar, sem executar: use `revisar-habilidade`.
- O pedido muda uma regra, um passo, o formato do texto ou o diff: siga o Passo 1, sem perguntar se a pessoa quer o commit. Não grave Gherkin de passo, formato ou diff.
- O pedido chega por uma cópia, sincronizada ou instalada por dependência ou plugin: não edite a cópia. A escrita segue `criar-commit` e `criar-pull-request` no repositório de origem.
- A cópia não tem o repositório de origem nem conexão que escreva nele: não peça o repositório. Entregue a mudança pronta, por skill e passo, para a sessão com o repositório de origem.
- O pedido é só o tamanho ou o tempo: use `medir-habilidade`. Não edite a skill.
- Várias lições sobem no mesmo push: a conferência do título e da descrição é uma, depois do push.
- A branch da lição já tem PR mesclado ou fechado: a lição vai numa branch nova a partir da base, com PR próprio.

## Pegadinhas

- O nome de um script que você propõe parece livre, ou parece seguir o idioma da skill. Ele segue `definir-arquivos-da-habilidade`, que o quer em inglês mesmo numa skill em português.
- O push que diz "new branch" para uma branch que já existia mostra que o remoto foi apagado depois do merge. Pare, confira o PR e mova a lição para uma branch nova.
- Emendar a frase nova no fim do parágrafo parece o menor diff. Um tema novo num parágrafo que já existe vira bloco gigante, e o diff mostra o parágrafo inteiro.
- A data ou a situação contada pela pessoa parece um parâmetro. É fato do negócio: fica no data source, e a skill guarda só a regra.
- A skill parece pronta na primeira versão. Ela é um documento vivo. A iteração parte do feedback.
- Conferir a cada lição parece necessário. A conferência é uma vez, depois do push.
- O corpo cheio parece pedir uma skill nova. Quando o trecho é forma, como a estrutura de um arquivo, um modelo de saída resolve sem pesar no catálogo.
- Uma mudança pedida parece exigir execução antes. Ela entra direto. A validação vem depois, com um caso real.
- A mesma lógica reescrita em cada caso vira script salvo e listado na skill, no mesmo turno. Script de várias skills fica em `.agents/scripts/<nome>/`.
- Consertar o script na sessão parece resolver. O conserto que não volta ao repositório se refaz na próxima execução.
- Pedido feito numa cópia, sincronizada ou instalada por dependência ou plugin, parece permissão para gravá-la. A cópia é só leitura. A edição vai no repositório de origem. Siga `criar-commit`.
- Pedir o repositório parece o passo que falta. A skill fica em `Pasta das habilidades`, no repositório de origem. A cópia instalada não é esse repositório. Sem acesso, a mudança pronta é a entrega.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
