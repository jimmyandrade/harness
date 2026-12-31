---
name: definir-okr
description: Cria, revisa e atualiza os objetivos e os key results de uma área num ciclo, com métrica, valor-alvo, prazo e as ações de cada um. Usada quando uma área define, revisa ou fecha os OKRs, dá objetivo e meta a uma pop-up, prioriza quando tudo parece importante, ou começa e revisa a Sprint a partir deles. Não serve para cadastrar a tarefa nem priorizar itens sem OKR.
compatibility: Precisa de Python quando a execução é local.
metadata:
  author: jimmyandrade
  version: "0.6.0"
  related:
    - definir-link-rastreavel
    - definir-medicao-de-metrica
    - definir-tarefa
---

# Definir OKR

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Nome da área` é como o negócio chama a área dona dos objetivos, como `diretoria` ou `time`.
"Nome da área": "área"
# `Máximo de objetivos por área` vale para cada área dentro de um ciclo.
"Máximo de objetivos por área": 3
# `Máximo de key results por objetivo` vale para cada objetivo.
"Máximo de key results por objetivo": 3
# `Verbos do key result` abrem o título de cada key result.
"Verbos do key result":
  - "Obter"
  - "Atingir"
  - "Aumentar"
  - "Diminuir"
# `Fontes da estratégia` lista as páginas com a estratégia, a tática, a cultura e o planejamento que cada objetivo segue; vazia quer dizer que a pessoa indica na execução.
"Fontes da estratégia": []
# `Objetivo do ponto de contato a partir de` é a data de início a partir da qual todo ponto de contato físico precisa de objetivo. Vazio: só quando a pessoa pede.
"Objetivo do ponto de contato a partir de": ""
# `Máximo de objetivos secundários` vale para cada ponto de contato, além do principal, que é um só.
"Máximo de objetivos secundários": 2
```
## Instruções

### Passo 1

As listas de objetivos, de key results, de áreas, de métricas, de ciclos, de Sprints e de tarefas vêm do mapeamento de dados do projeto, no workspace conectado.
O nome de cada propriedade também vem desse mapeamento.
Se a lista não estiver nessa conexão, pare.
Não use a lista de outro workspace.

```mermaid
flowchart LR
  P{O pedido é?} -->|objetivo ou prioridade| O[Passo 2 e Passo 3]
  P -->|key result| K[Passo 4 e Passo 5]
  P -->|fechar ou revisar os OKRs| F[Passo 6 e Passo 7]
  P -->|começar ou revisar a Sprint| S[Passo 8]
  P -->|objetivo de um ponto de contato| C[Passo 10]
  P -->|ação ou tarefa| T[Siga definir-tarefa]
```

Antes de criar, busque o mesmo objetivo ou key result na lista, por consulta direta no título e por busca semântica.
Se ele já existe, mostre o nome, o status e o link, e revise esse em vez de criar outro.

### Passo 2

Antes de propor objetivos, leia a página da `Nome da área`: missão, princípios e limites.
Leia também as `Fontes da estratégia`.
Comece pela visão da área no ciclo, respondida por escrito: qual é o papel da área no resultado do ciclo, e o que terá acontecido de concreto se dissermos que a área foi muito bem.
Os objetivos nascem dessa resposta, não de uma lista solta.

### Passo 3

O objetivo é específico e qualitativo.
Ele não é número, métrica nem key result.
O título faz sentido lido em voz alta, sem número nem prefixo.
Cada `Nome da área` tem no máximo `Máximo de objetivos por área` objetivos no ciclo.
Prefira poucos objetivos bem definidos a muitos rasos, genéricos ou repetidos.
O objetivo tem a área responsável vinculada e uma pessoa responsável, a champion.
Ele conversa com as `Fontes da estratégia`.
Se não conversa, ajuste o objetivo ou descarte.

### Passo 4

