---
name: definir-campanha-de-conteudo
description: Use essa habilidade sempre que for criar, revisar, acompanhar, retomar, registrar onde parou ou encerrar uma campanha de conteúdo, inclusive a ancorada numa campanha de vendas ou de LIVE de uma plataforma, a janela, as etapas por semana, as métricas e promover uma pauta, mesmo sem dizer campanha. NÃO use para criar os posts da campanha, conferir o mix do calendário, escrever roteiro ou legenda, nem cadastrar a data significativa.
metadata:
  author: jimmyandrade
  version: "0.11.1"
  related:
    - escrever-copywriting
    - planejar-calendario-de-conteudo
    - delegar-aviso-de-plataforma
  models:
    - campanha-de-conteudo
---

# Definir campanha de conteúdo

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Formato da data com dia da semana": "terça-feira, 01/09/2026"
# `Habilidade de tom de voz` vazia quer dizer que a promessa e o CTA seguem só esta habilidade.
"Habilidade de tom de voz": ""
# `Referências da estratégia de conteúdo` lista a página da fonte de dados e outras referências com a estratégia de conteúdo original da marca. Uma referência que a pessoa der no pedido vale junto. Sem nenhuma, o objetivo vem só da pessoa.
"Referências da estratégia de conteúdo": []
```
## Instruções

As habilidades do plugin `messages` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

A lista de campanhas de conteúdo e o nome de cada propriedade vêm do mapeamento de dados do projeto, no workspace conectado. Se a lista não estiver nessa conexão, pare. Este texto usa os conceitos: o nome da campanha, o status, o início e o fim. Os status são rascunho, planejada, em andamento e encerrada. A lista de posts e a lista de datas significativas entram quando o mapeamento as tem.

A campanha é a narrativa estratégica de uma janela. Ela se desdobra em vários posts. É campanha a iniciativa com conceito, período, objetivo, público, promessa ou vários desdobramentos, como data comercial, lançamento, coleção ou drop; é post a peça única que se publica. Pedido com os dois cria a campanha primeiro e o post como desdobramento. Na dúvida, pergunte, explicando a diferença.

Uma campanha tem vários posts, e um post é de no máximo uma campanha. A ligação é uma relação entre as duas listas, visível dos dois lados. Um link no texto não a substitui. Sem a relação no mapeamento, procure-a no esquema das duas listas:

- **Existe:** use-a e proponha completar o mapeamento. Não crie a segunda.
- **Não existe:** proponha criá-la, com o limite de uma campanha por post. Com o sim da pessoa, crie-a, ponha-a no mapeamento e ligue os posts que já existem.

Antes de criar, busque a campanha pelo nome, pela janela, pelo tema, pela coleção, pelo drop, pela oportunidade e pela data significativa. Se já existe, revise essa página.

```mermaid
flowchart LR
  Q{O pedido é?} -->|nova campanha| P2[Passo 2]
  Q -->|pauta que cresceu| PR[Passo 2: promover]
  Q -->|revisar ou acompanhar| P4[Passo 4]
  P2 --> P3[Passo 3]
  PR --> P3
  P3 --> T[Habilidade de tom de voz]
  T --> P4
  P4 -->|quebrar em posts| C[planejar-calendario-de-conteudo]
  P4 -->|algo saiu, mudou ou parou| P5[Passo 5]
