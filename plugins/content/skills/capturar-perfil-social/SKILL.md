---
name: capturar-perfil-social
description: Captura o conteúdo de um perfil social, como o do Instagram, e devolve a evidência com a data de cada item e os limites da captura, da bio aos destaques, fixados e posts. Usada quando uma análise ou um cadastro precisa do que o perfil mostra, mesmo sem dizer capturar. NÃO serve para tirar print de tela, dar nota, cadastrar o perfil nem publicar.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.7.0"
  aliases:
    - ler-perfil-social
  related:
    - analisar-perfil-social
    - definir-perfil-social
    - reconhecer-imagem
---

# Capturar perfil social

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na de `analisar-perfil-social`, onde estes parâmetros ficavam antes da separação, e por fim na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Posts recentes a olhar` é quantos posts a habilidade lê além da bio, dos destaques e dos fixados.
"Posts recentes a olhar": 12
# `Leitura do feed inteiro` é `sempre`, `nunca` ou `automático`. `sempre` varre o grid do primeiro ao último post, miniatura por miniatura. `nunca` fica nos `Posts recentes a olhar`. `automático` varre quando o que já foi lido não basta para a conclusão.
"Leitura do feed inteiro": "automático"
# `Limite de posts por varredura` é quantos posts o modo `automático` varre no grid e nos reposts antes de parar. Perfil com mais posts que o limite é varrido até ele, do mais recente para trás, e a leitura diz o quanto cobriu. `0` não põe limite. `sempre` ignora o limite, mas não o `Teto de posts por leitura`.
"Limite de posts por varredura": 150
# `Teto de posts por leitura` é quantos posts a leitura varre e abre, no máximo, mesmo com `sempre` ou `todos`. Perfil com mais posts que o teto é lido do mais recente para trás até ele, e a leitura diz o total, o quanto cobriu e que o teto a parou. `0` não põe teto.
"Teto de posts por leitura": 300
# `Leitura dos reposts` é `sempre`, `nunca` ou `automático`, com o mesmo sentido, para a aba de reposts.
"Leitura dos reposts": "automático"
# `Abertura dos posts` é `todos`, `nenhum`, `automático em conjunto` ou `automático um por um`. `todos` abre cada post lido, com a legenda e os comentários. `nenhum` lê só a miniatura e o texto alternativo. `automático em conjunto` decide uma vez, pelo conjunto, entre abrir todos ou nenhum. `automático um por um` decide a cada post.
"Abertura dos posts": "automático um por um"
# `Quadros por destaque` é quantos quadros a habilidade lê em cada destaque, do primeiro em diante. `0` lê todos.
"Quadros por destaque": 3
# `Amostra de destaques` é quantos destaques a habilidade abre primeiro, para decidir se lê os outros. Vale em todos os modos em que ela abre destaques.
"Amostra de destaques": 3
# `Destaques com a conta logada` é `perguntar`, `sempre`, `automático` ou `nunca`. Abrir um destaque com a conta logada pode mostrar essa conta como quem viu, para a pessoa dona do perfil. `perguntar` diz isso uma vez por leitura, com o nome da conta e o número de destaques, e espera o sim. Com o sim, segue como `automático`. `sempre` abre todos sem perguntar. `automático` abre sem perguntar a amostra e decide pelos demais. `nunca` não abre.
"Destaques com a conta logada": "perguntar"
# `Conta para ler` é o nome da conta que deve estar aberta na rede durante a leitura, como a da marca. Vazio: procure a conta da marca nas instruções do projeto e, sem ela, diga qual conta está aberta e pergunte uma vez.
"Conta para ler": ""
```

## Instruções

### Passo 1

Receba o canal, o perfil e o que quem chamou precisa sustentar com a leitura, como a nota de uma análise ou o cadastro de um perfil. Leia só o perfil: não abra decisão, curadoria nem análise anterior dele. Esta habilidade só captura o que o perfil mostra. Quem chamou conclui.

### Passo 2

