---
name: gerar-tabela-de-medidas
description: Gera a tabela de medidas de um produto em imagem, com as medidas do registro, o arredondamento e o aviso do projeto. Usada quando um produto vai a um canal, precisa do guia de tamanhos ou de refazer a tabela, mesmo sem pedi-la, e recusa estimar medida de roupa. NÃO serve para calcular o molde nem publicar o produto.
metadata:
  author: jimmyandrade
  version: "0.6.0"
  related:
    - definir-molde
    - procurar-antes-de-perguntar
    - evoluir-habilidade
---

# Gerar tabela de medidas

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Story da tabela de medidas` é a story do design system que desenha a tabela. Vazia: pergunte uma vez, sem montar a tabela à mão. Os três parâmetros seguintes dizem onde ela está.
"Story da tabela de medidas": ""
"Repositório da story da tabela de medidas": ""
"Caminho da story da tabela de medidas": ""
"Endereço da story da tabela de medidas": ""
# `Grade da tabela de medidas` são os tamanhos a procurar no registro, na ordem e separados por vírgula, como `P, M, G`. Cada um com medida entra, mesmo sem estoque, para quem compra comparar. Vazia: os tamanhos à venda.
"Grade da tabela de medidas": ""
# Vazio: a cor da página do canal.
"Fundo da tabela de medidas": ""
# `Marca da tabela de medidas` diz qual marca entra, em que lugar e com quais cores, como `isologo no topo, com o gradiente`. Vazia: a marca do projeto, como a story a desenha.
"Marca da tabela de medidas": ""
# `Arredondamento da tabela de medidas` é a regra da medida mostrada, como `até 0,5 para baixo, acima de 0,5 para cima`. Vazio: a tabela mostra o valor exato.
"Arredondamento da tabela de medidas": ""
# `Propriedade da medida arredondada` é a fórmula do registro com a medida já arredondada. O nome dela é do negócio. Vazia: calcule pela regra.
"Propriedade da medida arredondada": ""
# `Aviso da tabela de medidas` é o texto do rodapé de toda tabela, como a variação de uma peça feita à mão. Vazio: sem aviso.
"Aviso da tabela de medidas": ""
# `Tabela de medidas nativa do canal`, a que o canal monta a partir de campos, é `só a pedido` ou `não`.
"Tabela de medidas nativa do canal": "só a pedido"
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `fashion` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Leia as medidas do produto no registro, como as que `definir-molde` guarda, nunca de memória nem de outra peça. Veja se cada uma é da peça pronta ou do corpo.

Sem `Grade da tabela de medidas`, entra cada tamanho à venda, com o nome da variante. Tamanho sem medida registrada fica fora, e a resposta diz qual. Com medidas de um tamanho só e outros à venda, peça as que faltam antes de gerar.

Com a grade preenchida, procure no registro a medida de cada tamanho dela, inclusive o sem estoque, e ponha na tabela, na ordem, todos os que têm medida. O tamanho à venda fora da grade também entra quando tem medida. O tamanho sem medida registrada fica fora sem impedir a tabela, mesmo que sobre um só, e a resposta diz qual.

Medida que o registro não tem não é inventada nem calculada por gradação a partir de outro tamanho.

A medida da roupa pronta vale quando quem modela a determinou, e entra por uma destas fontes:

- a medida tirada na própria roupa;
- a medida final escrita no molde, como a etiqueta do PDF, daquele tamanho;
- a mudança que quem modela definiu sobre a medida escrita no molde, como um comprimento 10 cm menor, com o registro de quem definiu.

A medida final do molde não espera a peça ser costurada nem medida. Abra o arquivo do molde e confira o número quando o registro só o cita.

Você nunca inventa nem estima medida: nem por outro tamanho ou produto, proporção, grade, foto ou pelo desenho do molde. Estimativa errada faz a pessoa compradora levar o tamanho errado.

Quando duas fontes dão números diferentes para o mesmo tamanho, use a do molde em uso. Sem saber qual está em uso, mostre as duas e pergunte.

A um pedido de estimativa, recuse, mesmo com a promessa de conferir depois, sem dar número aproximado nem faixa. Diga quais medidas e tamanhos faltam e peça que a pessoa os meça ou mande o molde que os traz.

### Passo 2

Com `Arredondamento da tabela de medidas` preenchido, arredonde cada medida por essa regra só para a tabela. O registro continua com o valor exato: não grave o arredondado por cima dele.

Com `Propriedade da medida arredondada` preenchida, leia dela o valor da tabela e confira-o com a regra. Se um não bater, mostre os dois à pessoa antes de gerar. Sem a propriedade, calcule pela regra e recomende a fórmula no registro, sem criá-la.

### Passo 3

Gere a imagem pela `Story da tabela de medidas`, com o fundo e a marca dos parâmetros e a legenda que diz se a medida é da peça pronta ou do corpo. Não desenhe a tabela à parte: o que a story não faz vira proposta de mudança nela.

Com `Aviso da tabela de medidas` preenchido, o rodapé traz esse texto, palavra por palavra, em toda tabela. Não diga que o aviso cumpre uma lei ou uma norma sem a fonte conferida.

O nome de medida que quem compra pode não conhecer, como “gancho” ou “cós”, vem depois das palavras comuns que dizem onde ela é tirada na peça, como “faixa da cintura (cós)”.

Quando um texto da imagem quebra em duas linhas, a preposição desce com a palavra seguinte: “Comprimento” e, embaixo, “da manga”, nunca “Comprimento da” e “manga”.

### Passo 4

Abra a imagem e confira antes de entregar:

- [ ] O título, com o nome do produto da tabela, para quem a sobe num canal ver de quem ela é.
- [ ] Cada número, contra a medida do registro depois do arredondamento.
- [ ] Todos os tamanhos que o Passo 1 manda entrar, na ordem.
- [ ] A marca, no lugar e com as cores que `Marca da tabela de medidas` diz.
- [ ] O fundo, a legenda e o aviso, sem corte nem sobreposição.
- [ ] As quebras de linha: nenhuma linha termina em preposição.
- [ ] A leitura no tamanho em que o canal mostra a imagem no celular.

### Passo 5

O nome do arquivo é o nome do produto em minúsculas, sem acento e com hífen entre as palavras, seguido de `tabela-de-medidas`, como `short-azul-tabela-de-medidas.png`. Um nome igual para todos, como `tabela.png`, leva a tabela de um produto a outro no envio.

Entregue o arquivo e anote num comentário datado na página do produto as medidas usadas, a exata e a da tabela, e o arquivo, para todo canal usar a mesma tabela.

Levar a imagem ao canal é da habilidade que publica nele. A tabela que o canal monta a partir de campos segue `Tabela de medidas nativa do canal`, porque fica genérica e sem a marca. Quando ela for pedida, leva as mesmas medidas arredondadas e, se o canal tiver onde receber o texto, o aviso.

Quando a regra, o aviso ou a story muda, as tabelas já publicadas continuam como estavam: diga quais produtos têm a antiga e refaça as que a pessoa pedir.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Meio centímetro arredondado para o lado errado

Se você usar a função comum de arredondar numa regra que leva até 0,5 para baixo, 82,5 vira 83 e a tabela contradiz o projeto.

1. Aplique a regra do parâmetro, e não a da função.
2. Confira as medidas que terminam em 0,5.

### Tabela com um tamanho só

Se você puser só o M, o que está em estoque, num registro que tem P, M e G, quem compra não conhece as medidas das peças de construção parecida. A tabela só com o M está certa quando só o M foi medido.

1. Procure a medida de cada tamanho da grade, e não só dos que têm estoque.
2. Sem a medida de um tamanho, deixe-o fora e diga qual. Não a calcule.

### Medida exata perdida

Se você gravar o valor da tabela no registro, a medida exata do molde se perde.

1. Arredonde só na tabela, ou numa fórmula à parte.

### Tabela montada à mão

Se você desenhar a tabela fora da story, cada produto fica com uma aparência e a correção do design system não chega a ela.

1. Use a `Story da tabela de medidas`.
2. Sem acesso à story, diga isso e pare.

### Medida estimada para completar a grade

Se você completar os tamanhos que faltam a partir de um tamanho medido, a tabela promete uma medida que ninguém determinou.

1. Procure a medida final no arquivo do molde.
2. Sem ela, recuse, como o Passo 1 manda, e liste o que falta, por tamanho.

### Medida do molde recusada

Se você tratar a medida final escrita no molde como estimativa, a tabela perde tamanhos que quem modela já determinou, e a pessoa precisa explicar de onde o número veio.

1. Abra o arquivo do molde e confira o número daquele tamanho.
2. Use-o e diga na resposta que ele vem do molde.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### faz a tabela de medidas da camisa

Li P, M e G no registro, os três à venda. O comprimento do M era 82,5 e entrou como 82, pela regra do projeto. Gerei a imagem pela story, com o aviso no rodapé, conferi os números e anotei no produto as medidas e o arquivo. O registro continua com 82,5.

### estima o P e o GG da calça, só temos o G

O molde também só trazia o G. Recusei a estimativa, disse o motivo e listei as medidas do P e do GG que faltam.

### os números do GG da regata são inventados?

Abri o PDF do molde: a etiqueta de medidas finais traz o GG com 75 de comprimento e 60 de tórax. Quem modela definiu esta regata 10 cm mais curta, e isso está no registro. A tabela levou 65 e 60, e a resposta disse de onde cada número veio.

## Casos-limite

- O registro tem um tamanho medido e a grade tem cinco: a tabela traz esse um, e a resposta diz os quatro sem medida.
- O produto tem medida do corpo e da peça pronta: não misture as duas na mesma tabela sem a legenda dizer qual é cada uma.
- A medida já é inteira: entra como está.
- A tabela com muitos tamanhos não cabe com a letra legível: diga isso e proponha a mudança na story, sem tirar tamanho.

## Pegadinhas

- A medida do molde parece estimativa porque ninguém mediu a peça costurada. Quem modela a determinou, então ela vale. Estimativa é o número que você deduz sozinho.
- O valor de uma fórmula pode não vir na leitura do registro por API. Vazio na leitura não quer dizer que a fórmula está vazia: confira na tela ou calcule pela regra.
- A captura de tela da story perde resolução. Use a exportação dela, quando houver.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