```

### Passo 2

Defina a janela.

1. Ancore a campanha numa data significativa ou numa campanha de uma plataforma de vendas, como a oferta de fim de ano de um marketplace, quando houver uma. A data de referência, ou as datas da plataforma, e o link vão no corpo.
2. Se a data de referência deste ano já passou, use a próxima ocorrência e diga a troca.
3. A janela não se sobrepõe a outra campanha nem a outra data significativa com narrativa própria. Comece depois dela e diga o motivo.
4. Não invente data. Sem data de referência nem janela dada pela pessoa, pergunte.

Uma pauta da lista de posts que ganhou janela própria e vários desdobramentos vira campanha. A campanha nova registra a origem no corpo. Não apague o post de origem.

### Passo 3

Leia o modelo de saída `campanha-de-conteudo` quando for gerar a saída.

O objetivo editorial parte das `Referências da estratégia de conteúdo`. A estratégia da campanha fica no corpo da página: conceito, promessa, público, objetivo editorial, etapas por semana, desdobramentos por formato e canal, CTA principal, cadência e decisão editorial. Cada etapa tem a função editorial, os conteúdos sugeridos e as métricas. A promessa, o CTA e todo texto que o público vai ler, como legenda, texto de tela, anúncio e saudação, nascem em `escrever-copywriting` e depois passam pela `Habilidade de tom de voz`.

Na campanha ancorada numa plataforma, o corpo traz também o que a plataforma exige para entrar: o prazo de inscrição, o preço-alvo, o estoque, os anúncios exigidos com o custo do anúncio automático, e as LIVEs com a missão e a duração. O aviso que trouxe a campanha segue `delegar-aviso-de-plataforma`, que abre a tarefa com responsável e prazo.

Quando a campanha tem mídia paga, como verba, público, anúncio, impulsionamento ou métrica de anúncio, acione o subagente `gestao-de-trafego-pago` antes de escrever essa parte, e leve ao corpo a recomendação em linguagem simples. A verba é decisão da pessoa.

### Passo 4

O status segue a janela. Sem janela, rascunho. Com a janela no futuro, planejada. Dentro da janela, em andamento. Depois do fim, encerrada. Ao revisar, mude o status que a data já mudou e diga a mudança.

Para quebrar a campanha em posts, siga `planejar-calendario-de-conteudo`. Esta habilidade não cria posts.

Ao retomar uma campanha, leia a seção "Onde paramos" e os posts dela antes de propor algo. O que a página diz estar sem aprovação continua sem aprovação.

### Passo 5

Registre onde a campanha parou. Outra sessão, outra conta ou outra pessoa vai continuar o trabalho sem ver esta conversa nem a pasta deste computador. Registre na mesma rodada em que uma peça sai, fica em espera, muda ou é descartada, e sempre que a pessoa toma uma decisão sobre a campanha, sem esperar que ela peça.

1. Junte o que foi feito. Se outra sessão trabalhou na campanha, leia o que ela fez. Confira na fonte cada pendência antes de repeti-la.
2. Ponha o que é de uma peça no post dela: texto da arte, legenda, figurinha, produto, origem da imagem, data e hora, prova da publicação e decisão. A peça que ainda não está na lista de posts entra por `planejar-calendario-de-conteudo`. Ligue cada post à campanha pela relação do Passo 1. Se ele já é de outra campanha, mostre as duas e pergunte antes de trocar.
3. Ponha o que é da campanha na seção "Onde paramos" do modelo `campanha-de-conteudo`, no topo da página: a situação de cada peça com o link, o que falta, os anúncios, os aprendizados, as regras combinadas e as conversas em aberto.
4. Anexe os arquivos às páginas. No post, só o que vai ao ar fica na propriedade de mídias, e as outras versões, na de mídias de referência. Um caminho de pasta local não serve para quem retoma.
5. Escreva como não conferido o que você não conferiu, e como não aprovado o que a pessoa não aprovou.
6. Atualize a seção em vez de criar outra. Ela vale onde o resto da página divergir, e o texto antigo fica.

Um registro só na conversa, na memória ou num arquivo local não conta como registrado.

Quando a pessoa perguntar o que ficou pendente, a lista vem da página, e não da lembrança da conversa. Leia "Onde paramos" e o post de cada peça que vai citar, compare com o que esta sessão fez e acerte a página antes de responder:

- **Falta na página:** registre a pendência.
- **Já foi feito:** troque só essa linha, com a data e a hora.
- **Não é da campanha**, como uma decisão sobre o computador da pessoa: diga que o item não está na página e proponha onde registrá-lo.

A resposta traz o link da página e diz o que você acertou nela.

### Passo 6

Valide antes de mostrar. Corrija e repita até passar.

- [ ] A janela tem início e fim, ou a campanha está em rascunho.
- [ ] A janela não se sobrepõe a outra campanha nem a outra data com narrativa própria.
- [ ] A data de referência é deste ano ou da próxima ocorrência.
- [ ] Cada etapa tem função editorial, conteúdos sugeridos e métricas.
- [ ] O status bate com a janela.
- [ ] A parte de mídia paga, quando existe, passou pelo subagente `gestao-de-trafego-pago`.
- [ ] A campanha de plataforma traz prazo de inscrição, preço-alvo, estoque, anúncios e LIVEs.
- [ ] Numa campanha que já começou, a seção "Onde paramos" tem data e hora, e cada peça tem um post com o arquivo e a situação.
- [ ] Todo post da campanha aparece nela pela relação.
- [ ] Você releu as páginas gravadas, e nenhuma depende de um arquivo local ou desta conversa.

Mostre o link da página, a janela no `Formato da data com dia da semana`, o status e o que ficou pendente.

## Problemas comuns

### Campanha cadastrada como post

Se você registrar a estratégia de uma campanha como um post na lista de posts, ela perde o nível estratégico e some no meio dos posts.

1. Crie a campanha na lista de campanhas.
2. Registre a origem no corpo.
3. Deixe os posts para `planejar-calendario-de-conteudo`.
4. Se o post já foi criado, ajuste-o como desdobramento, sem justificar o registro errado.

### Janela sobreposta

Se você abrir a campanha durante outra narrativa, as duas competem pela mesma semana.

1. Veja as campanhas e as datas significativas perto da janela.
2. Comece depois da outra narrativa e diga o motivo.

### Estado da campanha só no computador

Se você guardar as artes, as decisões e as pendências só numa pasta ou na conversa, outra conta retoma do zero, repete perguntas e pode publicar o que estava em espera.

1. Siga o Passo 5 com tudo o que já foi feito, e não só com a última decisão.
2. Anexe os arquivos aos posts.
3. Releia as páginas como quem não viu a conversa.

### Pendência respondida de memória

Se você listar as pendências pelo que lembra da conversa, a resposta pede o que outra sessão já fez, e a página fica sem o que só você sabe.

1. Leia a página e os posts antes de listar.
2. Acerte a página e só então responda.

### Data de referência vencida

Se você mantiver a data do ano que já passou, a campanha fica planejada para o passado.

1. Use a próxima ocorrência da data significativa.
2. Ajuste a janela e diga a troca.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### planeje a campanha de Black Friday

A campanha entrou como planejada, com janela de 4 semanas que começa depois de outras duas datas com narrativa própria, para não misturar narrativas. O corpo traz as etapas por semana, cada uma com função editorial, conteúdos sugeridos e métricas, a cadência e o pico na data principal. Os posts ficaram para a habilidade de calendário.

### essa pauta de Dia dos Pais virou algo maior, transforma em campanha

A pauta virou campanha, com a origem registrada no corpo. A data do ano corrente já tinha passado, então a janela foi ancorada na próxima ocorrência, com o link da data significativa. O post de origem ficou na lista de posts.

## Casos-limite

- A campanha não tem data significativa: a janela vem da pessoa. Sem ela, pergunte.
- Duas campanhas querem a mesma janela: mostre o conflito e deixe a pessoa escolher.
- A janela já começou e o status diz planejada: mude para em andamento e diga.
- A pessoa pede os posts da campanha: siga `planejar-calendario-de-conteudo`.
- A data significativa ainda não está na lista: peça para cadastrar antes de ancorar.
- A pessoa decide não publicar uma peça pronta: registre a espera no post e na campanha, com a decisão, e diga até quando o texto da peça vale.
- A campanha da plataforma já passou: registre como perdida no corpo da próxima edição, quando houver, e não abra tarefa.

## Pegadinhas

- Uma pauta grande na lista de posts parece só um post. Com janela própria e vários desdobramentos, ela é campanha.
- A data de referência copiada de outro ano parece valer. Ela é da próxima ocorrência.
- Uma data significativa sem campanha parece deixar a janela livre. Ela pode ter narrativa própria.
- O status planejada parece permanente. Ele muda quando a janela começa e quando termina.
- Um registro local completo parece bastar. Quem retoma em outra conta não o vê.
- Uma pergunta curta sobre verba ou impulsionamento parece não precisar de consultoria. Ela passa pelo subagente `gestao-de-trafego-pago` do mesmo jeito.
- Entrar na campanha de uma plataforma parece grátis. Algumas exigem anúncio ativo e cobram um anúncio automático de quem não configura a tempo.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
