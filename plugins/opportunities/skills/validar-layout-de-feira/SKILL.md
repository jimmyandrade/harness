---
name: validar-layout-de-feira
description: Confere um layout ou mapa de feira contra a planta, as regras da organização e as baias já usadas. Usada ao revisar um layout projetado, receber o mapa ou escolher e trocar de baia. NÃO serve para projetar o layout, reservar a baia nem registrar a negociação.
metadata:
  author: jimmyandrade
  version: "0.2.0"
  related:
    - anexar-arquivo-no-notion
    - ler-conversa-no-whatsapp
    - definir-ativo-imobilizado
    - definir-negociacao
    - evoluir-habilidade
    - ler-anexo-da-conversa
    - organizar-ponto-de-contato
    - procurar-oportunidade
    - projetar-layout-de-feira
---

# Validar layout de feira

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Limiar de variação de área` é a diferença máxima de área útil entre baias, em porcentagem. `0` exige a mesma área. Vazio: use o que a pessoa disse na planta, ou pergunte.
"Limiar de variação de área": 0
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades do plugin `finance` citadas aqui só existem com ele instalado. Sem ele, pule essa parte e diga que o plugin falta. Não invente a regra dela.

### Passo 1

Ache a planta ou o mapa, legível e com a metragem, antes de pedir à pessoa. Procure, nesta ordem, na propriedade de mapa do ponto de contato da edição, que vem do mapeamento de dados do projeto, e na conversa com a organização, por `ler-conversa-no-whatsapp` e `ler-anexo-da-conversa`, e no e-mail. Peça só quando nenhuma fonte tem o mapa, dizendo onde procurou. A validação não se faz pela memória do mapa.

A mídia que o WhatsApp Web não carrega, como a imagem antiga já expirada no servidor, e a conversa que só existe em outro número, como o celular pessoal de alguém da equipe, não se pedem imagem por imagem. Peça a exportação da conversa inteira, com mídia, feita no celular que a tem. Dela saem os mapas de cada edição, e a conversa inteira vai para a linha do tempo da organização e dos pontos de contato, como `ler-conversa-no-whatsapp` manda.

O mapa achado fora da fonte de dados vai para a propriedade de mapa do ponto de contato daquela edição, por `anexar-arquivo-no-notion`, com a data em que a organização o mandou. Confira também as edições anteriores do mesmo grupo de oportunidades: a que não tem mapa recebe o da conversa daquela época, e a que não tem em fonte nenhuma entra como lacuna na resposta. O histórico de mapas é o que permite comparar baias entre edições.

Sem propriedade de mapa no mapeamento, diga a limitação e proponha a propriedade de arquivos no ponto de contato. Não guarde o mapa no corpo da página.
Diga qual dos dois casos é:

```mermaid
flowchart LR
  P{O que se confere?} -->|layout que o negócio projetou para organizar a feira| O[Passo 2]
  P -->|baia que o negócio vai ocupar como expositora| E[Passo 3]
