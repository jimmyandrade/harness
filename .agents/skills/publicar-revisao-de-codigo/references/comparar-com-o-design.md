# Comparar com o design

Como a revisão compara um PR que muda tela, componente ou estilo com o desenho. Vale quando `Comparar com o design em PR de interface` está em `sim`, e a comparação vem antes de escrever o texto.

## Achar o desenho

- Procure o link do desenho na descrição do PR, na tarefa e nas conversas ligadas.
- Sem link, procure no arquivo de design a página do mesmo assunto.
- Se o nó citado não existe mais, use a instância do mesmo componente nessa página.

## Ler o desenho

- Abra o desenho pela ferramenta de design e leia cada instância: desktop, celular, cada tema e cada estado.
- De cada uma, anote a tipografia (família, tamanho, peso e altura de linha), as cores, os espaçamentos, o raio e a altura do botão.
- Use a captura e as variáveis do nó. Se a ferramenta devolver uma pergunta que não é da revisão, como a de ligar componentes ao código, siga com a captura e as variáveis.

## Comparar

- Converta cada token do código no valor que ele resolve, lendo os tokens do projeto, antes de dizer que bate ou não. O nome do token no desenho e o do código podem ser diferentes para o mesmo tamanho.
- Compare por tamanho de tela e por tema, nunca só pelo desktop. Uma diferença só no celular é achado.
- Quando o código segue o desenho e a tarefa diz outra coisa, o desenho vale. Diga que a tarefa está desatualizada.

## Estados e rolagem

- Num elemento interativo, compare cada estado, como hover, foco e desabilitado, em cada tema, no computador e no celular, no componente rodando. Estado sem desenho vira pergunta ao autor, e foco sem indicador visível é achado de acessibilidade.
- Num componente que rola, como um carrossel ou uma lista, meça o início e o fim da rolagem: a margem do primeiro e do último item, o alinhamento e o estado dos controles em cada ponta, sempre no computador e no celular, arrastando quando o celular não tem controles.

## Escrever

- O texto diz o que bateu e cada diferença com os dois valores e a linha do código, como "no desenho 44px e no código 40px".
- Sem o desenho, o texto diz onde você procurou. Nunca escreva só que não comparou.
