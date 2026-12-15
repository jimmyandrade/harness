---
name: definir-negociacao
description: Use essa habilidade sempre que for registrar uma conversa com empresa ou pessoa, por WhatsApp, e-mail ou reunião, inclusive a que você acabou de enviar, ou antes de perguntar algo que essa conversa já pode ter respondido, como data, horário, valor, combinado ou canal anterior, mesmo sem dizer negociação. NÃO use para achar o e-mail, gravar o evento na agenda, organizar o ponto de contato, redigir a mensagem, nem cadastrar a oportunidade.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-get-comments notion:notion-create-comment notion:notion-create-pages notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.15.0"
  related:
    - abordar-contato
    - acompanhar-retornos-pendentes
    - criar-ponto-de-contato
    - definir-agenda
    - definir-empresa
    - definir-pessoa
    - diagnosticar-funil
    - evoluir-habilidade
    - inscrever-na-oportunidade
    - registrar-atendimento
    - organizar-ponto-de-contato
    - procurar-antes-de-perguntar
    - procurar-email
    - perfilar-tom-de-voz
    - procurar-oportunidade
    - redigir-com-tom-de-voz
    - rotular-item
    - sincronizar-cronograma
    - usar-whatsapp-web
---

# Definir negociação

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Modo de aprendizado` diz se a habilidade pergunta antes de evoluir ou evolui sozinha.
"Modo de aprendizado": "perguntar"
# `Ordem dos canais de execução` é a ordem em que a habilidade tenta ler ou enviar uma mensagem ou fazer uma inscrição. `MCP conectado` já responde na sessão; `MCP a conectar` é o servidor MCP oficial do serviço, ainda não ligado.
"Ordem dos canais de execução": ["MCP conectado", "MCP a conectar", "linha de comando", "API", "navegador do app", "extensão do navegador"]
```

## Instruções

### Passo 1

Conversa ligada a um negócio, como cotação, proposta, parceria ou venda, fica na página da negociação, na lista de negociações. Conversa sem negócio, como convite, agradecimento ou networking, fica na discussão da página da pessoa, e na da empresa quando há uma. Não crie negociação para ela.

Leia a descrição da lista de negociações no esquema antes de gravar: se ela proíbe o contato com a organização de uma oportunidade, como a de uma feira, esse contato não é negociação. Ele fica na discussão da página da pessoa e na da empresa organizadora, e a inscrição fica na página da inscrição.

Os nomes das listas e das propriedades vêm do mapeamento de dados do projeto, ou dos parâmetros das instruções do projeto onde a ferramenta não lê o mapeamento. Este texto usa os conceitos: negociação, pessoa, empresa, cronograma, inscrição, empresa abordada, pessoa abordada e oportunidade. Se o nome da lista não estiver no mapeamento nem nos parâmetros, use `procurar-antes-de-perguntar`, dizendo para que serve a lista. Se a lista não estiver no workspace conectado, pare e peça. Não adivinhe o nome.

```mermaid
flowchart LR
  Q{O pedido é?} -->|registrar troca de mensagem ou reunião| R[Passo 2]
  Q -->|pergunta sobre oportunidade, ponto de contato, viagem ou horário| C[Passo 4]
  Q -->|achar o e-mail| E[procurar-email]
  Q -->|gravar data ou horário no cronograma| S[sincronizar-cronograma]
  Q -->|evento com horário na agenda| A[definir-agenda]
  Q -->|planejar o ponto de contato| P[organizar-ponto-de-contato]
  Q -->|texto para a empresa ou pessoa| T[redigir-com-tom-de-voz]
  Q -->|sem registro ou abordagem nova| B[abordar-contato]
```

### Passo 2

Com negócio, a negociação é uma por oportunidade, a edição com data. Ache a negociação dessa oportunidade antes de criar outra. Uma edição nova da mesma empresa e da mesma pessoa é negociação nova: ela cita o link da anterior e não herda o histórico, que fica na antiga. Ligue a página à empresa abordada, à pessoa abordada e a uma só oportunidade. Se uma segunda pessoa da mesma empresa falar, confira no schema se a pessoa abordada aceita mais de uma antes de somar. Se não aceitar, pergunte.

Negociação que nasceu de uma ata de reunião, com o nome padrão e as propriedades vazias, não está pronta. Complete-a já: o nome diz o que se negocia e com quem, a data de início é a do primeiro contato, e a empresa abordada e a pessoa abordada vêm dos cadastros. O que a ata decidiu vira comentário datado. O que nenhuma fonte diz fica vazio, com aviso.

