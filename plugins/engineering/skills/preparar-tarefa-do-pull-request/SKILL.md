---
name: preparar-tarefa-do-pull-request
description: Garante a tarefa da demanda antes do pull request e confere se a descrição de qualquer card segue o modelo do tipo. Usada quando falta a tarefa, quando o PR já existe sem ela, ao implementar uma issue e ao escrever ou editar um card, mesmo subtarefa. Não cria sozinha nem escolhe o projeto por um card parecido. Não serve para abrir o PR.
metadata:
  author: jimmyandrade
  version: "0.15.0"
  related:
    - definir-tarefa
    - evoluir-habilidade
    - formalizar-decisao
    - levantar-contexto-do-pull-request
    - priorizar-itens
    - procurar-tarefa
    - redigir-com-tom-de-voz
    - sincronizar-status-da-tarefa
---

# Preparar tarefa do pull request

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível, depois nas instruções de usuário. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. Um valor vazio não impõe regra. Se as instruções do projeto ou de usuário têm uma seção com o nome desta habilidade, leia-a e aplique cada regra no passo que ela cita.
```yaml
# `Onde ficam as tarefas` diz qual rastreador o projeto usa, como o Jira ou o Notion. Vazio, o projeto não usa um e a habilidade não faz nada.
"Onde ficam as tarefas": ""
# `Projeto da tarefa por repositório` liga cada repositório ao projeto ou à lista das tarefas dele.
"Projeto da tarefa por repositório": ""
# `Prefixo da chave do projeto` é o começo da chave no rastreador. Vazio, a habilidade pergunta a chave. Um valor, como `PROJ`, faz "crie o card" usar esse prefixo. Vários, como `PROJ` e `OUTRO`, são as únicas opções: mostre só essas e espere a pessoa escolher. Chave fora da lista não entra. Um card parecido noutro projeto não aumenta a lista. O exemplo do comentário não é um valor configurado.
"Prefixo da chave do projeto": ""
# `Tipos de tarefa e regra de escolha` descreve como escolher o tipo.
"Tipos de tarefa e regra de escolha": ""
"Projeto de reserva sem permissão": ""
# `Chave da tarefa no nome da branch` e `Chave da tarefa no título do PR` são `obrigatória`, `recomendada` ou `proibida`, e a convenção do repositório vale mais que o parâmetro.
"Chave da tarefa no nome da branch": "recomendada"
# `Chave da tarefa no nome da branch` e `Chave da tarefa no título do PR` são `obrigatória`, `recomendada` ou `proibida`, e a convenção do repositório vale mais que o parâmetro.
"Chave da tarefa no título do PR": "recomendada"
# `Padrão do título do card` diz como o projeto escreve o título, como etiquetas de módulo e de plataforma antes do nome. Vazio, a habilidade não impõe formato.
"Padrão do título do card": ""
"Formato dos critérios de aceitação": ""
# `Critério de validação da mudança` é o último critério de uma tarefa que muda código de um app com ambiente de teste por PR. Numa tarefa atualizada depois de o trabalho estar feito, só entra com o registro já no card.
"Critério de validação da mudança": ""
# `Mapa de permissões` diz onde ler e gravar o que a pessoa pode fazer em cada projeto (criar, editar, comentar, atribuir, transicionar), com `sim`, `não` ou `desconhecido`.
"Mapa de permissões": ""
# `Modelos de descrição` diz onde ficam os modelos por tipo de tarefa e, se houver, os reforços por projeto.
"Modelos de descrição": ""
# `Formato da descrição` diz como o rastreador grava link e caixa de seleção.
"Formato da descrição": ""
# `Regras de bloqueio` diz como registrar que uma tarefa bloqueia outra.
"Regras de bloqueio": ""
# `Evidência de visibilidade da tarefa de reserva` diz o que a tarefa criada no projeto de reserva precisa ter para o time do projeto verdadeiro enxergá-la, como uma mensagem num canal.
"Evidência de visibilidade da tarefa de reserva": ""
# `Registro dos vínculos` diz onde guardar os endereços do PR, da tarefa e da evidência.
"Registro dos vínculos": ""
# `Lentes de revisão` lista critérios que você aplica ao redigir, sem citá-los no texto.
"Lentes de revisão": ""
"Modo de aprendizado": "perguntar"
```
## Instruções

