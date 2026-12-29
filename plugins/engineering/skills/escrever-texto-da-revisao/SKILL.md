---
name: escrever-texto-da-revisao
description: Escreve o texto de uma revisão de pull request, o corpo e os comentários inline, no idioma da pessoa que recebe, com a postura de pergunta e o `@login` de quem abriu. Usada por quem publica uma revisão. Não serve para achar os problemas, decidir a ação da revisão nem publicar.
metadata:
  author: jimmyandrade
  version: "0.5.0"
  related:
    - definir-idioma-da-conversa
    - evoluir-habilidade
    - levantar-contexto-do-pull-request
    - publicar-resposta-de-revisao
    - publicar-revisao-de-codigo
    - redigir-com-tom-de-voz
---

# Escrever o texto da revisão

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível, depois nas instruções de usuário. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar. Um valor vazio não impõe regra.
```yaml
# `Postura dos comentários` é `pergunta` ou `veredito`: com `pergunta`, nenhum achado vira "isto é um erro", e sim o que você viu e uma pergunta.
"Postura dos comentários": "pergunta"
"Revelar que a revisão foi automática": "sim"
# `Dizer que a descrição foi lida` é `sim` ou `não`: com `sim`, o corpo da revisão diz, numa frase, que a descrição do PR foi lida antes de revisar. A frase só entra quando a ficha de `levantar-contexto-do-pull-request` registra a descrição lida.
"Dizer que a descrição foi lida": "não"
"Idioma da revisão sem preferência conhecida": "o idioma do projeto"
"Tradução recolhível": "não"
"Idioma pelo histórico": "o idioma que predomina"
"Gravar o idioma levantado": "não"
"Voz em PR aberto por bot": ""
"Frase sobre o idioma": "sim"
"Rótulo de prioridade no texto": "não"
# `Abertura da revisão`: `versão curta e versão longa` escreve o par com os rótulos do vocabulário. `versão única` ou vazio escreve uma vez, sem rótulos. O vocabulário não cobre essa escolha.
"Abertura da revisão": ""
"Modo de aprendizado": "perguntar"
```
## Instruções

As habilidades dos plugins `messages` e `voice` citadas aqui só existem com eles instalados. Sem `messages`, pule essa parte e diga qual plugin falta. Sem `voice`, escreva no tom das instruções do projeto e diga que o vocabulário não foi conferido.

### Passo 1

Siga `definir-idioma-da-conversa` para a pessoa que recebe a revisão, passando `Idioma da revisão sem preferência conhecida`, `Idioma pelo histórico`, `Gravar o idioma levantado` e `Frase sobre o idioma`, com as revisões que ela publicou como histórico, nos PRs de outras pessoas e nos seus.
O idioma sai desse perfil, com o histórico dos textos dela, e nunca do idioma do corpo do PR.

### Passo 2

Antes de escrever, inclusive no rascunho agendado, consulte o vocabulário com `redigir-com-tom-de-voz`: agradecimento e fecho vêm dele, nunca de memória. Um comentário de achado diz o que você viu, por que importa e o que muda para quem usa ou mantém o código, e termina convidando a pessoa a responder.

Antes de mostrar ou publicar, classifique o corpo, cada comentário e a tradução como `redigir-com-tom-de-voz` manda, e troque o que vier proibido.
Com o plugin `voice` instalado, um texto que não passou pela classificação não é mostrado.

Uma aprovação sem achado é curta: abre com o `@login` de quem abriu, agradece a ajuda concreta deste PR e diz que a revisão não achou nada bloqueante.
Não descreve o que o PR faz nem lista o que foi conferido. O que foi verificado e o que não foi vai para quem chamou, no Passo 3, e não para o texto publicado.

O agradecimento é por uma ajuda concreta deste PR, nunca por algo trivial, como avisar na descrição o que qualquer PR já diz. Sem ajuda concreta, agradeça só o PR, com a frase do vocabulário.

Conte os comentários inline publicados, nenhum, um ou mais, e use a frase do vocabulário dessa quantidade. A de idioma fica num PS no fim, com a redação do vocabulário buscada por `lookup_terms`, nunca de memória. Sem frase para essa quantidade, não invente. PR aberto por bot não leva `@`.

