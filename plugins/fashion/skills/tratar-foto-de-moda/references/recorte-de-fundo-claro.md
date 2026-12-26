# Recorte de fundo claro

Leia antes de tirar o fundo de uma imagem pelo script `cut_out_background.py`. Ele roda no computador, sem gastar geração nem serviço externo, e grava um PNG transparente.

## Quando usar

- Imagem de produto isolado com fundo branco ou quase branco e uniforme, como a gerada por IA, quando `Preparo local da foto` é `sim` e `Fundo do produto isolado` é `transparente`.

## Quando não usar

- Foto real com fundo irregular, como sobre um lençol, um piso ou uma parede marcada: leve à geração.
- Peça vazada, ou com um vão cercado por ela, como o de uma alça: o fundo preso dentro do contorno continua opaco.
- Foto com pessoa modelo ou manequim: o script separa só o fundo claro.

## Limites

É fundo o pixel claro (`--min-light`, menor canal acima dele), quase neutro (`--max-spread`, diferença entre os canais abaixo dele) e ligado à borda da imagem. O detalhe claro cercado pela peça fica.

Os valores padrão tiram o branco e a sombra cinza clara. Peça branca, cinza, bege, pastel ou prateada que encosta no fundo ainda pode ser comida: compare o contorno e a fração mantida (`kept_share`) com o original, e suba `--min-light` ou desça `--max-spread`. Se não der para separar, leve a foto à geração.

Peça de cor saturada, como vermelho, laranja ou amarelo, que ainda mostra aura aceita `--min-light 88 --max-spread 105`. Nunca use esses valores em peça clara.

`--shave` é quantos pixels saem do contorno, onde a peça se mistura com o fundo. `--min-border` é a fração da borda que precisa ser fundo: abaixo dela o script para, porque o fundo não é claro e uniforme.

## Revisão

Veja a borda em 100% sobre fundo escuro, pela prévia que o script grava com `--preview`: a aura clara não aparece sobre branco. Confira também se falta um pedaço da peça, e só então siga o Passo 9.
