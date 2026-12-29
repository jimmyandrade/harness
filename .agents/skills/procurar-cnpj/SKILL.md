---
name: procurar-cnpj
description: Acha o CNPJ de uma empresa ou de um MEI pelo nome no registro público e o confirma pelo número. Usada quando falta o CNPJ e a pessoa ainda não o informou, antes de listá-lo como pendência ou de pedi-lo, mesmo sem dizer CNPJ. NÃO serve para cadastrar a empresa, nem para gravar o CNPJ, nem para conferir a inscrição estadual.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - completar-despesa-de-compra
    - definir-empresa
    - definir-perfil-social
    - evoluir-habilidade
---

# Procurar CNPJ

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `APIs de busca de CNPJ por nome`: APIs que acham empresa e MEI pelo nome, na ordem de uso. `{termo}` e `{uf}` entram na URL. `chave` é a variável de ambiente com a chave, enviada no cabeçalho `cabecalho`; sem a variável, a API fica de fora.
"APIs de busca de CNPJ por nome": [{"nome": "CNPJá", "url": "https://api.cnpja.com/office?names.in={termo}&address.state.in={uf}", "chave": "CNPJA_API_KEY", "cabecalho": "Authorization"}]
# `Sites de busca de CNPJ por nome`: páginas de busca abertas no navegador, o último meio. `{termo}` entra na URL.
"Sites de busca de CNPJ por nome": ["https://cnpj.biz/procura/{termo}"]
# `APIs de consulta de CNPJ`: APIs gratuitas que confirmam pelo número a razão social, a situação e a UF, na ordem de uso. `{cnpj}` são os 14 dígitos.
"APIs de consulta de CNPJ": ["https://brasilapi.com.br/api/cnpj/v1/{cnpj}", "https://open.cnpja.com/office/{cnpj}", "https://minhareceita.org/{cnpj}"]
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `finance` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Procure pelo nome da empresa e pelo nome fantasia. Quando quem responde pela empresa é uma pessoa, procure também pelo nome dela, para achar um MEI. Filtre pela UF quando ela é conhecida.

### Passo 2

A busca segue a `Ordem dos canais de execução` das instruções do projeto: o MCP conectado ou a linha de comando de CNPJ que a sessão tiver, depois cada API de `APIs de busca de CNPJ por nome` cuja chave existe e, por último, o navegador, em cada página de `Sites de busca de CNPJ por nome`. Um meio que responde com erro ou sem a chave passa para o seguinte.

A busca é pelo vendedor de uma compra de marketplace: o nome que a loja mostra, como o de uma loja oficial, não é a razão social, e a página da loja nem sempre traz o CNPJ. O meio seguinte é a nota fiscal do pedido, que traz a razão social e o CNPJ do emitente e segue `completar-despesa-de-compra`. O site de busca que pede verificação de conexão não se contorna.

### Passo 3

Cada CNPJ achado se confirma pelo número na primeira API de `APIs de consulta de CNPJ` que responde, porque o texto de uma lista não é o registro. Compare a razão social, a situação e a UF com o que se procurava. Não devolva um CNPJ sem essa confirmação.

### Passo 4

A resposta diz o CNPJ confirmado e a fonte, que meio respondeu e qual faltou, como a chave de uma API. Sem resultado, diz onde procurou, se a busca foi completa e por que não é prova, como um nome comum, e só então a pessoa é perguntada.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### CNPJ pedido sem busca

Se você disser que não sabe se a empresa tem CNPJ e pedir o número à pessoa, ela manda você procurar o que o registro público responde.

1. Procure pelo nome da empresa, pelo nome fantasia e, para um MEI, pelo nome da pessoa: MCP conectado ou linha de comando, depois as APIs de busca com chave e, por último, os sites no navegador.
2. Confirme cada CNPJ pelo número numa API de consulta.
3. Sem resultado, diga onde procurou e se a busca foi completa, e só então peça o CNPJ.

### Nome de loja tratado como razão social

Se você buscar o nome de exibição de uma loja de marketplace e tomar o primeiro resultado como a empresa, um homônimo entra no cadastro.

1. Leia a razão social e o CNPJ na nota fiscal do pedido, com `completar-despesa-de-compra`.
2. Confirme o número numa API de consulta.
3. Sem a nota, diga que não confirmou e qual meio resolve: a nota, a chave da API de busca ou o CNPJ informado pela pessoa.

### CNPJ de uma lista

Se você usar o CNPJ que a página de busca mostrou, um homônimo de outra cidade pode entrar no cadastro.

1. Consulte o número numa API de consulta.
2. Compare a razão social e a UF com a empresa procurada.
3. Divergente ou ambíguo: não devolva, e diga os candidatos.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Qual o CNPJ da Estamparia Exemplo, de Salvador?

Procurei pela API de busca, que tem chave, filtrando pela UF BA. Achei um CNPJ e o confirmei na BrasilAPI: a razão social e a UF batem e a situação é ativa. O site de busca não foi aberto.

### Sem a chave da API de busca

A chave da API de busca não existe na sessão, então a pulei e abri o site de busca no navegador. Não achei a empresa. A busca ficou limitada às primeiras páginas, o nome é comum e isso não prova que ela não tem CNPJ. Pergunto à pessoa.

## Casos-limite

- A pessoa já informou o CNPJ: não procure, só confirme pelo número se for usá-lo.
- Vários CNPJs batem com o nome: devolva os candidatos com a UF e a situação, sem escolher um.
- O vendedor é uma loja de marketplace e só o nome de exibição é conhecido: leia o emitente na nota fiscal do pedido.
- Todas as APIs de consulta falham: diga que não confirmou e não devolva o CNPJ como certo.
- A organizadora é pessoa física: procure um MEI pelo nome dela e não crie empresa para isso.

## Pegadinhas

- A busca por nome parece pública. Na API de busca padrão ela exige chave, e sem a chave devolve 401. A consulta pelo número é gratuita.
- O site de busca pode responder com uma verificação de conexão no lugar dos resultados. Abra a página no navegador da pessoa para ela passar e não contorne a verificação.
- O nome de uma loja oficial parece a razão social. É o nome de exibição, e a razão social está na nota fiscal.
- Uma lista de nome comum pode ter mais páginas do que o site mostra. Busca incompleta não prova que a empresa não existe.

## Scripts disponíveis

- `curl -s "<URL de APIs de consulta de CNPJ>"`: confirma um CNPJ pelo número, sem chave.
- `curl -s -H "<cabecalho>: $<chave>" "<URL de APIs de busca de CNPJ por nome>"`: busca pelo nome, só com a chave definida.
- `.agents/scripts/cnpj-search/cnpj_search.js`: `await cnpjSearch.search("<URL de Sites de busca de CNPJ por nome>", "<nome>", { uf: "<UF>" })` devolve os CNPJs achados e se a busca foi completa.

1. Rode a busca pelo nome em cada API com chave.
2. Sem resposta, abra a URL do site no navegador, envie o script pela chamada de JavaScript e chame `search` com cada nome.
3. Confirme cada CNPJ achado com a API de consulta.
