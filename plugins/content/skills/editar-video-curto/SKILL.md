---
name: editar-video-curto
description: Monta a prévia e edita um vídeo curto a partir das gravações, com cortes, texto na tela, cor, trilha e exportação. Usada quando as gravações viram Reel, mesmo sem dizer editar. NÃO serve para escrever roteiro ou legenda, publicar, nem gerar vídeo por IA.
compatibility: A prévia precisa de `python3`, `ffmpeg` e, para texto na tela, do `swiftc` no macOS.
metadata:
  author: jimmyandrade
  version: "0.17.0"
  related:
    - definir-roteiro-de-video
    - definir-reel-do-instagram
    - escolher-ferramentas-de-imagem
---

# Editar vídeo curto

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Quadro da prévia de vídeo` é o tamanho do vídeo em pixels, `width` e `height`, e os quadros por segundo, `fps`.
# Em todo mapa, chave sem valor no projeto usa o daqui.
"Quadro da prévia de vídeo":
  width: 1080
  height: 1920
  fps: 30
# `Estilo da prévia de vídeo` é o visual do texto e da moldura na prévia: `font` (nome da fonte instalada, vazio é a do sistema em negrito),
# `size`, `fill`, `stroke` e `frameColor` (cores em #RRGGBB), `strokeWidth` (porcentagem do tamanho), `frameWidth` e, opcional, `maxWidth`.
# Sem `maxWidth`, a largura é a distância entre `left` e `right` das `Zonas do Reel`.
"Estilo da prévia de vídeo":
  font: ""
  size: 76
  fill: "#FFFFFF"
  stroke: "#000000"
  strokeWidth: 22
  frameColor: "#FFFFFF"
  frameWidth: 16
# `Estilo da legenda de fala` é o visual do closed caption, o texto do que é dito. `box` é a cor da caixa translúcida atrás dele.
# Fica diferente do `Estilo da prévia de vídeo`, que é o do lettering. `size` é o menor ainda legível no celular, um piso de blogs de ferramentas, sem número oficial do Instagram.
"Estilo da legenda de fala":
  font: ""
  size: 48
  fill: "#FFFFFF"
  stroke: "#000000"
  strokeWidth: 0
  box: "#000000"
# `Zonas do Reel` são as medidas sobre o `Quadro da prévia de vídeo`, em pixels a partir do topo e da esquerda.
# `top`, `bottom`, `left` e `right` limitam a área que a interface do aplicativo não cobre.
# `textCentre` é a faixa do centro do texto principal quando o rosto deixa o meio livre e `textY` a altura padrão dele.
# `imageBoxes` lista as caixas de imagem, a superior e a inferior. `eyesY` é a linha dos olhos.
# `minFontShare` não é pixel: é a fração do tamanho da fonte abaixo da qual a linha reduzida fica pequena demais.
# Os valores foram medidos a olho em Reels publicados, então são aproximados. `top` vem do Facebook, onde o feed mostra só o 4:5 central do mesmo Reel, de 285 a 1635.
"Zonas do Reel":
  top: 285
  bottom: 1590
  left: 160
  right: 920
  textCentre: [1000, 1150]
  textY: 1075
  imageBoxes: [[285, 475], [1150, 1500]]
  eyesY: 650
  minFontShare: 0.67
# `Zonas do TikTok` tem as mesmas chaves das `Zonas do Reel`. A busca no alto foi medida num post aberto no celular e vai até 219.
# A etiqueta do produto ou do local começa em 1491, e os botões, em 900. `bottom` segue o modelo oficial de anúncio do TikTok, que reserva 660 embaixo.
# `right` também segue esse modelo, que reserva 300 no lado dos botões, mais que os 180 medidos no post.
"Zonas do TikTok":
  top: 285
  bottom: 1260
  left: 160
  right: 780
  textCentre: [1000, 1150]
  textY: 1075
  imageBoxes: [[285, 475], [1150, 1260]]
  eyesY: 650
  minFontShare: 0.67
# `Zonas de várias redes` é o limite mais seguro de cada lado entre Reels, Stories, TikTok e Shorts, para o vídeo que sai em mais de uma.
# `top` e `left` são o maior valor entre as redes, e `bottom` e `right`, o menor. Ao mudar a zona de uma rede, refaça a conta aqui.
# `top` vem do Shorts, em medida de terceiros. `bottom` vem da margem de anúncio do Instagram, e `right`, da do TikTok.
"Zonas de várias redes":
  top: 288
  bottom: 1248
  left: 160
  right: 780
  textCentre: [1000, 1150]
  textY: 1075
  imageBoxes: [[288, 478], [1150, 1248]]
  eyesY: 650
  minFontShare: 0.67
```
## Instruções

