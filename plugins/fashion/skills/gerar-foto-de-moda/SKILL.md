---
name: gerar-foto-de-moda
description: Cria uma imagem nova de uma peça ou look a partir de fotos reais, como o produto isolado, o lookbook ou o estilo de vida para a loja, preservando peça e identidade. Usada quando a foto pedida ainda não existe ou o produto só tem o álbum. NÃO serve para ajustar foto pronta nem para registrar ou publicar.
metadata:
  author: jimmyandrade
  version: "0.10.0"
  related:
    - gerar-imagem-com-ia
    - definir-tecido
    - tratar-foto-de-moda
    - cadastrar-foto-de-moda
    - cadastrar-midia-bruta
    - procurar-fotos-do-produto
    - escolher-ferramentas-de-imagem
    - escrever-link
  models:
    - revisao-de-foto-de-moda
---

# Gerar foto de moda

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Fonte dos tipos de fotografia de moda` aponta a lista dos tipos e das orientações de cada um. Vazia, pergunte e pare.
"Fonte dos tipos de fotografia de moda": ""
# `Tipos que não servem a um conjunto de peças` lista os tipos de apresentação inadequados para uma foto que combina duas ou mais peças vendidas juntas.
"Tipos que não servem a um conjunto de peças": "Packshot, produto isolado, manequim, flat lay"
# `Feedbacks até a aprovação` nomeia a propriedade da foto que guarda quantas rodadas de feedback ela precisou até ser aprovada. Vazia, procure no banco das fotos o equivalente antes de perguntar.
"Feedbacks até a aprovação": ""
# `Fundo do produto isolado`: `transparente` (PNG com alfa; branco só em canal sem alfa) ou `branco`.
"Fundo do produto isolado": "transparente"
# `Pessoa modelo gerada por IA`: `não` só usa rosto e corpo reais; `sim` os cria e o registra.
"Pessoa modelo gerada por IA": "não"
```

## Instruções

As habilidades do plugin `photos` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Exija a foto real da peça, do produto isolado ou de alguém usando. O anexo, a mídia bruta do produto e o álbum que a pessoa mandou ou que está ligado ao produto valem igual: leia os três antes de dizer que falta foto. Sem nenhum, siga `procurar-fotos-do-produto` e peça as fotos antes de devolver uma imagem. A foto amadora é matéria-prima, não a imagem final: não a reprove por fundo, luz, parede, enquadramento, simetria ou caimento no manequim, e não assuma que há estúdio, manequim ideal ou fotógrafo.

Antes de tratar ou gerar, confira que cada foto que entra no trabalho já está cadastrada como mídia bruta, ligada ao produto: a de origem e cada referência, inclusive a que vem do álbum de outro produto, como o detalhe de uma etiqueta. A que falta é cadastrada primeiro, por `cadastrar-midia-bruta`, e o tratamento só começa depois. A foto tratada aponta, na relação de origem, cada mídia bruta usada.

Com o álbum, proponha o conjunto que falta sem esperar o pedido, e rode com o sim para o custo:

- produto isolado, de frente e reto, e depois um por ângulo que o álbum mostra;
- lookbook, a pessoa modelo do álbum em fundo limpo, quando a roupa e os acessórios fazem sentido num estúdio;
- estilo de vida para a loja, a mesma pessoa num cenário de uso.

O tipo que o álbum já tem pronto segue `tratar-foto-de-moda`. A foto em que a pessoa já usa a peça no lugar de uso, como a sunga na praia, é o estilo de vida pronto: não a leve ao fundo de estúdio, onde a roupa de banho e os óculos escuros ficam estranhos. O ângulo que nenhuma foto mostra não se gera: diga qual falta.

Diga se a foto serve de referência e o que será corrigido. Peça uma foto complementar só do trecho que impede a leitura fiel da peça, com uma orientação simples e viável.

Quando o pedido é só mudar a proporção, o tamanho ou a posição de uma foto aprovada, não gere: siga `tratar-foto-de-moda`, que reenquadra por script, sem token de IA.

### Passo 2