```

### Passo 2

Num layout de organização, confira cada opção contra estes critérios e diga, por critério, se passa, com a medida que prova:

1. Mesma visibilidade: com mais de uma marca, araras, mesas e cadeiras ficam de modo que todas as baias tenham visibilidade equivalente a partir do corredor de acesso, sem destaque desproporcional a uma marca.
2. Ninguém atrás de pilastra: nenhuma expositora em área de sombra visual, atrás ou colada a uma pilastra, com linha de visão clara a partir do corredor.
3. Mesma área: cada marca recebe a mesma área total em m², mesmo com formatos diferentes, como retângulo, "L" ou trapézio, dentro do `Limiar de variação de área`.
4. Varanda: as baias e araras da varanda ficam em linha com o parapeito, num eixo visual contínuo, e usam só a arara na medida já assinalada.
5. Pronto para apresentar: expositoras numeradas, medidas e área útil de cada baia, corredores cotados com a faixa de largura, araras, mesas e cadeiras por baia com quantidade e medida, acesso e rota até os banheiros, se houver, e uma planta consolidada sem lacuna essencial.

Critério que falha volta para `projetar-layout-de-feira`, com o motivo.

### Passo 3

Como expositora, ache a feira e o ponto de contato com `procurar-oportunidade`. Junte, antes de olhar o mapa:

1. As baias já ocupadas nas edições anteriores do mesmo grupo de oportunidades, na propriedade de espaço ocupado dos pontos de contato, e o que os comentários dizem de cada uma, como pilastra, troca ou tamanho.
2. As regras da organização, no regulamento e nos comentários da negociação registrados por `definir-negociacao`, como onde a arara não pode ficar.
3. O que o negócio leva, com a medida de cada bem, por `definir-ativo-imobilizado` e pela lista de itens de `organizar-ponto-de-contato`. O kit muda de uma feira para outra: leia nas notas do grupo de oportunidades o que o negócio leva ali, antes de supor o mobiliário de outra feira.

### Passo 4

Para cada baia candidata, diga numa tabela: medida e área, se o mobiliário cabe com a frente livre para o corredor, se há pilastra ou sombra visual, a regra da organização que vale para ela, a ocupação anterior e o veredito. Baia que a organização proíbe para arara e o negócio leva arara é veto, não preferência.
Uma regra que a organização ainda vai confirmar entra como pendente, com quem deve responder. Não a dê como liberada.

### Passo 5

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Validar pela tabela de preço

Se você conferir só a tabela de valores por baia, a baia barata atrás da pilastra parece a melhor.

1. Abra o mapa e marque as pilastras antes de comparar preço.
2. Leia os comentários das edições anteriores sobre a baia.

### Mapa pedido à pessoa

Se você pedir o mapa sem procurar, a pessoa repete o que já mandou a organização e a edição fica sem o mapa no histórico.

1. Procure no ponto de contato, na conversa com a organização e no e-mail.
2. Anexe o mapa achado ao ponto de contato da edição.
3. Mídia que não carrega ou conversa noutro número: peça a exportação da conversa com mídia, não a imagem solta.
4. Peça só quando nenhuma fonte tem, dizendo onde procurou.

### Regra dita na conversa

Se você ler só o regulamento, a restrição que a organização disse na conversa, como arara proibida numa baia central, fica de fora.

1. Leia os comentários da negociação no ponto de contato.
2. Ponha a regra na tabela, com a data e quem disse.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### dá para trocar para a C5/C6 na próxima edição?

Li o mapa e os comentários do ponto de contato. A organização disse que na C5/C6 não pode haver arara, porque ela tamparia os outros expositores, e o negócio leva uma arara de 1,50 m: veto. A B9/B10 já foi recusada numa edição por ficar atrás da pilastra. A C11/C12, já usada duas vezes, comporta a arara, a mesa de 80 × 60 cm e a cadeira com a frente livre. Ficou pendente a resposta da organização sobre a partir de qual baia a arara é permitida.

## Casos-limite

- O mapa numera meias baias: some a medida de cada número antes de comparar com o que o negócio ocupou.
- A baia foi trocada no meio de uma edição: as duas contam no histórico, com o comentário da troca.
- Não há edição anterior no grupo: diga que não há histórico e siga só com o mapa e as regras.
- O mapa veio por imagem na conversa da organização: ele conta como fonte, e vai para o ponto de contato da edição.
- A imagem do mapa aparece na conversa mas não abre no WhatsApp Web: peça a exportação da conversa com mídia, que também alimenta a linha do tempo.
- A estrutura da baia já serve de balcão: não some mesa ao kit, porque ela trava o fluxo e polui o espaço.

## Pegadinhas

- O número no mapa pode ser meia baia. Duas meias baias formam a baia inteira que a tabela de preço cobra, e a área muda pela metade.
- A organização pode oferecer a baia atrás da pilastra como vaga boa. O mapa não mostra a sombra visual; o comentário da edição anterior mostra.
- A restrição de arara de uma baia costuma vir só na conversa, depois da reserva, e a própria organização pode ainda estar confirmando o limite.
- A medida da arara no cadastro pode vir como largura × altura, sem a profundidade. Sem ela, a baia que parece caber pode avançar no corredor: pergunte.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
