---
name: levantar-fatos-na-fonte
description: Levanta na fonte os fatos de um caso ou de um processo antes de afirmá-los, abrindo a ferramenta, o código e a conversa do time, e separa o confirmado do que depende de uma pessoa. Usada por quem investiga ou escreve sobre um fluxo e precisa de um fato que as ferramentas conferem, mesmo sem dizer fonte. NÃO serve para escrever o artigo, achar a causa de um problema nem publicar.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - definir-artigo-da-base-de-conhecimento
    - evoluir-habilidade
    - investigar-problema
---

# Levantar fatos na fonte

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Liste o que precisa ser afirmado e, para cada ponto, a fonte onde ele aparece.
Um ponto que uma ferramenta da sessão consegue conferir não vai para a pessoa como pergunta nem como pendência.

### Passo 2

Abra a fonte e leia o que ela mostra: o histórico de versões, a configuração, a tela do passo.
Abrir para ler não pede licença. Tente o MCP conectado, a linha de comando e cada navegador disponível, o do aplicativo e o da pessoa por extensão.
Só diga que falta acesso depois de tentar, contando o que cada caminho devolveu. Numa tela de login, peça à pessoa que entre na própria janela e retome.
Não diga que um sistema não dá acesso, nem descreva o que ele mostra, sem ter tentado abri-lo.

### Passo 3

Quando o assunto é um fluxo ou um processo, confira o endereço da ferramenta, quem tem acesso e como ele é controlado, o estado atual da migração ou da regra e as perguntas que a conversa deixou em aberto.
As fontes, nesta ordem: o código e a configuração de implantação, as tarefas, as páginas de documentação e a conversa do time.
Uma página de plano pode estar desatualizada: quando ela e a produção divergem, diga o que a produção mostra e a data da página.
Antes de testar um endereço interno, procure nas fontes o endereço e quem o confirmou, inclusive as mensagens de quem mantém o serviço, e só teste o que elas não respondem.
Uma chamada que o ambiente bloqueou não prova falta de acesso, nem que a rede exige VPN, porque ela nem chegou ao destino: não se repete nem se contorna. Diga o motivo provável, a requisição exata que pede liberada (uma só, de leitura, sem listar dados) e que a exigência de rede é inferência, ou peça a confirmação de quem sabe.

### Passo 4

Dê a cada ponto um veredito: confirmado, descartado ou sem acesso.
Só fica como "não verificado" o que depende de um acesso que nenhum caminho ao seu alcance dá ou de uma decisão de outra pessoa. Diga qual dos dois, qual fonte falta e quem a tem, pelo nome.
Um teste ou uma consulta ao seu alcance roda no mesmo turno, em vez de virar proposta.
Antes de pedir a quem relatou um dado do caso, procure-o: no que a ferramenta de monitoramento registrou no horário do relato, no MCP conectado da fonte e no navegador.
Antes de responder, releia o que ficou sem conferir: o que uma consulta ao seu alcance resolve volta para o levantamento.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Pendência que a ferramenta resolvia

Se você disser que falta o que a ferramenta mostra, ou perguntar se pode abri-la, sem tê-la aberto, a pessoa recebe pendências que uma tentativa resolveria.

1. Abra a fonte e leia o que ela mostra.
2. Liste como faltante só o que depende de uma pessoa ou de um acesso, e diga o que cada caminho devolveu.

### Fluxo com "a verificar"

Se você escrever sobre um fluxo e deixar "a verificar" o endereço, o acesso, o estado da migração ou as perguntas em aberto, a pessoa precisa pedir de novo uma investigação que as fontes respondiam.

1. Leia as fontes do Passo 3, na ordem.
2. Página de plano que diverge da produção: escreva o que a produção mostra e a data da página.
3. Deixe "a verificar" só o que depende de outra pessoa, dita pelo nome.

### Bloqueio tratado como prova

Se você ler a chamada bloqueada como falta de acesso ou como prova de VPN, e a repetir ou contornar, a conclusão sai de um teste que nem chegou ao destino.

1. Não repita nem contorne.
2. Diga o motivo provável, a requisição exata de leitura que pede liberada e que a exigência de rede é inferência.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o painel de redirects exige VPN? quem acessa?

Procurei o endereço no código e na configuração de implantação, li as mensagens de quem mantém o serviço e abri a documentação. O ambiente bloqueou o teste direto do host interno. Não repeti: disse o motivo provável do bloqueio, pedi liberada uma só requisição de leitura e marquei a exigência de VPN como inferência.

## Casos-limite

- Nenhuma fonte responde e o ponto depende de uma pessoa: deixe como "não verificado", diga quem decide e o que perguntar.
- A fonte exige entrar com a conta da pessoa: peça que entre na própria janela e retome.
- O teste de um endereço interno altera algo: não rode, peça o sim com o que muda.

## Pegadinhas

- Uma página de plano parece o estado atual. Ela guarda o que se planejava na data dela: a produção diz o que vale.
- A chamada que falhou parece provar que falta acesso. Se o ambiente a bloqueou, ela nem chegou ao destino.
- "Provavelmente" parece uma resposta honesta quando a fonte está ao alcance. É um ponto por conferir.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
