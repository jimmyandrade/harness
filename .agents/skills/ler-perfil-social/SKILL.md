---
name: ler-perfil-social
description: Lê o perfil social de uma pessoa, marca, feira ou evento, da bio aos destaques, fixados e posts, com login, alcance e limites, e devolve o que leu e o que não leu. Usada antes de analisar o perfil. NÃO serve para dar nota ou veredito, publicar, cadastrar o perfil nem redigir a abordagem.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - analisar-perfil-social
    - reconhecer-imagem
    - evoluir-habilidade
---

# Ler perfil social

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Posts recentes a olhar` é quantos posts a habilidade lê além da bio, dos destaques e dos fixados.
"Posts recentes a olhar": 12
# `Leitura do feed inteiro` é `sempre`, `nunca` ou `automático`. `sempre` varre o grid do primeiro ao último post, miniatura por miniatura. `nunca` fica nos `Posts recentes a olhar`. `automático` varre quando o que já foi lido não basta para a conclusão.
"Leitura do feed inteiro": "automático"
# `Limite de posts por varredura` é quantos posts o modo `automático` varre no grid e nos reposts antes de parar. Perfil com mais posts que o limite é varrido até ele, do mais recente para trás, e a leitura diz o quanto cobriu. `0` não põe limite. `sempre` ignora o limite.
"Limite de posts por varredura": 150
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
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Abra o perfil. Se o navegador da pessoa já abre o perfil logado, siga sem pedir login nem credencial e diga com qual conta leu. Se o canal abrir com um aviso de login, pare antes de ler e peça à pessoa que entre na conta. Diga o que o login libera, como os destaques, as legendas, os comentários e os posts além dos primeiros, e espere a resposta. Siga só depois que ela entrar ou disser que não quer entrar.

Com a ferramenta de credencial do gerenciador de senhas na sessão, ofereça o login por ela e espere o sim da pessoa. A pessoa aprova o item no próprio gerenciador, o valor entra direto na página e você nunca o vê, nem o código de verificação. Sem essa ferramenta, a pessoa entra pelo navegador. Nunca peça nem digite a senha da pessoa.

Sem o login, leia só o que está visível e liste em `Limites da leitura` o que ficou de fora.

Perfil privado, bloqueado ou fora do ar: diga que não leu e por quê, e pergunte se a pessoa quer trazer capturas. Não deduza estética nem valores do nome. Capturas trazidas pela pessoa seguem `reconhecer-imagem`.

### Passo 2

Leia o perfil inteiro, não só o último post: a bio inteira, também o trecho depois do "mais", e o link da bio, o grid, os destaques, os posts fixados e os `Posts recentes a olhar`, com legendas e comentários. Destaque e post fixado contam como identidade do perfil, porque ficam ali mesmo depois de anos.

Conte os destaques do perfil. Antes de abrir, siga `Destaques com a conta logada`: com `perguntar`, a pergunta sai antes da leitura e nenhum destaque fica sem ser aberto ou perguntado. Perfil sem destaques que cita o perfil do local abre os destaques desse perfil. Com `nunca`, ou com a pessoa dizendo não, nenhum destaque abre e todos ficam em `Limites da leitura`, sem dedução pelo título.

Abra a `Amostra de destaques`: o mais recente, o mais antigo e os do meio, e leia os `Quadros por destaque` de cada um. O título do destaque não diz o conteúdo, e o destaque fica no perfil por anos.

Decida pela amostra se lê os demais. Leia todos quando a amostra mostra conteúdo que não se resume à divulgação do evento, como discurso, posicionamento, identidade ou um tema que pesa na marca, ou quando os destaques da amostra diferem entre si. Pare quando a amostra repete o mesmo formato, como o cartaz de cada edição. Com `sempre`, leia todos.

Quadro de destaque que abre vazio ou preto não foi lido. Não deduza o conteúdo pelo título do destaque: liste-o em `Limites da leitura` e ofereça ler no navegador da própria pessoa.

### Passo 3

O alcance da leitura segue `Leitura do feed inteiro`, `Leitura dos reposts` e `Abertura dos posts`. Os `Posts recentes a olhar` são o mínimo e valem em todos os modos. Perfil com até o `Limite de posts por varredura` é lido por inteiro, também no `automático`. O destaque não substitui o post, nem o post o destaque: os dois entram.

No modo `automático`, a leitura é suficiente quando cada nota e cada sinal da conclusão cita um post ou um destaque com data. Ela não basta quando o que você viu aponta para um tema que pesa na marca, como política, religião ou discurso, e ficou ambíguo, ou quando a miniatura traz texto na imagem, bandeira, slogan ou um post sem legenda que a plataforma descreve como imagem de texto.

Um tema que só aparece dentro de uma imagem não aparece na legenda. Antes da conclusão, releia o que reuniu. Se não basta, amplie o que o parâmetro deixar automático: varra o feed, leia os reposts ou abra os posts que faltam.

Com `Abertura dos posts` em `automático um por um`, abra o post que a miniatura ou a legenda mostrar que pesa. Em `automático em conjunto`, decida pelo conjunto: abra todos se a leitura não basta, nenhum se basta.

Post que não carregou é aberto de novo, e o que continua sem abrir fica listado com a data em `Limites da leitura`.

Post só de imagem ou documento escaneado pode não devolver texto pelo leitor de página. Leia o texto pela página aberta, pela captura ou pelas páginas como imagem, e não conte como lido o que não devolveu nada.

Em cada post, leia o rótulo da plataforma, como "Conteúdo de IA", e os contadores de curtidas, comentários e compartilhamentos. Confira o que cada número é antes de usá-lo.

### Passo 4

Devolva o que leu com os `Limites da leitura`, para quem pediu a leitura usar na análise.

Em `Limites da leitura`, diga o que cada parâmetro fez e, no modo automático, o que decidiu e por quê. Conte os destaques do perfil, quantos abriu, quantos quadros leu de cada um e quais abriram pretos. Conte os posts abertos, os que só viu na miniatura e o total do perfil, diga se leu os reposts e quanto varreu do total quando o limite parou a leitura. Diga com qual conta leu.

Não escreva que um tema não aparece no perfil quando o alcance foi `nunca`, `nenhum` ou uma amostra pequena do total, nem que leu um post que só viu na grade.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Leitura começada sem o login

Se você ler o perfil que abriu com aviso de login sem pedir o login antes, a leitura sai sem os destaques, as legendas e os comentários, e a pessoa só descobre depois.

1. Pare antes de ler e peça à pessoa que entre na conta, pelo gerenciador de senhas ou pelo navegador.
2. Diga o que o login libera.
3. Sem o login, liste em `Limites da leitura` o que ficou de fora.

### Destaque lido pelo título

Se você descrever o conteúdo de um destaque pelo nome dele ou pela edição que ele arquiva, a leitura afirma o que não viu.

1. Conte os destaques e abra a `Amostra de destaques`, em qualquer modo, depois de seguir `Destaques com a conta logada`.
2. Decida pela amostra se lê os demais.
3. Confira se os quadros abriram. Quadro vazio ou preto não foi lido.
4. Liste o destaque em `Limites da leitura`, com os quadros lidos.
5. Ofereça ler no navegador da própria pessoa.

### Só o último post

Se você ler só os posts mais recentes, o destaque e o post fixado, que ficam anos no perfil, passam sem leitura.

1. Abra a bio, os destaques e os fixados antes dos posts.
2. Cite a data de cada item lido.

### Amostra pequena tomada como o perfil inteiro

Se você ler os destaques e alguns posts, e concluir que o perfil não tem um tema, o conteúdo que fica nas imagens, nos reposts e nos posts que você não abriu passa sem leitura.

1. Confira `Leitura do feed inteiro`, `Leitura dos reposts` e `Abertura dos posts`. No modo automático, releia o que reuniu e amplie quando não basta.
2. Tente de novo o que não carregou e liste o que continuar fechado.
3. Diga em `Limites da leitura` o que cada parâmetro fez, quantos posts abriu, quantos só viu na miniatura e o total do perfil.
4. Com alcance `nunca` ou `nenhum`, não afirme que um tema não aparece.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### leia o perfil da Feira Exemplo antes de analisar

O navegador já abria o perfil logado e a leitura saiu com a conta da pessoa. Li a bio, o grid de 40 posts e abri a amostra de 3 dos 8 destaques, 3 quadros de cada. Um quadro abriu preto e ficou em `Limites da leitura`, sem dedução pelo título. Devolvi o que li, com a data de cada item, e os limites para a análise.

## Casos-limite

- O canal não é o Instagram: leia o equivalente de bio, destaques, fixados e posts recentes, e diga o que o canal não oferece.
- O canal abre com aviso de login: peça à pessoa que entre na conta antes de ler, e ofereça o gerenciador de senhas quando a sessão tem a ferramenta. Se ela não quiser, siga com o que está visível e diga o que ficou de fora.
- `Destaques com a conta logada` em `nunca`: nenhum destaque abre, e todos ficam em `Limites da leitura`.
- Perfil com mais posts que o `Limite de posts por varredura`: leia até o limite, do mais recente para trás, e diga o quanto cobriu.

## Pegadinhas

- O aviso de login parece só uma janela a fechar. O grid inicial ainda carrega por baixo, mas os destaques, as legendas e os comentários não abrem sem a conta.
- A ferramenta de credencial do gerenciador de senhas parece valer em qualquer navegador da sessão. Ela age só no navegador da própria pessoa, não no embutido no aplicativo, e pode estar sem conexão com o gerenciador. Sem ela, a pessoa entra pela aba.
- O destaque aberto parece lido. No navegador embutido no aplicativo os quadros podem abrir pretos, e o título do destaque não diz o que há nele.
- O leitor de página parece devolver todo o texto. Em página de reel ele pode falhar, e a legenda sai do texto alternativo da imagem ou da página aberta.
- Um perfil sem post recente parece abandonado. Pode ser um perfil que publica só perto da edição, e a frequência é um sinal, não um veredito.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
