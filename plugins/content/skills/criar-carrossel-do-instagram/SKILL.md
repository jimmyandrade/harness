---
name: criar-carrossel-do-instagram
description: Use essa habilidade sempre que for criar, revisar ou cadastrar um carrossel ou um post de imagem única no Instagram, inclusive os slides, a legenda, os créditos e as collabs, mesmo sem dizer carrossel. NÃO use para Reel, Story, cadastrar só a ideia, planejar o calendário, nem publicar o post.
metadata:
  author: jimmyandrade
  version: "0.10.0"
  models:
    - carrossel-do-instagram
  related:
    - procurar-fonte-de-dados
    - criar-ideia-de-conteudo
    - escrever-legenda-do-post
    - planejar-calendario-de-conteudo
    - criar-imagem-para-rede-social
    - publicar-post-no-instagram
---

# Criar carrossel do Instagram

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Formato do carrossel` e `Formato da imagem única` são os nomes dos registros na lista de formatos. Vazio quer dizer que a skill busca o formato do canal Instagram nessa lista e pergunta quando acha mais de um.
"Formato do carrossel": ""
"Formato da imagem única": ""
# As especificações abaixo valem quando o registro do formato não traz o valor. Um valor definido nas instruções do projeto substitui o do registro.
"Máximo de slides": 10
"Proporção da imagem": "3:4"
"Largura mínima (px)": 1080
"Altura mínima (px)": 1440
# `Área inferior livre (%)` é a faixa da base de cada imagem que fica sem texto nem elemento importante, porque a interface do Instagram a cobre.
"Área inferior livre (%)": 20
# `Área superior livre (%)` é a faixa do topo que fica sem logotipo nem texto, para dar respiro e fugir dos avisos da tela.
"Área superior livre (%)": 9
# `Chamada para arrastar` é `perguntar`, `vídeo`, `seta` ou `não`. `perguntar` pergunta em cada carrossel. `vídeo` mostra a palavra, a seta e a borda do próximo slide entrando. `seta` mostra só a palavra e a seta.
"Chamada para arrastar": "perguntar"
# `Slides em vídeo` lista os slides do carrossel que são vídeo. O segundo slide pode ser vídeo mesmo fora da lista. Lista vazia quer dizer que nenhum slide precisa ser vídeo.
"Slides em vídeo":
  - "primeiro"
  - "último"
# `Consumo mínimo no feed (%)` é a parte do público que o ritmo do carrossel mira para consumir uma parte relevante dele no feed.
"Consumo mínimo no feed (%)": 33
# `Ajuste de foto fora da proporção` é o ajuste que o negócio já decidiu para uma foto do acervo que não tem a proporção do formato, como faixas laterais, fundo ou recorte. Vazio quer dizer que a skill sugere e a pessoa escolhe.
"Ajuste de foto fora da proporção": ""
# `Cor do fundo do ajuste` é a cor das faixas ou do fundo. Vazio quer dizer que a skill sugere uma cor da identidade visual do perfil e a pessoa escolhe.
"Cor do fundo do ajuste": ""
# `Habilidade de tom de voz` vazia quer dizer que a legenda e os textos dos slides seguem só esta habilidade.
"Habilidade de tom de voz": ""
# `Linha editorial das peças` é `Global`: o mesmo nome e um valor só, para todas as habilidades. Lista o que a marca decidiu mostrar e evitar nas peças orgânicas. Vazia, vale só a estratégia de conteúdo.
"Linha editorial das peças": []
# `Referências da identidade visual` lista as páginas ou arquivos com a tipografia, a seta e o logotipo da marca. Vazia, procure antes de perguntar.
"Referências da identidade visual": []
# `Arquétipos da marca` é `Global`: o mesmo nome e um valor só, para todas as habilidades. O valor é o nome do banco de arquétipos do projeto, com o nome, a descrição e o peso de cada um na voz. Sem banco, o valor é a própria lista, como ["Jester 60%"]. Vazio ou banco não encontrado: ache o banco com `procurar-fonte-de-dados`.
"Arquétipos da marca": ""
# `Referências da estratégia de conteúdo` lista a página da fonte de dados e outras referências com a estratégia de conteúdo da marca. Uma referência que a pessoa der no pedido vale junto. Sem nenhuma, o objetivo vem só da pessoa.
"Referências da estratégia de conteúdo": []
# `Autorias que viram collab` lista quem produz o material visual e entra como collab quando produziu sozinho todas as fotos e os vídeos do post.
"Autorias que viram collab":
  - "fotógrafo"
  - "videomaker"
  - "agência"
  - "coletivo"
```
## Instruções