Outra empresa que passa a cotar o item que a primeira não faz é negociação própria. A da primeira registra a mudança.

Especificação passada ou combinada numa negociação, como grade, cores, modelagem, quantidade, prazo ou tamanho do lote, vai para a página da negociação no sistema de conhecimento do projeto, em comentário datado, ou na propriedade própria quando existe. A memória do assistente e a conversa não a guardam: só o sistema de conhecimento a mostra à pessoa e às outras sessões. Grave-a na mesma resposta em que chega e diga o link.

### Passo 3

Quando a pessoa só avisa que alguém entrou em contato por um canal, como uma DM do Instagram, sem colar o texto, não peça o texto. Leia a conversa você mesmo, pela `Ordem dos canais de execução`, e passe ao canal seguinte só quando o anterior não existir ou falhar. Sem MCP conectado, o navegador do app e a extensão leem a conversa na conta já logada. Peça a colagem só quando nenhum canal ler, dizendo o que falhou em cada um.

Grave cada troca como um comentário na discussão da página da negociação, ou da pessoa quando não há negócio, uma por data ou bloco de mensagens. Comece com `Data da mensagem:` e a data, ou `Data do registro:` quando for uma ação do negócio sem mensagem, e diga o canal e quem falou. Resuma os fatos: datas, horários, valores, decisões e pendências. Cite entre aspas só a frase cuja grafia importa, como um horário dito de outro jeito. Antes de gravar, leia os comentários e não repita a mensagem.

Depois de gravar, ou quando outra sessão disser que gravou, leia o texto do comentário com a busca de comentários: a página só mostra quantas discussões existem. Diga que o registro está feito só depois de comparar o comentário com a troca (data, canal, quem falou, texto e pendência).

Não deduza o canal da mensagem. Se a pessoa não o disse e a evidência não deixa claro se veio por Instagram, WhatsApp, e-mail ou outro, pergunte o canal antes do primeiro registro. Antes de concluir, compare o canal e o identificador gravados com a evidência e corrija qualquer dedução.

Com o canal WhatsApp confirmado, veja se o número foi dado. Sem ele, leia-o no WhatsApp Web, por `usar-whatsapp-web`, e só pergunte se nada o traz. Sem o número, escreva "número de WhatsApp pendente de confirmação" no comentário, sem preencher o telefone com dado incerto nem reaproveitar outro número.

Quando a pessoa entrega o histórico de uma conversa, como exportação, zip, print ou texto colado, ela pede também, sem dizer, que tudo o que faz sentido nele fique na fonte de dados, na mesma rodada e sem perguntar. Leia o histórico todo, leia antes os comentários que já existem e grave um comentário datado por data ou bloco de mensagens, com a pendência de cada bloco. Ele entra na página da pessoa e, quando aplicável, na da empresa, da oportunidade ou do grupo.

Chave Pix, documento e outro dado sensível ficam de fora. O perfil do tom segue `perfilar-tom-de-voz`, também na mesma rodada. A resposta diz o que persistiu, com os links, e o que ficou de fora, com o motivo.

Ao registrar ou retomar uma negociação comercial, diga em que etapa do funil ela está, por `diagnosticar-funil`.

Registre o comentário datado em cada página relacionada, como a da pessoa, da empresa, da negociação, da oportunidade e do ponto de contato da edição, mesmo quando a mensagem não muda propriedade. Relação não identificada: preserve a evidência no destino seguro e diga a pendência. Falha de permissão ou comentário pendente deixa o registro incompleto, e a resposta diz.

Quando o e-mail da empresa diz que o status se acompanha num painel, a pendência segue `acompanhar-retornos-pendentes`, que registra também o painel.

Depois de enviar uma mensagem, um e-mail ou um comprovante de pagamento a uma empresa ou pessoa, registre a troca na mesma rodada, sem perguntar se deve registrar. Na resposta, diga o que registrou, com o link da página, e o que não registrou e por quê.

Quem recebeu a mensagem e ainda não tem página na lista de pessoas é cadastrado na mesma rodada, por `definir-pessoa`, sem perguntar. A empresa ou a organização que ela representa e que não tem página na lista de empresas é cadastrada por `definir-empresa`, com a pessoa nas pessoas responsáveis. O comentário da troca entra na discussão das duas páginas. Pergunte só o dado que nenhuma fonte responde, como o sobrenome, e deixe-o pendente no cadastro.