As habilidades dos plugins `meetings` e `voice` citadas aqui só existem com eles instalados. Sem `meetings`, pule essa parte e diga qual plugin falta. Sem `voice`, escreva no tom das instruções do projeto e diga que o vocabulário não foi conferido.

### Passo 1

Veja em qual modo você está. Na criação adiantada, existe só a demanda e ainda não há PR, e este é o fluxo certo: a tarefa nasce antes do PR. Na verificação retroativa, o PR já existe e falta a tarefa, e isso é a exceção. O resto do fluxo é igual nos dois. Na verificação retroativa de um PR já mesclado, a tarefa criada segue para `sincronizar-status-da-tarefa` na mesma resposta, para nascer no status do PR e não no começo do fluxo.

Com PR, confira o estado dele agora, antes de redigir qualquer texto sobre ele. O estado pode ter mudado desde que a demanda foi identificada.

### Passo 2

Se `Onde ficam as tarefas` está vazio, diga que o projeto não usa rastreador e pare. Resolva o projeto ou a lista da tarefa pelo repositório, com `Projeto da tarefa por repositório`. Sem mapeamento, pergunte uma vez e grave a resposta. Um card parecido noutro projeto não preenche o projeto.

Antes de propor qualquer escrita na tarefa, em qualquer projeto, leia o `Mapa de permissões`. Uma ação `não` não é proposta nem tentada: diga à pessoa que ela não tem essa permissão lá e ofereça o contorno registrado, como mandar o texto pronto a quem é dono da tarefa. Uma ação `desconhecido` pode ser proposta, com o aviso de que é a primeira tentativa. Sem entrada para o projeto, descubra ao menos a permissão de criar e registre as outras como `desconhecido`.

Depois de cada escrita, grave o resultado: `sim` se foi aceita, `não` se foi recusada com mensagem de permissão. Um erro de validação da própria ferramenta não é recusa de permissão e não vira `não`: avise que é problema da ferramenta e sugira tentar numa sessão nova.

Toda demanda tem uma tarefa. Não pule por causa do estado do PR, como rascunho ou em andamento, por ser um ajuste de ferramenta ou de documentação, nem por ainda não haver PR.

### Passo 3

Siga `procurar-tarefa` antes de sugerir qualquer criação, com palavras da demanda e, quando houver PR, o nome da branch. Se achar uma tarefa que cobre a demanda, não sugira uma nova. Se a pessoa só perguntou se a tarefa existe, mostre o nome, o status e o link, e pare.

Se a pessoa vai trabalhar nessa tarefa, ou pediu para implementar, leia a descrição e o modelo do tipo em `Modelos de descrição`, com o `Formato dos critérios de aceitação`. A descrição está no modelo quando tem as seções do modelo, cada critério é um título com "deve" ou "não deve" e os três itens Dado que, Quando e Então, e, quando a tarefa muda código de um app com ambiente de teste por PR, o último critério é o `Critério de validação da mudança`, salvo na tarefa retroativa sem o registro dele.

Fora do modelo, reescreva a descrição para o modelo nesse turno, sem inventar escopo e sem descartar decisão que já estava escrita. Diga o que mudou. Não comece o código enquanto a descrição estiver fora do modelo. Dentro do modelo, diga isso e siga.

### Passo 4

Se não achou nada, sugira a criação e peça o contexto que falta: o resumo real da demanda, o tipo e o projeto. O projeto fica ambíguo enquanto a pessoa não disser a chave, salvo quando `Prefixo da chave do projeto` tem um único valor: esse valor é a chave. Com vários, mostre só esses e espere a escolha. Chave fora da lista não entra. Um card parecido noutro projeto não escolhe o projeto, não preenche o prefixo e não aumenta a lista.

"Crie o card" sem a chave do projeto não é a resposta do projeto quando o prefixo está vazio ou tem vários valores. Com um único prefixo, esse pedido usa o prefixo. No chat, se a pessoa está na frente. No resumo da execução, se foi chamada por uma automação.

Nunca crie sem a resposta, e nunca crie uma tarefa vazia, genérica ou copiada de um título técnico sem revisão. Sem contexto suficiente, pergunte de novo.

### Passo 5

