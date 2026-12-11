---
name: lancar-despesa-da-empresa
description: Use essa habilidade sempre que for buscar ou registrar gasto da empresa, inclusive o que a pessoa mandou pagar, e nota, recibo, comprovante ou transação lidos de imagem sem pedido escrito. NÃO use para venda, gasto pessoal, cadastrar oportunidade, atualizar inscrição, criar tarefa, montar agenda nem cadastrar ativo.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page notion:notion-create-comment
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.17.0"
  aliases:
    - definir-despesa
    - lancar-despesa
  related:
    - anexar-arquivo-no-notion
    - completar-despesa-de-compra
    - conciliar-recebimento
    - contornar-falha-de-ferramenta
    - definir-ativo-imobilizado
    - definir-cartao
    - definir-empresa
    - definir-grafia
    - definir-lancamento-financeiro
    - definir-prestacao-de-contas
    - escrever-valor-monetario
    - identificar-duplicata
    - identificar-pagamento
    - lancar-despesa-pessoal
    - ler-pagamentos-da-plataforma
    - procurar-email
    - reconhecer-imagem
    - registrar-aporte-ou-retirada
---

# Lançar despesa da empresa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Moeda` é a moeda das contas.
"Moeda": "BRL"
# `Moedas estrangeiras` lista as outras moedas em que a empresa paga.
"Moedas estrangeiras": []
```
## Instruções

### Passo 1

Pagamento, taxa, comprovante, custo, investimento, boleto, Pix, fatura ou inscrição paga é esta habilidade. A pessoa informa o data source na execução. Sem essa indicação, use a lista do mapeamento de dados do projeto. O nome de cada propriedade vem desse mapeamento. Se a lista de despesas e investimentos não estiver no workspace conectado, pare. Não use a lista de outro workspace. A relação com `definir-ativo-imobilizado` é rastrear o lançamento financeiro que originou a compra ou aquisição do ativo. A página do bem fica naquela habilidade. Não crie a página do ativo aqui.

```mermaid
flowchart LR
  Q{O pedido é?} -->|gasto da empresa| A[Lança aqui]
  Q -->|venda ou frase mista| L[definir-lancamento-financeiro]
  Q -->|página do bem durável| I[definir-ativo-imobilizado]
```

Venda ou frase que mistura venda, gasto e estoque segue `definir-lancamento-financeiro`. Conciliar um extrato ou prestar contas de um repasse segue `definir-prestacao-de-contas`. Esta habilidade grava o gasto da empresa.

Antes da primeira chamada no Notion, identifique o tipo da entidade pelo mapeamento ou pelo contexto estruturado. Não deduza o tipo só pelo título ou por um UUID.

```mermaid
flowchart LR
  A{Entidade identificada} -->|fonte de dados ou relação dataSourceUrl| S[notion_load_data_source com a URL da fonte]
  A -->|banco identificado como banco| B[notion_load_database com a URL do banco]
  A -->|página ou modelo| P[notion_load_page com a URL da página]
  A -->|tipo incerto| C[Confirme no mapeamento ou no contexto antes de chamar]
