---
name: tratar-foto-de-moda
description: Trata e recria a foto de uma peça ou look a partir da foto enviada, preservando a fidelidade do produto, a identidade da pessoa modelo e a apresentação profissional. Usada ao gerar, tratar, corrigir ou revisar uma imagem de moda, mesmo sem dizer tratar. NÃO serve para registrar ou classificar a foto nem para publicá-la.
metadata:
  author: jimmyandrade
  version: "0.13.0"
  related:
    - cadastrar-foto-de-moda
    - procurar-fotos-do-produto
    - escolher-ferramentas-de-imagem
    - escrever-link
    - evoluir-habilidade
---

# Tratar foto de moda

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Fonte dos tipos de fotografia de moda` aponta a lista dos tipos e das orientações de cada um. Vazia, pergunte e pare.
"Fonte dos tipos de fotografia de moda": ""
# `Tipos que não servem a um conjunto de peças` lista os tipos de apresentação inadequados para uma foto que combina duas ou mais peças vendidas juntas.
"Tipos que não servem a um conjunto de peças": "Packshot, produto isolado, manequim, flat lay"
# `Ferramentas de geração de imagem` lista as ferramentas disponíveis quando o projeto não tem o banco dos modelos por stack. Com o banco, quais geram e a ordem das versões vêm de `escolher-ferramentas-de-imagem`. O valor de cada projeto fica nas instruções do projeto. Vazia, use a ferramenta de imagem que a sessão tiver e diga qual.
"Ferramentas de geração de imagem": []
# `Preparo local da foto` vale `sim` ou `não`. `sim` permite trocar o fundo, limpar e ajustar a foto no computador, com recorte, Apple Vision ou Foundation Models, antes da geração ou no lugar dela. `não` leva toda foto à geração.
"Preparo local da foto": "sim"
# `Feedbacks até a aprovação` nomeia a propriedade da foto que guarda quantas rodadas de feedback ela precisou até ser aprovada. Vazia, procure no banco das fotos o equivalente antes de perguntar.
"Feedbacks até a aprovação": ""
# `Fundo do produto isolado` vale `transparente` ou `branco`. `transparente` entrega PNG com canal alfa real, que serve sobre qualquer fundo, inclusive escuro e vídeo. `branco` entrega em branco puro `#FFFFFF`.
"Fundo do produto isolado": "transparente"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Exija a foto da peça enviada pela pessoa, como anexo, do produto isolado ou de alguém usando. Sem ela, siga `procurar-fotos-do-produto` e peça os anexos antes de devolver uma imagem. A foto amadora é matéria-prima, não a imagem final: não a reprove por fundo, luz, parede, enquadramento, simetria ou caimento no manequim, e não assuma que há estúdio, manequim ideal ou fotógrafo.

Diga se a foto serve de referência e o que será corrigido. Peça uma foto complementar só do trecho que impede a leitura fiel da peça, com uma orientação simples e viável.

### Passo 2

Antes de gerar, analise as imagens e leia a peça: modelagem, cores, estampa, caimento, categoria, ocasião de uso e detalhes de construção. Preserve cor, estampa, textura, escala e posição como estão. O nome e o material de cada peça vêm do registro do produto e do que a pessoa disse, nunca só da imagem, onde renda parece crochê. Sem o material no registro, pergunte antes de gerar. Não invente característica que não aparece na imagem nem foi dita.

Confirme o fechamento, se é botão, zíper, os dois ou outro aviamento, e não os confunda mesmo com a imagem pouco nítida. Na dúvida sobre fechamento, bolso, gola ou decote, pergunte se há bolso, quantos e onde, e se a gola é assimétrica. Enquanto não houver confirmação, não crie bolso nem simetria. O mesmo vale para etiqueta externa: confirme se a peça tem uma e onde, e o pedido só manda preservar a que foi confirmada.

Antes de gerar, leia as características de fotografia da peça registradas nos comentários da página do produto e nas observações de fidelidade das fotos já avaliadas, e leve-as no pedido. O pedido ao modelo de imagem leva o material de cada peça como o registro o dá.

Leia também o feedback das gerações anteriores da mesma ferramenta e do mesmo tipo de peça, registrado nos comentários, e leve ao pedido o que a pessoa responsável pela criação já corrigiu, para a mesma falha não voltar.