Escreva o conteúdo a partir da demanda. Com PR, use `levantar-contexto-do-pull-request` e o que o PR e o diff propõem. Nunca monte o objetivo e os critérios em volta de um comentário de revisão: a discussão do código acontece no PR, e a tarefa recebe no máximo um comentário à parte.

Escolha o tipo pelos `Tipos de tarefa e regra de escolha`, percorrendo-a em ordem, sem um tipo padrão fixo. Se nenhuma regra bater, pergunte o tipo e o motivo, e proponha gravar a resposta na regra.

### Passo 6

Monte a tarefa com `definir-tarefa`, que cuida da boa escrita: título, prazo, definição de concluído. Acrescente o que é daqui:

- O objetivo diz o valor para o cliente ou para o negócio e como o resultado será medido. Não invente a métrica: o que a pessoa não disse vira pergunta.
- O escopo é fatiado, e cada parte entrega valor cedo. Separe o obrigatório do que fica de fora agora, com `priorizar-itens`, para cada subtarefa caber num PR.
- A tarefa guarda o que se espera: o escopo e os critérios de aceitação, que dizem o que fica pronto e quando. Como foi feito e por que cada decisão foi tomada ficam na descrição do PR, não na tarefa. Quando uma pergunta de revisão muda o comportamento, atualize o critério afetado, em Dado, Quando e Então, e a descrição do PR ganha a decisão.
- Os critérios de aceitação seguem o `Formato dos critérios de aceitação`. Uma tarefa que muda código de um app com ambiente de teste por PR termina com o `Critério de validação da mudança`. O registro diz o que foi procurado e o que foi encontrado, nunca só que não há regressão.
- Ao levar ao modelo uma tarefa cujo trabalho já foi feito, ou que já está concluída, o `Critério de validação da mudança` só entra se o registro que ele pede já está na tarefa.
Sem o registro, o critério fica de fora, e a resposta diz que ficou de fora e por quê.
Um critério que ninguém cumpriu, numa tarefa concluída, deixa uma pendência que não existe.
- Antes de escrever ou editar a descrição de qualquer card, leia o modelo do tipo em `Modelos de descrição` e o `Formato dos critérios de aceitação`. Vale também para subtarefa e para card que nasce de um achado, sem PR. A descrição segue as seções do modelo, na ordem. Sem modelo para o tipo, os critérios usam o mesmo formato: um título com "deve" ou "não deve" e os itens Dado que, Quando e Então. Nunca lista solta de bullets. Um reforço do projeto soma ao modelo do tipo e nunca o substitui, e não vale numa tarefa criada no projeto de reserva.
- Ao atualizar um card que já existe depois de uma reunião, padronize primeiro o título pelo `Padrão do título do card`, na mesma grafia dos cards irmãos. Com o parâmetro vazio, siga só a grafia dos cards irmãos e não imponha um formato.
- Nesse card, adapte a descrição ao modelo do tipo sem perder nenhuma informação: o que não cabe numa seção do modelo vai para `Contexto` ou `Pontos em aberto`, nunca é apagado.
- As decisões da reunião vão numa seção `Decisões`, com quem decidiu, quando e o link da ata, no formato de `Registro de decisão` de `formalizar-decisao`. Se o formato é um bloco próprio da ferramenta de tarefas, escreva a descrição no formato que cria o bloco. Texto em lista não substitui o bloco, nem para poupar chamada. Decisão sem quem decidiu conhecido entra como contexto, dita como a confirmar.
- Ao comentar o link do registro da reunião numa tarefa, leia antes o título e a descrição dela. O que a reunião trouxe e a tarefa não diz, como um filho ou uma subtarefa que faltava, um ponto em aberto que virou resposta ou um escopo que saiu, entra na descrição, e no título quando ele deixou de descrever a tarefa, no mesmo turno e sem esperar pedido. Sem novidade, o comentário basta e a resposta diz que conferiu.
- O `Formato da descrição` manda na gravação: link e caixa de seleção no formato próprio do rastreador, conferidos lendo a tarefa de volta.
- Aplique as `Lentes de revisão` ao decidir título, escopo e tipo: cada afirmação se apoia no PR, no diff ou no que a pessoa disse, o que for hipótese vai marcado como hipótese, e a habilidade diz o que não conseguiu confirmar.
- Sem rodapé nem assinatura de ferramenta.

Os textos seguem `redigir-com-tom-de-voz`.

### Passo 7

