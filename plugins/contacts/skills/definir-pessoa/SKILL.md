---
name: definir-pessoa
description: Use essa habilidade sempre que for cadastrar ou atualizar uma pessoa, mesmo sem dizer pessoa. Um print da grafia que mostra uma pessoa ausente entra aqui, e também o perfil de uma pessoa colado em texto ou imagem, ou a notícia de que ela saiu. NÃO use para só checar se já existe, cravar a grafia de quem já está na lista, cadastrar o perfil, cadastrar a empresa, nem apagar sem ordem.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page notion:notion-create-comment
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.34.0"
  related:
    - definir-empresa
    - definir-grafia
    - ler-conversa-no-whatsapp
    - enviar-mensagem-no-whatsapp
    - usar-whatsapp-web
    - definir-perfil-social
    - identificar-duplicata
    - mencionar-pessoa
    - definir-cliente-da-loja
    - definir-janela-de-contato
    - definir-localidade-geografica
---

# Definir pessoa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível, depois nas instruções de usuário. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. Um valor vazio não impõe regra.
```yaml
# `Tipo de armazenamento das pessoas` é `lista do projeto`, a lista do mapeamento de dados, ou `arquivos locais`.
"Tipo de armazenamento das pessoas": "lista do projeto"
# `Endereço das pessoas` é a pasta, nos arquivos locais.
"Endereço das pessoas": ""
# `Identificador do arquivo da pessoa` é o dado que nomeia o arquivo local de cada pessoa, como o e-mail ou o telefone.
"Identificador do arquivo da pessoa": "e-mail"
# `Identificadores secundários da pessoa` lista os dados que também acham o arquivo, como o telefone. Todos apontam para o mesmo arquivo.
"Identificadores secundários da pessoa": []
"Nome do arquivo da pessoa": "<identificador>.json"
# `Fontes para resolver identidade` lista as ferramentas em que achar dados de pessoas (o diretório) antes de perguntar, como agenda, Slack, Atlassian Confluence, Atlassian Jira, GitHub, a fonte de dados, Instagram, Google Contatos ou WhatsApp.
"Fontes para resolver identidade": ""
# `Cadastro na loja` é `sim`, que também cria ou atualiza a pessoa como cliente na loja do projeto, física ou virtual, mesmo sem compra, ou `não`.
"Cadastro na loja": "não"
# `Tipos de público sem cadastro na loja` lista os tipos de público que não viram cliente na loja. Vazio, vale `Cadastro na loja` para todos.
"Tipos de público sem cadastro na loja": []
# `Campo do cliente na loja` é o nome da propriedade da lista de pessoas que guarda o link do cliente na loja. Vazio, o link fica nas notas.
"Campo do cliente na loja": ""
# `Campos da pessoa em arquivo` lista os campos que o arquivo local guarda de cada pessoa. O projeto acrescenta os que o negócio dele usa.
"Campos da pessoa em arquivo": ["nome completo e como a pessoa é chamada", "variações de grafia e transcrições erradas do nome", "papel e time", "e-mail, ID no Slack, login no GitHub e ID da conta no Jira", "pronomes e a fonte deles", "canais e grupos em que ela aparece"]
```
## Instruções

Sem os plugins `messages` ou `retail`, pule a parte deles e diga qual falta. Sem o plugin `voice`, confira a grafia no cadastro.

### Passo 1

Cadastrar ou atualizar uma pessoa na lista de pessoas é esta habilidade. A lista e o nome de cada propriedade vêm do mapeamento de dados do projeto, no workspace conectado. Este texto usa os conceitos: o nome completo, as variações de grafia, os perfis sociais relacionados e a desambiguação, que diz o que um nome ou parte dele não é. Se a lista não estiver nessa conexão, pare. Não use a lista de outro workspace.

Quando o MCP conectado da fonte de dados falta ou falha, siga a ordem de meios das instruções do projeto e só peça o dado à pessoa depois de esgotar os meios que a sessão tem.

No navegador, quando a fonte de dados é o Notion, busque e cadastre por ele, com o login da pessoa, no mesmo workspace e na lista do mapeamento. Busque cada nome na busca do Notion, também por variações, e conte como resultado só a página da lista de pessoas. Crie a página pelo botão de nova página. O título nasce com "Nova pessoa": selecione o título inteiro, com triplo clique, antes de digitar. Grave o telefone na propriedade dele.

Nas observações vai só o contexto estável. O histórico vai em comentário da página, um por fato.

