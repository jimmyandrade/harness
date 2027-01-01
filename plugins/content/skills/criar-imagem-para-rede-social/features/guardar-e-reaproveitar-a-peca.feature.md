# Funcionalidade: Guardar e reaproveitar a peça

## Regra: a peça nunca fica só no computador

### Exemplo: A peça ficou pronta

- Dado que a arte e o vídeo foram gravados numa pasta local
- Quando a habilidade entrega a peça
- Então os arquivos finais estão na propriedade de mídias do registro do post
- E as outras versões e as cenas sem texto estão nas mídias de referência
- E a habilidade leu as duas propriedades de volta

### Exemplo: O post não tem registro

- Dado que a lista de posts não tem esse post
- Quando a peça fica pronta
- Então a habilidade cria o registro antes de entregar

## Regra: a peça nasce no design system

### Exemplo: O projeto tem stories de peças

- Dado que "Stories das peças de rede social" está preenchido
- Quando a habilidade monta a peça
- Então ela parte de uma peça parecida e usa os componentes que já existem
- E o texto, a cor e a mídia são controles da story

### Exemplo: O projeto não tem design system com stories

- Dado que "Stories das peças de rede social" está vazio
- Quando a habilidade monta a peça
- Então ela gera a imagem por "gerar-imagem-com-ia"
