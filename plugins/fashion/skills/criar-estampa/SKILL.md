---
name: criar-estampa
description: Cria o desenho de uma estampa a partir de uma foto ou de uma base existente, do recorte ao motivo distribuído e ao raporte sem emenda. Usada quando a pessoa quer criar, repetir ou variar uma estampa, mesmo sem dizer raporte. NÃO serve para cadastrar a estampa ou o tecido.
compatibility: Precisa de Node.js e ImageMagick.
metadata:
  author: jimmyandrade
  version: "0.11.0"
  related:
    - definir-estampa
    - gerar-imagem-com-ia
---

# Criar estampa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Entrega com IA` é `motivo distribuído` ou `raporte`. É onde a criação para quando quem a executa é a IA.
"Entrega com IA": "motivo distribuído"
# `Tokens de opacidade` é onde ficam os tokens de opacidade do design system, como um arquivo e o grupo dele. Vazio, a opacidade é um número.
"Tokens de opacidade": ""
```

## Instruções

### Passo 1

Siga as etapas na ordem e não pule nenhuma.

O ponto de partida é uma foto ou uma base existente, como um motivo já recortado, uma composição ou uma estampa que vai ser revisada. Com uma base, confira cada etapa anterior à dela, a começar pela cor, e refaça só a que falta.

```mermaid
flowchart LR
  F[Foto original] --> C[Cor e ajustes base] --> R[Recorte e tratamento do elemento] --> B[Fundo] --> D[Motivo distribuído] --> I[Filtros] --> G[Grade expandida] --> P[Raporte] --> V[Blocos e variações]
```

Comece pela correção de cor e pelos ajustes base da foto, antes do recorte e da composição. Depois recorte o elemento principal, o que vira o motivo, e aplique nele os tratamentos que ele precisa.

Decida o fundo com a pessoa: PNG com fundo transparente ou o fundo que faz sentido para essa estampa. Diga a decisão na resposta, para ela ser registrada.

### Passo 2

Distribua os elementos variando escala, rotação, espaçamento e direção o bastante para a repetição não ser fácil de perceber. O resultado é o motivo distribuído, a composição base ainda sem filtro e sem o raporte ajustado, e é uma entrega própria.

As bordas do motivo distribuído já se completam: o que sai pela direita entra pela esquerda, e o que sai por baixo entra por cima. A pessoa repete o módulo para ver a estampa, e um motivo cortado na borda parece erro.

A cartela mostra a estampa repetida em três por três e, ao lado, a mesma repetição com o contorno de cada módulo e o módulo inteiro do meio destacado. Sem o contorno, a pessoa não sabe onde a repetição começa e não consegue conferir a emenda. Os arquivos da estampa saem sem o contorno.

Toda cartela traz escrito o identificador da versão, como `gerar-imagem-com-ia` manda, para a pessoa dar o feedback por ele. Passe a cartela pronta, ou todas as opções juntas, por `<pasta do plugin photos>/scripts/contact-sheet/contact_sheet.py`. Sem o plugin `photos`, escreva o identificador na própria imagem.

A estampa aceita um motivo ou vários, como as variações de um mesmo desenho. Recorte cada um à parte. Eles entram em partes iguais, e os iguais ficam longe um do outro.

Cada motivo tem um arquivo só, o canônico, que é o recorte tratado no maior tamanho. Não faça cópias reduzidas dele. A escala multiplica o tamanho do arquivo, então, com arquivos de tamanhos diferentes, dê a mesma altura a todos com `--motif-height`, ou a cada camada com `motifHeight`.

Quando a pessoa pede camadas, profundidade ou elementos ao fundo, monte cada camada como o Passo 3 manda.

Com `Entrega com IA` em `motivo distribuído`, entregue o motivo distribuído com a cartela e pare. Os filtros, a grade expandida e o arranjo da repetição esperam a pessoa pedir o raporte. O arranjo que ela já disse, como o de cada camada, entra agora.

### Passo 3

Este passo só vale para uma estampa em camadas.

Camadas dão profundidade: o que está longe fica menor e mais apagado, e o que está perto fica maior e nítido. Podem ser duas ou mais, sempre num único raporte.

```mermaid
flowchart LR
  L[Fundo: menor e mais apagado] --> M[Meio, se houver] --> P[Frente: maior e opaca] --> U[Um módulo só]
