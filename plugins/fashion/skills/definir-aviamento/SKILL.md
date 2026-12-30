---
name: definir-aviamento
description: Use essa habilidade sempre que for cadastrar, consultar, corrigir ou ligar um aviamento, como botão, zíper, mosquetão, ilhós, etiqueta ou tag NFC, a um produto, ou registrar a medida, quem desenhou, quem produz ou a compra dele, mesmo sem dizer aviamento. NÃO use para cadastrar o tecido, a cor, a empresa ou o saldo de estoque.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.2.2"
  related:
    - definir-cor
    - definir-empresa
    - definir-grafia
    - definir-lancamento-financeiro
    - definir-pessoa
    - evoluir-habilidade
    - gerenciar-estoque
    - identificar-duplicata
    - lancar-despesa-da-empresa
    - procurar-fonte-de-dados
---

# Definir aviamento

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
"Modo de aprendizado": "perguntar"
# Nomes de banco e de campo: o projeto define. Vazios, use `procurar-fonte-de-dados` antes de perguntar.
# `Banco de aviamentos`: uma página por aviamento, com nome, descrição curta, medidas em milímetros, relação de uso, responsável, empresas e variações de nome.
"Banco de aviamentos": "Aviamentos"
# `Banco de custos de produtos`: onde o custo de cada produto é rastreado.
"Banco de custos de produtos": "Custos de produtos"
# `Banco de empresas` e `Banco de pessoas`: os cadastros que as relações de empresa e de responsável apontam.
"Banco de empresas": ""
"Banco de pessoas": ""
# `Marca`: a empresa do próprio projeto, que entra como empresa quando ela mesma desenha ou produz o aviamento.
"Marca": ""
```

## Instruções

As habilidades dos plugins `finance` e `retail` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela. Sem o plugin `voice`, confira a grafia no cadastro.

### Passo 1

O aviamento tem um registro canônico no `Banco de aviamentos`. O produto se liga a esse registro e não guarda o aviamento como texto solto no corpo da página. Os nomes dos bancos e dos campos vêm das instruções do projeto. Com um banco vazio, use `procurar-fonte-de-dados`. Não mude a estrutura do banco.

Cada registro tem, no mínimo: `Nome do aviamento` (o título do banco), `Descrição curta`, `Usado em`, `Responsável`, `Empresa que desenhou` e `Empresa produtora`. Tem também `Variações de nome` e as medidas dos Passos 5 e 6.

### Passo 2

Antes de cadastrar, leia o `Banco de aviamentos` e busque com `identificar-duplicata`, inclusive pelas grafias de `Variações de nome`. O que acontece depois depende do que você achou.

```mermaid
flowchart LR
  A{O aviamento existe?} -->|sim, um só| B[Relacione o registro por Usado em]
  A -->|sim, mais de um| C[Peça a confirmação antes de relacionar]
  A -->|não, com o mínimo| D[Crie o registro e depois relacione]
  A -->|não, sem o mínimo| E[Preencha o seguro e sinalize o que falta]
