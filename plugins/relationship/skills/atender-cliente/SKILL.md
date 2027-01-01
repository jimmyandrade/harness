---
name: atender-cliente
description: Conduz a conversa com uma pessoa cliente, da etapa do funil ao fechamento e ao pós-venda, e decide o próximo passo. Usada quando a pessoa quer responder, retomar ou fechar uma venda direta, por mensagem ou num ponto físico, como uma feira. NÃO serve para venda entre empresas, registrar a venda nem analisar o atendimento depois.
metadata:
  author: jimmyandrade
  version: "0.18.0"
  related:
    - definir-cliente-da-loja
    - definir-feedback-de-cliente
    - definir-link-rastreavel
    - escolher-canal-de-resposta
    - evoluir-habilidade
    - definir-negociacao
    - definir-perfil-social
    - definir-pessoa
    - diagnosticar-funil
    - mencionar-pessoa
    - redigir-mensagem-para-uma-pessoa
    - registrar-atendimento
  models:
    - bilhete-de-compra
---

# Atender cliente

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Horas até a conversa parada` conta a partir da última mensagem nossa sem resposta.
"Horas até a conversa parada": 24
# `Formas de prova e fechamento` são os caminhos que o negócio oferece, como visita ao espaço dele ou atendimento na casa da pessoa. Vazio: pergunte.
"Formas de prova e fechamento": []
# `Fontes de venda` são os materiais do negócio sobre crescimento, vendas e funil de vendas e de marketing. Vazio: procure-os na fonte de dados do projeto, consulte os que achar e proponha gravá-los aqui; sem achar, diga isso junto do rascunho.
"Fontes de venda": []
# `Desconto do cupom sugerido (%)` é o desconto do cupom com o nome da pessoa que se sugere numa conversa direta. Vazio: a sugestão pergunta o desconto.
"Desconto do cupom sugerido (%)": ""
# `Validade do cupom sugerido (dias)` conta a partir do envio. Vazio: a sugestão pergunta a data limite.
"Validade do cupom sugerido (dias)": ""
```

## Instruções

### Passo 1

Leia o cadastro por `definir-pessoa` e o histórico por `definir-negociacao` antes de responder ou agir, inclusive os comentários resolvidos, mesmo quando ninguém pergunta um fato. Comentário e propriedade que divergem vão os dois à pessoa, sem escolher, e comentário que não deu para ler é dito na resposta. Sem contexto da relação, da intenção, do canal ou da etapa, peça-o antes de escrever.

Garanta que a pessoa e o perfil social por onde ela fala estão cadastrados e ligados um ao outro, por `definir-pessoa` e `definir-perfil-social`. O que falta é criado na mesma execução, sem perguntar, e o perfil que existe sem a pessoa ligada é completado. Isso vale mesmo quando ela só mandou uma mensagem e nunca comprou.

Abra as `Fontes de venda` em toda venda, antes de escolher a etapa, o próximo passo e a abordagem, e de novo para validar o rascunho no Passo 6. Leia o resumo de cada uma e a parte que trata da etapa e do canal da conversa. O conteúdo fica na fonte: não o copie para cá nem o cite de memória. Fonte que não abriu é dita pelo nome.

### Passo 2

Com recursos configurados para o funil dela, a etapa vem de `diagnosticar-funil`: o de venda ao cliente final antes da compra, e o de experiência do cliente depois dela.

Sem esses recursos, diga em que etapa a pessoa está: descoberta, interesse, comparação, prova, negociação, decisão, pagamento, entrega, pós-venda ou encerrada.

Nos dois casos, considere o que o cadastro diz do potencial dela: compras anteriores, urgência, data marcada e engajamento. Sem dado para dizer a etapa, pergunte o que falta antes de uma mensagem de fechamento.

A conversa sem resposta há mais de `Horas até a conversa parada` está parada. Reconheça a pausa e retome conforme a etapa antes de dar a pessoa por perdida. Sem a data e a hora da nossa última mensagem, peça-as ou diga a incerteza.