### Passo 1

A lista de posts, a lista de formatos de conteúdo e o nome de cada propriedade vêm do mapeamento de dados do projeto, definido uma vez para todas as habilidades de postagem.
Se uma das listas não estiver no mapeamento, pare e diga qual falta.

Confirme o formato do post: carrossel, com dois slides ou mais, ou imagem única.
Reel e Story ficam fora desta habilidade.

Sem o tema, pergunte antes de escrever qualquer slide ou legenda.
Na mesma pergunta, peça o que mais faltar e não der para inferir com segurança das fontes, como o recorte, os dados do evento, a peça, o objetivo, o CTA e a data da postagem.

Antes de criar, busque o assunto na lista de posts.
Se o post já existe, revise essa página: leia o corpo e as legendas e pergunte se é para mesclar, o padrão, ou substituir.
Mesclar mantém o que existe e só acrescenta o que falta.
Substituir reescreve o conteúdo, e um trecho escrito por uma pessoa sai só com o sim para aquele trecho.

### Passo 2

Leia o registro do formato na lista de formatos: `Formato do carrossel` ou `Formato da imagem única`.
O máximo de slides, a proporção, a largura, a altura e a área inferior livre saem desse registro, que é a fonte da verdade.
Um valor de `Máximo de slides`, `Proporção da imagem`, `Largura mínima (px)`, `Altura mínima (px)` ou `Área inferior livre (%)` definido nas instruções do projeto substitui o do registro.
Quando o registro não traz um desses valores, vale o padrão do parâmetro.
Diga na resposta cada valor que não veio do registro e de onde veio.

Conte os posts do mesmo formato na janela de 7 dias que começa na data da postagem. Sem data, a janela começa hoje.
Compare com a meta mínima e a máxima do registro e diga se a janela está abaixo da mínima, dentro do intervalo ou acima da máxima.
Fora do intervalo, sugira outra data ou outro formato.

Diga, em uma ou duas linhas, a quais objetivos o post serve, pelas `Referências da estratégia de conteúdo`, pela lista de objetivos, quando o mapeamento a tem, ou pelo que a pessoa disse.
Sem objetivo claro, avise que não achou nenhum.
Nem a meta nem o objetivo bloqueiam o cadastro.

### Passo 3

Num carrossel, a quantidade de slides sai do raciocínio, dentro do máximo do formato: os dois slides da dobradinha de retenção, um slide para cada ponto do raciocínio, a conclusão e o CTA final.
Não complete slides para chegar ao máximo, nem corte um ponto para chegar a um número.
Diga na resposta quantos slides o carrossel tem e o que cada um carrega.

Estruture a narrativa partindo de uma tendência, pauta cultural, notícia ou comportamento do mundo real, e traduza esse contexto para o público-alvo.
Responda "O que isso significa para o meu público?" na capa ou nos primeiros slides.
Os dois primeiros slides funcionam como dobradinha de retenção: dois ganchos complementares que levam a pessoa a passar os slides, sem gastar o conteúdo principal no início.

A chamada para arrastar entra só nesses dois slides e segue `Chamada para arrastar`. Com `perguntar`, faça a pergunta antes de fechar a arte. A palavra vem do vocabulário da marca, e a seta, das `Referências da identidade visual`. As duas são pequenas e ficam perto da borda direita, fora do rosto. No vídeo, a foto fica parada, e só uma borda fina do próximo slide entra por cima dela e volta.

Cada slide leva um ponto só, com título grande, frases curtas e pouco texto, sem jargão nem ambiguidade.
A sequência vai da promessa à prova e entrega valor ao longo do caminho, com um fechamento forte.
A mensagem principal se entende em uma leitura rápida no celular, e o ritmo mira `Consumo mínimo no feed (%)`.

Quando o tema permitir, faça do carrossel um material de consulta, como um checklist, um passo a passo ou o que fazer e o que evitar, para a pessoa ter motivo para salvar.

Quando existe um Reel sobre o mesmo tema, o carrossel o continua: aprofunda com explicação, etapas, detalhes ou exemplos, mantém a promessa dele e usa um CTA coerente com o dele.

