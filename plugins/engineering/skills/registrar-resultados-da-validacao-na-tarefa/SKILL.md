---
name: registrar-resultados-da-validacao-na-tarefa
description: Registra na tarefa, num comentário só, os resultados da validação de cada etapa (local, preview do PR, pré-produção e produção), com o endereço do ambiente, para comprovar que foi testada. Usada quando a tarefa muda de etapa ou um teste novo roda, mesmo sem dizer comentar. Não serve para escrever a descrição, mudar o status nem registrar evidência visual.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  aliases:
    - registrar-validacao-na-tarefa
  related:
    - criar-pull-request
    - evoluir-habilidade
    - pedir-revisao-de-pr-no-slack
    - preparar-tarefa-do-pull-request
    - registrar-evidencia-visual
    - sincronizar-status-da-tarefa
---

# Registrar resultados da validação na tarefa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Idioma do comentário` é o idioma em que o comentário é escrito. Vazio usa o idioma da tarefa.
"Idioma do comentário": ""
# `Etapas` lista as etapas pelas quais a tarefa passa, na ordem. Cada uma tem os resultados da validação no ambiente onde o trabalho está.
"Etapas": ["Local", "Preview do PR", "Pré-produção", "Produção"]
# `Validações por etapa` lista o que se valida e se registra em cada etapa.
"Validações por etapa": ["testes unitários", "testes ponta a ponta", "evidência visual"]
# `Navegadores da validação` lista os navegadores em que a conferência se repete, em toda etapa depois da local.
"Navegadores da validação": ["Chrome", "Firefox", "Safari"]
# `Destinos do endereço do ambiente` lista onde o endereço do ambiente da etapa entra, em toda etapa depois da local.
"Destinos do endereço do ambiente": ["tarefa", "mensagem do Slack", "issue do GitHub", "descrição do PR"]
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Peça a tarefa e a etapa em que o trabalho está.
Veja a etapa pelos fatos, não pelo status da tarefa.

```mermaid
flowchart LR
  A{Onde o trabalho está?} -->|o PR ainda não subiu| B[Local]
  A -->|PR aberto| C[Preview do PR]
  A -->|mesclado e na pré-produção| D[Pré-produção]
  A -->|lançado e em produção| E[Produção]
```

Leia os comentários da tarefa antes de escrever.
Se a tarefa tem um critério de aceitação sobre o registro da validação, o comentário o cumpre.

### Passo 2

Em cada etapa, repita as `Validações por etapa` no ambiente onde o trabalho está agora e registre o resultado de cada uma.
Na etapa local, a validação roda na cópia de trabalho, antes de o PR subir.
Nas etapas seguintes, ela roda contra o ambiente da etapa, e não contra o local.
A evidência visual segue `registrar-evidencia-visual`.
Cada resultado diz onde foi visto, com a pasta, a branch e o ambiente, como, quando e o que apareceu.
Escreva só o que você viu ou rodou. Hipótese e inferência saem marcadas como tais, com a frase "indício, não prova".
Antes de dizer onde ou quando um teste de CI roda, leia o gatilho do workflow.

Valide no ambiente da etapa toda instância do que mudou, e não uma amostra.
Antes de abrir qualquer uma, liste as páginas, telas ou componentes que usam o código alterado, e escreva "X de Y" com essa lista no comentário.
Meça cada instância pelo que se vê, como o tamanho e a posição de cada elemento e as cores, e não só pelo que o código diz.

Compare cada medida com a versão anterior, no ambiente que roda a base, como a produção ou o preview da base.
O comentário diz o que mudou de propósito e o que mudou sem querer.
Uma diferença que aparece em todas as instâncias pode vir do jeito de medir: antes de relatá-la, confira nas duas versões o elemento que você mediu.

Repita a conferência em cada navegador de `Navegadores da validação` e diga a versão de cada um.
Só entra como testado o navegador que abriu: o WebKit do Playwright não é o Safari, e o Safari de verdade pede a automação remota ligada pela pessoa.
O navegador que não abre vai na última seção, com a causa e o que se tentou.

Repita também com cada sobreposição da página aberta e fechada, como as `Sobreposições a fechar` de `registrar-evidencia-visual`.
Antes de dizer qual sobreposição existe, leia o texto e o elemento dela.
Se a que o pedido cita não aparece, diga isso e teste a que aparece, com o nome certo.

### Passo 3

