# language: pt

Funcionalidade: Preencher propriedades estruturadas
  O dado útil entra na propriedade, e o resto fica na observação.

  Contexto:
    Dado que existe um item a criar ou atualizar na lista de ativos imobilizados

  Regra: A propriedade estruturada recebe o dado

    Exemplo: Evidência com dado útil
      Quando o comprovante, a nota, o recibo, o link, a foto ou o contexto traz dado útil
      Então a análise preenche a propriedade estruturada disponível
      E deixa nas observações patrimoniais só o que não tem propriedade
      Mas não copia no corpo o que já está na propriedade

    Exemplo: Evidência sem inferência segura
      Quando a evidência não permite inferir marca, modelo, cor, preço, medidas, quantidade ou data
      Então a análise deixa esses campos vazios
      Mas não inventa o valor

    Exemplo: Descrição do item com medida e cor
      Quando a nota descreve o item como "ARARA 1,20MT CROMADA"
      Então a análise grava a medida na propriedade de medidas
      E grava a cor na propriedade de cor

    Exemplo: Medida sem dizer largura ou altura
      Dado que a nota traz "1,20MT" sem dizer se é largura ou altura
      Quando a análise grava a medida
      Então a propriedade de medidas recebe só o número com a unidade
      E a resposta pergunta se é largura ou altura

  Regra: A propriedade que falta é proposta

    Exemplo: A lista não tem propriedade de cor
      Dado que a lista de ativos imobilizados não tem propriedade de cor
      Quando a evidência traz a cor do bem
      Então a análise grava a cor nas observações patrimoniais
      E propõe criar a propriedade
      Mas não a cria sem o sim da pessoa

    Exemplo: A pessoa autoriza a propriedade
      Dado que a pessoa disse sim à propriedade de cor
      Quando a análise a cria
      Então preenche a cor nela e a tira das observações patrimoniais
      E atualiza o mapeamento de dados do projeto