```

Preserve as URLs retornadas. Não transforme o UUID de uma fonte em URL de banco ou página. Um modelo é uma página: seu `parent.url` identifica a fonte, não a URL do banco. Leia o esquema da fonte antes de consultar ou gravar suas propriedades. Confira nele cada nome do mapeamento. Um nome que o esquema não mostra, como um título renomeado, não entra na consulta nem na gravação: ache a equivalente pelo tipo e pela descrição, como a única de tipo título, use o nome do esquema e avise a divergência para corrigir o mapeamento. Sem equivalente seguro, pergunte antes de gravar.

Erro genérico de acesso descreve a chamada que falhou, não prova a causa nem a falta de acesso ao banco. Confira os argumentos e o tipo da entidade, e corrija a chamada só com evidência de incompatibilidade: não repita a mesma chamada, não alterne carregadores por tentativa e não contorne uma negativa real.

Uma leitura bem-sucedida prova a leitura desse recurso, não a escrita. Com a fonte carregada, continue a busca de duplicata e o fluxo do gasto, sem pedir liberação de um acesso cuja ausência não foi demonstrada. Se a chamada correta continuar bloqueada, informe a operação e o erro, diga que a causa não foi informada e não afirme que houve lançamento.

Quando a pessoa disser que o gasto saiu de uma conta de pagamento, como o Mercado Pago, ou de uma plataforma que cobra, como o Airbnb, ou faltar valor, data, hora, recebedor ou comprovante, leia o extrato ou a página de pagamentos antes de perguntar e de deixar a data vazia: abra o detalhe e baixe o comprovante como `conciliar-recebimento` faz com a venda. Lançar do extrato ou pagar pela conta já autoriza baixar o comprovante, sem pedir sim.

Um pagamento que pode ter quitado mais de uma cobrança da mesma recebedora se concilia lendo os e-mails dela do período, por `procurar-email`, numa linha do tempo de data, fatura e valor. O e-mail não diz qual cobrança cada pagamento quitou: confira na página de transações da plataforma. Sem isso, a ligação é dedução.

A sessão de navegador da pessoa vale como acesso. Só deixe o pagamento pendente depois de abrir a página e não achar a cobrança, e diga isso.

Pagamento de plataforma, como o Airbnb: leia a lista e o recibo de cada pagamento por `ler-pagamentos-da-plataforma`.
Cada pagamento é um lançamento: uma reserva prorrogada tem um para a reserva inicial e um para cada diária extra, e o período que a lista mostra é o da reserva, não o do pagamento.
Cite a lista de pagamentos como fonte, não o link do recibo, e anexe o PDF.

Cruze a descrição da pessoa com as movimentações do dia. Uma compatível é a evidência, e mais de uma, ou nenhuma, vira pergunta com as candidatas. O extrato não traz o produto nem a finalidade. No navegador, não acione a ação de imprimir: ela trava a aba.

Conclua a preparação antes de buscar ou gravar o lançamento. Quando a entrada já vem de `reconhecer-imagem`, reutilize a leitura entregue; não chame a mesma leitura de novo. Confira os nomes tanto na evidência quanto no comando original, inclusive os de pessoa sócia em uma exclusão de item pessoal.

```mermaid
flowchart LR
  A{Imagem ainda sem leitura?} -->|sim| B[reconhecer-imagem]
  A -->|não| C{Nome de pessoa ou empresa ainda sem conferência?}
  B --> C
  C -->|sim| D[definir-grafia]
  C -->|não| E[Busque o lançamento e grave só o confirmado]
  D --> F{Identidade resolvida?}
  F -->|sim| E
  F -->|não| G[Pergunte qual registro antes de gravar]
```

### Passo 2

Busque antes de criar, sem pedir autorização para a leitura. Compare recebedor e suas variações de nome, documento ou cobrança, valor, data e meio de pagamento. Um valor igual sozinho não confirma duplicata. Uma nota e um print da mesma transação são evidências de um lançamento, não duas despesas.

```mermaid
flowchart LR
  A[Busca o lançamento] --> B{Mesmo gasto?}
  B -->|sim| C[Reutiliza e complementa evidências]
  B -->|duvidoso| D[Pergunta sem criar outro]
  B -->|não encontrado| E{Gasto da empresa?}
  E -->|confirmado ou inferível do contexto| F{Identificação, classificação e dados financeiros suficientes?}
  E -->|incerto| G[Pergunta se é gasto da empresa]
  E -->|pessoal| H[lancar-despesa-pessoal]
  F -->|sim| I[Registra nesta execução]
  F -->|não| J[Pergunta só o dado ausente]
  G --> K{A pessoa confirmou?}
  K -->|sim| F
  K -->|não| H