Releia a página criada antes de dizer que gravou e nunca clique em renomear, editar ou excluir propriedade.

Com `Tipo de armazenamento das pessoas` em `arquivos locais`, `Endereço das pessoas` é a pasta, com um arquivo por pessoa, nomeado pelo `Identificador do arquivo da pessoa` exato dela, no `Nome do arquivo da pessoa`, e um arquivo de índice com uma linha por pessoa: nome completo, como é chamada, e-mail, papel, time e o arquivo.
Os campos são os de `Campos da pessoa em arquivo`, e o projeto acrescenta os que o negócio dele usa.

Os `Identificadores secundários da pessoa` também acham o arquivo, pelo índice, e todos apontam para o mesmo: a pessoa nunca ganha um segundo arquivo. Sem o identificador principal, o arquivo nasce com o primeiro secundário que ela tem, e o principal entra no mesmo arquivo quando aparecer.

Os pronomes só se gravam quando a própria pessoa os declarou ou quem usa a habilidade os informou, e a fonte diz qual dos dois foi: sem isso, o campo fica vazio e os textos citam a pessoa sem pronome.
O login e o ID do Jira servem para citar a pessoa com menção real fora do Slack, como `mencionar-pessoa` manda.
O arquivo local também tem o campo `extensions`, que guarda dados de outras habilidades sobre a pessoa, uma entrada por habilidade ou assunto, como o idioma em que ela prefere receber uma revisão.
Esta habilidade não define nem valida o conteúdo de `extensions`: ao atualizar o registro, deixa o campo e tudo o que há nele como estão.

```mermaid
flowchart LR
  Q{O pedido é?} -->|pessoa ausente| A[Cadastre aqui]
  Q -->|grafia de quem já existe| G[definir-grafia]
  Q -->|perfil social| P[definir-perfil-social]
  Q -->|empresa| E[definir-empresa]
  Q -->|só saber se existe| I[identificar-duplicata]
```

Um perfil colado por quem usa a habilidade, em texto ou imagem, é o pedido de cadastro, mesmo sem a palavra cadastrar. A mesma regra vale quando a pessoa só informa uma mudança sobre alguém, como a saída da empresa. Cadastre ou atualize o registro na mesma resposta, antes de responder o resto e sem perguntar. Quem saiu continua registrada: o campo de notas diz isso, para ninguém a indicar como contato. A resposta diz o que foi gravado e onde, ou que nada foi.

### Passo 2

Busque o nome na lista de pessoas, no nome e nas variações, por consulta direta e por busca semântica. Antes de perguntar qualquer dado de identidade, consulte o registro da pessoa. Se faltar, resolva pelas `Fontes para resolver identidade`: consulte cada ferramenta da lista que estiver conectada, pelo nome e, quando houver, pelo e-mail (perfil, autor, login). Um nome parcial, um apelido ou uma grafia estranha, sem e-mail, também se resolve nessas fontes. Compare o cargo, o time e os canais com o assunto da conversa.
Não peça à pessoa que desambigue antes dessa busca.
Pelo MCP conectado, busque só na lista de pessoas, por nome e telefone.
Confirmação que a pessoa admite não lembrar não vale: o nome segue `inferido`.
Só pergunte o que nem o registro nem essas fontes respondem. O telefone de quem escreveu pelo WhatsApp se lê no WhatsApp Web, por `usar-whatsapp-web`, e se grava na hora, sem pendência.
Um candidato único e plausível pelo contexto entra como hipótese `inferido`, com a frase da fonte. Só o que a fonte responde com certeza entra como confirmado.
Com vários candidatos, liste cada um com o que ajuda a diferenciar, como cargo e e-mail, e com outros dados que as fontes tragam, junto da frase em que o nome aparece, e pergunte só qual deles. Nunca pergunte só pelo nome.
O estado `inferido`, a confirmação e a entrada contrariada seguem `definir-grafia`.

```mermaid
flowchart LR
  B{Quantas casam?} -->|uma| U[Use essa]
  B -->|várias| L[Liste com o que diferencia e não crie]
  B -->|nenhuma| C[Crie a página]
```

### Passo 3

O nome completo é o nome da pessoa. O handle não entra nesse nome, e o grupo, a empresa ou a comunidade em que a pessoa foi vista também não, nem entre parênteses: isso sugere um vínculo que ninguém confirmou. Não invente e-mail, telefone, pronome, tipo de público nem empresa.

