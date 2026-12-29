---
name: definir-filtro-de-email
description: Cria, edita e confere filtros de e-mail. Testa o critério na conta, escolhe as ações sem esconder o que a pessoa quer ver e lê o filtro salvo de volta. Usada quando a triagem pede um filtro, a pessoa quer mudar um ou quer bloquear só parte dos e-mails de um remetente. Não serve para classificar mensagens nem cancelar assinatura.
compatibility: O resumo de buscas requer Python 3.
metadata:
  author: jimmyandrade
  version: "0.14.0"
  related:
    - organizar-emails
    - evoluir-habilidade
    - rotular-item
---

# Definir filtro de e-mail

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Aplicar filtro ao histórico`: `sim` aplica o filtro também às conversas antigas que ele atinge, salvo o filtro que exclui, que pergunta antes. `não` vale só para as próximas mensagens.
"Aplicar filtro ao histórico": "sim"
# `Caminhos para criar filtro` lista os caminhos em ordem. `MCP conectado` é o servidor MCP que já responde na sessão; `MCP a conectar`, o servidor MCP oficial do serviço ainda não conectado.
"Caminhos para criar filtro":
  - "MCP conectado"
  - "navegador"
  - "devolver a consulta"
"Navegador para criar filtro": "navegador conectado, na conta da caixa"
"Navegador do aplicativo para criar filtro": "só se a pessoa pedir"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

O filtro sai do plano que a triagem de `organizar-emails` validou com a pessoa, ou do pedido dela para mudar um filtro.

Leia os filtros existentes da conta antes de criar outro: um filtro com o mesmo remetente se edita, não se duplica.
Uma conta sem filtro mostra só a lista de endereços bloqueados. Antes de dizer que ela não tem filtro, procure na tela o cabeçalho "Os seguintes filtros são aplicados a todos os e-mails recebidos", role a lista inteira e abra a busca do remetente com a opção de criar filtro, que mostra as ações do filtro que já existe. A tela pode carregar a lista depois do texto.

Um filtro sem nenhuma ação, ou com uma etiqueta que a conta não tem mais, perdeu a etiqueta quando ela foi apagada e não organiza nada. Ele entra no plano como filtro a editar: a triagem escolhe a etiqueta, o filtro volta a etiquetar e a aplicação alcança as conversas antigas.

No navegador, leia só os filtros do remetente com o script de filtros, e não a página inteira, que traz também todos os endereços bloqueados.

Teste o critério na busca da conta exata e leia o assunto das conversas que ele atinge. Examine as correspondências inesperadas: o que não for do tipo confirmado muda o critério antes do filtro.

O critério lista os endereços exatos do remetente, ou o subdomínio dedicado a envio automático.
O domínio inteiro só serve quando nenhuma pessoa escreve dele: numa organização grande, ele traz também o e-mail de um funcionário a muitos destinatários.

Quem lê os assuntos de um remetente de muito volume gasta pouco assim: busque primeiro o domínio sem o endereço que mais manda, com `-from:`, depois só os assuntos a preservar.
A resposta grande que a ferramenta gravou em arquivo passa pelo script de resumo, com uma página por arquivo, em vez de ser lida.

Quando a pessoa quer bloquear um remetente e manter parte dele, como os avisos do cadastro, separe primeiro por endereço: a empresa costuma mandar cadastro e conteúdo de endereços ou domínios diferentes, como `.com.br` e um subdomínio de conteúdo.
O endereço do cadastro fica fora do filtro.
No endereço que mistura os dois, os assuntos a preservar entram em "Não tem", como `subject:(cadastro OR token OR contrato OR "sua conta")`, e nunca como palavras soltas, que também acham o corpo e deixam a propaganda passar.
A lista sai dos assuntos lidos no histórico. Rode as duas buscas, a que o filtro exclui e a que ele preserva, e confira cada lado antes de salvar.

Quando o remetente muda de endereço, o novo entra com `OR` e o antigo fica, para o filtro continuar pegando o histórico.

Todo remetente das conversas triadas ganha um filtro, mesmo o que mandou uma mensagem só. Pouco volume não dispensa o filtro: o remetente avulso de hoje pode mandar muito amanhã, e sem filtro as mensagens dele chegam sem etiqueta.

Pouca ou nenhuma conversa atingida não é motivo para excluir um filtro: o volume do remetente pode crescer depois. Confira se o endereço do critério é o que o remetente usa e mantenha o filtro. Exclua um filtro só quando a pessoa pedir. Substituir um filtro por uma versão nova, como na importação por arquivo, também exclui o antigo e segue a mesma regra.

### Passo 2

Escolha as ações pelo que a pessoa precisa ver. A etiqueta é a que a triagem decidiu, dentro da estrutura dela.

Antes de pôr a etiqueta no filtro, siga `rotular-item` com ela e com as listas de etiquetas que `organizar-emails` passa, para ler as etiquetas da conta e reusar ou criar a do filtro. Uma etiqueta de ferramenta não entra no filtro. Quem aplica a etiqueta nas conversas é o filtro, no Passo 4.

Pular a entrada e marcar como lida servem só para remetente que nunca traz o que ela possa querer acompanhar ou responder, como relatório automático. Na dúvida, pergunte antes de pular a entrada.

Remetente que anuncia evento, workshop, curso, convite ou oportunidade fica na entrada: o filtro só etiqueta, e pode tirar a importância e categorizar. Mensagem de uma organização que pode valer uma resposta, como o agradecimento depois de um evento, também fica na entrada: responder estreita a relação institucional.

A etiqueta de concluída no filtro vale a mesma regra de pular a entrada: só para remetente que nunca traz ação, como relatório automático ou newsletter. Remetente de cobrança, venda, operação, evento, cliente ou pessoa ganha só a etiqueta do assunto, e o status sai da leitura de cada conversa, como `rotular-item` manda.

Bloquear só parte de um remetente é excluir: a mensagem vai para a Lixeira e some em 30 dias. O pedido da pessoa para bloquear já autoriza essa ação nas próximas mensagens. Diga na resposta que um aviso com assunto fora da lista preservada também vai para a Lixeira.

Quando o filtro pula a entrada, inclua nunca marcar como importante, porque a caixa pode estar configurada para as mensagens importantes passarem por cima dos filtros.

Código de login, código de verificação, link de entrada, redefinição de senha e alerta de segurança nunca pulam a entrada nem são marcados como lidos: quem espera o código procura na entrada, e o código expira em minutos.
Um remetente que manda esses e-mails e também recibos ou novidades, como uma plataforma, ganha dois filtros com os mesmos endereços.
O primeiro tira esses assuntos do critério, com `-subject:(code OR código OR verify OR verificação OR "log in" OR login OR "sign-in" OR password OR senha OR "security alert" OR "alerta de segurança")`, e pode pular a entrada.
O segundo pega só esses assuntos e apenas etiqueta, sem pular a entrada nem marcar como lida.
Antes de salvar, rode as duas buscas e confira que cada código, link de entrada e alerta cai no segundo filtro.
Ao ler os filtros da conta no Passo 1, um filtro que pula a entrada de um remetente desses entra no plano como filtro a editar.

A plataforma pode mandar o código de um endereço e o alerta de outro, com o mesmo nome em outro domínio, como `.com` e `.com.br`.
Antes de criar o segundo filtro, procure os códigos e os alertas da plataforma pelo nome dela, sem o domínio, e liste no critério cada endereço achado, unido por `OR`.
O filtro de domínio da plataforma, como o de compras, também tira esses assuntos do critério, para não pôr a etiqueta dele num alerta.
Cada outro filtro da plataforma, inclusive o que arquiva ou aplica a etiqueta de concluída, tira a mesma lista de assuntos.
A segurança inclui também o aviso de exclusão da conta e o de incidente, como "exclusão", "deletion", "incidente" e "security notice".
O aviso de incidente pode vir do endereço de uma pessoa da plataforma. O segundo filtro só etiqueta e não esconde nada, então pode usar o domínio de envio inteiro.

### Passo 3

Tente os `Caminhos para criar filtro` na ordem e registre qual funcionou. Confirme a capacidade real de cada caminho antes de prometer o filtro: uma proposta não é filtro instalado.

```mermaid
flowchart LR
  A{O MCP conectado cria e lê filtro?} -->|sim| C[Criar pelo MCP conectado e ler o filtro de volta]
  A -->|não| B{Navegador na conta certa e site aprovado?}
  B -->|sim| D[Criar nas configurações da caixa e ler a lista de volta]
  B -->|não| F[Devolver a consulta pronta e dizer por que cada caminho falhou]