```

A inferência precisa de evidência no contexto da empresa, no produto ou na finalidade informada. Ter um comprovante ou um CPF não basta. Não exija a palavra "lançar".

### Passo 3

Antes de qualquer gravação, confira e marque este checklist com o que a evidência e o contexto já sustentam:

- [ ] Produto ou serviço exato e finalidade do gasto, confirmados pela pessoa ou discriminados na evidência.
- [ ] Natureza pessoal ou da empresa, sem confundir quem pagou com quem deve.
- [ ] Dados necessários à categoria e aos vínculos aplicáveis no mapeamento: por exemplo, o veículo ou a obrigação a que o gasto pertence.
- [ ] Valor, datas e situação do pagamento sustentados pela evidência, conforme o tipo de cobrança.
- [ ] Evidência lida e separada do comando, sem nova leitura.
- [ ] Nomes de pessoa ou empresa usados no lançamento conferidos no cadastro.
- [ ] Busca de duplicata concluída antes de criar.

O recebedor e a modalidade Pix não identificam o produto nem sua finalidade. Dizer apenas “despesa pessoal” ou “despesa da empresa” só confirma a natureza.

Antes de perguntar, procure o produto e a finalidade no contexto, nos registros relacionados e no e-mail da pessoa, por `procurar-email`: a recebedora costuma mandar recibo, fatura ou nota. Reúna as perguntas que a busca não respondeu, espere as respostas e só depois grave. Não repita perguntas já respondidas nem exija campos sem relação com o gasto. Não use nome genérico de recebedor como substituto da identificação.

Quem pagou é quem arcou com o dinheiro, não o titular da conta. Um débito da empresa pode sair do dinheiro de outra pessoa que só passou pela conta, como a venda dela numa maquininha da empresa. Quando essa pessoa aceitou arcar com o débito, grave-a como pessoa pagadora e conte nas observações de onde veio o dinheiro. Sem esse aceite, pergunte: o valor é uma dívida com ela.

O viajante e o final do cartão que um recibo mostra não provam quem pagou: grave-os como lidos e deixe a pessoa pagadora como pendência até o extrato do cartão ou da conta confirmar.

A pessoa pagadora e a conta que pagou não apontam pessoas diferentes sem motivo: quando a conta é de uma pessoa e nada diz que outra arcou com o dinheiro, a pessoa pagadora é a titular dessa conta.
Se as duas já divergem, corrija a pessoa pagadora pela conta e conte a correção nas observações.

Estorno, reembolso, cancelamento com devolução, ressarcimento ou auxílio de terceiro é tratado pelo agente `contabilidade`, e o parecer dele vai à pessoa antes de o lançamento seguir.

Compra online ou no cartão, com recebedora, comprovante ou pagador por completar, segue `completar-despesa-de-compra`, e o cartão fica em `definir-cartao`.

Antes de deixar a categoria de custo vazia, busque na lista que a propriedade de categoria aponta, pelo produto e pela finalidade confirmados, e pelas variações e grafias da categoria. Sem propriedade de categoria no mapeamento, informe a limitação; não crie estrutura nem grave uma categoria inventada no corpo. Isso não impede registrar um gasto já identificado com os vínculos disponíveis.

```mermaid
flowchart LR
  A[Busca a categoria pelo produto e pela finalidade] --> B{Quantas servem?}
  B -->|uma| C[Vincula a categoria existente]
  B -->|mais de uma| D[Propõe a mais específica e pergunta]
  B -->|nenhuma| E[Propõe criar uma categoria com nome e grupo]
  E --> F{A pessoa autorizou?}
  F -->|sim| G[Cria na lista de categorias e vincula]
  F -->|não| H[Grava sem categoria e entrega a proposta como pendência]
```

A categoria nova segue o padrão de nome e de grupo das categorias que já existem na lista. Não force uma categoria vizinha só porque o grupo combina.

A placa serve para localizar o veículo existente, não para preencher o título, a descrição ou as observações da despesa. Associe a mesma despesa ao veículo pela relação mapeada, conferindo também o lado do veículo; a relação pode existir só nesse lado. A viagem é outro vínculo: preserve a associação confirmada para a prestação de contas, sem substituir a relação com o veículo.

```mermaid
flowchart LR
  V[Localiza o veículo pela placa] --> R{Relação mapeada disponível em algum lado?}
  R -->|sim| S[Associa a mesma despesa ao veículo e confere o vínculo salvo]
  R -->|não| P[Informa a limitação e propõe o vínculo sem alterar a estrutura]
