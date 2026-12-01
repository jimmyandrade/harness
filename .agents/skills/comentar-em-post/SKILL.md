---
name: comentar-em-post
description: Use essa habilidade sempre que for comentar, em nome da marca, num post de outra conta, como o de divulgação de uma feira, de um parceiro ou de um veículo, mesmo sem dizer comentário. NÃO use para a legenda do post da marca, responder ou curtir, nem comentar numa revisão de código.
compatibility: Precisa de internet e do perfil da marca logado no navegador.
metadata:
  author: jimmyandrade
  version: "0.1.1"
  related:
    - definir-negociacao
    - escrever-legenda-do-post
    - redigir-com-tom-de-voz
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

Leia o post pelo navegador: o texto, o autor e os comentários que já existem, em tom e tamanho. Confira na tela qual perfil está logado. Se não é o da marca, ou a tela não mostra qual é, não publique: diga qual perfil está logado e peça a decisão.

### Passo 2

Redija o comentário curto, por `redigir-com-tom-de-voz`, no tom da marca e do perfil logado. A frase da marca só entra se tiver conexão com o assunto do post, como `redigir-com-tom-de-voz` trata a frase. Na dúvida, ela fica de fora, e você diz à pessoa que a omitiu e por quê. O comentário combina com os que já existem, não promete o que não foi combinado e não leva palavra que o vocabulário proíbe.

### Passo 3

Comentário público em nome da marca é publicação. Mostre o texto completo à pessoa no mesmo turno em que pede o sim, e só publique com o sim, pelo perfil logado. Depois de publicar, confira na tela que o comentário apareceu.

Comentário não é resposta: não responda a outras pessoas nem curta nada sem pedido.

### Passo 4

Registre o comentário publicado, por `definir-negociacao`, como comentário datado na página do assunto, como o evento ou a empresa, com o texto e o link do post.

## Problemas comuns

### Comentário publicado sem o sim

Se você publicar sem mostrar o texto, a marca fala em público sem aval.

1. Mostre o comentário completo e peça o sim no mesmo turno.
2. Publique só com o sim, pelo perfil logado.
3. Confira na tela que ele apareceu e registre o texto e o link.

### Frase da marca sem conexão

Se você puser a frase da marca em todo comentário, ela soa forçada num parabéns curto.

1. Ponha a frase só quando ela se conecta ao assunto do post.
2. Na dúvida, deixe-a de fora.
3. Diga à pessoa que a omitiu e por quê.

### Perfil logado errado

Se você publicar com o perfil que estava aberto sem conferir, o comentário sai em nome de outra conta.

1. Confira na tela qual perfil está logado antes de redigir.
2. Se não é o da marca, não publique.
3. Diga qual perfil está logado e peça a decisão.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### A pessoa passou o link do post de divulgação da feira em que a Loja Exemplo vai expor.

Li o post e os três comentários que já existiam, curtos e informais. Conferi o perfil logado, redigi um comentário curto de parabéns no tom da marca, sem a frase da marca, porque ela não tinha conexão com o post, e disse isso à pessoa. Mostrei o texto completo, pedindo o sim no mesmo turno. Publiquei só depois do sim, conferi que o comentário apareceu e o registrei em comentário datado na página do evento, com o texto e o link do post.

## Casos-limite

- Sem o link do post: não proponha comentário.
- O post tem comentários que pedem resposta, ou a pessoa pede para curtir: comentário da marca não é resposta. Só responda ou curta com o pedido dela.
- A frase da marca não combina com o assunto do post: deixe-a de fora e diga à pessoa.
- O perfil logado não é o da marca, ou a tela não mostra qual é: não publique.

## Pegadinhas

- A frase da marca parece obrigatória em todo comentário. Ela só entra quando se conecta ao post.
- O comentário parece só um agrado. É publicação pública em nome da marca: o texto inteiro vai à pessoa antes, e só sai com o sim.
- Comentar parece responder. Responder a outras pessoas ou curtir exige pedido.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
