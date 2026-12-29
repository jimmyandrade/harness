---
name: validar-acessibilidade-da-interface
description: Valida rodando a acessibilidade de uma mudança de interface, com o alto contraste (forced-colors), a árvore de acessibilidade e o leitor de tela falado, e diz o que foi e o que não foi conferido. Usada quando um PR muda tela, componente ou estilo, ao abrir ou ao revisar, mesmo sem dizer acessibilidade. NÃO serve para escrever o código, escolher cores nem registrar a evidência visual.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  related:
    - evoluir-habilidade
    - levantar-ambiente-do-repositorio
    - registrar-resultados-da-validacao-na-tarefa
---

# Validar acessibilidade da interface

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `forced-colors` é `sim` ou `não`. Com `sim`, a validação liga o modo de alto contraste no navegador e confere cada estado.
"forced-colors": "sim"
# `Leitor de tela falado` é `perguntar`, `sim` ou `não`. Com `perguntar`, a pessoa autoriza antes de o leitor falar em voz alta e assumir o teclado.
"Leitor de tela falado": "perguntar"
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Confirme que a mudança altera o que uma pessoa vê ou como o conteúdo é lido: tela, componente, estilo, texto da interface ou marcação de acessibilidade. Sem isso, a validação não se aplica, e a resposta diz isso.
Liste as páginas ou os exemplos afetados e os estados de cada um: padrão, aberto, hover, foco por teclado, desabilitado e erro.
Suba o ambiente na cópia de trabalho do PR, seguindo `levantar-ambiente-do-repositorio`, e abra cada endereço.

### Passo 2

Com `forced-colors` em `sim`, rode a checagem de forced-colors em cada endereço, com um seletor para cada ícone, borda e indicador de foco que o PR toca.
Leia as duas capturas, a normal e a de forced-colors, e a lista de ícones desenhados por máscara que somem contra o fundo.
Todo elemento que carrega informação continua visível em cada estado: texto, ícone, borda, anel de foco e indicador de estado.
Hover e foco por teclado se conferem com o ponteiro e o teclado de verdade. Um teste que lê a regra do CSS não prova o que aparece na tela.
Quando o PR corrige um problema, rode a mesma checagem na versão anterior e confirme que ela acusava o problema. Uma checagem que passa nas duas versões não prova nada.

### Passo 3

Leia a árvore de acessibilidade que a checagem imprime, ou a que o navegador do app mostra.
Confira, em cada elemento, o nome, o papel, o estado (expandido, selecionado, desabilitado, marcado), o nível do título, as regiões e a ordem do foco com Tab.
Controle sem nome, nome que não diz o que o controle faz e estado que não muda ao agir são falhas.

### Passo 4

Com `Leitor de tela falado` em `perguntar`, peça a licença antes e diga o que ela autoriza: o Mac vai falar em voz alta, o teclado e o foco ficam sob controle do teste enquanto ele roda, e uma configuração do sistema, que só a pessoa liga, pode faltar. Sem execução ao lado da pessoa, não rode.
Com `sim`, ou com o sim da pessoa, rode o VoiceOver no Safari com a sequência de comandos do script do leitor falado e registre as frases que ele fala.
A sequência cobre o cursor do VoiceOver, com próximo item e ativar, e o teclado: Tab até o controle, o nome, o papel e o estado falados, Enter ou Espaço para ativar, o novo estado falado e o corpo alcançado depois.
O teclado faz parte da conferência. Sem ele, o leitor de tela falado não está conferido, e a resposta diz que falta o teclado, não que passou.
O script só envia teclas com o navegador na frente e para quando outro app está. Peça à pessoa que não toque no Mac durante a rodada, e avise quando ela puder voltar.
Sem o script, ou se ele parar por falta de configuração ou de permissão, entregue o roteiro manual: Tab até o controle, ouvir nome, papel e estado, agir, ouvir o novo estado e navegar pelo conteúdo. Peça à pessoa o que ela ouviu.
Se a pessoa recusar o roteiro e a permissão, deixe o leitor de tela falado como pendente e diga isso no registro.
Antes de dizer que o leitor não chegou a um elemento, repita a sequência em dois controles: a mesma story já aberta e uma página comum, sem o componente, com a mesma marcação. Só atribua o resultado ao componente quando o controle chega e ele não.
Com `não`, diga que o leitor de tela falado não foi conferido.
O leitor de tela do Windows (NVDA, JAWS) e os temas de contraste do Windows só se conferem no Windows. Sem isso, diga que não foram conferidos.