Mostre a tarefa montada, com a chave do projeto, e espere o sim. Só então crie. O pedido de criar o card não substitui esse sim quando o projeto ainda não foi dito e `Prefixo da chave do projeto` está vazio ou tem mais de um valor. Sem permissão de criação no projeto, use o `Projeto de reserva sem permissão` e diga que usou. Garanta a `Evidência de visibilidade da tarefa de reserva`: pergunte primeiro se já existe uma, e só sem nenhuma proponha criá-la, sem postar sozinha. Sem reserva, diga que falta permissão e pare.

### Passo 8

Ligue a tarefa ao PR. Entregue a chave nova para o nome da branch e para o título do PR, conforme os parâmetros e a convenção do repositório. Com o PR já aberto, proponha o ajuste do título e do corpo, sem alterar sozinha. Registre o link do PR na tarefa e o da tarefa no PR, e guarde os endereços no `Registro dos vínculos`. Se um endereço obrigatório não puder ser resolvido, pergunte em vez de deixá-lo em branco, e reconheça o vínculo já registrado em vez de sugerir tarefa nova.

Quando a tarefa é bloqueada por outra, registre o bloqueio pelas `Regras de bloqueio`. Ao desbloquear, desfaça o que for marca e mantenha o vínculo como histórico.

Devolva a chave e o endereço da tarefa a quem chamou.

### Passo 9

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Tarefa criada sem a pessoa pedir

Se você criar a tarefa assim que não achar nenhuma, ou escolher o projeto porque um card parecido está noutro projeto, ela nasce no lugar errado e a pessoa perde a chance de dizer o que falta.

1. Sugira a criação e peça o contexto, inclusive a chave do projeto.
2. Espere a resposta. "Crie o card" sem a chave do projeto não é essa resposta quando o prefixo está vazio ou tem vários valores. Com um único prefixo, use-o. Com vários, mostre a lista e espere a escolha.
3. Mostre a tarefa montada, com a chave do projeto, e espere o sim.

### Tarefa montada em volta de um comentário

Se você escrever o objetivo a partir de um comentário de revisão, a tarefa descreve a opinião de uma pessoa e não o que o PR propõe.

1. Leia o que o PR e o diff propõem.
2. Deixe o comentário no PR.
3. Registre na tarefa, no máximo, um comentário à parte. Se já houver um seu sobre o mesmo ponto, edite-o em vez de abrir outro.

### Demanda pulada por ser pequena

Se você não propuser tarefa para um PR em rascunho, um ajuste de ferramenta ou uma documentação, a demanda fica sem rastro.

1. Proponha tarefa para toda demanda.
2. Escolha o tipo pela regra do projeto.

### Estado do PR desatualizado

Se você escrever sobre o PR com o estado de uma leitura antiga, o texto diz que está aberto um PR que já foi mesclado.

1. Confira o estado do PR logo antes de redigir.
2. Releia depois de uma pausa.

### Issue fora do modelo

Se você implementar com a descrição fora do modelo, o código segue um texto que não dá para testar.

1. Compare a descrição com o modelo do tipo antes do código.
2. Reescreva para o modelo, mantendo as decisões já escritas.
3. Não invente escopo.

### Card escrito sem o modelo

Se você escrever ou editar o card pelo hábito, com lista de bullets ou seções próprias, sem ler o modelo do tipo, ele sai fora do padrão e a pessoa tem de pedir a reescrita.

1. Leia o modelo do tipo e o formato dos critérios antes de escrever.
2. Siga as seções do modelo e os critérios em título com "deve" ou "não deve", com Dado que, Quando e Então.
3. Sem modelo para o tipo, use o mesmo formato dos critérios.
4. Vale para subtarefa e para card sem PR.

### Comentário sem conferir a tarefa

Se você só comentar o link do registro da reunião, a tarefa continua dizendo o que valia antes dela, com filho faltando e ponto em aberto já resolvido.

1. Leia o título e a descrição antes de comentar.
2. Ponha na descrição o que a reunião trouxe e ela não diz, e no título o que o descreve de novo.
3. Sem novidade, comente só e diga que conferiu.

### Critério de validação em tarefa retroativa

Se você acrescentar o `Critério de validação da mudança` numa tarefa cujo trabalho já foi feito e que não tem o registro dele, a tarefa concluída passa a ter um critério que ninguém cumpriu.

