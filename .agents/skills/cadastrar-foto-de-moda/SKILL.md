---
name: cadastrar-foto-de-moda
description: Registra e classifica cada foto de moda, com tipo, ângulo, cena, vínculos, nome do arquivo, texto alternativo, status e histórico. Usada quando uma foto de peça ou look chega, é migrada, revisada ou aprovada, mesmo sem dizer registro. NÃO serve para tratar ou recriar a imagem nem para publicar a foto.
compatibility: A leitura local da foto e o rascunho do texto alternativo precisam de Python e de um macOS com swiftc, o rascunho a partir do macOS 27. O envio ao Notion precisa da linha de comando `ntn`.
metadata:
  author: jimmyandrade
  version: "0.6.6"
  aliases:
    - definir-foto-de-moda
  related:
    - tratar-foto-de-moda
    - definir-pessoa
    - escrever-link
    - evoluir-habilidade
---

# Cadastrar foto de moda

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Fonte dos tipos de fotografia de moda` aponta a lista dos tipos e das orientações de cada um. Vazia, pergunte e pare.
"Fonte dos tipos de fotografia de moda": ""
# `Status da foto` lista os estágios, do primeiro ao último. A foto só passa dos três primeiros depois da validação visual.
"Status da foto": "Original anexada, Precisa gerar, Precisa revisar, Aprovada, Publicada"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

A lista de fotos de moda do mapeamento de dados é a fonte da verdade das fotos originais, das tratadas, dos nomes de arquivo, dos textos alternativos, do status e das observações de fidelidade. Sem ela, pergunte e pare. Não use a lista de outro workspace.

Salve cada foto original na hora, quando a peça ou o look puder ser identificado com segurança. Não guarde na memória da conversa se a foto era de frente, costas ou detalhe. Se a peça, o look, o ângulo ou o tipo não estiverem seguros, pergunte antes de gravar.

Toda pergunta sobre o que uma foto mostra, como a origem, quem aparece, qual peça é ou se foi gerada por IA, leva a foto junto: envie o arquivo, ou uma folha de contato com os nomes na ordem, pela ferramenta de envio de arquivo da sessão, na mesma resposta da pergunta. Sem a foto, a pessoa não tem como responder olhando e pede que você a mande.

Quando outro trabalho precisa das fotos de um produto, como um material para um terceiro, procure antes na lista de fotos de moda e nos campos de foto do produto, tratada e bruta. Se estão vazios, diga na hora que o produto não tem foto no cadastro e qual é a fonte provável, como o álbum da marca num serviço de fotos, e peça à pessoa o link do álbum ou os arquivos. Não tente abrir um serviço que a sessão não tem conector para acessar, e não comece o material sem foto nem invente uma.

Quando o produto tem um álbum de fotos, seja o link no registro do produto ou um link que a pessoa passa, grave o link no campo do álbum do produto e confira o álbum contra as mídias brutas do produto, sem esperar o material pedir. Liste as fotos do álbum e as mídias brutas já cadastradas do produto, e compare por nome de arquivo ou por conteúdo, sem baixar o que já existe.

Diga à pessoa quantas fotos o álbum tem, quantas já têm equivalente nas mídias brutas e quais faltam, pelo nome do arquivo. Cadastre a que falta como mídia bruta, ligada ao produto, só depois do sim da pessoa para baixar os arquivos, que diz o nome, a origem e o tamanho de cada um.

Esse sim autoriza o lote inteiro: nesta mesma execução, preencha de cada mídia o tipo, o ângulo e o texto alternativo, a partir da leitura visual do arquivo, e grave tudo com o cadastro. Nenhum dos três fica em branco como pendência nem volta à pessoa como pergunta. Sem conector para o álbum na sessão, peça o link ou os arquivos, em vez de tentar acessar o serviço.

Para enviar o arquivo ao Notion e criar a página da mídia, use o envio por script, com o corpo da página montado com os nomes do mapeamento de dados do projeto. Foto bruta nunca vai para o campo da foto tratada.

Quando a página do álbum não permite contar as fotos sem rolar, peça a contagem à pessoa ou conte rolando a página, e diga que a contagem pode estar incompleta.

### Passo 2

Leia cada arquivo com a leitura por script, que devolve a orientação, a data, o tamanho como a pessoa vê e a leitura do Vision, e gera uma miniatura já na orientação certa. Num lote, abra as miniaturas numeradas em vez dos originais, para não confundir foto girada com foto deitada. Abra e analise cada arquivo antes de responder ou gravar tipo, ângulo, cena, nome, texto alternativo ou observações. Nome de arquivo, título, fórmula, propriedade legada e classificação anterior não bastam. A leitura visual vence o metadado herdado, e a inconsistência vai para a pessoa antes de aprovar.

Sem conseguir abrir um arquivo, diga isso, não afirme com certeza e deixe o status em `Precisa revisar`.

### Passo 3

Leia os tipos de `Fonte dos tipos de fotografia de moda` e classifique cada imagem. Pessoa, corpo, rosto, mão, braço, tatuagem ou alguém segurando a peça nunca é produto isolado: use o tipo com pessoa. Peça dobrada ou empilhada recebe o ângulo `Dobrado`, sem trocar o tipo, e `dobrado` entra no nome do arquivo. Peça aberta sobre uma superfície com pés ou pernas na borda do quadro continua produto isolado, nunca pessoa usando. Perfil esquerdo ou direito segue o lado de quem veste a peça, e o lado entra nas observações.

Tipo, ângulo, nome do arquivo e texto alternativo descrevem a mesma imagem e a mesma finalidade. Confira os quatro juntos antes de concluir.

### Passo 4

Cada registro é uma cena ou finalidade. Reúna as originais só quando têm a mesma peça, a mesma pessoa modelo, a mesma cena e a mesma finalidade, e separe por ambiente interno ou externo, por teste ou ajuste, por look completo e por peça isolada. Várias originais da mesma pessoa com a mesma peça na mesma cena ficam num registro só.

Prancha, board, mockup e imagem conceitual entram como referência, nunca como foto final. Não crie registro só com nome de arquivo ou texto alternativo legado: o registro existe quando há ao menos uma imagem, ou quando a pessoa pede um pendente.

### Passo 5

Nenhuma imagem útil se perde. Antes de tirar uma imagem de um registro errado, salve-a em outro registro adequado. Pergunte antes de apagar qualquer arquivo.

Numa migração de campos legados de peça ou look, trate cada arquivo como imagem individual. Um campo chamado "pronto para publicar" pode conter editorial, flat lay ou look, e a imagem decide, não o nome do campo. Se a mesma foto já existe, vincule a que existe. Sem capacidade de validar visualmente, migre separando por nome e indício de cena, com `Precisa revisar`.

### Passo 6

Preencha a peça quando há uma peça principal, e o look quando a imagem é uma combinação cadastrada. Uma foto pode ter os dois, só a peça ou só o look. Não force um nem outro. Foto de look sai no registro de foto de moda, e os campos de arquivo do cadastro do look não recebem foto nova.

Com pessoa modelo identificável, a pessoa vem da lista de pessoas, nunca de um usuário do espaço de trabalho. Sem a pessoa vinculada, não aprove nem publique: pergunte qual cadastro é.

Foto com pessoa modelo, original ou gerada a partir dela, só é aprovada ou publicada com a autorização de uso de imagem por escrito registrada no cadastro da pessoa. Sem o registro, a foto fica em `Precisa revisar`, as observações dizem que falta a autorização e a resposta pergunta se ela existe.

Antes de acionar o jurídico, garanta que a pessoa está cadastrada e canônica na lista de pessoas, seguindo `definir-pessoa`, e confira o histórico de conversa com ela no Instagram e no WhatsApp, se a sessão alcança, atrás de uma autorização já dada. Mensagem de conversa não substitui o termo assinado: registre o que achou e siga.

Sem autorização, acione o agente de assessoria jurídica para verificar se já existe contrato de cessão de imagem com a pessoa e, se não existir, elaborar a minuta e o rascunho da mensagem que explica a intenção de uso. O envio à pessoa só sai com o sim de quem opera, e a foto não é usada enquanto a pessoa não assinar.

Antes de dizer que a foto foi salva, confira as relações dos dois lados: a foto aponta a peça e o look, e a peça e o look apontam a foto.

### Passo 7

O título do registro é o nome do arquivo, sem extensão, em minúsculas, sem acento e com hífens, como `jaqueta-vestido-detalhe-close`. Normalize a sugestão de título antes de usá-la e corrija na hora um título em formato humano, sem esperar o pedido. Sem certeza, grave um nome provisório e `Precisa revisar`.

O texto alternativo descreve só aquela imagem e os elementos visíveis nela. Quando a peça é renomeada, revise o nome do arquivo, o texto alternativo e as observações de todas as fotos dela, sem mexer nos arquivos. Antes de aprovar, o título não tem extensão, maiúscula, acento, espaço nem pontuação decorativa.

Uma foto sem texto alternativo recebe uma proposta, sem esperar o pedido. Numa sessão local num macOS 27 ou superior, gere o rascunho com o script de rascunho local, que usa a leitura do Vision e o modelo do Foundation Models com a imagem anexada, e dê a peça, o tipo e o ângulo do registro como contexto. Fora disso, ou quando o script diz que o rascunho local não está disponível, escreva a proposta a partir da imagem aberta e diga isso.

O rascunho local é ponto de partida: confira cada afirmação dele contra a imagem aberta e corrija antes de mostrar. Mostre a proposta ao lado do link do registro e só grave o texto com o sim da pessoa. Numa mídia bruta cadastrada de um álbum, o sim ao cadastro, ou ao texto de uma foto do lote, autoriza o lote todo: grave o texto de cada uma sem perguntar de novo.

### Passo 8

Foto original não vai para o campo da foto tratada só para preenchê-lo. Sem imagem final diferente das originais, a tratada fica vazia e o status é `Precisa gerar` ou `Precisa revisar`. Original e tratada com os mesmos arquivos é inconsistência: limpe a tratada e registre que falta a imagem final.

O status reflete o estágio real. `Aprovada` e `Publicada` só depois da validação visual, da comparação com as originais e da pessoa modelo vinculada, quando há pessoa. Imagem gerada por IA é referência conceitual: registre isso nas observações e não a aprove só por estar bonita. Na dúvida entre referência e foto tratada, escolha referência.

Recortar o fundo não gera a imagem: a foto só recortada continua original e segue como mídia bruta. A origem de cada imagem vem da pessoa ou do registro, nunca do aspecto: pergunte, com a foto anexada, e só então chame de gerada. A avaliação de fidelidade que a pessoa dá de uma imagem, como o tecido, a luz e a peça, vai em comentário do registro, mesmo quando a imagem foi gerada antes e ficou sem retorno.

### Passo 9

O histórico de cada tentativa fica nos comentários do registro, não no corpo da página nem nas observações. Leia os comentários antes de agir. Cada comentário diz a data, o objetivo, as referências, o resultado da revisão, as falhas e a decisão, em linguagem que a equipe entende. Tentativa reprovada também entra, dizendo que não se aprova nem se publica. Uma decisão do produto todo vai também num comentário resumido na peça.

As observações de fidelidade guardam só o estado atual: riscos abertos, referências vigentes e o que validar na próxima versão. Cronologia achada ali vai para os comentários.

### Passo 10

Valide antes de responder. Corrija e repita até passar.

- [ ] Cada imagem foi aberta e analisada, ou a limitação foi dita.
- [ ] Tipo, ângulo, nome do arquivo e texto alternativo descrevem a mesma imagem.
- [ ] Cada foto sem texto alternativo tem uma proposta conferida contra a imagem, ainda não gravada sem o sim. Numa mídia bruta de um álbum com o cadastro autorizado, o texto já está gravado, junto com o tipo e o ângulo.
- [ ] Cada registro tem uma cena e uma finalidade, e nenhuma imagem útil foi apagada.
- [ ] Os vínculos da peça, do look e da pessoa modelo existem dos dois lados.
- [ ] A tratada não repete as originais, e o status vale o estágio real.
- [ ] O histórico está nos comentários.
- [ ] O produto com álbum tem o link gravado, e a resposta diz quantas fotos o álbum tem, quantas têm equivalente nas mídias brutas e quais faltam.
- [ ] Cada registro que a resposta cita, inclusive os de um lote, leva o link da página, como `escrever-link` manda.

### Passo 11

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`. O tratamento e a recriação da imagem seguem `tratar-foto-de-moda`.

