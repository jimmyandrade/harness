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

  Exemplo: A opção já tem votos
    Dado que a opção tem votos nas posições 1 e 2
    Quando um voto novo nela é registrado
    Então ele recebe a posição 3

  Exemplo: A opção do voto não está cadastrada
    Dado que o story tem uma opção sem cadastro
    Quando um voto nela é simulado
    Então o voto vai para a revisão
    E a opção é cadastrada antes do registro

  Exemplo: Os sinais do print se contradizem
    Dado que a aba ativa mostra uma opção e as linhas dizem outra
    Quando os votos do print são lidos
    Então a pessoa é perguntada qual é a opção
