---
name: comentar-em-post
description: Use essa habilidade sempre que for comentar, em nome da marca, num post de outra conta, como o de divulgação de uma feira, de um parceiro ou de um veículo, mesmo sem dizer comentário. NÃO use para a legenda do post da marca, responder ou curtir, nem comentar numa revisão de código.
compatibility: Precisa de internet e de um meio que abra o Instagram com o perfil da marca, como o conector do Instagram Business, uma linha de comando, a API, o navegador do app ou a extensão do navegador.
metadata:
  author: jimmyandrade
  version: "0.3.1"
  related:
    - contornar-falha-de-ferramenta
    - definir-negociacao
    - escrever-legenda-do-post
    - escrever-link
    - redigir-com-tom-de-voz
    - responder-comentario
    - usar-gerenciador-de-senhas
---

# Comentar em post

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
{}
```

## Instruções

### Passo 1

Comentar em post de outra conta, em nome da marca, é esta habilidade. A legenda do post da marca fica com `escrever-legenda-do-post`. Peça o link do post e o motivo do comentário, como a visibilidade da marca numa feira em que ela vai expor. Sem o link, não proponha comentário.

Abra o post por conta própria, sem pedir à pessoa que o abra nem que confira por você. O meio vem de `contornar-falha-de-ferramenta`, do que gasta menos para o que gasta mais: o conector do Instagram Business, uma linha de comando, a API, o navegador do app e, por último, a extensão do navegador. Uma tela de login segue `usar-gerenciador-de-senhas`. Só peça à pessoa depois que todos os meios falharam, e diga qual falhou e por quê.

Leia o texto, o autor e os comentários que já existem, em tom e tamanho. Procure entre eles um comentário do perfil da marca: se já existe, mostre-o e não comente de novo. Confira qual perfil está logado, pela tela ou pela conta do conector. Se não é o da marca, ou não dá para saber qual é, não publique: diga qual perfil está logado e peça a decisão.

### Passo 2

Redija o comentário curto, por `redigir-com-tom-de-voz`, no tom da marca e do perfil logado. A frase da marca só entra se tiver conexão com o assunto do post, como `redigir-com-tom-de-voz` trata a frase. Na dúvida, ela fica de fora, e você diz à pessoa que a omitiu e por quê. O comentário combina com os que já existem, não promete o que não foi combinado e não leva palavra que o vocabulário proíbe.

### Passo 3

Comentário público em nome da marca é publicação. Mostre o texto completo à pessoa no mesmo turno em que pede o sim, e só publique com o sim, pelo perfil logado. Depois de publicar, recarregue o post e confira pelo mesmo meio que o comentário apareceu: a tela logo depois do clique pode mostrar o que a rede não gravou.

Comentário não é resposta: não responda a outras pessoas nem curta nada sem pedido. Com o pedido, a resposta num post de outra conta é publicada e conferida como o Passo 4 de `responder-comentario` manda. A resposta a quem comentou num post da própria marca segue `responder-comentario`.

### Passo 4

Registre o comentário publicado, por `definir-negociacao`, como comentário datado na página do assunto, como o evento ou a empresa, com o texto e o link do post.

O link é o título do post com o endereço, por `escrever-link`, e não a URL crua.

## Problemas comuns

### Comentário publicado sem o sim

Se você publicar sem mostrar o texto, a marca fala em público sem aval.

1. Mostre o comentário completo e peça o sim no mesmo turno.
2. Publique só com o sim, pelo perfil logado.
3. Recarregue o post, confira pelo mesmo meio que ele apareceu e registre o texto e o link.

### Frase da marca sem conexão

Se você puser a frase da marca em todo comentário, ela soa forçada num parabéns curto.

1. Ponha a frase só quando ela se conecta ao assunto do post.
2. Na dúvida, deixe-a de fora.
3. Diga à pessoa que a omitiu e por quê.

### Conferência passada à pessoa

Se você pedir à pessoa que abra o post, procure o comentário ou confira o perfil logado, ela faz o que a skill pode fazer e a resposta não diz o que de fato está no post.

1. Abra o post pelo primeiro meio disponível da ordem de `contornar-falha-de-ferramenta` e procure o comentário da marca.
2. Um meio que falta ou falha passa para o próximo. Não pare no primeiro.
3. Só peça à pessoa depois que todos falharam, dizendo qual falhou e por quê.

### Perfil logado errado

Se você publicar com o perfil que estava aberto sem conferir, o comentário sai em nome de outra conta.

1. Confira qual perfil está logado antes de redigir, pela tela ou pela conta do conector.
2. Se não é o da marca, não publique.
3. Diga qual perfil está logado e peça a decisão.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### A pessoa passou o link do post de divulgação da feira em que a Loja Exemplo vai expor.

Abri o post pelo conector, sem pedir à pessoa, e li os três comentários que já existiam, curtos e informais, sem nenhum da marca. Conferi o perfil logado, redigi um comentário curto de parabéns no tom da marca, sem a frase da marca, porque ela não tinha conexão com o post, e disse isso à pessoa. Mostrei o texto completo, pedindo o sim no mesmo turno. Publiquei só depois do sim, conferi pelo mesmo meio que o comentário apareceu e o registrei em comentário datado na página do evento, com o texto e o link do post.

## Casos-limite

- Sem o link do post: não proponha comentário.
- O post tem comentários que pedem resposta, ou a pessoa pede para curtir: comentário da marca não é resposta. Só responda ou curta com o pedido dela.
- A frase da marca não combina com o assunto do post: deixe-a de fora e diga à pessoa.
- O perfil logado não é o da marca, ou não dá para saber qual é: não publique.
- A pessoa pergunta se a marca já comentou no post: abra o post e procure o comentário da marca. Não responda só pelos registros do Notion nem peça à pessoa que confira.
- O meio mais barato não existe ou falhou: tente o próximo da ordem antes de pedir à pessoa.

## Pegadinhas

- A frase da marca parece obrigatória em todo comentário. Ela só entra quando se conecta ao post.
- O comentário parece só um agrado. É publicação pública em nome da marca: o texto inteiro vai à pessoa antes, e só sai com o sim.
- Comentar parece responder. Responder a outras pessoas ou curtir exige pedido.
- A falta de um navegador na sessão parece o fim da tarefa. O conector do Instagram Business, a linha de comando e a API vêm antes, e o navegador do app e a extensão vêm depois. Peça à pessoa só quando todos falharam.
- O registro do Notion sem comentário parece prova de que a marca não comentou. Um comentário feito direto no celular não deixa rastro: só o post mostra.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