Cada objetivo tem no máximo `Máximo de key results por objetivo` key results.
Para cada objetivo, pergunte como saberemos, em números, que estamos chegando lá, e qual é o mínimo mensurável que mostra o objetivo andando.
O key result mede o objetivo: explique numa frase como o progresso dele mostra se o objetivo está sendo alcançado.
Ele é numérico, com valor-alvo, métrica ou fonte de medição e data-alvo.
A unidade é número, quantidade, frequência, porcentagem ou valor em moeda.
Todo key result tem um sentido: aumentar, diminuir, manter acima ou manter abaixo.
O valor atual vem do histórico de medições da métrica do key result, um registro por período de referência, e não é digitado à mão no key result.
O título segue: um dos `Verbos do key result` + descrição + "para" + valor-alvo + "até" + data-alvo.
O valor-alvo fica no título e na propriedade, e a data-alvo também fica na propriedade.
Quando o resultado tem um "quanto" absoluto, como receita, membros ou eventos, o valor-alvo é absoluto.
Uma porcentagem é leitura derivada do absoluto, com a base de cálculo escrita.
Use porcentagem como alvo só quando não houver absoluto melhor.
No key result de redução, em que quanto menor, melhor, a base é um registro do histórico de medições da métrica, no período de partida, ligado ao key result.
O valor e o período da base vêm desse registro e não são digitados no key result.
Sem esse registro, siga `definir-medicao-de-metrica` para registrar a medição do período de partida antes de ligar a base.
O progresso dele é (base − valor atual) ÷ (base − valor-alvo), e um valor igual ou abaixo do alvo conta como atingido.
Se a lista calcula o progresso só como valor atual ÷ valor-alvo, não grave o key result de redução assim.
Proponha reescrevê-lo como uma quantidade que cresce, como a economia sobre a base, com valor-alvo igual à base menos o alvo, ou ajustar o cálculo da lista com a base e o sentido, e pergunte qual seguir.
Confira o progresso que a lista mostra contra o cálculo de referência, com o mesmo sentido, valor atual, valor-alvo e base.
As fórmulas abaixo são a referência desse cálculo, não um valor para gravar no key result.
Na fonte de dados, o progresso e o atingido já devem ser fórmula. Compare a fórmula que está lá com esta referência.
Se ela divergir, proponha o ajuste da fórmula e mantenha o que ela faz além do progresso. Não substitua a fórmula por um número.
Troque cada nome entre `<>` pelo nome da propriedade ou da opção que o mapeamento de dados do projeto dá.
Progresso. Um resultado igual a 1 é o alvo atingido. Acima de 1, o alvo foi passado. Sem valor atual, sem valor-alvo, ou num key result de redução sem base acima do alvo, o campo fica vazio.

```
lets(
  sentido, prop("<Sentido>"),
  atual, prop("<Valor atual>"),
  alvo, prop("<Valor alvo>"),
  base, prop("<Valor da baseline>"),
  inicio, if(empty(base), 0, base),
  ifs(
    empty(atual) or empty(alvo), toNumber(""),
    sentido == "<Diminuir>", if(empty(base) or base <= alvo, toNumber(""), (base - atual) / (base - alvo)),
    sentido == "<Manter abaixo>", if(atual <= alvo, 1, alvo / atual),
    sentido == "<Manter acima>", if(atual >= alvo or alvo == 0, 1, atual / alvo),
    alvo == inicio, toNumber(""),
    (atual - inicio) / (alvo - inicio)
  )
)
```

Atingido.

```
lets(
  sentido, prop("<Sentido>"),
  atual, prop("<Valor atual>"),
  alvo, prop("<Valor alvo>"),
  ifs(
    empty(atual) or empty(alvo), false,
    sentido == "<Diminuir>" or sentido == "<Manter abaixo>", atual <= alvo,
    atual >= alvo
  )
)
```

O valor atual vem do histórico de medições da métrica do key result. Numa métrica medida por período, como o custo de uma fatura, o valor atual é o registro mais recente pelo período de referência, não a soma dos registros. Numa métrica acumulada, como o faturamento do ciclo, é a soma dos registros do ciclo.
O key result é desafiador, mas possível com a capacidade, o tempo e as alavancas reais do ciclo.

### Passo 5

O key result não é tarefa nem checklist, como configurar, criar ou fazer algo.
Esse item vira tarefa, por `definir-tarefa`, ou o key result vira métrica de resultado.
"Fazer X vezes" ou "acompanhar Y itens" sem dizer o resultado está mal especificado, mesmo com número.
Reescreva com o resultado esperado, a evidência coletada, o critério de qualidade e a ligação com o objetivo.
Evite valor-alvo 1, que vira fez ou não fez.
Evite 100% de cobertura: prefira a quantidade absoluta coberta.
O key result é transversal à área e não se vincula a um conteúdo individual.
Esse vínculo é erro de modelagem: oriente a remover.
Um key result sem título, ou mostrado como "Nova página", é erro de cadastro.
Pare o que depende dele e renomeie no padrão do Passo 4 antes de seguir.
Não edite à mão a porcentagem de conclusão nem outro campo calculado.

