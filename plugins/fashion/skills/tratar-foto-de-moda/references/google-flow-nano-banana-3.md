# Google Flow com o Nano Banana 3

Leia este material quando a geração ou a edição rodar no Google Flow com o Nano Banana 3. Fonte: Help Center do Flow ("Create & edit images in Google Flow" e "Learn about Google Flow models & supported features") e a nota do Google Labs de 08/12/2026. O Flow muda os nomes e os limites: confira na tela antes de gerar. O registro de changelog do Flow ainda não trazia uma entrada do Nano Banana 3 em 11/12/2026.

## Referências

- Até 14 imagens de referência por pedido. O script `google-flow` recusa mais que isso (`checkReferences`).
- A documentação indica, para produto ou personagem, uma referência sobre fundo liso ou segmentado.
- Dê a cada referência o papel dela no pedido, como o Passo 2 manda.

## Modelo e plano

- No campo do pedido, escolha o nome do modelo, depois `Image`, e então o modelo e as preferências.
- O Nano Banana 3 substitui o Nano Banana Pro, que é aposentado em 22/12/2026. Os limites e a cota por plano estão em `escolher-ferramentas-de-imagem`.
- Geração nativa em 2K só nos planos pagos. Ampliação a 4K só no plano mais alto, e a 8K só no plano mais alto, partindo de uma imagem nativa em 2K.
- Imagem enviada não se amplia, só a gerada no Flow. Uma resolução que a imagem já tem não aparece no menu.

## Fundo transparente

- Peça o fundo transparente no pedido, baixe como PNG e confira com `download` e `checkAlpha`, que diz se há pixel transparente.
- Um quadriculado desenhado, um fundo branco ou um `.jpg` não são transparência.
- O modelo decide o resultado. Com a mesma referência, o Nano Banana 2.1 devolveu fundo branco e um quadriculado desenhado, sem pixel transparente, e o Nano Banana 3 devolveu transparência real nas duas candidatas. Para produto isolado transparente, gere no Nano Banana 3.
- Numa foto que já existe, o editor interativo extrai o objeto como PNG transparente, sem regerar a foto.
- Veja o PNG sobre branco e sobre escuro antes de aprovar. Numa peça vazada a área vazada transparente se confunde com o recorte, e vale o Passo 6.

## Editor interativo de imagem

- Passe o mouse e o Flow destaca os objetos; selecione um por clique ou arraste uma caixa.
- Ações: pedir a edição por texto, remover o fundo, extrair o objeto como PNG transparente, recolorir e remover.
- Até 5 edições (o objeto e a ação de cada uma) entram num lote, aplicado por `Apply 1 change` ou `Apply N changes` numa só geração. O Flow diz que isso evita a degradação de várias rodadas e poupa a cota.
- `Extract` e `Remove background` rodam na hora e não entram no lote.
- Use o editor para tirar um objeto da cena, como uma alça ou uma bolsa, em vez de regenerar a foto inteira. Peça o que mudar e o que ficar intacto, e revise a foto inteira depois (Passo 9).
- A edição não apaga a original: o histórico guarda as versões e os pedidos. Para usar uma versão antiga num pedido, salve-a no projeto antes.

## Camadas e vetor

- A ferramenta de extração de camadas separa a imagem em até 6 PNGs transparentes, baixados um a um ou reorganizados na própria ferramenta.
- A ferramenta de SVG gera arte vetorial, em arquivo vetorial ou PNG achatado. Serve a estampa e a arte, não à foto da peça.
- As duas só existem no plano pago e têm cota diária por plano.
- Cada camada é derivada da foto de origem: `cadastrar-foto-de-moda` diz como registrar.

## Ampliação e download

- No menu da imagem, `Download` e o tamanho. Baixe e confira o maior lado do arquivo (`minSide` no script).
- Só amplie a foto já aprovada e só quando a pessoa pedir o tamanho, nunca na geração de teste.

## Na tela (11/12/2026, conta em português do Brasil)

A tela segue o idioma da conta: use os rótulos que ela mostra, não os do Help Center.

- O menu de modelos listou Nano Banana 2 Lite, 2.1 e 3, sem o Pro, e o Nano Banana 3 já era o padrão do prompt. O painel do chip de configurações tem `Imagem` e `Vídeo`, a proporção, o modelo, o `Nível de raciocínio` (`x1` a `x4`) e o custo ("A geração vai usar 0 créditos").
- O botão de download da imagem (`Baixar mídia`) lista `1K Tamanho original (1K)`, `2K Aprimorada` e `4K Aprimorada`, esta desabilitada num plano sem 4K.
- O editor abre pelo botão `Selecionar`, que destaca objetos pelo nome do objeto; ao selecionar um, aparecem `Editar`, `Extrair`, `Cor` e `Remover` e a caixa "Descreva as mudanças para: <objeto>". Também há `Cortar`, `Editar`, `Animar`, `Mostrar histórico` e `Concluir`.
- Edição real num projeto de teste: com o objeto selecionado, `Remover` enfileira um chip "Remover <objeto>" e o botão `Implementar 1 mudança` aplica. O clique por script não aplicou, o clique real do mouse aplicou; a edição levou cerca de 40 s, tirou só o objeto e manteve o fundo transparente.
- Um pedido com "transparent background PNG" gerou transparência real (pixels não opacos no arquivo de prévia).
- Download validado num projeto de teste: `1K Tamanho original (1K)` salvou um PNG RGBA de 864 × 1152 (proporção 3:4), e `2K Aprimorada`, depois de um aviso "Aumentando a resolução da imagem" de cerca de 20 s, um PNG RGBA de 1728 × 2304 (o lado maior passa de 2000, a largura não). Em ambos cerca de 53% dos pixels são transparentes, então a transparência sobrevive à edição e à ampliação. O arquivo vai para a pasta de downloads do navegador como `<título>_<id>.png` e `<título>_<id>_2K.png`.
- Na página de edição as imagens do DOM são prévias de 384×512 em webp, então `largestImage` e `download` do script não leem a foto cheia ali: use o menu de download com um clique real e leia o arquivo baixado.
- O script `google-flow` foi rodado aí: `selectModel` e a leitura do menu de download funcionaram.

## Não confirmado na documentação nem na tela

- Um botão `Remover fundo` separado e o comportamento de `Extrair`, que não rodei.
- A escolha de 2K na geração nova: o painel do prompt não mostrou essa opção.
- Quais são as oito ferramentas novas do Flow, além da extração de camadas e do editor de SVG.
- Se o mesmo pedido de fundo transparente funciona nas três proporções do Flow.
