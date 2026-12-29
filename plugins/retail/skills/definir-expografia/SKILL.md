---
name: definir-expografia
description: Cadastra, troca e replica a expografia de um ponto de contato físico como uma versão com janela de data e hora, hipótese e o motivo de cada peça no suporte. Usada quando a montagem do estande muda, como peças, araras ou manequim, mesmo sem dizer expografia. NÃO serve para listar os bens levados, projetar a planta da feira nem registrar o funil.
metadata:
  author: jimmyandrade
  version: "0.2.0"
  related:
    - acompanhar-itens-do-ponto-de-contato
    - anexar-arquivo
    - evoluir-habilidade
    - organizar-ponto-de-contato
    - projetar-layout-de-feira
---

# Definir expografia

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `opportunities` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Peça o ponto de contato e o que a pessoa quer: cadastrar a primeira expografia, trocar a vigente ou replicar uma para outro ponto. Sem o ponto, pare.

A lista de expografias, a lista de peças na expografia e o nome de cada propriedade vêm do mapeamento de dados do projeto. Cada expografia guarda os pontos de contato, o início e o fim com data e hora, a expografia de que deriva, a hipótese, a disposição dos suportes, as fotos e o resultado. Cada peça guarda a expografia, a unidade, o suporte, o andar, o lado, a ordem, os tamanhos expostos e o motivo. Sem essas listas no mapeamento, diga a limitação e recomende as listas. Não as crie sem a autorização da pessoa.

### Passo 2

Leia as expografias do ponto e ache a vigente, a que não tem fim.

```mermaid
flowchart LR
  A{O que a pessoa quer?} -->|primeira| B[Expografia nova, sem origem]
  A -->|trocar| C[Expografia nova, derivada da vigente, com as peças dela como ponto de partida]
  A -->|replicar no mesmo horário| D[Ponto acrescentado à expografia de origem]
  A -->|replicar em outro horário| E[Expografia nova, derivada da de origem, com as peças copiadas pela habilidade]
```

Mudar a ordem de duas peças, trocar uma peça de suporte ou mover uma arara para fora da baia já é uma expografia nova. Não edite a vigente: ela é o registro do que esteve montado naquela janela.

### Passo 3

Monte o plano e pergunte só o que falta: o início, com data e hora no fuso do ponto; a hipótese, isto é, o que a montagem quer testar; a disposição de cada suporte, como frente, lateral, dentro ou fora da baia e quantos andares; e, para cada peça, a unidade, o suporte, o andar, o lado, a ordem, os tamanhos expostos e o motivo.

A peça é a unidade exposta, não a variante: é aquela unidade que vai ao espelho e ao provador. O motivo vem da pessoa. Não escreva um motivo que ela não disse.

### Passo 4

Valide o plano antes de gravar e marque cada item:

- [ ] A janela anterior do mesmo ponto fecha no início da nova.
- [ ] Nenhuma janela se sobrepõe a outra no mesmo ponto.
- [ ] Cada peça tem unidade e motivo.

Rode o validador de `Scripts disponíveis` com as janelas do ponto, a expografia nova e as peças. Corrija com a pessoa o que ele acusar e rode de novo até `overlaps` e `incompletePieces` saírem vazios.

### Passo 5

Grave na ordem: o fim da expografia anterior, devolvido em `close`; a expografia nova; e uma linha por peça. As fotos da montagem seguem `anexar-arquivo` na expografia nova. Mostre o link da expografia e de cada janela fechada.

### Passo 6

Quando a pessoa avisar que a montagem saiu, ou o ponto acabou, grave o fim da expografia vigente e pergunte o resultado que ela viu, em palavras dela.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Expografia vigente editada

Se você mudar as peças da expografia vigente quando a montagem muda, a janela anterior passa a mostrar uma montagem que não esteve lá, e a comparação entre versões se perde.

1. Crie uma expografia nova, derivada da vigente.
2. Feche a vigente no início da nova.

### Variante no lugar da unidade

Se você ligar a peça à variante, duas unidades da mesma variante viram uma só, e não dá para saber qual foi ao provador.

1. Pergunte qual unidade está no suporte.
2. Ligue a peça à unidade.

### Janela sem hora

Se você gravar só a data, duas montagens do mesmo dia caem na mesma janela.

1. Peça a hora do início e do fim.
2. Use o fuso do ponto.

### Motivo inventado

Se você preencher o motivo pelo que parece óbvio, como "peça mais vendida", a expografia passa a defender uma razão que ninguém deu.

1. Pergunte o motivo de cada peça.
2. Deixe a peça sem motivo acusada no validador até a pessoa responder.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Às 15h30 a gente trocou a ordem da arara da frente e pôs o vestido amarelo no manequim

Li a expografia vigente do ponto, aberta desde as 10h. Criei uma nova, derivada dela, com início às 15h30 e a hipótese "o vestido amarelo no manequim atrai mais gente à arara da frente". Copiei as peças da anterior, mudei a ordem da arara da frente e liguei o vestido à unidade que está no manequim. Perguntei o motivo das duas peças que mudaram de lugar. O validador fechou a anterior às 15h30 e não achou sobreposição.

## Casos-limite

- A pessoa avisa a troca depois de feita: use a hora em que a montagem mudou, não a do aviso.
- Uma peça foi vendida no meio da janela: a expografia não muda; a reposição no suporte é uma expografia nova.
- O ponto ainda não existe: monte o plano e grave quando o ponto for criado.
- Dois pontos no mesmo horário com a mesma montagem: uma expografia só, com os dois pontos.

## Pegadinhas

- Num mapeamento antigo, a lista de peças aponta direto para um ponto de contato e para a variante. Esse formato não guarda janela nem a unidade: a peça passa a apontar para a expografia e para a unidade.
- A expografia parece a lista de mobiliário. Ela é de peça sobre suporte; os bens levados ao ponto seguem `acompanhar-itens-do-ponto-de-contato`.
- Replicar parece copiar a expografia inteira. No mesmo horário, basta acrescentar o ponto; em outro horário, a cópia é uma expografia nova, derivada da origem, para cada janela ter o próprio início e fim.

## Scripts disponíveis

- `scripts/display.js`: valida o plano. Lê em JSON, pela entrada padrão, `windows` (as expografias do ponto, cada uma com `id`, `points`, `start` e `end`), `next` (a expografia nova) e `pieces` (cada peça com `order`, `unit` e `reason`). Devolve `close`, as janelas a fechar e o fim de cada uma; `overlaps`, as janelas que se sobrepõem no mesmo ponto depois de fechar; e `incompletePieces`, as peças sem unidade ou sem motivo. O teste é `scripts/display.test.js`, em Node.

1. Rode `node scripts/display.js` com o plano na entrada padrão.
2. Para testar, rode `node --test` na pasta `scripts/`.
