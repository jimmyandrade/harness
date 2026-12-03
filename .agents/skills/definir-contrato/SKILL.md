---
name: definir-contrato
description: Use essa habilidade sempre que for elaborar, cadastrar, revisar ou atualizar um contrato ou termo, como cessão de espaço, participação em feira, parceria com influenciadora ou autorização de uso de imagem, mesmo sem dizer contrato. NÃO use para lançar o pagamento, cadastrar a empresa ou a pessoa, nem para o parecer jurídico.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.1.0"
  aliases:
    - contratos
  related:
    - definir-empresa
    - definir-pessoa
    - criar-ponto-de-contato
    - procurar-oportunidade
    - cadastrar-foto-de-moda
    - evoluir-habilidade
---

# Definir contrato

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Lista de contratos` é a fonte da verdade dos contratos. `Propriedade de situação do contrato` guarda o estágio, do rascunho à assinatura. `Propriedade do ponto de contato` é a relação com o ponto de contato.
"Lista de contratos": ""
"Propriedade de situação do contrato": ""
"Propriedade do ponto de contato": ""
# `Lista de pontos de contato` é a feira ou o evento a que o contrato se liga. `Lista de pessoas`, `Lista de empresas` e `Lista de oportunidades` são as fontes de quem assina e de quem contrata.
"Lista de pontos de contato": ""
"Lista de pessoas": ""
"Lista de empresas": ""
"Lista de oportunidades": ""
# `Categoria de custo da inscrição` é a categoria dos pagamentos de taxa de inscrição em feira, usada como evidência de quem contrata.
"Categoria de custo da inscrição": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

### Passo 1

A lista de contratos é a fonte da verdade. Busque nela antes de criar e atualize o registro que existe. Sem a lista ou sem a propriedade de situação, pare e peça. Crie a propriedade de situação só se a pessoa pedir, e a skill não escreve um nome padrão para ela.

A minuta nasce na lista no primeiro rascunho, com a situação de rascunho, e nunca só num arquivo local. O texto cabe ao jurídico, e esta habilidade guarda o contrato e confere as partes.

### Passo 2

Antes de elaborar ou alterar uma minuta, confirme quem é a contratante e quem é a contratada. Não assuma os papéis pelo nome do arquivo, pelo título nem por quem pediu o documento.

Identifique a relação, que muda as cláusulas:
- a empresa contrata uma influenciadora;
- a feira contrata uma influenciadora;
- a empresa é contratada pela feira para contatar influenciadoras;
- a feira contrata a empresa para participar;
- a empresa firma a participação na feira.

Pergunte "Quem é a contratante?" e "Quem é a contratada?" e sugira as opções que o contexto mostra, como a empresa, a feira, a organizadora, o local e a pessoa.

### Passo 3

Antes de perguntar, consulte os pagamentos e custos ligados ao ponto de contato: beneficiário, Pix, CNPJ, e-mail, empresa e local. Quando a empresa é a contratada num contexto de feira, o pagamento da `Categoria de custo da inscrição` é evidência da contratante provável: empresa formal, organizadora, local, hub, MEI ou pessoa jurídica.

A inferência é hipótese. Escreva "Pelo pagamento da taxa de inscrição, a contratante provável é [empresa]" e peça a confirmação antes de fechar a minuta, a assinatura ou o cadastro. Registro incompleto, ambíguo ou só de pessoa física não vira certeza.

### Passo 4

A lista de empresas é a fonte da verdade de quem contrata: nome, CNPJ ou Pix, e-mails, telefone, endereço, tipo e observações. Empresa sem cadastro, sinalize e siga `definir-empresa`. Nunca escolha uma empresa genérica no lugar. A pessoa física segue a lista de pessoas e `definir-pessoa`.

### Passo 5

A minuta traz as partes, o objeto, as obrigações, a contrapartida, o uso de imagem, os prazos e as assinaturas, coerentes com a relação confirmada. A minuta criada sem a confirmação das partes leva a observação de que depende dela, e a pessoa confirma antes de a minuta seguir.

### Passo 6

Preencha a propriedade do ponto de contato com o registro da lista de pontos de contato, pela relação estruturada, que vale mais que o texto do corpo. Ponto inexistente ou ambíguo: sinalize e não escolha.

Num contrato já guardado com o vínculo explícito, atualize a propriedade e tire do corpo só a linha que repete esse vínculo. Preserve o resto: informações contratuais, evidências, contexto operacional, arquivo anexado, validação, partes, valores, prazos e dados adicionais da mesma seção.

### Passo 7

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Papéis assumidos

Se você elaborar a minuta sem confirmar quem contrata, a minuta inverte as obrigações e a pessoa descobre só na assinatura.

1. Pergunte quem é a contratante e quem é a contratada, com as opções do contexto.
2. Marque a minuta como dependente da confirmação enquanto ela não vier.

### Inferência tratada como certeza

Se você fechar a contratante pelo pagamento da inscrição sem confirmar, a minuta sai para a empresa errada.

1. Escreva a inferência como hipótese, com a evidência.
2. Peça a confirmação antes de fechar.

### Contrato só em arquivo

Se você deixar a minuta num arquivo local, o contrato não aparece na lista e o próximo turno o recria.

1. Grave na lista de contratos no primeiro rascunho, com a situação.
2. Atualize o mesmo registro nas versões seguintes.

### Limpeza que apaga contexto

Se você limpar o corpo do contrato por inteiro por causa do vínculo, o contexto contratual vai junto.

1. Tire só a linha que repete o vínculo da propriedade.
2. Mantenha evidências, arquivo anexado, validação, partes, valores e prazos.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### Elabore o contrato de participação na feira X.

Busquei os pagamentos da inscrição, e o beneficiário era uma empresa. Escrevi "Pelo pagamento da taxa de inscrição, a contratante provável é a empresa Y" e pedi a confirmação antes de fechar a minuta. A minuta ficou na lista com a situação de rascunho e a observação de que depende dessa confirmação.

### Ligue os contratos aos pontos de contato.

O contrato "Cessão temporária de espaço — Feira X — 11/07/2026" tinha o vínculo no corpo. Preenchi a propriedade com o ponto de contato "Feira X (primeira participação)" e tirei do corpo só a linha que repetia o vínculo. O arquivo anexado e as cláusulas ficaram.

## Casos-limite

- Termo de autorização de imagem de uma modelo: a pessoa autorizante vem da lista de pessoas, a minuta nasce na lista com a situação de rascunho, e a foto dela não se usa antes da assinatura, como `cadastrar-foto-de-moda` manda.
- A lista não tem relação para a pessoa autorizante nem para a peça: diga a limitação e recomende o campo, sem criar propriedade.
- Dois pontos de contato casam: liste e pergunte.
- A empresa citada não está na lista de empresas: siga `definir-empresa`.

## Pegadinhas

- O título do contrato parece dizer quem contrata. Ele não diz: confirme as partes.
- O pagamento da inscrição parece provar a contratante. É evidência, e a confirmação continua necessária.
- A linha do vínculo no corpo parece lixo. Só a que repete a propriedade sai.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
