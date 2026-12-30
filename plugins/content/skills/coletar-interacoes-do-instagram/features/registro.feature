# language: pt
Funcionalidade: Registrar as interações

  Exemplo: A coleta é registrada pela segunda vez
    Dado que a coleta já está registrada
    Quando o registro é simulado de novo
    Então nenhuma linha seria criada

  Exemplo: O voto difere do registrado
    Dado que o voto de uma pessoa está registrado em uma opção
    Quando a coleta traz a mesma pessoa em outra opção
    Então o voto vai para a revisão da pessoa
    E o registro anterior não muda

  Exemplo: A leitura ficou incompleta
    Dado que a lista lida tem menos pessoas do que o total da plataforma
    Quando a contagem é mostrada
    Então a resposta diz quantas pessoas faltaram
