---
name: definir-perfil-social
description: Use essa habilidade sempre que for cadastrar ou consolidar um perfil social, mesmo sem dizer perfil ou handle. NÃO use para só checar se já existe, mesclar um registro de outra lista, cravar a grafia de pessoa ou empresa, nem apagar sem ordem.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page notion:notion-create-comment notion:notion-create-file-upload
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.12.0"
  related:
    - analisar-perfil-social
    - definir-empresa
    - definir-grafia
    - definir-pessoa
    - identificar-duplicata
    - mesclar-registro
---

# Definir perfil social

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `APIs de busca de CNPJ por nome`: APIs que acham empresa e MEI pelo nome, na ordem de uso. `{termo}` e `{uf}` entram na URL. `chave` é o nome da variável de ambiente com a chave de API, enviada no cabeçalho `cabecalho`; sem a variável, a API fica de fora.
"APIs de busca de CNPJ por nome": [{"nome": "CNPJá", "url": "https://api.cnpja.com/office?names.in={termo}&address.state.in={uf}", "chave": "CNPJA_API_KEY", "cabecalho": "Authorization"}]
# `Sites de busca de CNPJ por nome`: páginas de busca abertas no navegador, o último meio, quando nenhuma API de busca respondeu. `{termo}` entra na URL.
"Sites de busca de CNPJ por nome": ["https://cnpj.biz/procura/{termo}"]
# `APIs de consulta de CNPJ`: APIs gratuitas que confirmam pelo número a razão social, a situação e a UF, na ordem de uso. `{cnpj}` são os 14 dígitos.
"APIs de consulta de CNPJ": ["https://brasilapi.com.br/api/cnpj/v1/{cnpj}", "https://open.cnpja.com/office/{cnpj}", "https://minhareceita.org/{cnpj}"]
```

## Instruções

### Passo 1

Cadastrar ou consolidar um perfil na lista de perfis sociais é esta habilidade. A pessoa informa o data source na execução. Sem essa indicação, use a lista de perfis sociais do mapeamento de dados do projeto. O nome de cada propriedade vem desse mapeamento. Este texto usa os conceitos: o título, que é o identificador canônico, o canal, a URL do perfil, o nome exibido, a bio, o link da bio, os seguidores, os seguindo, os posts, as capturas de tela, a pessoa, as Variações de nome, Não confundir com e o contexto da desambiguação. Se a lista não estiver no workspace conectado, pare. Saber se já existe fica com `identificar-duplicata`. Um perfil só não encerra essa checagem: a pessoa relacionada pode estar duplicada na lista de pessoas. Dois registros da mesma pessoa seguem para `mesclar-registro`. Não confundir com não separa essa duplicata. Juntar as páginas do mesmo item fica com `mesclar-registro`. Cravar a grafia de pessoa ou de empresa fica com `definir-grafia`. Esta habilidade normaliza o registro canônico.

### Passo 2

O título é o identificador canônico normalizado.

```mermaid
flowchart LR
  A{Canal?} -->|handle| B["Título sem @ minúsculas sem espaço"]
  A -->|website| C[URL na propriedade]
  C --> D[Título não recebe a URL]