Depois da etapa local, cada etapa tem um endereço de ambiente: o preview do PR, a pré-produção ou a produção.
O endereço da etapa atual entra em todos os `Destinos do endereço do ambiente`.
Onde ele falta, ponha, ou diga o que falta.
A mensagem do Slack é escrita por `pedir-revisao-de-pr-no-slack`: aqui você só confere que o endereço entrou.
Sem preview publicado pelo projeto, diga isso. Não invente endereço.
O preview demora a subir depois do push.
Enquanto o deploy roda, a resposta traz o link da execução, a página do run nos checks do pull request, e o repete quando ele termina.
A resposta que fala do preview traz o endereço dele como link, mesmo quando já foi dito antes.
Quando a validação precisa de um item de teste num sistema de conteúdo, como uma entrada num CMS, descubra antes de criá-lo de qual ambiente o preview lê, pela configuração do deploy ou por quem cuida do sistema.
Um item criado noutro ambiente não aparece no preview, e criar conteúdo no ambiente de produção espera o sim da pessoa.

### Passo 4

Escreva o comentário com uma frase de contexto, que diz quando e com o quê a validação foi feita, e uma seção por etapa já alcançada, na ordem de `Etapas`.
Em cada seção, ponha as validações da etapa, o resultado de cada uma e o endereço do ambiente.
Na última seção, "O que ainda não foi conferido", ponha o que falta, por quê e a contagem: quantas validações esperadas foram vistas passando.
Uma etapa nova entra como seção nova, e as anteriores ficam com os resultados que tinham.
Não escreva "sem regressão" nem "tudo funciona". Diga o que foi procurado e o que foi visto.
Escreva as horas no fuso da pessoa.

### Passo 5

```mermaid
flowchart LR
  A{Já há comentário seu sobre essa validação?} -->|não| B[Crie o comentário]
  A -->|sim| C[Edite esse com o texto completo]
  C --> D{Sobrou um duplicado?}
  D -->|sim| E[Diga qual é e peça para a pessoa apagar]
  D -->|não| F[Passo 6]
  B --> F
```

Um resultado novo entra no mesmo comentário: mude a seção e a contagem.
A ferramenta de comentário edita o seu e não apaga nenhum.

### Passo 6

Releia o comentário publicado e confira que o texto e os links estão como você escreveu.
Se a descrição da tarefa ficou com uma frase que o comentário tornou velha, como "o passo manual ainda não foi feito", diga qual é e proponha a edição.
Devolva o link direto do comentário.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Um comentário novo a cada resultado

Se você abrir outro comentário quando sai um resultado novo, a tarefa fica com duas versões da mesma conferência e a ferramenta não apaga.

1. Leia os comentários da tarefa antes de gravar.
2. Edite o seu com o texto completo, e não acrescente outro.
3. Se sobrar um duplicado, diga qual é e peça para a pessoa apagar.

### Ausência de regressão afirmada

Se você escrever que não há regressão, o comentário afirma o que ninguém procurou.

1. Troque pelo que foi procurado e pelo que foi visto.
2. Ponha o que não foi conferido na última seção.
3. Marque a inferência como indício, não prova.

### Resultado sem etapa nem ambiente

Se você registrar "passou" sem dizer a etapa, a pasta, a branch e o ambiente, o resultado pode ser do código antigo ou de outro ambiente.

1. Diga a etapa, a pasta, a branch e o ambiente.
2. Se um resultado já saiu de outro lugar, diga isso.
3. Rode de novo no lugar certo antes de registrar.

### Resultado de uma etapa registrado em outra

Se você registrar o resultado do ambiente local como se fosse do preview, ou o do preview como se fosse da pré-produção, o comentário comprova o que não foi testado ali.

1. Rode as validações no ambiente da etapa atual.
2. Registre cada resultado na seção da etapa onde rodou.
3. Se a etapa ainda não rodou, deixe na última seção.

### Item de teste criado onde o preview não lê

Se você criar o item de teste num ambiente do sistema de conteúdo sem saber de qual o preview lê, o item não aparece no preview, e a validação para na primeira tentativa.

1. Descubra, pela configuração do deploy ou por quem cuida do sistema, de qual ambiente o preview lê.
2. Crie o item nesse ambiente. Em produção, peça o sim da pessoa antes, porque o item fica visível a quem visita o site.
3. Se o ambiente certo não puder receber o item, registre isso na última seção e valide pelo que o preview já mostra, dizendo que a fonte pode mudar entre uma carga e outra.

### Endereço do ambiente fora de um destino

Se você registrar a validação mas deixar o endereço do ambiente fora da tarefa, da mensagem do Slack, da issue ou do PR, quem abre um deles não chega ao que foi testado.

1. Confira cada um dos `Destinos do endereço do ambiente`.
2. Ponha o endereço onde falta, ou diga o que falta.
3. Se o projeto não publica preview, diga isso em vez de inventar um endereço.

### Contagem que não bate

Se você escrever "todos passam" sem contar as validações esperadas, a contagem esconde o que não rodou.

1. Liste as validações esperadas da etapa.
2. Conte quantas foram vistas passando e quantas dependem de uma execução que ainda não houve.
3. Escreva "X de Y", e não "todos".

### Amostra no lugar de todas as instâncias