As fotos seguem a `Linha editorial das peças`, e a repetição de foto e a anotação do que a pessoa disse dela seguem `criar-imagem-para-rede-social`. Não misture cena com pessoa e foto de produto isolado, nem alguns slides de um look com o resto de outro, a não ser que o tema peça.

Os slides de `Slides em vídeo` são vídeo, e o último fecha com o CTA em movimento.
Nele, a foto também fica parada: o que se move é o logotipo, o texto ou a luz, num ciclo sem emenda.
Sem vídeo para um deles, peça o vídeo à pessoa ou sugira animar a arte, e diga na resposta qual slide ainda está sem vídeo.

Numa imagem única, a imagem é o gancho, e a legenda desenvolve o recorte.

### Passo 4

Construa o raciocínio ativando três gatilhos:

1. Identificação: "eu também estava percebendo isso".
2. Alívio: "então não sou só eu, faz sentido".
3. Autoridade: a sensação de que o perfil enxerga antes e explica melhor.

Escolha pelo menos um eixo narrativo para ancorar a tendência: mercado, cases, cultura, notícias ou produto.
Evite conteúdo educativo genérico.
Entregue um recorte específico, com contexto, vocabulário e implicações práticas para o público.

Sustente cada afirmação com um conceito, um critério, um exemplo prático ou um bastidor bem explicado. Afirmação vaga sai.

Fale com quem já considera a marca, a partir da dor e do contexto dessa pessoa, como qualidade, construção, identidade, processo e intenção.
Quem ainda não conhece a marca também entende, mas o gancho e os exemplos não tentam agradar todo mundo.

Num post que vai ser patrocinado, escreva para quem já segue ou interage com a marca: reforce a identidade e a promessa, com clareza e repetição, e use um CTA de salvar ou compartilhar.

### Passo 5

O último slide do carrossel é um CTA direto, com uma ação clara e única.
Ele é um convite, com o logotipo, respiro em volta e pouco texto, e não descreve o produto quando a `Linha editorial das peças` vende um estilo de vida.
Nenhum slide do meio leva botão de CTA. A chamada para arrastar não é CTA.
Na imagem única, o CTA fica na legenda.

### Passo 6

Confira cada imagem pelas especificações do Passo 2:

- A proporção e a resolução mínima do formato.
- Uma foto do acervo fora da proporção segue `Ajuste de foto fora da proporção` e `Cor do fundo do ajuste`, e, com os dois vazios, a sugestão espera a escolha da pessoa.
- Nada sobreposto na área inferior livre do formato, para não conflitar com a interface do Instagram, nem logotipo ou texto na `Área superior livre (%)`.
- Texto sempre legível, fora do rosto e da estampa, sem prints de sites.
- Bastidor com boa luz, enquadramento e acabamento, que mostra o cuidado com o material, a técnica ou a direção e se liga a um ponto de valor: o porquê, o como ou o resultado. Sem imagem assim, peça outra.
- Na grade de prévia do perfil, os números de página do Instagram ficam fora das imagens, então não reserve espaço para eles.

### Passo 7

Com `Habilidade de tom de voz` preenchida, os textos dos slides e a legenda seguem essa habilidade, com o perfil autor como contexto.
Infira do pedido, do tema, do objetivo e do público o perfil autor e a persona, que segue os arquétipos da marca, e diga quais usou. Os arquétipos da marca vêm de `Arquétipos da marca`: os de peso acima de zero no banco que ele nomeia, ou a lista escrita nele. Vazio, ou banco fora do workspace conectado, siga `procurar-fonte-de-dados` para achar o banco. Sem banco, infira do perfil autor e anote como inferida.
Sem segurança, pergunte antes de escrever, com as opções numa escolha única.

A legenda segue `escrever-legenda-do-post`, com o limite de caracteres e a quantidade ideal de hashtags do registro do formato.
Perfil institucional ou coletivo escreve em terceira pessoa e fala como marca, não como perfil pessoal.
Perfil pessoal segue o tom da pessoa.

Nenhum slide, legenda, CTA ou bastidor diz que a marca está testando, validando ou medindo a reação do público, mesmo quando uma fonte interna diz.
Peça e coleção aparecem como prontas, sem afirmar o que a fonte não confirma, como uma data de venda.

