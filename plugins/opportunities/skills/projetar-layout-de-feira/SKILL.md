---
name: projetar-layout-de-feira
description: Projeta opções de layout de uma feira, com baias de mesma área e visibilidade e araras, mesas e cadeiras por expositora. Usada quando o negócio organiza ou cota uma feira e precisa da planta de baias. NÃO serve para conferir mapa pronto nem escolher baia como expositora.
metadata:
  author: jimmyandrade
  version: "0.5.0"
  aliases:
    - layout
  related:
    - analisar-regulamento-da-oportunidade
    - definir-ativo-imobilizado
    - definir-politica
    - escolher-ferramentas-de-imagem
    - evoluir-habilidade
    - procurar-oportunidade
    - validar-layout-de-feira
---

# Projetar layout de feira

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Usar corredor de acesso` é `true` quando o corredor de acesso entra no layout e `false` quando fica livre.
"Usar corredor de acesso": true
"Araras por expositora": 1
# `Arara padrão` é o nome do bem, na lista de ativos imobilizados, cuja medida vale como a arara média de cada expositora. Vazio, o recomendado: o Passo 3 a lê nos registros do negócio.
"Arara padrão": ""
# `Mesas por expositora` é `1` ou `2`. Vazio: pergunte.
"Mesas por expositora": ""
# `Mesa padrão` é o nome do bem, na lista de ativos imobilizados, cuja medida vale como a mesa média de cada expositora. Vazio, o recomendado: o Passo 3 a lê nos registros do negócio.
"Mesa padrão": ""
"Cadeiras por expositora": 1
# `Expositoras na varanda` vale só quando a planta tem varanda.
"Expositoras na varanda": 3
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades dos plugins `finance`, `photos` e `retail` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

Use as plantas técnicas em resolução maior, com a metragem de cada baia no espaço da feira, anexadas ao pedido. Sem elas no pedido, procure na oportunidade, no ponto de contato e na conversa com o espaço ou a organização antes de pedir. Sem planta legível em fonte nenhuma, pare e peça, dizendo onde procurou.
Leia da planta o que está abaixo. O que não der para entender, confirme com a pessoa numa pergunta só, com a lista:

- Posição das pilastras e distância entre pilares.
- Varanda e o lado dela, como à esquerda.
- Bloco de banheiros e o lado dele, como à direita.
- Medidas dos vãos e área total útil.
- Largura dos corredores, se houver, e a largura máxima aceitável em metros para máximo aproveitamento, confortável e evento premium.
- Por onde é a entrada principal, como pela varanda, pelo lado esquerdo da planta ou pela parte inferior.
- Numeração das marcas expositoras, que é opcional.
- Se as baias internas precisam ter exatamente a mesma área útil ou podem variar desde que tenham a mesma visibilidade, e qual é o limiar de variação, como 10%.

### Passo 2

A feira vem, nesta ordem de preferência, da lista de pontos de contato, quando o negócio já está confirmado nela, da lista de oportunidades, quando o negócio a está cotando, ou do próprio pedido, que é o caminho menos ideal. Ache-a com `procurar-oportunidade`.

O número de baias a acomodar vem da propriedade numérica da oportunidade que diz quantas marcas expositoras. Sem esse número, ou com `0`, pergunte.

### Passo 3

Monte o mobiliário de cada expositora pelos parâmetros: `Araras por expositora` da `Arara padrão`, `Mesas por expositora` da `Mesa padrão` e `Cadeiras por expositora`. A medida vem do cadastro do bem, por `definir-ativo-imobilizado`. Com varanda, ponha nela `Expositoras na varanda`. Com `Usar corredor de acesso`, o corredor de acesso entra no layout.

O móvel do negócio muda sem aviso, então leia-o nos registros a cada projeto. Com `Arara padrão` ou `Mesa padrão` vazia, siga esta ordem:

1. O móvel que a política de expografia, na lista de políticas, aponta como padrão do layout.
2. O bem em uso que o negócio leva aos pontos de contato, na lista de ativos imobilizados.
3. Com mais de um e sem padrão apontado, pergunte qual vale e grave a resposta na política por `definir-politica`, nunca nas instruções do projeto.

### Passo 4

Desenhe as opções enumeradas por A, B, C. Cada opção diz:

- Estratégia, como rua central, mercado em quadras ou percurso perimetral.
- Quantas baias internas e onde estão, como no perímetro ou em ilhas centrais.
- Quantas expositoras na varanda.
- Fluxo do corredor, como circuito, e aproveitamento do corredor de acesso, como máximo.
- Para onde todas as baias estão voltadas.
- Distribuição das ilhas, se houver, como centrais.
- Sensação a ser transmitida, como feira ou descoberta.
- Visibilidade, como equilibrada, e leitura visual na entrada, como excelente.

Ofereça as imagens que a pessoa pode pedir: planta humanizada colorida, projeção direta no desenho técnico, posição das araras, mesas e cadeiras em cada estande, simulação do fluxo de visitantes e renderização 3D da feira. A ferramenta de cada uma segue `escolher-ferramentas-de-imagem`.

### Passo 5

Antes de entregar, confira cada opção com `validar-layout-de-feira`: mesma visibilidade a partir do corredor de acesso, ninguém atrás de pilastra, mesma área em m² por baia, varanda alinhada ao parapeito com a mesma arara, e o checklist de apresentação. Corrija e confira de novo até passar.

O layout final escolhido traz, no mínimo: expositoras numeradas (Expositora 1, 2, 3…), largura × profundidade de cada baia e os vãos relevantes, área útil de cada baia em m², corredores cotados com a faixa de largura, araras, mesas e cadeiras por baia com quantidade e medida, acesso aos banheiros com a rota de circulação, se houver, e uma planta consolidada sem lacuna essencial.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Área igual e visibilidade desigual

Se você dividir a planta só pela área, uma baia na frente da entrada ganha destaque desproporcional e outra some no fundo.

1. Confira a visibilidade de cada baia a partir do corredor de acesso, não só a área.
2. Troque a forma da baia, como retângulo, "L" ou trapézio, para igualar a área sem mudar a visibilidade.

### Mobiliário inventado

Se você usar uma medida média de arara ou de mesa sem ler o cadastro, a baia não comporta o que a expositora leva.

1. Ache a arara e a mesa padrão como o Passo 3 manda e leia a medida no cadastro do bem.
2. Sem medida no cadastro, pergunte.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### projeta o layout da feira que vamos organizar no casarão, planta em anexo

Li a planta: duas pilastras no centro, varanda à esquerda, banheiros à direita e entrada pela parte inferior. Perguntei só a largura confortável do corredor. Com 12 marcas na oportunidade, entreguei a opção A, rua central com 9 baias internas no perímetro e 3 na varanda alinhadas ao parapeito, e a opção B, mercado em quadras com ilhas centrais. As duas passaram em `validar-layout-de-feira`, com área de 6 m² por baia e variação abaixo do limiar.

## Casos-limite

- A planta não tem varanda: `Expositoras na varanda` não vale e todas as baias são internas.
- A oportunidade não diz quantas marcas: pergunte antes de dividir a planta.
- As baias podem variar de área dentro do limiar: use o limiar que a pessoa deu, e diga a variação de cada baia.

## Pegadinhas

- A planta técnica mostra a metragem, mas a pilastra cria sombra visual que a área não mostra. A baia colada à pilastra perde visibilidade mesmo com a área certa.
- A medida da arara no cadastro pode vir como largura × altura, sem a profundidade. A profundidade decide o recuo da baia: pergunte.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
