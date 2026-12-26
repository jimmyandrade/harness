---
name: definir-roteiro-de-video
description: Use essa habilidade sempre que for criar, revisar ou adaptar o roteiro de um vídeo curto, inclusive gancho, falas com direção de entonação, cenas e texto na tela, montar a prévia com as gravações, ou partir de um roteiro que performou, mesmo sem dizer roteiro. NÃO use para escolher as palavras no tom de voz, escrever legenda, cadastrar o post, nem gerar o vídeo por IA.
compatibility: Precisa de internet. A prévia precisa de `python3`, `ffmpeg` e, para texto na tela, do `swiftc` no macOS.
metadata:
  author: jimmyandrade
  version: "0.15.0"
  related:
    - escrever-legenda-do-post
    - extrair-historia
    - evoluir-habilidade
  models:
    - roteiro-de-video
---

# Definir roteiro de vídeo

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Habilidade de tom de voz` vazia quer dizer que as falas seguem só esta habilidade.
"Habilidade de tom de voz": ""
# `Arquétipos da marca` lista os arquétipos que a voz da marca assume. Vazio quer dizer que a persona é inferida do perfil autor e sai marcada como inferida.
"Arquétipos da marca": []
# `Referências de roteiro de vídeo` lista as fontes de formato e de técnica da marca, como o banco de benchmarking, os exemplos de formato editorial e os recursos de aprendizado sobre roteiro. Vazio quer dizer que o formato vem do pedido.
"Referências de roteiro de vídeo": []
# `Referências da estratégia de conteúdo` lista a página da fonte de dados e outras referências com a estratégia de conteúdo original da marca. Uma referência que a pessoa der no pedido vale junto. Sem nenhuma, o objetivo vem só da pessoa.
"Referências da estratégia de conteúdo": []
# `Quadro da prévia de vídeo` é o tamanho do vídeo em pixels, `width` e `height`, e os quadros por segundo, `fps`.
# Chave que o projeto não define fica com o valor abaixo.
"Quadro da prévia de vídeo":
  width: 1080
  height: 1920
  fps: 30
# `Estilo da prévia de vídeo` é o visual do texto e da moldura na prévia: `font` (nome da fonte instalada, vazio é a do sistema em negrito),
# `size`, `fill`, `stroke` e `frameColor` (cores em #RRGGBB), `strokeWidth` (porcentagem do tamanho), `frameWidth` e, opcional, `maxWidth`.
# Sem `maxWidth`, a largura é a distância entre `left` e `right` das `Zonas do Reel`. Chave que o projeto não define fica com o valor abaixo.
"Estilo da prévia de vídeo":
  font: ""
  size: 76
  fill: "#FFFFFF"
  stroke: "#000000"
  strokeWidth: 22
  frameColor: "#FFFFFF"
  frameWidth: 16
# `Estilo da legenda de fala` é o visual do closed caption, o texto do que é dito. `box` é a cor da caixa translúcida atrás dele.
# Fica diferente do `Estilo da prévia de vídeo`, que é o do lettering. Chave que o projeto não define fica com o valor abaixo.
"Estilo da legenda de fala":
  font: ""
  size: 50
  fill: "#FFFFFF"
  stroke: "#000000"
  strokeWidth: 0
  box: "#000000"
# `Zonas do Reel` são as medidas sobre o `Quadro da prévia de vídeo`, em pixels a partir do topo e da esquerda.
# `top`, `bottom`, `left` e `right` limitam a área que a interface do aplicativo não cobre.
# `textCentre` é a faixa do centro do texto principal e `textY` a altura padrão dele.
# `imageBoxes` lista as caixas de imagem, a superior e a inferior. `eyesY` é a linha dos olhos.
# `minFontShare` não é pixel: é a fração do tamanho da fonte abaixo da qual a linha reduzida fica pequena demais.
# Chave que o projeto não define fica com o valor abaixo. Os valores foram medidos a olho num Reel publicado, então são aproximados.
"Zonas do Reel":
  top: 210
  bottom: 1590
  left: 160
  right: 920
  textCentre: [1000, 1150]
  textY: 1075
  imageBoxes: [[230, 420], [1150, 1500]]
  eyesY: 650
  minFontShare: 0.67
"Modo de aprendizado": "perguntar"
```
## Instruções

