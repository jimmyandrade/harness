---
name: definir-rotina
description: Cria, revisa e audita rotinas agendadas ou por evento, para rodarem só quando o resultado tem uso. Usada ao pedir, mudar ou auditar uma rotina, ou antes de pedir de novo um resultado que uma rotina já gerou, mesmo sem dizer rotina. Não serve para executar o trabalho da rotina, criar evento na agenda nem medir uma skill.
metadata:
  author: jimmyandrade
  version: "0.9.0"
  related:
    - acompanhar-fila-de-revisao
    - acompanhar-resposta-no-whatsapp
    - ler-conversa-no-whatsapp
    - evoluir-habilidade
    - usar-whatsapp-web
---

# Definir rotina

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível, depois nas instruções de usuário. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Horário de trabalho` e `Fuso horário` são globais: valem o da entrada `Global` das instruções do projeto, para todas as habilidades que leem horário.
# Uma pessoa só responde a um aviso dentro do `Horário de trabalho`. Vazio, pergunte o horário antes de agendar uma rotina que avisa alguém.
"Horário de trabalho": ""
# `Janela de manutenção` traz os dias e as horas da limpeza, da atualização de status e do processamento pesado, fora do `Horário de trabalho`.
"Janela de manutenção": "dias úteis, das 0h às 6h"
"Fuso horário": ""
# `Cadência de relatório` é `diária`, `semanal`, `mensal` ou outra que a pessoa der.
"Cadência de relatório": "semanal"
# `Ao fim do período` é `pausar`, que pausa a rotina de uma campanha ou de um projeto quando o período acaba, ou `perguntar`.
"Ao fim do período": "pausar"
# `Pausar a própria rotina` é `tentar e perguntar`, em que a execução agendada tenta pausar a si mesma e, se a ferramenta recusar, avisa a pessoa, ou `perguntar`, em que ela só avisa.
"Pausar a própria rotina": "tentar e perguntar"
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `messages` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Leia o que a rotina faz, de que fonte ela lê e quem usa o resultado.
Antes de criar a rotina, e antes de pedir um resultado numa conversa longa ou a outro bot, procure se uma rotina ou outra pessoa já o gerou, como na saída da rotina ou num canal compartilhado.
Se já existe, aponte esse resultado em vez de gerar outro.
Liste as rotinas que já existem e procure uma que leia a mesma fonte ou entregue o mesmo resultado.
Se existir, ajuste essa rotina em vez de criar outra.
O estado ativo e o cron de uma rotina de acompanhamento não dizem se a condição de parada já chegou. Antes de dizer que ela está parada, pendente ou por pausar, confira na fonte que ela acompanha, como a página da entrega, o ativo e a despesa no data source, e diga o que a fonte mostrou.
Quando bots diferentes leem a mesma fonte, um bot coletor por fonte coleta e organiza, e repassa cada item ao bot especialista naquele tipo de comunicação.

### Passo 2

Meça a temperatura do dado antes de escolher a frequência: com que frequência a fonte muda de fato.
Leia as datas das últimas atualizações, como o `Last-Modified`, as datas do feed ou o histórico de versões, e calcule o intervalo entre elas.
O dado quente muda em minutos ou horas, o morno muda por dia, e o frio muda por semana ou mais.
A rotina não roda com mais frequência que a fonte muda, e a resposta mostra a temperatura e as datas usadas.
Sem datas, comece pela menor frequência que atende quem usa o resultado e meça de novo depois de algumas execuções.

Quando a fonte é a resposta de uma pessoa, a temperatura segue o horário dela: no horário de trabalho dela, a vigia roda a cada meia hora, e fora dele, de hora em hora, porque ela raramente responde de madrugada. A resposta diz os dois horários e a pessoa decide se muda.

### Passo 3

Escolha o disparo.
Quando a fonte oferece webhook, RSS, notificação ou gatilho, a rotina dispara na chegada do evento, sem consulta periódica.
Uma página sem esses gatilhos é vigiada por diff quando há um monitor de mudança de página: ele guarda a última versão, compara com a atual e só avisa quando muda.
A rotina dispara pelo aviso e lê só o trecho que mudou, em vez de reler a página inteira.
A frequência do monitor segue a temperatura do Passo 2.
Sem monitor, a página entra na consulta periódica, e a resposta diz que um monitor por diff dispensaria a releitura.
Sem gatilho, a frequência segue a temperatura do Passo 2 e quando o resultado é usado.
Um resultado que não precisa ser fresco, como coleta para análise posterior, roda só em dias úteis.
Relatório, resumo e consolidação rodam na `Cadência de relatório`.

### Passo 4

Uma rotina que avisa uma pessoa, lê caixa de entrada ou manda mensagem roda só no `Horário de trabalho`, no `Fuso horário`.
Fora dele, ninguém responde ao aviso, e a execução só gasta.
Limpeza, atualização de status e processamento pesado que não avisam ninguém rodam na `Janela de manutenção`, para não disputar com o trabalho das pessoas.
Quando várias pessoas precisam do mesmo resultado, a rotina publica num canal compartilhado, em vez de cada uma pedir o mesmo numa conversa.
A rotina de uma campanha, de um projeto ou de outro período limitado leva a data de fim.
Quando o período acaba, siga `Ao fim do período`: com `pausar`, pause a rotina com o motivo na descrição dela; com `perguntar`, pergunte à pessoa.
Não assuma se a execução agendada consegue pausar a si mesma: umas ferramentas de agendamento deixam, outras pedem a aprovação de uma pessoa que não está na execução.
O prompt da rotina com condição de parada, como a primeira resposta ou a data de fim, segue `Pausar a própria rotina`.
Com `tentar e perguntar`, ele manda a execução tentar a pausa uma vez, com o motivo na descrição, e, se a chamada falhar, avisar numa linha que a condição chegou e que a pessoa pausa a rotina pelo nome dela.
Com `perguntar`, ele manda só o aviso, sem chamar a ferramenta.
A resposta que cria a rotina diz isso. Na próxima conversa com a pessoa, pause as rotinas cuja condição já chegou, conferida na fonte como o Passo 1 manda.
Rotinas que usam a mesma sessão de navegador, como o WhatsApp Web, viram uma rotina só, que lê todos os itens na mesma execução. Duas execuções no mesmo horário abrem cada uma a própria aba e tomam a conexão uma da outra. No WhatsApp Web, a execução pede a leitura à dona, como `usar-whatsapp-web` manda.

Um envio agendado num canal com sessão dona, como o WhatsApp Web, não sai da execução da rotina. O prompt manda a execução entregar à sessão dona, na hora marcada, o pedido com o destino e o texto inteiro, e a dona mostra o texto e envia só com o sim da pessoa na conversa dela. O sim dado na conversa que criou a rotina não vale para o envio, e a resposta que cria a rotina diz isso.

### Passo 5

A auditoria é avulsa e procura oportunidades de economia.
Liste cada rotina com o disparo, a frequência, a temperatura da fonte e quem usa o resultado.
Proponha trocar a consulta periódica por gatilho, quando a fonte oferece, ou por monitor por diff, quando a fonte é uma página.
Proponha baixar a frequência que passa da temperatura medida.
Proponha tirar do fim de semana o que não precisa de resultado fresco, e levar para a `Janela de manutenção` o que é pesado e não avisa ninguém.
Proponha juntar numa rotina só as que leem a mesma fonte, com um bot coletor que repassa ao especialista.
Proponha pausar a que ninguém usa mais, que falha sempre ou cujo período acabou, conferido na fonte, com o motivo na descrição dela.
Cada proposta diz quanto economiza, como o número de execuções a menos por semana.
Mostre as propostas e só aplique com a confirmação da pessoa.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Rotina apagada

Se você apagar uma rotina que parou de servir, o histórico e a configuração se perdem, e recriá-la custa mais que retomá-la.

1. Pause a rotina.
2. Escreva o motivo da pausa na descrição dela.

### Rotina para vigiar o consumo

Se você criar uma rotina que confere o consumo de uso, cada conferência também consome.

1. Não crie a rotina.
2. Explique o custo e ofereça a auditoria avulsa do Passo 5.

### Duas rotinas para a mesma fonte

Se você criar uma rotina sem procurar as que existem, duas rotinas leem a mesma fonte e o uso dobra. Quando a fonte é uma sessão de navegador, as duas disparam juntas e uma derruba a conexão da outra.

1. Liste as rotinas no Passo 1.
2. Ajuste a que já lê a fonte.

### Rotina que manda se pausar

Se você escrever no prompt que a execução agendada pause a si mesma sem dizer o que fazer quando a ferramenta recusa, a chamada falha por falta de aprovação e a rotina segue rodando, tentando de novo a cada execução.

1. No prompt, siga `Pausar a própria rotina`, com o aviso numa linha quando a pausa falhar ou não for tentada.
2. Diga à pessoa que ela pausa a rotina pelo nome.
3. Na próxima conversa, pause as rotinas cuja condição já chegou, conferida na fonte.

### Rotina apontada como parada sem conferir a fonte

Se você disser que uma rotina de acompanhamento deveria ter se pausado só porque ela segue ativa com um cron futuro, a pessoa descobre que a condição já tinha chegado e que o trabalho da rotina estava feito.

1. Confira na fonte que a rotina acompanha, como a página da entrega, o ativo e a despesa no data source, se a condição de parada chegou.
2. Diga o que a fonte mostrou. Feito o trabalho, o que falta é só a pausa, e a pausa é uma proposta.
3. Só apresente como pendência o que a fonte confirma que ainda falta.

### Rotina que envia sozinha

Se você escrever no prompt que a execução abra o WhatsApp Web e envie o texto aprovado, ela toma a conexão da sessão dona e envia sem o sim que `usar-whatsapp-web` exige.

1. No prompt, a execução só entrega o pedido à sessão dona, com o destino e o texto inteiro.
2. A dona mostra o texto à pessoa e envia com o sim dela.
3. A resposta que cria a rotina diz que o sim acontece na conversa da dona, na hora do envio.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Crie uma rotina diária que colete os editais publicados

Os editais não precisam ser lidos no fim de semana. A rotina foi criada para os dias úteis, às 8h, e a resposta disse que sábado e domingo ficam de fora.

### Audite as minhas rotinas

Três rotinas liam a mesma caixa de e-mail, e uma rodava de madrugada para avisar a equipe. Propus juntar as três numa rotina só, no horário de trabalho, e pausar a de um projeto encerrado. Apliquei depois da confirmação.

### Liste as rotinas e diga se alguma ficou para trás

A rotina que acompanha uma entrega seguia ativa, com a próxima execução no ano seguinte. Abri a página da entrega e a lista de ativos: o item tinha chegado e o ativo existia. Disse que o trabalho estava feito, que só faltava pausar a rotina, e propus a pausa em vez de apontá-la como parada.

## Casos-limite

- O resultado precisa ser fresco, como um alerta de queda do site, que nenhuma pessoa tem de escrever: a rotina roda fora do horário de trabalho, e a resposta diz por quê.
- A vigia espera a resposta de uma pessoa e o prazo vence antes do próximo horário de trabalho dela: a frequência baixa fora do horário de trabalho, e o prazo vira aviso na resposta, e não motivo para vigiar de 5 em 5 minutos.
- A pessoa pede para apagar: confirme se pausar não basta antes de apagar.
- A ferramenta não oferece gatilho: use a menor frequência que atende quem usa o resultado.

## Pegadinhas

- A maior parte do consumo costuma vir das conversas, não das rotinas. Pedir o mesmo resultado a vários bots em paralelo gasta mais que uma rotina diária.
- Uma rotina sem execução vazia parece barata. Cada disparo que não acha nada também consome.
- Um cron com dia e mês, como `0,30 17-19 9 11 *`, parece valer só para aquela data. Ele roda de novo no mesmo dia do ano seguinte: a rotina de um dia só pausa a si mesma na última execução, e uma checagem única usa disparo único, não cron.
- Uma rotina ainda ativa parece uma rotina que falhou em parar. A execução pode ter terminado o trabalho e a ferramenta pode ter recusado a pausa: a fonte diz qual dos dois foi.

## Scripts disponíveis

A rotina é criada e alterada na ferramenta de agendamento do harness em uso.

- `curl -sI <endereço> | grep -i '^last-modified'`: data da última mudança de uma página, no Passo 2.
- `curl -s <endereço do feed> | grep -o -E '<(pubDate|updated)>[^<]*'`: datas das últimas entradas de um feed, no Passo 2.

1. Procure o resultado já gerado, meça a temperatura, escolha o disparo e a janela, e mostre as propostas antes de aplicar.
