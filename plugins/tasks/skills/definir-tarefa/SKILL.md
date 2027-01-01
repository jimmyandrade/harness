---
name: definir-tarefa
description: Use essa habilidade sempre que for cadastrar, revisar, validar, editar ou mesclar tarefas a pedido, mesmo sem dizer definir. NÃO use para só saber se ela já existe, revisar tarefas por gatilho em um cronograma ou na base de dados, varrer a lista, marcar tarefa como concluída, nem transformar uma regra sem entrega em tarefa.
metadata:
  author: jimmyandrade
  version: "0.23.0"
  aliases:
    - criar-tarefa
    - revisar-tarefa
  related:
    - auditar-tarefas
    - definir-grafia
    - definir-inscricao
    - procurar-fonte-de-dados
    - procurar-tarefa
    - escrever-data
---

# Definir tarefa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Formato da data com dia da semana": "terça-feira, 01/09/2026"
# `Habilidade do ponto de contato` vazia quer dizer que o ponto de contato só não entra no corpo da tarefa.
"Habilidade do ponto de contato": ""
# `Considerar pessoas consultadas` e `Considerar pessoas informadas` são `sim` ou `não`.
"Considerar pessoas consultadas": "não"
"Considerar pessoas informadas": "não"
```
## Instruções

Sem o plugin `voice`, confira a grafia no cadastro.

### Passo 1

Peça o que será feito, ou as tarefas que já existem. A lista é a que a pessoa indicou. Sem ela, é a lista de tarefas do mapeamento de dados do projeto, no workspace conectado. Se o mapeamento não a traz, siga `procurar-fonte-de-dados` antes de perguntar. Não peça a lista nesses casos. 

Se a pessoa passou o link de cada tarefa, essas são as tarefas. Não busque outras tarefas. Se a pessoa nomeou a tarefa que já existe e não passou o link, abra essa tarefa no workspace conectado. Se esse título não estiver nessa conexão, peça a lista e pare. Se não veio o que será feito, nem link, nem o nome da tarefa que já existe, peça. Se a lista que a pessoa indicou não estiver no workspace conectado, pare. Não use a lista de outro workspace. 

O nome de cada propriedade e as opções de status vêm do mapeamento de dados do projeto. Este texto usa os conceitos: o título, o prazo, o status, a definição de concluído, os responsáveis, as observações, o link de referência, a data da demanda e a data do cadastro. 

Na matriz RACI, os responsáveis executam. Quem responde pela tarefa, as pessoas consultadas e as informadas são os outros papéis, quando a lista os tiver. O status concluído é a opção que encerra a tarefa.

### Passo 2

Se for tarefa nova e a lista já veio, siga `procurar-tarefa` com o mesmo assunto e a mesma lista. Se a tarefa já existe, mostre o nome, o status e o link, e pare. Não crie outra. Sem a lista, mesmo depois de `procurar-fonte-de-dados`, peça e pare. Não abra a busca de tarefa.

Se for tarefa que já existe, leia o título, o prazo, o status, a definição de concluído, os responsáveis, as observações, o link de referência e o corpo da página de cada tarefa pedida. Não leia o workspace inteiro. Não busque a lista quando os links já vieram.

### Passo 3

Aplique estes critérios ao gravar e ao julgar.

Comece o título com um verbo no infinitivo. O verbo é o trabalho. "Sair para ir nas gráficas" não conta. "Ir às gráficas" também não passa: não diz o que será realizado. Não invente o que será realizado. Se começar com substantivo solto, reescreva: "Benchmarking" vira "Fazer benchmarking"; "Relatório" vira "Escrever relatório"; "Orçamento" vira "Pedir orçamento".

O título diz o resultado, não o meio. Reunião, ligação e visita são meios: "Reunir sobre os cuidados" vira "Definir os cuidados de cada variante". O meio vai para as observações, e `procurar-tarefa` busca pelo resultado.

A frase é curta, fácil de ler na lista, sem contexto a mais. Diz o objeto ou o escopo. Quando fizer sentido, diz o artefato que resulta, como a lista pronta, o orçamento ou o comparativo.

Não use no título nem nas observações: "hoje", "amanhã", "até amanhã", "fim do dia", "até EOD", "essa semana", "semana que vem", "segunda", "terça", "com previsão de…", "até DD/MM", "até dia…". Se houver data alvo, grave no prazo.

Não use termo vago: "o que der"; "avaliar opções" sem dizer opções de quê e para quê; "passar a relação" sem dizer relação de quê e para quem; "1x1" sem dizer 1 por 1 de quê.

Não ponha no título comentário de bloqueio, como "sem travar produção". Se isso importar, vá para as observações.

Orientação do tipo "faça sempre", "não faça" ou "siga esta regra", sem entrega clara, não é tarefa. Crie só a entrega concreta, como "Enviar comprovante" ou "Confirmar data". A regra, se importar, fica nas observações de uma tarefa que tem entrega, ou como nota.

Tarefa é para a ação humana que a IA não faz, como ir, ligar, pagar ou decidir, ou para o que a pessoa quer deixar para depois. O que a IA faz agora, como pesquisar, ler, conferir ou registrar, ela faz e entrega o resultado, sem tarefa nem oferta de tarefa.

Enviar material a uma curadoria, uma seleção, um edital ou uma feira é inscrição, mesmo por e-mail: siga antes `definir-inscricao`, do plugin `opportunities`, ou diga que ele falta. A tarefa só guarda o envio que ficou para depois, com o link da inscrição.

A definição de concluído é um checklist objetivo e curto. Cada item é evidência verificável: o que existe, foi enviado ou foi registrado. Não é intenção. Cada item está feito ou não está. "Comprovante enviado", "data informada" e "vaga confirmada" são itens. Se o texto vier embolado, separe entrega e boa prática. A entrega vira item da definição de concluído. A boa prática vai para as observações. Numa troca, a definição de concluído tem o novo no lugar e o destino do antigo; sem esse destino dito, pergunte.

Não grave no corpo da página a oportunidade, o link nem a observação. O ponto de contato segue a `Habilidade do ponto de contato`, quando as instruções do projeto a indicarem. O link vai no link de referência. A observação vai nas observações.

A tarefa, no conjunto do título, da definição de concluído, dos responsáveis e do prazo, responde a cinco pontos. Específica: o que será realizado, quem é responsável e quais passos. Mensurável: quanto, com um indicador que dá para acompanhar e saber quando chegou. Atingível: a equipe consegue de forma razoável; se a tarefa veio de outra pessoa, as restrições ficam ditas. Relevante: por que ela existe e qual benefício traz.

Temporal: até quando está feita, quando começa e quando termina. O prazo é o término. Se o começo não estiver dito, falta o começo, salvo prazo no dia do pedido: o começo é esse dia. "Ir às gráficas" não responde o que será realizado nem quanto.

Se algum ponto faltar, diga o que falta. Não invente o que será realizado, a quantidade, o benefício nem data que a pessoa não disse. Não preencha os responsáveis com alguém que a pessoa não nomeou.

### Passo 4

Se for tarefa nova e faltar um ponto, pergunte antes de criar. Não invente. Junto, peça quem responde pela tarefa e os papéis com parâmetro em `sim`, quando a lista os tiver. Papel sem nome fica vazio. Quando criar, mostre o nome, o status e o link. Não marque como concluída, nem por atraso. Se o prazo já passou, a tarefa não está concluída e há alguém nos responsáveis, avise essa pessoa pelo nome que a tarefa está atrasada.

Se for tarefa que já existe, dê o veredicto e o que falta em específica, mensurável, atingível, relevante e temporal. Não pule um ponto. Título que não diz o que será realizado não é correção: "Ir às gráficas" não passa. Prazo vazio e título sem data: diga que está vazio. Não invente a data.

Prazo anterior à revisão e status diferente de concluído: diga que venceu, há quantos dias, e avise quem está nos responsáveis. Não marque concluído. Palavra de tempo nas observações sai. A data que já está no prazo permanece.

Boa prática sem entrega não permanece como item. Duas tarefas do mesmo trabalho: sugira mesclar e não mescle. "Ir às gráficas e avaliar opções" não permanece. Não copie a data de criação. Se só uma tiver prazo, essa data permanece. Não cite tarefa que a pessoa não pediu. Feche com a lista do que fazer. Não altere título, status, prazo, definição de concluído nem os responsáveis nesta passada.

Se a pessoa disser o benefício, grave nas observações nessa resposta, mantendo o que já está, inclusive o fato que ela separou desta tarefa. O verbo fica no presente, como viabiliza e amplia. O status concluído não põe o fato no passado. Vai não entra. Grafia em dúvida: siga `definir-grafia` e grave a forma correta. Não invente a grafia. Ao criar, siga o flowchart de Data fora do alcance.

### Passo 5

Se a pessoa pedir para aplicar ou editar, grave só a correção que ela aceitou. Com mais de uma tarefa, mostre cada mudança antes de gravar. Grave na definição de concluído e nos responsáveis só o que a pessoa disse. Não invente. Não marque como concluída. Não crie tarefa nova nessa passada. Com `Considerar pessoas informadas` em `sim`, comente o que mudou e marque as pessoas informadas.

Antes de tirar uma tarefa da sprint ou de pô-la noutra, veja o tipo dela. Subtarefa não tem sprint própria: herda a do item pai, e o rastreador recusa a edição. Ela só muda de sprint com o pai, e isso é uma decisão da pessoa.

### Passo 6

Gatilho em um cronograma, de página adicionada à base de dados ou de propriedade atualizada segue `auditar-tarefas`.

### Passo 7

Na resposta, no resumo e na tabela, a data sai no formato da data com dia da semana, calculada com a data, o horário e o fuso, como `escrever-data` manda. Sem um deles, e se o dia puder mudar, peça. Cada data de um intervalo leva o próprio dia. Dia incompatível: sinalize e confirme antes de gravar o prazo. O prazo continua data válida. O título continua sem palavra de tempo.

## Problemas comuns

### Boa prática como tarefa

Se você criar ou aceitar "faça sempre", "não faça" ou "enviar mensagem apenas em texto", a lista ganha um item sem entrega.

1. Não crie a tarefa e não a deixe como item.
2. Crie só a entrega concreta, como "Enviar comprovante" ou "Confirmar data".
3. Se a regra importar, deixe nas observações de uma tarefa que tem entrega, ou como nota.

### Prazo no título

Se você deixar "amanhã", "fim do dia" ou um dia da semana no título, o nome diz quando em vez do que será feito.

1. Tire o prazo do título.
2. Reescreva mantendo o verbo e o objetivo.
3. Grave a data no prazo.

### Título vago

Se você usar "o que der", "avaliar opções", "passar a relação" ou "1x1" sem dizer de quê, o título não se explica na lista.

1. Diga o objeto ou o escopo.
2. Quando fizer sentido, diga o artefato que resulta.
3. Tire o termo vago.

### Verbo que não é o trabalho

Se você aceitar "Sair para ir nas gráficas" porque começa com verbo, o título descreve o deslocamento e não o trabalho.

1. O verbo do título é o trabalho.
2. "Ir às gráficas" também não passa. Não diz o que será realizado.

### Título que não diz o que será realizado

Se você corrigir para "Ir às gráficas", a tarefa continua sem dizer o que será realizado, quem faz, quais passos, quanto, por que e até quando.

1. O conjunto da tarefa responde aos cinco pontos: específica, mensurável, atingível, relevante e temporal.
2. Não invente o que falta.

### Lista pedida à toa

Se você pedir a lista quando a pessoa não a indicou, a tarefa não é cadastrada e a pessoa responde o que o projeto já sabe.

1. Use a lista de tarefas do mapeamento de dados do projeto.
2. Sem ela no mapeamento, siga `procurar-fonte-de-dados`.
3. Peça a lista só quando a busca não achar um banco que sirva, ou achar mais de um.

### Tarefa que já existe

Se você criar sem conferir, a lista ganha a mesma tarefa de novo.

1. Siga `procurar-tarefa`.
2. Se ela já existe, mostre nome, status e link.
3. Pare sem criar outra.

### Corrigir sem pedido

Se você gravar a lista durante a revisão, a tarefa muda antes da pessoa aceitar.

1. Entregue o que falhou e a frase corrigida.
2. Grave título, status, prazo, definição de concluído e os responsáveis só depois que a pessoa pedir para aplicar.
3. O benefício que a pessoa acabou de dizer vai para as observações nessa resposta. Não pare na sugestão.
4. Com mais de uma tarefa, mostre as outras mudanças antes de gravar.

### Mesmo trabalho em duas tarefas

Se você marcar as duas como aprovadas, a lista continua com o mesmo trabalho duas vezes.

1. Diga que são o mesmo trabalho.
2. Dê um título só, que diga o que será realizado. "Ir às gráficas e avaliar opções" não permanece.
3. Sugira mesclar. Não mescle. Não copie a data de criação de uma para a outra.
4. Não cite tarefa que a pessoa não pediu.

### Só o título

Se você só disser que o título passou ou falhou, a revisão perde o prazo vencido, a duplicata e o que falta.

1. Para cada tarefa, dê o veredicto e o que falta em cada um dos cinco pontos.
2. Se o prazo for anterior ao dia da revisão, diga que venceu e avise quem está nos responsáveis.
3. Feche com a lista do que fazer. Não aplique título, status, prazo, definição de concluído nem os responsáveis.

### Subtarefa tirada da sprint

Se você tentar tirar a subtarefa da sprint e já tiver escrito num comentário que ela saiu, o texto publicado conta o que não aconteceu.

1. Veja o tipo da tarefa antes de editar a sprint.
2. Subtarefa herda a sprint do item pai: diga que só sai com ele e pergunte se é isso que a pessoa quer.
3. Escreva o comentário só depois de a gravação dar certo e de reler o estado. Comentário publicado com afirmação errada se corrige na hora, e a resposta diz que foi corrigido.

### Conteúdo no corpo

Se você escrever oportunidade, link ou observação no corpo da página, a informação fica fora da propriedade.

1. O ponto de contato segue a `Habilidade do ponto de contato`, quando houver.
2. O link vai no link de referência.
3. A observação vai nas observações.

### Definição de concluído como intenção

Se você escrever uma intenção na definição de concluído, a tarefa não tem evidência para ser marcada como concluída.

1. Escreva um checklist curto.
2. Cada item é feito ou não feito: o que existe, foi enviado ou foi registrado.
3. A boa prática vai para as observações.

### Prazo estourado sem aviso

Se você só anotar que o prazo venceu e não avisar quem está nos responsáveis, a pessoa não fica sabendo que a tarefa está atrasada.

1. Avise essa pessoa pelo nome que a tarefa está atrasada.
2. Não marque como concluída por causa do atraso.
3. Sugira renovar a data ou atualizar o status.

### Benefício parado na sugestão

Se você só sugerir o texto das observações depois que a pessoa disse o benefício, o ponto relevante continua vazio na tarefa.

1. Grave o benefício nas observações na mesma resposta.
2. Mantenha o que já está no campo.
3. Não espere outro pedido para aplicar essa gravação.

### Benefício no passado

Se você escrever o benefício no pretérito porque a tarefa está concluída, o evento parece já ocorrido.

1. Use o presente, como viabiliza e amplia.
2. Não use vai.

### Data fora do alcance

Se você deixar a data da demanda vazia nesta conversa, ou copiar início ou prazo, o dia do pedido se perde.

1. Siga o flowchart.
2. Não copie início nem prazo.
3. A data do cadastro fica automática.

```mermaid
flowchart LR
  D{Onde está a data do pedido?} -->|nesta conversa| C[Data da demanda]
  D -->|conversa que você não lê| P[Peça data, captura ou trechos e deixe vazio]
