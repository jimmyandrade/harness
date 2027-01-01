---
name: escrever-texto-de-produto
description: Escreve o título, a descrição, o título de SEO e a meta descrição de um produto físico no tom e nos arquétipos da marca, com storytelling, copywriting, SEO e GEO, e adapta a descrição a cada canal. Usada quando um produto precisa de texto para a loja, mesmo sem dizer SEO. NÃO serve para dar nome ao produto, publicar no canal nem escrever post.
metadata:
  author: jimmyandrade
  version: "0.12.0"
  related:
    - definir-vocabulario
    - procurar-fonte-de-dados
    - redigir-com-tom-de-voz
    - escrever-copywriting
    - extrair-historia
    - diagnosticar-visibilidade-em-ia
    - publicar-produto-fisico
    - publicar-produto-fisico-na-shopify
    - definir-composicao-textil
    - evoluir-habilidade
---

# Escrever texto de produto

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Arquétipos da marca` é `Global`: o mesmo nome e um valor só, para todas as habilidades. O valor é o nome do banco de arquétipos do projeto, com o nome, a descrição e o peso de cada um na voz. Sem banco, o valor é a própria lista, como ["Jester 60%"]. Vazio ou banco não encontrado: ache o banco com `procurar-fonte-de-dados`.
"Arquétipos da marca": ""
# `Fontes de storytelling` lista as páginas da base de conhecimento com o método de contar histórias e de vender que a marca segue. Vazio: procure na base de conhecimento por storytelling e venda antes de escrever.
"Fontes de storytelling": []
# `Propriedade da formatação da descrição` diz, na página do canal em `Banco dos canais de venda`, se a descrição aceita texto rico ou só texto simples. O nome dela é do negócio. Vazia: abra o campo de descrição no canal, diga o que viu e proponha gravar o valor, sem criar a propriedade.
"Propriedade da formatação da descrição": ""
"Banco dos canais de venda": ""
# `Nome comercial do material no texto público` é `não` ou `sim`. Com `não`, o texto diz a composição e o aspecto do material. Com `sim`, pode dizer o nome comercial, como numa revenda em que ele ajuda a vender.
"Nome comercial do material no texto público": "não"
"Limite do título de SEO": 60
"Limite da meta descrição": 160
```

## Instruções

As habilidades dos plugins `content`, `skill-authoring` e `voice` citadas aqui só existem com eles instalados. Sem `content` ou `skill-authoring`, pule essa parte e diga qual plugin falta. Sem `voice`, escreva no tom das instruções do projeto e diga que o vocabulário não foi conferido.

### Passo 1

Leia o produto inteiro no registro antes de escrever: a página, as variantes, a coleção e o conceito dela, a composição, as fotos aprovadas com as observações de fidelidade e os comentários datados. O texto só afirma o que essas fontes dizem. Detalhe que a fonte da coleção promete e a foto do produto não mostra fica de fora, e a resposta diz qual ficou e por quê. O nome do produto vem do registro, com a grafia dele.

Leia também as objeções registradas para o produto na lista de feedbacks. O título de SEO, a descrição e a meta descrição respondem a cada uma com o fato confirmado, como o jeito de usar que muda o caimento, ou o que o produto não faz, sem citar a pessoa nem repetir a queixa. O nome do produto não muda.

Fato que o texto precisa e o registro não tem, como a composição do tecido, é procurado nas fontes conectadas e só depois perguntado à pessoa, uma vez, com todos os que faltam. Não deduza tecido, cor ou função pela aparência.

O texto de uma roupa só diz que o tecido estica, ou que é malha, quando o registro diz. Sem a elasticidade no registro, siga `definir-composicao-textil`, do plugin `fashion`, que só a pergunta de malha ou de tecido com elastano. Sem o plugin, deixe-a fora do texto e diga isso. Texto pronto que contradiz o registro, como "malha" num tecido plano, é corrigido na mesma passada e mostrado à pessoa.

Com `Nome comercial do material no texto público` em `não`, nenhum texto que o público lê diz o nome comercial do tecido ou do material, o código do artigo, a fabricante nem a fornecedora, porque o nome leva um concorrente até a fornecedora. Vale para o título, a descrição, a sugestão da IA, os campos de SEO, o texto alternativo e as etiquetas de busca.