### Passo 8

Escreva o texto alternativo de cada slide, sem exceção, inclusive o dos vídeos e o da imagem única.

- Conte a ideia do post, não só a cena. Se a foto brinca com um ponto de vista, como o do objeto para onde a pessoa olha, o texto põe quem lê nesse lugar, e a piada continua fazendo sentido para quem não vê.
- Traga o texto escrito na arte. Num vídeo, diga que é vídeo, se tem som e o que se move.
- Cite o produto pelo nome cadastrado, com a cor do cadastro: a luz da foto engana.

Mostre todos os textos na conversa, em texto corrido, um por slide, sem negrito nem link, para a pessoa poder ouvi-los. Só vale o texto que ela aprovou, e o que mudar volta a ela.

### Passo 9

Dê crédito a quem criou o material: na legenda, marque cada pessoa ou perfil que fez as fotos, os vídeos ou a arte.
Quando uma só autoria de `Autorias que viram collab` produziu todas as fotos e os vídeos do post, ela entra também como collab.
O fotógrafo é só um exemplo: a autoria pode ser quem produziu o vídeo, uma agência que gravou ou um coletivo.
Sem saber quem produziu o material, pergunte antes de finalizar.
Marcação e collab novas entram só com o sim da pessoa.

### Passo 10

Leia o modelo de saída `carrossel-do-instagram` quando for gerar a saída.

Registre o post na lista de posts com as propriedades desse modelo, mais o formato, o status e o local, quando houver. Sem data e hora, pergunte antes de gravar. A legenda redigida por humanos fica intacta, mesmo vazia.

O corpo da página guarda só texto: o roteiro, o texto e a orientação visual de cada slide, as decisões criativas e o contexto. Ele não repete a legenda, e os callouts de instruções para a IA continuam lá.

As imagens e os vídeos finais vão na propriedade de mídias do post, na ordem de publicação, e nunca no corpo nem só numa pasta do computador.
Suba-os no turno em que ficam prontos, com as versões de apoio, e monte os slides como story do design system quando o projeto tem uma, como manda `criar-imagem-para-rede-social`.
A cartela com todos os slides, as outras versões e as anotações sobre as fotos vão cada uma na sua propriedade, quando o mapeamento as tem, e não na de mídias.
Mídia que já está no corpo vai para essa propriedade e sai do corpo depois de conferida lá.
Se a lista não tem a propriedade de mídias ou a do texto alternativo, não grave esse dado em outro lugar: diga que ela falta e espere a pessoa.

A publicação é de `publicar-post-no-instagram`, com o post registrado e os textos aprovados.

## Problemas comuns

### Carrossel acima do máximo do formato

Se você criar mais slides do que o máximo do formato, o post perde a elegibilidade para patrocínio.

1. Reduza os slides até o máximo.
2. Concentre o conteúdo principal em menos slides, mantendo a dobradinha de retenção e o CTA final.

### CTA no meio do carrossel

Se você puser CTA num slide do meio, a narrativa e a retenção caem.

1. Tire o CTA dos slides do meio.
2. Deixe o CTA só no último slide.

### Especificação tirada de memória

Se você usar a proporção ou a resolução de memória, o post sai fora do formato que o negócio definiu.

1. Leia o registro do formato.
2. Use o parâmetro só como substituição, e diga que usou.

### Texto alternativo que só descreve

Se você escrever só "pessoa de casaco laranja olha para a câmera", quem usa leitor de tela perde a piada do slide.

1. Escreva o que a cena quer dizer dentro da ideia do post.
2. Leia o texto sem a imagem: a brincadeira precisa fazer sentido sozinha.

### Texto na área inferior

Se você puser texto ou elemento gráfico na área inferior livre do slide, a interface do Instagram pode esconder parte dele.

1. Tire os elementos importantes da área inferior livre do formato.
2. Confira a legibilidade na tela do celular.

### Conteúdo anterior apagado

Se você reescrever um post que já existe sem perguntar, o que a pessoa tinha escrito se perde, como os dados de uma feira.

1. Leia a página inteira e pergunte se é para mesclar ou substituir.
2. Sem resposta, mescle: mantenha o que existe e só acrescente.

### Mídia no corpo da página

Se você puser as artes no corpo, a ordem de publicação se perde e a página fica com duas versões do post.

