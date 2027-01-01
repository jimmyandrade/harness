---
name: revisao-de-foto-de-moda
description: Conferência de fidelidade de uma foto de moda gerada ou tratada e o que registrar depois da avaliação humana.
metadata:
  version: "0.2.1"
---

## Contexto

Use este modelo ao revisar e registrar uma foto de moda. A `gerar-foto-de-moda` e a `tratar-foto-de-moda` o citam, para a conferência e o registro serem os mesmos.

## Formato

```markdown
- [ ] Sem resíduo de manequim, sombra interna, massa preta, halo, recorte duro, parte fantasma ou preenchimento artificial, em gola, decote, cava, manga, barra e vazados.
- [ ] Nenhum acabamento, bolso, botão, zíper, costura ou etiqueta inventado.
- [ ] Zíper, puxador, botões e demais aviamentos intactos.
- [ ] Cada ponto de reforço, como canto de bolso e passante, tem o que a peça tem: travete em linha ou rebite de metal, conferido no recorte ampliado.
- [ ] Amarrotado da foto suavizado, com lavagem, desgaste e textura da peça mantidos.
- [ ] O lado da assimetria é o da referência, sem espelhar nem inverter.
- [ ] A contagem de botões, bolsos e aplicações é a da referência, e a posição e o tamanho relativo de cada aplicação, como um bordado no ombro, batem com ela, comparados em tamanho real.
- [ ] Cós, fechamento, quadril, pernas, barras e eixo estão alinhados, sem aparência de recorte amador.
- [ ] A pessoa modelo parece a mesma, comparada com a referência, e traz as características descritas.
```

## Estilo

Revise visualmente antes de salvar como aprovada, com a silhueta no tamanho de publicação e em miniatura. Fidelidade do produto e qualidade da apresentação são avaliadas à parte.

Tecido manchado, estampado ou desfiado é reinterpretado pela geração, que simplifica o padrão e o desfiado. Registre isso nas observações de fidelidade e nunca aprove sem a comparação humana, em tamanho real, com as fotos de referência.

Corrigir um erro não pode apagar outro detalhe: escreva o novo pedido de geração equilibrando o que corrigir com o que deve ficar intacto. Reprove, regenere e registre cada falha. A imagem não avança para aprovada se uma correção criou outro erro.

O registro da foto, o status e o histórico seguem `cadastrar-foto-de-moda`. Uma foto gerada entra na lista das fotos tratadas com status `Precisa revisar`, o tipo e o ângulo, a peça, a ligação às duas mídias brutas usadas como referência, a combinação de modelo e stack que a gerou, uma só por foto, e as observações de fidelidade, que listam o que comparar. Proponha o texto alternativo e só o grave com o sim da pessoa.

O texto nomeia cada peça visível com o nome e o material do registro e, com pessoa modelo, descreve as características autorizadas, como `escrever-texto-alternativo-da-foto`, do plugin `photos`, manda. Peça ou característica sem fonte vira pergunta.

Na foto aprovada, registre quantas rodadas de feedback ela precisou até a aprovação, em `Feedbacks até a aprovação`, contando cada pedido de ajuste depois da primeira geração, e zero se a primeira foi a aprovada. O número entra nas estatísticas de qual modelo acerta com menos feedback.

Sem o parâmetro, procure no banco das fotos a propriedade equivalente. Sem ela, pergunte se pode criar a propriedade e crie só com o sim da pessoa. Se ela disser que não, ofereça o comentário da foto como alternativa.

A foto fica `Precisa revisar` até a aprovação explícita da pessoa, e vira `Reprovada` quando a pessoa a recusa ou escolhe outra versão. Sem a propriedade da combinação no registro, diga a limitação e recomende o campo, sem criar propriedade.

Depois da avaliação humana, registre a avaliação como comentário datado na página do produto, na página de cada foto e nas mídias brutas de referência, e as características da peça como comentário do produto.

A avaliação cobre cada geração, a escolhida e as outras: a ferramenta, o resumo do pedido, o feedback da pessoa e o motivo da escolha ou da recusa. Uma geração não escolhida também é uma foto da lista, com o status `Reprovada` e ligada à combinação que a gerou, e o comentário a resume. Nunca apague a linha de uma foto reprovada: ela é o denominador da taxa de aprovação, e para liberar espaço se apaga só o arquivo da imagem. As observações de fidelidade guardam só o estado atual da foto escolhida.

O que a avaliação ensina volta ao sistema. A falha que uma ferramenta repete e vale para qualquer peça segue `evoluir-habilidade`, e o que muda o padrão visual da marca é proposto à pessoa para o design system do projeto, que a habilidade não edita sozinha. Sem o plugin `skill-authoring`, diga à pessoa a falha que se repete.

Fora o caso acima, nunca crie propriedade nova: se faltar no produto um campo de guia de fotografia, diga a limitação e recomende o campo. Aqui, uma imagem com falha de fidelidade fica `Precisa revisar`, e uma que a ferramenta só consegue recortar sem deformar a peça fica `Precisa gerar`.

Todo registro de foto que a resposta citar leva o link da página, como `escrever-link`, do plugin `voice`, manda.
