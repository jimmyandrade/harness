---
name: prospectar-feira
description: Lê o convite ou a oferta de vaga numa feira, pesquisa a feira na web, avalia se combina com a marca e lista os pontos de ação e as feiras de uma cidade e período. Usada quando convidam a marca, quando perguntam se uma feira combina ou o que há num fim de semana numa cidade. NÃO serve para ler a conversa, escrever mensagem, cadastrar a edição nem inscrever.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  related:
    - consultar-responsavel-pela-oportunidade
    - criar-oportunidade
    - definir-agenda
    - definir-cronograma
    - diagnosticar-funil
    - enviar-mensagem-no-whatsapp
    - lancar-despesa-da-empresa
    - ler-conversa-no-whatsapp
    - procurar-oportunidade
    - prospectar-oportunidades
---

# Prospectar feira

## Parâmetros de configuração

Leia cada valor nas instruções do projeto: primeiro na entrada com o nome desta habilidade, depois na entrada `Global` ou no primeiro nível do bloco. Quando um valor não estiver lá, use o padrão abaixo.
```yaml
# `Posicionamento da marca` é o texto, ou a referência, que descreve o que a marca é, como o tipo de negócio, a estética e o público. Vazio quer dizer que a habilidade pergunta uma vez onde ele está.
"Posicionamento da marca": ""
# `Segmento que as feiras confundem` diz o segmento da marca e aquele com que as feiras o misturam, como "moda autoral, confundida com artesanato". Vazio, a mensagem não pergunta pelo segmento.
"Segmento que as feiras confundem": ""
# `Máximo de buscas na web por execução` limita as buscas de uma feira.
"Máximo de buscas na web por execução": 10
"Formato da data com dia da semana": "terça-feira, 01/09/2026"
```

## Instruções

Sem o plugin `finance` ou `relationship`, pule a parte dele e diga qual falta.

### Passo 1

A feira chega de três jeitos: um convite ou uma oferta de vaga numa conversa, uma feira que a pessoa traz e pergunta se combina, ou um convite que a conversa não mostra. Com a conversa, leia-a por `ler-conversa-no-whatsapp` e traga aqui só a feira. A busca de feiras novas pela localidade da viagem ou por grupo segue `prospectar-oportunidades`. A pergunta por cidade e período é o Passo 5.

### Passo 2

Procure a feira na web na mesma rodada, sem pedir, também quando a conversa foi lida e quando ela não aparece. Pesquise só o nome da feira, as datas, a cidade e a organização, até o `Máximo de buscas na web por execução`. Nunca pesquise o nome, o telefone ou o e-mail do contato.

Abra a página inteira, não só o trecho da busca. A data com dia, mês e ano vem de uma fonte confiável, e guia de outro ano não vale. Procure também o lugar: o nome do espaço, o marco que a mensagem cita e o mercado ou a rua. Cidade e endereço que a web responde não vão para a pergunta ao contato.

O que a web mostra do lugar, como a cidade provável e a proximidade dos marcos citados, entra nas notas de curadoria da edição como dedução, com a fonte num comentário datado. Confirmar o local, cadastrar a empresa do local e pedir o endereço completo ou o link do Google Maps esperam a organização confirmar as datas.

Quando duas fontes dão datas diferentes para a mesma feira, a primeira hipótese é que são edições diferentes, não que uma fonte erra. Procure o número, o mês e o ano de cada edição, e a cadência da feira: o intervalo entre as edições já publicadas mostra se uma edição nova cabe naquela data. Só então trate como erro de uma das fontes, e pergunte à pessoa depois de testar as duas hipóteses.

Quando a edição nova cabe na cadência, a data da fonte mais recente vale como a da edição nova. A divergência, como um número de edição que não bate, entra nas notas de curadoria com as duas fontes, e a pessoa decide a partir daí.

Diga o que a web mostrou, com a fonte, e o que não achou. A web sem resultado não prova que o convite não existe: ele pode estar noutra conta ou no WhatsApp pessoal do contato.

### Passo 3

Compare a feira com o `Posicionamento da marca` e com a decisão registrada na oportunidade. Quando o contato descreve a marca de um jeito que o posicionamento não confirma, como outro tipo de negócio, a correção abre os pontos de ação. A resposta diz o que a marca é, com as palavras do posicionamento, sem negar o negócio do contato, porque ele pode ter justamente esse negócio.