Antes de abrir o perfil, veja qual conta está aberta na rede e compare com a `Conta para ler`. Se for outra, como a conta pessoal de alguém, não navegue por ela:

1. Diga qual conta está aberta e peça o sim para trocar para a `Conta para ler`, avisando que a conta aberta agora pode sair da lista e pedir login de novo. O pedido da leitura não é esse sim.
2. Com o sim, abra a troca de conta da própria rede. No Instagram, fica em "Mais", "Trocar de conta". Se a `Conta para ler` está na lista, escolha-a, confira o nome da conta que abriu e só então leia. Ao terminar, volte à conta de antes e confira; se não conseguir, diga isso na primeira frase da resposta.
3. Se ela não está na lista, feche a janela sem escolher outra. Veja se outro navegador da sessão já está nela. Se não, proponha entrar nela, pelo gerenciador de senhas ou pela própria pessoa.
4. Se o navegador que tem a `Conta para ler` não responde, avise na hora: diga que não conseguiu abrir essa conta, o motivo provável, como o navegador fechado, e peça que a pessoa o abra. Ela pode tê-lo fechado de propósito.
5. Enquanto espera, não leia nenhum perfil por outra conta, nem os públicos. Adiante só o que não depende da rede. Avisar depois, no fim da análise, não vale como aviso.
6. Só siga pela conta que está aberta se ela for de quem pede e essa pessoa disser que prefere assim. A conta de outra pessoa pede a permissão da dona. Diga isso nos limites da leitura.

Nunca saia de uma conta para entrar em outra, e nunca entre numa conta da lista que não seja a `Conta para ler`: a lista pode ter contas de outras pessoas e de outros projetos. A troca não muda `Destaques com a conta logada`: quem aparece como quem viu passa a ser a marca.

Abra o perfil. Se o navegador já abre o perfil logado na conta certa, siga sem pedir login nem credencial e diga com qual conta leu. Se o canal abrir com um aviso de login, pare antes de ler e peça à pessoa que entre na conta. Diga o que o login libera, como os destaques, as legendas, os comentários e os posts além dos primeiros, e espere a resposta. Siga só depois que ela entrar ou disser que não quer entrar.

Com a ferramenta de credencial do gerenciador de senhas na sessão, ofereça o login por ela e espere o sim da pessoa. A pessoa aprova o item no próprio gerenciador, o valor entra direto na página e você nunca o vê, nem o código de verificação. Sem essa ferramenta, a pessoa entra pelo navegador. Nunca peça nem digite a senha da pessoa.

Sem o login, leia só o que está visível e liste nos limites da leitura o que ficou de fora.

Perfil privado pode abrir para uma conta que o segue: antes de dá-lo como não lido, confirme que tentou pela `Conta para ler`. Perfil privado para ela também, bloqueado ou fora do ar: diga que não leu e por quê, e pergunte se a pessoa quer trazer capturas. Não deduza nada do nome. Capturas trazidas pela pessoa seguem `reconhecer-imagem`.

### Passo 3

Leia o perfil inteiro, não só o último post: a bio inteira, também o trecho depois do "mais", e o link da bio, o grid, os destaques, os posts fixados e os `Posts recentes a olhar`, com legendas e comentários. Destaque e post fixado contam como identidade do perfil, porque ficam ali mesmo depois de anos.

Conte os destaques do perfil. Antes de abrir, siga `Destaques com a conta logada`: com `perguntar`, a pergunta sai antes da leitura e nenhum destaque fica sem ser aberto ou perguntado. Perfil sem destaques que cita o perfil do local abre os destaques desse perfil. Com `nunca`, ou com a pessoa dizendo não, nenhum destaque abre e todos ficam nos limites da leitura, sem dedução pelo título.

Abra a `Amostra de destaques`: o mais recente, o mais antigo e os do meio, e leia os `Quadros por destaque` de cada um. O título do destaque não diz o conteúdo, e o destaque fica no perfil por anos.

