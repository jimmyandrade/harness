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
    Quando o agente propõe o texto alternativo e as observações de fidelidade
    Então os dois descrevem essas características
    E uma característica sem fonte vira pergunta