## Problemas comuns

### Classificação pelo nome do arquivo

Se você classificar pelo nome, pelo título ou pelo campo de origem, uma foto com pessoa fica como produto isolado.

1. Abra a imagem.
2. Corrija o metadado que a imagem contradiz e registre a correção.

### Lote tratado como uma cena

Se você salvar várias imagens de um campo legado num registro só, cenas diferentes se misturam e viram referência de geração.

1. Classifique cada arquivo.
2. Separe por cena e finalidade, salvando antes de remover.

### Original copiada como tratada

Se você preencher a foto tratada com as originais, o registro parece pronto e não tem imagem final.

1. Deixe a tratada vazia.
2. Mantenha `Precisa gerar` ou `Precisa revisar`.

### Histórico no campo de observações

Se você escrever a cronologia nas observações, o estado atual se perde no diário.

1. Mova a cronologia para os comentários.
2. Deixe nas observações só o estado atual.

### Rascunho local gravado sem conferir

Se você gravar o texto alternativo que o modelo local devolveu, a foto fica com manga, cor ou enquadramento que a imagem não mostra.

1. Abra a imagem e confira cada afirmação do rascunho.
2. Corrija o que a imagem contradiz e troque "peça" pelo nome da peça.
3. Mostre a proposta e grave só com o sim da pessoa.