Antes de gerar, analise as imagens e leia a peça: modelagem, cores, estampa, caimento, categoria, ocasião de uso e detalhes de construção. Preserve cor, estampa, textura, escala e posição como estão. O nome e o material de cada peça vêm do registro do produto e do que a pessoa disse, nunca só da imagem, onde renda parece crochê. Sem o material no registro, procure o tecido da peça por `definir-tecido`, mostre o candidato e peça a confirmação antes de gerar; sem candidato, pergunte. Não invente característica que não aparece na imagem nem foi dita.

Confirme o fechamento, se é botão, zíper, os dois ou outro aviamento, e não os confunda mesmo com a imagem pouco nítida. Na dúvida sobre fechamento, bolso, gola ou decote, pergunte se há bolso, quantos e onde, e se a gola é assimétrica. Enquanto não houver confirmação, não crie bolso nem simetria. O mesmo vale para etiqueta externa: confirme se a peça tem uma e onde, e o pedido só manda preservar a que foi confirmada.

Em cada ponto de reforço, como canto de bolso, passante e base da braguilha, amplie a foto real e diga se há travete, que é costura densa em linha, ou rebite, que é metal. A geração põe rebite em jeans por conta própria. O pedido nomeia o que a peça tem, com a cor da linha ou do metal, e a revisão confere cada ponto. Foto que não deixa ver: pergunte antes de gerar.

Separe o que é da peça do que é da foto. Amarrotado e dobra de quem guardou ou estendeu a peça não fazem parte do produto, e a geração os suaviza. Lavagem, desgaste, desbotado, plissado e textura do tecido são da peça e ficam. Na dúvida se uma marca é vinco de uso ou da foto, pergunte.

Antes de gerar, leia as características de fotografia da peça registradas nos comentários da página do produto e nas observações de fidelidade das fotos já avaliadas, e leve-as no pedido. O pedido ao modelo de imagem leva o material de cada peça como o registro o dá.

Leia também o feedback das gerações anteriores da mesma ferramenta e do mesmo tipo de peça, registrado nos comentários, e leve ao pedido o que a pessoa responsável pela criação já corrigiu, para a mesma falha não voltar.

Gere por `gerar-imagem-com-ia`: a ferramenta, o custo em créditos que a pessoa aprova antes, o pedido, o fundo transparente, as versões numeradas com link e o download.

A escolha é humana e vale a mais natural, não a mais nítida. Só a escolhida pode virar aprovada. Marque a escolhida como aprovada e cada versão não escolhida como reprovada, como `escolher-ferramentas-de-imagem` manda: o banco recalcula a nota e a taxa. Peça à pessoa responsável pela criação que explique a escolha e dê o feedback de cada geração, também das que ela não escolheu, e registre tudo como o modelo de saída manda.

Não troque uma geração que falhou por uma só de texto, que não preserva a peça.

### Passo 3

Numa foto que combina duas ou mais peças, pergunte o tipo de apresentação, lendo `Fonte dos tipos de fotografia de moda`, e não presuma. Um conjunto vendido junto não usa os `Tipos que não servem a um conjunto de peças`. Se a pessoa pedir um deles, explique e redirecione para o estilo de vida ou o editorial, que mostram todas as peças do conjunto.

Com `Pessoa modelo gerada por IA` em `não`, um tipo com pessoa modelo exige a foto de uma pessoa real fornecida: nunca gere nem entregue modelo humano fictício, e sem a pessoa ofereça o produto isolado, a composição das peças isoladas ou o manequim.

### Passo 4

Remover o manequim de uma peça com gola ou decote exige uma foto do acabamento interno da gola, em flat lay ou em outro arranjo simples. Salve-a como detalhe, com a função dela nas observações, e use-a na geração e na revisão. Sem a foto, não finalize nem aprove. Dispense-a só quando o acabamento já aparece em outra referência, registrando a justificativa.

A boa referência para recriar o produto isolado sem manequim são duas fotos juntas: a peça aberta sobre uma superfície, que mostra o interior da gola e o acabamento e cumpre esta exigência sem foto extra, e a mesma peça no manequim, de frente. Pé ou chão na borda da peça aberta saem na geração, e isso não é pessoa usando.

