---
name: registrar-funil-da-expografia
description: Registra, durante um ponto de contato físico, o caminho de cada pessoa diante das peças, de passar a comprar ou sair, por unidade e na expografia vigente, com o tempo no estande e a apresentação do produto. Usada quando a pessoa conta o que o público faz no estande, mesmo sem dizer funil. NÃO serve para cadastrar a expografia, comparar expografias nem lançar a venda.
metadata:
  author: jimmyandrade
  version: "0.2.0"
  related:
    - definir-expografia
    - evoluir-habilidade
    - lancar-venda
    - ler-visita-em-video
    - procurar-venda
---

# Registrar funil da expografia

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Peça o ponto de contato e ache a expografia vigente dele, a que não tem fim, como `definir-expografia` grava. Sem expografia vigente, cadastre-a por `definir-expografia` antes: uma visita sem expografia não entra em nenhuma comparação.

A lista de visitas, a lista de eventos da visita e o nome de cada propriedade vêm do mapeamento de dados do projeto. A visita guarda a expografia, o início, o fim, o desfecho e o tempo no estande. O evento guarda a visita, a hora, o estado, a unidade e, na apresentação, quem atendeu. Sem essas listas no mapeamento, diga a limitação e recomende as listas. Não as crie sem a autorização da pessoa.

### Passo 2

Durante o ponto, a pessoa conta em frases curtas, como "a moça de verde parou, pegou o vestido amarelo e foi ao espelho". Cada pessoa do público é uma visita. Converta cada frase em eventos, com a hora do fato e os estados desta tabela:

| Estado | Chave | De quem |
| --- | --- | --- |
| Passando | `passing` | pessoa |
| Parou | `stopped` | pessoa |
| Tocou | `touched` | unidade |
| Peça na mão | `in_hand` | unidade |
| No espelho | `mirror` | unidade |
| Provando | `trying_on` | unidade |
| Devolveu à arara | `on_rack` | unidade |
| Comprou | `bought` | unidade |
| Saiu | `left` | pessoa |

Apresentar o produto não é estado: é um evento `presentation`, com a unidade e quem atendeu, que não muda o estado de nada. Trocar de tamanho no provador é Provando de novo.

Quando a pessoa manda um vídeo do estande, real ou simulado, leia-o com `ler-visita-em-video`, que devolve os eventos desta tabela.

Não interrompa o atendimento com perguntas. Guarde as dúvidas, como qual unidade era ou a hora exata, e pergunte numa pausa. A unidade que a frase não diz entra com um identificador provisório, e a visita não é gravada até a pessoa dizer qual unidade era.

### Passo 3

Valide cada visita com o validador de `Scripts disponíveis` e marque:

- [ ] A visita começa em Passando e as unidades só aparecem depois de Parou.
- [ ] Cada mudança de estado de uma unidade é permitida.
- [ ] Ninguém saiu segurando uma peça que não comprou.
- [ ] A visita que acabou tem Saiu, desfecho e tempo.

Corrija com a pessoa o que ele acusar e rode de novo até `errors` sair vazio. A visita sem Saiu continua aberta: feche-a quando a pessoa contar que a pessoa do público foi embora.

### Passo 4

Ao fechar a janela da expografia, procure as vendas da janela com `procurar-venda`. Ligue cada venda à visita em que a unidade chegou a Comprou. Venda sem visita registrada vira uma visita mínima, Passando, Parou e Comprou, marcada como reconstituída, para a conversão não perder a venda. Unidade em Comprou sem venda é pendência: a venda segue `lancar-venda`.

### Passo 5

Grave a visita, os eventos na ordem e as ligações com a expografia, as unidades e a venda. Mostre o link de cada visita gravada e as que ficaram abertas.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Funil em linha reta

Se você tratar o caminho como uma sequência fixa, como exigir o espelho antes do provador, a visita de quem provou primeiro ou comprou sem provar é recusada ou distorcida.

1. Siga as transições do validador, que aceitam idas e voltas.
2. Registre o que aconteceu, na ordem em que aconteceu.

### Estado da visita no lugar do da unidade

Se você der um estado só à pessoa, quem tem uma peça no provador e outra na mão vira uma coisa só, e não dá para saber qual peça vendeu.

1. Ligue cada evento de peça a uma unidade.
2. Deixe para a pessoa só Passando, Parou e Saiu.

### Devolver como fim

Se você encerrar a visita quando a peça volta à arara, a pessoa que pega outra peça some do funil.

1. Grave Devolveu à arara e siga a visita.
2. A visita só acaba em Saiu.

### Pergunta no meio do atendimento

Se você pedir a unidade ou a hora enquanto a pessoa atende, o registro atrapalha a venda que ele mede.

1. Grave a frase com o identificador provisório.
2. Pergunte numa pausa.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### 15h02 uma moça parou, pegou a saia azul, provou dois tamanhos, olhou no espelho e levou

Abri a visita na expografia vigente com Passando e Parou às 15h02. A saia azul entrou como unidade provisória, com Tocou, Peça na mão, Provando duas vezes, No espelho e Comprou. Na pausa, você disse que era a unidade M. O validador não acusou nada, e a visita fechou com Saiu às 15h09: desfecho Comprou, 7 minutos no estande. Liguei a venda das 15h08 à visita.

## Casos-limite

- A pessoa volta ao estande mais tarde: é outra visita.
- Duas pessoas juntas mexem nas mesmas peças: uma visita para cada, com as unidades de cada uma.
- A expografia muda no meio de uma visita: a visita fica na expografia em que começou.
- A pessoa do público compra pelo link depois de sair: a venda não fecha a visita; a visita fica em Saiu sem comprar.

## Pegadinhas

- Parou parece estado da peça. É da pessoa: a peça começa na arara, e Devolveu à arara usa o mesmo ponto de partida.
- Comprou parece encerrar a visita. A pessoa pode seguir olhando outras peças: a visita acaba em Saiu, e o desfecho é Comprou quando alguma unidade foi comprada.
- A apresentação parece um passo do funil. Ela não muda estado: é registrada para comparar a conversão com e sem apresentação.

## Scripts disponíveis

- `scripts/funnel.js`: valida uma visita. Lê pela entrada padrão um array JSON de eventos, cada um com `at` e `state`, mais `unit` nos estados de unidade, ou com `type: "presentation"`, `unit` e `by`. Devolve `errors`, com o índice e o motivo; `units`, o estado final de cada unidade; `outcome`, `bought`, `left` ou `null` enquanto a visita está aberta; `durationSeconds`; `presentations`, com o estado da unidade na hora; e `reached`, as etapas alcançadas. `UNIT_TRANSITIONS` é a tabela de transições. O teste é `scripts/funnel.test.js`, em Node.

1. Rode `node scripts/funnel.js` com os eventos da visita na entrada padrão.
2. Para testar, rode `node --test` na pasta `scripts/`.