```

Defina para cada camada o arranjo, a quantidade, a escala e a opacidade, do fundo para a frente. Sem escolha da pessoa, use duas: o fundo no reto e a frente no meio-salto. As faixas de escala não se cruzam, porque um elemento do fundo do tamanho de um da frente desfaz a distância.

Com mais de um motivo, pergunte onde cada um entra: só numa camada, ou distribuído em todas. Sem resposta, distribua todos.

A opacidade vem dos `Tokens de opacidade`: leia o valor na fonte e diga o nome do token na resposta. Sem token que sirva, ou quando a pessoa disser um valor, use o número, entre 0 e 1. O número que você escolheu vai marcado como sugestão. A camada da frente fica em 1.

Arranjos diferentes se juntam num módulo que repete no reto: diga isso ao entregar, porque quem repetir o arquivo no meio-salto quebra a emenda. Camadas de arranjo igual mantêm esse arranjo.

A opacidade deixa ver o que está atrás. Com o fundo transparente, a camada apagada muda com a cor do tecido: mostre-a sobre o fundo decidido.

### Passo 4

Antes de aplicar um filtro, decida com a pessoa onde ele entra: no motivo, na distribuição ou nos dois. Diga a escolha e confira que o efeito fica igual em toda a composição. A manipulação estética vem depois dos filtros.

### Passo 5

Expanda a grade antes de fechar o raporte: um módulo maior, com mais elementos, repete menos. Só depois ajuste o raporte, sem linha, coluna, bloco idêntico nem marca previsível.

Escolha o arranjo da repetição. No reto, os módulos ficam lado a lado. No meio-salto, cada coluna desce meio módulo, o que esconde melhor a repetição. No tijolinho, cada fileira anda meio módulo para o lado. O módulo fechado num arranjo só repete nele: diga qual é ao entregar o arquivo.

Com motivos espalhados, comece pelo meio-salto: no reto, as fileiras e os vazios se alinham e a repetição aparece. Com mais de um arranjo em dúvida, faça uma cartela para cada um.

Para motivos recortados, desenhe cada um nas nove posições vizinhas do módulo, no arranjo escolhido. Não misture a imagem com uma cópia deslocada para esconder o corte: num desenho de formas definidas sobram fantasmas.

Para um desenho contínuo ou feito à mão, siga o método das quatro partes, que fecha o raporte infinito:

1. Desenhe no centro, sem encostar nas bordas.
2. Divida o módulo em quatro partes iguais e troque as opostas na diagonal, sem girar nem espelhar. As bordas de fora se encontram no meio e passam a se completar.
3. Preencha o vazio do centro, sem encostar nas bordas.
4. Repita o módulo e confira.

A mesma troca serve de conferência em qualquer módulo reto: ela leva as emendas para o centro, onde um corte aparece. Trocar de novo devolve o módulo original.

Confira o resultado na cartela, dos dois lados, e abra a imagem antes de entregar: o contorno mostra onde olhar a emenda, e o lado sem contorno mostra se a repetição salta aos olhos. Um motivo cortado ou uma linha na emenda reprova o módulo.
Olhe também de longe: repita o módulo pequeno, umas cinco vezes para cada lado. Leque, onda, guirlanda e fileira só aparecem assim, quando os elementos maiores se alinham ou quase se encostam.

Se aparecer um buraco, uma fileira, um leque ou uma marca, mude a semente, a quantidade ou o tamanho do módulo e gere de novo.

Para mudar só alguns motivos de uma estampa já gerada, edite as posições no JSON que o script devolveu e desenhe de novo com `--placements`. A semente nova sorteia tudo outra vez e perde o que a pessoa já aprovou. Numa mistura de arranjos, mude junto o gêmeo do motivo, que fica a meio módulo na largura e na altura.

### Passo 6

Guarde uma base limpa do motivo distribuído e outra do raporte. Blocos e variações saem de uma cópia da base, e a base nunca é sobrescrita.

Guarde com cada versão, na mesma pasta, o arquivo canônico de cada motivo que ela usa, a cartela e o JSON das posições que o script devolveu. A semente não basta: uma versão nova do script sorteia de outro jeito, e a mesma semente dá outra estampa. As posições redesenham a mesma, com `--placements`.

### Passo 7

Na resposta, entregue os arquivos, a decisão de fundo, o arranjo, a escala e a opacidade de cada camada, onde entrou cada filtro e o que ainda está em tratamento. Para cadastrar, ou guardar o estudo com as versões, siga `definir-estampa`.

Uma estampa feita para testar a técnica é um estudo: diga isso e não cobre da pessoa a escolha de uma versão.

## Problemas comuns

### Leque ou fileira de longe

Se você conferir a estampa só de perto, a pessoa vê de longe um leque ou uma fileira que ninguém desenhou.

1. Repita o módulo pequeno e olhe a imagem antes de entregar.
2. Mude a quantidade da camada, e não só a semente: uma quantidade que se encaixa em linhas volta a formar fileiras.
3. Se a pessoa gostar do desenho, pergunte se ele vira proposital.

### Motivo cortado na borda

Se você entregar um módulo com motivos cortados nas bordas e sem a outra metade do lado oposto, a pessoa o repete e a estampa não continua, nem na vertical nem na horizontal.

1. Gere o módulo pelo script, que completa as bordas também no motivo distribuído.
2. Olhe as emendas na cartela, em cima de cada contorno.
3. Mande a cartela junto do módulo.

### Raporte ajustado sem pedido

Se você aplicar filtro, expandir a grade ou trocar o arranjo ao entregar o motivo distribuído, a pessoa perde a composição base para mexer.

1. Entregue o motivo distribuído, com as bordas completas.
2. Ajuste o raporte só quando a pessoa pedir ou com `Entrega com IA` em `raporte`.

### Elemento com cara de carimbo

Se você repetir o elemento com o mesmo tamanho e ângulo, a estampa parece carimbada.

1. Varie escala, rotação, espaçamento e direção.
2. Olhe o módulo repetido em três por três antes de entregar.

### Estampa que não se refaz

Se você guardar só a imagem e a semente, a estampa não volta igual depois que o script muda.

1. Guarde o JSON das posições e o arquivo canônico de cada motivo.
2. Sem as posições, rode o script na versão da época, compare a imagem com a guardada e só então grave o JSON.

### Base sobrescrita

Se você aplicar filtro ou mover bloco no único arquivo, não há como voltar nem comparar.

1. Copie a base.
2. Trabalhe na cópia.

### Ajuste de cor no fim

Se você recortar antes de corrigir a cor, cada recorte precisa ser corrigido de novo.

1. Corrija a cor da foto.
2. Só então recorte.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### monta uma estampa com essa flor

Corrigi a cor da foto, recortei a flor, perguntei o fundo e entreguei o motivo distribuído com as bordas completas e a cartela dele.

### agora fecha o raporte

Perguntei onde entrariam os filtros, expandi a grade, propus o meio-salto para esconder a repetição, conferi a cartela e guardei a base limpa.

### quero essas flores em duas camadas, com as do fundo mais apagadas

Fiz o fundo no reto, com flores pequenas na opacidade do token do design system, e a frente no meio-salto, com flores grandes e opacas. Entreguei um módulo só, que repete no reto, com a cartela.

### mistura estas duas flores, a azul só no fundo

Recortei as duas, usei a mesma altura com `--motif-height`, sem criar cópias, fixei a azul na camada do fundo e distribuí a outra nas duas camadas.

### sobe só esta flor da borda

Mudei a flor e a gêmea dela no JSON das posições, desenhei de novo com `--placements` e conferi a emenda na cartela. As outras flores ficaram no lugar.

## Casos-limite

- A pessoa já tem o elemento recortado com a cor certa: comece no fundo.
- A pessoa pede para revisar uma estampa que já existe: trabalhe numa cópia dela e não a sobrescreva.
- O desenho é uma textura contínua, sem formas: o script não serve. Siga o método das quatro partes do Passo 5 e não entregue mistura com fantasma como pronta.
- O motivo é maior que o módulo: aumente o módulo ou reduza a escala. Numa mistura de arranjos, o meio-salto e o tijolinho usam só metade do módulo.
- A camada do fundo some atrás da frente: aumente a quantidade do fundo ou diminua a da frente.
- O JSON das posições não tem `width` e `height`, porque é de uma versão antiga: passe o tamanho do módulo no comando.
- O design system tem token de opacidade, mas nenhum tão apagado quanto a pessoa quer: use o número e diga que ele não é token.

## Pegadinhas

- A camada da frente está no meio-salto, e o arquivo parece repetir assim. O módulo com arranjos misturados repete no reto.
- A distribuição mais regular parece a melhor. Com poucos elementos, ela vira uma grade, e a grade aparece como fileira.
- O motivo cortado na borda parece normal no módulo sozinho. Só é normal quando a outra metade está no lado oposto.
- Um módulo reto parece servir também no meio-salto. As bordas dele não se encontram com o vizinho deslocado.
- Um módulo que fecha nas bordas parece pronto. A fileira e o bloco repetido só aparecem com o módulo lado a lado.
- A cópia deslocada tira o corte e parece resolver. Em formas definidas ela deixa o desenho duplicado e translúcido.
- Uma variação de cor ainda em teste parece versão final. Com a cor em aberto, a estampa está em tratamento.

## Scripts disponíveis

- `scripts/make_repeat.js`: distribui os motivos num módulo que sempre repete sem emenda, em uma camada ou mais. Devolve em JSON o tamanho e o arranjo do módulo, os motivos do arquivo de camadas e, por camada, o nome, os arquivos dos motivos, a altura deles quando foi dada, o arranjo, a opacidade, a semente, a maior sobreposição, a menor distância, o maior vazio e a posição, a escala e o ângulo de cada elemento. Com `--card`, faz a cartela. O teste é `scripts/make_repeat.test.js`.

1. Motivo distribuído: `node scripts/make_repeat.js --width <px> --height <px> --count <n> --seed <n> --tries <n> --background <cor ou none> --out <módulo.png> --card <cartela.png> <motivo.png...>`. `--preview <três-por-três.png>` grava só a repetição, no tamanho original. `--tries` testa sementes seguidas e fica com a de espaço mais regular: comece com 100.
2. Raporte: o mesmo comando com `--layout <straight, half-drop ou brick>`, que é o reto, o meio-salto ou o tijolinho. `--scale <mín,máx>` e `--rotation <graus>` mudam a variação. `--motif-height <px>` é a altura de todo motivo na escala 1, qualquer que seja o tamanho do arquivo.
3. Camadas: o mesmo comando com `--layers <camadas.json>`, uma lista do fundo para a frente: `[{"layout":"straight","count":90,"scale":[0.3,0.4],"opacity":0.6,"motifs":["motivo.png"]},{"layout":"half-drop","count":22,"scale":[0.6,0.8],"motifs":["motivo.png"]}]`. `count` é a quantidade no módulo inteiro, par no meio-salto e no tijolinho de uma mistura. `seed` fixa a semente de uma camada já aprovada, e `motifHeight` dá a altura dos motivos só naquela camada. O que faltar vem das opções do comando.
4. Motivo por camada: no lugar da lista, `{"motifs":[{"file":"a.png"},{"file":"b.png","layer":"frente"}],"layers":[{"name":"fundo",...},{"name":"frente",...}]}`. O motivo com `layer` fica só naquela camada, e o sem `layer` é distribuído em todas.
5. Posições editadas: `node scripts/make_repeat.js --placements <posições.json> --out <módulo.png> --card <cartela.png>`. O arquivo é o JSON que o script devolveu, com `motif`, `x`, `y`, `scale` ou `angle` mudados. Rode na pasta em que os caminhos dos motivos valem. Nada é sorteado, e as medidas de espaço são refeitas.
6. Vista de longe: `magick <módulo.png> -background white -flatten -resize 300x300 +repage <pequeno.png>` e `magick -size 1500x1500 tile:<pequeno.png> <longe.png>`. Num módulo que repete no meio-salto ou no tijolinho, reduza a `--preview` em vez de usar `tile:`, que só repete no reto.
7. Troca das quatro partes: `magick <módulo.png> -roll +<metade da largura>+<metade da altura> <trocado.png>`. O mesmo comando desfaz a troca.