Sem foto do produto sozinho, recorte a peça de cada foto que a mostra pelo script de recorte de `tratar-foto-de-moda`, num arquivo novo, e refaça à mão o recorte errado que a folha de comparação mostrar. Os recortes vão à geração como referência, e o pedido diz que a foto do produto sozinho não existe e pede que a geração a crie a partir deles.

O recorte de um look pega pedaço de outra peça por cima, como a barra ou a etiqueta de uma camisa aberta. Antes de gerar, aponte cada detalhe que pode ser de outra peça e pergunte de qual é: resposta que não cita o detalhe não o confirma.

Escolha a apresentação, vestida ou peça aberta, antes de gerar, e não misture geometria. A silhueta e a proporção vêm da foto no manequim, e a peça aberta serve a cor, o acabamento e o interior da gola, porque ela alarga e alonga o corpo e a barra sai comprida demais. Uma peça de base que afunila não vira base quadrada. Um detalhe que só existe com a peça aberta ou dobrada, como uma faixa cruzada, não entra na versão vestida: vestida, a faixa fica amarrada como cinto ou pendurada.

O produto isolado sai de frente por padrão, mesmo que a melhor referência esteja de lado. Um detalhe da lateral aparece estreito na borda. Antes de repetir o detalhe no outro lado, ache no álbum uma foto que o mostre lá, inclusive a de outro look com a mesma peça; sem ela, pergunte.

Nunca entregue só o fundo removido sobre a mesma silhueta torta. Reconstrua a apresentação como uma produção de moda faria: alinhe cós, fechamento, barra, mangas e ombros, centralize e equilibre a peça, sem alterar comprimento, largura, modelagem, volume, assimetria real, bolso, fechamento ou textura. Na dúvida se um desvio é da peça ou da montagem, pergunte.

O pedido diz qual foto governa cada detalhe em que as duas diferem, como uma faixa amarrada no manequim e solta na peça aberta: “como na imagem 1” não basta.

### Passo 5

Em peça vazada ou transparente, publique o `Fundo do produto isolado`, conferido sobre claro. O fundo preto ou escuro é teste ou variação editorial: gere-o como teste, avalie se ele achata a renda ou esconde os vazados, e mantenha `Precisa revisar` até a comparação humana. Não troque a versão clara pela preta sem confirmação explícita, e guarde as duas quando a pessoa pediu comparar.

Registre nas observações qual fundo foi usado e os riscos visuais abertos.

### Passo 6

Com pessoa modelo, a identidade é a restrição primária, acima da estética de estúdio. Não mude rosto, cabelo, barba, maquiagem, acessórios, tatuagem, marca corporal nem proporção reconhecível, e não embeleze, afine, simetrize nem rejuvenesça.

Descreva no pedido e nas observações de fidelidade as características do rosto e do corpo que o cadastro da pessoa ou as referências mostram e que ela autorizou, como cabelo, barba, acessórios e marcas visíveis. Sem fonte, pergunte, e não invente. A foto de rosto serve à identidade, a de corpo à pose e ao caimento, a de produto à fidelidade da peça e a de ambiente ao contexto, sem criar uma pessoa híbrida.

O cenário novo é genérico: nunca um lugar reconhecível ou um evento em que a pessoa não esteve. Em roupa de banho ou íntima, a pessoa modelo é adulta, a pose e o enquadramento são de catálogo, sem erotizar, e a peça cobre o que cobre na foto real.

Se a ferramenta não preservar o rosto, reduza a ambição: ambiente original, enquadramento de torso, rosto parcial ou nova foto de frente. Ajuste de cabelo só com o aviso e o sim da pessoa, sutil, com fios da mesma cor, densidade e textura, sem peruca nem mudar o rosto.

### Passo 7

Preserve o ambiente original da foto com pessoa. Melhore nitidez, luz, cor, composição e limpeza, e troque o cenário só quando a pessoa pedir, quando ele impedir a leitura fiel ou quando o tipo exigir, registrando o motivo. "Corrigir", "tratar" ou "fazer estilo de vida" mantém o ambiente por padrão.