Telefone vai no formato internacional. Celular do Brasil tem 9 dígitos depois do DDD: o contato antigo do WhatsApp mostra o número sem o 9. Número de 8 dígitos começado por 6, 7, 8 ou 9 pode ser celular sem o 9, ou pode ser o número que o WhatsApp realmente mostra.

Confirme o número no WhatsApp na mesma rodada, por `usar-whatsapp-web`: procure a conversa pelo nome e pelo número, com e sem o 9, leia o número nos dados do contato e grave exatamente como ele aparece lá. Só acrescente o 9 quando o WhatsApp não puder ser consultado, dizendo que o acrescentou. Não deixe "a confirmar" no comentário nem peça a confirmação à pessoa quando ela diz que já conversou com o contato, ou quando a sessão tem o WhatsApp Web. Pergunte só se a busca não achar a conversa ou se o número não for celular.

Com `Cadastro na loja` em `sim`, o cliente da pessoa na loja segue `definir-cliente-da-loja`, e o link dele vai em `Campo do cliente na loja`, ou nas notas quando o campo está vazio. Tipo de público em `Tipos de público sem cadastro na loja` não ganha cliente nem pendência. Quem só apareceu num grupo e ainda não foi abordada está no começo do funil: o cliente na loja espera a conversa direta, e a resposta diz isso em vez de criá-lo.

Todo perfil social que a pessoa informar, em link, print ou handle, como o LinkedIn, o Instagram ou o WhatsApp que ela passou para contato, é cadastrado por `definir-perfil-social` na mesma resposta e relacionado nos perfis sociais relacionados. O link do perfil nunca vai nas notas, e a skill não deixa o perfil de fora.

A pessoa só entra na lista com nome e sobrenome, porque sem o sobrenome não há como desambiguar. Quem aparece só com o primeiro nome, como um participante de grupo no WhatsApp, fica só com o perfil social, cadastrado por `definir-perfil-social` com o nome que o perfil exibe e sem relação com pessoa. A página da pessoa nasce quando o sobrenome aparecer, por `identificar-duplicata`.

Quem conversou direto com o negócio entra sem sobrenome: o nome do perfil no título e o sobrenome pendente em comentário.

Em contexto de negócio, parceria, fornecimento ou curadoria, veja se a pessoa já tem perfil de LinkedIn nos perfis sociais. Sem perfil, peça o link quando ajudar a rastrear, sem travar o cadastro.

Não grave o print no corpo.

Crie a página pelo modelo da lista de pessoas, quando a lista tem um: o conteúdo dele guia o cadastro. A criação pelo conector não aplica o modelo sozinha: leia o modelo e reproduza o conteúdo e as propriedades dele na página nova, na mesma rodada.

Antes de gravar, leia a descrição de cada propriedade no esquema da lista: ela diz o que é obrigatório e o que não vai em cada campo.

Preencha a localidade com a cidade que a fonte sustenta, como a do perfil comercial do contato, a da empresa ou do ponto de contato presencial que a liga ao negócio, ou a que quem usa a habilidade diz que a pessoa mora, e faça isso na mesma rodada. A cidade que não está na lista de localidades é cadastrada por `definir-localidade-geografica` antes de ligá-la. Com só a cidade e o estado, grave-os também no endereço de entrega, sem inventar rua nem número, para que o endereço não fique vazio. Sem fonte, pergunte a cidade a quem usa a habilidade na resposta do cadastro, sem travá-lo.

Grave como confirmado só o que veio direto da pessoa que usa a habilidade ou de uma fonte que respondeu com certeza. Nunca invente papel, time nem apelido. Sem e-mail em nenhuma fonte, o e-mail fica como pendência no registro.

Antes de encerrar, passe por cada propriedade da lista de pessoas e preencha a que uma fonte responde: telefone, e-mail, as empresas relacionadas e as que ela possui, os perfis sociais e os canais, a localidade, o tipo de público, as etiquetas de contato, o cliente na loja, as variações de grafia e o campo de não confundir com quando há homônimo na lista.

A empresa segue `identificar-duplicata` e `definir-empresa`, e o perfil segue `definir-perfil-social`. Ser dona da empresa só se grava quando a pessoa ou uma fonte diz isso. O nome que o WhatsApp mostra só indica a empresa relacionada.

Quando uma pessoa ou uma empresa indica esta pessoa, ou esta pessoa indica outra pessoa ou uma empresa, a indicação liga as duas páginas por relação, e o comentário não substitui a relação. Use a relação de indicação que o mapeamento de dados tem, como a da negociação ou a das empresas relacionadas. Sem relação para o par, não crie propriedade: diga a limitação e recomende o campo na resposta, e registre quem indicou nas observações até lá.

