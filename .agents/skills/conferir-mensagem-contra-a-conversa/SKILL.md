---
name: conferir-mensagem-contra-a-conversa
description: Confere cada pergunta e cada afirmação de uma mensagem contra a conversa de destino e as fontes antes de mostrá-la, tirando o que já foi dito e separando pedidos e ofertas. Usada por quem escreve ou envia uma mensagem a uma pessoa ou organização. NÃO serve para escrever o tom, ler a conversa nem enviar.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - acompanhar-veiculo
    - consultar-responsavel-pela-oportunidade
    - definir-tarefa
    - enviar-mensagem-no-whatsapp
    - procurar-antes-de-perguntar
    - redigir-mensagem-para-uma-pessoa
    - evoluir-habilidade
---

# Conferir mensagem contra a conversa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Empresa de quem compra` é o nome, na lista de empresas do projeto, da empresa que compra. O CNPJ e a razão social do pedido de nota fiscal vêm da página dela. Vazio, é a empresa dona do projeto.
"Empresa de quem compra": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Antes de escrever, confira cada pergunta do texto contra a conversa de destino inteira, inclusive a mensagem citada. A pergunta já respondida, pelo contato ou pela pessoa na conversa da sessão, sai, mesmo quando outra fonte mais antiga diverge: mostre a divergência à pessoa, não ao contato. Sai também a que o site ou o cadastro da empresa já responde, como o horário de funcionamento.

Tire o que já foi dito ou confirmado, inclusive o que o contato contou de si, sem listar de volta, e diga antes o que o texto acrescenta. O dado que ele traz sem pergunta nossa e vai na mensagem, como a chave de pagamento, entra como confirmação, não como pergunta. Se tudo já foi dito, não escreva e diga isso.

Leia cada resposta como resposta à pergunta como foi escrita. Uma pergunta sem dia, sem janela e sem condição, respondida com "pode" ou "sim", vale para tudo o que ela cobria. Não estreite a resposta com uma condição que a pergunta não tinha, e não repita a pergunta para pedir mais detalhe.

Palavra de tempo relativo no texto, como "ontem", "hoje" e "agora há pouco", conta a partir do dia e da hora da mensagem que ele responde, comparados com o relógio de agora. Responda à última mensagem do contato, e não a uma anterior. Na dúvida sobre o dia, cite o conteúdo da mensagem, sem dizer quando ela chegou.

Antes de mostrar o texto, diga o que o contato respondeu, com as palavras dele e o horário.

### Passo 2

A mesma pessoa ou empresa pode ter mais de um pedido aberto, como duas impressões em materiais diferentes. Liste os pedidos abertos com ela. A mensagem diz de qual pedido trata, pelo material e pelo uso. Com mais de um, numere cada um, com o material e o que precisa agora, como o prazo. Resposta que não diz a qual pedido responde: confirme de qual ele falava, antes de seguir.

O pedido de nota fiscal é nosso e leva o CNPJ e a razão social da `Empresa de quem compra`, lidos da página dela na lista de empresas do projeto. Nunca pergunte ao vendedor em nome de quem a nota sai, nem peça esses dados à pessoa. Quem pagou o Pix, mesmo de uma conta pessoal, não muda o CNPJ da nota.

Confira no manual da oportunidade cada exigência do organizador, como a janela de montagem, e use a que ele dá.
Mensagem a uma organização sobre espaço, formato ou inscrição: `consultar-responsavel-pela-oportunidade`.

A resposta que confirma interesse diz de qual oferta fala, pela organização e pelo formato. Duas ofertas parecidas, no mesmo lugar ou perto das mesmas datas, não entram na mesma frase.

Ao confirmar mobiliário, estrutura ou equipamento, diga quem fornece e quem leva cada item, sem lista única. O que a conversa não diz vira pergunta.

Antes de propor, aceitar ou combinar data, hora, lugar, retirada, coleta, entrega, encontro ou prazo, o envio confere a agenda e a viagem, como `enviar-mensagem-no-whatsapp` manda. Escreva só o que cabe.

Quando o mesmo texto vai para vários destinos, como uma resposta a cada empresa de uma lista, leia a conversa de cada destino antes de montar o texto. Quem já recusou, como a empresa que não faz o serviço, ganha à parte um agradecimento curto, que não repete a nossa recusa, e fica fora do texto comum. Mostre os dois juntos, para aprovar cada um.

Uma mensagem que diz que um trabalho está em andamento, foi registrado ou foi feito leva o link da tarefa, da página ou do pull request que mostra esse registro. Sem esse registro, crie-o antes, como `definir-tarefa` manda, ou pergunte onde ele está.

O que a pessoa ditou duas vezes sai uma vez, e mensagem que ela não escreveu não entra.

### Passo 3

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Resposta lida como incompleta

Se você disser que a resposta não cobre o dia ou a janela, e a pergunta não os citava, o texto repete a pergunta e a pessoa vai ler a conversa à mão.

1. Compare a resposta com a pergunta como foi escrita, e não com o que você gostaria de saber.
2. Diga à pessoa a resposta do contato, com as palavras dele e o horário.
3. Pergunte de novo só o que a pergunta anterior não cobria.

### Pedidos misturados com o mesmo contato

Se você escrever a pergunta sem dizer de qual pedido ela trata, o contato responde pensando em outro.

1. Liste os pedidos abertos com ele e diga na mensagem de qual trata.
2. Com mais de um, numere cada um, com o material e o que precisa agora.
3. Resposta que não diz a qual pedido responde: confirme de qual ele falava.

### Andamento sem o link

Se você escrever que a investigação já começou sem o link da tarefa, quem pediu não tem onde acompanhar e volta a perguntar.

1. Ponha na mensagem o link do registro do trabalho.

### Palavra de tempo errada na mensagem

Se você escrever "ontem" ou "hoje" sem comparar com o dia da mensagem que responde, o texto responde a uma mensagem anterior e mostra que você não leu a conversa até o fim.

1. Compare o dia e a hora da mensagem respondida com o relógio de agora.
2. Responda à última mensagem do contato.
3. Na dúvida sobre o dia, cite o conteúdo, sem dizer quando chegou.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o Pedro respondeu "Pode sim, já adicionamos aqui" à pergunta sobre o carro entrar na montagem, sem citar o dia

Li a resposta como a da pergunta: o carro pode entrar na montagem, em qualquer janela. Citei à pessoa as palavras dele e o horário e tirei a pergunta do texto. Perguntei só o que faltava.

## Casos-limite

- Tudo o que o texto diria já foi dito: não escreva e diga isso.
- A fonte mais antiga diverge da resposta do contato: mostre a divergência à pessoa, não ao contato.

## Pegadinhas

- "A mesma mensagem para cada uma" parece pedir um texto só. Quem já recusou não precisa ouvir nossa recusa: leia cada conversa e prepare antes o texto à parte.
- Uma resposta curta parece incompleta quando não repete o detalhe que a conversa já traz. Ela responde a pergunta como foi escrita: confira o texto dela antes de achar que falta algo.
- O dado que o contato pede, como a placa do carro, parece pedir resposta da pessoa. Ele costuma estar no cadastro: procure antes por `acompanhar-veiculo` e `procurar-antes-de-perguntar`.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