### Passo 5

Registre o resultado no PR e na tarefa, como `registrar-resultados-da-validacao-na-tarefa` manda: o que foi conferido em cada eixo, com a evidência (capturas, frases faladas), e o que não foi.
O item de acessibilidade do PR só se marca pela parte que rodou, e o que falta fica escrito ao lado. Nunca escreva "validado com leitor de tela" sem a frase falada ou o relato da pessoa.
Na revisão do PR de outra pessoa, o que você rodou entra no texto da review, com o que ficou sem conferir.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Árvore de acessibilidade dada como leitor de tela

Se você disser que o leitor de tela foi conferido porque a árvore está certa, a pessoa não sabe o que de fato é falado, e o foco e os avisos de mudança de estado passam sem teste.

1. Diga que a árvore foi conferida e que o leitor falado não foi.
2. Rode o leitor ou peça o relato de quem o rodou.

### forced-colors conferido pela regra do CSS

Se você ler a regra de CSS e disser que o alto contraste está coberto, um ícone desenhado por máscara pode continuar sumindo na tela.

1. Rode a checagem que renderiza a página com forced-colors.
2. Leia a captura e a lista de ícones que somem.

### Emulação dada como Windows

Se você disser que o Windows está coberto porque o navegador emulou forced-colors, as paletas dos temas de contraste e o leitor de tela do Windows ficam sem teste.

1. Diga que a emulação foi conferida e o Windows não.
2. Deixe o Windows como pendência de quem pode rodá-lo, ou como risco aceito pela pessoa.

### Leitor de tela ligado sem aviso

Se você ligar o leitor de tela sem avisar, o Mac passa a falar em voz alta e o teclado deixa de responder à pessoa no meio do que ela fazia.

1. Peça a licença dizendo o que ela autoriza.
2. Sem a pessoa ao lado, não rode.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Valide o cabeçalho do acordeão do PR da Ana

Rodei a checagem de forced-colors em três exemplos. Na versão anterior o indicador e o ícone à esquerda ficavam brancos e sumiam. Na do PR, ficam da cor do título, habilitado e desabilitado. A árvore mostra o título como título de nível 3 com o botão, o estado expandido e a região só com o corpo aberto. O leitor de tela falado e o Windows não foram conferidos, e o PR marca só essa parte do item de acessibilidade.

### Revise o PR do Caio que troca a cor do botão

Mudou só a cor de um token e o PR não altera a marcação. Rodei o forced-colors e a árvore, e as duas passaram. O texto da review diz o que rodou e que o leitor de tela falado não foi conferido.

## Casos-limite

- O PR só muda texto de documentação ou código sem efeito na tela: a validação não se aplica.
- O projeto não tem navegador automatizado instalado: diga que o forced-colors não foi conferido e pergunte se pode instalar. Não instale sem o sim.
- Execução agendada, sem ninguém ao lado: rode só o forced-colors e a árvore, e diga que o leitor de tela falado não foi conferido.
- O PR já traz o relato de quem rodou o leitor de tela: use o relato e diga de quem ele é.

## Pegadinhas

