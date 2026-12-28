---
name: recortar-fundo-de-imagem
description: Tira o fundo de uma imagem e grava um PNG transparente sem aura. Usada quando a pessoa ou outra skill precisa do fundo transparente, mesmo sem dizer recortar. NÃO serve para gerar, tratar nem cadastrar a foto.
compatibility: Precisa de Python 3 e, para o script, de um macOS com swiftc.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  related:
    - escolher-ferramentas-de-imagem
    - evoluir-habilidade
---

# Recortar fundo de imagem

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Veja a imagem e escolha o caminho.

```mermaid
flowchart LR
  A{Já tem pixel transparente e a borda está limpa?} -->|sim| B[Use como está]
  A -->|não| C{Fundo branco ou quase branco e uniforme, sem vão preso dentro do objeto?}
  C -->|sim| D[Recorte pelo script, no computador]
  C -->|não| F[Recorte o assunto da foto pelo script, no computador]
  F -->|cortou errado ou não achou| E[Extraia numa ferramenta de imagem, por escolher-ferramentas-de-imagem]
```

O recorte pela cor não serve para foto real de fundo irregular, como sobre um lençol, um piso ou uma parede marcada, nem para peça vazada ou com um vão cercado por ela, como o de uma alça: o fundo preso dentro do contorno continua opaco. Numa foto com pessoa ou manequim, ele tira só o fundo claro.

O recorte do assunto usa o detector do próprio macOS, sem IA paga. É o caminho para o objeto claro, translúcido ou prateado e para o fundo irregular. Ele separa o assunto inteiro, com a pessoa ou o manequim, e pode deixar o fundo preso num vão.

### Passo 2

No script, é fundo o pixel claro, quase neutro e ligado à borda da imagem. O detalhe claro cercado pelo objeto fica. Comece pelos limites padrão, que tiram o branco e a sombra cinza clara, e grave a prévia sobre fundo escuro.

O script alisa o contorno antes de aparar, o que tira os dentes do serrilhado. Parte mais fina que o raio, como um fio solto ou a ponta de uma alça, pode sumir: baixe o raio, e 0 desliga.

O recorte pela cor para quando menos de 75% da borda é fundo. Não baixe esse mínimo para forçar o recorte: passe ao recorte do assunto.

### Passo 3

Veja a borda em 100% sobre fundo escuro, na prévia: a aura clara não aparece sobre branco. Peça escura, como a preta, some no cinza escuro: grave a prévia sobre uma cor forte, com a cor da prévia. Compare o contorno e a fração mantida com o original, para achar pedaço que faltou. Objeto branco, cinza, bege, pastel ou prateado que encosta no fundo pode ser comido: passe ao recorte do assunto.

Aura que sobra em objeto de cor saturada, como vermelho, laranja ou amarelo, sai com o mínimo de claridade em 88 e a diferença entre canais em 105. Nunca use esses valores em objeto claro.

### Passo 4

Entregue o PNG num arquivo novo, sem escrever por cima do original, e diga qual caminho usou e o que não saiu.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Aura que o branco esconde

Se você revisar o PNG sobre branco, a borda clara passa e aparece só na página escura.

1. Abra a prévia sobre fundo escuro em 100%.
2. Refaça o recorte antes de entregar.

### Objeto claro comido

Se você usar os limites de um objeto colorido num objeto claro, parte dele vira fundo.

1. Refaça pelo recorte do assunto e compare com o original.
2. Se ainda faltar pedaço, leve à ferramenta.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### tira o fundo branco dessa imagem da saia vermelha

Recortei no computador, vi a borda em 100% sobre fundo escuro e entreguei o PNG num arquivo novo.

## Casos-limite

- Sem macOS ou sem `swiftc`: diga que os scripts não rodam aqui e leve à ferramenta.
- A foto é sobre um lençol: recorte o assunto pelo script.
- O recorte do assunto precisa do macOS 14 ou mais novo.

## Pegadinhas

- Um quadriculado desenhado, um fundo branco ou um `.jpg` parecem transparência. Só o canal alfa é.
- A prévia sobre cinza escuro parece mostrar toda borda. A de uma peça preta não aparece nela.
- O branco em volta parece o único fundo. O vão fechado pelo objeto não encosta na borda e continua opaco.

## Scripts disponíveis

- `cut_out_background.py`: grava o PNG transparente e a prévia sobre fundo escuro, e imprime `border_share` e `kept_share`. Compila `decode_image.swift`.
- `cut_out_subject.swift`: grava o PNG transparente só com o assunto da foto. Sai com 3, sem gravar, quando não acha assunto.

1. `python3 -I scripts/cut_out_background.py "<imagem>" --out "<recorte.png>" --preview "<previa.png>"`.
2. Limites, quando a revisão pedir: `--min-light`, `--max-spread`, `--shave`, `--smooth` (raio de 0 a 7, padrão 5) e `--min-border`.
3. Recorte do assunto: `swift scripts/cut_out_subject.swift "<imagem>" "<recorte.png>"`.
4. Cor da prévia, para peça escura: `--preview-colour 255,0,255`. O padrão é o cinza escuro.
