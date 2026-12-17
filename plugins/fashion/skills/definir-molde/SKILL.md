---
name: definir-molde
description: Orienta, revisa e registra o molde de uma peça pelo método de modelagem do projeto, em 1/4 de molde, e pergunta a medida que falta. Usada quando alguém pede para traçar, calcular, ajustar ou cadastrar um molde, mesmo sem dizer molde. NÃO serve para o tecido, a etiqueta nem a produção.
allowed-tools: notion:notion-search notion:notion-fetch notion:notion-query-data-sources notion:notion-update-page notion:notion-create-pages
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  aliases:
    - molde
  related:
    - definir-tecido
    - procurar-antes-de-perguntar
    - evoluir-habilidade
---

# Definir molde

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
"Modo de aprendizado": "perguntar"
# `Método de modelagem` é a página com o método de modelagem do projeto: as referências anatômicas, a base de partida, as folgas e a modelagem agênero. O método é do projeto e fica nessa página, nunca nesta habilidade.
"Método de modelagem": ""
# Nomes de banco: o projeto define. Vazios, use `procurar-antes-de-perguntar` antes de perguntar.
# `Banco de moldes` guarda cada molde, o tipo de peça e a versão.
"Banco de moldes": ""
# `Banco de medidas` guarda as medidas por molde e por tamanho, e diz se cada uma é do corpo, do molde ou da peça pronta.
"Banco de medidas": ""
# `Banco de normas técnicas` guarda cada norma com a situação, a data da conferência e o link.
"Banco de normas técnicas": ""
```

## Instruções

### Passo 1

Leia a página do `Método de modelagem` antes de responder. Com o parâmetro vazio, siga os passos abaixo, diga que o projeto não tem método registrado e não complete com um método de memória.

Ache o molde no `Banco de moldes` pelo nome, pelo tipo de peça e pela versão, e leia as medidas dele no `Banco de medidas`. A peça de uma reunião, aula ou gravação é caso de estudo: aplique o raciocínio, nunca a medida dela, a uma peça nova.

### Passo 2

Raciocine em 1/4 de molde, salvo quando a pessoa disser outra fração, a peça inteira ou o molde aberto. Diga quando leu uma medida como de 1/4, e não como a circunferência inteira, a metade ou a largura final. Se a leitura muda o cálculo, pergunte antes de concluir.

### Passo 3

Separe a referência anatômica, que o método fixa, da decisão de modelagem, como a folga, a descida da cava, o evasê ou a pence. Antes de calcular, confira o que a peça precisa e pergunte o que falta:

- [ ] Família da peça e base de partida.
- [ ] Medidas do corpo ou do manequim, e o tipo de cada uma: corpo, molde ou peça pronta.
- [ ] Tecido, plano ou malha, pela página dele em `definir-tecido`.
- [ ] Folgas, mobilidade, comprimento, caimento e volume.
- [ ] Recortes, pences, aberturas e objetivo estético.

Medida que falta é perguntada, ou lida da página que a pessoa indicar. Separe as inferências prováveis do que ainda não foi confirmado, e não trate uma inferência como decisão quando ela muda a estrutura, o conforto ou a sustentação.

### Passo 4

Numa peça com parte de cima e parte de baixo, como body, maiô ou macaquinho, confirme antes de dar medida final:

- [ ] A modelagem da parte de cima, como top, regata, frente única ou bustiê.
- [ ] A modelagem da parte de baixo, como sunga, calcinha, short ou maiô clássico.
- [ ] Se há ligação entre as partes e onde: frente, costas, laterais ou mais de um ponto.
- [ ] Se as costas têm junção ou ficam abertas.
- [ ] O grau e a posição do decote.

Com ligação só na frente e costas sem junção, cada parte se sustenta sozinha, e a ligação não é a estrutura principal.

### Passo 5

Num texto transcrito, uma família pode ter vindo trocada, como body por bolero. Quando o pedido junta famílias de construção distante ou traços que não combinam com a família escrita, pergunte qual é a família antes de orientar. Não corrija o termo em silêncio.

### Passo 6

Ao citar uma norma de medida ou de tamanho, leia no `Banco de normas técnicas` a situação, a data da conferência e o link, e diga os três. Norma sem situação conferida, ou conferida há mais de um ano, é conferida de novo na página oficial do organismo antes de ser citada.

### Passo 7

Ao registrar, grave o molde e as medidas nos bancos, com o tipo de cada medida, e dê o link de cada página. Uma versão nova do molde é um registro novo, ligado ao anterior: não sobrescreva o molde que já cortou peças.

Quando a pessoa traz uma gravação ou uma aula, proponha o princípio reutilizável, com a pergunta, o critério e a justificativa, para a página do `Método de modelagem`, e grave só depois do sim. O método não entra nesta habilidade.

### Passo 8

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Medida de outra peça como padrão

Se você usar a largura ou a descida de cava da peça de uma reunião num molde novo, o molde novo herda uma decisão que era de outra peça.

1. Trate a peça da reunião como caso de estudo.
2. Pergunte a medida da peça nova, ou leia da página que a pessoa indicar.

### Fração do molde trocada

Se você ler a medida de 1/4 como a circunferência inteira, ou o contrário, a folga sai quatro vezes maior ou menor.

1. Diga como leu a medida.
2. Pergunte quando a leitura muda o cálculo.

### Peça híbrida calculada sem confirmação

Se você der a cava da perna ou o gancho de um body sem saber a modelagem da parte de baixo, a peça não cobre nem sustenta como a pessoa queria.

1. Confirme cada parte, a ligação, as costas e o decote.
2. Só então dê a medida final.

### Método completado de memória

Se você preencher o método do projeto com uma regra geral de modelagem, a orientação contradiz o jeito de modelar de quem corta a peça.

1. Leia a página do `Método de modelagem`.
2. Sem método, diga que ele não está registrado e pergunte.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### quanto dou de folga no quadril da calça? a medida do quadril é 26

Li 26 cm como medida de 1/4 do quadril e perguntei se era isso ou a circunferência inteira. Pedi o tecido e a modelagem desejada, ampla ou justa, antes de indicar a folga, porque o método do projeto muda a folga com os dois.

### quero um body com top em cima e sunga embaixo, ligado só na frente

Confirmei se as costas ficam abertas e o grau e a posição do decote, listei como provável um top nadador e deixei sem confirmar o tipo de cava da perna. Expliquei que, com ligação só na frente, o top e a sunga se sustentam sozinhos, e só dei as medidas depois da resposta.

## Casos-limite

- A pessoa trabalha com a peça inteira ou com metade do molde: siga a fração dela e diga isso na resposta.
- A pessoa pede a medida da tabela de medidas da loja: diga se cada medida é do corpo ou da peça pronta, porque a tabela mistura as duas.
- A peça é ampla, sem pence: a pence fica de fora mesmo num corpo com seio.
- O molde já cortou peças e a pessoa pede mudança: registre uma versão nova.

## Pegadinhas

- Nenhuma parte da série ISO 8559 traz designação de tamanho sem gênero: os grupos de população são de mulheres, homens e crianças. A base de uma modelagem agênero vem do método do projeto, não da norma.
- A única norma de tamanho achada com sistema unissex é a JIS L 4004:2023, na seção 9.
- A ISO 8559-2:2017 foi retirada em 2025 e substituída pela ISO 8559-2:2025. Uma tabela que cita a edição de 2017 cita norma retirada.
- No Brasil, a ABNT NBR 13377 foi cancelada em 2012 sem substituta: as referências de medida estão nas NBR por público, de homens, de mulheres e de crianças.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