Ao rodar a geração, siga `references/geracao-com-ferramenta-de-imagem.md`: como a ferramenta recebe as fotos, o custo em créditos que a pessoa aprova antes, a geração em mais de uma combinação, por `escolher-ferramentas-de-imagem`, e a confirmação do modelo de cada stack.

No Flow (Nano Banana 3), leia `references/google-flow-nano-banana-3.md` antes de gerar ou tirar objeto da cena.

Entregue as versões lado a lado, na ordem que ela devolveu, com o registro de qual ferramenta fez cada uma, e a pessoa escolhe, comparando. A escolha é humana e vale a mais natural, não a mais nítida. Só a escolhida pode virar aprovada. Marque a escolhida como aprovada e cada versão não escolhida como reprovada, como `escolher-ferramentas-de-imagem` manda: o banco recalcula a nota e a taxa. Peça à pessoa responsável pela criação que explique a escolha e dê o feedback de cada geração, também das que ela não escolheu, e registre tudo como o Passo 10 manda.

Pare só quando todas as ferramentas falharem: diga quais peças ficaram sem foto e não troque por uma geração só de texto, que não preserva a peça.

### Passo 3

Numa foto que combina duas ou mais peças, pergunte o tipo de apresentação, lendo `Fonte dos tipos de fotografia de moda`, e não presuma. Um conjunto vendido junto não usa os `Tipos que não servem a um conjunto de peças`. Se a pessoa pedir um deles, explique e redirecione para o estilo de vida ou o editorial, que mostram todas as peças do conjunto.

Um tipo com pessoa modelo exige a foto de uma pessoa real fornecida. Nunca gere nem entregue modelo humano fictício. Sem a pessoa, ofereça o produto isolado, a composição das peças isoladas ou o manequim.

### Passo 4

Na imagem de produto isolado, entregue o fundo que `Fundo do produto isolado` manda, e remova parede marcada, tomada, cabo, objeto, sombra dura e luz irregular. Não peça nova foto só por causa de parede ou sombra.

Com `transparente`, entregue PNG com canal alfa real, confira os pixels transparentes e veja o PNG sobre branco e sobre escuro antes de aprovar. O branco puro `#FFFFFF` é só a versão derivada para o canal que não aceita transparência ou exige fundo branco, depois de ler a regra dele, e não substitui o PNG.

Com `Preparo local da foto` em `sim`, escolha o nível do tratamento pela foto e diga qual escolheu e por quê. Foto boa: só o recorte e o fundo resolvem. Foto mediana: o preparo local básico resolve, com recorte, fundo, limpeza, luz e alinhamento. Foto ruim: o preparo local limpa e a geração trata. Foto que nem o preparo local melhora: só a geração resolve.

Nenhum nível passa sem a revisão do Passo 9. Borda dura, manequim e luz amadora à vista, ou uma apresentação que não foi reconstruída, reprovam o resultado local e o levam à geração. Com `não`, toda foto vai à geração.

Aceite o manequim preto como suporte. Torne o manequim e a sombra interna o menos visíveis possível sem confundi-los com a transparência real da peça: a trama, os vazados e a profundidade continuam legíveis, e a área vazada não vira preto sólido.

### Passo 5

Remover o manequim de uma peça com gola ou decote exige uma foto do acabamento interno da gola, em flat lay ou em outro arranjo simples. Salve-a como detalhe, com a função dela nas observações, e use-a na geração e na revisão. Sem a foto, não finalize nem aprove. Dispense-a só quando o acabamento já aparece em outra referência, registrando a justificativa.

A boa referência para recriar o produto isolado sem manequim são duas fotos juntas: a peça aberta sobre uma superfície, que mostra o interior da gola e o acabamento e cumpre esta exigência sem foto extra, e a mesma peça no manequim, de frente. Pé ou chão na borda da peça aberta saem na geração, e isso não é pessoa usando.

Sem foto do produto sozinho, e com `Preparo local da foto` em `sim`, recorte a peça de cada foto que a mostra pelo script de recorte, num arquivo novo, e refaça à mão o recorte errado que a folha de comparação mostrar. Os recortes vão à geração como referência, e o pedido diz que a foto do produto sozinho não existe e pede que a geração a crie a partir deles.

O recorte de um look pega pedaço de outra peça por cima, como a barra ou a etiqueta de uma camisa aberta. Antes de gerar, aponte cada detalhe que pode ser de outra peça e pergunte de qual é: resposta que não cita o detalhe não o confirma.

