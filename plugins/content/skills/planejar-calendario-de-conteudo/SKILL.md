---
name: planejar-calendario-de-conteudo
description: Use essa habilidade sempre que for sugerir o que postar, planejar uma semana de posts, divulgar um evento em vários posts ou retomar o calendário atrasado ou conferir o mix por formato, eixo narrativo e campanha, mesmo sem dizer calendário. NÃO use para definir a estratégia da campanha, escrever roteiro, legenda ou o post de um Reel, cadastrar só a ideia, nem publicar.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.13.0"
  related:
    - criar-carrossel-do-instagram
    - criar-ideia-de-conteudo
    - definir-data-significativa
    - definir-campanha-de-conteudo
    - definir-reel-do-instagram
---

# Planejar calendário de conteúdo

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Formato da data com dia da semana": "terça-feira, 01/09/2026"
# `Empresa do negócio` é o nome do registro do próprio negócio na lista de empresas. Os perfis padrão, um por canal, saem dos perfis sociais dessa empresa.
"Empresa do negócio": ""
# `Perfis por praça` com `sim` quer dizer que a marca tem um perfil por praça: o perfil sai da lista de perfis sociais, pela praça, conforme o mapeamento de dados do projeto.
"Perfis por praça": "não"
# `Referências da estratégia de conteúdo` lista a página da fonte de dados e outras referências com a estratégia de conteúdo original da marca. Uma referência que a pessoa der no pedido vale junto. Sem nenhuma, o objetivo vem só da pessoa.
"Referências da estratégia de conteúdo": []
# `Posts por semana no Instagram` é a frequência mínima. A estratégia da marca pode pedir outra.
"Posts por semana no Instagram": 3
# `Stories por sequência` é a quantidade fixa de uma sequência de stories.
"Stories por sequência": 4
# `Tolerância da virada do dia`: minutos em torno da meia-noite em que o post ainda conta como do dia planejado.
"Tolerância da virada do dia": 15
```
## Instruções

As habilidades do plugin `calendar` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

As listas e o nome de cada propriedade vêm do mapeamento de dados do projeto, no workspace conectado. A lista de posts, a lista de formatos de conteúdo e a lista de eixos narrativos são obrigatórias. Se uma delas não estiver nessa conexão, pare. As fontes que sustentam a pauta entram quando o mapeamento as tem: campanhas de conteúdo, datas significativas, ideias de conteúdo, feedbacks, oportunidades, pontos de contato, viagens, base de conhecimento, marcas, coleções, drops, peças, tendências e tarefas.

```mermaid
flowchart LR
  Q{O pedido é?} -->|o que postar ou planejar| P2[Passo 2]
  Q -->|divulgar evento| P2E[Passo 2]
  Q -->|conferir o mix| P3[Passo 3]
  Q -->|criar ou revisar campanha| C[definir-campanha-de-conteudo]
  P2 --> P3
  P2E --> P4[Passo 4]
  P4 --> P3
  P3 --> P5[Passo 5]
  P5 -->|Reel aprovado| R[definir-reel-do-instagram]
  P5 -->|carrossel aprovado| K[criar-carrossel-do-instagram]
  P5 -->|só guardar a ideia| I[criar-ideia-de-conteudo]