1. Anexe as mídias na propriedade de mídias, na ordem de publicação.
2. Deixe no corpo só o texto.

### Autoria sem crédito

Se você usar fotos ou vídeos de alguém sem marcar essa pessoa, quem criou fica sem crédito.

1. Pergunte quem produziu o material.
2. Marque na legenda e, com uma só autoria, proponha a collab.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Criar carrossel sobre uma tendência cultural, com fotos de um só fotógrafo

Saída:

- O carrossel tem 8 slides, abaixo do máximo do formato, porque o raciocínio tem quatro pontos: os três gatilhos e um case do eixo cultura.
- Slide 1, a capa: o gancho principal da tendência.
- Slide 2: o complemento do gancho, que leva a passar os slides.
- Slide 3: a identificação.
- Slide 4: o alívio.
- Slide 5: o case que mostra a tendência acontecendo.
- Slide 6: a autoridade, com a leitura que o perfil faz do case.
- Slide 7: a conclusão ou a implicação prática.
- Slide 8: o CTA direto.
- A proporção e a resolução saíram do registro do formato do carrossel.
- O acervo só tinha fotos, então a resposta pediu um vídeo para o primeiro e o último slide e sugeriu animar a arte.
- A janela de 7 dias tinha 1 carrossel, abaixo da meta mínima, e o post serve ao objetivo de posicionamento da marca.
- O fotógrafo está marcado na legenda e proposto como collab.
- A pessoa escolheu a chamada em vídeo nos slides 1 e 2, com a palavra do vocabulário da marca.
- Os 8 textos alternativos foram à conversa em texto corrido e entraram no registro depois do sim.

### Revisar uma imagem única com a resolução abaixo do formato

Saída:

- A imagem foi refeita na proporção e na resolução do registro da imagem única.
- O texto saiu da área inferior livre do formato.
- O CTA foi para a legenda.

## Casos-limite

- O post tem um slide só: siga como imagem única.
- O carrossel passa do máximo do formato: reduza ou confirme que ele não será patrocinado.
- O perfil é institucional e o pedido está em primeira pessoa: confirme o perfil e escreva em terceira pessoa.
- O pedido é só "crie um carrossel": pergunte o tema e o que mais faltar, de uma vez, antes de escrever.
- A fonte interna diz que a coleção está em validação: o post não conta isso.
- O carrossel não tem CTA: pergunte se o objetivo é só informar ou se ele leva CTA.
- As fotos do acervo que vão compor o slide não têm a proporção do formato, como uma foto vertical 2:3, uma horizontal ou uma quadrada: siga `Ajuste de foto fora da proporção` e `Cor do fundo do ajuste`. Vazios, sugira o ajuste que preserva a foto sem corte e sem reduzir a resolução, como faixas laterais ou um fundo, com uma cor da identidade visual do perfil, e espere a pessoa escolher.
- Duas autorias produziram o material: as duas recebem crédito na legenda, e a collab fica para a pessoa decidir.
- O mapeamento de dados aponta outra fonte para os formatos e os posts: as duas listas vêm dela.

## Pegadinhas

- O Instagram pode reexibir um carrossel no feed abrindo no segundo slide quando a pessoa não interage com o primeiro, por isso a dobradinha de retenção é obrigatória.
- Os números de página do Instagram ficam fora das imagens na grade de prévia.
- Carrossel e sequência de stories são formatos diferentes, com regras diferentes.
- Perfil institucional ou coletivo escreve em terceira pessoa, mesmo quando o conteúdo é sobre uma pessoa.
- Crédito e collab são coisas diferentes: todo autor recebe crédito na legenda, e só a autoria única do material vira collab.

## Scripts disponíveis

- `python3 scripts/add_swipe_hint.py <slide>.png <saída>.mp4 --word <palavra>.png --arrow <seta>.png --next <próximo slide>.png` faz o slide em vídeo. Com a saída em `.png` e sem `--next`, faz a versão com a seta. Pede o ffmpeg, e o `--help` diz as opções. A palavra e a seta são PNG transparente, desenhados com a identidade da marca.

1. Rode depois de aprovar a arte dos slides 1, 2 e 3. Faça primeiro a versão com a seta do slide 2, que entra como próximo slide do vídeo do slide 1.
2. Sem o script, como no Notion, diga que a chamada em vídeo precisa de uma sessão com o harness no computador.