```

Use o `Navegador para criar filtro`; o `Navegador do aplicativo para criar filtro` diz quando o navegador do próprio aplicativo entra.

No navegador, confirme que a conta é a da caixa antes de salvar e peça a aprovação do site quando ela ainda não existir. Na tela de login, peça a credencial ao gerenciador de senhas conectado e preencha com ele. A pessoa entra na conta só sem gerenciador ou quando o preenchimento falha.

O filtro novo abre com o critério já preenchido pelo endereço que o script de filtros monta, sem digitar campo por campo. O filtro que já existe se edita pela lista: o endereço montado criaria outro.

Depois de clicar em criar ou atualizar, veja a tela antes de sair dela. Um filtro que exclui e também etiqueta abre "Confirmar a criação do filtro?", e só o OK salva.

A consulta devolvida traz o critério, a etiqueta e as ações do plano, e diz em que tela cada uma fica.

### Passo 4

Com `Aplicar filtro ao histórico` em `sim`, e o filtro sem a ação de excluir, marque a aplicação às conversas que o critério atinge; com `não`, o filtro vale só para as próximas mensagens. Uma conversa antiga sem etiqueta não testa um filtro criado depois.

Filtro que exclui não alcança o histórico sem o sim da pessoa, mesmo com `sim`: deixe a opção desmarcada, salve, e pergunte se ela quer mandar as antigas para a Lixeira, com a contagem exata.
A contagem sai da última página da busca no navegador ou das páginas da busca somadas pelo script de resumo, nunca da estimativa da ferramenta.

Com o sim, abra a busca do critério no navegador, leia os assuntos, selecione todas as conversas da pesquisa, exclua e confirme. Uma chamada por conversa gasta muito mais.
O Gmail move o lote em partes, em segundo plano: espere, busque de novo o remetente e confira que só sobrou o que devia ficar e que nada preservado foi para a Lixeira.

### Passo 5

Leia o filtro salvo na lista da caixa e compare o critério e cada ação com o plano.

Leia de volta as conversas atingidas. A etiqueta se confere como `rotular-item` manda, e na mesma leitura confira entrada, importância e leitura. O estado de leitura anterior fica como estava; abrir uma mensagem no navegador a marca como lida, e ela volta a não lida.

Não deduza o nome de uma etiqueta a partir de identificadores diferentes. Sem correspondência fornecida pela integração entre o identificador interno e o nativo, declare a validação do nome no filtro limitada.

Relate o caminho que criou o filtro, ou que nenhum criou, o filtro armazenado, as conversas conferidas e a aplicação automática futura.

Relate também cada filtro excluído ou substituído, um por linha: o critério e as ações de antes, o filtro que ficou no lugar e o motivo. Diga o que se perdeu na troca, como uma ação que a importação recusou, e o tempo em que o critério ficou sem filtro.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Evento escondido

Se você criar um filtro que pula a entrada para um remetente que também anuncia workshop ou evento, a pessoa perde o convite que queria ver.

1. Rode a busca do critério na conta e leia o assunto de cada conversa que ela devolve.
2. Com evento, curso ou oportunidade entre eles, o filtro só etiqueta.
3. Na dúvida, pergunte antes de pular a entrada.

### Remetente trocado

Se você trocar o endereço antigo pelo novo no critério, as próximas mensagens do antigo deixam de receber a etiqueta.

1. Mantenha o endereço antigo no critério.
2. Acrescente o novo com `OR`.
3. Teste o critério na busca antes de salvar.

### Cauda longa sem filtro

Se você filtrar só os remetentes que mandam muito e deixar de fora os que mandaram uma ou duas mensagens, as conversas deles ficam sem etiqueta, e o remetente que começar a mandar mais chega sem regra.

1. Leve ao plano todo remetente das conversas sem etiqueta, até a consulta delas voltar vazia ou só com perguntas à pessoa.
2. Crie um filtro para cada remetente, mesmo com uma mensagem só.
3. Remetente que a triagem não classifica vai à pessoa com a pergunta. Não o declare fora do escopo.

### Filtro excluído por pouco volume

Se você propor excluir um filtro porque ele quase não pega mensagens, a caixa fica sem regra quando o remetente passar a mandar mais.

1. Mantenha o filtro.
2. Confira se o critério usa o endereço certo.
3. Proponha só a mudança de critério ou de ação que o plano pede.

### Filtro prometido

Se você disser que o filtro existe sem ler a lista da caixa, a pessoa confia num filtro que não foi salvo.

1. Leia o filtro na lista da caixa.
2. Compare critério e ações com o plano.
3. Sem caminho que salve, devolva a consulta pronta e diga por que cada caminho falhou.

### Filtro perdido na confirmação

Se você clicar em atualizar o filtro e trocar de página sem ver a tela, a janela de confirmação se fecha e o filtro antigo continua valendo.

1. Tire uma captura depois do clique.
2. Confirme no OK e espere o aviso de filtro atualizado.
3. Recarregue e leia o filtro na lista.

### Estimativa dita como contagem

Se você disser à pessoa quantas conversas há pelo número estimado da busca, ela autoriza a limpeza de uma quantidade que não existe. A estimativa do Gmail para perto de 200.

1. Conte pela última página da busca ou pelo script de resumo.
2. Pergunte com o número exato.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Cria um filtro para a escola de cursos que só manda oferta.

O critério pega 25 conversas, todas oferta ou aviso de aula. O filtro etiqueta, pula a entrada e nunca marca como importante, e as conversas antigas não lidas continuam não lidas.

### O filtro da marca de cores não pega os e-mails novos.

O filtro procurava o endereço antigo e os e-mails chegam de outro domínio. O critério fica com os dois, unidos por `OR`. As ações continuam as mesmas, sem pular a entrada, porque a marca anuncia workshops que a pessoa quer ver.

### Bloqueia a corretora, menos o que for do meu cadastro.

Os avisos de cadastro vinham de um endereço próprio, que ficou fora do filtro. Dois endereços de conteúdo entraram no filtro que já existia, com os assuntos de token, contrato e conta em "Não tem". O filtro exclui as próximas mensagens. As antigas foram para a Lixeira só depois do sim, e os avisos ficaram.

## Casos-limite

- O MCP conectado não cria filtro e o navegador pede login: o gerenciador de senhas conectado preenche, ou, sem ele, a pessoa entra, e o filtro sai pelo navegador.
- O remetente mandou uma mensagem só: ele ganha o filtro do mesmo jeito.
- O critério não atinge nenhuma conversa: o filtro fica. Confira se o endereço está certo e, com o remetente usando outro, acrescente-o com `OR`.
- O filtro precisa de duas etiquetas: crie dois filtros com o mesmo critério.
- O remetente manda código de login e também recibo ou novidade: dois filtros, um que pula a entrada sem esses assuntos e outro que só etiqueta os códigos e os alertas, de todos os endereços da plataforma.

## Pegadinhas

- A aba de filtros que mostra só os endereços bloqueados parece provar que a conta não tem filtro. A lista de filtros pode não ter carregado: sem o cabeçalho dela à vista, a conclusão é suposição.
- Um filtro que pula a entrada de uma plataforma parece só arrumar recibos. Ele esconde também o código de login, e quem espera o código conclui que ele não chegou.
- O filtro do código parece cobrir a segurança da plataforma. O alerta pode vir de outro domínio dela e cair no filtro de compras, com a etiqueta financeira.
- Um filtro pelo domínio de uma organização grande parece pegar tudo dela. Ele pega também o e-mail em massa de um funcionário, que não é do tipo confirmado.
- O filtro do Gmail busca no texto todo, não só no corpo, e aplica uma etiqueta de usuário por filtro.
- A ferramenta de etiqueta e a leitura do filtro podem mostrar identificadores distintos; a lista disponível pode não expor a correspondência necessária para verificar o nome no filtro.
- A criação de filtro pode falhar só em parte e devolver sucesso. A leitura de volta mostra o que faltou.
- A caixa pode deixar mensagem marcada como importante passar por cima de "pular a entrada". O filtro que pula a entrada precisa também de nunca marcar como importante.
- Na interface atual do Gmail, editar um filtro abre primeiro a busca do critério: clique em Continuar para chegar às ações.
- Na tela das ações, a opção "Também aplicar filtro às conversas correspondentes" aplica o filtro às conversas antigas, e ela vem desmarcada a cada edição.
- Aplicar o filtro às conversas antigas põe a etiqueta, mas não troca a categoria. Mova cada conversa antiga para a categoria do filtro à parte e confira nos rótulos dela: a busca por `category:` pode não refletir a troca.
- A resposta da busca com 50 conversas tem cerca de 50 mil caracteres. Para contar, `THREAD_VIEW_IDS_ONLY` basta.
- Um filtro sem ação na lista parece só inútil. Ele costuma ser o rastro de uma etiqueta apagada, e as conversas dele chegam sem etiqueta.
- Importar filtros por arquivo XML cria muitos de uma vez, mas a importação recusa o filtro que categoriza como Promoções ou Atualizações. Importe sem a categoria e acerte a categoria na tela de edição.
- A importação com "Aplicar os novos filtros aos e-mails existentes" pode mostrar erro e ainda salvar os filtros e etiquetar o histórico. Conte os filtros na lista e as conversas etiquetadas antes de refazer.
- Depois de importar, a tela de filtros mostra abaixo da lista o resultado da importação, com linhas iguais às dos filtros. Conte só as linhas que têm editar.
- A primeira entrada do arquivo importado pode entrar sem a etiqueta, como filtro sem ação. Depois de importar e recarregar, procure as linhas com "Ações:" vazio e acerte cada uma.
- Editar um filtro pela tela pode mostrar erro e não salvar. Recarregue e confira a linha. Se a edição não salvou, crie o filtro certo pelas opções de pesquisa e só então exclua o antigo, relatando a troca.

## Scripts disponíveis

- `scripts/gmail_filters.js`: roda na página do Gmail, só lê e instala `gmailFilters`. Na tela de filtros, `gmailFilters.list("<remetente>")` devolve os filtros do remetente. `gmailFilters.formUrl({ from: "<endereços>", hasnot: "subject:(<assuntos>)" })` devolve o endereço do formulário preenchido. Numa busca, `gmailFilters.subjects()` devolve a contagem e os assuntos da página.
- `python3 .agents/scripts/gmail-threads/summarize_threads.py <arquivo> [<arquivo>...] [--limit <n>]`: resume a busca gravada em arquivo, com a contagem e os assuntos por remetente, e avisa quando falta página.

1. No navegador, envie o script de filtros uma vez por página carregada. `loaded` em `false` diz que a lista ainda não carregou: espere e chame de novo, e não conclua que não há filtro.
2. Na busca pelo MCP conectado, resuma cada página gravada em arquivo.
