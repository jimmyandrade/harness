---
name: definir-tecido
description: Use essa habilidade sempre que chegar um tecido ou uma amostra pesquisada, uma ficha técnica, uma etiqueta ou uma composição, para cadastrar, avaliar, corrigir ou completar o tecido, mesmo sem dizer cadastro, ou para achar de que tecido uma peça pronta foi feita. NÃO use para mover o estoque, lançar a compra nem acompanhar a produção do produto.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page
compatibility: Precisa de internet. A leitura de fotos em lote precisa de macOS com swiftc.
metadata:
  author: jimmyandrade
  version: "0.17.0"
  related:
    - acompanhar-producao-de-produto-fisico
    - anexar-arquivo-no-notion
    - ler-conversa-no-whatsapp
    - definir-composicao-textil
    - definir-empresa
    - definir-estampa
    - definir-tarefa
    - evoluir-habilidade
    - gerenciar-estoque
    - identificar-duplicata
    - procurar-antes-de-perguntar
---

# Definir tecido

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
"Modo de aprendizado": "perguntar"
# Nomes de banco e de campo: o projeto define. Vazios, use `procurar-antes-de-perguntar` antes de perguntar.
# `Banco de tecidos`: uma página por tecido e cor, ligada à empresa e à composição.
"Banco de tecidos": ""
# `Banco de composição de fibras`: uma linha por percentual e fibra, como `88% PES`.
"Banco de composição de fibras": ""
# `Banco de estampas`: uma página por estampa, que a página do tecido liga.
"Banco de estampas": ""
# `Campo do arquivo da ficha`: campo de arquivo do cadastro de tecidos que guarda o PDF da ficha. Vazio, o PDF vai no corpo da página, ou onde o sistema de cadastro usa para anexos.
"Campo do arquivo da ficha": ""
# `Campo da foto do tecido`: campo de arquivo que guarda a foto do tecido. Vazio, use `procurar-antes-de-perguntar` para achar o campo de arquivo do banco.
"Campo da foto do tecido": ""
# `Comando da amostra do tecido`: comando que gera o ícone recortado e a capa a partir da foto. Vazio, recorte só o tecido e use a imagem nos dois.
"Comando da amostra do tecido": ""
# `Data de corte para cadastro completo`: o tecido criado antes dela não é cobrado do que falta. Vazia, todo tecido é cobrado.
"Data de corte para cadastro completo": ""
# `Tramas por tecido`: quantas tramas a página de um tecido liga, como sarja ou cetim. `sem limite` serve a quem usa tecido de mais de uma trama.
"Tramas por tecido": 1
# `Campo da situação do pedido`: campo do cadastro de tecidos que guarda se o tecido foi encomendado, em quais cores, se foi pago e se chegou. Vazio, a situação vai no corpo da página, na seção do pedido.
"Campo da situação do pedido": ""
# `Campo da situação da avaliação`: campo de seleção do cadastro de tecidos com o ponto da avaliação. Vazio, a situação vai num comentário datado.
"Campo da situação da avaliação": ""
# `Situações da avaliação`: os valores desse campo, na ordem. O que está em estoque vem do estoque, não daqui.
"Situações da avaliação": ["Pesquisado", "Amostra avaliada", "Aprovado", "Descartado", "Comprado"]
# `Campo das evidências visuais`: campo de arquivo para fotos da amostra, prints e etiquetas. Vazio, procure o campo de arquivo do banco com `procurar-antes-de-perguntar`.
"Campo das evidências visuais": ""
# `Campos dos metadados`: de cada dado para o campo do cadastro. Os dados: código do artigo e da cor, nome na fabricante, apelido, variações de nome, ciclo, cores, padronagem, técnicas, largura, gramatura, rendimento, encolhimentos, fabricante, loja, remessa, data da pesquisa, coleções candidatas, disponibilidade e o que conferir.
"Campos dos metadados": {}
# `Siglas das fibras`: a sigla de cada fibra no nome da linha de composição.
"Siglas das fibras": {"algodão": "CO", "viscose": "CV", "poliéster": "PES", "poliamida": "PA", "elastano": "PUE", "linho": "LI", "seda": "SE"}
```

## Instruções

Sem os plugins `messages` ou `photos`, pule a parte deles e diga qual falta.

### Passo 1

Tecido ou amostra pesquisada antes da compra, vista num print, num link, numa indicação ou numa loja, também se cadastra, sem esperar a ficha e sem criar estoque: estoque nasce da posse do material. Ligue a fornecedora já cadastrada; a que falta segue `definir-empresa` antes da ligação.

Grave o ponto da avaliação em `Campo da situação da avaliação`, com um valor de `Situações da avaliação`. Foto da amostra, print e etiqueta vão em `Campo das evidências visuais`, e a foto usada para a estampa, em `Campo da foto do tecido`. Sem campo de arquivo, proponha criar um antes de pôr a imagem no corpo, e avise quando não der para mover o arquivo. Preço, disponibilidade e o que mais mudar com o tempo vão no campo, e a mudança, num comentário datado com a fonte.

Etiqueta cortada ou desfocada: separe o que está certo do que está incerto. Não grave o incerto em propriedade sem a pessoa confirmar, e peça a confirmação sempre que ele mexer em compra, orçamento, produção ou promessa a cliente.

Quando há uma demanda, como uma peça a fazer, registre num comentário datado, com o link da demanda, se o tecido atende, não atende ou precisa de teste, e o motivo, como conforto, caimento, composição, textura, cor, disponibilidade, preço, calor, elasticidade ou manutenção.

O tecido descartado fica no cadastro, com a razão e a demanda em que foi descartado. Não apague.

Ao comparar alternativas com uma referência, olhe textura, composição, peso visual, toque, caimento, elasticidade, conforto térmico, cor, manutenção, largura, rendimento e disponibilidade. Chame de alternativa, similar ou candidato. Não diga que um tecido é igual ao outro sem prova.

### Passo 2

Muitas fotos, como um álbum, se leem na máquina da pessoa, sem mandar imagem ao modelo. Peça antes para baixar os arquivos originais. Vídeo fica de fora quando a pessoa disser.

A pausa entre as fotos separa um tecido do outro, e as etiquetas costumam vir junto, antes ou depois. A semelhança entre imagens não liga etiqueta a tecido: ela só aponta a foto quase igual, como o mesmo desenho fotografado de novo. Mostre os grupos à pessoa em folhas de contato e grave só depois de ela conferir.

Foto do verso é do mesmo tecido: guarde as duas faces. Bandeira, o mostruário do fabricante com várias cores juntas, serve a cada página de cor que aparece nela, sem criar uma página a mais. Foto sem etiqueta pergunte: de que loja veio, se é compra, pesquisa ou painel de ideias de uma coleção.

Fabricante e loja onde se comprou podem ser empresas diferentes, como numa ponta de estoque. Grave cada uma no seu dado, e não troque a fabricante da etiqueta pela loja. Coleção em que a pessoa quer usar o tecido, ou quer verificar se ele se encaixa, é candidata, não decisão. Fora de linha, ou talvez esgotado, é disponibilidade, com a data e quem disse.

Tecido de um produto pronto: corte os candidatos pelo que a pessoa e o registro dizem, como fornecedora, comprado, composição e cor; campo vazio não tira candidato. Abra as fotos em `Campo das evidências visuais` de cada um e compare motivo, traço, escala, cor e textura. Mostre o candidato com o link, o que bateu, o que não deu para conferir e os descartados, e peça a confirmação. Semelhança não é prova.

### Passo 3

Antes de pedir a ficha ou qualquer dado à pessoa, abra o arquivo que a página do tecido já guarda em `Campo do arquivo da ficha` e leia todas as páginas dele. O que a ficha responde, como os cuidados, é gravado sem perguntar, com a ficha como fonte no comentário.

Sem arquivo na página, peça a ficha técnica ou a etiqueta e o fornecedor. Quando o fornecedor a mandou numa conversa, ela já está lá: a conversa lida por `ler-conversa-no-whatsapp` traz o PDF, e você o abre sem esperar pedido. Sem a ficha à mão, procure antes de pedir ao fornecedor: a cotação e a despesa da compra, a nota fiscal, as páginas dos produtos que usam o tecido, as fotos do tecido, as conversas com o fornecedor, inclusive os documentos delas, e o e-mail.

Mostre o que achou, com o link de cada fonte, e redija o pedido ao fornecedor só com o que faltar.

Os nomes dos bancos vêm das instruções do projeto. Com `Banco de tecidos` ou `Banco de composição de fibras` vazio, use `procurar-antes-de-perguntar` para cada um, dizendo que o primeiro guarda tecidos por cor e o segundo as linhas de composição por fibra. Não mude a estrutura de nenhum dos dois.

Leia o arquivo inteiro. Uma ficha de nota fiscal traz vários tecidos, cada um a partir de um cabeçalho de dados técnicos com o código e o nome do tecido. De cada tecido da ficha, tire o código, o nome, a composição, a largura, a gramatura, o rendimento, o encolhimento e os cuidados de lavar, passar e costurar.

### Passo 4

Leia de novo agora o `Banco de tecidos` filtrado pela empresa e pelo nome do tecido. A pessoa pode ter renomeado ou criado páginas desde a última leitura. Antes de criar uma página, busque com `identificar-duplicata`.

Cada cor de um tecido da ficha é uma página: o mesmo tecido em duas cores são duas páginas, com a mesma composição e a mesma ficha. Pergunte a cor que a ficha não diz. O nome segue o das páginas vizinhas, com o nome do tecido e a cor. A página leva a empresa.

A trama também é do tecido: a página liga até `Tramas por tecido` tramas. Com subitens no banco de tramas, ligue só o tipo mais específico que se sabe, como um tipo de renda, e a geral quando o tipo é desconhecido. Trama nova que é um tipo de outra nasce como subitem dela; técnica, composição e nome de cor não são tipos de trama. Pergunte a trama que a ficha não diz. Uma trama além do limite não entra: pergunte qual fica. Se a relação do banco aceita mais tramas que o parâmetro, avise a pessoa, sem mudar o banco.

O nome que a fabricante dá ao artigo pode ser a trama, o formato ou só um nome dela. Guarde-o, pesquise na web o que ele é e confirme com a pessoa antes de preencher a trama. O formato de uma renda não diz a composição. A técnica do desenho, como jacquard, estampa digital, bordado maquinetado, paetê ou foil, é um dado à parte da trama: jacquard existe em malha e em tecido plano.

Nome genérico, como o de uma renda, recebe o apelido que a pessoa der, no título e no campo, e o anterior vai nas variações de nome.

A estampa é do tecido, não do produto: a página do tecido liga a estampa, e a variante do produto chega a ela pelo tecido. Pergunte qual é a estampa quando o tecido parece estampado e a ficha não diz. Estampa que falta em `Banco de estampas`, ou com o banco vazio, pergunte antes de criar, por `definir-estampa`. Não grave a estampa no produto nem na variante.

Monte o plano numa tabela antes de gravar: página, ação (criar, corrigir ou completar), composição de agora e composição da ficha. Mostre o plano e siga.

### Passo 5

A composição é a relação com linhas do `Banco de composição de fibras`, uma por fibra. O nome da linha é o percentual com ponto decimal e a sigla de `Siglas das fibras`, como `90.5% CO`. O percentual da fibra é a fração, como 0,905, e a linha liga a fibra. Use a linha que já existe com o mesmo nome e a mesma fibra. Crie só a que falta.

```mermaid
flowchart LR
  Q{A composição registrada é?} -->|vazia| G[Grava a da ficha]
  Q -->|igual à ficha| N[Nada muda]
  Q -->|diferente e o tecido é o da ficha| C[Corrige pela ficha e avisa]
  Q -->|diferente e veio de outra compra| M[Mantém, comenta e abre a tarefa por definir-tarefa]
