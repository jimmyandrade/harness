# language: pt
Funcionalidade: Definir o contrato com as partes confirmadas
  Como pessoa que cuida dos contratos
  Quero as partes e o ponto de contato confirmados
  De forma que a minuta não saia para a pessoa ou a empresa errada

  Cenário: Confirmar contratante e contratada antes da minuta
    Dado que há um pedido para elaborar uma minuta sem as partes confirmadas
    Quando a habilidade é executada
    Então ela pergunta "Quem é a contratante?" e "Quem é a contratada?" com opções do contexto
    E a minuta criada leva a observação de que depende da confirmação

  Cenário: Inferir a contratante pelo pagamento da inscrição
    Dado que há uma empresa contratada num contexto de feira
    E que há um pagamento na categoria de custo da inscrição
    Quando a habilidade consulta os custos
    Então ela escreve a contratante provável como hipótese
    E pede a confirmação antes de fechar a minuta

  Cenário: Empresa sem cadastro
    Dado que há uma contratante que não está na lista de empresas
    Quando a habilidade confere as partes
    Então ela sinaliza o cadastro e não escolhe uma empresa genérica

  Cenário: Ligar o contrato ao ponto de contato
    Dado que há um contrato com o vínculo explícito no corpo
    Quando a habilidade atualiza o contrato
    Então a propriedade do ponto de contato é preenchida
    E só a linha que repete o vínculo sai do corpo
    E as informações contratuais e o arquivo anexado ficam