A etapa decide o resto. Quando a marca abordou e o contato ainda não convidou, a resposta pergunta se isso faz sentido para a curadoria dele. Quando o contato já convidou ou já cobra o pagamento, a feira passou dessa etapa: a resposta não pergunta pelo encaixe e não apresenta a marca a quem já a conhece, e só avança o que importa agora. Na dúvida sobre a etapa, siga `diagnosticar-funil`.

Antes de cadastrar a edição, siga `procurar-oportunidade`. A oferta com data e valor, de um grupo que a marca já conhece, é cadastrada por `criar-oportunidade` para monitorar, sem decidir a inscrição: a decisão humana fica em `Monitorar`, a leitura de fit vai nas notas de curadoria e o contato com a organização espera o sim da pessoa. Outra oferta ainda sem edição cadastrada pede o sim da pessoa antes do cadastro.

Quando a marca já está numa edição do mesmo grupo que ainda não aconteceu, a decisão de se inscrever na próxima espera a avaliação dessa edição. Diga isso na resposta, com a data em que a edição acaba, em vez de recomendar a inscrição.

### Passo 4

Uma conversa que oferece uma vaga termina o resumo com os pontos de ação, cada um com a habilidade que o cumpre:
- O pagamento que o contato pede, com valor e prazo, é despesa da empresa, lançada por `lancar-despesa-da-empresa` quando a pessoa mandar pagar.
- Cada prazo de pagamento, como o sinal e o restante, vai ao cronograma por `definir-cronograma` e à agenda por `definir-agenda`.
- Os horários de montagem, de desmontagem e da feira são cadastrados do mesmo modo. Um horário que a conversa não traz, como o da desmontagem, entra na pergunta ao contato.
- O contrato, quando a conversa não o trouxe, é pedido ao contato para a pessoa assinar, por `enviar-mensagem-no-whatsapp`.
- A descrição errada da marca, quando o contato a trouxe, entra na mesma mensagem, como o Passo 3 manda.

Leva ainda quem a empresa já conhece, achado na fonte de dados: pessoas, negociações e edições anteriores do mesmo grupo ou de eventos parecidos em que alguém da empresa atuou, como apresentadora ou expositora. Isso serve de abertura na mensagem.

A resposta a um convite de uma organizadora que a marca conhece abre agradecendo o convite. Com a marca numa edição do mesmo grupo que ainda não aconteceu, diz que a marca vai avaliar o retorno do público e o próprio desempenho nessa edição antes de manifestar interesse na próxima.

A pergunta pede só o que o convite não responde e importa agora, como a previsão de confirmação das datas quando elas estão a confirmar. Montagem, desmontagem e dados de público esperam a data e a inscrição definidas.

A validação do segmento é a exceção, quando há `Segmento que as feiras confundem`. Pergunte se a organização considera o segmento da marca dentro do outro e, se sim, se uma marca desse segmento pode contratar a vaga ou a barraca que o formulário prevê. A pergunta também mostra à organização que existe essa separação. Use o nome do segmento, sem apresentar a marca.

Quando o formulário, o valor ou o tamanho da barraca dependem do segmento, a pergunta vai na primeira mensagem. Sem vaga escolhida e com a data a confirmar, ela espera a confirmação das datas.

Sem o sim da pessoa à participação, só liste os pontos: nada é lançado nem gravado, e a mensagem segue `enviar-mensagem-no-whatsapp`. O contato com a organização segue `consultar-responsavel-pela-oportunidade`.

### Passo 5

A pergunta por uma data e uma cidade, como "que oportunidades há neste fim de semana na cidade", é uma busca com localidade e datas dadas: pule a escolha da localidade de `prospectar-oportunidades`. Consulte primeiro o banco, pelas datas que cruzam o período e pela localidade, com toda decisão humana, inclusive as vetadas, e pelas edições sem data ou recorrentes da cidade.

Depois pesquise sempre na web, também quando o banco trouxe uma edição, porque ele só tem o que já foi cadastrado. Leia as páginas de agenda e de feiras do portal da cidade, a venda de ingressos e a imprensa local, com um subagente de leitura quando houver muitas páginas. Confira o ano de cada evento: guia de outro ano não vale.

Responda com cada oportunidade do período, a do banco e a da web: nome, data e horário com dia da semana, local, entrada, se há expositores e como se inscrever, e o link da fonte. Diga o que foi pesquisado, onde, e o que a fonte não informa. Dizer só que não achou no banco não responde.

Quando a oportunidade é uma visita, como a de uma semana de moda, o caminho para participar diz como entrar: se a entrada é livre, se pede ingresso, convite ou credencial, onde se retira, até quando e o que a fonte não diz.

