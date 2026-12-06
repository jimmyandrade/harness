# language: pt
Funcionalidade: Analisar o perfil sem ler a decisão antes
  Como pessoa que compara a análise com a própria percepção
  Quero que a habilidade conclua a análise sem ler antes o que eu já decidi
  De forma que a análise não seja inclinada pela decisão e eu consiga bater as duas

  Cenário: Decisão registrada na oportunidade
    Dado que a oportunidade do perfil já tem uma decisão e uma nota de curadoria
    Quando a habilidade analisa o perfil
    Então ela não lê a decisão, o veredito, a nota de curadoria nem a análise anterior antes de concluir
    E usa só o posicionamento da marca e o que o perfil mostra

  Cenário: Gatilho que traz a decisão
    Dado que a pessoa responde o gatilho dizendo o que decidiu sobre a feira
    Quando a habilidade escreve as notas
    Então ela não usa a decisão para dar nem para ajustar a nota

  Cenário: Comparação depois do veredito
    Dado que a análise já está concluída
    E que a pessoa tem uma decisão registrada
    Quando a habilidade lê a decisão
    Então ela preenche a Comparação com a decisão, numa parte separada
    E diz onde a análise e a decisão coincidem, onde divergem e o que pode explicar a diferença
    E não muda uma nota para coincidir com a decisão

  Cenário: Página que já tem uma análise
    Dado que a página do perfil já tem uma análise publicada
    Quando a habilidade vai publicar a nova
    Então ela lê a análise anterior só depois de concluir a sua