Decida pela amostra se lê os demais. Leia todos quando a amostra mostra conteúdo que não se resume à divulgação do evento, como discurso, posicionamento, identidade ou um tema que pesa na marca, ou quando os destaques da amostra diferem entre si. Pare quando a amostra repete o mesmo formato, como o cartaz de cada edição. Com `sempre`, leia todos.

Quadro de destaque que abre vazio ou preto não foi lido. Não deduza o conteúdo pelo título do destaque: liste-o nos limites da leitura e ofereça ler no navegador da própria pessoa.

### Passo 4

O alcance da leitura segue `Leitura do feed inteiro`, `Leitura dos reposts` e `Abertura dos posts`. Os `Posts recentes a olhar` são o mínimo e valem em todos os modos. Perfil com até o `Limite de posts por varredura` é lido por inteiro, também no `automático`: varra o grid e abra cada post, com a legenda e os comentários, e não só os que a miniatura mostra que pesam. Só `Abertura dos posts` em `nenhum` dispensa a abertura.

Perfil com mais posts que o `Teto de posts por leitura` é lido só até ele, em qualquer modo, inclusive com `sempre` e `todos`: pare no teto e não escreva que cumpriu o `sempre`. O destaque não substitui o post, nem o post o destaque: os dois entram.

No modo `automático`, a leitura é suficiente quando cada nota e cada sinal que quem chamou vai escrever pode citar um post ou um destaque com data. Ela não basta quando o que você viu aponta para um tema que pesa na marca, como política, religião ou discurso, e ficou ambíguo, ou quando a miniatura traz texto na imagem, bandeira, slogan ou um post sem legenda que a plataforma descreve como imagem de texto.

Um tema que só aparece dentro de uma imagem não aparece na legenda. Antes de devolver, releia o que reuniu. Se não basta, amplie o que o parâmetro deixar automático: varra o feed, leia os reposts ou abra os posts que faltam.

Com `Abertura dos posts` em `automático um por um`, abra o post que a miniatura ou a legenda mostrar que pesa. Em `automático em conjunto`, decida pelo conjunto: abra todos se a leitura não basta, nenhum se basta.

Post que não carregou é aberto de novo, e o que continua sem abrir fica listado com a data nos limites da leitura.

Post só de imagem ou documento escaneado pode não devolver texto pelo leitor de página. Leia o texto pela página aberta, pela captura ou pelas páginas como imagem, e não conte como lido o que não devolveu nada.

Em cada post, leia o rótulo da plataforma, como "Conteúdo de IA", e os contadores de curtidas, comentários e compartilhamentos. Confira o que cada número é antes de usá-lo.

### Passo 5

Devolva a evidência, com o post ou o destaque e a data de cada item, e os limites da leitura. Os limites dizem quantos destaques o perfil tem, quantos abriu, quantos quadros leu de cada um e quais abriram pretos. Dizem o que cada parâmetro fez e, no modo automático, o que decidiu e por quê. Contam os posts abertos, os que só viu na miniatura e o total do perfil, dizem quando foi o `Teto de posts por leitura` que parou a leitura, dizem se leu os reposts e quanto varreu do total quando o limite parou a leitura. Dizem também com qual conta leu e o que ficou de fora sem o login.

Não escreva que um tema não aparece no perfil quando o alcance foi `nunca`, `nenhum` ou uma amostra pequena do total, nem que leu um post que só viu na grade.

## Problemas comuns

### Leitura começada sem o login

Se você ler o perfil que abriu com aviso de login sem pedir o login antes, a leitura sai sem os destaques, as legendas e os comentários, e a pessoa só descobre depois.

1. Pare antes de ler e peça à pessoa que entre na conta, pelo gerenciador de senhas ou pelo navegador.
2. Diga o que o login libera.
3. Sem o login, liste nos limites da leitura o que ficou de fora.

### Leitura pela conta pessoal

Se você abrir a rede e ler sem olhar a conta, a leitura sai pela conta pessoal de alguém, e é ela que aparece para a outra pessoa.

