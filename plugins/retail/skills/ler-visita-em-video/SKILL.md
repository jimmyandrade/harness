---
name: ler-visita-em-video
description: Lê no Mac, com o Vision da Apple, o vídeo de uma pessoa diante do estande, separa as fases da visita, como pegar peça e ir ao espelho, e as converte nos eventos do funil com poucos tokens. Usada quando a pessoa manda um vídeo do estande, real ou simulado, mesmo sem dizer funil. NÃO serve para transcrever a fala, ler gravação de tela nem gravar a visita.
metadata:
  author: jimmyandrade
  version: "0.1.0"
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
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Receba o caminho do vídeo e confirme que ele existe, com a duração e a data de gravação pelo `ffprobe`. A leitura roda no Mac da pessoa, com o macOS, o `swiftc` e o `ffmpeg`. Sem eles, diga o que falta e pare. Não envie o vídeo a um serviço externo.

### Passo 2

Rode o leitor de `Scripts disponíveis`. Ele extrai um quadro por segundo, lê cada um com o Vision e imprime uma linha por fase:

| Fase | O que o Vision viu |
| --- | --- |
| `empty` | Ninguém no quadro |
| `present` | A pessoa perto da câmera, com as mãos abaixo dos ombros |
| `reaching` | As mãos acima dos ombros, como quem pega um cabide |
| `far` | A pessoa pequena no quadro, no fundo do estande |

Leia as fases antes de abrir qualquer imagem: elas já dizem onde a visita muda.

### Passo 3

Abra só a folha de quadros, uma imagem com o segundo do meio de cada fase, na ordem, da esquerda para a direita e de cima para baixo. Nela, ache o que o Vision não nomeia: a peça erguida, o suporte, o espelho, o manequim e se alguém atendeu. Abra outro quadro só para tirar uma dúvida que muda um evento, como se a pessoa devolveu a peça.

### Passo 4

Converta as fases nos estados da tabela de `registrar-funil-da-expografia`, com a hora do vídeo:

- a primeira fase com pessoa é Passando, e o quadro em que ela para diante das peças é Parou;
- `reaching` junto de uma arara é Tocou e, com a peça erguida, Peça na mão;
- `far` diante do espelho, com a peça junto ao corpo, é No espelho;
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

## Casos-limite

- Duas pessoas no quadro: o leitor conta as duas, mas as fases não separam quem é quem. Separe na folha e faça uma visita para cada.
- O reflexo no espelho pode contar como uma segunda pessoa: confira na folha antes de abrir outra visita.
- A câmera se mexe: a altura da pessoa no quadro deixa de dizer se ela está no fundo. Diga que `far` não é confiável nesse vídeo.
- O vídeo tem fala: transcreva com `transcrever-audio-e-video`, se a pessoa pedir, e cruze com as fases.

## Pegadinhas

- `far` parece sempre o espelho. É só a pessoa no fundo: a folha diz o que havia lá.
- `reaching` parece sempre uma peça na mão. Ela pode só arrumar o cabide: a folha diz se a peça saiu da arara.
- O Vision não reconhece a peça. A cor e a estampa vêm da folha, e a unidade vem da pessoa.

## Scripts disponíveis

- `scripts/visit.js`: lê o vídeo. Rode `node scripts/visit.js "<vídeo>" --out "<Pasta de saída>"`. Ele compila `scripts/read_frames.swift` na primeira vez e imprime uma linha por fase, como `7-13s reaching`, e o caminho da folha, com o segundo de cada quadro. `phases.json`, na pasta de saída, guarda as fases e a leitura de cada segundo.
- `scripts/read_frames.swift`: lê cada quadro com o Vision e imprime uma linha JSON com as pessoas, a altura das mãos e a cena.
- O teste é `scripts/visit.test.js`, em Node. Para testar, rode `node --test` na pasta `scripts/`.
