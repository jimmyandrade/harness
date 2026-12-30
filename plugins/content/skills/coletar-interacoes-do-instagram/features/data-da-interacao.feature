# language: pt
Funcionalidade: Separar a data da interação da data da coleta

  Exemplo: A fonte traz a hora
    Dado que a resposta à caixinha traz a hora em que foi escrita
    Quando a interação é registrada
    Então a data da interação recebe essa hora

  Exemplo: A publicação e a coleta caem no mesmo dia
    Dado que a visualização não tem hora na fonte
    E o story foi publicado no mesmo dia da coleta
    Quando a interação é registrada
    Então a data da interação recebe só o dia
    E a hora da leitura vai para a data da coleta

  Exemplo: O intervalo cobre dois dias
    Dado que a visualização não tem hora na fonte
    E o story foi publicado no dia anterior ao da coleta
    Quando a interação é registrada
    Então a data da interação fica vazia
    E a pessoa é perguntada se quer decidir o dia
