---
name: criar-anuncio-em-rede-social
description: Monta, confere e acompanha um anúncio pago em rede social, como turbinar um post, da conferência da conta e dos produtos até o rascunho pronto para a pessoa publicar. Usada quando pedem para impulsionar, patrocinar ou pôr verba num post. NÃO serve para criar a arte, planejar a campanha de conteúdo nem publicar o anúncio.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.7.0"
  related:
    - contornar-falha-de-ferramenta
    - definir-campanha-de-conteudo
    - definir-fonte-de-dados
    - definir-grafia
    - definir-medicao-de-metrica
    - formalizar-decisao
    - publicar-catalogo-nos-canais
---

# Criar anúncio em rede social

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Conta de anúncios` é o nome da conta que paga os anúncios da marca. Vazio, confira na plataforma e diga à pessoa qual achou antes de montar.
"Conta de anúncios": ""
# `Localidade-alvo` é onde a marca vende ou entrega. Vazio, pergunte.
"Localidade-alvo": ""
# `Quem responde às mensagens` é a pessoa ou a equipe que atende no período do anúncio. Vazio, pergunte quando o anúncio pede mensagem.
"Quem responde às mensagens": ""
# `Variações automáticas do criativo` é `não` ou `sim`. `não` desliga o recurso da plataforma que muda a imagem, o texto ou a música do post.
"Variações automáticas do criativo": "não"
# `Nome do anúncio` é o modelo do nome da campanha, do conjunto e do anúncio, para a pessoa saber de qual post é cada linha. Troque o que está entre chaves.
"Nome do anúncio": "[{ID do post}] {Post} - {Objetivo} - {Início} a {Fim}"
# `Prefixo do ID do post` é o começo do ID que o banco de conteúdos dá a cada post, como `POST` em `POST-12`. Vazio, use o ID como o banco mostra.
"Prefixo do ID do post": ""
```

As habilidades dos plugins `data`, `meetings`, `retail` e `tasks` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela. Sem o `meetings`, peça o sim na própria conversa.

## Instruções

Parta do princípio de que a pessoa nunca fez um anúncio. Comece cada resposta pelo que ela precisa fazer agora, inclusive quando é nada, e explique cada nome da tela numa frase na primeira vez em que ele aparece.