1. Confira a conta antes do primeiro perfil.
2. Peça o sim e só então troque para a `Conta para ler`. Sem o sim, ou se não conseguir, avise e espere, sem ler por outra conta.
3. Diga com qual conta leu.

### Perfil privado dado como fechado

Se você ler um perfil privado por uma conta que não o segue, a análise diz que não há o que ver, e a conta da marca via tudo.

1. Confira se a leitura saiu pela `Conta para ler`.
2. Só depois diga que o perfil é privado.

### Destaque lido pelo título

Se você descrever o conteúdo de um destaque pelo nome dele ou pela edição que ele arquiva, a leitura afirma o que não viu.

1. Conte os destaques e abra a `Amostra de destaques`, em qualquer modo, depois de seguir `Destaques com a conta logada`.
2. Decida pela amostra se lê os demais.
3. Confira se os quadros abriram. Quadro vazio ou preto não foi lido.
4. Liste o destaque nos limites da leitura, com os quadros lidos.
5. Ofereça ler no navegador da própria pessoa.

### Só o último post

Se você ler só os posts mais recentes, o destaque e o post fixado, que ficam anos no perfil, passam sem leitura.

1. Abra a bio, os destaques e os fixados antes dos posts.
2. Cite a data de cada item.

### Amostra pequena tomada como o perfil inteiro

Se você ler os destaques e alguns posts, e concluir que o perfil não tem um tema, o conteúdo que fica nas imagens, nos reposts e nos posts que você não abriu passa sem leitura.

1. Confira `Leitura do feed inteiro`, `Leitura dos reposts` e `Abertura dos posts`. Perfil com até o `Limite de posts por varredura` tem todos os posts abertos. Acima do limite, no modo automático, releia o que reuniu e amplie quando não basta.
2. Tente de novo o que não carregou e liste o que continuar fechado.
3. Diga nos limites da leitura o que cada parâmetro fez, quantos posts abriu, quantos só viu na miniatura e o total do perfil.
4. Com alcance `nunca` ou `nenhum`, não afirme que um tema não aparece.
5. Com `sempre` ou `todos` e um perfil acima do `Teto de posts por leitura`, pare no teto e diga o total, o quanto cobriu e que o teto parou a leitura. Um tema fora do que cobriu não está provado ausente.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Capture o Instagram da Feira Exemplo para a análise

O perfil abriu com aviso de login, e a pessoa entrou pelo gerenciador de senhas. Abri a bio inteira, os 3 destaques da amostra, com 3 quadros cada, e os 12 posts recentes com legenda e contadores. Devolvi cada item com a data e os limites: 40 posts no total, 12 abertos, 28 só na miniatura e os reposts não lidos.

## Casos-limite

- O canal não é o Instagram: leia o equivalente de bio, destaques, fixados e posts recentes, e diga o que o canal não oferece.
- O canal abre com aviso de login: peça à pessoa que entre na conta antes de ler, e ofereça o gerenciador de senhas quando a sessão tem a ferramenta. Se ela não quiser, siga com o que está visível e diga o que ficou de fora.
- A pessoa quer a nota ou o veredito: siga `analisar-perfil-social`, que chama esta habilidade.
- A pessoa quer cadastrar o perfil: siga `definir-perfil-social`.

## Pegadinhas

- O aviso de login parece só uma janela a fechar. O grid inicial ainda carrega por baixo, mas os destaques, as legendas e os comentários não abrem sem a conta.
- A ferramenta de credencial do gerenciador de senhas parece valer em qualquer navegador da sessão. Ela age só no navegador da própria pessoa, não no embutido no aplicativo, e pode estar sem conexão com o gerenciador. Sem ela, a pessoa entra pela aba.
- O navegador da sessão parece ter as mesmas contas do navegador da pessoa. Cada um guarda as suas: a conta da marca pode estar em um e faltar no outro.
- O destaque aberto parece lido. No navegador embutido no aplicativo os quadros podem abrir pretos, e o título do destaque não diz o que há nele.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