```

A falta da relação não autoriza copiar a placa para texto livre nem declarar a associação concluída. Ao corrigir um lançamento, preserve valor, pagamento, comprovantes e viagem; retire a placa redundante do texto sem criar outra despesa.

Quem recebeu e de qual conta saiu o dinheiro segue `identificar-pagamento`: ele vincula a empresa recebedora e a conta de origem à mesma despesa, sem bloquear o lançamento quando a conta ainda não foi identificada.

A conta que pagou sai da origem do comprovante desta transação, conferida no cadastro de contas: um CPF na origem é conta de pessoa física, e o CNPJ no nome é conta da empresa. Não copie a conta de outra despesa da mesma recebedora, porque a origem muda de um pagamento para o outro.

O dinheiro de pessoa ligada que paga direto à recebedora, sem passar pela conta da empresa, deixa a despesa com a pessoa como quem pagou e a conta pessoal dela como conta que pagou. A contrapartida entre a pessoa e a empresa segue `registrar-aporte-ou-retirada`.

Grave os dados nas propriedades mapeadas, não no corpo. Separe a data do documento da data de pagamento. Não invente valor, data, conta, finalidade, categoria nem parcelas. Um valor ou uma data que a pessoa informa de memória e que diverge da evidência, como o extrato ou o comprovante, não substitui o da evidência: grave o da evidência e aponte a diferença na resposta.

Desconto por antecipação, juros e multa mudam o valor pago, não o original: grave o valor cheio da cobrança no valor original e o efetivamente pago no valor final. Juros e multa vão nos campos deles quando a evidência os separa. Campo opcional ausente fica pendente; produto, finalidade e informação necessária à classificação não são opcionais. Preserve o modelo da página.

Anexe os originais na propriedade mapeada de comprovantes na mesma execução do lançamento, sem novo reconhecimento e sem pedir confirmação adicional. O arquivo local sobe como `anexar-arquivo-no-notion` manda. Recupere os anexos já enviados do histórico antes de declarar que estão inacessíveis. Use a referência de arquivo aceita pela ferramenta: um ID de anexo da conversa não é um ID de arquivo do Notion.
Erro de arquivo não encontrado exige conferir a referência original e usar o formato suportado, sem pedir novo envio nem tratar a falha como falta do comprovante. Se a ferramenta recusar o arquivo enviado ao criar a página, crie a página sem o anexo, com a conciliação em `A conciliar`, anexe o arquivo ao lançamento já criado e confira o anexo na página salva antes de marcar como comprovado.

Anexo que não aparece na página salva, ou envio que a rede bloqueou, é dito à pessoa com o motivo e o que ela precisa liberar, e a despesa não segue como comprovada. O arquivo já anexado se relê pelas ferramentas de download do conector, porque o link assinado expira; a falha segue `contornar-falha-de-ferramenta`.
Ao complementar, mantenha as evidências e os dados confirmados já gravados, e pergunte sobre conflito antes de sobrescrevê-los. Uma transação ainda em processamento não equivale a conciliação concluída; uma cobrança sem confirmação não equivale a pagamento.

Todo comprovante fica no Notion antes de ir por e-mail ou mensagem: primeiro grave, depois envie, e o anexo sai do arquivo da despesa.

Pagamento numa moeda de `Moedas estrangeiras`: grave o valor na moeda estrangeira, o câmbio, a data e a fonte do câmbio, e o valor convertido na `Moeda`. Sem o câmbio na evidência, pergunte. Não invente o câmbio. A moeda de um valor lido com cifrão e sem sigla vem da ordem de `escrever-valor-monetario`.

### Passo 4

Confira o registro salvo, os anexos na propriedade de comprovantes e os vínculos da empresa recebedora, do veículo e da viagem aplicáveis ao gasto. Só remova a pendência de anexo e atualize a conciliação depois de confirmar a gravação das evidências. Entregue a página do lançamento e as pendências, distinguindo o dado que falta de um cadastro ainda não encaminhado. Diga o que foi encontrado, criado ou complementado; não apresente transcrição como lançamento. A página do bem e a separação entre ativo e estoque ficam com `definir-ativo-imobilizado`.

## Problemas comuns

### Nome ditado gravado como pessoa

Se você registrar o nome do comando de voz sem conferir o cadastro, a despesa pode atribuir a parcela pessoal à pessoa errada.

1. Preserve a leitura do comprovante separada do comando.
2. Resolva a grafia com `definir-grafia` antes da escrita.
3. Retome o lançamento com o nome e o registro confirmados.

### Comprovante sem identificação do gasto

Se você gravar só com recebedor, valor e data, a despesa entra sem saber o que foi comprado nem como categorizá-la.

1. Confira o checklist antes de gravar, inclusive ao complementar um registro.
2. Procure o produto ou serviço e a finalidade no e-mail da pessoa, por `procurar-email`, e nos registros relacionados.
3. Pergunte só o que a busca não respondeu, como a finalidade e os dados de classificação ainda ausentes.
4. Espere a resposta e atualize o mesmo lançamento, preservando o comprovante e sem duplicar.

### Discrepância tratada como erro de digitação

Se você corrigir sozinho o identificador que diverge do cadastro, a pessoa não sabe que a chave ou o documento mudou, e um golpe passa como engano.

1. Compare a chave Pix, o CNPJ, o nome e a instituição do comprovante com o cadastro da recebedora.
2. Consulte o CNPJ no registro público, como `identificar-pagamento` manda. Se for a mesma empresa, atualize o cadastro e diga a fonte.
3. Sem essa confirmação, mostre os dois valores lado a lado e avise que pode ser golpe.
4. Corrija depois da decisão da pessoa.

### Categoria deixada vazia

Se você deixar a categoria de custo vazia sem buscar nem propor, a despesa fica fora dos totais por categoria e a pessoa tem de descobrir sozinha o que falta.

1. Busque a categoria pelo produto e pela finalidade.
2. Proponha a existente que serve ou, sem nenhuma, uma categoria nova com nome e grupo.
3. Vincule depois do aceite. Sem aceite, entregue a proposta como pendência.

### Ativo criado na despesa

Se você criar a página do bem nesta habilidade, o lançamento e o ativo se misturam.

1. Rastreie o lançamento que originou a compra.
2. A página do bem fica em `definir-ativo-imobilizado`.
3. Não crie o ativo aqui.

### Lançamento inventado

Se você inventar valor ou data, o lançamento deixa de ser a origem da compra.

1. Busque antes de criar.
2. Compare documento, recebedor, valor e data.
3. Registre só os dados da evidência e do contexto confirmado.

### Comprovante só transcrito

Se você parar na transcrição de uma despesa inferível ou confirmada, o gasto não entra na lista.

1. Busque o lançamento sem perguntar.
2. Siga a decisão do passo 2.
3. Confira a gravação antes de dizer que lançou.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### rastreie o lançamento dessa máquina

O lançamento que originou a compra é este. A página da máquina fica em `definir-ativo-imobilizado`. Não criei o ativo aqui.

### uma nota de tecido e o print da mesma compra no cartão; o gasto da empresa foi confirmado e ainda não está lançado.

Busquei pelo recebedor, documento, valor e data. Registrei um lançamento com as duas evidências. Não fiz dois lançamentos nem inventei a finalidade do tecido.

### o comprovante traz financeiro@empresa.com e o cadastro da recebedora guarda financeiroo@empresa.com

Avisei que as duas chaves diferem por uma letra e que isso pode ser tentativa de golpe, com as duas lado a lado. Esperei a pessoa dizer qual é a certa, corrigi o cadastro e contei o que mudou.

## Casos-limite

- A lista de despesas e investimentos não está no workspace conectado: pare. Não use a lista de outro workspace.
- O pedido é a página do bem durável, a compra de item controlável ou a separação entre ativo e estoque: `definir-ativo-imobilizado`. Não crie o ativo aqui.
- Falta conta de origem opcional, mas a identificação, a classificação e os dados financeiros estão sustentados: registre e entregue a pendência, sem adivinhar.
- Valor, data e natureza da empresa estão confirmados, mas falta o que foi pago ou sua finalidade: procure no e-mail e nos registros relacionados. Só pergunte e aguarde, antes de gravar, o que a busca não responder.
- Venda ou frase mista: `definir-lancamento-financeiro`. Não grave a venda aqui.
- A pessoa informa um valor diferente do que a evidência mostra: grave o da evidência e aponte a diferença. Não troque pelo valor informado.

## Pegadinhas

- Rastrear o lançamento parece criar o ativo. O lançamento fica aqui. A página do bem fica em `definir-ativo-imobilizado`.
- Venda recebida na hora parece este gasto. A frase mista começa em `definir-lancamento-financeiro`.
- O comprovante identifica a transferência, não necessariamente a compra. Recebedor e Pix não são produto nem finalidade.
- Perguntar o produto parece o próximo passo depois do print de um Pix. O recibo ou a fatura da recebedora costuma estar no e-mail da pessoa: procure antes de perguntar.
- Nota fiscal e print de cartão podem ser o mesmo gasto. Dois arquivos não são duas despesas.
- Uma tela pode dizer "Crédito" como modalidade do cartão, não como entrada de receita.
- "Não invente categoria" parece proibir propor uma. Proibido é gravar sem aceite. Buscar, propor a existente e sugerir criar a que falta fazem parte do lançamento.
- Uma chave Pix parecida com a do cadastro parece a mesma. Uma letra a mais ou a menos é discrepância: avise antes de seguir.
- O recibo parece dizer quem pagou. Ele traz o viajante e o final do cartão, não o titular.
- A pessoa pagadora parece independente da conta que pagou. Sem sinal de que outra pessoa arcou, ela é a titular da conta.
- A conta da despesa anterior da mesma recebedora parece a conta desta. Leia a origem do comprovante: CPF é conta pessoal, CNPJ no nome é conta da empresa.
- O mapeamento pode estar atrás da base. Um nome de propriedade que o esquema não mostra é divergência do mapeamento, não falta de acesso nem campo vazio.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
