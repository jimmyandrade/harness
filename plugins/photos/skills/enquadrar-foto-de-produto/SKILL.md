---
name: enquadrar-foto-de-produto
description: Põe a foto aprovada de um produto no formato de cada canal de venda, com a peça inteira e sem IA. Usada quando a miniatura ou a prévia do link corta o produto, ou antes de enviar a foto a um canal. NÃO serve para gerar, tratar nem recortar o fundo.
compatibility: Precisa de Python 3 e, para o script, de um macOS com swiftc.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  related:
    - publicar-produto-fisico
    - tratar-foto-de-moda
    - auditar-publicacao-do-produto
    - anexar-arquivo
    - recortar-fundo-de-imagem
    - evoluir-habilidade
---

# Enquadrar foto de produto

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Formato da foto no canal` é a proporção, largura:altura, de toda foto de produto enviada a um canal, para a miniatura quadrada não cortar a peça.
"Formato da foto no canal": "1:1"
# `Margem da foto no canal` é a parte de cada lado que fica vazia em volta da peça.
"Margem da foto no canal": "0.05"
# `Formato da prévia do link` é o tamanho, largura:altura em pixels, da imagem que a página do produto oferece a quem compartilha o link.
"Formato da prévia do link": "1200:630"
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades dos plugins `fashion` e `retail` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

Parta da foto aprovada do produto, lida onde o canal a busca. Proporção, tamanho e posição nunca pedem geração nem outra ferramenta de IA.

Reenquadre pelo script, com o `Formato da foto no canal` e a `Margem da foto no canal`. Ele mantém a peça inteira, não a amplia e não muda o original. A versão reenquadrada é a mesma foto aprovada: grave-a ligada a ela no registro de fotos.

Com `method` em `whole`, a foto tem cena atrás e vira um retângulo na miniatura: tire o fundo por `recortar-fundo-de-imagem`, enquadre o recorte e mostre o resultado antes de usar.

### Passo 2

O formato da foto serve a mais de um quadro. Antes de trocar, meça a proporção do card que lista o produto na loja e veja se ele preenche o espaço cortando a foto. Se cortar, diga quais produtos perdem parte da peça e proponha o card na proporção da foto. Mudar o tema pede o sim da pessoa.

O quadro cheio pela maior medida não guarda o tamanho real: um short curto fica da altura de uma bermuda. Diga isso ao mostrar peças de tamanhos diferentes lado a lado.

Mostre o antes e o depois numa imagem só, com o nome de cada produto. O antes é o corte que o canal faz, e não o arquivo inteiro.

### Passo 3

Trocar foto que está no ar pede o sim da pessoa, com o nome de cada produto. Antes de trocar, guarde as originais numa pasta que não se apaga sozinha: a loja não guarda a versão anterior.

Troque o conteúdo no mesmo arquivo do canal, para o endereço e a posição da foto não mudarem, e siga `publicar-produto-fisico` no resto.

### Passo 4

A prévia do link é outro formato. A página do produto oferece a imagem no `Formato da prévia do link`, com a peça inteira e as laterais em branco.

Num tema de loja virtual, o próprio CDN completa as laterais, sem arquivo novo: o endereço da imagem do produto recebe a largura, a altura e a cor de preenchimento, e as propriedades de largura e altura da prévia recebem os mesmos números. Publicar o tema pede o sim da pessoa.

### Passo 5

Confira no ar: a miniatura de cada canal, o tamanho da foto na loja e o da imagem da prévia. Diga o que não conferiu.

Depois de trocar a foto ou a prévia, mande a Meta ler o link de novo no Depurador de Compartilhamento, pelo script, um produto por vez, e confira na tela que a prévia mostra a peça inteira. Ele pede o login da pessoa: sem a sessão, peça que ela entre, com o endereço do depurador. O aviso de `fb:app_id` ausente não muda a prévia.

Num canal que copia a foto da loja, confira a cópia no painel de vendedor do canal: o aplicativo de quem compra pode mostrar a antiga depois de o painel já ter a nova. Diga qual dos dois conferiu.

A prévia de um link já enviado fica guardada em quem a recebeu.

### Passo 6

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Foto gerada de novo por causa da proporção

Se você mandar a foto aprovada a uma ferramenta de IA para mudar o formato, gasta token e ela volta diferente, sem a aprovação.

1. Reenquadre a foto aprovada pelo script.
2. Gere só quando a peça na foto estiver errada, por `tratar-foto-de-moda`.

### Prévia cortada com a miniatura certa

Se você conferir só a miniatura, a foto quadrada ainda perde o alto e o pé no quadro largo do link.

1. Leia o tamanho da imagem que a página oferece na prévia.
2. Aplique o Passo 4.

### Card da loja cortando a foto nova

Se você conferir o arquivo e não a página que lista os produtos, o card mais estreito que a foto corta as laterais das peças largas.

1. Compare a largura da peça no quadro com a parte que o card mostra.
2. Aplique o Passo 2 antes de trocar a foto.

### Link nunca compartilhado

Se você ler só a primeira tela do depurador, ela diz que o endereço nunca foi compartilhado e não mostra prévia.

1. Rode `scrape`, que busca as informações novas.
2. Depois que a página recarregar, rode `read` e olhe a prévia.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a miniatura da jaqueta está cortando a gola

Reenquadrei a foto aprovada em 1:1 pelo script, mostrei o antes e o depois, guardei a original e, com o sim, troquei a foto na loja. Conferi o tamanho no ar e a miniatura no painel do outro canal, e disse que o aplicativo ainda podia mostrar a antiga.

## Casos-limite

- Sem macOS ou sem `swiftc`: diga que o script não roda aqui e não mande a foto a uma ferramenta de IA.
- Foto com pessoa e cenário: o recorte mantém a pessoa e a peça. Mostre antes de usar.
- A auditoria achou a foto cortada: siga do Passo 1, e a auditoria fica com `auditar-publicacao-do-produto`.

## Pegadinhas

- A foto inteira no arquivo parece inteira na loja. O card pode ter outra proporção e cortar as laterais.
- A foto em retrato parece boa na página do produto. A miniatura quadrada do canal corta a gola e a barra.
- A foto quadrada parece resolver o link. A prévia é um quadro largo e corta quase metade dela.
- O aplicativo cortando a foto parece dizer que a troca não chegou ao canal. O painel de vendedor pode já ter a foto nova.

## Scripts disponíveis

- `.agents/scripts/frame-product-photo/frame_product_photo.py`: desenha a foto no formato pedido, com a peça inteira, e imprime o método em JSON.

1. `python3 -I .agents/scripts/frame-product-photo/frame_product_photo.py "<foto>" --ratio 1:1 --margin 0.05 --out "<nova.png>"`.
2. Várias fotos: `--out-dir "<pasta>"`. O antes e depois sai de `.agents/scripts/contact-sheet/contact_sheet.py`.
3. `scripts/meta_debugger.js`: rode o arquivo na página `https://developers.facebook.com/tools/debug/?q=<endereço codificado>`, chame `metaDebugger.scrape()`, espere a página recarregar, rode o arquivo de novo e chame `metaDebugger.read()`.
