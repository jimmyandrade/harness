---
name: gerar-imagem-com-ia
description: Gera ou edita qualquer imagem com um modelo de IA, como o Nano Banana no Google Flow, com referências, fundo transparente, custo aprovado e versões numeradas. Usada quando um pedido precisa de imagem nova, mesmo sem dizer IA. NÃO serve para escolher o combo nem para recortar foto pronta.
metadata:
  author: jimmyandrade
  version: "0.7.0"
  related:
    - escolher-ferramentas-de-imagem
    - recortar-fundo-de-imagem
    - escrever-link
---

# Gerar imagem com IA

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Ferramentas de geração de imagem` lista as ferramentas disponíveis quando o projeto não tem o banco dos modelos por stack. Com o banco, quais geram e a ordem das versões vêm de `escolher-ferramentas-de-imagem`. O valor de cada projeto fica nas instruções do projeto. Vazia, use a ferramenta de imagem que a sessão tiver e diga qual.
"Ferramentas de geração de imagem": []
```

## Instruções

### Passo 1

Esta habilidade é a base de toda geração: o que a imagem precisa mostrar vem de quem a chama, como a habilidade de foto de moda, ou do pedido da pessoa. Sem saber o que mostrar, o formato ou o fundo, pergunte antes de gerar.

Com mais de uma combinação de modelo e stack, siga `escolher-ferramentas-de-imagem`: ela lê o banco e diz quais geram e em que ordem. Gere em cada uma com as mesmas fotos de referência e o mesmo pedido, e peça a aprovação do custo quando elas cobrarem. Se uma falhar por limite do plano, crédito ou indisponibilidade, as outras seguem gerando.

Antes de gerar numa stack, confirme qual modelo ela vai rodar. Sem a confirmação na tela, como numa stack que escolhe o modelo pelo modo da conversa, gere mesmo assim e registre a foto como modo automático, sem afirmar qual variante rodou: a geração é dado histórico para comparar os modelos. Ligue-a à combinação mais próxima que o banco tiver e diga nas observações que a variante não foi confirmada.

### Passo 2

A ferramenta de imagem recebe as fotos de referência como links ou anexos, sem subir arquivo à parte. Um link temporário de arquivo, como o que o Notion devolve e que vale 1 hora, serve se a geração rodar logo. Mostre à pessoa o custo em créditos de cada geração e rode só com o sim dela. Resolução e raciocínio alto podem custar mais que a estimativa inicial, e um plano gratuito pode barrar a segunda ou a terceira geração.

Ferramenta de conversa no navegador, sem API, recebe a foto de referência por arquivo, nunca por um link da conta de quem pediu.

Dê a cada referência o papel dela no pedido. A documentação do Flow indica, para produto ou personagem, uma referência sobre fundo liso ou segmentado, e ele aceita até 14 por pedido. Um detalhe pequeno, como a etiqueta ou a ponta de um cordão, pede uma referência só dele, recortada da foto real.

O começo do pedido pesa mais: ponha ali o detalhe principal. Escreva uma ideia por frase e diga o que quer ver, em vez do que não quer. Texto dentro da imagem vai entre aspas, curto, com o tipo de letra e o lugar.

A proporção da peça se perde na geração: um short mais largo que alto saiu alongado nas duas candidatas. Meça na foto real a largura e a altura e escreva a razão na primeira frase, como “a largura na barra é 1,3 vez a altura”.

Quando duas referências diferem num detalhe, o pedido diz qual foto governa esse detalhe. Escreva lado esquerdo e direito sempre com os dois pontos de vista, como “lado direito de quem veste, esquerdo da imagem”.

Numa imagem de recorte, como um produto isolado, com fundo transparente, escreva no pedido que a imagem sai em PNG com fundo transparente, em qualquer ferramenta. Nunca peça fundo de cor lisa, branco ou colorido, nem quando a arte final já tem a cor definida: a foto fica presa àquela arte, e o recorte depois deixa borda dura ou halo.

A cor entra depois, na montagem da arte, sobre uma cópia, e o PNG transparente fica guardado para os outros usos. Só a cena com ambiente, como uma foto de estilo de vida, sai com fundo.