A empresa que o cadastro cita e que `identificar-duplicata` não acha na lista de empresas é cadastrada por `definir-empresa` na mesma rodada, sem perguntar. O papel que alguém tem na empresa, a pessoa entre as responsáveis e a leitura de volta seguem essa habilidade, e o papel entra também no campo de papel da pessoa, ou nas observações quando a lista não tem o campo.

O que nenhuma fonte responde fica pendente, e a resposta diz qual propriedade e por quê. Quando algo precisa ir à pessoa, use o canal que já existe: sem e-mail e com WhatsApp, mande pelo WhatsApp, por `enviar-mensagem-no-whatsapp`. Só sem nenhum canal, peça o contato.

A transcrição errada do nome, o apelido e a grafia inferida seguem `definir-grafia`. O nome completo fica com o canônico, e a transcrição não vira o nome. Ao atualizar um registro, mude o campo pontualmente: nunca regrave o registro inteiro descartando campos já confirmados ou o conteúdo de `extensions`. Todo texto que nomeia a pessoa usa como ela é chamada, e não o primeiro nome do nome completo quando os dois divergem.

O nome civil, o nome social e qual deles vai em cada uso seguem `definir-grafia`.

O nome que o comprovante traz, como o do pagador, é o nome civil e vai na propriedade do nome civil. O título leva como a pessoa é chamada seguido do sobrenome, e o apelido e o nome civil entram nas variações de grafia. Quando só o perfil ou a conversa mostra o apelido, pergunte como ela é chamada em vez de pôr o nome civil no título.

A janela de contato, os dias e os horários em que a pessoa não deve ser contatada, segue `definir-janela-de-contato`: grave nela quando quem usa a habilidade a informar, e confira nela antes de contatar a pessoa.

### Passo 4

Citar uma pessoa num texto publicado, com menção real, segue `mencionar-pessoa`.

## Problemas comuns

### Cadastro só com o nome

Se você criar a página só com o nome, a pessoa fica sem o telefone, a empresa e o perfil que as fontes já respondiam, e o próximo cadastro volta a perguntar.

1. Passe por cada propriedade da lista antes de encerrar.
2. Preencha as que uma fonte responde e deixe a pendência dita no relatório, com a propriedade e o motivo.
3. Telefone de quem tem conversa no WhatsApp se lê nos dados do contato, também de um membro de grupo: peça a leitura à sessão do WhatsApp Web.

### Desambiguação pedida antes da busca

Se você perguntar à pessoa quem é um nome ambíguo, ou listar o nome como pendente, antes de pesquisar, ela responde o que o diretório e as fontes já mostravam.

1. Pesquise no mesmo turno, no diretório e em cada ferramenta de `Fontes para resolver identidade`, pelo nome e pelo e-mail.
2. Compare cargo, time e canais com o assunto da conversa.
3. Um candidato plausível entra como `inferido`, com a frase.
4. Só pergunte ou liste como pendente o que sobrar, com os candidatos já pesquisados.

### Texto emendado no cadastro pelo navegador

Se você digitar sem selecionar o texto que já está no campo, como o título "Nova pessoa" ou uma propriedade com valor, o novo texto se junta ao antigo e a lista ganha um registro errado.

1. Entre no campo clicando no valor, nunca no nome da propriedade, que abre o menu de renomear e excluir. Depois dê triplo clique para selecionar tudo e digite.
2. Confira que a página aberta é a da pessoa antes de editar: a busca guarda o termo anterior e o primeiro resultado pode ser outro.
3. Releia o texto da página depois de gravar e corrija na mesma rodada, sem criar outra página.

### Página criada sem o modelo e sem as propriedades

Se você criar a página pelo conector só com o nome e o telefone, ela nasce sem o modelo, sem a localidade, sem as etiquetas e sem o cliente na loja, e a pessoa aplica tudo à mão.

1. Leia o modelo da lista e reproduza o que ele pede.
2. Passe por cada propriedade, como o Passo 3 manda, e preencha a que uma fonte responde.
3. Releia a página e diga cada propriedade preenchida e cada pendência.

### Pessoa ausente só na frase

Se você corrigir o nome na frase e não cadastrar a pessoa que o print mostrou, ela continua fora da lista de pessoas.

1. Busque na lista de pessoas.
2. Nenhuma casa: crie a página com o nome completo.
3. O handle fica no perfil, não no nome.