As habilidades do plugin `photos` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

A edição junta as gravações da pessoa num vídeo vertical, com o texto na tela e as imagens sobrepostas de cada cena. Só entra com gravação: sem ela, diga o que falta gravar. O roteiro, com as cenas e as palavras do texto na tela, vem de `definir-roteiro-de-video`. Não gera cena nova nem publica.

```mermaid
flowchart LR
  Q{O pedido é?} -->|prévia| P2[Passos 2 a 4]
  Q -->|versão final| F[Passos 2 a 5]
  Q -->|roteiro| R[definir-roteiro-de-video]
```

### Passo 2

A edição parte dos arquivos originais, para não perder resolução nem cor. De um álbum, baixe os originais, não a reprodução. Avise quando usou cópia comprimida.

Original em HDR vira SDR com o mapeamento de tom da Apple, que mantém o visual da Pré-Visualização. A prévia, a edição e a exportação partem dessa conversão e seguem em SDR. A conversão pelo FFmpeg deixa a pele chapada, e a exportação em HDR pode sair estourada.

### Passo 3

Antes dos cortes, veja cada gravação a uns 4 quadros por segundo e marque mancha de luz que passa, olho fechado, expressão que cai e pessoa ou mão no fundo. Com um deles no trecho, tente outro take, depois um enquadramento mais fechado e por último encurtar, e diga o que trocou.

Em cada corte, confira quadro a quadro onde o rosto está, do começo ao fim do trecho.

O texto na tela não cobre o rosto nem encosta na cabeça: ele vai em cima ou embaixo, dentro da zona segura. A altura é de cada corte, não do vídeo inteiro.

A legenda de fala e o lettering não se sobrepõem nem têm a mesma cara. A legenda fica no menor tamanho ainda legível no celular. O lettering usa a mesma família, com mais peso, maior, sem a caixa preta e com sombra. Cada linha do roteiro é uma linha no quadro.

A fonte do lettering e da legenda é uma só família, a do design system da marca, nos dois parâmetros de estilo. A fonte do logotipo não escreve texto.

Nunca altere o nome de uma pessoa num lettering ou trocadilho. Vale inventar palavra com ele se o nome seguir certo onde é nome.

A direção de gravação, a edição e a prévia seguem as mesmas zonas. No Reel, são as `Zonas do Reel`. No TikTok, as `Zonas do TikTok`.

O vídeo que sai em mais de uma rede usa as `Zonas de várias redes`. Pergunte em que redes ele sai antes de posicionar o texto.

- Margens sem texto nem imagem: acima de `top`, à esquerda de `left`, à direita de `right` e abaixo de `bottom`, onde ficam os botões e a descrição. A coluna de botões da direita, na metade de baixo, fica dentro da margem lateral.
- Legenda e texto principal: com o meio livre, o centro fica dentro de `textCentre`; com o rosto no meio, acima ou abaixo dele. A largura vai até a distância entre `left` e `right`.
- Imagens e figurinhas: dentro das margens, numa das caixas de `imageBoxes`.
- Enquadramento: os olhos na altura do primeiro terço, em `eyesY`.
- Outra rede: o mesmo Reel pode sair no Facebook, que corta o topo e o pé. Texto, rosto e marca ficam no 4:5 central, inclusive os do encerramento.

### Passo 4

A prévia mostra o ritmo antes da versão final, no `Quadro da prévia de vídeo`.

