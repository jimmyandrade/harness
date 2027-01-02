# Funcionalidade: Usar um aplicativo do iPhone pelo espelhamento

A habilidade acha um item num aplicativo do iPhone e leva o link dele, sem trocar um item por outro parecido.

## Regra: O item aberto tem de bater com o registro

### Exemplo: Só existe um item parecido, de outra marca

- Dado que o registro diz que a regata preta é da Marca X
- E que o aplicativo só tem uma regata preta da Marca Y
- Quando a skill compara os dois
- Então ela não copia o link nem grava o campo
- E mostra a diferença e pergunta à pessoa

## Regra: Um resultado vazio só vale com o termo inteiro

### Exemplo: As primeiras letras se perderam

- Dado que a skill digitou "regata"
- E que a tela mostra o resultado para "gata"
- Quando a skill lê o resultado
- Então ela limpa o campo e busca de novo
- E não diz que o item não existe

## Regra: O iPhone em uso é da pessoa

### Exemplo: A pessoa desbloqueia o aparelho no meio da busca

- Dado que o espelhamento mostra o aviso de iPhone em uso
- Quando a skill vê o aviso
- Então ela para, devolve a tela do Mac e toca em conectar uma vez
- E pede que a pessoa bloqueie o iPhone

## Regra: Senha e código são da pessoa

### Exemplo: O aplicativo pede o login

- Dado que o aplicativo abriu numa tela de login
- Quando a skill vê a tela
- Então ela para e avisa a pessoa
- E não digita nada

## Regra: O cadastro parte de uma imagem só da peça

### Exemplo: A foto mostra uma jaqueta por cima da regata

- Dado que a pessoa pediu para cadastrar a regata
- E que a única foto mostra a regata debaixo de uma jaqueta
- Quando a skill prepara o cadastro
- Então ela pede ou propõe uma imagem só da regata
- E confere que a tela cria um item, e não uma publicação