### Passo 3

Com duas versões ou mais, entregue uma cartela, uma imagem só com a foto de referência e todas as versões lado a lado, sem esperar a pessoa pedir. A primeira linha mostra a imagem inteira, na mesma escala, e as seguintes, o recorte ampliado de cada detalhe em que elas diferem. Uma versão nova entra na cartela, e as anteriores ficam.

Toda cartela traz um identificador escrito junto de cada imagem, para a pessoa dar o feedback por ele, inclusive a cartela de uma imagem só e a que reúne as recomendadas. O identificador é o número da versão, na ordem em que nasceu. Com mais de um produto, uma ou duas letras do produto vêm antes, sem repetir entre produtos, como `F1` e `C1`, e a contagem segue de um tipo de foto para o outro.

O identificador não se repete entre cartelas, e a mesma imagem mantém o dela em todas. A resposta e a pergunta usam os mesmos identificadores.

Diga em palavras o que muda entre as versões e qual é fiel à referência, só depois de olhar o recorte ampliado: a miniatura esconde a diferença. Mande junto o link de cada versão e o modelo que a fez. A pessoa escolhe. A geração descartada também conta.

Mande também cada versão como arquivo de imagem na conversa, com o número dela no nome. O link do projeto, como o do Google Flow, só abre na conta que o criou: diga qual conta é.

Corrigir um erro não pode apagar outro detalhe: escreva o novo pedido equilibrando o que corrigir com o que deve ficar intacto.

Pare só quando todas as ferramentas falharem, e diga o que ficou sem imagem.

### Passo 4

Se você supor o comportamento da ferramenta, perde créditos e arquivos. Uma delas não aceita o formato 4:5, só 3:4 e 9:16, e pergunta o formato antes de gerar. Gera duas candidatas por padrão. O download sai na resolução original, e a ampliada custa mais. A lista de imagens troca de posição ao navegar.

1. Pergunte o formato, ou escolha o que segue a proporção do objeto, deitado numa peça mais larga que alta, e conte as duas candidatas na estimativa de custo.
2. Baixe uma imagem por vez e confira o arquivo baixado.
3. Para anexar as referências no Google Flow, rode antes `gFlow.prepareUpload()` do script `google-flow`: o campo de arquivo só existe depois do clique no botão de upload, e sem isso o clique abre o seletor do sistema. Clique no botão e entregue os arquivos a `#claude-file-input`, sem reescrever esse trecho na hora.
4. Suba os arquivos dentro do limite de tamanho da chamada, que a ferramenta de upload informa.

Baixe uma imagem por vez e confira o arquivo baixado: o maior lado e, com fundo transparente, o canal alfa. Quadriculado desenhado ou fundo branco não são transparência.

Texto pequeno, como etiqueta ou bordado, se julga no arquivo baixado, em 100%: a prévia da tela troca letras que o arquivo tem certas.

Recorte o fundo no computador só numa imagem que já existia antes do pedido, ou quando a ferramenta não entregou transparência, e diga na resposta qual dos dois aconteceu.

Quando a ferramenta de imagem não resolve montar, ajustar, exportar ou revisar a peça, faça esse trecho com a ferramenta de computador, e só ele.

### Passo 5

No Google Flow com o Nano Banana 3, siga o que vem abaixo. Fonte: Help Center do Flow ("Create & edit images in Google Flow" e "Learn about Google Flow models & supported features"), as lições da Academia do Flow e a nota do Google Labs de 08/12/2026. O Flow muda os nomes e os limites: confira na tela antes de gerar. O registro de changelog do Flow ainda não trazia uma entrada do Nano Banana 3 em 11/12/2026.

#### Modelo e plano

- No campo do pedido, escolha o nome do modelo, depois `Image`, e então o modelo e as preferências.
- O Nano Banana 3 substitui o Nano Banana Pro, que é aposentado em 22/12/2026. Os limites e a cota por plano estão em `escolher-ferramentas-de-imagem`.
- Geração nativa em 2K só nos planos pagos. Ampliação a 4K só no plano mais alto, e a 8K só no plano mais alto, partindo de uma imagem nativa em 2K.
- Imagem enviada não se amplia, só a gerada no Flow. Uma resolução que a imagem já tem não aparece no menu.