```

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### cadastrar "Sair amanhã para ir nas gráficas" na lista indicada, e a tarefa ainda não existe.

não criei com o título "Ir às gráficas". Não diz o que será realizado nem quanto. O prazo recebe a data de amanhã. Peço o que falta antes de criar.

### cadastrar três tarefas ditas em áudio, sem lista nem link, e o mapeamento do projeto não traz a lista de tarefas.

não pedi a lista. Segui `procurar-fonte-de-dados`, busquei entre os bancos pelo nome e comparei as propriedades. Achei um só, usei-o e disse qual, com o link. Com ele, segui `procurar-tarefa` e perguntei só o que faltava: prazo, quantidade e responsáveis.

### cadastrar "Costurar etiquetas fim do dia amanhã".

título "Costurar etiquetas nas peças". O prazo recebe essa data. O prazo não está no título.

### cadastrar "Relatório de vendas".

título "Escrever relatório de vendas".

### cadastrar a orientação "enviar mensagem apenas em texto".

não criei tarefa. A orientação ficou como boa prática, nas observações se importar para uma tarefa que já existe, sem item na lista.

### cadastrar uma mensagem de feira que pede o comprovante, a data e a regra "enviar só texto".

a definição de concluído tem "comprovante enviado" e "data informada". A regra fica nas observações. Nada disso vai para o corpo da página.

### revisar a tarefa "Relatório de vendas".

o título não começa com verbo. A correção é "Escrever relatório de vendas". A lista não muda.

### revisar "Ir às gráficas e avaliar opções" e "Enviar mensagem apenas em texto".

a primeira não fica "Ir às gráficas": não diz o que será realizado nem quanto. A segunda é boa prática, sem entrega, e não permanece como item. Cada uma tem veredicto e o que falta. No final, a lista do que fazer. A lista não muda até a pessoa pedir para aplicar.

### revisar "Ir às gráficas e avaliar opções" e "Sair para ir nas gráficas". A primeira está com o prazo vazio. A segunda está com o prazo em 2026-09-27.

as duas são o mesmo trabalho. Sugiro mesclar. "Ir às gráficas e avaliar opções" não permanece. "Ir às gráficas" não passa: não diz o que será realizado nem quanto. A data permanece no prazo. Na resposta, domingo, 27/09/2026. A data de criação de uma não vai para a outra. A lista não muda.

### revisar uma tarefa cujas observações dizem "finalizar a montagem hoje" e o prazo é 2026-09-23.

"hoje" sai das observações. A data permanece no prazo. A lista não muda.

### revisar a inscrição de apresentador num festival e a pessoa dizer o benefício: quem apresenta participa sem pagar e ganha autoridade ao apresentar; a empresa expõe, sem esta inscrição depender disso. A data do pedido está numa conversa de mensagens.

gravei o benefício no presente, como viabiliza e amplia, junto do que já estava. A grafia da empresa seguiu `definir-grafia`. Pedi a data, uma captura ou a cópia dos trechos. Não preenchi a data da demanda nem o prazo.

### cadastrar "trocar o cartão de cobrança, prazo hoje", com `Considerar pessoas informadas` em `sim`.

não criei. Perguntei em quais serviços, por que trocar, quem responde, quem é informado e se o cartão antigo sai. O começo é hoje, sem pergunta. Com as respostas, a definição de concluído tem o cartão novo cadastrado e o antigo removido.

## Casos-limite

- Sem lista indicada: use a do mapeamento. Se o mapeamento não a traz, siga `procurar-fonte-de-dados`. Peça e pare só quando a busca não resolver.
- Sem o que será feito, sem link e sem nome: peça e pare.
- Benefício dito na revisão: grave nas observações nessa resposta, com o que já está. Não descarte o fato que ela separou desta tarefa.
- Começo só numa conversa que você não lê: siga o flowchart de Data fora do alcance.
- Prazo vazio e título sem data: diga que está vazio. Não traga data de outra conversa.
- O prazo passou, a tarefa não está concluída e há responsável: avise pelo nome. Não marque concluído.

## Pegadinhas

- "Amanhã", "segunda" e "fim do dia" parecem parte do trabalho. São prazo. Saem do título e vão para o prazo.
- "Ir às gráficas e avaliar opções" e "Sair para ir nas gráficas" parecem o título da mescla. Nenhum permanece, e mesclar não autoriza "Ir às gráficas". A data de criação de uma tarefa não vai para a outra.
- A lista não vir na conversa parece pedir que se pergunte. O mapeamento e `procurar-fonte-de-dados` respondem antes da pessoa.
- Os links já apontam as tarefas. Uma busca na lista traz tarefa que ninguém pediu.
- "Hoje" nas observações parece contexto. É tempo. Sai. A data permanece no prazo.
- O status concluído parece licença para viabilizou. O benefício fica no presente, como viabiliza e amplia. Vai não entra.
- Uma grafia torta parece o nome. Grave a forma correta, por `definir-grafia`.
- O pedido desta conversa parece data inventada. Siga o flowchart de Data fora do alcance.
- O workspace conectado pode ser de outra empresa. A lista vem na execução. Se não estiver nessa conexão, pare. Não use a lista que a conexão mostrou no lugar.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
