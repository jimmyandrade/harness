# Funcionalidade: Preencher o cronograma no cadastro da edição

## Regra: O cadastro termina com o cronograma preenchido

### Exemplo: Edição nova sem participação

- Dado que a edição não existe, a agenda está ocupada e o negócio não vai participar
- E que o comunicado traz datas de inscrição, de resultado e do evento
- Quando a pessoa pede para cadastrar a oportunidade
- Então a habilidade grava a edição e segue definir-cronograma na mesma resposta
- E a resposta mostra as etapas gravadas e os marcos que a fonte não datou

### Exemplo: Edição que já existe

- Dado que a edição já existe e o cronograma dela está vazio
- Quando a pessoa pede para cadastrar a mesma edição com o comunicado
- Então a habilidade não cria outra edição
- E completa o cronograma da edição por definir-cronograma
