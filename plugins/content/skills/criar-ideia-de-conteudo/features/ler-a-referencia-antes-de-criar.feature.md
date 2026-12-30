# Funcionalidade: Ler a referência antes de criar a ideia

## Regra: O link sozinho não vira uma ideia sem conteúdo

### Exemplo: A pessoa manda só o link de um post

- Dado que a pessoa mandou o link de um post como inspiração
- E que o post abre
- Quando a habilidade registra a ideia
- Então o título diz a ideia, e não o código do post
- E a descrição separa o que é do post original do que é a ideia para o negócio

### Exemplo: O post não abre

- Dado que a pessoa mandou o link de um post como inspiração
- E que nenhum navegador da sessão consegue abrir o post
- Quando a habilidade registra a ideia
- Então a descrição diz que a referência não foi lida
- E a resposta pede uma captura ou uma frase sobre ela

## Regra: O parâmetro de rastreio não separa duas referências

### Exemplo: O mesmo post com outro link

- Dado que uma ideia já guarda o link de um post com um parâmetro de rastreio
- Quando a pessoa manda o link do mesmo post com outro parâmetro de rastreio
- Então a habilidade mostra a ideia que já existe
- E não cria outra página
