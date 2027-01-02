---
name: diagnosticar-visibilidade-em-ia
description: Use essa habilidade sempre que for diagnosticar o que falta para a marca aparecer, ser citada e recomendada em buscas e em respostas de IA numa sazonalidade, como Black Friday ou Natal, e se o nome de um produto colide na busca, inclusive ao sugerir um nome, mesmo sem dizer GEO ou SEO. NÃO use para medir os números, alterar a loja, decidir mídia paga nem fixar a meta.
metadata:
  author: jimmyandrade
  version: "0.4.1"
  related:
    - medir-visibilidade-em-ia
    - procurar-data-significativa
    - redigir-com-tom-de-voz
---

# Diagnosticar visibilidade em IA

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Superfícies lidas por IA` são o que as IAs leem do negócio e que o diagnóstico confere.
"Superfícies lidas por IA":
  - "dados do catálogo"
  - "políticas legíveis por agentes"
  - "base de conhecimento"
  - "FAQ"
  - "páginas por sazonalidade"
  - "dados estruturados"
# `Grupos de prompts-alvo` são hipóteses. A lista final de prompts é dado do negócio.
"Grupos de prompts-alvo":
  - "sem marca"
  - "sazonalidade"
  - "presença física"
```

## Instruções

As habilidades do plugin `calendar` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Receba a sazonalidade, ou o período, e o negócio. Sem os dois, pergunte e pare.

Ache o início e o fim da janela por `procurar-data-significativa` e diga quantos dias faltam para o início. Janela que já começou ou passou, diga isso: o plano vira o da janela seguinte.

Leia a plataforma da loja pelo primeiro meio que existir na `Ordem dos canais de execução` das instruções do projeto: o MCP conectado, o MCP a conectar, a linha de comando, a API e, por último, o Claude in Chrome, que gasta mais token. Esta habilidade só lê. Não altere a loja.

### Passo 2

Confira cada uma das `Superfícies lidas por IA` e dê a cada uma um estado: em ordem, incompleta, ausente ou não lida.

Quando o negócio usa um canal agêntico, leia o checklist dele como parte do diagnóstico: políticas por atualizar, itens da base de conhecimento publicados e consulta de teste do catálogo. O checklist mostra a configuração, e item publicado não prova que a IA lê.

Superfície que você não conseguiu ler fica como não lida. Não vale como em ordem.

### Passo 3

Confira o nome de cada produto e de cada coleção que a janela vai promover. Busque o nome sozinho e junto do nome da marca, no país e no idioma do público, lidos nas instruções do projeto, com o filtro de conteúdo adulto da busca, como o SafeSearch, ligado e desligado. Sem o país e o idioma, pergunte.

A conferência também roda toda vez que você propõe ou sugere um nome de produto ou de coleção, fora de uma janela, antes de mostrar as sugestões. Não pergunte se a pessoa quer a conferência nem avise que ela falta: faça. Cada nome sugerido chega com o veredito dele e as buscas feitas, e o que colide sai da lista.

Leia só o título, o endereço e o trecho de cada resultado, por categoria: conteúdo adulto, personagem ou obra, outra marca, outro sentido da palavra, e o produto ou a marca. Não abra página de conteúdo adulto.

Resultado oculto pelo filtro, com o nome junto da marca, é sinal de colisão com conteúdo adulto: confirme com o filtro desligado. Dê um veredito por nome, limpo, ambíguo ou colide, com as buscas feitas, o que apareceu, o país e o idioma. Uma busca é uma amostra: diga que o resultado varia por lugar e idioma.

Para o nome ambíguo, proponha desambiguar com o tipo do produto e a marca no título, ou mudar o nome. Para o que colide, proponha mudar o nome. O nome é decisão da pessoa: o parecer de marca e a anterioridade vão para a `propriedade-industrial`, do plugin `legal`, a origem da palavra para a `curadoria-de-referencias-culturais` e o novo nome para a `direcao-criativa`.

### Passo 4

Escolha os `Grupos de prompts-alvo` da janela como hipótese. Leia no mapeamento de dados do projeto, no workspace conectado, a lista de prompts monitorados. Sem a lista, proponha os grupos e diga que a lista final é dado do negócio.

Se o negócio tem loja ou ponto físico, trate a presença física como hipótese de ativo de visibilidade: perfil em mapas, listas de locais, imprensa local e páginas de evento. Só a medição valida.

### Passo 5

Peça os números a `medir-visibilidade-em-ia`: as sessões, os pedidos, a receita e a visibilidade da janela anterior e do mês anterior. Não calcule nenhum.

Sem medição, diga que a visibilidade não foi medida e ponha a medição da linha de base como primeira ação do plano.

### Passo 6

Monte o plano e mostre-o. Cada ação tem:

