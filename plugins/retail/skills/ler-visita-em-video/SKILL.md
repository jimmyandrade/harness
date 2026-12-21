---
name: ler-visita-em-video
description: Lê no Mac, com o Vision da Apple, o vídeo de uma pessoa diante do estande, separa as fases da visita, como pegar peça e ir ao espelho, e as converte nos eventos do funil com poucos tokens. Usada quando a pessoa manda um vídeo do estande, real ou simulado, mesmo sem dizer funil. NÃO serve para transcrever a fala, ler gravação de tela nem gravar a visita.
metadata:
  author: jimmyandrade
  version: "0.2.1"
  related:
    - evoluir-habilidade
    - registrar-funil-da-expografia
    - transcrever-audio-e-video
---

# Ler visita em vídeo

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Pasta de saída` guarda os quadros, as fases e a folha de quadros. Vazio, é uma pasta de trabalho temporária da sessão.
"Pasta de saída": ""
# `Pasta das zonas` guarda um arquivo de zonas por expografia e câmera, como `<expografia>-camera-1.json`. Vazio, as zonas ficam na `Pasta de saída` e se perdem com ela.
"Pasta das zonas": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Receba o caminho do vídeo e confirme que ele existe, com a duração e a data de gravação pelo `ffprobe`. A leitura roda no Mac da pessoa, com o macOS, o `swiftc`, o `python3` e o `ffmpeg`. Sem eles, diga o que falta e pare. Não envie o vídeo a um serviço externo.

### Passo 2

Com uma câmera fixa, ou mais de uma, marque as zonas de cada câmera uma vez por expografia: as araras e o espelho só mudam de lugar quando a expografia muda. Procure o arquivo da expografia e da câmera na `Pasta das zonas`.

Sem ele, rode o leitor com `--calibrate`: ele grava um quadro do estande vazio com uma grade de 10 por 10, contada a partir do canto de cima à esquerda. Abra esse quadro e escreva as zonas como polígonos na grade, no chão onde a pessoa pisa, como a entrada, cada arara, o espelho e o provador. A zona da frente passa da borda de baixo quando a câmera corta os pés de quem está perto. Grave o arquivo na `Pasta das zonas`.

Sem zonas, como num vídeo de celular avulso, o leitor estima a profundidade pela altura da pessoa no quadro, o que só vale com a câmera de frente e na altura dos olhos.

Rode o leitor de `Scripts disponíveis` com cada vídeo e o arquivo de zonas dele. Ele extrai um quadro por segundo, lê cada um com o Vision e imprime uma linha por fase:

| Fase | O que o Vision viu |
| --- | --- |
| `empty` | Ninguém no quadro |
| o nome da zona, como `rack-1` | Os pés da pessoa nessa zona |
| `rack-1 reaching` | As mãos acima dos ombros nessa zona, como quem pega um cabide |
| `outside` | A pessoa fora de todas as zonas |
| `present` e `far`, sem zonas | A pessoa perto da câmera ou no fundo do estande |

Com duas câmeras, o leitor as alinha pela hora de gravação de cada vídeo e, onde as duas veem a pessoa, fica com a primeira da lista. Ponha primeiro a câmera geral, que vê o estande inteiro, e depois a de frente para as araras. Os relógios das câmeras precisam estar certos.

Leia as fases antes de abrir qualquer imagem: elas já dizem onde a visita muda.

### Passo 3

Abra só a folha de quadros, uma imagem com o segundo do meio de cada fase, na ordem, da esquerda para a direita e de cima para baixo. Nela, ache o que o Vision não nomeia: a peça erguida, o suporte, o espelho, o manequim e se alguém atendeu. Abra outro quadro só para tirar uma dúvida que muda um evento, como se a pessoa devolveu a peça.

### Passo 4

Converta as fases nos estados da tabela de `registrar-funil-da-expografia`, com a hora do vídeo:

- a primeira fase com pessoa é Passando, e o quadro em que ela para diante das peças é Parou;
- `reaching` numa arara é Tocou e, com a peça erguida, Peça na mão;
- a zona do espelho, com a peça junto ao corpo, é No espelho, e a do provador é Provando;
- a peça que volta ao lugar é Devolveu à arara, e a última fase com pessoa é Saiu.

Marque como inferido o evento que a imagem não mostra, como a devolução feita fora do quadro. Dê a cada peça um identificador provisório pela cor ou pela estampa, como manda `registrar-funil-da-expografia`.

### Passo 5

Entregue a visita a `registrar-funil-da-expografia`, que valida e grava. Responda com a tabela de tempo, estado e o que a pessoa fez, o desfecho, o tempo no estande, o que foi inferido e as peças que faltam identificar.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Leitor de gravação de tela

Se você ler o vídeo do estande com o leitor de quadros de `transcrever-audio-e-video`, ele guarda um quadro só, porque o texto da tela não muda, e o Foundation Models descreve uma tela que não existe.

1. Use o leitor desta habilidade.
2. Deixe o de `transcrever-audio-e-video` para gravação de tela.

### Quadros abertos um a um

Se você abrir os 60 quadros para entender a visita, a leitura gasta dezenas de imagens no lugar de uma.

1. Leia as fases.
2. Abra só a folha de quadros.

### Manequim lido como pessoa

Se você contar como pessoa uma pose sem caixa de pessoa e com as mãos baixas, o manequim vira uma visita.

1. Deixe o leitor decidir: pose sem caixa só conta com as mãos erguidas.
2. Confira na folha o quadro da primeira fase com pessoa.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Interprete o vídeo da visita simulada ao estande

O vídeo tinha 61 segundos. O leitor separou 10 fases. A folha mostrou a pessoa erguendo uma peça de estampa escura dos 7 aos 13 segundos e uma azul dos 22 aos 25, e indo ao espelho do fundo com a azul dos 37 aos 59. A visita fechou em Saiu sem comprar, com 58 segundos no estande. A devolução da peça azul ficou como inferida, porque aconteceu fora do quadro.

### Marque as zonas da câmera do estande

O leitor gravou o quadro do segundo 1, com o estande vazio e a grade. Marquei cinco zonas no chão: entrada, arara da frente, arara de trás, espelho e provador, com a da frente passando da borda de baixo. Rodando de novo, as fases saíram com o lugar: a pessoa pegou peças na arara da frente dos 7 aos 13 e dos 22 aos 25 segundos e ficou no espelho dos 37 aos 59.

## Casos-limite

- Duas pessoas no quadro: o leitor conta as duas, mas as fases não separam quem é quem. Separe na folha e faça uma visita para cada.
- O reflexo no espelho pode contar como uma segunda pessoa: confira na folha antes de abrir outra visita.
- A câmera se mexe: as zonas e a altura da pessoa deixam de valer. Diga que as zonas não são confiáveis nesse vídeo e marque-as de novo quando a câmera parar.
- A expografia muda, como uma arara que troca de lugar: marque as zonas de novo, num arquivo da expografia nova.
- O vídeo tem fala: transcreva com `transcrever-audio-e-video`, se a pessoa pedir, e cruze com as fases.

## Pegadinhas

- `far` parece sempre o espelho. É só a pessoa no fundo: com zonas, o leitor diz o lugar, e sem elas a folha diz.
- A zona é o lugar onde os pés estão, não as mãos. Quem estica o braço para a arara de trás continua na zona da frente.
- `reaching` parece sempre uma peça na mão. Ela pode só arrumar o cabide: a folha diz se a peça saiu da arara.
- O Vision não reconhece a peça. A cor e a estampa vêm da folha, e a unidade vem da pessoa.

## Scripts disponíveis

- `scripts/visit.py`: lê os vídeos. Rode `python3 -I scripts/visit.py "<vídeo>" --zones "<arquivo de zonas>" --out "<Pasta de saída>"`, repetindo o vídeo e as zonas para cada câmera.
  - Com `--calibrate`, ele grava o quadro com a grade de cada câmera, em `camera-<n>/calibration.jpg`, e para.
  - Sem `--calibrate`, ele imprime uma linha por fase, como `8-13s rack-1 reaching`, e o caminho da folha, com o segundo de cada quadro. `phases.json` guarda as fases e a leitura de cada segundo de cada câmera.
  - O arquivo de zonas é um JSON com `grid` e `zones`, cada zona com `name` e `polygon`, os pontos na grade.
- `scripts/read_frames.swift`: lê cada quadro com o Vision e imprime uma linha JSON com as pessoas, a posição dos pés, a altura das mãos e a cena. O `visit.py` o compila na primeira vez.
- O teste é `scripts/test_visit.py`. Para testar, rode `python3 -I scripts/test_visit.py`.