O pedido de geração diz qual foto governa cada detalhe em que as duas diferem, como uma faixa amarrada no manequim e solta na peça aberta: "como na imagem 1" não basta, e o modelo pode escolher a faixa amarrada. Escreva lado esquerdo e direito sempre com os dois pontos de vista, como "lado direito de quem veste, esquerdo da imagem".

Escolha a apresentação, vestida ou peça aberta, antes de gerar, e não misture geometria. A silhueta e a proporção vêm da foto no manequim, e a peça aberta serve a cor, o acabamento e o interior da gola, porque ela alarga e alonga o corpo e a barra sai comprida demais. Uma peça de base que afunila não vira base quadrada. Um detalhe que só existe com a peça aberta ou dobrada, como uma faixa cruzada, não entra na versão vestida: vestida, a faixa fica amarrada como cinto ou pendurada.

Nunca entregue só o fundo removido sobre a mesma silhueta torta. Reconstrua a apresentação como uma produção de moda faria: alinhe cós, fechamento, barra, mangas e ombros, centralize e equilibre a peça, sem alterar comprimento, largura, modelagem, volume, assimetria real, bolso, fechamento ou textura. Na dúvida se um desvio é da peça ou da montagem, pergunte.

### Passo 6

Em peça vazada ou transparente, a área vazada também fica transparente no PNG, e a revisão a vê sobre branco e sobre escuro. Quando a entrega precisa de fundo, o branco ou claro é o padrão para publicação. O fundo preto ou escuro é teste ou variação editorial: gere-o como teste, avalie se ele achata a renda ou esconde os vazados, e mantenha `Precisa revisar` até a comparação humana. Não troque a versão branca pela preta sem confirmação explícita, e guarde as duas quando a pessoa pediu comparar.

Registre nas observações qual fundo foi usado e os riscos visuais abertos.

### Passo 7

Com pessoa modelo, a identidade é a restrição primária, acima da estética de estúdio. Não mude rosto, cabelo, barba, maquiagem, acessórios, tatuagem, marca corporal nem proporção reconhecível, e não embeleze, afine, simetrize nem rejuvenesça.

Descreva no pedido e nas observações de fidelidade as características do rosto e do corpo que o cadastro da pessoa ou as referências mostram e que ela autorizou, como cabelo, barba, acessórios e marcas visíveis. Sem fonte, pergunte, e não invente. A foto de rosto serve à identidade, a de corpo à pose e ao caimento, a de produto à fidelidade da peça e a de ambiente ao contexto, sem criar uma pessoa híbrida.

Se a ferramenta não preservar o rosto, reduza a ambição: ambiente original, enquadramento de torso, rosto parcial ou nova foto de frente. Ajuste de cabelo só com o aviso e o sim da pessoa, sutil, com fios da mesma cor, densidade e textura, sem peruca nem mudar o rosto.

### Passo 8

Preserve o ambiente original da foto com pessoa. Melhore nitidez, luz, cor, composição e limpeza, e troque o cenário só quando a pessoa pedir, quando ele impedir a leitura fiel ou quando o tipo exigir, registrando o motivo. "Corrigir", "tratar" ou "fazer estilo de vida" mantém o ambiente por padrão.

No conjunto de peças, todas as peças vendidas ficam claras na imagem, cada uma nomeada com o material do registro, inclusive a de outro produto da marca por baixo ou por cima. Peça que o registro não identifica: pergunte antes de gravar. Outras peças da marca e objetos de cena autênticos podem ficar, e só saem a pedido ou por ambiguidade comercial que os metadados não resolvem. Sem referência suficiente para todas as peças, peça fotos complementares. Uma tentativa anterior no tipo inadequado é reprovada.

### Passo 9

Revise visualmente antes de salvar como aprovada, com a silhueta no tamanho de publicação e em miniatura. Fidelidade do produto e qualidade da apresentação são avaliadas à parte.

- [ ] Sem resíduo de manequim, sombra interna, massa preta, halo, recorte duro, parte fantasma ou preenchimento artificial, em gola, decote, cava, manga, barra e vazados.
- [ ] Nenhum acabamento, bolso, botão, zíper, costura ou etiqueta inventado.
- [ ] Zíper, puxador, botões e demais aviamentos intactos.
- [ ] O lado da assimetria é o da referência, sem espelhar nem inverter.
- [ ] A contagem de botões, bolsos e aplicações é a da referência, e a posição e o tamanho relativo de cada aplicação, como um bordado no ombro, batem com ela, comparados em tamanho real.
- [ ] Cós, fechamento, quadril, pernas, barras e eixo estão alinhados, sem aparência de recorte amador.
- [ ] A pessoa modelo parece a mesma, comparada com a referência, e traz as características descritas.