Procure esses nomes na ficha do material antes de escrever e troque cada um pela composição e pelo aspecto que a ficha ou a pessoa informa, como "malha verde texturizada". O nome genérico da fibra, da trama ou do tipo de tecido, como algodão, tule e renda, continua no texto. O nome comercial continua nas fichas internas.

A descrição sugerida pela IA no registro também é texto do produto. Sempre que o nome, o tipo, a coleção ou outro fato do produto muda, ou que você passa pelo produto e ela contradiz o registro, reescreva-a na mesma passada pelas regras desta habilidade e mostre o texto novo. Sugestão que diz outro nome, outro tipo ou outra coleção não fica gravada.

### Passo 2

Os arquétipos da marca vêm de `Arquétipos da marca`: os de peso acima de zero no banco que ele nomeia, ou a lista escrita nele. Vazio, ou banco fora do workspace conectado, siga `procurar-fonte-de-dados` para achar o banco. Escreva com o mix: o arquétipo de maior peso dá a voz principal, e os outros entram na proporção do peso. Leia a descrição de cada arquétipo na fonte, e não o significado genérico do nome. Na resposta que mostra o texto, diga em uma linha por arquétipo onde ele aparece.

Leia as `Fontes de storytelling` antes de escrever e aplique o método delas, como começar perto do momento da cena, ancorar tempo e lugar, usar um objeto simbólico e mostrar a ação em vez de nomear a emoção. A história de uma pessoa que o texto conta, como a de quem criou a peça, segue `extrair-historia`. O copywriting segue `escrever-copywriting`: o texto responde à dúvida que segura a compra, como o jeito de usar, com o que combina e o que vem junto.

### Passo 3

A descrição abre pelo produto vendido, com o nome dele. Quando o produto vem com um acessório incluso, como um colete com cinto, o produto principal abre o texto, o acessório e a função aparecem de leve no meio, e os jeitos de usar fecham o texto, numa lista curta. Um acessório vendido como produto próprio é o produto vendido e abre a descrição dele.

A funcionalidade fica evidente: a poesia acompanha e não substitui. A ideia central, como a de chamar atenção, aparece uma vez. Repetida em outras imagens ao longo do texto, ela soa forçada.

O texto não marca o gênero de quem lê, nem por adjetivo nem por objeto que só um gênero costuma usar. A descrição nunca diz os tamanhos à venda nem se um tamanho acabou.

Termo de ofício que quem compra pode não conhecer, como o nome de uma parte, de um acabamento, de um tecido ou de uma técnica, fica no texto, e na primeira vez as palavras comuns vêm antes dele, como “a faixa da cintura (cós) tem uma malha canelada e elástica, conhecida como ribana”. O termo serve a quem busca por ele, e a explicação, a quem não o conhece e à busca e à resposta de IA que usam palavras comuns. Explique só o que o termo quer dizer, sem atribuir à peça qualidade que o registro não traz.

### Passo 4

O título de SEO e a meta descrição ficam no produto, como o nome e a descrição. A publicação não guarda texto próprio.

O título de SEO cabe em `Limite do título de SEO` e leva o nome do produto, o que ele é e a marca. A meta descrição cabe em `Limite da meta descrição` e diz o que o produto é, o material, o diferencial e a coleção. Para as respostas de IA, a descrição traz frases de fato que se citam sozinhas, como o que o produto é, do que é feito e como se usa. O diagnóstico de visibilidade segue `diagnosticar-visibilidade-em-ia`.

### Passo 5

Cada versão passa pelo vocabulário com `redigir-com-tom-de-voz`, inclusive o título, a meta descrição e o título da lista. Mostre o texto inteiro a cada pedido de aprovação, cada descrição num bloco de código `markdown` próprio, com o nome do produto antes do bloco e o número de caracteres do título de SEO e da meta descrição.

Só quando a pessoa pedir para editar na tela, e com a ferramenta de widget na sessão, mostre também um campo editável por descrição, com o texto atual, um botão para copiar e um para aprovar. O widget não substitui os blocos, e o pedido vale só para aquela vez: o código dele é escrito de novo a cada exibição e gasta bem mais tokens que os blocos.

Enquanto houver descrição pendente, toda resposta que a cita, inclusive a que só lista o que falta, mostra de novo o texto atual de cada uma. O link do rascunho ou do registro não substitui o texto.

