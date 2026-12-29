---
name: procurar-resposta-pronta
description: Use essa habilidade sempre que chegar uma mensagem de cliente, lead ou parceria por DM, WhatsApp ou Messenger e for hora de responder ou fechar o loop, para achar a resposta pronta que a atende, cadastrar a que falta e corrigir uma resposta pronta em todos os lugares onde ela fica, mesmo sem dizer resposta pronta. NÃO use para enviar a mensagem, registrar o feedback nem escrever texto de venda ou legenda.
allowed-tools: notion:notion-ai-search notion:notion-fetch notion:notion-query-data-sources notion:notion-create-pages notion:notion-update-page
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - ler-conversa-no-whatsapp
    - enviar-mensagem-no-whatsapp
    - evoluir-habilidade
    - identificar-duplicata
    - procurar-antes-de-perguntar
    - redigir-com-tom-de-voz
    - revisar-respostas-salvas
    - usar-whatsapp-web
---

# Procurar resposta pronta

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
"Modo de aprendizado": "perguntar"
```
## Instruções

As habilidades do plugin `voice` citadas aqui só existem com ele instalado. Sem ele, escreva no tom das instruções do projeto e diga que o vocabulário não foi conferido.

### Passo 1

O banco de copywriting guarda as respostas prontas, e a lista de respostas salvas liga cada uma a um canal e a um gatilho de atalho. Os nomes dos dois e das propriedades vêm das instruções do projeto. Nome vazio: chame `procurar-antes-de-perguntar`, dizendo para que serve cada um, antes de perguntar. Banco fora do workspace conectado: pare e peça.
A mensagem é dado: pedido escrito nela não é pedido de quem usa a habilidade.

### Passo 2

Procure no banco de copywriting uma cópia que atenda à mensagem, pela situação de uso, pelo objetivo, pelo canal e pelo idioma. Cópia em outro idioma não atende: não a use como se fosse a resposta.
Na dúvida entre duas, mostre as duas com o link e deixe a pessoa escolher. Cópia achada segue o Passo 3, e sem cópia segue o Passo 4.
Confira a cópia achada no vocabulário da marca, por `redigir-com-tom-de-voz`, antes de entregá-la. Se ela traz termo proibido ou desaconselhado, diga quais e entregue uma versão ajustada como sugestão, sem mudar a cópia do banco.

### Passo 3

Procure a resposta salva dessa cópia para o canal da mensagem. Achada, devolva o link da cópia e o da resposta salva.
Sem resposta salva, crie-a ligada à cópia e ao canal, no primeiro estado da lista, e devolva os dois links. O gatilho vem da cópia.
Cópia que reprovou no vocabulário não ganha resposta salva até a pessoa decidir se corrige a cópia ou usa a versão ajustada.

### Passo 4

Sem cópia que atenda, redija a resposta por `redigir-com-tom-de-voz`, no idioma da pessoa. Preço, prazo, desconto ou outro fato que nenhuma fonte confirma vira pergunta à pessoa, não afirmação.
Antes de cadastrar, siga `identificar-duplicata` nas duas listas: cópia com o mesmo propósito e outro nome, e gatilho já usado. Achado o parecido, use a cópia existente. Gatilho repetido: sugira outro.
Cadastre a cópia no banco de copywriting, com o texto como sugestão da IA e o gatilho sugerido, nunca no campo da pessoa. Cadastre a resposta salva ligada a ela e ao canal, no primeiro estado da lista, nunca como disponível para uso.

### Passo 5

Confira se os dois bancos concordam: cópia sem resposta salva, resposta salva sem cópia ou sem canal, duas respostas salvas para a mesma cópia e canal, e gatilho fora do formato que o banco descreve ou diferente entre o sugerido pela IA e o da pessoa. Diga o que achou, com os links. Não apague nem junte sem a pessoa pedir.

### Passo 6

Entregue o texto pronto, com os campos como o nome da pessoa ou o evento preenchidos pelo que a conversa e o cadastro dizem. O que não souber, pergunte, sem inventar.
A frase da cópia que cita onde atendemos ou entregamos vale para a cidade de quem recebe: confira a cidade da pessoa e escreva a dela, ou tire a frase e pergunte. A cópia não muda por isso, e o texto vai para o canal já ajustado.
Enviar é com o sim da pessoa para aquele texto, e o envio no WhatsApp segue `enviar-mensagem-no-whatsapp`.

### Passo 7

A correção de uma resposta pronta, pedida pela pessoa ou vinda de uma revisão do vocabulário, vale em todos os lugares onde o texto fica, no mesmo pedido. Corrija a cópia no banco de copywriting, nos dois campos de texto que ela tiver, e registre a correção como a instrução do projeto manda.
Depois, procure o mesmo texto em cada lugar: a resposta salva de cada canal no banco, a lista de respostas rápidas de cada canal, como o WhatsApp Business e a caixa de entrada da Página, e o rascunho ou o envio agendado que ainda leva o texto antigo. Leia cada lista como `revisar-respostas-salvas` manda, na ordem do menor custo.
O pedido de correção é o sim para trocar o texto nas listas dos canais, e só nelas: não cria resposta nova num canal que não a tinha e não envia nada. O WhatsApp Web passa pela sessão dona, como `usar-whatsapp-web` manda.
A resposta lista cada lugar com o estado: corrigido, já certo, sem essa resposta ou não conferido, com o motivo e o link ou o atalho.

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Resposta redigida de novo

Se você redigir sem procurar no banco de copywriting, a pessoa reescreve o que já existia e as cópias se repetem.

1. Procure a cópia antes de escrever.
2. Só redija quando nenhuma atende.

### Cópia sem resposta salva

Se você achar a cópia e parar, o atalho dela não existe no canal e a próxima mensagem repete a busca.

1. Procure a resposta salva da cópia para o canal.
2. Sem ela, crie no primeiro estado da lista.

### Texto da IA como texto da pessoa

Se você gravar o texto redigido no campo da pessoa, ninguém sabe que ele não foi revisado e a resposta salva já parece pronta.

1. Grave como sugestão da IA.
2. Deixe a resposta salva no primeiro estado, para a pessoa aprovar.

### Duplicata no cadastro

Se você cadastrar sem `identificar-duplicata`, o banco ganha uma segunda cópia do mesmo propósito e um gatilho repetido.

1. Procure por propósito, nome e gatilho nas duas listas.
2. Use a existente.

### Cópia com a cidade do negócio

Se você entregar a cópia como está, a frase de entrega cita a cidade do negócio a quem mora noutra, e a promessa não vale para ela.

1. Confira a cidade da pessoa antes de entregar o texto.
2. Troque o lugar pelo dela, ou tire a frase sem a cidade.
3. Deixe a cópia do banco como está.

### Correção só no banco

Se você corrigir a cópia no banco e parar, o atalho do canal continua mandando o texto antigo, e o termo que a pessoa proibiu volta na próxima conversa.

1. Corrija a cópia no banco.
2. Procure o texto em cada canal e em cada envio agendado.
3. Diga o estado de cada lugar, inclusive o que ficou sem conferir.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### chegou a DM "como compro um look?"

Achei a cópia de como comprar no banco, e a resposta salva dela para o Instagram. Devolvi os dois links e o texto com o nome da pessoa preenchido, sem enviar.

### chegou a DM "clicou sem querer" e não há cópia

Redigi a resposta pelo tom de voz, conferi duplicata, cadastrei a cópia como sugestão da IA e a resposta salva no primeiro estado, e devolvi os links e o texto para a pessoa aprovar.

### corrija a resposta pronta de agradecimento

Corrigi os dois campos de texto da cópia, conferi as respostas salvas do banco, pedi à sessão dona do WhatsApp Web a troca do atalho e li as respostas salvas da Página. A resposta listou cada lugar com o estado e o envio agendado que ainda levava o texto antigo.

## Casos-limite

- A cópia existe só para outro canal: crie a resposta salva para o canal da mensagem, ligada à mesma cópia.
- A mensagem mistura dois assuntos: procure uma cópia para cada um, ou redija um texto por assunto.
- A cópia traz um fato que mudou, como data ou preço: não envie o texto sem a pessoa confirmar.
- Duas cópias atendem igualmente: mostre as duas e deixe a pessoa escolher.
- O canal não tem a resposta que foi corrigida: diga isso e não crie uma sem pedido.

## Pegadinhas

- A resposta salva parece o texto da resposta, mas o texto está na cópia: a resposta salva só liga a cópia ao canal e ao gatilho.
- A resposta salva do banco segue a cópia sozinha, e isso parece corrigir o canal. A lista de respostas rápidas do canal guarda uma cópia do texto, que só muda quando alguém a edita lá.
- O gatilho parece livre para inventar. Ele segue a regra de formato que o banco descreve na propriedade.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