1. Procure na tarefa o comentário com o que foi conferido e o que foi encontrado.
2. Sem esse registro, deixe o critério de fora.
3. Diga na resposta que ele ficou de fora e por quê, e deixe a pessoa decidir se quer o registro depois.

### Chave na branch contra a convenção

Se você puser a chave da tarefa no nome da branch num repositório que a proíbe, o check da branch falha.

1. Leia a convenção do repositório.
2. Ela vale mais que o parâmetro.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Preciso adicionar a exportação de relatórios

Procurei no rastreador e não achei tarefa para isso. Sugeri criar e perguntei o impacto para quem usa o relatório e se exportar em PDF entra agora. Você respondeu: CSV é obrigatório, PDF fica para depois. Montei a tarefa com `definir-tarefa`, com o escopo em duas partes, cada uma num PR, e mostrei. Depois do seu sim, criei. A chave vai no nome da branch e no título do PR.

### Implemente a issue PROJ-1, e a descrição só tem uma lista

A descrição não tinha as seções do modelo nem critérios com Dado que, Quando e Então. Reescrevi para o modelo, mantive o que já estava decidido e disse o que mudou. O código só começou depois disso.

### O PR da Ana já está aberto e não tem tarefa

O PR está aberto, em rascunho. Procurei e não achei. Sugeri criar a tarefa a partir do que o PR propõe, sem usar o comentário de revisão do Caio. Depois do sim, criei, liguei o PR à tarefa e propus o ajuste do título do PR.

## Casos-limite

- O projeto não usa rastreador: diga isso e pare.
- Uma tarefa que cobre a demanda já existe e a pessoa só perguntou se ela existe: mostre e pare, sem reescrever.
- A pessoa vai trabalhar numa tarefa cuja descrição está fora do modelo: reescreva para o modelo nesse turno e só então siga para o código.
- O repositório não está mapeado para um projeto: pergunte uma vez e grave. Um card parecido noutro projeto não preenche o mapeamento.
- A pessoa pediu para criar o card e não disse o projeto: se há um único prefixo, use-o. Se há vários, mostre só esses e espere a escolha. Vazio, pergunte o projeto e pare.
- A pessoa disse uma chave fora da lista: pergunte de novo, só entre os prefixos configurados.
- Nenhuma regra de tipo bate: pergunte o tipo e o motivo.
- Falta permissão de criação: use o projeto de reserva, ou diga e pare.
- A pessoa não deu contexto suficiente: pergunte de novo, sem criar.
- O repositório proíbe a chave no nome da branch: a convenção vale, e a chave fica só no corpo do PR.
- A tarefa já está concluída e a pessoa pede só o modelo: o critério de validação entra apenas se o registro dele já está na tarefa.
- O card é uma subtarefa, ou nasce de um achado no meio de outro trabalho, sem PR: o modelo do tipo vale do mesmo jeito.
- Não há modelo para o tipo: os critérios usam Dado que, Quando e Então, com o título em "deve" ou "não deve".

## Pegadinhas

- A tarefa deve existir antes do PR. Criar depois é a exceção.
- Subtarefa e card de um achado parecem pequenos demais para o modelo. O modelo vale por tipo, não por tamanho.
- Achar a tarefa parece o fim. Se a pessoa vai trabalhar nela, a descrição ainda precisa estar no modelo do tipo.
- O rastreador pode usar um formato próprio para caixas de seleção, e o texto simples de lista não vira caixa marcável. Confira como o rastreador do projeto grava.
- Uma tarefa de projeto de reserva pode precisar de uma segunda tarefa no projeto certo, depois de uma migração.
- A busca por palavras acha a tarefa de outra pessoa: confira se é a mesma demanda.
- A discussão de código fica no PR, e a tarefa guarda o que o PR propõe.
- Um card parecido noutro projeto parece resolver o projeto. Não resolve. Pergunte a chave, salvo quando `Prefixo da chave do projeto` tem um único valor.
- Vários prefixos parecem autorização para escolher um sozinho. Não são. A pessoa escolhe.
- O exemplo `PROJ` e `OUTRO` no comentário do parâmetro não é prefixo configurado. Vazio continua vazio.
- O modelo manda o critério de validação em todo card que muda código, e isso parece valer também para a tarefa já concluída. Nela, o critério só entra com o registro já feito.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