Na Meta, o [anúncio tem três níveis](https://www.facebook.com/business/help/621956575422138), como pastas:

- **Campanha**: guarda o objetivo.
- **Conjunto de anúncios**: guarda o público, os lugares onde aparece, a verba e as datas.
- **Anúncio**: é o post que as pessoas veem.

### Passo 1

Escolha o post e diga o motivo: ele precisa chamar para uma ação e ter validade maior que o período do anúncio. A recomendação de verba, público e objetivo segue o subagente `gestao-de-trafego-pago`.

Trate o valor pedido como o total, e não por dia, e diga isso. O nome da marca segue `definir-grafia`: o portfólio ou a conta na plataforma pode usar outra grafia, e ela não corrige a da marca.

### Passo 2

Antes de montar, confira o que já existe na conta, inclusive de outra pessoa com acesso:

- [ ] Anúncio ativo ou programado para o mesmo post.
- [ ] Rascunho pendente de publicação. Na Meta, o número no botão "Conferir e publicar" conta as edições não publicadas: abra a lista, leia de qual anúncio é cada uma e feche sem publicar. Resolva cada rascunho antigo antes de montar o novo, como diz o passo 8.
- [ ] Conta da marca certa, e não a de outro projeto da mesma pessoa.
- [ ] Nome de quem aparece como anunciante e pagador. Se não é quem pede, a pessoa combina o gasto com ele antes.

### Passo 3

Confira os produtos do post, um slide por vez, antes de pôr verba. Compare as peças que aparecem com as que estão marcadas.

Peça que aparece e não está marcada: procure-a no catálogo da rede social. Se não está lá, compare a coleção inteira da loja com o catálogo, porque as outras peças novas costumam faltar também, e siga `publicar-catalogo-nos-canais`. As marcações entram antes do anúncio.

### Passo 4

Confira o dinheiro:

- [ ] Forma de pagamento: conta pré-paga só veicula com saldo, e para quando ele acaba.
- [ ] Saldo atual e imposto. O imposto sai do valor adicionado, então o saldo que entra é menor que o valor pago.
- [ ] Limite de gastos da conta.
- [ ] Mínimo por dia da tela, comparado com a verba dividida pelos dias.

Quando a verba não cobre o mínimo por dia vezes os dias, proponha menos dias ou o orçamento total, que o gerenciador completo de anúncios oferece e a tela de turbinar pode não oferecer. Não aumente a verba.

### Passo 5

Escolha o objetivo pela chamada do post e diga o efeito de cada um numa frase: mensagem para o post que pede contato, visita para o que leva à loja, engajamento para ser visto e comentado. O objetivo é decisão da pessoa e de quem paga.

Com objetivo de mensagem, confirme `Quem responde às mensagens` no período, inclusive em recesso, e mostre a saudação e as perguntas sugeridas. A plataforma gera perguntas com IA, e elas podem prometer o que a marca não oferece.

### Passo 6

Preencha o formulário e troque o que vem ligado por padrão:

- [ ] Nome da campanha, do conjunto e do anúncio, pelo `Nome do anúncio`. O ID vem da página do post no banco de conteúdos, com o `Prefixo do ID do post`, e não é o código interno da página. Troque o nome automático, como "Novo conjunto de anúncios de engajamento", nos três níveis.
- [ ] Duração e data de término: a tela sugere mais dias que o pedido.
- [ ] Início antes da validade da chamada do post, com folga para a análise da plataforma.
- [ ] `Variações automáticas do criativo`.
- [ ] Expansão automática para fora da `Localidade-alvo`.
- [ ] Aplicativos de mensagem que a marca não atende.
- [ ] Público, sem segmentar por característica sensível, como saúde, religião ou orientação sexual.

### Passo 7

Pare antes do botão que publica ou programa. Ele aceita os termos e autoriza a cobrança, e por isso é da pessoa, como o saldo, o limite de gastos e o login.

Mostre o post com o link, o objetivo, o público, o início e o fim, a verba, o total com imposto, a estimativa que a tela mostra e o que falta para a pessoa. A estimativa é da plataforma, e não um resultado prometido.

Diga qual botão a pessoa toca e em qual tela: o de publicar dentro do anúncio novo. O "Conferir e publicar" da lista [reúne todas as edições pendentes](https://en-gb.facebook.com/business/help/2198347886909401), e nele a pessoa desmarca o que não quer publicar.

### Passo 8

Quando a pessoa disser que publicou, ou chegar o aviso de aprovação, leia o anúncio na plataforma antes de responder. O histórico de atividade mostra quem criou, quando, o objetivo, o público e o orçamento.

Se o anúncio no ar é diferente do que foi montado, diga a diferença sem corrigir: outra pessoa da conta pode ter decidido. Avise do rascunho que sobrou, para ninguém publicar os dois.

Não termine com rascunho sobrando. Abra cada um, compare com a versão no ar, diga o que muda e pergunte se a pessoa quer publicar ou descartar. O descarte não tem volta: faça só com o sim dela àquele rascunho, e confira depois que o número sumiu do botão. Sem resposta, deixe o rascunho registrado como pendência.

Diga se falta tocar em algo. O botão com número que continua na tela é de outra edição quando o anúncio novo já saiu do rascunho. Traduza o [status](https://www.facebook.com/business/help/650774041651557), lido nos três níveis: "Em processamento" leva minutos e pode levar até 8 horas, "Em análise" espera a aprovação e "Ativo" já pode aparecer.

### Passo 9

Registre o anúncio publicado na lista de anúncios do mapeamento de dados do projeto, com uma linha por anúncio. Rascunho não entra. Leia as propriedades e a descrição de cada uma antes de gravar, porque a pessoa pode ter mudado a lista, e siga `definir-fonte-de-dados`. Cada dado vai na propriedade dele:

- [ ] **Relações**: o post e a campanha de conteúdo.
- [ ] **Decisão**: o objetivo, a verba total e por que fizemos, com a data.
- [ ] **Cronologia**: o início, a primeira exibição e o fim, com a hora e o fuso.
- [ ] **Público**: o local, o raio em km e os outros detalhes, separados.
- [ ] **Conciliação**: o link e o nome exato da campanha, do conjunto e do anúncio na plataforma.
- [ ] **Status**: o que a plataforma mostra.

O gasto, as impressões e os outros resultados são medições, por `definir-medicao-de-metrica`, ligadas ao anúncio. Não os repita na linha nem no texto do que aprendemos. O corpo da página não recebe dado que tem propriedade. Dado sem propriedade vai na resposta, com a sugestão de criar uma. Sem a lista de anúncios, registre na campanha de `definir-campanha-de-conteudo` e diga que ela falta.

### Passo 10

Enquanto o anúncio roda, confira a entrega: umas horas depois do início e de novo antes da metade do período. "Ativo" diz que ele pode aparecer, e não que está aparecendo. Leia as impressões, as pessoas alcançadas, o gasto e a hora da leitura, com o dia de hoje no período do relatório.

Diga de qual anúncio é o gasto, pelo post e pelas datas, e compare com a verba total. O valor é [aproximado e pode levar até 48 horas para fechar](https://www.facebook.com/business/help/1406571646230212). Se a pessoa viu alguns centavos a mais ou a menos, atualize a tela, diga os dois números e a hora, e explique o atraso.

Com impressões e gasto perto de zero, avise na hora, com os números e o tempo que resta. Veja o que a plataforma aponta: análise pendente, saldo, limite de gastos, público pequeno, verba baixa e posicionamentos sem veiculação. Abra a lista deles: parceria com outro perfil, vídeo no meio do carrossel, proporção da arte e botão de mensagem podem fechar lugares. A causa que a tela não confirma vai como possível. Mudar verba, público ou data é decisão da pessoa.

### Passo 11

Depois do fim, leia o gasto, as visualizações e o resultado do objetivo e compare com a estimativa. Grave as medições e atualize a linha do anúncio: o status, a primeira exibição e o que aprendemos, com o que repetir ou mudar no próximo.

## Problemas comuns

### Peça do post fora do catálogo

Se você montar o anúncio sem conferir as marcações, a pessoa paga para mostrar uma peça que ninguém consegue abrir.

1. Confira cada slide antes de pôr verba.
2. Compare a coleção inteira da loja com o catálogo.
3. Siga `publicar-catalogo-nos-canais` e marque as peças antes do anúncio.

### Aviso de aprovação lido como o anúncio montado

Se você concluir pelo e-mail de aprovação que a pessoa publicou o que você montou, a resposta erra quem publicou, o objetivo e o horário.

1. Abra o anúncio na plataforma e leia o histórico de atividade.
2. Diga quem criou e o que ficou diferente.

### Dois anúncios do mesmo post

Se você deixar um rascunho sem avisar, outra pessoa da conta publica o dela, e o rascunho continua a um clique de gastar de novo.

1. Procure anúncio e rascunho antes de montar e depois de publicar.
2. Diga que o rascunho sobrou e recomende descartá-lo. A decisão é da pessoa.

### Nome automático no conjunto

Se você der nome só à campanha, a lista mostra "Novo conjunto de anúncios" e a pessoa não sabe de qual post é o gasto.

1. Dê o nome nos três níveis antes de entregar o rascunho, com o ID do post entre colchetes no começo.
2. Num anúncio que já existe, proponha o nome novo e troque só com o sim da pessoa.
3. Se ele está em processamento ou em análise, espere ficar ativo, porque não há confirmação de que trocar o nome não recomeça a análise.

### Nome que não diz qual é o post

Se você chamar o anúncio de "Engajamento com o carrossel", ele se confunde com o do próximo carrossel.

1. Ponha o ID do post no começo, como em "[POST-12] Bastidores do ensaio".
2. Confira se a página do post com esse ID é a do post anunciado.

### Botão de publicar que continua na tela

Se você mandar a pessoa tocar no "Conferir e publicar" porque ele tem um número, ela pode publicar uma edição antiga e esquecida.

1. Abra a lista e diga de qual anúncio é cada edição.
2. Diga que o anúncio novo já foi publicado e que ela não precisa tocar ali.
3. Recomende descartar a edição antiga e avise que o descarte não tem volta.

### Rascunho criado ao conferir o anúncio

Se você mexer num campo de um anúncio no ar e fechar o editor, a Meta [guarda a mudança como rascunho](https://en-gb.facebook.com/business/help/2198347886909401), e ela sobra para a próxima pessoa.

1. Leia os números na lista, sem abrir o editor, quando a lista basta.
2. Se abriu o editor, compare o número do botão antes e depois.
3. Se o número subiu, diga à pessoa e peça o sim para descartar o rascunho que você criou.

### Mudança do rascunho dita pelo rótulo

Se você disser que a arte mudou porque a tela mostra "Criativo", pode errar. O rótulo cobre a imagem, o texto e a página que assina o anúncio.

1. Abra o rascunho e compare campo por campo com a versão no ar.
2. Diga só a diferença que você viu. Quem fez a mudança vai como desconhecido, se a tela não mostra.

### Dado do anúncio no corpo da página

Se você escrever no corpo da página os nomes da plataforma, o raio ou a hora da primeira exibição, ninguém filtra, ordena nem compara um anúncio com outro.

1. Ponha cada dado na propriedade dele e deixe vazia a que você não sabe.
2. Se a propriedade surgiu depois, leve o dado do corpo para ela e confira a gravação antes de tirar o texto.
3. Não junte dois dados numa propriedade, como "a cidade e mais 40 km" no público.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### quero fazer uma campanha com R$ 10

Recomendei turbinar o post que pedia mensagem até a data da festa. Duas peças do carrossel não estavam marcadas, e a comparação com a loja mostrou outras peças novas fora do catálogo. A tela pedia mais de R$ 5 por dia, então montei um dia, com início no dia seguinte. Entreguei o total com imposto, o saldo que faltava e o botão de programar para a pessoa.

### esse botão azul com o número 1, eu preciso clicar nele também?

Respondi que não, porque o anúncio novo já estava publicado. Abri a lista: a edição pendente era do anúncio anterior, que já tinha acabado. Expliquei que o número conta mudanças guardadas e não publicadas, e ofereci descartar aquela.

## Casos-limite

- A pessoa não tem acesso à conta de anúncios: escreva a configuração para quem tem, sem pedir senha.
- A plataforma está desconectada no navegador: peça que a pessoa entre. Não faça o login.
- O post tem collab: confirme com a outra conta quem paga e quem responde. Confira também a parceria no rascunho: num caso visto na Meta, ela ligou sozinha, fechou posicionamentos, e desligá-la tirou o post escolhido.
- O post não tem página no banco de conteúdos, ou o banco não tem ID: use a data de publicação no lugar do ID e diga o que falta. Não invente um número.
- O post já está em anúncio e falta marcar uma peça: diga que não sabe se a plataforma deixa editar durante o anúncio, em vez de garantir.
- O rascunho é de outra pessoa da conta, ou ainda não foi publicado nenhuma vez: pode ser trabalho em andamento. Pergunte de quem é antes de propor o descarte.
- A primeira exibição não aparece na plataforma: deixe a propriedade vazia e diga a janela que você viu, como "entre 16h e 17h". Não grave a hora da sua leitura.
- Uma leitura no navegador falha: siga `contornar-falha-de-ferramenta`.
- O post tem música: diga que música protegida pode impedir o anúncio, mesmo sem aviso no rascunho.
- A pessoa quer pôr mais saldo porque o anúncio quase não gasta: diga que saldo não resolve falta de entrega, e sugira esperar a próxima leitura.
- A verba ou o objetivo muda depois do sim: peça o sim de novo, por `formalizar-decisao`.

## Pegadinhas

- O status "Ativo" parece dizer que o anúncio está rodando bem. Ele pode ter uma impressão só e nenhum gasto.
- O valor da tela de adicionar saldo parece o que falta. Ele vem com uma sugestão bem maior que a verba.
- O botão de aumentar o limite de gastos parece abrir o limite. Numa conta pré-paga, ele pode abrir a tela de adicionar saldo.
- A tela diz que está tudo pronto para publicar. Isso só quer dizer que os campos têm valor, inclusive os padrões que ninguém escolheu.
- O anúncio que já acabou pode continuar como "Ativo" por um tempo. Confira a data de término antes de dizer que ele ainda gasta.
- O campo de hora parece aceitar o texto colado. Digite um dígito por vez e leia o valor que ficou.
- O relatório parece zerado depois do começo do anúncio. O período padrão pode terminar ontem, e os números demoram a entrar.
- O e-mail da plataforma chega a todos com acesso à conta. Recebê-lo não mostra quem publicou.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
