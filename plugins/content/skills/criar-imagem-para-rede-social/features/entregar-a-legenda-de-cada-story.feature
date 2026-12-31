# language: pt
Funcionalidade: Entregar a legenda de cada story
  Como pessoa que publica os stories à mão
  Quero a legenda com o convite ao lado de cada arquivo
  De forma que eu copie e publique sem escrever nada na hora

  Cenário: A habilidade entrega uma sequência de stories
    Dado que a sequência tem mais de um story
    Quando a habilidade entrega os arquivos
    Então cada story sai num bloco com Quando, Arquivo, Legenda, Marcar e Figurinha
    E todo bloco tem a legenda, com um convite

  Cenário: Os blocos são mostrados de novo depois de um ajuste
    Dado que só um story mudou
    Quando a habilidade mostra a sequência outra vez
    Então ela manda todos os blocos, com todos os campos e todas as legendas

  Cenário: A pergunta é sobre um campo só
    Dado que a pessoa pergunta só qual produto marcar
    Quando a habilidade responde
    Então ela manda o bloco inteiro de cada story, com a legenda e o arquivo
    E não diz para procurar na mensagem anterior

  Cenário: O story ainda não tem legenda
    Dado que ninguém escreveu a legenda de um story
    Quando a habilidade monta o bloco
    Então ela escreve uma sugestão e diz que é sugestão
    E não deixa o campo vazio

  Cenário: A cartela acompanha os blocos
    Quando a habilidade monta a cartela da sequência
    Então cada story mostra a mesma legenda do bloco

  Cenário: A legenda cabe na tela do story
    Quando a habilidade escreve a legenda de um story
    Então ela tem no máximo 35 caracteres, contados por comando
    E o convite não é cortado pela rede

  Cenário: A resposta cita só os stories que faltam
    Dado que a pessoa já publicou parte da sequência
    Quando a habilidade responde com os stories que faltam
    Então cada um leva o link do arquivo, mesmo que o link já tenha saído antes
    E a habilidade entrega os arquivos na mesma mensagem, prontos para o envio ao celular
