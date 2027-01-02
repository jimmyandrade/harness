# Funcionalidade: Chamada para arrastar e texto alternativo do carrossel

## Regra: a pessoa decide a chamada em cada carrossel

### Exemplo: Parâmetro em perguntar

- Dado que `Chamada para arrastar` está em `perguntar`
- Quando a arte dos dois primeiros slides está pronta para fechar
- Então a habilidade pergunta se eles levam a chamada em vídeo, com seta ou nenhuma

### Exemplo: Chamada em vídeo

- Dado que a pessoa escolheu a chamada em vídeo
- Quando a habilidade monta o slide
- Então só uma borda do próximo slide entra pela direita e volta
- Mas a foto não sai do lugar

## Regra: todo slide tem texto alternativo aprovado

### Exemplo: Aprovação

- Dado que os textos alternativos estão escritos
- Quando a habilidade vai registrar o post
- Então ela mostra todos na conversa em texto corrido
- E grava só os que a pessoa aprovou