Quando a demora foi nossa, como uma resposta prometida que não saiu, a mensagem pede desculpas por ela antes de qualquer pergunta. O motivo da demora e o compromisso daqui para a frente entram só quando quem opera a sessão os confirma.

### Passo 3

Escolha um próximo passo: pergunta, retomada, prova, reserva, pagamento, entrega, pós-venda ou encerramento cuidadoso.

Vá para o fechamento quando a pessoa já sabe o que precisa para decidir, como preço, disponibilidade, fotos e prazo. Com uma lacuna, pergunte só o que falta. Não pressione quem ainda pesquisa, está em dúvida sobre o produto ou mostra pouca intenção.

No fechamento, proponha uma ação concreta entre as `Formas de prova e fechamento`, pela etapa, urgência, valor, logística e agenda da equipe. Ir até a pessoa é uma conveniência oferecida, sem insistência. Ajude a responder onde, quando e como pagar, com pergunta fechada ou semiaberta.

Escolha o produto a sugerir pelo que a conversa e o cadastro dizem: o que a pessoa pediu ou viu, o tamanho dela, a ocasião e o que não serviu antes. Leia todas as páginas do resultado do catálogo, e não só a primeira, e fique só com o que está disponível no tamanho dela.

Cada produto sugerido vai com o link direto da página dele, na variante do tamanho da pessoa e com rastreio, e nunca como foto solta: a forma segue `escolher-canal-de-resposta`, do plugin `messages`.

Com o tamanho conhecido e mais de um produto disponível nele, mande também um link só com esses produtos, como uma coleção da loja. Confira na própria loja que cada produto do link tem estoque naquele tamanho: a condição de tamanho e a de estoque podem ser lidas em variantes diferentes, e entra o produto que só tem estoque em outro tamanho. O link leva o rastreio por `definir-link-rastreavel`, do plugin `content`, com a campanha da loja, para medir as visitas e as compras.

Característica do corpo que a pessoa contou, como ombros largos, entra na escolha: compare a medida da peça que ela afeta. Sem essa medida no cadastro do produto, diga isso a quem opera a sessão e não prometa que serve. A característica orienta a escolha e não aparece na mensagem, nem como elogio nem com as palavras da própria pessoa: devolvida a ela, soa como julgamento do corpo. Fale do produto, como o caimento, e ofereça as medidas dele.

Quando falta um dado que muda a escolha, como o tamanho, pergunte-o antes e não cite produto na mensagem.

Pergunte o que a pessoa sabe responder hoje, como quais tamanhos funcionam para ela. Não peça que ela lembre um detalhe de uma conversa ou prova antiga, como se a peça ficou pequena ou grande.

Ao mostrar o rascunho a quem opera a sessão, diga por que cada produto entrou, quantos itens do catálogo foram vistos e o motivo real de cada um que ficou de fora.

Antes de oferecer um produto, leia as objeções que a pessoa já fez e as que o produto já recebeu, e ofereça já com a resposta a elas, também a quem nunca as fez.

Numa objeção, responda sempre com uma proposta, como outro jeito de usar o produto, e registre-a por `definir-feedback-de-cliente`, que guarda o histórico e leva a resposta ao texto do produto.

A proposta convida a pessoa a imaginar o uso, como "imagina com um cinto", e traz um caso real de quem usou assim, quando a pessoa que opera a sessão ou o registro o confirmam. Vale também para os produtos parecidos, e a mensagem diz isso.

Termine a mensagem de venda com uma pergunta inteira que leve a pessoa a uma ação possível agora, conforme a etapa: na comparação, escolher entre os produtos mostrados; na dúvida, receber a informação que falta; na decisão, reservar, pagar ou combinar a entrega. Faça uma pergunta só, sobre o produto ou o próximo passo, como "Qual das duas combina mais com você?". A pergunta solta, como "Quer?", não serve. No encerramento cuidadoso e no pós-venda sem pendência, não force a pergunta.

No ponto de contato físico, como uma feira, prepare quem atende antes de abrir e siga as mesmas etapas:

- Fique disponível para quem chega, com o celular guardado. Se uma pessoa só não dá conta, diga isso antes do ponto.
- Convide sem insistir: apresente o produto por demonstração, prova ou amostra, respeite o tempo de quem visita e ouça o que a pessoa procura antes de sugerir.
- Quem não compra na hora leva um contato fácil. Para cadastrá-la, diga o que será enviado e deixe que ela escolha. Sem o sim, não cadastre nem escreva depois.
- A conversa que termina ali continua por `registrar-atendimento`, com o que ela procurava e o que perguntou.

### Passo 4

Ao falar de preço, não cite ferramenta de precificação, remarcação nem o motivo interno da mudança: diga o benefício para a pessoa. A palavra para a condição vem do vocabulário.

Quando a meta é reativar o interesse ou gerar o clique, não escreva o preço novo: diga que há uma condição e mande o link. Quando a meta é fechar na conversa, diga preço, disponibilidade, formas de pagamento e próximo passo. A retomada fala do interesse daquela pessoa, e não é anúncio.

Em conversa direta, sugira a quem opera a sessão um cupom com o nome da pessoa, com o `Desconto do cupom sugerido (%)`, um uso só e a data limite de `Validade do cupom sugerido (dias)`. Diga na sugestão o código, em que produtos ele vale, a data limite e se ele soma com outro desconto. Crie o cupom só depois do sim, e não o cite no rascunho como se já existisse. O código leva só o primeiro nome, porque o link e o relatório o mostram. Depois de criado, releia-o na loja antes de enviar.

### Passo 5

Antes de pedir um dado, como endereço, nome completo ou documento, abra com calor e diga para que ele serve. Num dado sensível ou inesperado, diga também o limite do uso, para o pedido não parecer golpe.

No pós-venda, use ao menos um fato verificável da compra ou da entrega, sem inventar intimidade, e leia os pronomes como `mencionar-pessoa` manda. Para o bilhete que acompanha o produto, leia o modelo de saída `bilhete-de-compra` quando for gerar a saída.

### Passo 6

Escreva a mensagem por `redigir-mensagem-para-uma-pessoa`, que confere o vocabulário e o que já foi dito.

Valide o rascunho contra as `Fontes de venda` antes de mostrá-lo e corrija o que elas contradizem. Junto dele, diga sempre a quem opera a sessão:

- o funil, a etapa e a evidência, com o que falta para a etapa seguinte;
- a meta da mensagem e a ação que a pergunta final pede;
- o semáforo das técnicas, numa tabela com uma linha por técnica usada ou recomendada pela fonte para aquela etapa.

| Técnica | Leitura | Na mensagem | Fonte |
|---|---|---|---|
| <técnica> | 🟢 Atendeu | <trecho em que ela aparece> | <link> |
| <técnica> | 🟡 Em parte | <o que há e o que falta> | <link> |
| <técnica> | 🔴 Não atendeu | <o que falta e o motivo de ficar assim> | <link> |
| <técnica> | Sem fonte | <trecho> | nenhuma |

A cor nunca vai sozinha: a palavra ao lado diz o mesmo a quem não distingue as cores ou usa leitor de tela. O que não tem fonte, ou a conversa não mostra, fica sem cor. O vermelho e o amarelo que dá para resolver são corrigidos antes de mostrar o rascunho; o que sobra traz o motivo. A mesma tabela serve para rever uma conversa já enviada, e ela não vai à pessoa cliente.

Recuse a técnica que engana ou pressiona, como escassez, prazo ou prova social que não existe, mesmo quando a fonte a ensina.

Com mais de uma mensagem a enviar, mande uma por vez e leia a conversa e o que quem opera a sessão disse antes da seguinte: uma correção no meio para o envio. Quando a pessoa mandou mais de uma mensagem, responda cada uma citando-a.

Registre a conversa inteira na mesma execução, sem esperar o pedido: tudo o que a pessoa mandou e tudo o que saiu de nós, também as mensagens antigas que o cadastro ainda não tem. Cada mensagem vai com o texto exato, a data, a hora, o canal e quem falou. Quando a conversa não mostra a hora, o registro diz isso.

