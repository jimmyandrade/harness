---
name: usar-espelhamento-do-iphone
description: Opera um aplicativo do iPhone pelo Espelhamento do iPhone no Mac, para achar ou cadastrar um item, ler uma tela ou copiar um link que só o aplicativo tem. Usada quando o dado só existe no aplicativo do celular, mesmo sem dizer espelhamento. NÃO serve para testar um app no simulador, abrir um serviço que tem site ou API, nem digitar senha ou código.
metadata:
  author: jimmyandrade
  version: "0.2.1"
  related:
    - contornar-falha-de-ferramenta
---

# Usar o Espelhamento do iPhone

## Parâmetros de configuração

Esta habilidade não tem parâmetros.

## Instruções

### Passo 1

O espelhamento é o último meio: gasta uma captura por passo e ocupa o celular da pessoa. Siga antes `contornar-falha-de-ferramenta` e só venha para cá quando o serviço não tem MCP, linha de comando, API nem site que mostre o dado.

Exija o aplicativo, o que procurar nele e o que levar de volta. Quando o resultado vai para um registro, leia o registro antes de abrir o aplicativo: o nome, a marca, a cor e a pessoa dona são o que confere o item no Passo 4.

### Passo 2

Peça o acesso ao aplicativo Espelhamento do iPhone e, quando a tarefa copia um link, a leitura da área de transferência, no mesmo pedido.

Comece em segundo plano, com uma captura. O iPhone espelhado é só imagem: a lista de elementos vem vazia, e cada clique vai pela coordenada da última captura.

Em segundo plano, o clique chega ao iPhone, mas digitar, rolar e arrastar podem responder "ok" sem efeito. Confira pela captura. Sem efeito, peça o controle da tela inteira uma vez, diga que é para digitar e rolar, e devolva a tela assim que esses passos acabarem.

```mermaid
stateDiagram-v2
  direction LR
  [*] --> Captura
  Captura --> Segundo_plano: a tela do iPhone aparece
  Captura --> Em_uso: aviso de iPhone em uso
  Segundo_plano --> Tela_inteira: digitar ou rolar não teve efeito
  Segundo_plano --> Em_uso: a pessoa pegou o iPhone
  Tela_inteira --> Em_uso: a pessoa pegou o iPhone
  Em_uso --> Captura: a pessoa bloqueou o iPhone
  Segundo_plano --> [*]: resultado conferido
  Tela_inteira --> [*]: resultado conferido e tela devolvida
```

### Passo 3

Comece pela busca do aplicativo, na visão que mostra todos os itens: uma visão por marca ou por categoria esconde o que não tem esse dado. Uma lista que já estava aberta pode estar rolada até o fim: poucas peças na tela não provam que o resto não existe.

Para trocar o termo, limpe o campo pelo botão de limpar, toque nele de novo, espere um segundo e só então digite. Leia na tela o termo que o aplicativo buscou antes de aceitar o resultado: um "nenhum resultado" para um termo cortado não vale.

Sem resultado pela marca, busque pelo tipo e pela cor: o item pode estar no aplicativo sem marca ou com outra.

A busca acha, mas não prova ausência: ela pode deixar de fora itens que têm o termo no nome. Antes de dizer que o item não existe, percorra a lista completa, do começo ao fim, com uma captura por tela. A última fileira de uma captura tem de aparecer na seguinte; se não aparecer, volte e veja as que pulou.

Para percorrer, role em vez de arrastar e meça quanto cada passo anda antes de montar a sequência: no espelhamento, o passo de rolagem é curto, e arrastar pode não mover a lista.

Numa sequência de ações, faça uma captura depois de cada mudança de tela e antes de arrastar. Se o espelhamento cair no meio, as ações seguintes caem na janela do Mac e a movem.

### Passo 4

Abra o item e compare o nome, a marca e a foto com o registro. Um item parecido não é o item: com a marca ou o material diferente, não copie o link nem grave. Mostre à pessoa o que achou, com a diferença, e pergunte.

Só leia e navegue. Não toque em editar, publicar, seguir, curtir, comprar nem apagar sem o pedido da pessoa.

Para levar o link, use o botão de compartilhar do próprio item e a opção de copiar. Leia a área de transferência e confira que o endereço é do serviço e mudou depois do toque: o valor antigo continua ali quando a cópia falha.

Com o pedido de cadastrar um item que falta, confira antes de tocar no botão de criar se a tela cria um item guardado ou uma publicação: o mesmo botão pode abrir os dois, e a publicação aparece para outras pessoas.

A câmera do iPhone não funciona pelo Mac: o cadastro parte de uma foto da galeria ou de um link. Envie uma imagem só com a peça. Numa foto com várias, o aplicativo pode reconhecer a mais visível e não deixar escolher outra.

A imagem que está no Mac chega às fotos do iPhone pela mão da pessoa, como por AirDrop. Dê o nome e a pasta do arquivo, e peça isso antes de ocupar o espelhamento.

O link copiado pode ter página pública. Abra-o no navegador do Mac e confira ali o nome, a marca e a imagem, sem ocupar o iPhone: o título e a imagem de prévia costumam trazer esses dados, mesmo quando a página só convida a abrir o aplicativo.