- O Safari não tem o modo forced-colors. A emulação do Chromium usa cores de sistema fixas, e não as paletas dos temas de contraste do Windows.
- Um ícone desenhado por máscara com o fundo em `currentColor` fica da cor da página no modo forced-colors e some. A correção costuma ser tirar o ajuste do navegador desse ícone e dar a ele uma cor de sistema.
- Uma regra de hover que pesa mais que a de foco faz o fundo de hover cobrir o de foco quando o teclado e o mouse estão no mesmo controle. Confira com o ponteiro real.
- A árvore de acessibilidade não mostra o que é falado, nem a ordem em que o leitor anuncia as mudanças.
- O script do leitor falado usa o Guidepup, que exige o `setup`, o `install` e a permissão de Acesso Total ao Disco para o app que roda a sessão, cada um com o sim da pessoa. A permissão se desliga depois do teste. Sem elas, o script para com "VoiceOver cannot be started".
- No Safari, o Tab só para em campos de texto e listas, a menos que a preferência de Tab em todos os itens da página esteja ligada. Sem ela, o Tab só leva o foco para dentro da página e o Enter não ativa o botão. A preferência é da pessoa: peça o sim antes de ligá-la e devolva como estava.
- Com a preferência do Safari ligada, o Tab chegou ao botão de uma página simples e o Enter o ativou, com o estado e o corpo falados. Nas stories do Accordion o Tab não chegou ao botão em 20 tentativas, sem causa achada. No Chromium, sem leitor de tela, o botão recebe o foco, e Enter e Espaço alternam o estado.
- Rodadas seguidas pegam o foco de outros apps, como o Slack e o Chrome: duas de quatro foram recusadas pela trava.
- No Chrome, o VoiceOver acionado pelo script ficou em "conteúdo da Internet" e não leu os elementos da página. O Safari é o navegador do teste.
- O comando `next` já cai no controle que tem o foco na página. Não use `interact` num botão: ele entra no texto do botão e anda por palavra.
- No VoiceOver do Safari, um corpo com o papel de região rotulado pelo botão, aberto na hora, não é alcançado pelo `next`: o cursor fica no botão. Com o corpo já aberto, com `aria-label` no lugar do rótulo pelo botão, ou sem o papel de região, ele é alcançado. A página mínima com essa marcação reproduz o caso, então o comportamento não é só do componente.
- Uma rodada em que o cursor começa na barra de abas do Safari não prova nada: repita antes de concluir.
- As frases seguem o idioma do sistema. Em português, o botão fechado é "reduzido" e o aberto, "expandido".
- Ligar o VoiceOver à mão, sem o `setup`, abre a tela de boas-vindas dele, que espera um clique. Não repita a tentativa para ver o erro: leia a causa pelo registro de depuração da ferramenta.

## Scripts disponíveis

- `scripts/a11y_check.mjs`: abre cada endereço com e sem forced-colors no Chromium, salva uma captura de cada, lê as cores dos seletores, lista os ícones por máscara que somem contra o fundo e imprime a árvore de acessibilidade em JSON.
- `scripts/a11y_check.test.mjs`: testa o script com uma página que tem um ícone que some e outro que não.
- `scripts/voiceover_walk.mjs`: abre a página no Safari, liga o VoiceOver, executa uma sequência de comandos (`next`, `act`, `previous`, `nextHeading`, `nextLandmark`, `press:Tab`, `press:Enter`, `tabuntil:<texto>`) e imprime, em JSON, o que ele falou depois de cada um. Desliga o VoiceOver no fim. O teste dele é a execução com a pessoa ao lado.
- VoiceOver: Cmd+F5 liga e desliga no Mac, para o roteiro manual.

1. forced-colors e árvore: `node <pasta da skill>/scripts/a11y_check.mjs --url <endereço> --selector <css> --playwright <pasta do projeto em que o Playwright resolve>`. Repita `--url` e `--selector` quantas vezes precisar, e use `--out` para a pasta das capturas.
2. Teste do script: `A11Y_CHECK_PLAYWRIGHT=<pasta do projeto> node --test <pasta da skill>/scripts/a11y_check.test.mjs`.
3. Leitor de tela falado, depois da licença do Passo 4: `node <pasta da skill>/scripts/voiceover_walk.mjs --url <endereço> --commands "next,act,act,press:Tab,press:Enter" [--browser <navegador>] --guidepup <pasta em que o Guidepup resolve>`. À mão, Cmd+F5.
