---
name: contornar-falha-de-ferramenta
description: Use essa habilidade sempre que uma ferramenta, um MCP conectado ou uma chamada falhar, faltar na sessão ou a tarefa depender do navegador, para tentar os outros meios antes de pedir à pessoa, mesmo sem dizer falha. NÃO use para entrar num site com senha, contornar uma negativa de permissão nem procurar um objeto que a busca não achou.
metadata:
  author: jimmyandrade
  version: "0.3.3"
  related:
    - evoluir-habilidade
    - usar-gerenciador-de-senhas
---

# Contornar falha de ferramenta

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Ordem dos canais de execução` é a ordem em que os meios são tentados, do que gasta menos para o que gasta mais. `MCP conectado` é o servidor MCP que já responde na sessão; `MCP a conectar`, o servidor MCP oficial do serviço ainda não conectado.
"Ordem dos canais de execução":
  - "MCP conectado"
  - "MCP a conectar"
  - "linha de comando"
  - "API"
  - "navegador do app"
  - "extensão do navegador"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Diante de uma falha técnica, tente as alternativas permitidas da mesma conexão antes de passar a pendência à pessoa: outra ferramenta dela e outro caminho até o mesmo objeto, como o item pai, um registro que já aponta para ele e a busca pelo título. A falha de uma chamada, ou a mesma chamada repetida, não prova perda de acesso.

Quando o objeto não aparece, a conta conectada pode não ser a que a pessoa usa para ver, e o espaço onde ele está pode não estar compartilhado com ela.

Distinga a restrição explícita das instruções, a busca sem resultado e o erro de permissão que a ferramenta devolveu. Não chame uma restrição de falta de acesso, nem prometa que um pull request remove uma restrição do ambiente.

### Passo 2

Uma ferramenta ou um MCP conectado que falha ou está fora do ar, ou um meio que não existe na sessão, não encerra a tarefa. Tente cada meio na `Ordem dos canais de execução` antes de pedir o dado à pessoa ou de dizer que não consegue.

Sem MCP conectado, procure na documentação do serviço o MCP a conectar, o servidor MCP oficial, antes da linha de comando. Achado, proponha ligá-lo e diga quais ferramentas dele servem à tarefa.

```mermaid
stateDiagram-v2
  direction LR
  [*] --> Meio
  Meio --> Meio: não existe ou falhou, o próximo
  Meio --> Ligar: serviço sem meio na sessão, peça a conexão e diga onde
  Ligar --> Meio: ligou, recusou ou ninguém respondeu
  Meio --> [*]: funcionou
  Meio --> Pedir: todos falharam
