---
name: criar-anuncio-em-rede-social
description: Monta, confere e acompanha um anúncio pago em rede social, como turbinar um post, da conferência da conta e dos produtos até o rascunho pronto para a pessoa publicar. Usada quando pedem para impulsionar, patrocinar ou pôr verba num post. NÃO serve para criar a arte, planejar a campanha de conteúdo nem publicar o anúncio.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - contornar-falha-de-ferramenta
    - definir-campanha-de-conteudo
    - definir-grafia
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
```

As habilidades dos plugins `meetings` e `retail` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela. Sem o `meetings`, peça o sim na própria conversa.

## Instruções

### Passo 1

Escolha o post e diga o motivo: ele precisa chamar para uma ação e ter validade maior que o período do anúncio. A recomendação de verba, público e objetivo segue o subagente `gestao-de-trafego-pago`.

Trate o valor pedido como o total, e não por dia, e diga isso. O nome da marca segue `definir-grafia`: o portfólio ou a conta na plataforma pode usar outra grafia, e ela não corrige a da marca.

### Passo 2

Antes de montar, confira o que já existe na conta, inclusive de outra pessoa com acesso:

- [ ] Anúncio ativo ou programado para o mesmo post.
- [ ] Rascunho pendente de publicação.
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

- [ ] Duração e data de término: a tela sugere mais dias que o pedido.
- [ ] Início antes da validade da chamada do post, com folga para a análise da plataforma.
- [ ] `Variações automáticas do criativo`.
- [ ] Expansão automática para fora da `Localidade-alvo`.
- [ ] Aplicativos de mensagem que a marca não atende.
- [ ] Público, sem segmentar por característica sensível, como saúde, religião ou orientação sexual.

### Passo 7

Pare antes do botão que publica ou programa. Ele aceita os termos e autoriza a cobrança, e por isso é da pessoa, como o saldo, o limite de gastos e o login.

Mostre o post com o link, o objetivo, o público, o início e o fim, a verba, o total com imposto, a estimativa que a tela mostra e o que falta para a pessoa. A estimativa é da plataforma, e não um resultado prometido.

### Passo 8

Quando a pessoa disser que publicou, ou chegar o aviso de aprovação, leia o anúncio na plataforma antes de responder. O histórico de atividade mostra quem criou, quando, o objetivo, o público e o orçamento.

Se o anúncio no ar é diferente do que foi montado, diga a diferença sem corrigir: outra pessoa da conta pode ter decidido. Avise do rascunho que sobrou, para ninguém publicar os dois.

### Passo 9

Enquanto o anúncio roda, confira a entrega: umas horas depois do início e de novo antes da metade do período. "Ativo" diz que ele pode aparecer, e não que está aparecendo. Leia as impressões, as pessoas alcançadas, o gasto e a hora da leitura, com o dia de hoje no período do relatório.

Com impressões e gasto perto de zero, avise na hora, com os números e o tempo que resta. Veja o que a plataforma aponta: análise pendente, saldo, limite de gastos, público pequeno, verba baixa e posicionamentos que o formato do post não aceita. A causa que a tela não confirma vai como possível. Mudar verba, público ou data é decisão da pessoa.

### Passo 10

Depois do fim, leia o gasto, as visualizações e o resultado do objetivo, compare com a estimativa e registre na campanha, quando `definir-campanha-de-conteudo` tem uma.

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
2. Diga que o rascunho sobrou. Descartá-lo é decisão da pessoa.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### quero fazer uma campanha com R$ 10

Recomendei turbinar o post que pedia mensagem até a data da festa. Duas peças do carrossel não estavam marcadas, e a comparação com a loja mostrou outras peças novas fora do catálogo. A tela pedia mais de R$ 5 por dia, então montei um dia, com início no dia seguinte. Entreguei o total com imposto, o saldo que faltava e o botão de programar para a pessoa.

## Casos-limite

- A pessoa não tem acesso à conta de anúncios: escreva a configuração para quem tem, sem pedir senha.
- A plataforma está desconectada no navegador: peça que a pessoa entre. Não faça o login.
- O post tem collab: confirme com a outra conta quem paga e quem responde.
- O post já está em anúncio e falta marcar uma peça: diga que não sabe se a plataforma deixa editar durante o anúncio, em vez de garantir.
- Uma leitura no navegador falha: siga `contornar-falha-de-ferramenta`.
- A verba ou o objetivo muda depois do sim: peça o sim de novo, por `formalizar-decisao`.

## Pegadinhas

- O status "Ativo" parece dizer que o anúncio está rodando bem. Ele pode ter uma impressão só e nenhum gasto.
- O valor da tela de adicionar saldo parece o que falta. Ele vem com uma sugestão bem maior que a verba.
- O botão de aumentar o limite de gastos parece abrir o limite. Numa conta pré-paga, ele pode abrir a tela de adicionar saldo.
- A tela diz que está tudo pronto para publicar. Isso só quer dizer que os campos têm valor, inclusive os padrões que ninguém escolheu.
- O relatório parece zerado depois do começo do anúncio. O período padrão pode terminar ontem, e os números demoram a entrar.
- O e-mail da plataforma chega a todos com acesso à conta. Recebê-lo não mostra quem publicou.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
