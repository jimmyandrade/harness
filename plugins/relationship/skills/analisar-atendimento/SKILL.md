---
name: analisar-atendimento
description: Analisa um atendimento falado já registrado, lendo a transcrição bruta inteira e o briefing, avalia a abordagem, a ordem das informações, as respostas e o fechamento contra as fontes de referência do projeto e entrega orientações para o próximo atendimento. Usada quando a pessoa quer saber como foi um atendimento ou como vender mais no próximo. NÃO serve para registrar o atendimento, contar atendimentos por dia nem responder a pessoa cliente.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  related:
    - atender-cliente
    - consultar-vocabulario
    - priorizar-itens
    - procurar-fonte-de-dados
    - redigir-com-tom-de-voz
    - registrar-atendimento
  models:
    - analise-de-atendimento
    - briefing-de-atendimento
---

# Analisar atendimento

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Banco de atendimentos` é o banco que guarda uma linha por atendimento. Vazio: use `procurar-fonte-de-dados`.
"Banco de atendimentos": ""
# `Fontes de referência da análise` é a lista do que serve de critério, cada item com o tipo e o local da fonte. Os tipos são `práticas de venda`, `roteiro de abordagem`, `política`, `tom de voz`, `cadastro de produtos` e `recurso de aprendizado`. Vazio: a habilidade para e pede a lista.
"Fontes de referência da análise": []
# `Tempo de resposta aceitável` é o tempo máximo de resposta de cada canal, como `{"mensagem": "4 horas"}`. Canal sem valor, como o atendimento falado: a habilidade mede e registra o tempo, sem dar nota por ele.
"Tempo de resposta aceitável": {}
```

## Instruções

As habilidades do plugin `tasks` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Leia a linha do atendimento no `Banco de atendimentos`: o briefing, a transcrição bruta guardada e os interesses ligados.
Leia a transcrição bruta inteira. O briefing guia a leitura e nunca a substitui, porque o resumo pode ter perdido dado.
Sem a transcrição bruta, pare e peça. Não analise só pelo briefing.
Confira se quem atendeu e a pessoa cliente estão separados pelo conteúdo das falas. Na dúvida, pergunte antes de avaliar.
Registre onde o briefing e a transcrição divergem.

### Passo 2

Leia cada fonte de `Fontes de referência da análise` e as `Fontes de venda` de `atender-cliente`, quando o projeto as tem, sem repetir a que está nas duas. Sem nenhuma delas, pare e peça: não avalie contra um critério inventado.
Leia a transcrição da fonte quando ela existir, e não só o resumo da página: o resumo automático pode trazer o que a fala não disse. Quando os dois divergem, vale a transcrição, e a análise diz isso.
Anote o estado de cada fonte, como rascunho ou verificação vencida. Uma fonte nesse estado vale como prática declarada, e a análise diz isso.
Quando duas fontes divergem sobre o mesmo ponto, mostre as duas e não escolha uma.
Leia o cadastro de produtos, quando listado, para conferir preço, tamanho e disponibilidade que a conversa citou.

### Passo 3

Avalie cada critério abaixo contra as fontes. Cite o trecho curto da transcrição e a fonte que serve de critério.

- a presença de quem atendeu: disponível para quem chega, ou ocupado com o celular ou outra tarefa;
- a abordagem e a abertura da conversa, com convite e sem insistência;
- a demonstração, a prova ou a amostra do produto;
- as perguntas de quem atendeu à pessoa cliente;
- a ordem das informações e quanto foi dito de cada vez;
- como cada produto foi apresentado;
- as respostas às perguntas e às objeções;
- o tempo de resposta, medido pelas pausas da transcrição;
- o fechamento, o pedido de contato, com o que será enviado e a escolha da pessoa, e o retorno combinado.

Quando nenhuma fonte cobre um critério, a leitura é `sem fonte`. Quando a conversa não mostra o ponto, a leitura é `a conversa não mostra`. Não invente a regra nem a fala.
Dê nota pelo tempo de resposta só quando o canal do atendimento tem valor em `Tempo de resposta aceitável`. Sem ele, registre o tempo medido.

### Passo 4