### Passo 1

A saída padrão é um roteiro pronto para gravar no nicho da marca, rápido de aplicar. Não é pauta, lista de ideias nem tema solto. Esta habilidade devolve o roteiro. Guardar o roteiro num post é de quem chamou.

Antes de escrever, leia as `Referências da estratégia de conteúdo` e tenha o tema, quem narra, o perfil autor, o público e o objetivo. O roteiro serve à estratégia que elas descrevem. O que as fontes não deixam inferir com segurança, pergunte uma vez. Não invente.

Quando o vídeo conta a história de uma pessoa, a história chega pronta de `extrair-historia`, com o público, o momento de mudança e a mensagem. Sem ela, siga `extrair-historia` antes de escrever a primeira cena. O roteiro não muda os fatos nem o momento de mudança que ela entregou.

```mermaid
flowchart LR
  E{A entrada é?} -->|tema, peça ou evento| B{Há benchmark de vídeo?}
  B -->|sim| P2
  B -->|não| P3[Passo 3]
  E -->|roteiro de referência| P2[Passo 2]
  E -->|roteiro para revisar| P6[Passo 6]
  E -->|gravações para a prévia| P7[Passo 7]
  P2 --> P3
  P3 --> T[Habilidade de tom de voz]
  T --> P4[Passo 4]
```

### Passo 2

Um roteiro de referência, com ou sem a análise, é referência direta.

Sem referência no pedido, procure nas `Referências de roteiro de vídeo` um benchmark do formato de vídeo pedido, com roteiro, transcrição ou análise. Achado um, ele é a estrutura obrigatória: defina o formato por ele antes de propor fala, cena ou CTA.

O roteiro novo segue a ordem do benchmark, como abertura, conflito, contraste, revelação, conexão com o público, moral e fechamento. Não o cite só como inspiração: mostre qual etapa dele cada cena repete.

Mantenha os gatilhos, o ritmo, a tensão e a virada. Não repita o assunto, o personagem, a tese nem a situação do benchmark.

1. Nomeie os princípios que o fizeram performar: relevância emocional, conflito universal, contraste, familiaridade ou o que a análise der. Use exatamente esses princípios.
2. Mantenha o esqueleto e os gatilhos narrativos. Troque o tema literal por um do nicho da marca, com o mesmo peso emocional.
3. Personagem real ou famoso na referência pede personagem real, verificável e tão conhecido quanto. Busque na web uma história real que encaixe. Sem um nome seguro, pergunte.
4. Cada fato do roteiro leva a fonte, com link verificável.

A originalidade está na estrutura e nos gatilhos reaproveitados, não em ficção.

### Passo 3

Leia o modelo de saída `roteiro-de-video` quando for gerar a saída.

- O gancho ocupa de 0 a 3 segundos. Começa no conflito, na provocação, na curiosidade ou na pergunta, sem saudação nem aviso do que vai ser dito, como "vim aqui falar de".
- O gancho é direto, em primeira pessoa, com uma experiência ou observação concreta de quem fala, e traz um convite, explícito ou implícito. O vídeo entrega o que ele promete, sem "parte 2" nem "continua".
- Uma situação inusitada da gravação, perguntada em voz alta por quem está na cena, é candidata forte a gancho: quem vê quer saber a resposta, comentar e mandar a alguém.
- Teste o gancho: numa ligação de 3 segundos, essa frase única faria a pessoa ligar de volta? Sem certeza de qual funciona, ofereça 5 opções e deixe a pessoa escolher uma.
- Quem assiste não conhece a marca: o vídeo se entende sozinho, sem jargão interno nem referência a outro post.
- A história opõe dois estados com clareza, como antes e depois ou aparência e verdade, e tem uma virada em que o público entende o que estava por trás.
- A virada pode ser visual: o trecho engraçado corta para uma imagem bonita e de impacto, com a peça ou o produto, sem anunciar antes. A quebra de expectativa segura quem veio pelo humor e apresenta o produto.
- A tensão acontece em situações que o público da marca reconhece na própria vida.
- O fechamento entrega uma moral que dá para aplicar, sem palestra nem autoajuda.
- Humor só quando ligado ao nicho, e o vídeo ainda ensina ou conta algo útil.
- Corte o que não acrescenta informação, desejo ou prova.
- Cada fala vai em blockquote, com a marcação entre colchetes antes do texto falado. A marcação serve à gravação, à direção e à voz gerada por IA.
- A marcação é específica: nomeia quem fala, o tom, o ritmo, o volume, a palavra da ênfase e o ponto da pausa. Tom genérico, como normal, neutro, natural ou "no tom da marca", não serve.
- Cada marcação se entende sozinha, em uma linha, no idioma do roteiro, para servir de instrução a um modelo de voz. Em dublagem ou outro idioma, ela diz o idioma e o sotaque.
- Cada cena tem a faixa de tempo, a ação e o texto na tela.
- Só entra fato confirmado nas fontes. Memória encenada leva o selo DRAMATIZAÇÃO na tela.
- Obra de referência entra como inspiração de linguagem. Não reproduza trilha, personagem, figurino nem cena.
- Slogan e assinatura da marca não entram por padrão: só quando continuam o tom e a virada do vídeo, ou quando a pessoa pede. A imagem de impacto pode fechar sozinha.
- O fechamento traz um convite ligado à experiência de quem assiste. A mensagem vem logo depois do ponto mais alto de emoção, nunca antes dele.
- A parte de gravar vem primeiro e curta: cenas, falas e texto na tela. Fontes, saídas para empecilhos e a análise vêm depois.
- Marcação, ação de cena e direção de gravação nunca entram na fala, no texto na tela nem na legenda.

