# language: pt
Funcionalidade: Descrever as peças e a pessoa modelo pelo registro
  Como pessoa que publica fotos com modelo
  Quero o texto alternativo com o material e as características que o cadastro confirma
  De forma que a foto não afirme o que a imagem só sugere

  Cenário: Peça de outro produto da marca aparece por baixo
    Dado que há uma foto com pessoa modelo vestindo duas peças de produtos da marca
    E o registro identifica as duas, com o material de cada uma
    Quando o agente propõe o texto alternativo
    Então o texto nomeia as duas peças com o material do registro
    E não deduz o material só da imagem

  Cenário: Peça visível sem registro
    Dado que há uma foto com uma peça que o registro não identifica
    Quando o agente prepara o texto alternativo
    Então ele pergunta qual é a peça antes de gravar

  Cenário: Características da pessoa modelo
    Dado que o cadastro da pessoa mostra cabelo, barba e acessórios autorizados
    Quando o agente propõe o texto alternativo
    Então o texto descreve essas características
    E uma característica sem fonte vira pergunta

  Cenário: Foto de post com ponto de vista
    Dado que a foto de um post mostra a pessoa encarando o objeto da piada
    Quando o agente escreve o texto alternativo
    Então o texto põe quem lê no lugar do objeto
    E cita o produto com o nome e a cor do cadastro

  Cenário: Texto mostrado inteiro antes do sim
    Dado que há fotos sem texto alternativo
    Quando o agente propõe os textos
    Então cada texto aparece inteiro na resposta, com o link do registro
    E nenhum é gravado antes do sim

  Cenário: Marca escrita em maiúsculas na etiqueta
    Dado que a foto mostra uma etiqueta com o nome da marca todo em maiúsculas
    E o cadastro escreve a marca com outra caixa
    Quando o agente escreve o texto alternativo
    Então o texto traz a marca com a grafia do cadastro
    E diz que ela aparece em letras maiúsculas

  Cenário: Lado da peça e posição da câmera no mesmo texto
    Dado que a foto mostra a frente de uma peça aberta, vista de cima
    Quando o agente escreve o texto alternativo
    Então o lado da peça aparece como substantivo, como "frente da"
    E a posição da câmera aparece à parte
    E o texto não diz "de cima, de frente"

  Cenário: Problema apontado em várias imagens
    Dado que o agente achou diferença entre o texto e a imagem em mais de um registro
    Quando ele conta os problemas à pessoa
    Então a resposta leva uma cartela numerada das imagens
    E ao lado de cada imagem aparecem o nome do registro, o status da imagem, o que precisa de ajuste, o texto de hoje e a sugestão
    E nenhuma sugestão foi gravada antes do sim

  Cenário: Imagem gerada com a forma da peça diferente da original
    Dado que uma imagem gerada ainda não foi aprovada
    E a gola da peça na imagem é diferente da gola na mídia original
    Quando o agente sugere o texto alternativo
    Então ele mostra a imagem ao lado da original e diz que a imagem está errada
    E o texto não descreve a gola errada