Tecido manchado, estampado ou desfiado é reinterpretado pela geração, que simplifica o padrão e o desfiado. Registre isso nas observações de fidelidade e nunca aprove sem a comparação humana, em tamanho real, com as fotos de referência.

Corrigir um erro não pode apagar outro detalhe: escreva o novo pedido de geração equilibrando o que corrigir com o que deve ficar intacto. Reprove, regenere e registre cada falha. A imagem não avança para aprovada se uma correção criou outro erro.

### Passo 10

O registro da foto, o status e o histórico seguem `cadastrar-foto-de-moda`. Uma foto gerada entra na lista das fotos tratadas com status `Precisa revisar`, o tipo e o ângulo, a peça, a ligação às duas mídias brutas usadas como referência, a combinação de modelo e stack que a gerou, uma só por foto, e as observações de fidelidade, que listam o que comparar. Proponha o texto alternativo e só o grave com o sim da pessoa.

O texto nomeia cada peça visível com o nome e o material do registro e, com pessoa modelo, descreve as características autorizadas, como `cadastrar-foto-de-moda` manda. Peça ou característica sem fonte vira pergunta.

Na foto aprovada, registre quantas rodadas de feedback ela precisou até a aprovação, em `Feedbacks até a aprovação`, contando cada pedido de ajuste depois da primeira geração, e zero se a primeira foi a aprovada. O número entra nas estatísticas de qual modelo acerta com menos feedback.

Sem o parâmetro, procure no banco das fotos a propriedade equivalente. Sem ela, pergunte se pode criar a propriedade e crie só com o sim da pessoa. Se ela disser que não, ofereça o comentário da foto como alternativa.

A foto fica `Precisa revisar` até a aprovação explícita da pessoa, e vira `Reprovada` quando a pessoa a recusa ou escolhe outra versão. Sem a propriedade da combinação no registro, diga a limitação e recomende o campo, sem criar propriedade.

Depois da avaliação humana, registre a avaliação como comentário datado na página do produto, na página de cada foto e nas mídias brutas de referência, e as características da peça como comentário do produto.

A avaliação cobre cada geração, a escolhida e as outras: a ferramenta, o resumo do pedido, o feedback da pessoa e o motivo da escolha ou da recusa. Uma geração não escolhida também é uma foto da lista, com o status `Reprovada` e ligada à combinação que a gerou, e o comentário a resume. Nunca apague a linha de uma foto reprovada: ela é o denominador da taxa de aprovação, e para liberar espaço se apaga só o arquivo da imagem. As observações de fidelidade guardam só o estado atual da foto escolhida.

O que a avaliação ensina volta ao sistema. A falha que uma ferramenta repete e vale para qualquer peça segue `evoluir-habilidade`, e o que muda o padrão visual da marca é proposto à pessoa para o design system do projeto, que esta habilidade não edita sozinha.

Fora o caso acima, nunca crie propriedade nova: se faltar no produto um campo de guia de fotografia, diga a limitação e recomende o campo. Aqui, uma imagem com falha de fidelidade fica `Precisa revisar`, e uma que a ferramenta só consegue recortar sem deformar a peça fica `Precisa gerar`. Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

Todo registro de foto que a resposta citar leva o link da página, como `escrever-link` manda.

## Problemas comuns

### Recorte vendido como foto profissional

Se você entregar só o recorte de uma foto que pedia mais, sem a revisão do Passo 9, a peça segue torta e amadora, e a pessoa reprova a imagem.

1. Escolha o nível do tratamento pela foto, como o Passo 4 manda.
2. Reconstrua a apresentação sem mudar a modelagem, com a ferramenta de geração, quando o preparo local não passa na revisão.
3. Recorte que não passa fica `Precisa gerar`, não se mostra como candidata a foto principal, capa ou ícone, e serve de referência de fidelidade da geração.

### Correção que apaga outro detalhe

Se você escrever o pedido só com o erro apontado, a nova geração perde zíper, gola ou costura.

1. Liste o que corrigir e o que deve ficar intacto.
2. Revise de novo o conjunto.

### Geometria misturada

Se você gerar a peça vestida com a foto da peça aberta como forma, a barra fica comprida, o corpo alarga e um detalhe que só existe aberto aparece.