As palavras das falas e do texto na tela passam pela `Habilidade de tom de voz`.

O texto na tela é de dois tipos, e o roteiro e a edição marcam cada um.

- A legenda de fala, o closed caption, repete o que é dito, com as palavras ditas, no `Estilo da legenda de fala`. Cada falante ganha a própria legenda, e falas ao mesmo tempo saem juntas, uma linha com travessão para cada uma.
- O lettering é o texto que o vídeo acrescenta, como o gancho escrito, o nome da peça ou o comentário, no `Estilo da prévia de vídeo`.
- Os dois nunca têm a mesma formatação, e não se sobrepõem.

O texto na tela sai do roteiro já com as quebras de linha, uma linha do roteiro por linha do quadro, e quem monta o vídeo não quebra sozinho.

- A quebra segue o sentido: uma unidade de ideia não se parte, como uma pergunta curta, o segundo membro de uma alternativa ou a fala curta de alguém.
- Palavra com hífen nunca se parte no hífen: se não cabe, desce inteira.
- Uma frase nova, ou a assinatura que fecha depois de uma saudação, começa em linha nova.

Em todo Reel, a direção de gravação, a edição e a prévia seguem as mesmas zonas, com as medidas de `Zonas do Reel`.

- Margens sem texto nem imagem: acima de `top`, à esquerda de `left`, à direita de `right` e abaixo de `bottom`, onde ficam os botões e a descrição. A coluna de botões da direita, na metade de baixo, fica dentro da margem lateral.
- Legenda e texto principal: no meio, com o centro dentro de `textCentre`, nunca embaixo, com largura até a distância entre `left` e `right`.
- Imagens e figurinhas: dentro das margens, numa das caixas de `imageBoxes`.
- Enquadramento: os olhos na altura do primeiro terço, em `eyesY`, e o texto não cobre o rosto.

### Passo 4

Para cada empecilho provável de gravar, o roteiro já traz a saída executável: falta de tempo, de equipamento ou de locação, áudio sem licença, rosto ou imagem de terceiros, e quem não quer aparecer. Áudio sem licença vira recriação com voz original. Não deixe desculpa sem resposta.

### Passo 5

Feche com a análise de por que o roteiro vai funcionar: os princípios do Passo 2 ou do tema e onde cada um aparece no roteiro novo, o que a pessoa precisa entender, como o texto se conecta com ela, o que faz sentir e por que isso segura até o fim e faz compartilhar.

Entregue também a versão mínima: o que gravar primeiro, só com o celular e em pouco tempo, sem perder a intenção. Para a legenda, siga `escrever-legenda-do-post`.

### Passo 6

Valide antes de mostrar. Corrija e repita até passar.

