---
name: revisar-oportunidade
description: Revisa o conteúdo, o corpo e as anotações de uma edição que já existe, preserva o bloco e o callout e passa cada fato para a propriedade certa. Registra a resposta da organização com feedback ou seleção. Usada ao revisar, limpar, consolidar ou atualizar uma edição, ou ao colar essa resposta. NÃO serve para cadastrar a edição, o grupo ou a programação, nem para inscrever ou criar a tarefa.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-update-page notion:notion-create-comment
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.7.0"
  related:
    - criar-oportunidade
    - procurar-oportunidade
    - definir-grupo-de-oportunidades
    - definir-cronograma
    - ler-conversa-no-whatsapp
    - definir-empresa
    - definir-inscricao
    - criar-ideia-de-conteudo
    - definir-tarefa
---

# Revisar oportunidade

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Formato da data com dia da semana": "terça-feira, 01/09/2026"
```
## Instruções

As habilidades do plugin `content` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

A lista de oportunidades e o nome de cada propriedade vêm do mapeamento de dados do projeto, no workspace conectado. Se a lista não estiver nessa conexão, pare. Não use a lista de outro workspace. Este texto usa os conceitos: o título da edição, a sugestão de título, o corpo da edição, o bloco de anotações, o callout de orientações, a regra de participação por dia, as notas de curadoria, a decisão humana e o grupo da edição.

A edição precisa existir. Saber se ela existe fica com `procurar-oportunidade`, e cadastrá-la fica com `criar-oportunidade`. O grupo fica com `definir-grupo-de-oportunidades`. Não preencha fórmula, rollup nem botão. Não invente categoria nem prioridade.

### Passo 2

Na edição, bloco de anotações, reunião, transcrição, resumo ou outro bloco de notas da pessoa fica inteiro. Não sugira apagar, arquivar, substituir, ocultar nem remover. O bloco é evidência, mesmo quando um fato dele também cabe numa propriedade.

Na revisão do conteúdo, do corpo ou das anotações, leia o bloco para preencher a propriedade que a lista já tem. Data, localidade, empresa ou local, canal, links, taxa, variações de nome e decisão humana entram só quando o bloco afirma um valor que a propriedade já aceita.

O comentário analítico vai nas notas de curadoria. O bloco não vira checklist, resumo nem texto operacional, e não se copia de novo no corpo. Se o bloco não basta para afirmar, a propriedade fica vazia e a pendência fica nas notas de curadoria. Não invente o dado nem a propriedade. O bloco do grupo fica com `definir-grupo-de-oportunidades`.

Texto que uma automação deixou no corpo, como o aviso de que a página foi criada para prospecção ou uma lista do que verificar, não é bloco da pessoa. Faça cada verificação que ele pede numa fonte, grave o resultado na propriedade ou nas notas de curadoria, com o que faltou e o canal para perguntar, e só então tire o texto do corpo.

Uma nota que diz que um arquivo da edição ainda não foi lido, como o PDF do formato de seleção, a tabela de preços ou o mapa, e uma suspeita sobre o formato ou a taxa são verificações pendentes. Leia o arquivo antes de afirmar o formato, a taxa ou o fit, por `ler-conversa-no-whatsapp` ou pela fonte que o trouxe. Se o canal não entrega o arquivo, peça à pessoa o sim para baixá-lo ou o arquivo, e diga o que a leitura do grupo já confirmou. Grave o resultado nas propriedades e nas notas de curadoria, e a suspeita só sai da nota quando a fonte a confirma ou a contradiz.

Quando o mapeamento tem a sugestão de título e o título da edição difere do valor dela, copie o valor para o título.

O cronograma da edição é preenchido sempre, também quando o negócio não vai participar. Edição sem etapa, ou com marco datado nas notas de curadoria, num comentário ou no bloco que o cronograma ainda não tem, é completada por `definir-cronograma` na mesma revisão.

### Passo 3

Se a página tem um callout com orientações de preenchimento ou governança, preserve-o integralmente ao revisar, limpar ou migrar o corpo. Se ele não existe e a pessoa pede para organizar o corpo, avise antes de concluir.

### Passo 4

Ao revisar ou migrar o corpo, uma possível ação de conteúdo, como bastidores, enquete, cobertura, look ou collab de post, vira ideia pela `criar-ideia-de-conteudo` e, se exige execução, tarefa pela `definir-tarefa` ligada à oportunidade, ambas com data. Sem data segura, pergunte.

A leitura estratégica de fit e de relação estética vai para as notas de curadoria como síntese permanente, sem checklist.

### Passo 5

A intercorrência da edição, como um problema com o local do estande, vai num comentário da edição, não no corpo nem nas notas de curadoria. O comentário começa pela data e hora do fato, e cada fato novo é um comentário novo, para os comentários formarem a linha do tempo.

### Passo 6

A mensagem que a organização mandou, colada ou lida, com feedback, resposta de seleção, aceite, recusa, lista de espera, pedido de complemento, objeção, critério de curadoria ou orientação, é evidência operacional: registre-a, e não a deixe só numa leitura solta no chat.

Primeiro identifique a edição, o grupo e a empresa a que ela se refere, pelo nome do evento, a organização, o perfil, o link, a data, a cidade, o canal e o histórico. Com dúvida entre duas ou mais possibilidades, pare e pergunte antes de registrar.

```mermaid
flowchart LR
  I{O que a informação é?} -->|vale só para esta edição| E[Edição]
  I -->|estável ou recorrente do evento| G[Grupo]
  I -->|sobre a organização ou o local| C[Empresa]