```

Quando o tecido registrado veio de outra compra, como uma etiqueta antiga, a composição dele fica como está. Comente no tecido o que diverge e por quê, e abra a tarefa de conferência por `definir-tarefa`, com o link da tarefa no comentário.

### Passo 6

Cada dado vai no seu campo, por `Campos dos metadados`, e o corpo da página fica vazio. Sem campo para um dado, crie-o com o sim da pessoa. O que é incerto, deduzido ou visto pela IA na foto vai no campo do que conferir.

Cada migração ou alteração de dado ganha um comentário na página, com a data, o que mudou, o valor anterior e a fonte. Texto que está no corpo só sai depois de estar nos campos e copiado nesse comentário.

A capa e o ícone da página são a imagem só do tecido, sem mão, etiqueta nem fundo, feitos por `Comando da amostra do tecido` a partir de uma foto das evidências. A foto original fica. Confira o recorte numa folha de contato, inclusive no tamanho pequeno, antes de aplicar.

Quando o banco tem um modelo de página padrão, ele traz um quadro com estas regras. O quadro fica em toda página criada pelo modelo e é a única coisa no corpo: não o apague nem mande apagar, porque ele lembra quem cadastra de que o dado vai no campo. Regra que muda aqui muda também nesse quadro.

O PDF vai em `Campo do arquivo da ficha`, e o arquivo local sobe como `anexar-arquivo-no-notion` manda. Sem esse campo, o PDF vai no corpo. O mesmo PDF fica num lugar só. Cada página recebe o próprio envio do arquivo.

Na resposta, dê o link de cada página e de cada linha de composição criada, e a divergência que cabe à pessoa conferir.

### Passo 7

Quando a lista de preços ou a ficha cita um tecido que a pessoa encomendou, pergunte a situação do pedido: as cores encomendadas, se foi pago e se chegou. Grave a resposta em `Campo da situação do pedido`, com a data, na página de cada cor, e a mudança num comentário. Não deduza a situação da lista de preços.


### Passo 8

Antes de encerrar, cobre da pessoa o que falta de cada tecido novo, depois de reler o arquivo da ficha da página: só o que ele não traz é cobrado. Tecido novo é o criado depois de `Data de corte para cadastro completo`. Não grave como completo o que está incompleto.

- [ ] A composição, quando nem a ficha nem a etiqueta a trazem.
- [ ] Os dados técnicos que a ficha não traz: largura, gramatura, rendimento, encolhimento e cuidados.
- [ ] A foto do tecido, em `Campo da foto do tecido`, para cadastrar a estampa dele.

Antes de orçamento, compra ou produção, liste o que falta de composição, largura, metragem, preço, unidade de venda, fornecedora e disponibilidade. Quando a falta compromete custo, rendimento, conforto ou prazo, diga isso e não dê o orçamento nem a recomendação como fechados.

Com a foto de um tecido estampado, cadastre a estampa por `definir-estampa`, ligada ao tecido. Sem a foto, o tecido fica pendente: diga o que falta e não invente. O tecido criado antes da data de corte não é cobrado e o que falta nele não vira pendência, porque a foto e a ficha de muitos tecidos antigos não existem.

### Passo 9

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Ficha pedida sem procurar

Se você redigir o pedido da ficha ao fornecedor depois de olhar só o e-mail, o pedido repete o que a cotação, o produto ou a conversa já respondem.

1. Procure em cada fonte do Passo 3.
2. Mostre o que achou e o que falta.
3. Peça ao fornecedor só o que falta.

### Dado só no corpo

Se você escrever a ficha no corpo, o dado não filtra nem compara.

1. Grave cada dado no seu campo.
2. Copie o texto do corpo num comentário e só então o apague.

### Composição trocada entre tecidos

Se você copiar a composição de outra página do mesmo fornecedor, a variante sai com a etiqueta errada.

1. Leia a composição no tecido da ficha, pelo código.
2. Confira cada página do plano contra o tecido dela.

### Página renomeada no meio da tarefa

Se você gravar pelo que leu no começo da conversa, a escrita desfaz o que a pessoa mudou.

1. Leia o banco de novo antes do plano.
2. Siga os nomes de agora.

### Divergência corrigida sem perguntar a origem

Se você corrigir a composição de um tecido que veio de outra compra, o registro certo vira o errado.

1. Pergunte se o tecido registrado é o tecido da ficha.
2. De outra compra, mantenha, comente e abra a tarefa.

### Nome de banco inventado

Se você usar um nome de banco que o projeto não definiu, a escrita cai no banco errado ou num que não existe.

1. Leia `Banco de tecidos` e `Banco de composição de fibras` nas instruções do projeto.
2. Vazios, use `procurar-antes-de-perguntar`.
3. Não invente um nome.

### Amostra tratada como estoque

Se você lançar no estoque um tecido só pesquisado, o saldo mostra material que não existe.

1. Cadastre o tecido com a situação da avaliação.
2. Deixe o estoque para quando o material for adquirido.

### Etiqueta ligada ao tecido errado

Se você ligar a etiqueta ao tecido pela aparência, ou pela ordem que supôs, a composição vai para o tecido do lado.

1. Separe os grupos pela pausa entre as fotos.
2. Mostre as folhas de contato e espere a conferência.

### Cuidado perguntado com a ficha na página

Se você perguntar à pessoa os cuidados de um tecido cuja página já guarda a ficha, ela responde o que o PDF já diz, e o campo fica vazio até lá.

1. Abra o arquivo de `Campo do arquivo da ficha` e leia todas as páginas: os cuidados costumam vir depois da primeira.
2. Grave o que a ficha traz, sem perguntar, e diga a fonte no comentário.
3. Pergunte só o que a ficha não responde.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Estes PDFs são as fichas das notas 111 e 222 do fornecedor

Quatro tecidos: uma viscose lisa, um suede com foil, uma malha estampada em duas cores e uma malha bolha. O plano teve cinco páginas. Corrigi o suede de 100% PES para 88% PES e 12% PUE, criei a viscose lisa e as linhas 88% PES, 12% PUE, 90.5% CO e 9.5% PA, e anexei a ficha da nota de cada tecido. Um tecido registrado diverge e veio de outra compra: ficou como está, com comentário e tarefa.

### Qual a composição do tecido da etiqueta que anexei?

A etiqueta não tem ficha. Gravei a composição dela, com o link da fonte, e disse que a ficha e os cuidados ainda faltam.

## Casos-limite

- A pessoa manda o print de uma loja com o preço: cadastre como pesquisado, com o preço num comentário datado. Preço visto não é compra.
- A pessoa descarta uma amostra: grave a situação e a razão, e mantenha a página.
- A ficha não diz a cor: pergunte. Não crie página sem cor quando o tecido tem mais de uma.
- O mesmo tecido em duas cores tem duas páginas, mas conta uma vez na etiqueta da variante, como `definir-composicao-textil` monta.
- Nenhuma foto bate com a peça: diga quais abriu e quais não têm foto, e pergunte.
- A ficha diz que o tecido é estampado e a estampa não está em `Banco de estampas`: pergunte antes de criar.
- A ficha ou a pessoa dá duas tramas, como sarja e cetim, e `Tramas por tecido` é 1: pergunte qual fica. Não grave as duas.
- A fibra não tem sigla em `Siglas das fibras`: pergunte a sigla antes de criar a linha.
- A composição vem só da etiqueta, sem ficha: grave a composição e cobre a ficha e os dados técnicos.
- A composição está só na nota fiscal ou na cotação: grave com o link da fonte e cobre os cuidados que faltam.
- O tecido é de antes da data de corte e não tem foto nem ficha: não cobre e não bloqueie.
- Um banco ou o campo da foto está vazio nas instruções do projeto: use `procurar-antes-de-perguntar`.

## Pegadinhas

- A ficha escreve o percentual com três casas, como `90.500%`. É 90,5%.
- A ficha diz elastano e o banco usa a sigla PUE. A sigla vem de `Siglas das fibras`, não da ficha.
- A foto de etiqueta costuma ser a mais nítida e é a pior capa: a detecção de texto não vê etiqueta pequena ou fundo liso.
- O envio do arquivo ao Notion vale para um anexo só. Duas páginas com a mesma ficha pedem dois envios.
- O PDF anexado no corpo de uma página não muda de lugar sozinho quando o campo de arquivo é criado. Mova-o para o campo e tire-o do corpo.
- Num cadastro fora do Notion, o campo de arquivo pode ter outro nome ou não existir. `Campo do arquivo da ficha` decide.
- A ficha tem várias páginas, e a primeira traz só os dados técnicos e o começo das recomendações. Quem para na primeira perde os cuidados de costura e de enfesto.
- A nota fiscal e a cotação costumam trazer a composição, a largura e a gramatura, mas não os cuidados. A falta de ficha não quer dizer falta de composição.
- A foto do tecido pode ter a composição só no nome do arquivo, sem texto legível no conteúdo.

## Scripts disponíveis

- `scripts/read_fabric_photos.py`: lê fotos de tecido na máquina, no macOS.

1. Fotos em lote: `python3 scripts/read_fabric_photos.py <pasta>` devolve em JSON os grupos pela pausa (`--gap`, em segundos), o texto lido em cada foto e as cópias quase iguais (`--alike`).
2. Folha de contato de cada grupo: `python3 <pasta do plugin photos>/scripts/contact-sheet/contact_sheet.py <saida.jpg> <fotos...>`.
3. Produto pronto: o primeiro comando com a foto do produto e as fotos dos tecidos, e `--alike` maior.