### Foto procurada só depois do material

Se você começar um material com fotos de produto sem olhar os campos de foto do cadastro, a falta só aparece no meio do trabalho.

1. Confira a lista de fotos de moda e os campos de foto do produto antes de começar.
2. Com os campos vazios, diga a fonte provável e peça o link do álbum ou os arquivos.
3. Não tente acessar um serviço sem conector.

### Mídia bruta cadastrada em branco

Se você cadastrar as mídias de um álbum sem tipo, ângulo e texto alternativo, a pessoa recebe um lote para preencher à mão.

1. Leia cada arquivo pela miniatura na orientação certa.
2. Preencha os três na mesma execução, porque o sim do cadastro vale para o lote.
3. Peça só o que a imagem não mostra, como uma peça ou uma pessoa que você não consegue identificar, e mande a foto com a pergunta.

### Álbum do produto sem equivalente no cadastro

Se você confiar que o produto tem as fotos porque existe um álbum, o cadastro fica sem mídia bruta e a falta só aparece no meio de outro trabalho.

1. Grave o link do álbum no campo do álbum do produto.
2. Compare as fotos do álbum com as mídias brutas do produto e diga quantas faltam, pelo nome do arquivo.
3. Cadastre as que faltam só depois do sim para baixar os arquivos, e nunca no campo da tratada.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### salve estas 3 fotos da jaqueta, uma é de pessoa usando em casa e duas são da peça sozinha