#### Projeto e referências

- Na foto de produto, crie um projeto por produto, com o nome dele. Por variante, só quando a foto dela muda, como outra cor ou estampa.
- Dê a cada referência um nome curto, como `short_etiqueta`, no arquivo antes de subir ou por `Renomear`, no menu da imagem.
- Cite cada referência no pedido: digite `@`, o começo do nome e Enter, e a menção vira um chip. Ao lado dela, diga o papel da imagem.

#### Fundo transparente

- Peça o fundo transparente no pedido, baixe como PNG e confira com `download` e `checkAlpha`, que diz se há pixel transparente.
- Um quadriculado desenhado, um fundo branco ou um `.jpg` não são transparência.
- O modelo decide o resultado. Com a mesma referência, o Nano Banana 2.1 devolveu fundo branco e um quadriculado desenhado, sem pixel transparente, e o Nano Banana 3 devolveu transparência real nas duas candidatas. Para produto isolado transparente, gere no Nano Banana 3.
- Numa foto que já existe, `Extrair`, no editor interativo, devolve o objeto em PNG transparente, mas redesenhado: o trecho do editor diz para que ele serve.
- Veja o PNG sobre branco e sobre escuro antes de aprovar. Numa peça vazada a área vazada transparente se confunde com o recorte, e vale a regra de recorte do Passo 4.

#### Editor interativo de imagem

- Passe o mouse e o Flow destaca os objetos; selecione um por clique, ou arraste uma caixa quando o clique pega a peça inteira.
- Ações: pedir a edição por texto, remover o fundo, extrair o objeto como PNG transparente, recolorir e remover.
- Até 5 edições (o objeto e a ação de cada uma) entram num lote, aplicado por `Apply 1 change` ou `Apply N changes` numa só geração. O Flow diz que isso evita a degradação de várias rodadas e poupa a cota.
- Cada objeto selecionado aceita a própria descrição e uma referência com `@`. A seta da caixa põe a mudança na fila.
- Sem seleção, `Editar` vale para a imagem inteira, como para passar o tecido a ferro. Diga o que fica igual.
- `Extract` e `Remove background` rodam na hora e não entram no lote. A primeira extração pede uma confirmação na tela.
- `Extract` redesenha o objeto. Numa peça no cabide, o cabide sumiu e a transparência era real, mas o texto da etiqueta saiu trocado. Use o resultado como referência limpa, e nunca como foto final sem a revisão em tamanho real.
- Use o editor para tirar um objeto da cena, como uma alça ou uma bolsa, em vez de regenerar a foto inteira. Peça o que mudar e o que ficar intacto, e revise a foto inteira depois (Passo 9).
- A edição não apaga a original: o histórico guarda as versões e os pedidos. Para usar uma versão antiga num pedido, salve-a antes no projeto, pelo menu dela no histórico. A versão selecionada ao clicar em `Concluir` vira a imagem do projeto.

#### Camadas e vetor

- A ferramenta de extração de camadas separa a imagem em até 6 PNGs transparentes, baixados um a um ou reorganizados na própria ferramenta.
- A ferramenta de SVG gera arte vetorial, em arquivo vetorial ou PNG achatado. Serve a estampa e a arte, não à foto da peça.
- As duas só existem no plano pago e têm cota diária por plano.
- Cada camada é derivada da foto de origem: a habilidade que registra a foto diz como.

#### Ampliação e download

- No menu da imagem, `Download` e o tamanho. Baixe e confira o maior lado do arquivo (`minSide` no script).
- Só amplie a foto já aprovada e só quando a pessoa pedir o tamanho, nunca na geração de teste.

#### Imagem sem o download

Quando a sessão não alcança a pasta de downloads, traga a imagem pela tela do editor. O quadriculado que aparece ali é o fundo da página, e não parte da imagem: com a mesma área capturada sobre branco e sobre preto, a transparência volta inteira, inclusive na borda.

