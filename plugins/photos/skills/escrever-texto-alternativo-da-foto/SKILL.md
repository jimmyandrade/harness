---
name: escrever-texto-alternativo-da-foto
description: Escreve, confere e grava o texto alternativo de uma foto, de um slide ou de um vídeo, com o que o registro confirma, e mostra cada texto inteiro antes do sim. Usada quando uma imagem está sem texto alternativo ou ele precisa de revisão, mesmo sem dizer acessibilidade. NÃO serve para classificar a foto, escrever a legenda nem preencher o campo na rede social.
compatibility: O rascunho local precisa de Python e de um macOS 27 ou superior com swiftc.
metadata:
  author: jimmyandrade
  version: "0.1.8"
  related:
    - escrever-texto-de-produto
    - escrever-link
    - definir-grafia
    - definir-item-de-guarda-roupa
---

# Escrever texto alternativo da foto

## Parâmetros de configuração

Esta habilidade não tem parâmetros.

## Instruções

As habilidades dos plugins `retail` e `voice` citadas aqui só existem com eles instalados. Sem o `retail`, o material entra sem o nome comercial. Sem o `voice`, o link leva o título do item e o endereço lido da fonte.

### Passo 1

Toda imagem que o público vê tem texto alternativo: a foto, cada slide de um post, o vídeo e a imagem única. Uma imagem sem ele recebe uma proposta, sem esperar o pedido.

Abra a imagem antes de escrever. O texto descreve só aquela imagem e os elementos visíveis nela. Nome de arquivo, título e texto alternativo legado não bastam.

### Passo 2

Cada peça ou produto visível é nomeado com o nome, o material e a cor do registro, inclusive o de outro produto da marca por baixo ou por cima. O material e a cor nunca vêm só da imagem: renda não vira crochê, e a luz da foto engana a cor.

É texto público: o material entra sem o nome comercial, como `escrever-texto-de-produto` manda.

Com pessoa modelo, o texto descreve as características do rosto e do corpo que o cadastro da pessoa ou as referências mostram e que ela autorizou, como cabelo, barba, acessórios e marcas visíveis.

A roupa ou o acessório de outra marca que a pessoa usa é descrito pelo tipo, pela cor e pela forma que o guarda-roupa dela guarda, lido por `definir-item-de-guarda-roupa`, do plugin `fashion`, sem o nome da outra marca. Sem o plugin ou sem o item no guarda-roupa, pergunte.

Peça que o registro não identifica, material que falta ou característica sem fonte: pergunte antes de gravar, com a imagem junto, em vez de chutar. Vale também num lote.

O termo de ofício vem depois das palavras comuns, como “a faixa da cintura (cós)”.

A forma de uma peça, como o decote, não se deduz de um ângulo só: de lado, um decote redondo parece em V. Sem o registro ou outra imagem que a confirme, pergunte.

O lado da peça que aparece vai como substantivo, como "frente da camisa" ou "costas da camisa". A posição da câmera vai à parte, como "vista de cima". "De frente" e "de costas" não dizem o lado num texto que também diz a posição da câmera: "fotografada de cima, de frente" soa como duas posições de câmera.

### Passo 3

Na imagem de um post, conte a ideia do post, não só a cena. Se a foto brinca com um ponto de vista, como o do objeto para onde a pessoa olha, o texto põe quem lê nesse lugar, e a piada continua fazendo sentido para quem não vê.

O nome de uma marca que aparece na imagem, numa etiqueta ou numa estampa, é escrito com a grafia do cadastro, como `definir-grafia` manda, mesmo quando a imagem o mostra noutra caixa. O texto diz como ele aparece, como "em letras maiúsculas".

Um lugar, um monumento, um objeto ou uma pessoa que a imagem mostra desenhado, pintado, esculpido ou estampado é dito como representação, com o suporte dela, como "um mural com uma representação artística do obelisco da praça". O nome sozinho faz quem ouve entender que a coisa em si está na cena.

Traga o texto escrito na arte. Num vídeo, diga que é vídeo, se tem som e o que se move.

### Passo 4

Numa sessão local num macOS 27 ou superior, gere o rascunho com o script de rascunho local, que usa a leitura do Vision e o modelo do Foundation Models com a imagem anexada. Dê como contexto a peça com o material do registro, o tipo, o ângulo e, com pessoa, as características dela.

