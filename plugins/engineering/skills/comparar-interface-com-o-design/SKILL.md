---
name: comparar-interface-com-o-design
description: Compara a tela ou o componente que o código renderiza com o desenho, por tamanho de tela, tema, estado e rolagem, e diz o que bateu e cada diferença com os dois valores. Usada ao revisar ou abrir um pull request que muda tela, componente ou estilo. NÃO serve para escrever o código, validar acessibilidade nem decidir entre dois desenhos.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  related:
    - escrever-codigo
    - publicar-revisao-de-codigo
    - validar-acessibilidade-da-interface
    - evoluir-habilidade
---

# Comparar interface com o design

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Tokens de design` diz onde ficam os tokens do projeto e como ler o nome de cada um. Vazio, procure no sistema de estilos e nas instruções do projeto.
"Tokens de design": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

Receba o pull request ou a mudança que mexe em tela, componente ou estilo. A comparação vem antes de escrever a revisão ou de abrir o pull request.

### Passo 2

Ache o desenho.
Procure o link na descrição do pull request, na tarefa, na tarefa pai, nas tarefas irmãs e nas conversas ligadas.
Sem link, ou com o link de um desenho que não mostra a peça que muda, procure no arquivo de design inteiro, não só na página do assunto. Percorra as páginas e procure a peça pelo nome, como seta, botão de ícone, cabeçalho ou carrossel.
Se o nó citado não existe mais, use a instância do mesmo componente nessa página.
Só peça o link ao autor depois dessa busca. A pergunta diz onde você procurou e o que achou.
Achou mais de um desenho que não concordam, como duas páginas com medidas diferentes para a mesma peça: não escolha um. Diga os dois valores e pergunte qual vale.

### Passo 3

Leia o desenho pela ferramenta de design, instância por instância: desktop, celular, cada tema e cada estado.
De cada uma, anote a tipografia (família, tamanho, peso e altura de linha), as cores, os espaçamentos, o raio e a altura do botão.
Use a captura e as variáveis do nó. Se a ferramenta devolver uma pergunta que não é da comparação, como a de ligar componentes ao código, siga com a captura e as variáveis.

### Passo 4

Converta cada token do código no valor que ele resolve, lendo `Tokens de design`, antes de dizer que bate ou não. O nome do token no desenho e o do código podem ser diferentes para o mesmo tamanho.
Compare por tamanho de tela e por tema, nunca só pelo desktop. Uma diferença só no celular conta.
Quando o código segue o desenho e a tarefa diz outra coisa, o desenho vale. Diga que a tarefa está desatualizada.

### Passo 5

Num elemento interativo, compare cada estado, como hover, foco e desabilitado, em cada tema, no computador e no celular, no componente rodando. Estado sem desenho vira pergunta ao autor, e foco sem indicador visível vai para `validar-acessibilidade-da-interface`.
Num componente que rola, como um carrossel ou uma lista, meça o início e o fim da rolagem: a margem do primeiro e do último item, o alinhamento e o estado dos controles em cada ponta, no computador e no celular, arrastando quando o celular não tem controles.

### Passo 6

Diga o que bateu e cada diferença com os dois valores e a linha do código, como "no desenho 44px e no código 40px".
Sem o desenho, diga onde você procurou. Nunca escreva só que não comparou.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Revisão de tela sem o desenho

Se você revisar um pull request de tela só pelo código e pela descrição, e escrever que não comparou com o desenho, o autor entrega uma diferença de medida que a revisão devia ter achado.

1. Ache o desenho antes de escrever, como o Passo 2 manda.
2. Compare por tamanho de tela e por tema, com o valor que cada token resolve.
3. Diga o que bateu e cada diferença com os dois valores.

### Link pedido antes de procurar

Se você pedir o link do desenho ao autor sem percorrer o arquivo de design, ele responde com o que você acharia sozinho, e a revisão espera.

1. Procure nas tarefas ligadas e em cada página do arquivo, pelo nome da peça.
2. Só então pergunte, dizendo onde procurou.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### compare o botão do cabeçalho com o desenho antes de revisar

O link da tarefa abria a página da home, sem o cabeçalho. Procurei o cabeçalho nas outras páginas do arquivo e achei a instância em "Componentes".
O token `space-md` do código resolve 16px, e o desenho pede 12px no celular. No desktop, os dois dão 16px.
Respondi: "Bateu no desktop: 16px de espaço e 40px de altura. No celular, o desenho pede 12px de espaço e o código dá 16px (`Header.tsx:42`). O estado de foco não tem desenho: qual vale?"

## Casos-limite

- O pull request não muda tela, componente nem estilo: não compare.
- A ferramenta de design não abre: diga o que tentou e compare pela captura que o autor anexou, se houver, dizendo que é captura.
- O componente não roda na cópia nem no ambiente do pull request: compare o que o código declara e diga que os estados ficaram sem conferir no componente rodando.

## Pegadinhas

- A descrição do pull request e a tarefa parecem dizer a medida certa. O desenho vale mais, e o nome do token no código pode esconder outro tamanho.
- O desktop batendo parece bastar. A diferença só no celular ou só num tema também conta.
- Um quadro do desenho com outra medida parece um erro do autor. Pode ser outro estado ou outra tela: leia a linha, a coluna e o nome antes de dizer que diverge.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