### Passo 6

Cada key result tem pelo menos uma tarefa vinculada, ou a lista explícita das ações planejadas, e chega a 2 ou 3 ações antes de os OKRs fecharem.
A tarefa responde o que será feito para atingir o key result.
Para cada ação, escreva o mecanismo: "se fizermos esta ação, o key result melhora porque…".
Sem mecanismo, não vincule.
Peça esclarecimento e sugira a ação que ataca a alavanca do key result.

### Passo 7

Antes de considerar os OKRs fechados, a área responde sem ambiguidade o que precisa entregar ou mudar no ciclo, nos objetivos e nas ações, e como mede em números se está chegando lá, nos key results.
Sem essas respostas, é erro de especificação: ajuste ou peça esclarecimento antes de seguir.
Confira o checklist:

- [ ] No máximo `Máximo de objetivos por área` objetivos na área.
- [ ] Cada objetivo claro, específico e sem número.
- [ ] No máximo `Máximo de key results por objetivo` key results por objetivo, todos mensuráveis.
- [ ] Cada key result com pelo menos 2 ou 3 ações.
- [ ] As ações nas Sprints, com responsável.
- [ ] Objetivos e key results alinhados às `Fontes da estratégia`.
- [ ] Um ritual de revisão periódica dos OKRs combinado.
- [ ] Cada área relevante com pelo menos um objetivo no ciclo.

Na revisão periódica do ciclo, confira se cada key result ainda mede o sucesso do objetivo.
Se perdeu o sentido, ajuste o texto, a métrica, o valor-alvo ou o prazo, ou troque por um key result mais causal.
Registre o que mudou no mundo e qual decisão humana foi tomada.
O key result expõe a realidade.
Se ele não avança ou piora, isso vira insumo para decidir ações, escopo e prioridades, não culpa.

### Passo 8

No início da Sprint, comece pelos objetivos e key results do ciclo em vigor.
Escolha ou proponha as ações que mais empurram os key results prioritários.
Não puxe tarefa sem key result, salvo exceção justificada, como um desbloqueio crítico.
Cada ação escolhida vira tarefa da Sprint, com responsável e prazo dentro da janela dela, por `definir-tarefa`.
A Sprint tem tarefas vinculadas.
Cada pessoa da área sabe quais key results puxa e quais tarefas tem na Sprint.
Na revisão da Sprint, revisite os key results e o progresso dos objetivos: avanço, atrasos, bloqueios e se o objetivo segue válido.
Atualize os key results com as evidências do que mudou: entregas, números, decisões e escopo.

### Passo 9

Não invente valor-alvo, data-base, data-alvo, ciclo, métrica, área nem pessoa responsável.
Se faltar um deles, pergunte antes de gravar.
O período e o ciclo são confirmados pela pessoa antes de gravar, mesmo quando o pedido cita um mês: mostre a data-base, a data-alvo e o ciclo que pretende usar e pergunte.
Sem ciclo do período na lista, pergunte se cria o ciclo, liga a um ciclo maior já cadastrado ou grava as datas sem ciclo.
Com mais de um objetivo ou key result, mostre o plano antes de gravar.
Depois de gravar, mostre o nome, o status e o link de cada um.

Toda mudança no valor-alvo, na data-alvo ou na métrica de um key result já gravado entra no histórico do próprio key result.
O histórico fica nos comentários da página do key result quando a fonte de dados é o Notion, e no lugar equivalente a comentário nas outras fontes. Nunca vai para o corpo da página nem para uma propriedade, como as observações.
Cada entrada é um comentário novo, com a data, o valor anterior, o valor novo e o porquê, nas palavras da pessoa, sem editar nem apagar os comentários antigos.
Sem o porquê, pergunte antes de gravar a mudança.

### Passo 10

