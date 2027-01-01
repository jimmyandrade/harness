---
name: criar-imagem-para-rede-social
description: Cria a peça pronta para publicar no feed, nos Stories ou em anúncio, com composição, texto embutido e identidade visual. Usada quando pedem arte ou imagem de divulgação, mesmo sem dizer peça. NÃO serve para foto de produto sem texto, carrossel de vários slides nem vídeo.
metadata:
  author: jimmyandrade
  version: "0.13.0"
  related:
    - gerar-imagem-com-ia
    - criar-carrossel-do-instagram
    - escrever-copywriting
    - escrever-legenda-do-post
    - escrever-link
  models:
    - entrega-de-story
    - pedido-de-imagem-para-rede-social
---

# Criar imagem para rede social

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Referências da identidade visual` lista as páginas ou arquivos com cores, tipografia, formas, texturas e logotipo da marca. Vazia, procure antes de perguntar.
"Referências da identidade visual": []
# `Referências da estratégia de conteúdo` lista a estratégia de conteúdo da marca. Sem nenhuma, o objetivo vem só da pessoa.
"Referências da estratégia de conteúdo": []
# `Área máxima do texto (%)` é a parte da imagem que o texto embutido pode ocupar.
"Área máxima do texto (%)": 25
# `Aparelhos de publicação` lista os modelos de celular de quem publica. Vazia, confira só pelo tamanho da rede.
"Aparelhos de publicação": []
# `Linha editorial das peças` é `Global`: o mesmo nome e um valor só, para todas as habilidades. Lista o que a marca decidiu mostrar e evitar nas peças orgânicas, como ["cena com pessoa, que vende um estilo de vida", "sem preço nem nome de produto na arte"]. Vazia, vale só a estratégia de conteúdo.
"Linha editorial das peças": []
# `Espaço das figurinhas nos Stories` guarda a posição e o tamanho de cada figurinha, em px de 1080 x 1920, lidos num print do aplicativo, como {"enquete de 3 opções": {"x": 100, "y": 560, "largura": 660, "altura": 480}}. Vazio, siga o Passo 5 para medir.
"Espaço das figurinhas nos Stories": {}
# `Registro das fotos` é onde fica o histórico de cada foto do acervo: a avaliação, o motivo e onde ela saiu.
"Registro das fotos": "descrição da foto no acervo"
# `Stories das peças de rede social` é `Global`: o mesmo nome e um valor só, para todas as habilidades. Diz onde o design system guarda as peças de rede social: o repositório, o caminho do arquivo, a pasta da mídia leve, a seção e o endereço, como "repositório dono/design-system, src/stories/post-<nome>.stories.tsx, seção Publicações". Vazio, o projeto não tem um design system com stories.
"Stories das peças de rede social": ""
# `Habilidade de tom de voz` vazia quer dizer que o texto da peça segue só esta habilidade.
"Habilidade de tom de voz": ""
```

## Instruções

As habilidades do plugin `photos` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Leia o pedido e o que ele aponta. Quando parte de um conteúdo ou de uma campanha já registrada, leia o registro, e atualize-o só quando a pessoa pedir. Leia o perfil social autor, a persona quando há público-alvo, e as `Referências da estratégia de conteúdo`, pelo mapeamento de dados do projeto.

### Passo 2

Leia o modelo de saída `pedido-de-imagem-para-rede-social` quando for gerar a saída. Preencha-o com o que o pedido e os registros dão, infira só o que for seguro e pergunte apenas o indispensável que falta. Detalhe opcional não trava a criação.

Não invente preço, desconto, prazo, data, local, disponibilidade, condição nem alegação. O que não está confirmado e é indispensável vira pergunta.

### Passo 3

Defina o objetivo, a etapa do funil, o público, o canal, o posicionamento e a proporção. A proporção e a resolução saem do registro do formato na lista de formatos do projeto. No feed, quadrado ou vertical. Nos Stories, vertical 9:16. Nunca horizontal nos dois. Numa sequência de Stories, cada tela é uma imagem, com a mesma identidade.

### Passo 4

Consulte as `Referências da identidade visual`: cores, tipografia, formas, texturas, imagens, logotipo e nível de maximalismo seguem a marca, salvo quando a pessoa pedir outra coisa.

A peça orgânica segue a `Linha editorial das peças`. Quando ela pede estilo de vida, a cena mostra alguém vivendo o momento, e o produto aparece pela marcação da rede, não pelo texto da arte. Foto sem pessoa nem relação com a cena, só para preencher a sequência, não entra. O anúncio pago pode pedir outra coisa: pergunte.

Prazo escrito na arte leva a data, como "até quarta, 30/12", e não "hoje" nem "amanhã" sozinhos. O story fica 24 horas no ar, e quem o vê no dia seguinte entende o dia errado.