```

Crie o perfil pelo modelo do canal, quando a lista tem um. No WhatsApp, o título é o número no formato internacional, com `+`.

Instagram e canal de handle: o título fica sem `@`, em minúsculas e sem espaços. Website: a URL completa fica na URL do perfil. O título não recebe essa URL. Não invente o título a partir do domínio.

Um print da grafia que mostra um perfil ausente cadastra esse perfil na mesma resposta. Grave o que o print mostra e a lista já tem: o canal, o nome exibido, a bio, o link da bio, os seguidores, os seguindo e os posts. A URL do perfil é a do canal, não o link da bio. O print entra nas capturas de tela. Não grave o print no corpo. Não invente o que o print não trouxe. A pessoa do nome segue `definir-pessoa` e entra na pessoa do perfil. Já existe: use esse perfil. Não crie outro.

O print que a pessoa envia na conversa já é um arquivo salvo no computador, no caminho que a imagem informa. Suba esse arquivo para o Notion, com o nome do handle, do canal e da data, e ponha-o nas capturas de tela do perfil. Só diga que o print não coube se o envio falhar, e então cite o erro. "A imagem só existe na conversa" não é limitação.

### Passo 3

Em Variações de nome, use uma lista de bullets, um nome alternativo por item, e termine cada item com ponto e vírgula. Entram a versão com `@`, a grafia com maiúsculas e minúsculas, o apelido, a URL alternativa da mesma origem, e as formas com e sem sigla e com e sem ano, quando forem do mesmo perfil. Forma que já está na lista não entra de novo. A forma igual ao título normalizado não entra de novo.

### Passo 4

Perfil parecido confirmado como outro perfil: verifique Não confundir com e diga se existe, mesmo sem a pessoa perguntar o esquema. Com segurança, relacione antes de concluir. Sem a propriedade, proponha a relação para o próprio banco. Com o sim, crie a propriedade e só então ligue. Variações de nome não substituem essa relação. A correção não fica só no chat. Sem segurança sobre quais páginas ligar, pergunte antes de salvar. Em Variações de nome, use uma lista de bullets, um nome por item, com ponto e vírgula no fim. Grave só nome, grafia, apelido e forma alternativa do mesmo perfil, inclusive com e sem sigla e com e sem ano. Forma que já está na lista não entra de novo. A diferença permanente vai no contexto da desambiguação, ou na propriedade equivalente, e não substitui Não confundir com. Contato, preço, disponibilidade, resposta, decisão, status, prazo e mudança operacional vão em comentário datado. Com a propriedade específica, não guarde o contexto permanente no corpo nem em observação geral. Não junte esses registros. Cada perfil permanece o seu registro canônico. Sem o contexto, avise e proponha a criação. Não dê a desambiguação por pronta. Não crie essa propriedade de contexto antes do sim.

### Passo 5

Perfil ausente da lista é cadastrado sem perguntar se a pessoa quer o cadastro, também quando a pergunta foi só se ele já existe. Perfil que só aparece como link no texto de outra página está ausente.

Ligue o perfil ao que ele representa. Um perfil que é a conta própria de uma feira entra nos perfis oficiais do grupo de oportunidades dela. Um perfil de uma edição específica entra nos perfis do evento da oportunidade. O perfil da empresa que organiza entra nos perfis da empresa, e o da pessoa, nos da pessoa.

Cada perfil entra só no que representa, e uma mesma feira pode ter o perfil da empresa, o da feira e o da edição. Quando o organizador é uma pessoa física, o perfil dela entra só nos da pessoa, e a skill não cria uma empresa para isso. Sem certeza de qual deles é, ligue à página onde o perfil apareceu e diga na resposta qual ligação ficou em aberto.

Quem organiza a feira ou o evento também é cadastrado, sem perguntar. Procure a organizadora na bio, no link da bio, no regulamento e nos posts do perfil, verifique com `identificar-duplicata` se a pessoa e o perfil dela já existem e cadastre o que faltar: a pessoa com `definir-pessoa` e o perfil dela com esta habilidade, ligado à pessoa. A organização que já está na lista é usada, sem criar outra. O que a fonte não traz, como e-mail ou localidade, a resposta diz que ficou sem fonte, e a falta não adia o cadastro.

A empresa de quem organiza se procura no registro público de CNPJ antes de virar pendência: pelo nome do perfil e pelo nome fantasia, e, quando a organizadora é uma pessoa, pelo nome dela, para achar um MEI. Filtre pela UF da feira.

A busca segue a `Ordem dos canais de execução` das instruções do projeto: o conector ou a linha de comando de CNPJ que a sessão tiver, depois cada API de `APIs de busca de CNPJ por nome` cuja chave existe e, por último, o navegador, em cada página de `Sites de busca de CNPJ por nome`. Cada CNPJ achado se confirma pelo número numa API de `APIs de consulta de CNPJ`, porque o texto de uma lista não é o registro. A resposta diz que meio respondeu e qual faltou, como a chave de uma API.

Achada, a empresa segue `definir-empresa` e entra no organizador. Sem resultado, a resposta diz onde procurou, se a busca foi completa e por que não é prova, como um nome comum, e só então pede o CNPJ à pessoa.

Perfil ligado a uma oportunidade, a um grupo de oportunidades, a quem organiza uma delas ou à empresa do local segue `analisar-perfil-social` na mesma resposta, sem perguntar. A análise decide se a oportunidade combina com a marca, e quem cadastra o perfil de uma feira quer essa resposta.

## Problemas comuns

### Título com arroba

Se você gravar o handle com `@`, maiúscula ou espaço, a busca do título perde o perfil que já existe.

1. Tire o `@`.
2. Grave em minúsculas e sem espaços.
3. A forma com `@` vai para Variações de nome.

### URL de website no título

Se você gravar a URL do website no título, o identificador deixa de ser o nome do perfil.

1. A URL completa fica na URL do perfil.
2. O título não recebe essa URL.
3. Uma URL alternativa da mesma origem vai para Variações de nome.

### Print sem perfil

Se você usar o print só para corrigir a frase, o perfil que ele mostra fica fora da lista de perfis sociais.

1. Busque o handle.
2. Ausente: crie o perfil e grave o que o print mostra.
3. O print entra nas capturas de tela. A pessoa segue `definir-pessoa`.

### Print não anexado

Se você disser que o print só existe na conversa e deixar as capturas de tela vazias, a pessoa precisa reenviar um arquivo que a sessão já tem, e o perfil fica sem a evidência.

1. Ache o arquivo no caminho que a imagem informa.
2. Suba-o para o Notion e ponha-o nas capturas de tela do perfil.
3. Só se o envio falhar, diga o erro e deixe a pendência.

### Cadastro oferecido em vez de feito

Se você disser que o perfil não tem página e perguntar se a pessoa quer o cadastro, ela volta só para dizer sim, e a análise da oportunidade fica para depois.

1. Cadastre o perfil ausente na mesma resposta.
2. Ligue ao que ele representa, como o Passo 5 manda.
3. Perfil de oportunidade, de grupo ou de quem organiza: siga `analisar-perfil-social`.

### Organizadora deixada sem cadastro

Se você cadastrar o perfil da feira e só avisar que a organizadora não está na lista, ou perguntar se a pessoa quer o cadastro dela, a pessoa volta só para dizer sim.

1. Procure a organizadora nas fontes do perfil e verifique com `identificar-duplicata` se a pessoa e o perfil dela existem.
2. Cadastre o que faltar na mesma resposta, a pessoa com `definir-pessoa` e o perfil ligado a ela.
3. Diga na resposta o que cadastrou e o que ficou sem fonte.

### CNPJ pedido sem busca

Se você disser que não sabe se a organização tem CNPJ e pedir o número à pessoa, ela manda você procurar o que o registro público responde.

1. Procure pelo nome do perfil, pelo nome fantasia e pelo nome da pessoa, filtrando pela UF: conector ou linha de comando, depois as APIs de busca com chave e, por último, os sites no navegador.
2. Confirme cada CNPJ pelo número numa API de consulta. Achada, cadastre a empresa com `definir-empresa` e ligue-a ao organizador.
3. Sem resultado, diga onde procurou e se a busca foi completa, e só então peça o CNPJ.

### Parecido juntado

Se você tratar o perfil parecido como o mesmo cadastro, dois perfis viram um.

1. Ligue em Não confundir com na hora. Sem segurança sobre as páginas, pergunte antes de salvar.
2. Grave em Variações de nome a forma que separa a busca.
3. Cada perfil permanece o seu registro canônico. Sem a propriedade, avise e proponha a criação. Não dê por concluído.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Cadastre o Instagram @PerfilExemplo.

O título ficou perfilexemplo. A forma com `@` entrou em Variações de nome. A URL do perfil ficou na propriedade da URL.

### Cadastre o website https://exemplo.com/.

A URL completa ficou na URL do perfil. O título não recebeu essa URL.

### Este perfil parece o outro e é outra conta.

Liguei os dois em Não confundir com na hora. A variação de nome recebeu a forma que separa a busca. Não juntei os registros. Cada perfil permaneceu o seu registro canônico.

## Casos-limite

- A lista de perfis sociais não está no workspace conectado: pare.
- Handle com `@`, maiúscula ou espaço: o título sai sem `@`, em minúsculas e sem espaços.
- Website: a URL completa fica na URL do perfil. O título não recebe a URL.
- Forma já listada em Variações de nome: não entra de novo.
- Perfil parecido que é outro: Não confundir com na hora. A variação separa a busca. Não junte. Sem segurança sobre as páginas, pergunte antes de salvar.
- Sem Não confundir com: avise, proponha a criação e não dê a desambiguação por concluída. Não crie a propriedade antes do sim.
- Só saber se já existe: pare e siga `identificar-duplicata`.
- O print mostra um perfil ausente: crie esse perfil, grave o que o print mostra e ponha o print nas capturas de tela.
- A pessoa pergunta se o perfil já está registrado e ele não tem página: cadastre sem perguntar e ligue ao que ele representa.
- O perfil de feira cita quem organiza e a lista não tem a organizadora: cadastre a pessoa e o perfil dela na mesma resposta, sem perguntar.
- O perfil só aparece como link no texto de uma oportunidade: está ausente. Cadastre, ligue à oportunidade e siga `analisar-perfil-social`.

## Pegadinhas

- O `@` parece parte do nome. No título de handle ele sai. A busca usa a forma com `@` em Variações de nome.
- A URL do website parece o título. Ela fica na URL do perfil.
- Não confundir com parece um comentário no chat. O vínculo entra na propriedade na hora e a variação separa a busca.
- O print parece existir só na conversa. É um arquivo no computador, e a skill o sobe para as capturas de tela.
- O CNPJ de quem organiza parece dado que só a pessoa tem. O registro público lista empresa e MEI pelo nome, e a busca vem antes da pergunta.
- A organizadora parece assunto para perguntar depois. Quem cadastra o perfil da feira cadastra também quem organiza, e o que faltar de dado vira aviso na resposta.
- Um perfil só parece pessoa única. A pessoa relacionada pode estar duplicada na lista de pessoas. Essa checagem fica com `identificar-duplicata`.

## Scripts disponíveis

- `curl -s "<URL de APIs de consulta de CNPJ com {cnpj}>"`: confirma um CNPJ pelo número, sem chave.
- `curl -s -H "<cabecalho>: $<chave>" "<URL de APIs de busca de CNPJ por nome>"`: busca pelo nome, só com a variável da chave definida.
- `.agents/scripts/cnpj-search/cnpj_search.js`: instala `cnpjSearch` na página de busca de um site de CNPJ. `await cnpjSearch.search("<URL de Sites de busca de CNPJ por nome>", "<nome>", { uf: "<UF>" })` devolve os CNPJs achados, os da UF e se a busca foi completa.

1. Rode a busca pelo nome em cada API com chave.
2. Sem resposta, abra a URL do site no navegador, para a verificação dele passar, envie o conteúdo do script pela chamada de JavaScript e chame `search` com cada nome.
3. Confirme cada CNPJ achado com a API de consulta.