1. Escolha a apresentação antes de gerar.
2. Tire a silhueta da foto no manequim e da peça aberta só a cor, o acabamento e a gola.

### Pessoa que vira outra

Se você priorizar o visual de catálogo, o rosto e o cabelo mudam e a foto parece outra pessoa.

1. Trate a identidade como restrição primária.
2. Reduza o enquadramento ou peça nova referência.

### Material deduzido da imagem

Se você nomear a peça pela imagem, uma renda vira crochê e a peça de outro produto da marca fica sem nome.

1. Leia nome e material no registro e no que a pessoa disse, de cada peça visível.
2. Sem o registro, pergunte antes de gerar e de gravar.

### Pessoa modelo sem características

Se você descrever só a peça, a comparação com a referência fica sem critério.

1. Descreva as características que o cadastro ou as referências mostram e que ela autorizou.
2. Sem fonte, pergunte.

### Detalhe inventado

Se você esconder uma falha de geração com um acabamento, um bolso ou um botão, a imagem promete o que a peça não tem.

1. Trate como falha de fidelidade.
2. Peça referência ou confirmação.

### Ferramenta de estúdio de imagem e vídeo

Se você supor o comportamento da ferramenta, perde créditos e arquivos.

1. Siga `references/geracao-com-ferramenta-de-imagem.md`.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### trate esta foto da calça no manequim preto

Aceitei o manequim preto, perguntei se o fechamento é zíper ou botão, alinhei cós e barras sem mudar a modelagem e gerei em PNG transparente. A revisão achou um resíduo preto no gancho, regenerei e salvei como `Precisa revisar` até a comparação humana.

## Casos-limite

- A foto vem sem anexo, só descrita: peça o anexo antes de gerar.
- A peça é transparente e a pessoa quer fundo preto: gere como teste e mantenha o fundo padrão.
- A ferramenta não preserva o rosto: enquadramento sem rosto ou nova referência, nunca identidade alterada.
- Não há ferramenta de imagem na sessão: procure antes nos MCPs conectados e no navegador da pessoa, uma por vez, e só então diga o que fazer à mão, sem simular o resultado nem trocar a geração por um recorte que não passa na revisão.
- O plano de uma ferramenta barra a geração depois de algumas peças: as outras seguem gerando, e só quando todas falharem diga quais peças ficaram sem foto, sem gerar só por texto.
- Faltam as características de fotografia da peça no produto: diga a limitação, recomende o campo e não crie propriedade.
- Duas ou mais combinações geram o mesmo produto: mostre as versões lado a lado, na ordem de `escolher-ferramentas-de-imagem`, com a ferramenta de cada uma, e só a escolhida avança.
- A peça aberta e a peça no manequim diferem num detalhe: o pedido diz qual foto governa esse detalhe.
- Falta no registro o material de uma peça, ou no cadastro uma característica da pessoa: pergunte antes de gerar e de gravar.
- A pessoa não confirma o bolso: não o inclua.

## Pegadinhas

- A foto amadora parece motivo para pedir nova foto. Só um trecho que impede a leitura fiel pede foto complementar.
- Uma imagem bonita parece pronta. Fidelidade e apresentação são avaliadas à parte.
- Um recorte limpo basta numa foto boa, e nas outras é matéria-prima da geração até passar na revisão do Passo 9.
- Um resultado fiel à primeira vista parece aprovado: contar botões, bolsos e aplicações em tamanho real acha o que a miniatura esconde.
- A falta da foto do produto sozinho parece pedir nova foto. Os recortes das fotos que já existem servem de referência.
- O material parece legível na imagem. Renda e crochê se confundem: o registro decide.
- Uma imagem gerada por IA não prova o produto real. Ela é referência até a validação.
- O fundo branco parece o padrão do e-commerce. Com `transparente`, o branco é só a versão do canal que não aceita transparência.

## Scripts disponíveis

- `crop_garment.py`: recorta a peça num JPEG novo e imprime a caixa e o método. Compila `crop_garment.swift`, num macOS.
- Em `.agents/scripts/`: `contact-sheet` (folha de comparação), `receive-files` (receptor local) e `google-flow` (Google Flow).

1. `python3 -I scripts/crop_garment.py "<foto>" --part lower --out "<recorte.jpg>"`.
2. `python3 .agents/scripts/contact-sheet/contact_sheet.py "<folha.jpg>" <fotos>`.