O que a pessoa comunicou, com a resposta enviada, vai para o registro por `definir-feedback-de-cliente`. O comentário datado, por `definir-negociacao`, leva só o que o registro não mostra, como uma decisão ou uma pendência. O que saiu é lido na conversa depois do envio, e não copiado do rascunho. Rascunho não enviado não entra como mensagem enviada. A promessa feita e não cumprida e o que falta responder ficam como pendência. Releia os registros e dê o link de cada um na resposta.

O que a pessoa conta do próprio corpo ou do tamanho que usa é gravado na mesma execução, sem esperar o pedido, nos campos que o mapeamento de dados do projeto tem para isso: o tamanho, a data em que ela o informou e as palavras dela. Tamanho muda: um tamanho novo troca o valor e a data, e o anterior fica no comentário. Grave o mesmo no cliente da loja, por `definir-cliente-da-loja`, do plugin `retail`. Grave só o que ela disse, sem deduzir pela foto, pela compra nem pelo pronome.

Cada propriedade alterada deixa um comentário de auditoria datado na página, com o valor de antes, o de depois, a origem da informação e quem pediu. Sem campo para o dado, ele fica no comentário, e a resposta sugere criar o campo.

Quando a pessoa responde, compare a resposta com a ação pedida e registre no comentário a técnica usada e o que aconteceu. O que a validação ou a resposta ensinou, e que vale para outras vendas, vai para a habilidade ou o subagente responsável por `evoluir-habilidade`, do plugin `skill-authoring`. Um caso só é indício: diga isso, e não o escreva como regra de resultado.

A mesma mensagem que muda antes de outra interação, como o rascunho que foi enviado ou o texto corrigido, edita o comentário dela, sem criar outro. Na dúvida se é outro momento, pergunte.

## Problemas comuns

### Retomada genérica para quem já pode decidir

Se você mandar outra explicação a quem já sabe preço, prazo e disponibilidade, a conversa esfria sem pedir a decisão.

1. Confira o que a pessoa já sabe no histórico.
2. Proponha a ação de fechamento.

### Bastidor no texto

Se você contar que o preço foi remarcado por uma ferramenta, a pessoa lê liquidação e regra interna.

1. Tire a ferramenta e o motivo.
2. Diga só o que ela ganha.

### Produto escolhido pela ordem da busca

Se você sugerir os primeiros resultados da busca na loja, a pessoa recebe um produto que pode não existir no tamanho dela, e quem opera a sessão não sabe por que ele foi escolhido.

1. Leia todas as páginas do resultado e filtre pelo pedido, pelo tamanho e pela disponibilidade.
2. Sem o tamanho, pergunte quais funcionam para ela e deixe os produtos para a mensagem seguinte.
3. Diga o critério junto do rascunho.

### Pergunta que depende da memória da pessoa

Se você perguntar, meses depois, qual era o tamanho da peça e como ela ficou, a pessoa pode não lembrar, e a conversa que já demorou para de novo.

1. Troque a pergunta sobre o passado por uma sobre o que vale hoje: quais tamanhos funcionam para ela.
2. Faça uma pergunta só.

### Mensagem enviada sem registro

Se você enviar a resposta e encerrar, o histórico fica só no canal: a próxima sessão não sabe o que foi prometido, e quem opera a sessão tem de pedir o cadastro e o registro.

1. Cadastre a pessoa e o perfil social que faltam e ligue os dois.
2. Registre o que chegou e o que saiu, com o texto exato, desde a primeira mensagem que falta.
3. Diga o que gravou, com os links, e o que ficou pendente.

### Corpo da pessoa citado na mensagem

Se você justificar a sugestão com o corpo dela, como em "pra quem tem ombros largos como você", ela pode ler que há algo errado com o corpo, mesmo tendo sido ela a contar.

1. Tire a frase sobre o corpo e deixe a sugestão com a qualidade do produto: "A nossa sugestão é este, que tem caimento amplo".
2. Ofereça as medidas do produto para ela comparar com uma peça dela, sem apontar a parte do corpo.

### Final que não leva a uma ação

Se você fechar com uma pergunta solta, como "Quer?", ela soa como súplica ou pressão. Se fechar só em afirmação, a pessoa não sabe o que fazer em seguida, e a venda para.

