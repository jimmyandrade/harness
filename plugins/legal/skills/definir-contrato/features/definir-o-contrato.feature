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

  Cenário: Preencher os dados das partes pelo cadastro
    Dado que a contratante tem cadastro com CNPJ, sede e pessoas signatárias
    Quando a habilidade elabora a minuta
    Então ela preenche os dados pelo cadastro sem perguntá-los
    E relê o corpo inteiro depois de gravar

  Cenário: Ligar a pessoa, as peças e o look pela relação
    Dado que o banco de contratos tem as relações das pessoas, das peças e dos looks
    Quando a habilidade guarda um termo de autorização de imagem
    Então as três propriedades são preenchidas
    E o vínculo não fica só nas observações do corpo

  Cenário: Pedir à pessoa os dados que o cadastro não tem
    Dado que faltam o nome civil e os dados da pessoa autorizante
    Quando a habilidade prepara o pedido
    Então ela rascunha a mensagem pelo canal que já existe
    E não envia sem o sim da pessoa

  Cenário: Revisão jurídica da minuta
    Dado que a minuta ainda não foi revisada
    Quando a habilidade chega ao fim da elaboração
    Então ela delega a revisão ao agente de revisão jurídica
    E a minuta não sai para assinatura sem essa revisão

  Cenário: Autoria da obra
    Dado que o termo autoriza o uso de fotos feitas por uma pessoa física
    Quando a habilidade elabora a minuta
    Então ela confirma quem é a autora das fotos
    E exige a licença escrita da autora antes do termo com a outra parte
