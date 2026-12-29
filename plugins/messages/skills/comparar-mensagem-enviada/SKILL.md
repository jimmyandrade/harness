---
name: comparar-mensagem-enviada
description: Acha a mensagem que a pessoa enviou a partir de um rascunho, compara com ele trecho por trecho e passa o que mudou ao vocabulário. Usada quando a pessoa diz que enviou, ou enviou editado, um rascunho de mensagem. NÃO serve para redigir nem enviar a mensagem.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - definir-vocabulario
    - enviar-mensagem-no-slack
    - evoluir-habilidade
    - redigir-com-tom-de-voz
---

# Comparar mensagem enviada

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Retroalimentar o vocabulário": "sim"
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `voice` citadas aqui só existem com ele instalado. Sem ele, escreva no tom das instruções do projeto e diga que o vocabulário não foi conferido.

### Passo 1

Ache a mensagem publicada: pelo link, se a pessoa deu, ou no destino do rascunho.

Se ela não está no destino, procure antes de perguntar à pessoa onde enviou.
Busque no espaço de trabalho inteiro um trecho exclusivo do rascunho, como um caminho, um número ou uma frase rara, e leia a lista de enviados da pessoa.
Ela pode ter mandado em outro canal, em outra thread ou com o texto editado.

Sem achar, conclua você mesmo que a mensagem não saiu, e diga onde procurou e o que cada busca trouxe.
Não pergunte à pessoa se o envio aconteceu: ela pode não saber, e conferir é o seu trabalho.
Ofereça o próximo passo, como entregar o rascunho de novo para ela enviar.

### Passo 2

Compare a mensagem publicada com o rascunho que você propôs, trecho por trecho.
O MCP conectado pode acrescentar um rodapé de ferramenta depois do envio: não conte isso como mudança da pessoa.

A mensagem pode ser editada depois do envio: releia a versão atual e a nota de edição antes de registrar.

### Passo 3

Antes de atribuir autoria a qualquer trecho, em nota ou em registro, confira o que veio do rascunho e o que a pessoa escreveu.
Um trecho que está na mensagem publicada e não está no rascunho é da pessoa: escreva "a pessoa acrescentou X", nunca "o rascunho dizia X".
Se não conseguiu ler a mensagem publicada, não atribua: diga que não conferiu.

### Passo 4

Sem diferença, diga que o rascunho foi aceito como estava e pare.

Com diferença, e com `Retroalimentar o vocabulário` em `sim`, passe o que mudou para `definir-vocabulario`, que registra os termos trocados com as tags da pessoa ou do canal, e para `redigir-com-tom-de-voz`, que aprende os padrões de estilo.
Diga o que foi registrado.
O motivo de uma troca só entra no registro quando a pessoa o deu.

Toda diferença vai ao vocabulário, também a pequena: pontuação, tempo verbal, aspas, uma pergunta direta no lugar de uma indireta, uma palavra cortada.
Não descarte uma diferença como ajuste só desta conversa: a pessoa espera que cada edição dela ensine o próximo rascunho.
Sem o motivo dado pela pessoa, grave a regra com o contexto em que ela vale, como a tag do canal, e diga nas notas que a leitura é sua.
A resposta lista cada diferença e onde ela foi gravada, sem deixar nenhuma de fora.

Conteúdo de mensagem direta serve só para derivar um padrão. Não copie um trecho literal dele para outro contexto.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Pergunta no lugar da conferência

Se você perguntar onde a pessoa enviou, ou se enviou, ela repete um trabalho que a busca faria, e a resposta depende da memória dela, que pode não saber.

1. Busque um trecho exclusivo do rascunho no espaço de trabalho inteiro e nos enviados.
2. Sem achar, conclua que a mensagem não saiu e diga onde procurou e o que cada busca trouxe.
3. Ofereça o próximo passo, sem perguntar se o envio aconteceu.

### Diferença tratada como ajuste da conversa

Se você só anotar na resposta uma diferença que parece pequena ou de ocasião, o próximo rascunho repete o que a pessoa já corrigiu, e ela corrige de novo.

1. Liste todas as diferenças, inclusive pontuação, tempo verbal e aspas.
2. Passe cada uma a `definir-vocabulario` ou a `redigir-com-tom-de-voz`, com a tag do canal ou da pessoa.
3. Diga na resposta o que foi gravado, item por item.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Eu enviei, pode comparar

Li a mensagem publicada na thread e comparei com o rascunho. Você trocou duas expressões e tirou uma frase. Passei as trocas para o vocabulário, com a tag da Ana, e o padrão de frase mais curta para o tom de voz. O rodapé do MCP conectado não contou como mudança.

### Enviei (e a mensagem não está na thread)

Busquei o caminho `/produto-x`, que só aparece no rascunho, no espaço de trabalho inteiro e li os seus enviados. Achei a mensagem em outro canal, com uma frase a mais, e comparei a partir dela.

### Enviei (e a mensagem não aparece em lugar nenhum)

Busquei dois trechos exclusivos do rascunho no espaço de trabalho inteiro e li os seus enviados e rascunhos. Nenhuma busca trouxe a mensagem, então ela não saiu. Entreguei o rascunho de novo para você enviar.

## Casos-limite

- A pessoa deu o link: leia por ele e pule a busca.
- A busca acha mais de uma mensagem com o trecho: compare a mais recente da pessoa e diga qual usou.

## Pegadinhas

- A mensagem que não aparece na thread do rascunho parece não enviada. A pessoa pode ter mandado em outro lugar ou com o texto editado: a busca pelo trecho exclusivo acha.
- A busca com filtro de data pode voltar vazia mesmo com mensagens no período. Sem resultado, repita sem o filtro antes de concluir.

- Uma troca pequena, como uma vírgula ou "se era" no lugar de "se for", parece não valer um registro. Ela é o que a pessoa vai corrigir de novo no próximo rascunho.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