```

Na edição entram prazo, status, resposta de curadoria, condição de participação, taxa, local, canal de inscrição e próximos passos. No grupo entram critério geral de curadoria, padrão de seleção, perfil de marcas aceitas, regra permanente e aprendizado para as próximas edições. Na empresa entram a forma de trabalho, a preferência de comunicação, a reputação, a restrição e a exigência geral. Mensagem de mais de uma natureza é repartida entre os destinos, com o contexto para rastrear.

Atualize antes as propriedades que já existem em cada destino. O contexto, a justificativa, a ressalva e o que não tem propriedade vão em comentário datado, com a data no texto e um fato por comentário. O comentário traz uma síntese fiel: quem enviou, o canal, a data, o conteúdo relevante, a leitura objetiva e o impacto na decisão. Não invente motivo de seleção ou de reprovação que a mensagem não trouxe.

A regra de participação por dia que a fonte afirma vai na propriedade da edição, com quem afirmou e a data num comentário. O grupo só a recebe quando a organização diz que vale para todas as edições. Sem fonte, ela fica não informada e a pendência vai nas notas de curadoria.

Prazo, data de envio, horário, mudança de programação e retorno recebido ficam no comentário, e as notas de curadoria só recebem a síntese estável. Na dúvida se a informação é estável ou do momento, trate como do momento.

A data e o horário de um marco, como o prazo da inscrição, o resultado, a montagem ou a abertura, entram também no cronograma, por `definir-cronograma`. O comentário guarda de onde a informação veio, e a etapa guarda a data. Um não substitui o outro.

Diferencie o feedback da resposta oficial. Só a mensagem que confirma vaga, aceite, credenciamento ou instrução conclusiva é seleção. A inscrição enviada que a organização diz que não foi selecionada, ou que ficou em lista de espera sem confirmar a participação, é não seleção. Organização que vai avaliar, pede material ou dados, mostra interesse sem confirmar vaga ou encaminha a conversa a outra pessoa é negociação em análise.

O resultado da inscrição segue `definir-inscricao`. A mensagem ambígua entra como ambiguidade, e a decisão humana continua com a pessoa. O feedback útil que não muda o status entra no destino certo sem forçar uma mudança.

Antes de concluir, releia as propriedades de observação e mova para comentário o que ficou nelas sobre prazo, data, horário, decisão datada ou acompanhamento.

### Passo 7

Quando a pessoa pergunta se há oportunidade de um tipo, num lugar e numa data, diga a edição exata de cada uma: o grupo, o local, a data, o formato, a regra de participação por dia, a taxa e o prazo da seleção, e se a seleção já fechou. Confirme na fonte o que a nota só suspeita antes de responder, e não devolva a nota como resposta.

Mostre a edição, o que passou do bloco para cada propriedade, o que ficou pendente nas notas de curadoria e o link. Data de evento, compromisso ou prazo sai no formato da data com dia da semana, calculado com a data, o horário e o fuso do evento. Sem horário ou sem fuso, e se o dia puder mudar, peça. Não invente.

Se a fonte trouxer um dia da semana incompatível com a data, sinalize e não grave. A decisão humana fica com a pessoa e não vira pergunta nem pendência na resposta.

## Problemas comuns

### Bloco de anotações removido

Se você apagar, arquivar, substituir, ocultar ou remover o bloco de anotações ao revisar a edição, a evidência da pessoa some.

1. Mantenha o bloco inteiro, com o mesmo texto.
2. Fato estruturável pode ir para a propriedade.
3. Não copie o bloco de novo no corpo.

### Callout apagado

Se você limpar o corpo e apagar o callout de orientações, quem preenche a próxima edição perde a regra de governança.

1. Preserve o callout integralmente.
2. Sem callout e com pedido para organizar o corpo, avise antes de concluir.
3. Não reescreva o callout.

### Intercorrência nas notas

Se você gravar uma intercorrência nas notas de curadoria ou no corpo, a linha do tempo da edição se perde.

1. Grave a intercorrência num comentário da edição.
2. Comece o comentário pela data e hora do fato.
3. Cada fato novo é um comentário novo.

### Arquivo pendente repassado como resposta

Se você responder com a nota de curadoria que diz que o PDF da edição ainda não foi lido, a pessoa decide uma viagem ou uma venda sem saber qual é a edição nem o formato.

1. Leia o arquivo, ou a leitura do grupo, antes de responder.
2. Diga a edição exata, o formato, a taxa e se a seleção fechou.
3. Se o arquivo não vem, peça o sim para baixá-lo e diga o que já está confirmado.

### Data só no comentário

Se você gravar o prazo ou o horário só no comentário, o cronograma da edição fica vazio ou velho, e ninguém vê o marco chegar.

1. Registre a origem no comentário.
2. Grave ou atualize a etapa por `definir-cronograma`, haja ou não participação.

### Feedback lido e não registrado

Se você só comentar no chat a resposta da organização, o aprendizado some e a próxima edição repete a pergunta.

1. Identifique a edição, o grupo e a empresa, ou pergunte quando houver dúvida.
2. Passe cada trecho ao destino do Passo 6, com as propriedades antes do comentário.
3. Grave a síntese fiel em comentário datado e releia as notas de curadoria.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a organização respondeu: o perfil da marca foi bem avaliado, mas as vagas fecharam e ela entrou na lista de espera

Identifiquei a edição pelo nome e pela data da mensagem. Tratei como não seleção, porque a lista de espera não confirma a participação. A síntese, com quem enviou, o canal, a data e o motivo que a organização deu, ficou em comentário datado na edição. O critério de curadoria, que vale para as próximas edições, foi para o grupo. A decisão humana ficou como estava.

### revise as anotações da edição. O bloco diz que o evento foi em Cidade Exemplo, sem dia e sem valor.

Localidade só entra se a página já existe. Data e taxa ficaram vazias. A pendência ficou nas notas de curadoria. O bloco ficou inteiro.

### limpe o corpo da edição. A página tem um callout de orientações de preenchimento.

Reorganizei o corpo e preservei o callout integralmente. O bloco de anotações ficou inteiro, e a ação de bastidores virou ideia de conteúdo com data.

### o estande do Festival Rota Sul ficou fora do mapa aprovado

Gravei um comentário na edição, começando pela data e hora do fato. Não escrevi a intercorrência no corpo nem nas notas de curadoria.

## Casos-limite

- A edição não existe: siga `procurar-oportunidade` e, se faltar, `criar-oportunidade`. Não revise o que não existe.
- A página já tem bloco de anotações, reunião, transcrição ou resumo: ele fica inteiro. Um fato dele pode ir para a propriedade.
- O bloco não afirma o valor: a propriedade fica vazia. A pendência vai nas notas de curadoria.
- O callout não existe e a pessoa pede para organizar o corpo: avise antes de concluir.
- Ação de conteúdo sem data segura: pergunte a data antes de criar a ideia ou a tarefa.
- Intercorrência na edição: comentário datado na página. Não vai no corpo nem nas notas de curadoria.
- A mensagem da organização serve a duas edições ou a dois grupos: pare e pergunte antes de registrar.
- A mensagem traz datas de uma edição de que o negócio não vai participar: as etapas entram no cronograma do mesmo jeito.
- A mensagem é ambígua entre feedback e seleção: registre a ambiguidade em comentário e não mude a decisão humana.

## Pegadinhas

- O bloco de anotações parece rascunho que a limpeza apaga. Ele é evidência da pessoa. A propriedade recebe a cópia, e o bloco permanece.
- Uma lista "Verificar" no corpo parece anotação da pessoa. Quando uma automação a escreveu, ela é tarefa: a verificação é feita, o resultado vai às notas de curadoria e a lista sai.
- O callout parece texto de rascunho do corpo. Ele guarda as orientações de preenchimento e a governança da página.
- A intercorrência parece nota de curadoria. As notas guardam a síntese permanente. O fato do dia é comentário.
- A lista de espera parece quase uma aprovação. Sem confirmação de participação, é não seleção.
- A resposta da organização parece caber só na edição. O critério que vale para o evento todo vai ao grupo, e o que é da organização vai à empresa.
- Uma nota "ainda não lido" parece pendência que a próxima revisão resolve. Ela barra a resposta de hoje: leia o arquivo, ou diga que não o leu e peça o sim para baixá-lo.
- Revisar parece poder cadastrar o que falta. O cadastro fica com `criar-oportunidade`, e o grupo com `definir-grupo-de-oportunidades`.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