Se você medir uma página e escrever que o resto é igual, o comentário afirma o que ninguém abriu, e uma página com outra estrutura pode estar quebrada.

1. Liste todas as instâncias antes de abrir a primeira.
2. Meça cada uma e escreva "X de Y".
3. A que não abriu vai na última seção.

### Sobreposição com o nome errado

Se você escrever que testou com o aviso de cookies sem ter lido o elemento, o que você viu pode ser outra sobreposição, como um banner de promoção, e o aviso nunca foi testado.

1. Leia o texto e o elemento da sobreposição antes de nomeá-la.
2. Se o aviso pedido não aparece em nenhum navegador, diga isso.
3. Teste a sobreposição que existe, com o nome dela.

### Navegador dado como testado sem abrir

Se você escrever que testou em Firefox e Safari porque o Chrome abriu, ou porque o WebKit abriu, o comentário comprova um navegador que ninguém abriu.

1. Abra cada navegador de `Navegadores da validação` e leia a versão.
2. O WebKit do Playwright não é o Safari.
3. O que não abriu vai na última seção, com a causa.

### Diferença que vem do jeito de medir

Se você relatar uma diferença que aparece em todas as instâncias sem conferir o elemento medido, o relato descreve a medição e não a mudança, como o tamanho do botão no lugar do tamanho do texto dentro dele.

1. Confira nas duas versões qual elemento a medição leu.
2. Meça de novo e só então relate.
3. Diga o que mudou na medição.

### Gatilho de CI de memória

Se você disser onde ou quando um teste roda sem ler o gatilho do workflow, o comentário afirma um portão que não existe.

1. Leia os gatilhos do workflow antes de escrever.
2. Diga se o teste roda antes ou depois do merge.
3. Se for depois, diga que antes só rodando local.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### registre a validação do card ABC-12, que está com o PR aberto e já tem um comentário meu da etapa local

Li os comentários do card ABC-12 e achei o meu, da etapa local. Editei esse comentário e acrescentei a seção "Preview do PR": os 2 testes de login rodados contra o endereço do preview, com o resultado de cada um, e a evidência visual do formulário. O endereço do preview estava na tarefa e na descrição do PR, mas faltava na mensagem do Slack e na issue do GitHub, e disse isso. A contagem passou de "3 de 5" para "5 de 5" na etapa. Não abri outro comentário e devolvi o link do comentário.

### a tarefa foi mesclada e está em pré-produção, registre a validação

A etapa é a pré-produção, e não a do preview. Rodei os mesmos testes ponta a ponta contra o ambiente de pré-produção e registrei numa seção nova, com o endereço dele e o resultado de cada teste. A seção do preview ficou como estava. O endereço da pré-produção entrou na tarefa, e conferi o resto dos destinos. O comentário não diz que não há regressão: diz o que foi procurado e visto, e deixa na última seção o que ainda não rodou.

## Casos-limite

- A tarefa não tem critério de validação: registre do mesmo jeito, com as mesmas seções.
- O comentário que já existe é de outra pessoa: a ferramenta só edita o seu. Abra o seu e diga que há outro.
- A validação foi feita por outra pessoa: escreva quem rodou e como você sabe, sem dizer que viu.
- Só uma parte das validações rodou: escreva "X de Y" e ponha o resto na última seção.
- O resultado antigo não existe mais, como um log que expirou: registre o que se viu e quando, com o link, e diga que o original expirou.
- A conferência exigiu uma conta de teste: diga "com a conta de teste", sem escrever login nem senha.
- A validação cria dados de verdade, como uma conta, numa etapa com dados reais: deixe na última seção como não conferida, com o motivo, até a pessoa rodar.
- O projeto não publica preview nem tem pré-produção: diga isso, valide as etapas que existem e não invente endereço.
- A versão anterior não está em nenhum ambiente que você alcance: diga isso e compare só com as medidas que já existirem.

## Pegadinhas

- A ferramenta de comentário edita o seu comentário e não apaga nenhum, nem o seu.
- Log de execução de CI e dado de teste expiram, e o preview pode deixar de existir depois do merge. Um comentário que só aponta para o endereço perde a prova: escreva o que se viu.
- O mesmo teste pode passar numa pasta e falhar noutra. O comentário sem a pasta não distingue.
- Um teste de CI que roda só depois do merge não é conferência de antes do merge.
- O endereço que vale é o da etapa atual. O da etapa anterior fica na seção dela, e não substitui o novo nos destinos.
- Uma página medida parece valer pelas outras. Cada página tem a própria estrutura e o próprio conteúdo, e só a medida de cada uma conta.
- O que o pedido chama de banner de cookies pode não existir no ambiente. Leia o elemento antes de dar nome a ele.
- Um navegador que falha ao abrir parece um erro do teste. É um resultado: entra na última seção, com a causa.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