1. Chame `gFlow.stage` com o fundo branco e guarde o `tile` e o `crop` que ele devolve.
2. Capture em PNG, em escala 1:1, a partir do canto superior esquerdo da janela. Troque o fundo para preto e capture a mesma área.
3. Se a imagem não couber na janela, repita com outro `left` e `top`, com sobra entre os pedaços.
4. Junte os pedaços pelo script de transparência, com o mesmo `crop`. O `uncovered` tem que dar 0.
5. Chame `gFlow.restoreStage()` e veja o PNG sobre branco e sobre uma cor forte.

Diga na resposta que a imagem veio por captura, com o tamanho dela, porque não é o arquivo original do Flow.

#### Na tela (11 e 27/12/2026, conta em português do Brasil)

A tela segue o idioma da conta: use os rótulos que ela mostra, não os do Help Center.

- O menu de modelos listou Nano Banana 2 Lite, 2.1 e 3, sem o Pro, e o Nano Banana 3 já era o padrão do prompt. O painel do chip de configurações tem `Imagem` e `Vídeo`, a proporção, o modelo, o `Nível de raciocínio` (`x1` a `x4`) e o custo ("A geração vai usar 0 créditos").
- O botão de download da imagem (`Baixar mídia`) lista `1K Tamanho original (1K)`, `2K Aprimorada` e `4K Aprimorada`, esta desabilitada num plano sem 4K.
- O editor abre pelo botão `Selecionar`, que destaca objetos pelo nome do objeto; ao selecionar um, aparecem `Editar`, `Extrair`, `Cor` e `Remover` e a caixa "Descreva as mudanças para: <objeto>". Também há `Cortar`, `Editar`, `Animar`, `Mostrar histórico` e `Concluir`.
- Edição real num projeto de teste: com o objeto selecionado, `Remover` enfileira um chip "Remover <objeto>" e o botão `Implementar 1 mudança` aplica. O clique por script não aplicou, o clique real do mouse aplicou; a edição levou cerca de 40 s, tirou só o objeto e manteve o fundo transparente.
- Um pedido com "transparent background PNG" gerou transparência real (pixels não opacos no arquivo de prévia).
- Download validado num projeto de teste: `1K Tamanho original (1K)` salvou um PNG RGBA de 864 × 1152 (proporção 3:4), e `2K Aprimorada`, depois de um aviso "Aumentando a resolução da imagem" de cerca de 20 s, um PNG RGBA de 1728 × 2304 (o lado maior passa de 2000, a largura não). Em ambos cerca de 53% dos pixels são transparentes, então a transparência sobrevive à edição e à ampliação. O arquivo vai para a pasta de downloads do navegador como `<título>_<id>.png` e `<título>_<id>_2K.png`.
- Na página de edição as imagens do DOM são prévias de 384×512 em webp, então `largestImage` e `download` do script não leem a foto cheia ali: use o menu de download com um clique real e leia o arquivo baixado.
- O script `google-flow` foi rodado aí: `selectModel` e a leitura do menu de download funcionaram.
- O limite de uso é por modelo e a tela não mostra quanto falta. No Nano Banana 3, a geração seguinte a uma que deu certo falhou com "Você atingiu o limite de uso" e "Não houve cobrança por esta geração", e `Tentar de novo` falhou igual minutos depois. O Nano Banana 2.1 gerou em seguida. Diga à pessoa que o modelo barrou e pergunte se ela espera ou usa outra ferramenta que entregue transparência. Não contorne o limite pedindo uma cor lisa a um modelo que não a entrega.
- `Reutilizar comando` devolve o pedido e as referências à caixa, com as menções, e também o modelo daquela geração: confira o chip de configurações e troque o modelo antes de enviar.
- Texto digitado depois de `Reutilizar comando` pode entrar no meio do pedido antigo, e o atalho de selecionar tudo pode não pegar o pedido inteiro. Para acrescentar, leve o cursor ao início ou ao fim pelo teclado antes de digitar. Para um pedido novo, apague o antigo, leia a caixa e só então envie.
- `Baixar lote` salva as candidatas num `download.zip`, que escreve por cima do `download.zip` do lote anterior: extraia cada lote antes de baixar o seguinte. O nome de arquivo dentro dele pode ter um caractere que o `unzip` recusa ("Illegal byte sequence"): extraia com o `zipfile` do Python e dê um nome novo.
- O navegador pode abrir uma janela de salvar a cada download, que só a pessoa vê e responde. Avise na hora, com a pasta e o nome que o Flow sugere, e espere o aviso dela.
- Antes de abrir um arquivo baixado, confira se a hora dele é posterior ao clique. Um `download.zip` de um lote anterior, ainda na pasta, tem o mesmo nome e outras imagens.
- O Nano Banana 2.1 entregou JPEG de 896 × 1200, sem canal alfa.

