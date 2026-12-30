# Funcionalidade: Completar a ideia que tem só o link

## Regra: A ideia vazia é completada na mesma página

### Exemplo: A pessoa aceita completar

- Dado que uma ideia tem o código do post no título e a descrição vazia
- E que a pessoa aceitou completá-la
- Quando a habilidade lê a referência
- Então ela escreve o título e a descrição nessa página
- E o link, a data da captura e o status continuam como estavam

## Regra: O post já escrito sobre o assunto aparece na ideia

### Exemplo: A lista de posts já tem o assunto

- Dado que a lista de posts tem um rascunho sobre o mesmo assunto
- Quando a habilidade registra a ideia
- Então a descrição cita o post e diz em que a ideia é diferente
- E o post continua como está