Toda exportação ou cópia, seja a prévia, a cópia para ver no celular ou a versão final, sai na resolução completa do `Quadro da prévia de vídeo`, nunca menor. Antes de enviar ou publicar, confira a largura e a altura do arquivo. Acima do limite de envio, reduza a taxa de bits, nunca a resolução.

Corte respiros, pausas, sons soltos e repetições sem perder palavra. Fim de palavra dito baixo escapa do transcritor e do detector de silêncio: ouça ou veja o espectrograma. Volume muda em rampa: degrau estala.

Corte seco na mesma tomada muda o enquadramento ou o zoom. Cena de apoio dura cerca de 3 segundos. Mantenha a reação de quem está ao lado, como uma comemoração, e uma legenda bem-humorada pode dizer quem reagiu.

Em homenagem, a pessoa homenageada é a estrela: sem mão no rosto, borrão de movimento, caminhada entre mesas, tempo morto nem fim em quadro congelado, que soa fúnebre. Desfoque terceiros de expressão ruim no fundo, nunca quem faz parte do afeto. Sob o texto final, um momento alegre dela com quem homenageia, com a área do texto limpa.

Anote numa planilha cada corte (arquivo, início, duração e comentário), para não o repetir na série e poder desfazer.

Monte a lista de cortes a partir das cenas do roteiro: a gravação, o início e a duração de cada corte, o lettering em `text` e a legenda de fala em `caption`, com a altura de cada um, a faixa do rosto em `face`, e cada imagem com posição, altura e rotação. Texto em blocos vai em `text` como lista, cada um com a sua altura.
O quadro, o estilo e as zonas vêm de `Quadro da prévia de vídeo`, `Estilo da prévia de vídeo` e das zonas do Passo 3, escritos inteiros em `frame`, `style` e `zones`, com o `Estilo da legenda de fala` em `captionStyle`, e a capa da prévia vai em `cover`. Monte o vídeo pelo script, sem reescrever os comandos a cada vez.
O texto de cada corte leva as quebras do roteiro. O script não quebra linha: reduz a fonte até a maior linha caber na largura máxima, e avisa quando ela fica pequena demais, o que pede mais uma quebra pelo sentido.

Antes de entregar, peça ao script os quadros de conferência, que sobrepõem as zonas a um quadro de cada corte e à capa, e olhe cada um: leia cada linha, para ver se a quebra manteve o sentido, e confira que nada cai nas margens, os olhos ficam na linha do primeiro terço e o texto não cobre o rosto nem a peça. Corrija cada aviso e monte de novo. O aviso que ficar, como uma posição que a pessoa pediu, vai na resposta.

### Passo 5

A versão final parte dos mesmos cortes, no editor de vídeo.

O texto em PNG é só da prévia. No editor, o lettering e a legenda são elementos de texto dele, para a pessoa editar à mão. Sem o estilo no editor, como negrito ou contorno, use o mais próximo e diga o que faltou. Imagem, só para a marca, como o logotipo ou o isologo.

A legenda de fala é curta e nunca entra com fade nem outra animação, que atrasa a leitura. O lettering sai com animação. Um preset de texto pode trazer animação e mudar o tamanho: confira os dois depois de aplicá-lo.

