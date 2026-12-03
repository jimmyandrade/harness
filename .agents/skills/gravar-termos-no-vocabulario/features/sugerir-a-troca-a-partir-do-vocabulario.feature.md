# Funcionalidade: Sugerir a troca a partir do vocabulário

## Regra: Antes de perguntar o que entra no lugar, a habilidade traz a sugestão

### Exemplo: Termo proibido novo sem termos relacionados

- Dado que a pessoa cadastra `que alegria` como proibido
- E o vocabulário já tem a substituição "citar o que a pessoa fez ou disse e o que isso provocou na gente"
- Quando a habilidade pergunta se a pessoa quer termos relacionados
- Então ela já traz uma sugestão tirada do vocabulário, dizendo de qual linha veio
- E só grava em `alternatives` com o sim da pessoa

### Exemplo: Nada no vocabulário que sirva

- Dado que o vocabulário não tem linha que sirva de troca
- Quando a habilidade pergunta pelos termos relacionados
- Então a lista de `alternatives` fica vazia
- E a habilidade não inventa uma sugestão

## Regra: Exemplo que passou a conter o termo proibido ganha uma troca proposta

### Exemplo: Alternativa que cita o termo recém-proibido

- Dado que `que alegria` acabou de ser gravado como proibido
- E o `audit` mostra que as alternativas `Que alegria, sério.`, `Que alegria. Sério.` e `Que alegria: sério.` da linha `—` contêm o termo
- Quando a habilidade responde
- Então ela propõe uma frase sem o termo, como "Seu áudio nos fez sorrir", com as três pontuações
- E confere a frase proposta no vocabulário antes de mostrá-la
- E não grava a troca sem o sim da pessoa