- Com `Postura dos comentários` em `pergunta`, não declare erro confirmado e não dê ordem: separe o fato da decisão e termine em pergunta.
- Todo ponto que tem uma linha no diff, ou uma linha próxima dele, vai inline, ancorado nessa linha. O corpo geral fica curto: o resultado do que foi rodado e comparado e o que não tem linha, como a imagem do resultado. Ele não cita arquivo, função nem chamada.
- Quando o corpo diz que quer entender N pontos, lista os N numerados, um por linha, e cada um diz o ponto em uma frase ou aponta o comentário inline. Os pontos nunca vão todos num parágrafo só.
- Escreva em palavras, não pelo rótulo: com `Rótulo de prioridade no texto` em `não`, o nome da categoria nunca aparece.
- Com `Dizer que a descrição foi lida` em `sim` e a descrição registrada como lida na ficha, o corpo diz isso numa frase, com a redação do vocabulário buscada por `lookup_terms`, nunca de memória. Sem a leitura registrada, não diga. Vale também quando a revisão usou IA: a frase só afirma a leitura e não mexe em `Revelar que a revisão foi automática`.
- Com `Revelar que a revisão foi automática` em `não`, não mencione automação, ferramenta nem nome de habilidade, e não deixe rodapé de ferramenta.
- Siga `Abertura da revisão`. O par só entra com `versão curta e versão longa`, também na tradução.
A versão curta tem de uma a três frases: o resultado da revisão e o que a pessoa precisa fazer, se precisar.
A versão longa vem em parágrafos separados, um por tema, e os pontos a responder vão numerados, um por linha, nunca num bloco só.
Um corpo que cabe em duas frases fica sem o par.
- Cada comentário que fala com uma pessoa abre com o `@login` do GitHub dela. Quem mais entra no ponto também leva `@login`. O primeiro nome sozinho não marca a pessoa.
- Com `Voz em PR aberto por bot` em `nós`, num PR aberto por um bot, nunca escreva "você", "seu" nem @menção ao autor: use a primeira pessoa do plural, "nós", como se o ponto fosse para a discussão do time. Vale no corpo, nos comentários, nas respostas em thread e na tradução. Essa voz não leva `@`.
- Seja curto. Não escreva frase que uma pessoa não escreveria.
- Um comentário de revisão trata do próprio PR e não passa do que o ponto pede. Uma proposta que vai além dele, como mudar o processo ou a integração contínua, ou reunir várias ideias, vira uma proposta escrita à parte, numa issue ou numa página, no formato que o repositório usa, e o comentário só traz o link.
- Um comentário se entende sozinho, por quem não rodou o que você rodou. Diga onde está o ponto, com o arquivo, o passo ou a função e as linhas, e o que o código faz ali. Diga o que acontece quando ele falha e onde isso aparece, como na tela, no log ou na resposta de um comando.
- Todo nome do código citado, como passo, variável, função, constante, item de armazenamento ou endereço de chamada, vem, na primeira vez, com a categoria dele, como o evento ou a opção. O que o nome é, quem o chama ou o lê e para que serve vai numa seção recolhida `Termos usados aqui`, no fim do comentário, fora do raciocínio. O nome nunca é citado só por "essa linha", "isso", "esse item" ou "o stream".
- Um número, um tempo ou uma saída de comando vem com o que mede, a partir de quando conta e onde saiu, como "no terminal, uma linha por página" ou "tempo máximo de espera pela primeira resposta, contado desde que a página carrega".
- Um limite de tamanho, como `1024px`, diz se é largura ou altura, da janela ou do dispositivo, e o que define o limite, como uma media query. Uma parte visível diz de qual área, como os itens visíveis por inteiro numa lista que rola.
- Um evento, uma propriedade, uma função ou uma opção é citado no texto com qual dos quatro é. Onde é definido, quem recebe o dado e como, e o que um booleano muda com `true` e com `false`, vão na seção `Termos usados aqui`. Uma configuração da ferramenta de teste, como uma story, se distingue de uma propriedade do componente.
- Um antes e um depois vão num bloco `diff`, uma linha removida e uma acrescentada, cada uma com a origem.
- Um gesto diz como é feito, como toque, mouse ou touchpad, e usa o termo em inglês que o time usa, como swipe.
- Não use pronome quando o referente não é óbvio na própria frase, como "ele", "ela", "o", "lo", "isso" e "esse": repita o substantivo. "Devolvê-lo" vira "devolver o foco do teclado ao botão que abriu o modal".
- Diga o que cada ação alcança: o que foi recarregado (a página, a sessão ou o estado), qual função foi chamada e por quem, e quantas chamadas o passo espera no total e por quê.
- Ao falar de uma variável com valor inicial, diga que ela é declarada nessa linha e em que condição o valor inicial passa a ser `true`, e não que ela "começa como `true`".
- Descreva uma condição em voz impessoal ("Quando o modal é fechado, ..."), e não como ordem a quem lê ("Ao fechar o modal, remover ...").
- Um ponto de acessibilidade diz que configura uma eventual issue de acessibilidade e por quê, com o que a pessoa que usa teclado ou leitor de tela deixa de receber, como o foco ou o anúncio.
- Todo símbolo de código vai entre crases: arquivo, função, hook, componente, variável, parâmetro, flag, valor e parâmetro de endereço.
- Termo do jargão do time ou de uma ferramenta não aparece solto.
A definição, em palavras comuns, vai na seção `Termos usados aqui`: o grupo de controle de um teste A/B é a versão original, "elegível" diz a quê e por quê, e "agrupamento" diz agrupamento de quê.
- Um nome como `main` ou "a seção Deploy" diz o que é e onde fica: a branch padrão do repositório, ou o título da seção na descrição do PR, com o link ou o caminho.
- Antes de citar uma ferramenta, confira no PR e no código que ela é a que o PR usa, e diga onde.
- Escreva no idioma da pessoa, em frases simples e em termos técnicos precisos, sem gíria nem verbo figurado: "chega depois", e não "land", e "abre por código, sem ação da pessoa", e não "abre sozinho".
- A pergunta pede o dado ou a decisão de comportamento que cabe a quem escreveu o código, e nunca que a pessoa aprove um atraso ou aceite um risco, como "você está de acordo com a espera?".
- Um valor de parâmetro de endereço aparece com o endereço completo e com o que cada valor faz.
- Mostre em bloco de código o trecho de que o ponto trata, a saída que você viu e a mudança que sugere, cada um com uma frase curta antes.
Separe o texto em parágrafos curtos, um por tema: onde está, o que acontece, como você viu, o que sugere.
- Uma sugestão de mudança é testada antes de publicada, com o gesto que a mudança altera, como o swipe, e o texto conta o resultado.
- Uma sugestão diz o que muda e mostra como fica, no código. Uma ideia em poucas palavras, como "contar fora da ferramenta", não é sugestão.
- O texto conta o que foi conferido e o que se viu, não como a conferência foi montada. Diga "no celular, o último card termina a 16px da borda", e não "montei uma página para testar".
- O texto nunca diz que não rodou, não abriu ou não comparou algo que a revisão devia rodar, abrir ou comparar. Faça antes de escrever. Se uma ferramenta falhou depois de tentar de verdade, diga o que falhou e o que fica por conferir.

