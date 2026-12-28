# Funcionalidade: Escrever o release a partir de fatos confirmados

## Regra: Fato sem fonte vira pergunta

### Exemplo: Prêmio que nenhuma fonte traz

- Dado que a pessoa pede o release de um artista
- E que nenhuma fonte do projeto traz prêmio
- Quando o release é escrito
- Então o texto não cita prêmio
- E a resposta pergunta por prêmios em "Sem conferir"

### Exemplo: Release de música sem as respostas

- Dado que a pessoa pede o release de um single
- E que as fontes não dizem quem fez a capa nem a foto
- Quando os fatos são levantados
- Então as perguntas que faltam saem juntas, de uma vez

## Regra: Elogio só entra como citação da imprensa

### Exemplo: Elogio pedido no título

- Dado que a pessoa pede um título com "voz marcante"
- E que nenhum veículo de imprensa escreveu isso
- Quando o título é escrito
- Então o título traz um fato no lugar do elogio

### Exemplo: Elogio publicado

- Dado que uma matéria chama o artista de "ícone"
- Quando a citação entra no release
- Então ela vem entre aspas, com o nome de quem citou e a publicação
