---
name: registro-de-pesquisa
description: Formato do registro de uma pesquisa em formulário, respondida ou criada pela empresa, com os dados dela, as perguntas e as respostas ou o resultado.
metadata:
  version: "0.1.1"
---

## Contexto

Use este modelo para gravar ou revisar uma pesquisa no banco de pesquisas. A habilidade `registrar-pesquisa` lê este modelo quando grava a página. O dado que o banco tem como propriedade vai só na propriedade, sem repetir no corpo.

## Formato

O título é `<quem perguntou> — <nome da pesquisa e ano ou edição>`.

Na pesquisa que a empresa respondeu:

```markdown
## Dados da pesquisa

- **Tipo:** respondida
- **Quem perguntou:** <a organização, com a menção à página dela ou ao pedido que ela mandou>
- **Sobre o que é:** <a experiência ou o assunto, com a menção à página do evento, da compra ou do parceiro>
- **Formulário:** <link com o nome da pesquisa e da ferramenta>
- **Enviada em:** <data e hora>
- **Quem aprovou:** <menção à pessoa>
- **Ponto de vista:** <menção à pessoa que responde pela empresa>
- **Anonimato:** <o que o formulário promete e o que ele pediu>
- **Confirmação na tela:** <o texto que apareceu>
- **Edição da resposta:** <o link, ou que o formulário não deu link>

## Perguntas e respostas

1. **<pergunta>:** <a opção marcada ou o texto enviado, entre aspas>
```

Na pesquisa que a empresa criou:

```markdown
## Dados da pesquisa

- **Tipo:** criada
- **O que queremos saber:** <a decisão que a pesquisa apoia>
- **Quem responde:** <o público e por onde o link chega a ele>
- **Formulário:** <link de resposta e link das respostas>
- **Período:** <abertura e encerramento>
- **Situação:** <rascunho, no ar ou encerrada, com a data da conferência>

## Perguntas

1. **<pergunta como foi publicada>** (<tipo, limite e se é obrigatória>)
   - <opção>
   - Alimenta: <o campo do perfil ou a decisão que usa a resposta>

## Resultado

<total de respostas, data da leitura, o que se aprendeu e o link do registro de cada resposta>
```

## Estilo

O texto enviado e a pergunta publicada são cópias: não corrija nem melhore. Se as perguntas estão resumidas pelo tema, diga isso na página.

O dado pessoal de quem respondeu não entra: escreva "dado pessoal, enviado como a pessoa indicou e não repetido aqui". O campo sem fonte fica com "não consta", e não com uma suposição.