Abri as três. Criei dois registros: um da peça isolada com as duas originais e outro com pessoa usando, vinculado à pessoa do cadastro. Os nomes saíram como `jaqueta-frente` e `jaqueta-pessoa-usando-interno`, a tratada ficou vazia e o status ficou `Precisa gerar`.

### proponha o texto alternativo das fotos que ficaram sem

Gerei um rascunho de cada foto no próprio computador, com a peça, o tipo e o ângulo do registro como contexto. O rascunho do boné dizia "manga curta", e a imagem mostrava só o boné e a camiseta: corrigi. Mostrei cada proposta com o link do registro e não gravei nenhuma antes do sim.

### o colete X tem um álbum de fotos, mas o registro não tem mídia bruta

Gravei o link do álbum no registro do colete X. O álbum tem 12 fotos, 0 têm equivalente nas mídias brutas, e faltam as 12, de `colete-x-frente-01` a `colete-x-detalhe-12`. Para cadastrá-las como mídia bruta do colete preciso baixar os 12 arquivos do álbum, e peço o seu sim com o nome, a origem e o tamanho de cada um. A foto tratada ficou vazia.

## Casos-limite

- Um material precisa de fotos de produtos e os campos de foto estão vazios: diga a fonte provável, peça o link do álbum ou os arquivos e não acesse um serviço sem conector.
- O produto tem um álbum e nenhuma mídia bruta cadastrada, ou só parte: grave o link do álbum, diga quantas fotos faltam pelo nome do arquivo e cadastre só depois do sim para baixar.
- A página do álbum não deixa contar as fotos sem rolar: peça a contagem ou conte rolando, e diga que ela pode estar incompleta.
- A foto mostra uma pessoa e a pessoa não está no cadastro: não crie nem vincule em silêncio, pergunte com a foto anexada.
- O arquivo não abre: diga, não confirme o ângulo e deixe `Precisa revisar`.
- A sessão não é local, o macOS é anterior ao 27, ou o modelo local não está disponível ou recusa a imagem: não rode nem conserte o script, escreva a proposta a partir da imagem aberta e diga que não houve rascunho local.
- A foto de pessoa modelo não tem autorização de uso de imagem por escrito no cadastro: não aprove nem publique, diga que falta e acione o agente de assessoria jurídica.
- A foto mistura peça dobrada e aberta: dois registros.
- A pessoa quer separar por ângulo dentro da mesma cena: separe, porque ela pediu.
- Existe campo de arquivo no look com foto antiga: avise que a fonte é o registro de foto, migre e pergunte antes de limpar.