O ponto de contato físico, como uma pop-up ou feira, tem objetivo próprio quando começa em `Objetivo do ponto de contato a partir de` ou depois.
Defina-o antes de reservar o espaço ou enviar a inscrição.
Ele tem um objetivo principal e no máximo `Máximo de objetivos secundários` secundários. Prefira só o principal, para a equipe saber o que priorizar.
Proponha um da lista de objetivos, com o porquê. A pessoa decide.

| Objetivo | Como se mede |
| --- | --- |
| Vender | total de vendas e ticket médio |
| Captar contatos | novos cadastros de e-mail, de SMS e a soma dos dois, só de quem consentiu |
| Fazer a marca ser falada | engajamento e menções nas redes |
| Levar pessoas para o online | tráfego do site e vendas online na região, nas semanas seguintes |

Cada objetivo tem pelo menos uma meta, ligada a ele, ao ponto e à métrica, com número, data e forma de medir.
Escreva três números antes de abrir: o mínimo que justifica o investimento, o esperado, que é o valor-alvo, e o ótimo.
Um prazo em duração, como "em 10 dias", vira a data-alvo: "Obter 1.500 contatos novos com consentimento, contados pelo formulário do QR Code, até 20/03/2027".
Para propor os números, leia o resultado dos pontos anteriores e o custo deste. Compare com o custo do mesmo resultado em mídia paga, noutra feira ou em loja fixa. Sem histórico, peça os números.
A meta medida depois do ponto, como a venda online na região, tem a data-alvo depois do fim dele. Registre antes a base, com o mesmo número de semanas.
O que leva ao digital usa um link próprio do ponto, por `definir-link-rastreavel`, do plugin `content`. 
Cada valor medido segue `definir-medicao-de-metrica`, ligado ao ponto.

## Problemas comuns

### Key result em porcentagem com absoluto disponível

Se você escrever "Diminuir em 20% os custos" quando o custo tem valor em moeda, o alvo esconde a base e o avanço não se audita.

1. Escreva o alvo absoluto, como o valor mensal a atingir.
2. Deixe a porcentagem como leitura derivada, com a base escrita.

### Key result que é tarefa

Se você aceitar "Configurar X" ou "Realizar 12 revisões" como key result, a área mede esforço e não resultado.

1. Mova a execução para uma tarefa, por `definir-tarefa`.
2. Reescreva o key result com resultado, evidência, critério de qualidade e prazo.

### Progresso gravado como número

Se você gravar o progresso ou o atingido como número numa fonte de dados que calcula os dois por fórmula, o número para de acompanhar as medições.

1. Deixe a fórmula que já está na fonte.
2. Se ela divergir da referência do Passo 4, proponha o ajuste da fórmula, e não o número.

### Key result de redução com progresso invertido

Se você gravar "Diminuir os custos para R$ 3.130" numa lista que calcula valor atual ÷ valor-alvo, custo zero aparece como 0% e o custo da base como mais de 100%.

1. Registre o sentido e ligue o key result ao registro da base no histórico de medições.
2. Confira como a lista calcula o progresso.
3. Sem base e sentido no cálculo, proponha a economia sobre a base como valor que cresce, ou o ajuste do cálculo, e pergunte qual seguir.

### Valor-alvo só na propriedade

Se você deixar o valor-alvo só na propriedade, o título não se explica na lista.

1. Ponha o valor-alvo e a data-alvo no título.
2. Mantenha os dois também nas propriedades.

### Período e ciclo deduzidos

Se você deduzir a data-base pelo mês do pedido e gravar as datas sem ciclo porque a lista não tem o ciclo do mês, o key result fica fora do agrupamento do ciclo e a pessoa não escolheu o período.

1. Mostre a data-base, a data-alvo e o ciclo antes de gravar.
2. Sem ciclo do período, pergunte se cria o ciclo, liga a um ciclo maior ou grava as datas sem ciclo.

### Mudança de alvo sem histórico

Se você trocar o valor-alvo de R$ 3.600 para R$ 5.000 e só sobrescrever o número, ninguém mais sabe que o alvo mudou nem por quê, e a próxima revisão discute de novo a mesma decisão.

1. Acrescente um comentário ao key result com a data, o valor anterior, o valor novo e o porquê, e não escreva no corpo nem numa propriedade.
2. Sem o porquê, pergunte antes de gravar.
3. Mantenha os comentários antigos.

### Ação sem mecanismo

Se você vincular uma ação sem dizer por que ela move o key result, o plano vira lista de desejos.