### Passo 3

Devolva a quem chamou o corpo e cada comentário inline, com a linha de cada um, e o idioma escolhido com a base dele.
Numa aprovação sem achado, devolva também o que foi conferido e o que não foi, fora do texto publicado.

### Passo 4

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Aprovação longa

Se você publicar uma aprovação sem achado com a lista do que o PR faz e do que foi conferido, a pessoa lê um resumo do próprio PR e o que importa, a aprovação, some no meio do texto.

1. Abra com o `@login` do GitHub de quem abriu o PR.
2. Agradeça a ajuda concreta deste PR e diga que a revisão não achou nada bloqueante. As frases vêm do vocabulário.
3. A frase de idioma fica num PS no fim, com a redação do vocabulário, e segue a quantidade.
4. Não liste o que o PR faz nem o que foi conferido. Isso vai para quem chamou, fora do texto publicado.
5. Corrija o comentário já publicado.
6. PR aberto por bot segue `Voz em PR aberto por bot` e não leva `@`.

### Corpo da revisão num parágrafo só

Se você escrever o corpo da revisão num único parágrafo com tudo o que rodou, viu e pede, a pessoa não acha o que importa e deixa de ler.

1. Com `Abertura da revisão` em `versão curta e versão longa`, abra com a versão curta: o resultado e o que ela precisa fazer.
2. Passe o resto para a versão longa, em parágrafos separados, um por tema, com os pontos a responder numerados, um por linha. O que tem linha no diff sai do corpo e vira comentário inline.
3. Faça o mesmo na tradução.

### Texto mostrado sem classificação

Se você mostrar o texto da revisão só com as frases do vocabulário e sem classificar, um termo proibido chega ao pedido de ajuste e a pessoa corrige depois.

1. Classifique o corpo, cada comentário e a tradução antes de mostrar.
2. Troque o que vier proibido e classifique de novo.
3. Só então mostre ou publique.

### Código no corpo da review

Se você citar arquivo ou função no corpo geral, o ponto perde a linha onde a pessoa o veria.

1. Ancore cada ponto de código num comentário inline.
2. Se nenhuma linha alterada se relaciona, diga isso numa frase no corpo.

### Comentário que só quem rodou entende

Se você escrever o ponto com nomes internos e números soltos, como "o teste é diferente de zero" e "saiu 0, 0, 0", a pessoa não sabe que passo é aquele, que teste é aquele nem onde a saída apareceu, e pergunta o que você quis dizer.