## Problemas comuns

### Convite procurado só no WhatsApp

Se você não achar a conversa e responder só "não está aqui", a pessoa descobre que ninguém procurou a feira na web, e o nome, as datas e a organização podiam estar publicados.

1. Procure a feira na web, com o nome, as datas, a cidade e a organização, sem dados do contato.
2. Diga o que achou, com a fonte, e o que continua sem confirmação.
3. Não trate a web sem resultado como prova de que o convite não existe.

### Oferta lida sem pontos de ação

Se você resumir a oferta de uma vaga e parar no que o contato disse, a pessoa decide sem ver o que a aceitação cria: um pagamento a lançar, prazos e horários a gravar e um contrato a pedir.

1. Termine o resumo com os pontos de ação do Passo 4, cada um com a habilidade que o cumpre.
2. Sem o sim à participação, não lance nem grave: só liste.

### Descrição errada da marca deixada passar

Se você resumir o elogio do contato sem notar que ele descreve a marca como outro tipo de negócio, a resposta o confirma sem querer, e a organização decide a vaga pelo negócio errado.

1. Compare a descrição dele com o `Posicionamento da marca`.
2. Ponha a correção entre os pontos de ação, antes de qualquer outro.
3. A resposta diz o que a marca é, sem negar o negócio do contato.
4. Só pergunte se faz sentido para a curadoria dele quando ele ainda não convidou a marca.

### Oferta do mesmo grupo decidida antes da edição atual

Se você recomendar a inscrição, ou deixar a oferta sem cadastro, enquanto a marca ainda está numa edição do mesmo grupo que não aconteceu, a pessoa decide sem o retorno que a edição atual vai dar, ou perde a oferta de vista.

1. Cadastre a oferta para monitorar, com a decisão humana em `Monitorar`.
2. Diga que a inscrição espera a avaliação da edição atual, com a data em que ela acaba.
3. Não pague nem escreva à organização sem o sim da pessoa.

### Visita sem caminho de entrada

Se você avaliar uma visita só pelo fit e deixar de dizer como entrar, a pessoa precisa perguntar se há ingresso e como visitar, e a resposta chega depois da decisão.

1. Pesquise na página oficial e na imprensa se a entrada exige ingresso, convite ou credencial, onde retirar e o prazo.
2. Diga o que a fonte não informa e proponha perguntar à organização.
3. Explique em palavras simples cada trecho do playbook que você citar, sem o jargão da página.

### Fim de semana respondido só com o banco

Se você responder a pergunta por um fim de semana numa cidade só com o que o banco já tem, a pessoa decide a viagem sem ver as feiras que ninguém cadastrou.

1. Consulte o banco pelo período e pela localidade, com toda decisão humana.
2. Pesquise na web as agendas e os portais da cidade do período, com um subagente de leitura se houver muitas páginas.
3. Liste cada oportunidade com data, horário, local, entrada, expositores, inscrição e link, e diga o que a fonte não informa.

### Conflito de datas tratado como erro

Se você parar na divergência entre o cartaz e a imprensa e perguntar qual data vale, a pessoa responde o que a pesquisa já mostraria: eram edições diferentes, e a feira ficou sem cadastro.

1. Procure o número, o mês e o ano de cada edição, e a cadência entre as edições publicadas.
2. Se a edição nova cabe na cadência, siga o cadastro do Passo 3 e anote a divergência com as duas fontes.
3. Só pergunte quando nenhuma das duas hipóteses se sustenta.

### Pergunta que o convite, a web ou o momento já respondem

Se você apresentar a marca a quem a conhece, perguntar o endereço que a web mostra, ou pedir montagem e desmontagem antes de a data e a inscrição existirem, a organizadora responde o que já sabia e a pessoa parece não ter lido o convite.

1. Não apresente a marca a quem convidou e já a conhece.
2. Procure o lugar na web antes de perguntar endereço ou cidade.
3. Pergunte a previsão de confirmação das datas, não os dias definitivos, e deixe montagem e desmontagem para depois da inscrição.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### A organizadora ofereceu duas araras de 1,5 m por R$ 500, com 50% hoje até as 13h e o restante na sexta-feira, 27/11/2026

Resumi o que ela afirmou e o que falta. Fechei com os pontos de ação, sem gravar nada: lançar R$ 250 como despesa da empresa quando a pessoa mandar pagar, pôr os dois pagamentos no cronograma e na agenda, cadastrar montagem e feira, e perguntar a desmontagem e pedir o contrato na resposta.