1. Escreva "se fizermos esta ação, o key result melhora porque…".
2. Sem resposta, não vincule e sugira outra ação.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### crie um KR para reduzir em 20% os custos de ferramentas de tecnologia até o fim do ano

o custo de setembro, R$ 3.912,28, está no histórico de medições e é a base ligada ao key result, e quanto menor, melhor. A lista calcula o progresso como valor atual ÷ valor-alvo, então propus "Atingir economia mensal de R$ 782 em ferramentas de tecnologia até 31/12/2026", com valor-alvo 782, e o custo de cada mês registrado no histórico da métrica. Os 20% e a base ficam na descrição. Perguntei se a pessoa prefere essa reescrita ou o ajuste do cálculo, e o objetivo e a pessoa responsável, antes de gravar.

### revise os OKRs da área de marketing

a área tinha 5 objetivos no ciclo. Sugeri manter os 3 que conversam com a estratégia. Um key result era "Criar 10 campanhas" e virou tarefa. Outro estava como "Nova página": parei e renomeei antes de seguir.

### troque o alvo de vendas do mês de R$ 3.600 para R$ 5.000, porque é o que precisa entrar por mês na maquininha

o alvo mudou de 3.600 para 5.000 e o key result ganhou um comentário: "12/11/2026: de R$ 3.600 para R$ 5.000. Motivo: é o valor mensal que precisa entrar na maquininha. Na negociação da taxa, o parceiro de pagamento ofereceu um desconto baixo, e a pessoa elevou o valor ao informar que um concorrente ofereceu condição melhor, com recebimento em dia útil, sem pedir nada em troca." Os comentários anteriores continuaram como estavam, e as observações do key result não mudaram.

## Casos-limite

- O pedido é uma ação ou tarefa: siga `definir-tarefa`.
- A área já tem `Máximo de objetivos por área` objetivos no ciclo: proponha trocar ou aprofundar um, não criar outro.
- O key result já existe: revise esse, não crie outro.
- A lista não tem ciclo do período: pergunte se cria o ciclo, liga a um ciclo maior ou grava as datas sem ciclo.
- Não há absoluto possível: a porcentagem é o alvo, com a base escrita.
- As `Fontes da estratégia` estão vazias e as instruções não dizem: peça as páginas antes de validar os objetivos.
- A lista não está no workspace conectado: pare.
- A mudança de valor chega sem o porquê: pergunte o motivo antes de gravar o comentário do histórico.

## Pegadinhas

- A meta do ponto de contato parece precisar do ciclo. Se a lista tira as datas do ciclo, ele troca o prazo do ponto pelo fim do ano: grave as datas próprias e deixe o ciclo vazio.
- A porcentagem de conclusão, o valor atual e o atingimento são calculados pela lista. Editar à mão quebra a conta.
- As fórmulas do Passo 4 parecem um valor para gravar. Elas são a referência. Na fonte de dados, o progresso e o atingido já devem ser fórmula.
- Num key result de redução, gastar zero parece não bater a meta quando a lista divide o valor atual pelo valor-alvo. O sentido e a base mudam a conta.
- Digitar a base no key result parece mais rápido. O número fica sem fonte e diverge do registro do mesmo período no histórico de medições.
- Um key result recém-criado sem título aparece como "Nova página" e some na busca pelo assunto.
- A descrição da propriedade de título na lista traz o padrão de nome. Leia antes de gravar.
- Um alvo de 100% parece ambicioso, mas vira perfeccionismo e esconde o quanto já foi feito.
- Trocar o número parece a edição inteira. O alvo novo sem a data, o valor anterior e o porquê apaga a decisão, e a revisão seguinte não sabe por que ele subiu ou desceu.
- O workspace conectado pode ser de outra empresa. Se a lista não estiver na conexão, pare.

## Scripts disponíveis

- `python3 scripts/key_result_progress.py --direction <increase|decrease|stay-above|stay-below> --current <valor atual> --target <valor-alvo> [--base <valor da base>]`: cálculo de referência do progresso do Passo 4, em JSON, com o progresso e se o alvo foi atingido.

1. Com terminal, rode o cálculo de referência para cada key result que você confere.
2. Sem terminal, use as fórmulas do Passo 4. Elas cobrem aumentar, diminuir, manter acima e manter abaixo.