- [ ] Gancho sem saudação, em até 3 segundos, resolvido no próprio vídeo.
- [ ] Com benchmark, cada cena tem a etapa dele que repete.
- [ ] Há contraste, virada e moral.
- [ ] Legenda de fala e lettering estão marcados e com formatação diferente.
- [ ] Slogan ou assinatura só onde continua o tom do vídeo ou a pessoa pediu.
- [ ] Há uma versão mínima.
- [ ] Toda fala está em blockquote, com a marcação específica antes.
- [ ] Nenhuma marcação, ação de cena ou direção de gravação aparece na fala, no texto na tela ou fora do roteiro.
- [ ] Todo fato tem fonte. Nada foi inventado.
- [ ] O áudio é licenciado ou recriado, e está no nicho.
- [ ] Cada empecilho tem saída.
- [ ] A persona segue `Arquétipos da marca`, ou sai marcada como inferida.

### Passo 7

A prévia junta as gravações da pessoa num vídeo vertical no `Quadro da prévia de vídeo`, com o texto na tela e as imagens sobrepostas de cada cena, para ela ver o ritmo antes de editar e publicar. Só entra quando a pessoa pede a prévia e há gravação. Sem gravação, entregue o roteiro e diga o que falta gravar. A prévia não gera cena nova nem publica.

Antes dos cortes, veja cada gravação a uns 4 quadros por segundo e marque mancha de luz que passa, olho fechado, expressão que cai e pessoa ou mão no fundo. Com um deles no trecho, tente outro take, depois um enquadramento mais fechado e por último encurtar, e diga o que trocou.

A virada visual pode ser um clarão branco curto que abre num plano fechado e se afasta até a peça, feito nos arquivos antes do script.

A edição final parte dos arquivos originais, para não perder resolução nem HDR: avise quando a prévia usou cópia comprimida. De um álbum, baixe os originais, porque a reprodução entrega menos, e converta o HDR em cor comum antes da prévia.

A fonte do lettering e da legenda é a do design system da marca, nos dois parâmetros de estilo, e não a do sistema.

Monte a lista de cortes a partir das cenas do roteiro: a gravação, o início e a duração de cada corte, o lettering em `text` e a legenda de fala em `caption`, com a altura de cada um, e cada imagem com posição, altura e rotação. O quadro, o estilo e as zonas vêm de `Quadro da prévia de vídeo`, `Estilo da prévia de vídeo` e `Zonas do Reel`, escritos inteiros em `frame`, `style` e `zones`, com o `Estilo da legenda de fala` em `captionStyle`, e a capa só entra quando a pessoa a quer. Monte o vídeo pelo script, sem reescrever os comandos a cada vez.
O texto de cada corte leva as quebras do roteiro. O script não quebra linha: reduz a fonte até a maior linha caber na largura máxima, e avisa quando ela fica pequena demais, o que pede mais uma quebra pelo sentido.

Antes de entregar, peça ao script os quadros de conferência, que sobrepõem as zonas do Passo 3 a um quadro de cada corte e à capa, e olhe cada um: leia cada linha, para ver se a quebra manteve o sentido, e confira que nada cai nas margens, os olhos ficam na linha do primeiro terço e o texto não cobre o rosto nem a peça. Corrija cada aviso de zona e monte de novo. O aviso que ficar, como uma posição que a pessoa pediu, vai na resposta.

### Passo 8

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Pauta no lugar de roteiro

Se você entregar tema, tópicos ou ideias soltas, a pessoa ainda precisa escrever antes de gravar.

1. Escreva as falas inteiras, cena a cena, com a marcação.
2. Dê o tempo de cada cena e o texto na tela.

### Tema copiado da referência

Se você repetir o tema literal do roteiro de referência, o vídeo vira cópia e sai do nicho.

1. Liste os princípios e os gatilhos da referência.
2. Aplique esses princípios a um tema do nicho, com o mesmo peso emocional.

### História inventada

Se você criar personagem, fala ou situação para encaixar na estrutura, o roteiro publica uma ficção como fato.

1. Busque uma história real e verificável.
2. Cite a fonte com link.
3. Sem uma história segura, pergunte.

### Marcação que vai ao ar

Se você deixar o texto entre colchetes ou a direção de gravação entrar na fala, no texto na tela ou na legenda, a orientação de produção é publicada.

1. Deixe a marcação só antes de cada fala.
2. Deixe a ação de cena e a direção de gravação nas seções delas.
3. Confira o texto na tela e qualquer texto que sai do roteiro.

