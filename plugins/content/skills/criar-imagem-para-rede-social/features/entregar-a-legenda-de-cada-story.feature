# language: pt
Funcionalidade: Entregar a legenda de cada story
  Como pessoa que publica os stories à mão
  Quero a legenda com o convite ao lado de cada arquivo
  De forma que eu copie e publique sem escrever nada na hora

  Cenário: A habilidade entrega uma sequência de stories
    Dado que a sequência tem mais de um story
    Quando a habilidade entrega os arquivos
    Então a tabela tem as colunas Ordem, Arquivo, Marcar, Figurinha e Legenda
    E toda linha tem a legenda, com um convite

  Cenário: A tabela é mostrada de novo depois de um ajuste
    Dado que só um story mudou
    Quando a habilidade mostra a tabela outra vez
    Então ela mantém todas as colunas e todas as legendas

  Cenário: O story ainda não tem legenda
    Dado que ninguém escreveu a legenda de um story
    Quando a habilidade monta a tabela
    Então ela escreve uma sugestão e diz que é sugestão
    E não deixa a célula vazia

  Cenário: A cartela acompanha a tabela
    Quando a habilidade monta a cartela da sequência
    Então cada story mostra a mesma legenda da tabela

  Cenário: A legenda cabe na tela do story
    Quando a habilidade escreve a legenda de um story
    Então ela tem no máximo 35 caracteres, contados por comando
    E o convite não é cortado pela rede

  Cenário: A resposta cita só os stories que faltam
    Dado que a pessoa já publicou parte da sequência
    Quando a habilidade responde com os stories que faltam
    Então cada um leva o link do arquivo, mesmo que o link já tenha saído antes
    E a habilidade entrega os arquivos na mesma mensagem, prontos para o envio ao celular