```

Se a dúvida é qual registro é o correto, peça a confirmação antes de criar ou relacionar. Nunca escolha por semelhança do nome.

### Passo 3

A relação `Usado em` indica o que usa o aviamento. Não a chame de `Peças` nem de `Produtos`, porque isso se confunde com o nome de um banco. A relação inversa, no lado do produto, se chama `Aviamentos` ou `Aviamentos utilizados`. Se o projeto ainda não decidiu se `Usado em` liga ao produto, à variante ou à unidade, use `procurar-fonte-de-dados` e ligue ao que ele definir.

Ao cadastrar, revisar ou atualizar um produto que usa um aviamento, ligue pela relação estruturada. Texto solto no corpo da página da peça não substitui a relação.

### Passo 4

`Descrição curta` é uma síntese objetiva do componente: formato, aplicação, acabamento ou recurso, como tag NFC. Fica na propriedade, não só no corpo da página. Não repete o nome, o responsável, as empresas nem a medida.

Não escreva largura, altura, profundidade, `cm`, `mm` nem expressões como `3 x 3`, `30 x 30` ou `2,5x2,5`. Se o texto de origem trouxer a medida junto da descrição, mova a medida para as propriedades do Passo 5 e deixe na descrição só o que não for medida. Se um registro existente já tem medida na descrição, tire dali no mesmo fluxo.

### Passo 5

Grave as dimensões conhecidas em `Largura (mm)`, `Altura (mm)` e `Profundidade (mm)`, como números inteiros. A dimensão não confirmada fica vazia.

`Largura (cm)`, `Altura (cm)`, `Profundidade (cm)` e `Medidas` são fórmulas: a `Largura (cm)` é a `Largura (mm)` dividida por 10, e `Medidas` escreve as dimensões em linguagem natural, em cm e mm. Nunca escreva nelas. Não registre medida na descrição nem no corpo da página.

### Passo 6

`Empresa que desenhou` é quem desenhou, projetou, especificou visualmente ou desenvolveu tecnicamente o aviamento. `Empresa produtora` é quem fabrica, executa, fornece ou entrega fisicamente. As duas vêm do `Banco de empresas`, e uma que falta é cadastrada por `definir-empresa`, com a grafia de `definir-grafia`.

- A mesma empresa pode ocupar as duas propriedades.
- Quem só desenhou não vai só em `Empresa produtora`, e quem só fabrica ou fornece não vai só em `Empresa que desenhou`.
- Quando o projeto desenha ou produz o aviamento por dentro, a `Marca` entra na propriedade.
- Sabendo só uma das duas, preencha a confirmada e sinalize a outra como pendente. Não deduza.

### Passo 7

`Responsável` é a pessoa que desenvolve, valida ou mantém o aviamento. Ela vem do `Banco de pessoas`, e uma que falta é cadastrada por `definir-pessoa`.

### Passo 8

`Variações de nome` guarda alias, grafias alternativas e grafias incorretas do aviamento. É uma lista em bullets, com cada termo entre aspas, os itens separados por ponto e vírgula e quebra de linha, e o último terminando em ponto final.

- "olhal";
- "ilhós metálico".

Alias nunca entra em `Nome do aviamento` nem em `Descrição curta`. Uma grafia incorreta vinda de transcrição é acrescentada à lista, sem mudar o nome canônico.

### Passo 9

Um aviamento comprado é despesa da empresa. Quando a pessoa pergunta quanto custou, ou quando a compra aparece sem despesa registrada, não grave a despesa por conta própria.

- Para consultar, use `lancar-despesa-da-empresa`.
- Para propor o cadastro, use `lancar-despesa-da-empresa` com o comprovante e espere a confirmação. A classe do gasto segue `definir-lancamento-financeiro`.
- Quando o aviamento é um item esgotável com saldo, a entrada do saldo é de `gerenciar-estoque`.

### Passo 10

Quando o aviamento pesa no custo do produto, garanta o registro em `Banco de custos de produtos`, sem substituir a relação do `Banco de aviamentos`. Quando a cor do aviamento vem de um código do fornecedor, use `definir-cor`.

### Passo 11

Na resposta, dê o link de cada página criada ou mudada, o que ficou pendente (empresa, responsável ou medida), os registros que pediram confirmação e a despesa consultada ou proposta. Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Medida na descrição

Se você escrever "tag NFC de 25 mm" na `Descrição curta`, a medida some das propriedades e a fórmula `Medidas` sai vazia.

1. Grave 25 em `Largura (mm)` e em `Altura (mm)`.
2. Deixe a descrição só com "tag NFC".

### Fórmula editada

Se você escrever em `Largura (cm)` ou em `Medidas`, o valor digitado ou a escrita falha, e a conversão deixa de seguir os milímetros.

1. Escreva só em `Largura (mm)`, `Altura (mm)` e `Profundidade (mm)`.
2. Releia a fórmula depois de gravar e confira.

### Empresa só em um lado

Se você puser em `Empresa produtora` quem só desenhou, o fornecedor errado aparece para quem compra.

1. Preencha cada propriedade com o seu papel.
2. Sem saber um dos papéis, deixe vazio e sinalize.

### Relação com nome de banco

Se você chamar a relação de `Produtos`, ela se confunde com o banco `Produtos` e a ligação cai no lugar errado.

1. Use `Usado em` no aviamento.
2. Use `Aviamentos` ou `Aviamentos utilizados` no lado do produto.

### Despesa criada sem pedir

Se você gravar a despesa da compra sem a confirmação, o gasto entra duas vezes quando a pessoa lançar depois.

1. Consulte a despesa por `lancar-despesa-da-empresa`.
2. Só proponha o cadastro e espere o sim.

### Banco inventado

Se você usar um banco que o projeto não definiu, a escrita cai no banco errado.

1. Leia os bancos nas instruções do projeto.
2. Vazios, use `procurar-fonte-de-dados`.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### O produto usa um zíper invisível de 20 cm da Empresa Exemplo

Busquei no `Banco de aviamentos` e achei "Zíper invisível". Relacionei o registro por `Usado em`. A medida de 20 cm não foi para a descrição: o registro já tinha `Altura (mm)` em 200.

### Cadastre a tag NFC redonda de 25 x 25 mm, desenhada pela marca e fabricada pela Empresa Exemplo

Não achei a tag. Criei o registro com a descrição "Tag NFC redonda", `Largura (mm)` e `Altura (mm)` em 25, `Empresa que desenhou` com a marca e `Empresa produtora` com a Empresa Exemplo, e depois relacionei ao produto. O responsável ficou pendente.

### Quanto custou o lote de botões?

Consultei a despesa por `lancar-despesa-da-empresa` e achei o lançamento. Não criei outro. Os botões também têm saldo, que está em `gerenciar-estoque`.

### A transcrição diz "ilios"

Acrescentei "ilios" a `Variações de nome` do "Ilhós", sem mudar o nome.

## Casos-limite

- Dois registros combinam com o nome: peça a confirmação antes de relacionar.
- Só a empresa que fabrica é conhecida: preencha `Empresa produtora` e sinalize a outra.
- A medida só existe em centímetros: converta para milímetros inteiros. Sem conversão exata, pergunte.
- O projeto não definiu se `Usado em` liga a produto, variante ou unidade: use `procurar-fonte-de-dados`.
- Um banco ou campo está vazio nas instruções do projeto: use `procurar-fonte-de-dados`.
- A compra é só pagamento, sem aviamento a cadastrar: use `lancar-despesa-da-empresa`.

## Pegadinhas

- A medida parece parte da descrição. Ela é propriedade, e a descrição fica sem ela.
- A fórmula em centímetros parece campo para preencher. Só os milímetros se editam.
- Quem fabrica parece quem desenhou. São dois papéis, e podem ser duas empresas.
- A relação parece se chamar `Produtos`. O nome é `Usado em`.
- Um alias parece caber no nome. Ele vai em `Variações de nome`.
- A compra parece ser despesa a gravar na hora. Consulte e proponha primeiro.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