Prazo que acaba numa hora certa pode levar a figurinha de contagem regressiva. Entregue o nome, o dia e a hora que a pessoa digita nela, iguais aos da arte.

Escolha uma única mensagem principal, a hierarquia, o foco, uma ação e os elementos de apoio. Sem excesso de chamadas, selos ou elementos que concorrem.

O texto embutido é curto, de leitura rápida, e ocupa no máximo a `Área máxima do texto (%)`. Gancho e chamada que vendem seguem `escrever-copywriting`, e as palavras, a `Habilidade de tom de voz`.

### Passo 5

Com `Stories das peças de rede social` preenchido, monte a peça como uma story do design system, e não em HTML avulso nem só num editor:

- Procure antes uma peça parecida e parta dela. Use os componentes, as formas e os tokens que já existem.
- O texto, a cor e a mídia são controles da story, para a pessoa editar sem mexer no código.
- O que falta e outra peça pode usar vira componente do design system, pelas regras do repositório dele.
- A imagem final é a exportada da story. No vídeo, exporte a arte com a janela transparente e ponha-a por cima das cenas.
- Peça que já saiu sem story ganha a equivalente. Diga no que ela difere da publicada.

Sem o parâmetro, gere a imagem final por `gerar-imagem-com-ia`, já com a composição e o texto. Com ele, essa habilidade gera só a foto ou a ilustração que entra na story. Entregar só o pedido escrito não conclui a tarefa, salvo sem ferramenta de imagem nenhuma.

Peça com foto do acervo da pessoa não gera outra: escolha a foto e monte a composição sobre ela.

Antes de sugerir uma foto, procure onde ela já saiu, em qualquer formato, como carrossel, feed ou Stories. O registro do projeto e as publicações da rede dizem isso. Foto que já saiu só entra se a pessoa souber: diga em que publicação e em que posição.

Monte a peça com a foto antes de sugerir. Se o texto ou a figurinha cobre o rosto, descarte a foto e procure outra.

No story com enquete, caixinha, reação ou produto marcado, monte a arte em volta da figurinha:

- O tamanho e o lugar são os de `Espaço das figurinhas nos Stories`, iguais em toda a sequência. Quem se ajusta é a arte: mude a foto, o texto ou o enquadramento. Nunca peça para diminuir a figurinha, nem depois de ver no print que ela cobriu o rosto.
- Sem a medida, estime, diga que é estimada e peça um print da prévia no aplicativo. Meça no print, passe para 1080 x 1920 e proponha guardar a medida no parâmetro. O número de opções e o nome do produto mudam o tamanho.
- A borda da figurinha fica na mesma linha vertical do começo do texto. Texto à esquerda se lê melhor.
- Escolha a cor de fundo da figurinha entre as que o aplicativo oferece e diga qual é. A cor é de cada story: ela combina com a arte e contrasta com o que está atrás. Se a pessoa ainda não escolheu, mostre as opções lado a lado na arte, com a que você indica.
- Desenhe o placeholder: um retângulo claro e discreto, uns 16 px menor que a figurinha, sem palavra dentro. A rede pode não mostrar a figurinha na web, e o que está escrito no placeholder aparece.
- O rosto, o texto e o placeholder não se sobrepõem. O pé da tela fica livre para a legenda.
- O nome do arquivo com o lugar marcado termina em `placeholder`, como `story-2_placeholder.png`. Não use "vaga", que se confunde com "vídeo" numa lista de arquivos.
- Guarde a versão sem placeholder como referência. Ela só vai à pessoa se o story sair sem a figurinha.

Grave a peça final sem perda: PNG de 8 bits, em sRGB, sem transparência, no tamanho exato do formato, que nos Stories é 1080 x 1920. A rede comprime de novo ao publicar, e o PNG evita que haja outra perda antes dela. Um arquivo maior não melhora: a rede reduz e comprime mais. Quando a publicação é por uma API que só aceita JPEG, como a do Instagram, grave o JPEG na qualidade mais alta que cabe no limite dela e diga por quê.

Parta da foto na maior resolução disponível. Todo ajuste volta à montagem original: abrir e gravar de novo um JPEG soma perda a cada vez.

### Passo 6

Revise a peça no fundo final e no tamanho em que a rede a mostra, e corrija ou gere de novo o que falhar:

- [ ] Cada palavra se lê, com contraste mínimo de 4,5:1 no texto normal e de 3:1 no texto grande.
- [ ] A palavra destacada por cor, brilho, textura, contorno, transparência ou efeito metálico tem contraste por si, sem parecer apagada. Corrija cor, opacidade, peso, contorno, sombra ou área de fundo.
- [ ] A frase longa quebra em linhas curtas, pelo sentido.
- [ ] A figurinha cabe no tamanho normal, sem cobrir o rosto nem o texto, e a cor dela está dita.
- [ ] A ortografia está certa.
- [ ] A proporção, a resolução e as áreas de segurança servem ao posicionamento.
- [ ] A identidade visual confere com as referências.
- [ ] Não há deformação nem artefato.
- [ ] O arquivo gravado tem o formato, o tamanho e o espaço de cor do Passo 5, lidos por comando.
- [ ] Com `Aparelhos de publicação`, o texto se lê na largura da tela de cada um, com a resolução vinda da página do fabricante.