#### Não confirmado na documentação nem na tela

- Um botão `Remover fundo` separado.
- A escolha de 2K na geração nova: o painel do prompt não mostrou essa opção.
- Quais são as oito ferramentas novas do Flow, além da extração de camadas e do editor de SVG.
- Se o mesmo pedido de fundo transparente funciona nas três proporções do Flow.

## Problemas comuns

### Fundo de cor lisa pedido na geração

Se você pedir fundo branco, ou a cor da arte onde a foto vai entrar, a foto não serve a outro fundo, e o recorte posterior cria borda dura ou halo com resto da cor.

1. Peça o PNG com fundo transparente no próprio pedido.
2. Confira o canal alfa do arquivo baixado.
3. Aplique a cor depois, na arte, sobre uma cópia.
4. Versão que já saiu com cor lisa: gere de novo com transparência, em vez de guardar o recorte dela como foto final.

### Correção que apaga outro detalhe

Se você escrever o pedido só com o erro apontado, a nova geração perde o que já estava certo.

1. Liste o que corrigir e o que deve ficar intacto.
2. Revise de novo o conjunto.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### gere o produto isolado desta bermuda com fundo transparente

Gerei no Nano Banana 3 com a foto real como referência, entreguei duas versões numeradas, cada uma como arquivo e com o link dela, e, depois da escolha, baixei em 2K e conferi o canal alfa.

## Casos-limite

- Não há ferramenta de imagem na sessão: procure antes nos MCPs conectados e no navegador da pessoa, uma por vez, e só então diga o que fazer à mão, sem simular o resultado.
- O plano de uma ferramenta barra a geração: as outras seguem gerando.
- A geração cobra créditos: mostre o custo e rode só com o sim.

## Pegadinhas

- Até 14 imagens de referência por pedido. O script `google-flow` recusa mais que isso (`checkReferences`).
- O link da versão abre para você e parece abrir para a pessoa. Em outra conta do Google, o Flow responde que o projeto não foi encontrado.
- A ordem das imagens na lista da ferramenta parece fixa. Ela muda ao navegar: confira o link de cada versão.
- Pedir o fundo na cor exata da arte parece esconder a borda do recorte. A foto só serve àquela arte, e a próxima pede outra geração.
- Um fundo quadriculado na tela parece transparência. Pode ter sido desenhado, ou ser da página, como no editor do Flow: troque o fundo para saber.
- A etiqueta bordada parece certa na miniatura. As letras saem mais regulares que as do bordado: diga isso à pessoa, em vez de repetir a edição.

## Scripts disponíveis

- `alpha_from_pair.py`: remonta o PNG com transparência a partir de capturas sobre branco e sobre preto, e imprime `uncovered`, `transparent` e `box`.
- `google_flow.js`: roda na página do Google Flow.
- Em `<pasta do plugin photos>/scripts/`: `receive-files` (receptor local) e `contact-sheet` (folha de comparação).

1. `python3 <pasta do plugin photos>/scripts/contact-sheet/contact_sheet.py "<folha.jpg>" <fotos> --original "<foto real>" --ids <F1 F2 C1>`. Sem `--ids`, numera a partir de `--start`.
2. `python3 -I scripts/alpha_from_pair.py --out "<imagem.png>" --crop <crop> <tile> "<sobre-branco.png>" "<sobre-preto.png>"`, com um `<tile>` e duas capturas por pedaço.