```

Arquivo ou anexo que não baixa, como o comprovante anexado a um registro da fonte de dados, tem meios próprios, nesta ordem: as ferramentas de download do MCP conectado, que geram um link novo; o arquivo que a pessoa já mandou na conversa; a cópia no computador da pessoa; o navegador. O link assinado de um anexo expira em minutos, e o comando de rede da sessão só alcança os domínios permitidos. Um 403 no link, vindo desse comando, aponta para isso, não para arquivo ausente.

Uma negativa de permissão ou de segurança não é falha técnica, e nenhum outro meio a contorna. Uma ação com efeito fora, como enviar, publicar ou apagar, pede o sim da pessoa mesmo quando o meio muda.

### Passo 3

No navegador, procure nas requisições de rede a API que a página chama. Achada, chame-a sem o navegador, só com a credencial que a pessoa já autorizou. Sem como chamá-la de fora, a chamada de dentro da página aberta serve para ler e gravar.

Antes de digitar no navegador, confira pela leitura da página ou por uma captura que o foco está no campo pretendido, como a busca já aberta. Num aplicativo de mensagens, o clique que não abriu a busca deixa o foco na caixa da conversa, e o Enter envia o texto em nome da pessoa. Prefira a URL de busca ou a leitura da página a digitar, e nunca aperte Enter sem essa conferência.

Um texto enviado por engano é dito à pessoa na hora, com o lugar e o horário, e só é apagado com o sim dela, conferindo depois que sumiu. Uma tela de login segue `usar-gerenciador-de-senhas`.

### Passo 4

Só pare e peça quando todos os meios que existem na sessão falharam. Diga quais tentou, o que cada um devolveu, qual funcionou e a causa mais provável, como hipótese. Nunca diga só que não conseguiu abrir ou ler: o motivo vai junto, mesmo quando a tarefa segue sem o arquivo, e a resposta marca o que ficou sem conferir.

Um serviço sem meio na sessão não adia a resposta dos outros: entregue o que os outros meios mostraram, marque o serviço como não conferido e, na mesma resposta, peça à pessoa que o conecte, com o nome do serviço, o que será lido e onde se conecta. Dizer só que não há conexão deixa a pessoa sem o próximo passo.

Quando o objeto não apareceu, liste os espaços que a conta conectada enxerga e pergunte em qual espaço ele está e se esse espaço está compartilhado com a conta conectada. Não peça mudança de permissões sem verificar o alcance do bloqueio.

Quando a tarefa dependeu do navegador porque faltam MCP conectado, MCP a conectar, linha de comando e API, proponha criar a abstração que falta: um servidor MCP, uma linha de comando, uma API ou uma habilidade. Diga o que ela troca e quanto de token poupa, uma vez por serviço.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Uma falha tratada como falta de acesso

Se você disser que não tem acesso porque uma chamada falhou, a pessoa mexe em permissões que estavam certas.

1. Tente outra ferramenta da mesma conexão e outro caminho até o objeto.
2. Diga o que cada tentativa devolveu antes de falar em acesso.

### Falta de conexão dita sem pedir

Se você disser que não conferiu um serviço porque não há conexão e parar aí, a pessoa não sabe que pode conectá-lo e a conferência fica pela metade.

1. Entregue o que os outros meios mostraram.
2. Peça a conexão na mesma resposta, com o nome do serviço, o que será lido e onde se conecta.
3. Marque o serviço como não conferido.

### Navegador antes da API

Se você operar a página pelo navegador quando a API dela responde, cada passo gasta mais token e quebra quando a página muda.

1. Procure a API nas requisições de rede.
2. Chame-a com a credencial já autorizada.

### Enter com o foco errado

Se você digitar e apertar Enter sem conferir o foco, o texto vai para a conversa aberta, em nome da pessoa.

1. Confira o foco pela leitura da página ou por uma captura.
2. Prefira a URL de busca.
3. Texto enviado por engano: avise na hora e só apague com o sim.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### o MCP conectado da fonte de dados não achou a página

Busquei pelo título e pela página pai, que acharam nada. Listei os dois espaços que a conta conectada enxerga e perguntei em qual a página estava e se ele estava compartilhado com a conta. Não falei em falta de acesso.

### o Slack não tem MCP conectado na sessão

Pedi à pessoa que ligasse o MCP a conectar do Slack e disse onde. Ela recusou, e segui pelo navegador do app, com a leitura da página.

### o produto está na loja virtual, no Mercado Pago e no marketplace X?

Conferi a loja virtual pelo MCP conectado. Não há meio na sessão para o Mercado Pago nem para o marketplace X: entreguei a loja virtual, marquei os outros dois como não conferidos e pedi à pessoa que os conectasse, dizendo o que eu leria em cada um e onde se conecta.

## Casos-limite

- Um serviço da pergunta não tem meio na sessão e os outros têm: entregue os outros, marque esse como não conferido e peça a conexão na mesma resposta.
- A ferramenta devolveu uma negativa de permissão ou de segurança: pare e diga, sem tentar outro meio.
- O MCP a conectar: peça à pessoa que o ligue, e só desça para o próximo meio se ela recusar ou não responder.
- O meio novo vai enviar, publicar ou apagar: peça o sim, mesmo que o meio anterior já tivesse o sim.
- O serviço já recebeu a proposta de uma abstração: não proponha de novo.

## Pegadinhas

- A mesma chamada falhar duas vezes parece provar falta de acesso. Pode ser outra conta, outro espaço ou um caminho que a ferramenta não alcança.
- O navegador parece o caminho mais certo. Ele é o que mais gasta, e a API da própria página costuma responder.
- Não ter conexão parece fim da tarefa. A conexão é uma coisa que a pessoa liga: peça, com o nome do serviço, na mesma resposta em que entrega o resto.
- O link de um anexo parece durar. Ele expira em minutos, e o 403 de um download pelo comando de rede não prova que o arquivo sumiu: peça o link novo ao MCP conectado.
- Um clique na busca parece abrir a busca. Se não abriu, o foco fica na caixa da conversa e o Enter envia.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