No WhatsApp, a conversa sai com todos os rótulos por `rotular-item`, na mesma rodada: o de estado, o de contexto e o da cidade, quando o projeto tem rótulo para ela. Confira na própria conversa, depois de rotular, que cada rótulo aparece, e a resposta diz os que aplicou e os que faltaram.

Quando a empresa recusa, a recusa fica em três lugares, na mesma rodada: o comentário da troca, com as palavras dela; a nota do contato no WhatsApp, com a data e o que ela recusou; e a conversa, que leva o rótulo de estado de concluída, por `rotular-item`. Diga o que a recusa não deixou claro, como a que pode valer só para um material. Quando a decisão é da marca, como o veto de uma feira ou o cliente dispensado, o estado é `Sem fit`, por `rotular-item`, com o motivo no comentário.

### Passo 4

Antes de perguntar à pessoa um fato sobre oportunidade, ponto de contato, viagem ou horário, consulte nesta ordem e marque cada fonte:

- [ ] Comentários da negociação e da página da pessoa
- [ ] Cronograma
- [ ] Inscrições
- [ ] Página da oportunidade e do ponto de contato
- [ ] E-mail, com `procurar-email`

Pergunte só o que nenhuma fonte responde e diga quais consultou. Se duas divergem, mostre as duas com a data de cada uma, sem escolher.

Antes de redigir ou enviar a retomada de um contato, leia nos comentários a data e o canal da troca anterior. A mensagem anterior colada vale com a data dela: "hoje", "agora" e "estamos" eram do dia dela, e o que mudou desde então vem das fontes.

Não presuma que o contato anterior foi no mesmo canal do atual: confirme o canal antes de escrever. O texto diz o canal certo, como "pelo Instagram", e não "por aqui" quando o canal mudou. Diga como o contato foi achado quando a pessoa contar, sem inventar a origem.

Quando nenhuma fonte tem registro de contato, ou quando a pessoa pede para abordar uma empresa, organização ou pessoa, siga `abordar-contato`. O registro da troca, depois do envio, segue o Passo 3.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Pergunta já respondida

Se você perguntar um horário ou combinado sem ler a negociação, a pessoa repete o que já disse no WhatsApp ou no e-mail.

1. Siga o checklist do Passo 4.
2. Responda com o que achou e a fonte.
3. Pergunte só o que faltou.

### Texto da mensagem pedido à pessoa

Se você pedir o texto de uma DM que a pessoa só avisou que chegou, ela cola o que a conta dela já mostra e o contato espera. Sem MCP conectado, ainda há canal.

1. Leia a conversa pela `Ordem dos canais de execução`.
2. Siga com o texto lido: registre a troca como o Passo 3 manda e escreva a resposta por `redigir-com-tom-de-voz`.
3. Peça a colagem só quando nenhum canal ler, dizendo o que falhou em cada um.

### Contato retomado no canal errado

Se você escrever a retomada com a data e o canal que a mensagem anterior parecia ter, o texto diz "hoje" de um dia que já passou ou "por aqui" de um canal que já mudou.

1. Leia a data e o canal da troca anterior nos comentários, ou pergunte quando faltarem.
2. Confirme o canal do contato atual. Não presuma que é o mesmo.
3. Escreva o canal certo e a origem do contato que a pessoa contou.

### Canal deduzido

Se você gravar a primeira troca com o canal que a mensagem parecia ter, o registro nasce com um canal ou um número que ninguém confirmou.

1. Pergunte o canal quando a pessoa não disse e a evidência não deixa claro.
2. No WhatsApp, leia o número ou escreva que está pendente de confirmação.
3. Compare o canal e o número gravados com a evidência antes de concluir.

### Especificação só na memória ou na conversa

Se você deixar a grade, as cores ou a modelagem só na memória ou na conversa, a próxima sessão e a pessoa que abre a negociação não as acham, e a fornecedora recebe uma pergunta repetida.

1. Grave a especificação na discussão da página da negociação, ou na propriedade própria.
2. Antes de perguntar de novo, leia a negociação.
3. Mande o link do registro na resposta.

### Histórico no corpo da página

Se você gravar o histórico no corpo da página ou num comentário de propriedade, ele some do topo da página e quebra a linha do tempo.