### Passo 7

Entregue uma imagem final por variação pedida, com uma nota curta: formato, finalidade, decisões essenciais e limitações. Todo registro citado leva o link, como `escrever-link` manda.

Para trocar a foto de uma peça, envie uma imagem de antes e depois na mesma mensagem da pergunta: a peça com a foto que sai e a peça com a que entra, lado a lado. Cada lado tem escrito nele o identificador da foto, onde ela já saiu, se foi aprovada e o produto que mostra.

Todo pedido de aprovação leva a cartela na mesma mensagem da pergunta: as peças na ordem, cada uma com o identificador, a frase da arte, o dia, a hora e o produto que será marcado. Isso vale para fechar a ordem, a data ou o texto, mesmo que a pessoa já tenha visto a arte antes.

Numa cartela de opções, cada foto tem o identificador escrito junto dela, e a pergunta usa os mesmos identificadores. O número sozinho no texto não vale: a pessoa não sabe qual foto é.

Leia o modelo de saída `entrega-de-story` quando for gerar a saída de um story, e mande um bloco por story, na ordem. O bloco traz o dia e a hora, o arquivo, a legenda, o produto a marcar e a figurinha.

O bloco vai inteiro em toda mensagem que cita um story ainda não publicado, mesmo que só um campo tenha mudado ou que a pergunta seja sobre um campo só. A pessoa publica com a última mensagem aberta e não volta na conversa para procurar a legenda. Antes de enviar, confira story por story se os cinco campos estão lá.

Em Marcar vai o nome de cada produto da figurinha, como está no catálogo, com o link da página dele. Sem produto, escreva "nenhum".

Marcar traz só peça em estoque. Consulte o estoque de cada peça que aparece na foto e diga qual ficou de fora e por quê.

Todo story tem a legenda pronta para copiar, com um convite que diz a ação e onde fazer, no tom da marca. O convite segue as regras de CTA de `escrever-legenda-do-post` e não repete o texto da arte. Legenda que a pessoa ainda não viu é marcada como sugestão. A cartela mostra a mesma legenda do bloco.

A legenda de um story tem no máximo 35 caracteres, contados por comando, com espaços e emojis. O Instagram corta a legenda longa com reticências, e o convite, que fica no fim, é o que some.

Depois de um ajuste, mande de novo os blocos de todos os stories da sequência, mesmo que só um tenha mudado. Quando parte dela já saiu, mande só os que faltam, sem perder campo.

A arte e o vídeo nunca ficam só numa pasta do computador. No mesmo turno em que a peça fica pronta, suba os arquivos ao registro do post, com as cenas sem texto e as outras versões que permitem remontá-la. Sem registro, crie-o na lista de posts. Leia a propriedade de volta antes de dizer que subiu. A pasta local é cópia temporária. Com a story da peça, o link dela vai no registro e na entrega.

Cada story do Instagram tem um arquivo só para publicar. No registro do post, a propriedade de mídias guarda apenas o que vai ao ar. A versão sem placeholder, a antiga e a prévia vão na propriedade de mídias de referência do mapeamento. Se ela não existe, diga que falta e não junte as versões. Quando a arte muda, troque o arquivo e confira a propriedade no mesmo turno.

Todo bloco, inclusive o de uma resposta curta, leva o link do arquivo que vai ao celular, mesmo que ele já tenha saído antes. Entregue também os arquivos na mesma mensagem e, com uma ferramenta para isso, mostre-os na pasta do computador.

Diga como levar o arquivo ao celular por um meio que não recomprime, como AirDrop, Quick Share ou uma pasta na nuvem. Num aplicativo de mensagem, ele vai como documento, e não como foto.

### Passo 8

Anote no `Registro das fotos` cada avaliação que a pessoa fizer, com o motivo dito, a data e a peça. Sem motivo, escreva que ela não disse. Confirmada a publicação, acrescente a data, a hora, o canal, o formato, a posição na sequência e o link. O que saiu pode diferir da cartela: confira a foto na rede antes de anotar.

Acrescente ao fim e mantenha o texto que já está lá. Releia depois de gravar. O registro fica fora desta máquina, para outra sessão ler.

Quando a conta não pode editar a descrição da foto, como num álbum que outra conta compartilhou, anote num comentário da própria foto, sempre. Vale para foto e vídeo. Só quando nem o comentário é possível, entregue o texto pronto para a pessoa colar.