- Resolução: o editor pode exportar menor que o quadro sem avisar. Antes de cada exportação, ajuste a resolução de exportação para a do `Quadro da prévia de vídeo`.
- Cor: trate todas as cenas, inclusive as cruas, no mesmo tom do começo ao fim. Reduza as áreas claras e ponha um pouco de calor onde o trecho é o presente. O trecho que já tem efeito de passado, como VHS, fica como está.
- Luz colorida no rosto, como a de um LED roxo ou azul do local: corrija sem esperar o pedido. Na capa e em foto, ajuste manual de cor ou máscara deixa manchas: use a edição de imagem por IA, na ferramenta que `escolher-ferramentas-de-imagem` indicar, pedindo para mudar só a cor da luz na pele e preservar o rosto e a identidade. Só em foto de adulto. A pessoa compara com a original e escolhe.
- Luz colorida no rosto em vídeo: nenhum método foi validado. Diga isso e mostre o trecho antes de mexer.
- Conferência do rosto: antes de mostrar, olhe de perto a testa, os olhos, os dentes, a boca, o colo e o pescoço.
- Vinheta: no fundo, escura e bem sutil, sem borda marcada nos cantos.
- Clarão: a virada visual pode ser um clarão branco que abre num plano fechado e se afasta até a peça. Entre cenas, ele é curto, para não lavar o rosto.
- Trilha: o Reel pronto tem uma. Avalie uma música por parte da história, como uma cômica na cena cômica e outra no desfecho, da biblioteca livre de royalties do editor, sem cobrir as falas. Confira com a pessoa o nível de cada momento. Mudou a duração de um trecho, realinhe legendas e trilha.
- Encerramento: com despedida ou marca no fim, a última frase fica sozinha até a tela escurecer, como num fade de 0,8 segundo. A despedida e o isologo entram juntos, só com a tela já preta, com a música seguindo e saindo em fade.
- Capa: proponha um quadro do vídeo, como um em que a pessoa olha para a câmera, ou uma foto própria da mesma ocasião, e entregue a imagem escolhida, sem a legenda de fala nem a frase do meio do vídeo.
- Formato da capa: 9:16, com o rosto, o texto e a marca dentro do 4:5 central, que o feed do Facebook mostra e que cabe no 3:4 da grade do perfil, e o mesmo tratamento de cor do vídeo. Confira antes o feed da marca, para o tom combinar.
- Zonas na versão final: antes de exportar, tire um quadro de cada legenda e de cada texto do editor e confira a caixa inteira, com o fundo, contra as zonas do Passo 3. Vale também para um projeto antigo reaberto, que pode ser de antes da regra.
- Aprovação: diga que a pessoa precisa ouvir a trilha antes de aprovar.
- Arquivos: o vídeo, a capa e as cenas sem texto sobem ao registro do post no turno em que ficam prontos, e nunca ficam só numa pasta do computador. O que vai ao ar fica na propriedade de mídias, e o resto, na de mídias de referência. Leia as duas de volta.
- Produtos: antes de entregar, liste por nome os do vídeo, conferidos no catálogo do projeto, e confirme o incerto, para marcá-los no Instagram e no TikTok. A lista vai ao registro do post e aos canais de venda.
- Publicação: é da pessoa, ou com o sim dela. Entregue o vídeo e a capa, com versão e resolução conferidas, porque vídeo publicado não se troca. O TikTok Studio também envia pela web. A marcação de produto pode só existir no celular ou antes de publicar: confira antes de escolher o caminho.

## Problemas comuns

### Prévia montada à mão

Se você escrever os comandos de corte, texto e sobreposição a cada pedido, a prévia muda de um dia para o outro e os mesmos erros voltam.

1. Escreva só a lista de cortes e rode o script.
2. Quando o script não cobrir o caso, evolua o script no repositório de origem.

### Vídeo em resolução menor

Se você exportar ou copiar o vídeo com a configuração que o editor já trazia, ou encolher o quadro para o arquivo caber no envio, o vídeo sai menor sem aviso, e essa cópia pode ser a publicada.

1. Ajuste a resolução de exportação e exporte de novo.
2. Confira a largura e a altura do arquivo antes de enviar.
3. Arquivo grande demais: reduza a taxa de bits.

### Texto sobre o rosto

Se você fixar uma altura para o vídeo inteiro, o texto cai no rosto em algum corte.

1. Veja onde o rosto está em cada corte e informe a faixa em `face`.
2. Suba ou desça o texto daquele corte, ou divida as frases em dois blocos.

### Texto como imagem no editor

Se você levar à versão final o texto em PNG da prévia, a pessoa não consegue corrigir uma palavra nem mover uma linha à mão.

1. Recrie cada texto com o recurso de texto do editor.
2. Deixe como imagem só a marca.

### Legenda de fala por baixo da busca

Se você puser a legenda de fala no alto, acima de `top`, a busca e as abas do aplicativo passam por cima dela, e quem assiste sem som perde a fala. Depois de publicado, só exportando e publicando de novo se corrige.