Escreva a análise no modelo de saída `analise-de-atendimento`. Leia o modelo de saída `analise-de-atendimento` quando for gerar a saída.
Entregue todas as orientações para o próximo atendimento, sem cortar nenhuma. Classifique-as com `priorizar-itens`, em Deve ter, Deveria ter, Poderia ter e Não terá agora, pelo impacto no resultado da venda. Escreva-as pela `redigir-com-tom-de-voz`, com os termos conferidos por `consultar-vocabulario`.
Grave a análise inteira, com as fontes e os trechos, na seção de anotações da nota de reunião da linha, que é onde a pessoa procura o resultado. Uma reanálise vira uma seção nova com a data, sem apagar a anterior.
Tente gravar primeiro pela ferramenta de edição de página do MCP conectado da fonte de dados, trocando o texto atual da seção de anotações, lido antes. Se não funcionar, tente pela API pública.
Se a API pública não der suporte ou recusar gravar nesse bloco, tente gravar pelo navegador embutido no app (como Claude). Se nada disso for possível, tente realizar a ação pelo navegador com extensão (como o Claude for Chrome).
Linha sem nota de reunião: grave no corpo da linha, abaixo do briefing, e diga isso.
Não deixe uma cópia da análise no corpo quando ela já está nas anotações.

### Passo 5

Responda com o link da linha, as orientações, o que ficou `sem fonte` ou fora da conversa e as divergências achadas.
A contagem de atendimentos por dia e por ponto de contato não é desta habilidade: diga que ela é da rotina de análise de dados.
Esta habilidade só analisa. Ela não registra o atendimento nem escreve à pessoa cliente.

## Problemas comuns

### Análise só pelo briefing

Se você avaliar só o briefing, o dado que o resumo perdeu não entra e a nota vale para um resumo.

1. Leia a transcrição bruta inteira.
2. Use o briefing como guia e registre onde ele diverge.
3. Sem a transcrição bruta, pare e peça.

### Critério inventado

Se você avaliar sem fonte ou com uma regra que ninguém escreveu, a orientação soa como regra da marca e não é.

1. Leia a lista de `Fontes de referência da análise`.
2. Cite a fonte de cada critério.
3. Sem fonte, diga `sem fonte`.

### Fonte em rascunho tratada como política

Se você tratar uma página em rascunho ou com verificação vencida como política aprovada, a análise cobra o que a marca ainda não decidiu.

1. Anote o estado de cada fonte.
2. Diga na análise que ela vale como prática declarada.
3. Mostre as duas versões quando as fontes divergem.

### Nota pelo tempo sem meta

Se você der nota pelo tempo de resposta sem o projeto definir o limite do canal, a nota usa um número de palestra ou o de outro canal.

1. Meça o tempo pelas pausas da transcrição.
2. Registre o tempo medido.
3. Dê nota só com o valor do canal em `Tempo de resposta aceitável`.

### Resumo da fonte no lugar da transcrição

Se você usar só o resumo automático de uma aula ou reunião como critério, a análise cobra uma regra que ninguém disse.

1. Leia a transcrição da fonte quando ela existir.
2. Quando o resumo e a transcrição divergem, use a transcrição e diga a divergência.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### analise o atendimento da feira de ontem e diga o que fazer no próximo

Li a transcrição bruta inteira e o briefing, e registrei que o briefing omitia uma pergunta sobre o tamanho. Avaliei os sete critérios contra as fontes do projeto, citando o trecho e a fonte de cada um. O pedido de contato ficou como `sem fonte`, e o tempo de resposta foi só medido. Entreguei as orientações para o próximo atendimento, agrupadas em Deve ter, Deveria ter e Poderia ter, no tom da marca, na seção nova da linha.

## Casos-limite

- O atendimento não está registrado: pare e siga `registrar-atendimento`.
- A pessoa pede a contagem por dia ou por ponto de contato: não conte. Aponte a rotina de análise de dados.
- A pessoa pede a mensagem de retorno à pessoa cliente: não escreva. Isso é de outra habilidade.
- O atendimento não terminou em venda e a conversa não diz o motivo: registre o motivo como ponto em aberto.
- Uma fonte da lista não abre: diga qual e siga com as outras, marcando o critério dela como `sem fonte`.

## Pegadinhas

- O briefing parece bastar por ser mais curto. Ele é um resumo, e a transcrição bruta é a fonte.
- Uma fonte de aula ou palestra parece regra da marca. Ela é referência, e só a política da marca manda.
- O critério que uma fonte traz para outro tipo de venda, como a venda B2B, parece servir sem ajuste. Use como orientação e diga isso.
- O resumo automático de uma fonte parece fiel. Ele pode atribuir à marca o que o palestrante disse de outro negócio, e a transcrição desfaz isso.
- A leitura `sem fonte` parece falha da análise. Ela mostra onde a marca ainda não escreveu a regra.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