1. Grave na discussão da página.
2. Deixe o corpo como está.
3. Se o fato tiver propriedade própria, como status ou valor, atualize a propriedade.

### Recusa só contada à pessoa

Se você só relatar a recusa, a empresa volta à lista na próxima compra e a conversa segue entre as que esperam resposta.

1. Grave a troca com as palavras da empresa, como o Passo 3 manda.
2. Escreva a data e o que ela recusou na nota do contato no WhatsApp.
3. Aplique o rótulo de estado de concluída, por `rotular-item`.

### Histórico entregue só lido

Se você ler o histórico que a pessoa entregou só para ajustar o rascunho, os blocos que a página não tem não são gravados, e a pessoa descobre quando cobra.

1. Compare o histórico todo com os comentários que já existem.
2. Grave um comentário datado por bloco que falta, sem dado sensível e com a pendência, e siga `perfilar-tom-de-voz`.
3. Diga o que persistiu e o que ficou de fora.

### Registro que espera pergunta

Se você enviar a mensagem e só oferecer registrar a troca, a negociação fica sem o que o negócio disse e a pessoa tem de pedir o registro.

1. Registre na mesma rodada do envio, sem perguntar.
2. Diga na resposta o que registrou, com o link, e o que não registrou.
3. Um pagamento já registrado como despesa entra no comentário com o link da despesa.

### Cadastro e rótulos que esperam pergunta

Se você enviar a mensagem e perguntar se cadastra a pessoa ou a empresa na fonte de dados, ou deixar a conversa só com o rótulo de estado, a pessoa tem de pedir o cadastro e os rótulos que já eram óbvios.

1. Cadastre a pessoa por `definir-pessoa` e a empresa por `definir-empresa` na mesma rodada do envio, sem perguntar.
2. Aplique por `rotular-item` o estado, o contexto e a cidade, e confira na conversa que os três aparecem.
3. Diga na resposta o que cadastrou, com o link, o que ficou pendente e os rótulos aplicados.

### Negociação que junta edições

Se você gravar a conversa de uma edição nova na negociação de outra, o histórico, a taxa, o prazo e a decisão de duas oportunidades ficam misturados.

1. Procure a negociação da oportunidade, não só a da empresa.
2. Sem ela, crie uma nova, ligada só a essa oportunidade, com o link da anterior.
3. Não mova o histórico antigo para a nova.

### Divergência escondida

Se você escolher uma das fontes quando elas divergem, a pessoa chega na hora errada.

1. Mostre as duas versões, com fonte e data.
2. Pergunte qual vale ou sugira confirmar com a empresa.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a Dora mandou no WhatsApp que a montagem é depois das 17

Gravei na discussão da negociação com Mel Almeida sobre a Feira Exemplo 2026: "Data da mensagem: 16/10/2026, 4h09 (WhatsApp, Dora Ribeiro)", com "Ideal que seja montado hoje, após as 17". Avisei que o manual da organização diz montagem a partir das 18h.

### que horas a gente chega na Feira Exemplo amanhã?

Consultei os comentários da negociação, o cronograma, as inscrições e o e-mail. O manual de 14/10 diz chegar às 6h para credenciamento e montagem da mesa. Não perguntei.

### a palestrante agradeceu e a gente convidou ela pra um café

Não havia cotação, proposta, parceria nem venda. Gravei na discussão da página da pessoa, com a data, o canal e quem falou, e a pendência da resposta ao café. Não criei negociação.

### o pessoal da Feira Exemplo acabou de entrar em contato com a gente via DM no Instagram

Não havia MCP conectado do Instagram. Não pedi o texto: abri a conversa no navegador do app, na conta em que a pessoa já estava logada, e li a mensagem com a data e o horário. Registrei a troca na discussão da página da pessoa, sem criar negociação, e propus a resposta no tom de voz. Se o navegador do app não abrisse a conversa, tentaria a extensão do navegador, e só então pediria a colagem, dizendo o que falhou em cada um.

### cole a mensagem que mandei à organização da Feira Exemplo e escreva a retomada pelo WhatsApp

A mensagem colada não tinha data. Li os comentários: foi enviada pelo Instagram em 9 de maio, e a retomada sai seis meses depois, pelo WhatsApp. Troquei o "hoje" dela pelo que mudou desde então, escrevi "no Instagram" para o contato anterior e perguntei como o número foi achado antes de afirmar a origem.