1. Desça a legenda até a caixa dela ficar inteira abaixo de `top`.
2. Confira a versão final, e não só a prévia.

### Texto embaixo do Reel

Se você puser a legenda ou uma figurinha na base ou na coluna da direita, os botões e a descrição do aplicativo cobrem o conteúdo.

1. Deixe o texto dentro de `top` e `bottom` e as imagens nas caixas de `imageBoxes`.
2. Confira os quadros com as zonas sobrepostas. Texto longo que invade a imagem pede frase menor.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### monte o Reel com essas gravações

A prévia saiu com o texto fora do rosto, e a versão final, com uma música na cena cômica e outra no desfecho.

## Casos-limite

- A pessoa pede a prévia sem gravação: diga o que gravar primeiro.
- Sem `swiftc`, fora do macOS: tire o texto da lista de cortes, monte a prévia sem texto na tela e diga isso.
- O corte tem fala e lettering ao mesmo tempo: dê alturas que não se sobrepõem ou divida o corte.
- O rosto toma o quadro quase inteiro: use um enquadramento mais aberto, outro trecho ou texto mais curto.
- Sem o mapeamento de tom da Apple, fora do macOS, e original em HDR: peça uma cópia em SDR feita num aparelho da Apple.

## Pegadinhas

- No app Edits, a exportação pode sair em 720 × 1280 por padrão. Ajuste em `setExportSettings`: `resolutionType` `HD`, com o lado menor em 1080, `aspectRatio`, `quality` `High`, `dynamicRange` `SDR` e `frameRate`. A primeira chamada exige os cinco. O `HD` do menu do app é o de 720, que na ferramenta é `720p`.
- No app Edits, filtro e correção de cor não se aplicam a uma foto. Converta a foto num clipe curto em 1080 × 1920 e exporte um quadro.
- Ajustar a pele à mão, por matiz, temperatura, canal ou máscara, parece tirar a luz colorida. O rosto fica com manchas e sem vida, os dentes esverdeados, e o ajuste global muda roupa e fundo.
- No app Edits, a lista de fontes pode parecer ter só a Instrument Sans Regular, e o negrito não muda o desenho. Os pesos `InstrumentSans-Regular_Medium` e `InstrumentSans-Regular_SemiBold` existem em `setTextFont`.
- No app Edits, contorno e sombra saem de `setEmphasis`, com `outline` e `liftShadow`. A legenda fica legível com `backgroundPill` na cor `#00000099`; o lettering, sem caixa, com `liftShadow`.
- No app Edits, a legenda no menor tamanho legível é o tamanho 16, perto de 48 px num quadro de 1080 × 1920.
- Os presets de texto com caixa do app Edits parecem resolver a legibilidade. Eles trocam a fonte e animam o texto, e o `Typewriter Box` não completa uma frase curta.
- No app Edits, trocar mídia não exige remontar: `replaceElementMedia` mantém posição e duração, e `slipClip` escolhe o trecho. `trim` que estende a linha principal arrasta vídeo e texto, mas não a música das faixas de áudio: mova à mão.
- O quadro que o FFmpeg extrai de um vídeo HLG sai lavado, e não é o que se vê. Confira com `AVAssetImageGenerator` e `dynamicRangePolicy = .forceSDR`.

## Scripts disponíveis

- `python3 scripts/render_video_preview.py <lista de cortes>.json <prévia>.mp4 --cover <capa>.jpg --check <pasta>` monta a prévia, com `--cover` a capa e com `--check` os quadros de conferência das zonas. O formato da lista de cortes está no `--help`.
- `ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 <vídeo>` mostra a largura e a altura do arquivo.
- `scripts/draw_text.swift` desenha o texto da prévia em PNG, chamado pelo script acima.
- `avconvert -p Preset1920x1080 -s <original> -o <sdr>.mp4` converte o original HDR em SDR, no macOS.

1. No Passo 2, converta o original em HDR. No Passo 4, grave a lista de cortes numa pasta temporária, fora do repositório, e rode o script. No Notion, sem o script, diga que a prévia precisa de uma sessão com o harness no computador.