Fora disso, ou quando o script diz que o rascunho local não está disponível, escreva a proposta a partir da imagem aberta e diga isso.

O rascunho local é ponto de partida: confira cada afirmação dele contra a imagem aberta e contra o registro, e corrija antes de mostrar, em especial o material das peças e as características da pessoa.

### Passo 5

Mostre cada texto alternativo inteiro no corpo da resposta, em texto corrido, sem negrito nem link dentro dele, para a pessoa poder ouvi-lo. O link do registro vem ao lado, como `escrever-link` manda. Link, arquivo, resumo ou quadro não deixam a pessoa ler o que vai confirmar.

Diga o que no texto veio só da imagem, e não do registro, para a pessoa conferir antes do sim.

Quando a resposta aponta um problema entre o texto e a imagem, ou algo visto de passagem numa imagem, ela leva a imagem junto, sem esperar o pedido. A imagem sozinha não mostra o que ajustar: ao lado de cada imagem vão o status dela no registro, como aprovada, reprovada ou por revisar, o que precisa de ajuste, o texto de hoje inteiro e a sugestão inteira.

Monte isso numa cartela numerada, com o nome de cada registro, pelo script da cartela, e envie-a pela ferramenta de envio de arquivo da sessão. Sem sugestão pronta, como quando falta uma decisão da pessoa, a cartela diz isso no lugar dela. A sugestão da cartela ainda não foi gravada: o sim vem depois.

Numa imagem gerada que ainda não foi aprovada, compare a forma de cada peça, como a gola, com a mídia original antes de sugerir o texto. A diferença é erro da imagem: mostre a imagem ao lado da original, diga isso à pessoa e não escreva a forma errada no texto.

Grave só o texto mostrado, depois do sim, no campo de texto alternativo do registro da imagem. O que mudar depois volta à pessoa. Num lote, mostre todos na mesma resposta e peça um sim só.

Quando a peça é renomeada ou o material dela muda no registro, revise o texto alternativo de todas as imagens dela.

### Passo 6

Valide antes de responder. Corrija e repita até passar.

- [ ] A imagem foi aberta, ou a limitação foi dita.
- [ ] Cada peça visível tem o nome, o material e a cor do registro, sem nome comercial.
- [ ] Com pessoa, só entram as características autorizadas, e o item de outra marca vai sem o nome da marca.
- [ ] O nome de marca visível na imagem está na grafia do cadastro, com o jeito como aparece.
- [ ] O que aparece desenhado, pintado, esculpido ou estampado está dito como representação, e não como a coisa em si.
- [ ] O lado da peça é um substantivo, e a posição da câmera vem à parte.
- [ ] Na imagem de um post, o texto faz sentido lido sem a imagem.
- [ ] Cada problema apontado numa imagem foi numa cartela com a imagem, o status dela, o texto de hoje e a sugestão.
- [ ] A forma das peças de uma imagem gerada sem aprovação foi comparada com a mídia original.
- [ ] Cada texto apareceu inteiro na resposta, com o link do registro, e nenhum foi gravado antes do sim.

## Problemas comuns

### Rascunho local gravado sem conferir

Se você gravar o texto que o modelo local devolveu, a foto fica com manga, cor ou material que a imagem não mostra.

1. Abra a imagem e confira cada afirmação do rascunho.
2. Corrija o que a imagem contradiz, troque "peça" pelo nome da peça e o material que o modelo deduziu pelo do registro.
3. Mostre a proposta inteira na resposta e grave só com o sim da pessoa.

### Material ou característica chutados

Se você nomear a peça pela imagem ou descrever a pessoa sem fonte, uma renda vira crochê e o cabelo sai inventado.

1. Leia nome e material no registro e as características no cadastro da pessoa.
2. Sem fonte, pergunte antes de gravar.

### Texto alternativo que só descreve

Se você escrever só "pessoa de casaco laranja olha para a câmera", quem usa leitor de tela perde a piada do slide.

1. Escreva o que a cena quer dizer dentro da ideia do post.
2. Leia o texto sem a imagem: a brincadeira precisa fazer sentido sozinha.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### proponha o texto alternativo das fotos que ficaram sem