### A organizadora que já convidou e cobra o sinal chamou a marca de "brechó", e ela produz as próprias peças

Pus a correção como primeiro ponto de ação: a marca não é um brechó, é uma marca que produz as próprias peças, nas palavras do posicionamento. Como ela já tinha convidado e cobrava o sinal, a resposta não negou o brechó dela nem perguntou pelo encaixe na curadoria: disse o que a marca é e avançou a reserva, com contrato, desmontagem e dados de público.

### Um circuito de feiras oferece vagas para janeiro, e a marca está na edição de 01/12/2026 do mesmo grupo

Cadastrei a oferta com a decisão humana em `Monitorar` e a leitura de fit nas notas de curadoria, sem pagar nem escrever à organização. A resposta disse que a inscrição espera a avaliação da edição de 01/12/2026, que acaba em 03/12/2026.

### A organizadora convida para janeiro, e a marca vai estar na edição de 01/12/2026 dela

A resposta agradeceu o convite e disse que a marca avalia o público e o próprio desempenho nessa edição antes de manifestar interesse na próxima. Perguntou só a previsão de confirmação das datas. Não apresentou a marca, não perguntou o endereço (o mercado aparecia na web) nem a montagem, e deixou o segmento para a confirmação das datas, porque ainda não havia vaga escolhida.

### O cartaz de uma feira diz "46ª edição", sexta-feira, 11/12/2026 a domingo, 13/12/2026, e a imprensa deu a 46ª em 25–27/09/2026

Não parei no conflito. Achei a 44ª em 12–14/12/2025 e a 46ª em setembro, e a edição de dezembro cabia na cadência de sexta a domingo. Tratei-a como outra edição, provavelmente a 47ª, e a cadastrei com as datas do cartaz, porque a pessoa tinha mandado cadastrar todas as feiras do post. Anotei nas notas de curadoria a divergência do número, com as duas fontes.

### O convite de uma conhecida para uma feira de bairro não aparece no WhatsApp da empresa

Procurei a feira na web só pelo nome, pelas datas e pela cidade. Não achei evento com esse nome nessas datas, e a página mais próxima, de outro evento no bairro, não trazia datas. Disse isso com as fontes e que o convite podia estar no WhatsApp pessoal dela.

### a pessoa manda o print de uma feira do bairro e pergunta se combina com a marca

Não escolhi localidade nem pesquisei grupos. A feira já estava cadastrada. Comparei com o playbook e com o canvas e gravei a leitura de fit nas notas de curadoria da edição. A resposta trouxe uma linha com as datas com dia da semana, por que combina e o que falta para decidir. A decisão humana ficou com a pessoa.

## Casos-limite

- A pessoa traz a feira e pergunta se combina: avalie só essa feira, sem buscar outras, e grave a leitura nas notas de curadoria por `prospectar-oportunidades`.
- A conversa não está na conta e a web não confirma a feira: diga as duas coisas e que o convite pode estar noutra conta.
- A feira não tem data ou ano em fonte confiável: pergunte antes de avaliar.
- Duas fontes dão datas diferentes: teste antes se são edições diferentes, como o Passo 2 manda, e só então pergunte.
- Pedido para saber se a feira já está cadastrada: use `procurar-oportunidade`.
- A pessoa pergunta o que há num fim de semana ou num período de uma cidade: consulte o banco e pesquise na web, e liste tudo do período, sem esperar a pergunta de fit.

## Pegadinhas

- Duas datas para a mesma feira parecem um erro de uma fonte. Muitas feiras têm uma edição por semestre ou por estação, e o número da edição no cartaz também erra: veja a cadência antes de pedir a decisão.
- A pergunta se a marca faz sentido para a curadoria parece cortesia. Com o convite feito e o pagamento em pauta, ela volta a uma etapa que já passou e põe em dúvida o que o contato decidiu.
- Um elogio do contato parece só simpatia. Se ele descreve a marca como outro tipo de negócio, responder só "obrigada" o confirma.
- A busca na web parece exigir o nome de quem convidou. Ela usa só a feira: o nome do contato não sai da conversa.
- O banco sem nada no período parece resposta pronta. Ele só tem o que já foi cadastrado: pesquise na web antes de dizer que não há nada.
- O endereço parece o primeiro pedido à organização. Com a data ainda a confirmar, o local também pode mudar: o pedido do endereço completo ou do link do Google Maps vem depois da confirmação das datas.
- O segmento do formulário parece incluir o da marca. A organização nem sempre separa os dois: a pergunta de segmento esclarece o que cada vaga inclui e educa quem organiza.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