O texto que a pessoa edita passa a ser o atual. Compare-o com o anterior, passe de novo no vocabulário só o que mudou e diga o que ele apontou, sem desfazer a edição.

Uma correção da pessoa sobre uma palavra vira regra do vocabulário por `definir-vocabulario`, e uma correção sobre a estrutura do texto volta a esta habilidade por `evoluir-habilidade`.

Quando o projeto tem o agente `copywriter`, a escrita dos Passos 1 a 5 vai para ele, que entrega de 2 a 3 ângulos, e esta sessão revisa o texto antes de mostrá-lo à pessoa.

### Passo 6

Com o sim, grave o texto no produto, no registro. Cada canal recebe a descrição adaptada na publicação: leia a `Propriedade da formatação da descrição` na página do canal. Com texto rico, o nome de cada produto e de cada coleção vai em negrito e a palavra estrangeira em itálico. Com texto simples, a descrição vai sem marcação, e a lista vai com hífens. Num canal com limite menor, mostre o corte antes de gravar. A publicação segue a habilidade do canal.

## Problemas comuns

### Arquétipos ignorados

Se você escrever só com o vocabulário, o texto passa no glossário e não soa como a marca.

1. Leia o mix e a descrição de cada arquétipo.
2. Diga onde cada um aparece no texto.

### Acessório abrindo o texto

Se você começar o texto pelo cinto de um colete, quem lê entende que o produto é o cinto.

1. Abra pelo produto vendido.
2. Deixe o acessório incluso para o meio e os jeitos de usar para o fim.

### Fato da coleção tomado como fato do produto

Se você escrever o que o conceito da coleção promete sem conferir o produto, a descrição afirma um detalhe que a peça não tem.

1. Confira o detalhe na foto aprovada e nas observações de fidelidade.
2. Sem confirmação, deixe de fora e diga por quê.

### Nome comercial do tecido no texto

Se você copiar do registro o nome comercial do tecido, um concorrente acha a fornecedora e copia o produto.

1. Leia na ficha do material o nome comercial, o código e a fabricante.
2. Procure cada um no texto pronto e troque pela composição e pelo aspecto.

### Descrição pendente só citada

Se você pedir a aprovação ou listar a pendência só com o link do rascunho, a pessoa precisa abrir cada produto ou procurar o texto na conversa, e não consegue fazer uma pequena edição.

1. Mostre de novo cada descrição pendente no bloco dela, com o texto atual.
2. Mostre os campos editáveis só se a pessoa pedir.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### escreva a descrição do Colete Tsubaki

Li o produto, a coleção tsuRu, a foto aprovada e os arquétipos Jester 60%, Mago 30% e Explorador 10%. A descrição abriu pelo colete e pela camélia bordada no ombro, citou as fendas e o cinto incluso no meio e fechou com os jeitos de usar o cinto. O título de SEO ficou com 49 caracteres e a meta descrição com menos de 160. A composição do tecido não estava no registro: perguntei.

### o que falta para publicar as três sungas?

As três descrições ainda esperavam o sim. Listei o que faltava e mostrei de novo cada descrição num bloco `markdown`, com o nome da sunga antes, sem widget, porque a pessoa não pediu para editar na tela. Ela trocou uma palavra em uma delas: gravei o texto dela e mostrei esse bloco de novo.

## Casos-limite

- O produto não tem foto aprovada: escreva só com o registro e diga que nenhum detalhe visual foi conferido.
- O canal não diz se aceita texto rico: abra o campo, diga o que viu e proponha gravar o valor.
- A pessoa aprova a descrição e muda depois uma palavra: troque só a palavra e mostre o texto inteiro de novo, no bloco dele.
- A pessoa pede para editar na tela e a sessão não tem ferramenta de widget: mostre só os blocos e diga que a pessoa pode colar o texto editado.

## Pegadinhas

- O vocabulário aprova palavra por palavra e não avalia o mix de arquétipos. Um texto limpo no glossário ainda pode soar fora da marca.
- O nome do produto antigo, guardado nas Variações de nome, parece um sinônimo útil para SEO. Ele não entra no texto.
- "Peça" parece a palavra natural para roupa, mas o vocabulário pode proibi-la sozinha. Nomeie o produto ou a roupa.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
