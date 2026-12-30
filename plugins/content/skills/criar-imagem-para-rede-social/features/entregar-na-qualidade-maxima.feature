# language: pt
Funcionalidade: Entregar a imagem na qualidade máxima
  Como pessoa que publica as peças da marca pelo celular
  Quero receber o arquivo sem perda, no tamanho que a rede usa
  De forma que a única compressão seja a da própria rede

  Cenário: A pessoa publica à mão pelo aplicativo
    Dado que a peça é uma imagem para Stories
    Quando a habilidade grava o arquivo final
    Então ele é um PNG de 8 bits, em sRGB, sem transparência
    E tem 1080 x 1920 pixels

  Cenário: A peça é publicada pela API
    Dado que a API da rede só aceita JPEG
    Quando a habilidade grava o arquivo final
    Então ele é um JPEG na qualidade mais alta que cabe no limite de tamanho da API
    E a habilidade diz por que não é PNG

  Cenário: A peça precisa de um ajuste
    Dado que a peça já foi gravada
    Quando a habilidade muda um detalhe
    Então ela parte da montagem original
    E não abre nem grava de novo um JPEG já comprimido

  Cenário: Os aparelhos de quem publica estão nos parâmetros
    Dado que "Aparelhos de publicação" traz dois modelos
    Quando a habilidade confere a peça
    Então ela busca a resolução da tela de cada um na página do fabricante
    E confere a leitura do texto na largura de cada tela

  Cenário: O arquivo vai para o celular
    Quando a habilidade entrega o arquivo
    Então ela indica um envio que não recomprime