No conjunto de peças, todas as peças vendidas ficam claras na imagem, cada uma nomeada com o material do registro, inclusive a de outro produto da marca por baixo ou por cima. Peça que o registro não identifica: pergunte antes de gravar. Outras peças da marca e objetos de cena autênticos podem ficar, e só saem a pedido ou por ambiguidade comercial que os metadados não resolvem. Sem referência suficiente para todas as peças, peça fotos complementares. Uma tentativa anterior no tipo inadequado é reprovada.

### Passo 8

Com duas versões ou mais, mostre a cartela que `gerar-imagem-com-ia` manda, com o identificador em cada imagem e sempre com a foto real da peça na primeira coluna. As linhas de detalhe trazem fechamento, bolsos, cantos de bolso, aviamentos, barra e etiqueta, e a resposta diz a diferença entre as versões e qual delas a peça real confirma.

Leia o modelo de saída `revisao-de-foto-de-moda` quando for gerar a saída. Revise por ele antes de salvar como aprovada e registre por ele, com o sim da pessoa ao que ele pede.

## Problemas comuns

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
2. Sem o registro, procure o tecido por `definir-tecido` e confirme o candidato antes de gerar e de gravar.

### Pessoa modelo sem características

Se você descrever só a peça, a comparação com a referência fica sem critério.

1. Descreva as características que o cadastro ou as referências mostram e que ela autorizou.
2. Sem fonte, pergunte.

### Detalhe inventado

Se você esconder uma falha de geração com um acabamento, um bolso ou um botão, a imagem promete o que a peça não tem.

1. Trate como falha de fidelidade.
2. Peça referência ou confirmação.

### Versões mostradas em separado

Se você mandar uma versão só, ou cada uma num link, a pessoa aprova uma sem saber o que muda na outra, e um rebite que a peça não tem passa sem ninguém ver.

1. Monte a cartela com a foto real e todas as versões.
2. Compare cada detalhe ampliado com a foto real antes de escrever a diferença.
3. Diferença já registrada que a cartela desmente: corrija as observações de fidelidade, com o motivo.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### recrie o produto isolado deste colete a partir da peça aberta e do manequim

Usei as duas fotos como referência, disse no pedido qual governa a faixa, gerei por `gerar-imagem-com-ia`, revisei botões e bolsos em tamanho real e deixei `Precisa revisar` até a comparação humana.

## Casos-limite

- A foto vem só descrita, sem anexo, mídia bruta nem álbum: peça-a antes de gerar.
- O álbum só tem cópia reduzida no cadastro: use o original do álbum na geração e diga quando ele não abriu.
- A peça é transparente e a pessoa quer fundo preto: gere como teste e mantenha o padrão.
- A ferramenta não preserva o rosto: enquadramento sem rosto ou nova referência, nunca identidade alterada.
- Faltam as características de fotografia da peça no produto: diga a limitação, recomende o campo e não crie propriedade.
- A peça aberta e a peça no manequim diferem num detalhe: o pedido diz qual foto governa esse detalhe.
- A pessoa não confirma o bolso: não o inclua.

## Pegadinhas

- Uma referência emprestada de outro álbum, como o detalhe de uma etiqueta, parece só um apoio. Ela também é mídia bruta: sem o cadastro, a foto tratada fica sem a origem inteira.
- A falta da foto do produto sozinho parece pedir nova foto. Os recortes das fotos que já existem servem de referência.
- Uma imagem gerada por IA não prova o produto real. Ela é referência até a validação.
- Um resultado fiel à primeira vista parece aprovado: contar botões, bolsos e aplicações em tamanho real acha o que a miniatura esconde.
- O texto de uma etiqueta ou de um bordado com letras parece certo na miniatura. A geração troca letras: leia-o em tamanho real contra a foto original, e o texto trocado reprova a versão.
- Uma letra irregular na etiqueta parece erro da geração. A etiqueta real pode ser bordada à máquina, com letra torta: o que reprova é um sinal que a peça não tem, como um ponto ou uma exclamação, e a foto de detalhe da etiqueta decide.
- Pedir o traço exato de uma etiqueta parece questão de insistir. Na foto da peça inteira ela ocupa poucas dezenas de pixels, e a geração devolve letras regulares: diga o limite à pessoa em vez de repetir a edição.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
