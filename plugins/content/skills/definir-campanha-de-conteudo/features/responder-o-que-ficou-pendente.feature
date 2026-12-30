# language: pt
Funcionalidade: Responder o que ficou pendente a partir do registro
  Como pessoa que toca a campanha em mais de uma sessão
  Quero que a lista de pendências da conversa seja a mesma da página da campanha
  De forma que outra sessão continue sem depender desta conversa

  Cenário: A pessoa pergunta o que ficou pendente
    Quando a habilidade vai listar as pendências da campanha
    Então ela lê antes a seção Onde paramos e o post de cada peça citada
    E a resposta traz o link da página

  Cenário: A conversa tem uma pendência que a página não tem
    Dado que uma pendência da campanha só existe na conversa
    Quando a habilidade lista as pendências
    Então ela a registra na página antes de responder

  Cenário: A página ainda pede o que já foi feito
    Dado que a página lista como pendente algo que esta sessão concluiu
    Quando a habilidade compara as duas listas
    Então ela troca só essa linha, com a data e a hora

  Cenário: A pendência não é da campanha
    Dado que falta uma decisão sobre outro assunto, como o computador da pessoa
    Quando a habilidade lista as pendências
    Então ela diz que esse item não está na página da campanha
    E propõe onde registrá-lo