```

### Passo 2

Planejamento não é improviso. Antes de sugerir pauta nova, investigue nesta ordem e pare de criar quando houver material que sirva:

1. O que está agendado na data pedida. Havendo, mostre antes de qualquer proposta.
2. O publicado ou planejado em datas próximas e no mesmo dia e mês de outros anos.
3. O que dá para atualizar, completar ou levar a outro formato: design existente e rascunho.
4. As datas significativas. Uma data anual vale mesmo cadastrada com outro ano, e uma data relevante vem antes de um ritual genérico do calendário. Data que falta segue `definir-data-significativa`.
5. Ideias de conteúdo, feedbacks, pontos de contato, viagens, coleções, drops, peças, tendências e tarefas, à luz das `Referências da estratégia de conteúdo`.

Cada sugestão cita a página que a sustenta e diz por que ela serve melhor que uma pauta nova. Sem fonte, não preencha o dia: uma sugestão de emergência é chamada de contingência, com o dado que a sustenta.

Antes de dizer que um conteúdo não existe, busque por título, tema, formato, projeto, legenda e roteiro, e separe o item exato dos parecidos.

Os status são rascunho, ainda sem decisão; design existente, material visual sem postagem confirmada; planejado, pauta decidida; agendado, com data e hora; e publicado, com prova de que saiu. Registro sem status, ou que contradiz o resto da página, é incerto e não conta como publicado.

A prova de publicado é a URL da postagem. Em canal sem link público, como WhatsApp ou e-mail, vale o link ou o arquivo que comprova o envio. Publicado sem prova não é publicação confirmada, salvo justificativa registrada; mudar um post para publicado pede a URL no mesmo passo. URL em post não publicado é inconsistência a resolver, e link de referência não substitui a URL.

Se um post saiu e a que horas é um fato que a rede mostra: leia-o nela, pela conta que publicou, antes de perguntar à pessoa. Use a data e a hora exatas da página, no fuso da pessoa, e não o tempo decorrido da tela, como "10 h". Confira pela imagem que é a peça certa. Se essa conta não abrir, avise na hora o que impede a leitura e até quando a peça fica no ar, já que um story some em 24 horas. Só então peça o horário ou um print.

Antes de dizer o que falta publicar, releia o registro das peças. Outra sessão pode ter anotado a publicação ou uma decisão de não publicar.

### Passo 3

Monte o mix da janela numa tabela.

- Por formato: a contagem contra a meta mínima e a máxima de 7 dias da página do formato.
- Por eixo narrativo: os eixos e sub-eixos presentes, o eixo que falta e os posts sem eixo.
- Por narrativa: a campanha ou o evento que já ocupa cada semana. A campanha ocupa a janela entre o início e o fim, mesmo antes de ter posts. Um post é da campanha pela relação com ela, quando o mapeamento a tem, ou pela data dentro da janela. Uma semana ocupada por uma narrativa não recebe outra de imediato. Sugira outra janela.

Confira a frequência contra `Posts por semana no Instagram`.

A tabela traz, por post, data, status, assunto, formato, canal e próximo passo, com "a confirmar" no que falta. No celular, ou quando a tabela ficaria larga, use uma lista por data com os mesmos campos.

As datas saem no `Formato da data com dia da semana`.

### Passo 4

Para divulgar um evento, os fatos vêm da página do evento na lista de oportunidades ou de pontos de contato: nome, data, horário e endereço. Sem essa página, pergunte. Não invente nenhum desses fatos.

1. Monte a sequência de posts antes do evento. Cada post tem formato, data sugerida, objetivo e CTA. Cada um diz sozinho o que vai acontecer, a data, o horário, o endereço, por que vale ir e a ação, sem depender de outro post nem dos comentários.
2. A data de cada post é anterior ao evento e não colide com a narrativa que ocupa a semana.
3. Só entram peças prontas para venda segundo a lista de peças.

### Passo 5

Mostre a janela e os posts propostos, cada um com formato, canal, eixo, perfil autor, data, objetivo, fonte, por que agora e o próximo passo. Diga o que falta para decidir e a alternativa mais segura. Diga se é emergência, recuperação de pauta ou calendário; depois de uma emergência, proponha planejar os próximos dias.

Cada post para o Instagram diz que posicionamento da marca comunica, que história conta e que bastidor mostra, como processo, pesquisa ou decisão criativa, e não só o produto pronto. Uma ideia com cara de perfil de hobby vira pauta de valor de marca.

Uma sequência de stories tem `Stories por sequência`, na ordem da estratégia sanduíche: abertura de conexão leve, conteúdo de alto interesse, conversa no Direct e fechamento. O que não couber é condensado ou vira outro formato, salvo se a pessoa pedir exceção.

Quando o formato pedido conflita com outro citado, como carrossel num pedido de stories, confirme qual é antes de seguir. Formato que falta entra na lista de formatos de conteúdo, com o canal, e nunca em outra lista, como a de meios de pagamento.

Perfil de UGC que publica é o perfil autor, e não collab.

Diga que o que está só na conversa ainda não foi registrado. O perfil autor padrão é o perfil da `Empresa do negócio` no canal do formato. Com `Perfis por praça` em `sim`, ele vem da praça do post ou do evento. Não crie nada antes do sim da pessoa.

Com o sim, cada Reel segue `definir-reel-do-instagram`, e cada carrossel, `criar-carrossel-do-instagram`. Outro formato entra na lista de posts como rascunho, com assunto, formato, eixo, perfil autor, data aprovada e observações editoriais. Não escreva a legenda desse post.

A peça que já está pronta entra como design existente, com o arquivo anexado e a legenda que ela já tem. Se a pessoa decidiu segurá-la, deixe a data vazia e escreva nas observações quem decidiu, quando, e que publicar pede um novo sim.

Post de campanha leva a relação com ela, que `definir-campanha-de-conteudo` cria quando falta, e guarda só a execução da peça, não a estratégia.

### Passo 6

Na retomada de um calendário atrasado, post planejado com data passada não fica na data antiga: reagende, reaproveite, transforme em ideia ou aprendizado, ou apague, com o sim da pessoa. Chamada de véspera e cobertura de evento que passou viram bastidor, checklist ou insumo para o próximo evento. A retomada parte de hoje, explica a nova direção e não tenta repor os dias perdidos.

A data de um post é o dia em que ele sai, e não o planejado. Leia o relógio por comando antes de dizer de que dia ele é. Até a `Tolerância da virada do dia` depois da meia-noite, vale o dia planejado. Depois dela, vale o dia novo, mesmo de madrugada: avise antes da publicação.

Quando a data muda, corrija-a em todo lugar em que ela aparece: o registro, o nome da pasta, a cartela e a descrição de cada foto e vídeo. Releia a arte e a legenda e troque "hoje", "amanhã" ou o dia da semana que ficou errado. Se o dia novo já tem posts, diga quantos posts o dia passa a ter e em que ordem saem.

### Passo 7

Valide antes de mostrar. Corrija e repita até passar.

- [ ] Cada sugestão cita a fonte.
- [ ] Nenhum rascunho, planejado ou design existente foi contado como publicado.
- [ ] A contagem por formato foi comparada com as metas.
- [ ] O eixo que falta e os posts sem eixo foram ditos.
- [ ] Nenhuma semana recebeu duas narrativas.
- [ ] Os fatos do evento vieram da página do evento.
- [ ] O agendado da data foi conferido antes de qualquer pauta nova.
- [ ] Cada linha tem formato e canal.

## Problemas comuns

### Pauta improvisada

Se você sugerir um tema novo sem olhar a lista de posts e as fontes, o calendário repete o que já existe e perde o que já estava pronto.

1. Investigue na ordem do Passo 2.
2. Cite a fonte de cada sugestão.

### Rascunho contado como publicado

Se você contar rascunho, planejado ou design existente como post que saiu, o mix parece cheio e a semana fica vazia.

1. Conte como publicado só o post com a prova de publicação.
2. Separe intenção de agendado e de publicado na tabela.

### Pergunta que a rede responde

Se você perguntar a que horas o post saiu, a pessoa procura à mão um dado que a conta da marca mostra.

1. Leia a data e a hora na rede, pela conta que publicou.
2. Pergunte só quando a leitura não for possível, e diga o motivo.

### Narrativas misturadas

Se você encaixar uma campanha nova numa semana que já tem outra narrativa, as duas competem e nenhuma fica clara.

1. Veja a narrativa de cada semana.
2. Sugira a próxima janela livre e espere o sim.

### Post da madrugada com a data de ontem

Se você mantiver o dia planejado num post que sai às 2h, o registro diz um dia e a rede mostra outro.

1. Compare o relógio com a `Tolerância da virada do dia`.
2. Passe o post para o dia em que ele sai, em todos os lugares.

### Post criado sem aprovação

Se você criar os posts antes do sim, a lista de posts ganha datas que a pessoa não aprovou.

1. Mostre a proposta.
2. Crie só depois do sim.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o que a gente posta essa semana?

A tabela mostrou 0 Reels na semana, abaixo da meta mínima de 1, e nenhum post no eixo de produto. A sugestão reaproveita uma ideia de conteúdo guardada e um design existente, cada um com o link da página. Nada foi criado antes do sim.

### quero divulgar as peças para quem vai a este evento

Os fatos vieram da página do evento. A semana atual já tinha outra narrativa, então a sequência começou na semana seguinte: um Reel de looks, stories de conversa e um carrossel, todos antes do evento, só com peças prontas para venda. A pessoa aprovou a janela, e o Reel seguiu para a habilidade do Reel.

## Casos-limite

- A lista de posts está quase vazia ou foi pouco usada: o levantamento diz isso e parte das fontes.
- O evento não tem página: pergunte antes de montar a sequência.
- A pessoa pede para encaixar já, mesmo com outra narrativa na semana: mostre o conflito e siga a escolha dela.
- O post não tem eixo: liste na tabela e sugira o eixo.
- A janela não foi dada: use os próximos 7 dias, a janela das metas do formato.

## Pegadinhas

- A lista de posts pode guardar registros antigos ou de planos futuros. Só a prova de publicação mostra que saiu, e o status publicado sozinho não basta.
- Uma semana sem Reels parece livre. Ela pode já estar ocupada por outra narrativa em outro formato.
- Um evento aprovado parece pedir post imediato. A janela respeita a narrativa que já ocupa a semana.
- Eixo e sub-eixo estão na mesma lista. O sub-eixo complementa um eixo.
- Uma campanha planejada ainda sem posts parece deixar a semana livre. A janela dela já está ocupada.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