### Passo 5

Pare e avise a pessoa quando aparecer senha, código, biometria ou tela de login, sem tocar em nada.

Com o aviso que pede para desbloquear o iPhone, o espelhamento espera a pessoa liberar no próprio aparelho. Peça o desbloqueio e que ela siga as instruções da tela dele, e não toque em conectar.

Quando o espelhamento não volta depois que a pessoa tentou, ofereça que ela mesma faça o passo no celular e mande o link. Confira o link como o Passo 4 manda e siga daí.

Com o aviso de que o iPhone está em uso, a pessoa pegou o aparelho: pare as ações, devolva a tela do Mac e toque em conectar uma vez só. O aplicativo espera o bloqueio do iPhone por pouco tempo e depois mostra que o tempo se esgotou: a partir daí, só um novo toque em conectar retoma. Diga à pessoa que ela precisa bloquear o iPhone e deixá-lo perto do Mac, adiante o que não depende dele e toque em conectar de novo só depois que ela avisar que bloqueou.

### Passo 6

Antes de responder, confira.

- [ ] O item aberto bate com o registro no nome, na marca e na foto.
- [ ] O link veio da área de transferência ou da pessoa, e não foi digitado a partir da imagem.
- [ ] O registro foi lido de volta depois de gravado.
- [ ] A tela do Mac foi devolvida.

Diga o que achou, o que gravou e onde, com o link do registro. Sem o item, diga em qual conta do aplicativo procurou, quais termos buscou, se percorreu a lista completa e o que apareceu de parecido.

## Problemas comuns

### Item parecido gravado como o certo

Se você gravar o link do primeiro item da mesma cor e do mesmo tipo, o registro passa a apontar para outra peça, e ninguém percebe, porque o link abre.

1. Compare a marca e o nome do item aberto com o registro.
2. Com diferença, deixe o campo vazio, mostre o que achou e pergunte.

### Busca com o termo cortado

Se você selecionar o texto antigo e digitar por cima, as primeiras letras se perdem, e o aplicativo busca "gata" no lugar de "regata".

1. Limpe pelo botão de limpar, toque no campo, espere e digite.
2. Leia o termo que a tela mostra no resultado.

### Item dado como ausente pela primeira tela

Se você disser que o item não existe porque a primeira captura não o mostra, pode estar vendo o fim de uma lista rolada.

1. Use a busca do aplicativo.
2. Só diga que não achou depois de buscar pela marca, pelo tipo e pela cor e de percorrer a lista completa.

### Disputa pelo iPhone

Se você insistir em conectar enquanto a pessoa usa o iPhone, as tentativas falham e as ações que sobraram mexem na janela do Mac.

1. Pare no primeiro aviso e devolva a tela.
2. Toque em conectar uma vez e espere a pessoa bloquear o aparelho.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### ache a regata preta da Marca X no aplicativo de guarda-roupa e grave o link no registro

A busca pela marca só trouxe uma bolsa. A busca por "regata" trouxe uma regata preta, mas de couro sintético e de outra marca. Percorri a lista completa, e a peça não estava lá. Não copiei o link: mostrei a diferença, deixei o campo vazio e perguntei se a peça estava cadastrada com a marca errada ou se faltava cadastrá-la.

### o iPhone foi desbloqueado no meio da busca

Parei, devolvi a tela e toquei em conectar uma vez. A espera expirou com o aparelho ainda em uso. Adiantei a outra parte do pedido e pedi à pessoa que bloqueasse o iPhone e me avisasse.

## Casos-limite

- O aplicativo está aberto na conta de outra pessoa ou da marca: diga qual é a conta e não troque sem o sim.
- O item não tem botão de compartilhar: diga isso e não monte o endereço por dedução.
- A pessoa nega o controle da tela inteira: siga só com cliques, e diga o que ficou sem buscar.
- O item não existe no aplicativo: não o cadastre lá sem o pedido. Com o pedido, siga o Passo 4.
- Não há foto só da peça: peça uma ou proponha gerar a imagem isolada, e diga que ela foi gerada.

## Pegadinhas

- A resposta "ok" de digitar ou rolar parece prova. No iPhone espelhado ela só diz que o comando saiu do Mac, e a captura mostra se ele chegou.
- A janela do espelhamento parece responder pela lista de elementos, como outro aplicativo do Mac. Só os avisos do próprio espelhamento, como o botão de conectar, aparecem nela.
- A busca do aplicativo parece completa. Uma busca por "regata" pode trazer duas peças e a busca por "top" trazer outras regatas.
- O aviso de iPhone em uso parece falha de conexão. É a pessoa com o aparelho na mão.
- O aviso de que o espelhamento começa quando o iPhone for liberado parece valer a qualquer hora. A espera expira em poucos minutos.
- "Bloqueie o iPhone" e "Desbloqueie o iPhone" parecem o mesmo aviso. O primeiro quer o aparelho fora de uso, e o segundo quer a liberação da pessoa nele.
- A página do link que só diz "abra no aplicativo" parece vazia. O título e a imagem de prévia dela podem trazer o nome e a marca.
- O simulador de iOS parece servir. Ele não tem os aplicativos nem a conta da pessoa.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