### segue o zip da conversa com a Bia, organizadora da Feira Exemplo

A página dela só tinha a troca de setembro. Gravei um comentário por bloco que faltava: a conversa de maio e junho, os combinados financeiros de junho e os pagamentos de julho a setembro, cada um com a data, o canal e a pendência, sem a chave Pix. Perfilei o tom por `perfilar-tom-de-voz` e disse que um áudio não transcrito ficou de fora.

### a Isadora também respondeu pela Feira Exemplo

Conferi se a pessoa abordada aceita mais de uma pessoa antes de somar Isadora Ribeiro à negociação.

## Casos-limite

- A negociação não existe, ou é de outra edição da mesma empresa: busque pela empresa e pela oportunidade antes de criar, e só crie quando há negócio.
- A conversa é um atendimento falado a uma pessoa cliente, com áudio ou transcrição: não grave aqui, siga `registrar-atendimento`.
- A conversa é um convite, um agradecimento ou um café, sem negócio: grave na discussão da página da pessoa. Não crie negociação.
- A lista de negociações proíbe o contato com a organização de feiras: grave a DM e o formulário na discussão da pessoa e da inscrição. Não crie negociação.
- A pessoa avisa de um contato por um canal sem MCP conectado e sem colar o texto: leia a conversa pelo navegador do app e, se não abrir, pela extensão do navegador. Não peça o texto antes.
- Nenhum canal consegue ler a conversa: peça a colagem e diga o que falhou em cada canal.
- A conversa não tem data: use `Data aproximada:` e diga de onde veio.
- A pessoa passa uma especificação de grade, cores, modelagem ou quantidade na conversa: grave na negociação já, mesmo sem a empresa ter respondido. Não deixe só na memória.
- A mensagem colada não diz o canal: pergunte antes do primeiro registro. Não presuma Instagram, WhatsApp nem e-mail.
- A pessoa entrega o histórico de uma conversa: grave os blocos que faltam e perfile o tom na mesma rodada, sem perguntar, mesmo que ela só tenha pedido o rascunho.
- Várias mensagens no mesmo dia e assunto: um comentário só, com os horários.
- Quem recebeu a mensagem não tem página na lista de pessoas, nem a organização que ela representa na lista de empresas: cadastre as duas na mesma rodada do envio, sem perguntar, e deixe pendente o dado que nenhuma fonte responde.
- A pessoa corrige um fato já gravado: novo comentário datado com a correção. Não apague o anterior.
- A mensagem anterior chega colada, sem data nem canal: pergunte os dois antes de escrever a retomada. Não presuma que o canal é o mesmo do atual.
- O canal do contato mudou, como do Instagram para o WhatsApp: o texto diz o canal do contato anterior e a origem do novo, como a pessoa contou.
- A lista não está no workspace conectado, ou o nome dela não está no mapeamento: pare e peça.

## Pegadinhas

- A página da negociação pode ter um callout com a regra. O corpo não é linha do tempo.
- A linha do tempo do cliente numa loja parece o lugar da conversa, mas a API da loja pode não gravar comentário nela. A conversa fica na discussão da página da pessoa.
- Toda conversa parece pedir uma negociação. Sem cotação, proposta, parceria ou venda, não há negócio: a linha do tempo é a discussão da página da pessoa.
- Um comentário de propriedade fica escondido no campo. Só a discussão da página aparece no topo.
- O mesmo fato pode estar no WhatsApp, no e-mail e no manual com horários diferentes. A data mais recente não é automaticamente a certa.
- A mensagem anterior parece valer como está hoje. O "hoje" e o "estamos" dela eram do dia em que foi enviada, e o canal dela pode não ser o de agora.
- Sem MCP conectado do canal, parece que só a pessoa tem a mensagem. A conta dela está logada no navegador do app e na extensão do navegador, e a leitura é sua.
- A especificação dita na conversa parece já guardada porque o assistente a repete. Só o registro na negociação a guarda para as outras sessões.
- O histórico entregue parece contexto do rascunho. Ele pede o registro de tudo o que faz sentido e o perfil do tom, e só a troca mais recente na página não basta.
- Perguntar "cadastro a pessoa?" depois do envio parece cuidado. O cadastro e os rótulos da conversa são parte do envio, e a pessoa só decide o que nenhuma fonte responde.
- A empresa abordada e a pessoa abordada são relações. Telefone e grafias vêm por rollup e não se gravam aqui.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
