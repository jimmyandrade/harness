# language: pt
Funcionalidade: Coletar pela conta dona do story
  Como pessoa que cuida da rede de uma marca
  Quero que a coleta confira a conta antes de ler
  De forma que uma conta errada não pareça um story sem interação

  Cenário: O navegador está em outra conta
    Dado que o navegador está numa conta que não é a dona do story
    Quando a habilidade abre a rede
    Então ela troca para a conta dona do story, seguindo `capturar-perfil-social`

  Cenário: A conta dona não está disponível
    Dado que a conta dona do story não aparece na troca de conta
    Quando a habilidade abre a rede
    Então ela propõe entrar nela e não coleta por outra conta
    E não registra que o story ficou sem interação