### Áudio pelo alcance

Se você escolher áudio viral ou meme fora do nicho, o vídeo atrai quem não é público da marca.

1. Use áudio licenciado e ligado ao tema.
2. Sem licença, recrie com voz original ou trilha instrumental discreta.

### Prévia montada à mão

Se você escrever os comandos de corte, texto e sobreposição a cada pedido, a prévia muda de um dia para o outro e os mesmos erros voltam.

1. Escreva só a lista de cortes e rode o script.
2. Quando o script não cobrir o caso, evolua o script no repositório de origem.

### Texto embaixo do Reel

Se você puser a legenda ou uma figurinha na base ou na coluna da direita, os botões e a descrição do aplicativo cobrem o conteúdo.

1. Deixe o texto com o centro dentro de `textCentre` e as imagens nas caixas de `imageBoxes`.
2. Confira os quadros com as zonas sobrepostas. Texto longo que invade a imagem pede frase menor.

### Quebra de linha no meio da ideia

Se você deixar o texto sem quebras e esperar que o programa as faça, ele corta uma pergunta, uma alternativa ou uma palavra com hífen ao meio.

1. Escreva as quebras no roteiro, pelo sentido.
2. Leia cada linha no quadro de conferência.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### crie um roteiro de 15 segundos sobre o bastidor desta peça

O roteiro sai pronto para gravar: gancho de 0 a 3 segundos com a peça em close, falas marcadas com tom, ritmo, volume, ênfase e pausa, cenas com tempo e texto na tela, saída para quem não quer aparecer, e a análise de por que funciona. Antes, a habilidade perguntou quem narra, porque as fontes não diziam.

### adapte este roteiro que viralizou para a nossa marca, com a análise que eu fiz

O roteiro mantém a estrutura e os gatilhos que a análise apontou e troca o tema por um do nicho da marca. A pessoa famosa da referência virou outra pessoa real e tão conhecida, com a história e o link da fonte. Nada foi inventado.

## Casos-limite

- A pessoa pede a prévia sem gravação: entregue o roteiro e diga o que gravar primeiro.
- Sem `swiftc`, fora do macOS: tire o texto da lista de cortes, monte a prévia sem texto na tela e diga isso.
- A referência usa pessoa famosa e a busca não acha história segura: pergunte quem usar.
- A pessoa diz que não tem tempo ou equipamento: o roteiro já traz a versão possível com o que há.
- O áudio da referência não está liberado: recrie com voz original.
- A pessoa pede só o gancho: entregue opções de gancho, cada uma com a marcação.
- O corte tem fala e lettering ao mesmo tempo: dê alturas que não se sobrepõem ou divida o corte.
- O roteiro é para voz gerada por IA: a mesma marcação serve. Ela nunca é lida em voz alta.
- A memória encenada mistura passado e presente: o selo DRAMATIZAÇÃO separa a encenação do fato.

## Pegadinhas

- O texto entre colchetes parece parte da fala. Ele nunca é falado, exibido nem publicado.
- A base do quadro parece o lugar natural da legenda. No Reel, os botões e a descrição ficam por cima dela.
- O texto que cabe na largura parece pronto. A quebra pode ter separado duas metades de uma mesma ideia.
- O slogan parece o fecho natural de todo vídeo da marca. Depois de humor e de uma imagem de impacto, ele muda o tom e não entra.
- Um roteiro que viralizou parece pedir o mesmo tema. O que se reaproveita é a estrutura e os gatilhos.
- Uma história plausível parece bastar. Sem fonte verificável, ela não entra.
- Áudio em alta parece dar alcance. Fora do nicho, traz audiência sem fit.
- Encenar uma pessoa real parece livre. A caracterização não ridiculariza idade, corpo, origem nem aparência.

## Scripts disponíveis

- `python3 scripts/render_video_preview.py <lista de cortes>.json <prévia>.mp4 --cover <capa>.jpg --check <pasta>` monta a prévia, com `--cover` a capa e com `--check` os quadros de conferência das zonas. O formato da lista de cortes está no `--help`.

1. No Passo 7, grave a lista de cortes numa pasta temporária, fora do repositório, e rode o script. No Notion, sem o script, diga que a prévia precisa de uma sessão com o harness no computador.