Gerei um rascunho de cada foto no próprio computador. O rascunho do boné dizia "manga curta", e a imagem mostrava só o boné e a camiseta: corrigi. Mostrei cada texto inteiro na resposta, com o link do registro, e não gravei nenhum antes do sim.

### escreve os textos sem o nome do tecido do acabamento

O registro não tinha o tecido do acabamento interno. Escrevi os textos com "acabamento interno de estampa geométrica", disse quais trechos vinham só da imagem e, quando a pessoa informou o tecido, mostrei de novo os textos que mudaram antes de gravar.

## Casos-limite

- A sessão não é local, o macOS é anterior ao 27, ou o modelo local não está disponível ou recusa a imagem: não rode nem conserte o script, escreva a proposta a partir da imagem aberta e diga que não houve rascunho local.
- Falta no registro uma peça visível, o material ou a cor dela, ou no cadastro uma característica da pessoa: pergunte antes de gravar, também num lote.
- A pessoa pede o texto sem um dado que falta: escreva sem ele, diga o que ficou de fora e acrescente quando o dado chegar, mostrando de novo.
- A imagem mostra uma forma que o registro diz de outro jeito, como o decote: escreva a do registro, diga a diferença à pessoa e pergunte qual vale.
- O registro não tem campo de texto alternativo: não grave em outro lugar, diga que o campo falta e espere a pessoa.
- O texto aprovado muda depois do sim: mostre o texto novo inteiro e peça o sim de novo.

## Pegadinhas

- O rascunho do modelo local parece descrever a foto. Ele chama a peça de "peça", inventa manga, deduz material e troca o enquadramento, e só a imagem aberta e o registro decidem.
- O rascunho local parece separar a peça do que aparece por dentro dela. Ele dá à peça a estampa do forro ou do acabamento que se vê pelo decote.
- "De frente" parece dizer o lado da peça. Ao lado de "de cima", quem ouve entende a posição da câmera duas vezes.
- A marca numa etiqueta parece pedir a cópia do que se lê. Em maiúsculas na peça, ela segue na grafia do cadastro, e o texto diz que aparece em maiúsculas.
- O nome de um monumento num mural parece descrever o mural. Sem "representação de", quem ouve entende que o monumento está atrás da pessoa.
- O material parece legível na imagem. Renda e crochê se confundem: o registro decide.
- O rascunho local falha em silêncio num sandbox e devolve rótulos vazios: rode o script fora dele.
- O filtro do modelo local às vezes recusa uma foto de roupa comum: siga pela imagem aberta.
- O problema descrito em palavras parece bastar, e a cartela só de imagens também. Sem a imagem, o status, o texto de hoje e a sugestão lado a lado, a pessoa não vê o que muda nem se a imagem ainda vale.
- A imagem gerada parece mostrar a peça como ela é. A gola, a manga ou o fecho podem ter saído diferentes da peça, e só a mídia original mostra.
- O sim a um conjunto de textos parece confirmar cada detalhe. O trecho que veio só da imagem continua sem fonte: diga qual é.

## Scripts disponíveis

- `draft_alt_text.py` imprime em JSON os rótulos do Vision, o número de pessoas e o rascunho do texto alternativo de uma foto. Só roda numa sessão local num macOS 27 ou superior, com `swiftc`.
- `draft_alt_text.swift` é compilado por `draft_alt_text.py`. Não rode este arquivo direto.
- `comparison_sheet.py` grava uma página com cada imagem ao lado do que precisa de ajuste, do texto de hoje e da sugestão. As imagens vão dentro da página, que abre sem outro arquivo.

1. Para o rascunho, numa sessão local num macOS 27 ou superior, com o repositório: `python3 -I scripts/draft_alt_text.py "<imagem>" "<peça, tipo e ângulo do registro>"`, fora do sandbox.
2. A primeira execução compila com `swiftc` e guarda o binário. Não usa rede. As seguintes usam o cache.
3. Quando o script responde `local draft unavailable`, e em qualquer ambiente sem terminal, não há rascunho local: o passo segue pela imagem aberta.
4. Para a cartela: `python3 -I scripts/comparison_sheet.py "<itens.json>" "<cartela.html>"`. O JSON é uma lista, e cada item tem `image`, `title`, `current`, `suggestion` e `problem`, e pode ter `status`. Converta antes para JPEG ou PNG a imagem que o navegador não abre, como HEIC.