- No Google Fotos, abra a foto, toque em "Diga alguma coisa", escreva e envie. O painel fica aberto ao passar para a próxima.
- Antes de cada envio, confira pelo endereço da página que a foto é a certa e leia os comentários que já existem, para não repetir.
- Os participantes do álbum veem o comentário, com o nome da conta que está aberta. Escreva só o que pode ser lido por eles e diga à pessoa que a anotação ficou lá.
- Um comentário por foto avaliada. Para marcar o álbum inteiro, como o produto que aparece em cada foto, pergunte antes: seriam muitos comentários para os participantes.

## Problemas comuns

### Placeholder com palavra dentro

Se você escrever "etiqueta" ou "enquete" no placeholder, quem vê pela web lê essa palavra no meio da arte.

1. Deixe o placeholder vazio e discreto.
2. Olhe a arte sem a figurinha: ela não pode parecer defeito.

### Várias versões na propriedade de mídias

Se você deixar a versão com placeholder, a sem ele e as antigas juntas, as imagens parecem iguais e a pessoa pode publicar a errada.

1. Deixe só o arquivo que vai ao ar.
2. Leve as outras para as mídias de referência, sem apagar nenhuma.
3. Diga o nome do arquivo certo e onde ele está.

### Peça que só existe no computador

Se você entregar a peça numa pasta local, outra pessoa não a acha, e mudar uma palavra pede refazer tudo.

1. Suba os arquivos finais e os de apoio ao registro do post.
2. Com `Stories das peças de rede social`, crie a story equivalente.
3. Ponha o link dos dois na resposta.

### Pergunta de aprovação sem a cartela

Se você perguntar se pode fechar os stories só com os identificadores e os horários, a pessoa não lembra qual é cada um e não consegue responder.

1. Monte a cartela com as peças na ordem.
2. Envie-a junto da pergunta.

### Troca de foto só pelo número

Se você perguntar se troca uma foto pela outra citando só os números, a pessoa não sabe o que está aprovando e precisa procurar as duas no acervo.

1. Monte as duas versões da peça.
2. Envie o antes e depois com o identificador escrito em cada lado.
3. Só então pergunte.

### Prompt no lugar da imagem

Se você entregar o pedido escrito com a ferramenta de imagem disponível, a pessoa precisa gerar a peça em outro lugar.

1. Gere por `gerar-imagem-com-ia`.
2. Entregue a imagem revisada.

### Story sem legenda na entrega

Se você responder só com o arquivo ou o produto, a pessoa rola a conversa para achar a legenda ou publica o story sem o convite.

1. Mande o bloco inteiro de `entrega-de-story`, com a legenda.
2. Escreva a sugestão que falta antes de entregar.

### Story sem o arquivo

Se você mandar a legenda e a marcação sem o link do arquivo, a pessoa precisa procurar a imagem na conversa na hora de publicar.

1. Ponha o link em cada bloco.
2. Entregue os arquivos junto.

### Palavra bonita que não se lê

Se você destacar uma palavra com efeito e olhar só ampliado, ela some no tamanho da rede.

1. Confira no tamanho de visualização, sobre o fundo final.
2. Corrija até cada palavra ter contraste por si.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### faz uma arte pro story anunciando a feira de sábado

Li o registro da feira para data e local, perguntei só a chamada para ação, gerei em 9:16 com a identidade da marca, revisei contraste e ortografia e entreguei a imagem com a nota do formato.

### essa foto já não foi usada? será que é uma boa repetir?

Procurei a foto nas publicações e disse em qual delas e em que posição saiu. Montei a peça com uma foto que ainda não tinha saído, vi que nada cobria o rosto e enviei o antes e depois, com o identificador e a situação escritos em cada lado, junto da pergunta.

### o que eu marco nesses stories, e qual arquivo eu uso?

Enviei a cartela com os três stories na ordem. Embaixo, mandei um bloco completo por story: dia e hora, um arquivo só, a legenda, o produto da figurinha com o link do catálogo e o que digitar na figurinha. As versões sem placeholder ficaram nas mídias de referência.

## Casos-limite

- O pedido é um carrossel: siga `criar-carrossel-do-instagram`, que registra o post e os slides.
- Falta só um detalhe opcional: decida e diga na nota.
- A pessoa pede formato horizontal para feed ou Stories: explique e proponha quadrado ou vertical.

## Pegadinhas

- O preço da conversa antiga parece confirmado. Condição comercial pode ter mudado: confirme antes de escrever na arte.
- A imagem ampliada na tela parece legível. A pessoa a vê pequena, no celular.
- A falta do campo de descrição parece impedir a anotação. Quem só foi convidado para o álbum não edita a descrição, mas pode comentar na foto.
- A foto que não saiu nos Stories parece inédita. Ela pode ter saído no carrossel da mesma semana.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