1. Diga a ação que a etapa pede.
2. Faça dela uma pergunta inteira: "Qual das duas você quer comparar com uma camisa sua? A gente te passa as medidas dela".

### Venda sem consultar as fontes

Se você escrever a mensagem sem abrir as `Fontes de venda`, ela sai sem etapa nem técnica, e quem opera a sessão precisa pedir a explicação.

1. Abra as fontes antes do rascunho e na validação.
2. Diga a etapa e a evidência e mostre o semáforo das técnicas junto dele.
3. Com o parâmetro vazio, procure os materiais e proponha gravá-los.

### Tamanho dito na conversa e perdido

Se você usar o tamanho só para escolher o produto e não o gravar, a próxima conversa pergunta de novo o que a pessoa já respondeu.

1. Grave o tamanho, a data em que ela o informou e o que ela disse do corpo.
2. Grave o mesmo no cliente da loja, ou diga por que ele ainda não existe.
3. Deixe o comentário de auditoria.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a cliente pediu o preço do casaco há dois dias e sumiu, retoma com ela

Li o cadastro e o histórico: a etapa era comparação e a conversa estava parada. A retomada falou do casaco que ela olhou, fez uma pergunta sobre o uso e não repetiu o preço.

### responde quem pediu para ver outras estampas porque a camisa não serviu

O pedido tinha meses, e a resposta prometida não saiu. O primeiro rascunho citou três camisas da primeira página da busca, e o segundo perguntou o tamanho daquela camisa e se ela ficou pequena ou grande. A pessoa que operava a sessão corrigiu os dois. O texto final pediu desculpas pela demora, com o motivo que ela deu, e perguntou quais tamanhos funcionam para a pessoa cliente, sem citar produto.

O perfil social existia sem pessoa ligada, e nenhuma mensagem estava registrada: a página da pessoa foi criada e ligada ao perfil, e as mensagens dos dois lados, desde a primeira, entraram com o texto exato.

### ela respondeu que usa M e tem ombros largos

O tamanho, a data da mensagem e a frase dela foram gravados nos campos da pessoa, com comentário de auditoria. Os produtos vieram do catálogo inteiro, só com M em estoque, e as camisas sem medida de ombro foram ditas a quem operava a sessão. O link só com os produtos em M saiu com a campanha da loja, e o cupom com o nome dela foi sugerido com desconto e data limite, e criado só depois do sim.

A validação contra as fontes veio tarde, depois do envio. A etapa era comparação, com a dúvida se a camisa serve: a evidência era a troca que não serviu e o tamanho informado. A fonte sobre a jornada diz que a compra acontece quando o risco da escolha diminui, e outra manda só avançar com o passo anterior bem feito: a mensagem ofereceu o cupom antes das medidas. Faltou também a pergunta final que levasse a escolher uma das duas.

## Casos-limite

- A venda é para uma empresa: não rode. Siga `definir-negociacao`.
- O perfil mostra só o primeiro nome: cadastre a pessoa mesmo assim, com o sobrenome pendente, como `definir-pessoa` manda para quem conversou direto com o negócio.
- A pessoa recusou: encerre com cuidado e registre, sem novo convite.

## Pegadinhas

- Uma coleção automática por produto parece bastar para o tamanho em estoque. No Shopify, use a fonte por variante, com o tamanho e o estoque maior que zero juntos, e uma regra para cada formato do nome da variante, como `M`, `Azul / M` e `M / Azul`. "Contém M" traz `Multicolorido`. Um rascunho entra na contagem, mas quem visita a loja não o vê.
- O tempo sem resposta parece contar da mensagem da pessoa. Ele conta da nossa última mensagem.
- Um preço menor parece a melhor notícia para pôr no texto. Quando a meta é o clique, ele fica no link.
- Um cupom com o nome da pessoa parece uma gentileza que se cria na hora. Ele muda o preço: é sugestão até quem opera a sessão aprovar o desconto, o alcance e a data limite.
- Citar produtos com a lista de tamanhos parece resolver a falta do tamanho dela. Quem já ouviu que não serviu pode gostar justamente do que não existe no tamanho dela.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