### Perfil colado e respondido sem cadastrar

Se você ler o perfil colado, usar a informação na resposta e não gravar o registro, a pessoa continua fora do diretório e o próximo turno repete a pergunta.

1. Chame esta habilidade no mesmo turno em que o perfil chegar, antes de seguir com o assunto.
2. Pessoa nova: crie. Pessoa já registrada: mude só o campo que o perfil trouxe.
3. A saída da empresa entra nas notas, e o registro fica.
4. Não pergunte se deve gravar. Depois, diga o que gravou.

### Primeiro nome virou pessoa

Se você criar a página de quem só mostrou o primeiro nome, ou puser o grupo no título, como "Ana (Grupo de Moda)", a lista ganha uma pessoa que ninguém consegue desambiguar e que parece trabalhar no grupo.

1. Sem sobrenome nem conversa direta, cadastre só o perfil social, com o nome exibido, por `definir-perfil-social`.
2. Crie a página da pessoa quando o sobrenome ou a conversa direta aparecer.
3. O grupo e a data em que a pessoa respondeu vão em comentário do perfil, não no título.

### Handle no nome

Se você gravar o arroba no nome completo, o perfil vira a pessoa.

1. O nome completo é o nome da pessoa.
2. O handle segue `definir-perfil-social`.
3. Relacione o perfil nos perfis sociais relacionados.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o print do Instagram anaexemplo.oficial, com o nome Ana Exemplo, e ela ainda não está na lista de pessoas.

Busquei na lista de pessoas e não havia Ana Exemplo. Criei a página com o nome completo Ana Exemplo. O handle anaexemplo.oficial não entrou no nome. O perfil seguiu definir-perfil-social.

### cadastre a Bia, atendente da Seguradora Exemplo, que não está na lista de empresas

Busquei a pessoa e a empresa, e nenhuma existia. Criei a página da Bia e, por `definir-empresa`, a da Seguradora Exemplo, com a Bia nas pessoas responsáveis. Li as duas de volta e disse que a cidade da empresa ficou pendente.

### cinco participantes de um grupo de WhatsApp mostraram interesse numa fanzine, dois com nome e sobrenome

Criei a página só da Ana Exemplo e da Bia Moreira, com a cidade onde cada uma mora. Os que só mostraram o primeiro nome e o número sem nome ficaram só em perfis sociais, no canal WhatsApp, e ninguém foi cadastrado como cliente na loja. O que cada um disse no grupo ficou em comentário datado.

## Casos-limite

- A lista de pessoas não está no workspace conectado: pare.
- Só o primeiro nome, sem conversa direta: só o perfil social.
- A empresa citada não está na lista de empresas: cadastre por `definir-empresa` na mesma rodada, sem perguntar.
- Já existe uma pessoa: use essa página. Não crie outra.
- Há mais de uma: liste. Não crie.
- O print traz handle e nome: o nome fica aqui. O perfil segue `definir-perfil-social`.
- O pedido é só a grafia de quem já está na lista: siga `definir-grafia`. Não crie outra página.
- O perfil colado tem poucos campos: grave os que vieram e deixe o resto vazio. Não espere o perfil completo.
- A pessoa saiu da empresa: atualize ou crie o registro com a nota. Não apague.
- Dois registros têm nomes parecidos, como Ana Souza e Ana Souza Lima: não marque pelo primeiro resultado. Confira pelo assunto da fala e pelo perfil nas fontes. Na dúvida, liste os candidatos com o que os diferencia, como cargo e e-mail, e pergunte.

## Pegadinhas

- O número de 8 dígitos parece celular sem o 9. O WhatsApp pode mostrar o contato sem o 9, e esse é o número que vale: acrescentar o 9 por conta própria grava um número errado. A loja, que recusa o de 8 dígitos, recebe o mesmo número com o 9, e a lista guarda o que o WhatsApp mostra. A conversa que a pessoa diz ter tido com o contato é a fonte para confirmar o número: leia-a no WhatsApp Web antes de gravar o telefone como pendente.

- Um perfil colado parece só contexto para a resposta. É o pedido de cadastro: grave no mesmo turno.
- O nome exibido com o nicho parece o nome completo. O nome completo é o nome da pessoa. O restante fica no perfil.
- O handle parece o título da pessoa. Ele fica no perfil.
- O primeiro nome do nome completo nem sempre é como a pessoa é chamada: um texto que usa o primeiro nome erra o nome dela.
## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