## Pegadinhas

- Uma consulta à lista de fotos que devolve erro não é motivo para parar. Leia a mensagem, sem filtrá-la como JSON: o id do mapeamento costuma ser de fonte de dados e a rota de banco responde 404. Tente a rota de fonte de dados e só então diga que não alcançou a lista.
- A relação espelhada nem sempre se atualiza sozinha. Confira a peça e o look, e atualize à mão quando faltar.
- Um registro com a mesma pessoa e cenas diferentes parece uma coisa só. Cena e finalidade decidem, não a pessoa.
- A sugestão de título é leitura humana. Ela tem maiúscula, acento e travessão, e não serve de nome de arquivo sem normalizar.
- Um título em formato humano parece inofensivo. Ele quebra a busca e o nome do arquivo.

- Uma mídia bruta cadastrada sem tipo, ângulo e texto alternativo parece um cuidado para depois. O sim do cadastro já autorizou os três, e deixar em branco é pendência inventada.
- Uma foto girada parece deitada, e a largura e a altura do arquivo enganam: a orientação EXIF de 5 a 8 troca os lados. Leia a miniatura já na orientação certa.
- Um álbum com fotos parece um cadastro completo. Só as mídias brutas ligadas ao produto contam, e a comparação por nome de arquivo ou por conteúdo diz quais faltam.

- O rascunho do modelo local parece descrever a foto. Ele chama a peça de "peça", inventa manga e troca o enquadramento, e só a imagem aberta decide.
- A leitura local falha em silêncio dentro de um sandbox e devolve rótulos vazios. Rode o script fora dele antes de concluir que a imagem não tem o que ler.
- O filtro do modelo local recusa uma foto de roupa comum de vez em quando. A recusa não diz nada sobre a foto: siga pela imagem aberta.

## Scripts disponíveis

- `read_photo.py` imprime em JSON a orientação e a data EXIF, o tamanho como a pessoa vê, os rótulos do Vision, as pessoas, o texto e a área de atenção de uma foto, e grava a miniatura na orientação certa. Só roda num macOS com `swiftc`.
- `read_photo.swift` é compilado por `read_photo.py`. Não rode este arquivo direto.
- `notion_upload.py` envia um arquivo ao Notion e cria uma página pela linha de comando `ntn`, com a entrada fechada. Não conhece lista nem propriedade: o corpo da página vem do mapeamento do projeto.
- `draft_alt_text.py` imprime em JSON os rótulos do Vision, o número de pessoas e o rascunho do texto alternativo de uma foto. Só roda numa sessão local num macOS 27 ou superior, com `swiftc`.
- `draft_alt_text.swift` é compilado por `draft_alt_text.py`. Não rode este arquivo direto.

1. Para ler uma foto, num macOS, fora do sandbox: `python3 -I scripts/read_photo.py "<imagem>" --thumbnail "<miniatura.jpg>" --side 512`. A primeira execução compila e guarda o binário.
2. Para enviar um arquivo: `python3 -I scripts/notion_upload.py upload "<arquivo>"`, que devolve o id do envio. Para criar a página: `python3 -I scripts/notion_upload.py create-page "<corpo.json>"`. Sem `ntn`, use o conector do Notion.
3. Para o rascunho do texto alternativo, numa sessão local num macOS 27 ou superior, com o repositório: `python3 -I scripts/draft_alt_text.py "<imagem>" "<peça, tipo e ângulo do registro>"`, fora do sandbox.
4. A primeira execução compila com `swiftc` e guarda o binário. Não usa rede. As seguintes usam o cache.
5. Quando um script responde `local draft unavailable` ou `photo reader unavailable`, e em qualquer outro ambiente, como o Notion, não há rascunho local: o passo segue pela imagem aberta.