1. Diga onde está o ponto e o que o código faz ali, com o trecho num bloco de código.
2. Cite cada nome com a categoria e defina na seção `Termos usados aqui`, e diga onde cada número ou saída apareceu e o que mede, também num bloco de código.
3. Separe em parágrafos curtos: onde está, o que acontece, como você viu, o que sugere.
4. Mostre a sugestão em código, e não só em palavras.
5. Comentário já publicado nesse formato confuso é reescrito na mesma thread, sem perguntar.

### Comentário com termo solto

Se você escrever "cart wait", "control included", "on main", "com =0, =1 e =2", "essa linha", "isso aparece no passo" ou "ele volta", a pessoa não sabe a que o termo ou o pronome se refere e responde com outra pergunta.

1. Cite cada termo solto com a categoria dele e defina na seção recolhida `Termos usados aqui`.
2. Troque cada pronome sem referente óbvio pelo substantivo.
3. Ponha cada símbolo de código entre crases.
4. Diga onde fica a seção ou o arquivo citado, com o link ou o caminho.
5. Diga o que cada número mede, o que foi recarregado, qual função foi chamada, por quem e quantas vezes.
6. Diga se o limite é largura ou altura, se o nome é evento, propriedade, função ou opção, e mostre o antes e o depois em `diff`.
7. Troque a pergunta que pede aprovação por uma que pede o dado ou a decisão de comportamento.
8. Comentário já publicado nesse formato é reescrito na mesma thread, sem perguntar.

### Texto que conta o preparo ou a falta

Se você escrever "montei uma página para testar" ou "não rodei o Storybook", a pessoa estranha o método e entende que a revisão ficou pela metade.

1. Rode, abra ou compare o que a revisão pede antes de escrever.
2. Escreva só o que foi conferido e o resultado, com os valores.
3. Se uma ferramenta falhou depois de tentar de verdade, diga o que falhou e o que fica por conferir.

### Idioma tirado do corpo do PR

Se você usar o idioma do corpo do PR sem perfilar a pessoa, a revisão sai no idioma errado.

1. Siga o Passo 1.
2. Diga no resumo o idioma e a base.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Escreva a aprovação do PR da Ana, sem nenhum achado.

O corpo abriu com o `@login` da Ana, agradeceu a ajuda concreta do PR e disse que a revisão não achou nada bloqueante, em duas ou três frases. As frases vieram do vocabulário, e a de idioma ficou num PS no fim. O que foi conferido ficou na resposta a quem chamou.

### Escreva os comentários do PR aberto pelo bot de dependências.

O texto usou "nós" e nenhuma `@menção`, porque `Voz em PR aberto por bot` estava em `nós`. Cada ponto de código ficou num comentário inline, e o corpo não citou arquivo.

### Escreva o comentário sobre o passo que conta comentários e pula quando o resultado não é zero.

O comentário abriu dizendo onde estava o passo e o que ele faz, com o trecho num bloco de código. Explicou que a ferramenta roda o filtro a cada página e imprime um número por página, e mostrou a saída vista no terminal em outro bloco. Fechou com a mudança sugerida em código e uma pergunta.

## Casos-limite

- Não achou o registro da pessoa: use o histórico dela, e depois o idioma padrão.
- Sem frase no vocabulário para a quantidade de comentários: não invente a frase.
- PR aberto por bot sem `Voz em PR aberto por bot`: o texto fala com o autor e não leva `@`.
- A ficha não registra a descrição como lida, ou ela estava vazia: não diga que a descrição foi lida.

## Pegadinhas

- O primeiro nome parece marcar a pessoa. Só `@` mais o login do GitHub avisa. Um corpo que só descreve o PR não é a aprovação sem achado, e a aprovação também não lista o que foi conferido.
- Uma review sem comentários inline não cobre um ponto de código: ele precisa de uma linha.
- O corpo não repete o inline. A frase segue a quantidade, sem número.
- Aprovação sem texto não conta como o que a pessoa escreveu revisando, ao levantar o idioma.
- Uma saída de comando, como três zeros, parece falar por si. Quem lê não sabe onde ela saiu, o que mede nem por que são três linhas.
- Dizer "quatro pontos" e listá-los num parágrafo só parece resumir. A pessoa precisa achar cada ponto para responder: numere.
- "Ele", "isso" e "essa linha" parecem claros para quem acabou de ler o código. Quem lê o comentário depois não sabe a que se referem: repita o substantivo e diga o que é.
- Dizer que não rodou algo parece honestidade. Numa revisão, é o trabalho que ficou por fazer: rode e conte o resultado.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
