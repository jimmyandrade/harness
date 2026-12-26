---
name: criar-estereograma
description: Gera um estereograma em que um logo surge em 3D de uma faixa de textura e de um mapa de profundidade. Usada quando a pessoa quer esconder uma marca num fundo, padrão ou avatar em 3D, mesmo sem dizer estereograma. NÃO serve para criar a textura ou o logo.
compatibility: Precisa de Python 3, NumPy e Pillow.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - criar-estampa
    - evoluir-habilidade
---

# Criar estereograma

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Confirme as duas entradas e o uso. A faixa é a textura que se repete. O mapa de profundidade é a forma que vai surgir, com branco perto e preto longe. O uso, como marca, fundo, padrão ou avatar, decide a proporção e o tamanho final. Se a pessoa só tem o logo, o mapa sai dele.

Pergunte como a pessoa vê estereogramas: olhando através da imagem (visão paralela, o padrão) ou com os olhos cruzados. Quem cruza vê a profundidade invertida, e o mapa é invertido para ela. Diga na resposta qual das duas foi usada.

### Passo 2

Antes de gerar, confira esta lista:

- [ ] O mapa é mais largo que a faixa, e a forma começa depois da primeira faixa, que é só cópia e não leva profundidade.
- [ ] A forma tem branco perto e fundo preto. Um logo escuro sobre fundo claro afunda: inverta.
- [ ] As bordas têm transição suave. Tom chapado dá uma placa lisa, e um degradê dá volume.
- [ ] A faixa tem detalhe denso em todas as direções, cor variada e nenhuma repetição visível na vertical.

Largura da faixa de um sexto a um oitavo da imagem é o ponto de partida. A validar.

### Passo 3

Gere e leia o JSON. Cada aviso é tratado antes de entregar: profundidade dentro da primeira faixa, mapa estreito e faixa quase lisa não se entregam sem a pessoa ver o aviso.

Ajuste pelo sintoma. Forma fraca ou achatada: mais deslocamento. Imagem dupla ou fantasma: menos. Borda serrilhada: mais desfoque no mapa. Forma afundada em vez de saltar: inverta o mapa.

### Passo 4

Entregue o PNG, o mapa usado e os parâmetros que reproduzem o resultado: faixa, largura da faixa, deslocamento, desfoque, inversão e o modo de visão. Uma forma que só aparece a quem funde a imagem leva sempre o texto alternativo com o que ela esconde. Quando for marca, uma versão plana vai ao lado, porque o estereograma sozinho não se lê.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Forma que não aparece

Se você gerar com a forma colada à borda esquerda, a primeira faixa a engole.

1. Mova a forma para depois da primeira faixa ou aumente a largura do mapa.
2. Gere de novo e confira que o aviso sumiu.

### Efeito perdido depois de gerar

Se você redimensionar ou salvar em JPEG, a correspondência pixel a pixel quebra e a forma some.

1. Gere já no tamanho final.
2. Entregue PNG e avise que uma plataforma que recomprime estraga o efeito.

### Logo transparente que vira buraco

Se você usar um PNG de fundo transparente e contar com a cor escondida sob a transparência, o script a ignora e lê só a transparência.

1. Deixe o logo claro sobre transparente, ou escuro e use a inversão.
2. Não troque o fundo por branco: branco é perto.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### esconde o logo num fundo de textura

Perguntei se a pessoa vê em visão paralela. Fiz o mapa a partir do logo, com a forma longe da borda esquerda e bordas suaves, gerei e entreguei o PNG, o mapa e os parâmetros.

### o logo está afundado

Invertei o mapa, mantendo faixa e deslocamento, e gerei de novo.

## Casos-limite

- A pessoa não tem faixa: não invente. Peça a textura, ou crie-a antes com a habilidade que cuida de estampas.
- A imagem final é pequena, como um avatar: a faixa também é pequena. Se o aviso disser que não há profundidade em pixel inteiro, aumente o tamanho final.
- O mapa é uma foto e não uma forma: aumente o desfoque, ou o efeito vira ruído.

## Pegadinhas

- A forma parece presente na imagem plana e some no 3D quando está na primeira faixa. O aviso do script é o único sinal.
- Um PNG transparente é achatado sobre preto. Transparente é longe, qualquer que seja a cor escondida.
- Uma faixa lisa gera imagem tecnicamente certa e impossível de fundir. O aviso de faixa lisa conta.
- A inversão vale para o mapa escuro sobre claro e para quem cruza os olhos. As duas juntas voltam ao normal.

## Scripts disponíveis

- `scripts/stereogram.py`: monta o estereograma a partir da faixa e do mapa. Devolve em JSON o tamanho, a largura da faixa, o deslocamento em pixels e os avisos. O teste é `scripts/test_stereogram.py`, que se pula sem NumPy e Pillow.

1. Gerar: `python3 scripts/stereogram.py --strip <faixa.png> --depth <mapa.png> --out <saida.png>`.
2. Ajustar: `--strip-width <px>`, `--max-shift <fração, 0,25 padrão>`, `--blur <px, 2 padrão>` e `--invert`.