1. a superfície e a lacuna, com o grupo de prompts que ela atende;
2. o motivo, ligado à janela;
3. a medida de `medir-visibilidade-em-ia` que vai mostrar o efeito;
4. quem faz, e até quando, contando do início da janela.

Ação sem medida não entra. Ordene primeiro o nome que colide ou é ambíguo, porque a página, o anúncio e a IA herdam o nome, depois o que impede a IA de ler a loja, como catálogo e políticas, depois o conteúdo da sazonalidade e por último a presença física.

Texto vai a `redigir-com-tom-de-voz` e arte a quem a faz. Política, artigo da base de conhecimento e produto seguem a skill própria de cada um. Não decida mídia paga nem meta: devolva isso à pessoa.

### Passo 7

Responda com o plano, o estado de cada superfície e o que não foi lido nem medido.

## Problemas comuns

### Checklist lido como visibilidade

Se você disser que a loja está pronta porque o checklist do canal está quase completo, a pessoa entende que a IA já recomenda a marca.

1. Leia o checklist como configuração.
2. Conte o que falta e marque a superfície como incompleta.
3. Diga que a visibilidade só aparece na medição.

### Número calculado no diagnóstico

Se você calcular as sessões ou a receita de IA aqui, o número diverge do que a medição grava.

1. Peça o número a `medir-visibilidade-em-ia`.
2. Sem medição, diga que não foi medido.

### Ação sem medida

Se você puser no plano uma ação que nenhuma métrica mostra, ninguém sabe depois se ela valeu.

1. Ligue cada ação a uma métrica de `medir-visibilidade-em-ia`.
2. Sem métrica, tire a ação.

### Nome conferido só pelo dicionário

Se você conferir o nome só pelo sentido da palavra, ou só com o filtro de conteúdo adulto ligado, o resultado escondido passa por limpo e a marca descobre a colisão depois de o produto estar à venda.

1. Busque o nome sozinho e junto da marca, com o filtro ligado e desligado.
2. Trate o resultado oculto como sinal de colisão e confirme.
3. Dê o veredito por nome, com o que foi buscado.

### Loja alterada pelo diagnóstico

Se você publicar o texto ou mudar um dado do catálogo, o diagnóstico vira execução sem decisão da pessoa.

1. Entregue a ação e quem a faz.
2. Mande o texto a `redigir-com-tom-de-voz`.
3. Deixe a publicação com a pessoa.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### diagnóstico para a Black Friday

achei a janela por `procurar-data-significativa` e disse quantos dias faltavam. As políticas estavam por atualizar e a base de conhecimento tinha 5 de 14 itens publicados, então marquei as duas como incompletas. A visibilidade não tinha sido medida, e a primeira ação do plano foi medir a linha de base.

### já estamos prontos para o Natal?

li o checklist como configuração e contei os 9 itens da base que faltavam. Disse que a prontidão só aparece na medição e entreguei as ações por prazo, sem alterar a loja.

### casaco com nome de ave em tupi

busquei o nome sozinho e junto da marca, no país e no idioma do público, com o filtro de conteúdo adulto ligado e desligado. Com o filtro ligado, a lista saiu oculta. Desligado, só apareciam resultados adultos, lidos só pelo título e pelo trecho. O veredito foi colide, com as buscas e a evidência. Propus mudar o nome, deixei a decisão com a pessoa e mandei o parecer de marca à `propriedade-industrial`.

## Casos-limite

- O nome ainda não está definido: confira cada candidato antes da publicação.
- A janela já passou: faça o plano da janela seguinte e diga isso.
- Não há ferramenta de monitoramento de prompts: o diagnóstico sai, mas a visibilidade fica como não medida.
- O negócio não usa canal agêntico: pule o checklist e confira as superfícies.
- O negócio não tem ponto físico: tire o grupo de presença física.
- A pessoa pede o que investir em mídia paga ou a meta: devolva a decisão a ela.
- A pessoa pede o texto da página: entregue a ação e mande o texto a `redigir-com-tom-de-voz`.

## Pegadinhas

- Sugerir um nome parece só criação. O nome sugerido sem a conferência é escolhido pela pessoa antes de alguém ver se ele colide.
- O checklist do canal de IA mede configuração. Item publicado não prova que a IA lê nem recomenda.
- Superfície não lida não está em ordem.
- Uma consulta manual a uma IA é uma amostra de uma: não prova que a marca aparece.
- O filtro de conteúdo adulto da busca esconde o resultado em vez de mostrá-lo. Nome com resultado oculto não está limpo.
- Uma busca do nome é uma amostra, e o resultado varia por lugar e idioma. O veredito vale para o público informado.
- Presença física é hipótese de ativo. Nenhuma fonte diz que ela faz a IA recomendar a marca.
- A Black Friday e o Natal mudam de dia no calendário: ache a janela antes de contar os dias.
- O nome do negócio, a plataforma e as ferramentas ficam nos parâmetros e no data source, nunca neste texto.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
