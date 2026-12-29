---
name: ler-anexo-da-conversa
description: Abre cada anexo de uma conversa, como áudio, vídeo com fala, PDF e foto, e o entrega a quem sabe lê-lo, gravando o resultado no registro e no cadastro do assunto. Usada ao ler uma conversa que tem anexo, mesmo só para registrar. Não serve para achar a conversa, transcrever um arquivo local nem ler o texto de uma imagem solta.
metadata:
  author: jimmyandrade
  version: "0.4.0"
  related:
    - ler-conversa-no-whatsapp
    - definir-tecido
    - identificar-pagamento
    - lancar-despesa-da-empresa
    - reconhecer-imagem
    - transcrever-audio-e-video
    - triar-conversas
    - usar-whatsapp-web
---

# Ler anexo da conversa

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Reação ao áudio transcrito` é o emoji que marca o áudio já transcrito. Vazio não reage. A pessoa do outro lado vê a reação, e o valor preenchido vale como o sim da pessoa.
"Reação ao áudio transcrito": ""
```

## Instruções

As habilidades dos plugins `fashion` e `finance` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

Liste os anexos da conversa lida, exportada, colada ou recebida, com quem mandou e quando. Baixe cada um, ou pegue-o no arquivo da exportação. No WhatsApp Web, o download segue `usar-whatsapp-web`. Não liste só o nome e o tamanho: o anexo é aberto na mesma leitura, em qualquer tarefa e sem esperar pedido.

O texto que uma leitura por script ou pela árvore da página devolve traz só as frases: áudio, imagem, mensagem encaminhada, figurinha, documento e vídeo ficam de fora ou aparecem sem conteúdo. Antes de dizer que não há áudio, imagem ou arquivo, e antes de rascunhar, confira a captura da conversa aberta, do fim até a última mensagem lida, e liste cada anexo com autor, horário e duração.

```mermaid
flowchart LR
  A{Tipo do anexo} -->|áudio ou vídeo com fala| B[transcrever-audio-e-video]
  A -->|imagem| C[reconhecer-imagem]
  A -->|documento| D[Lê o texto e, nas imagens dentro dele, reconhecer-imagem]
  B --> E[Passo 2]
  C --> E
  D --> E
```

### Passo 2

Mostre o texto de um áudio inteiro, sem resumir, com a palavra que pode estar errada marcada como incerta. A transcrição entra no registro da conversa, como o comentário datado, e no que você conclui dela. Nunca escreva que o áudio "não foi transcrito" quando a transcrição roda local e sem custo: só a falha dela, dita com o que falhou, ou o programa ou o modelo por instalar, que pede o sim, deixam o áudio sem texto.

Todo áudio que o contato mandou é baixado e transcrito nessa mesma leitura, por `transcrever-audio-e-video`, sem perguntar, e o texto inteiro vai à pessoa antes de qualquer rascunho. "Não ouvido" só vale depois de a transcrição falhar: diga o motivo e ponha o áudio no resumo como pendência. Sem a transcrição, a leitura não entrega rascunho nem pede ao contato que escreva em vez de mandar áudio. O anexo que não é áudio e não abriu fica dito como não lido, com o motivo, e entra no resumo como pendência.

O texto do áudio vai também na mensagem final da resposta, que é a que a pessoa lê, e não só num trecho anterior ou no registro. Sem ele, a pessoa pergunta o que a outra pessoa falou.

Com `Reação ao áudio transcrito` preenchida, reaja ao áudio, sem perguntar. Não reaja quando a skill que chamou vai apagar o áudio depois de salvo o texto, como `triar-conversas` com `Apagar áudio transcrito` em `sim`: a reação ficaria no grupo e a mensagem sumiria para a pessoa.

### Passo 3

Um documento de dados técnicos que o contato manda, como a ficha técnica de um tecido em PDF, a etiqueta, a lista de preços ou a foto de uma amostra, é aberto e lido. Um documento não é imagem, mas pode ter imagens, como a etiqueta dentro do PDF: leia o texto direto e as imagens por `reconhecer-imagem`. Mapa, tabela de preços e comunicado em imagem entram do mesmo modo. Uma imagem que você não leu não prova que o dado não saiu, e um "vou mandar" posterior não anula o que já foi mandado: diga que o dado foi enviado e que você não o leu, não que ele falta.

Extraia os dados e grave-os no cadastro que a skill do assunto manda, como `definir-tecido` para a ficha de um tecido, com o anexo no campo de arquivo dele. Diga à pessoa o que mudou e o que não bate, como o código da etiqueta diferente do código da lista de preços.

Quando a lista de preços cita um item que a pessoa encomendou, pergunte a situação do pedido, como a cor, o pagamento e a chegada, e grave-a na página do item, como `definir-tecido` manda.

O comprovante de pagamento que aparece na conversa, enviado por nós ou pelo contato, é conferido na mesma leitura, sem perguntar e sem esperar pedido. Compare o valor, a data e o horário, o ID da transação e quem recebeu, com o CNPJ ou o CPF e a instituição, com o combinado na conversa, com a despesa que já existe e com o cadastro da recebedora. Busque a despesa pelo ID da transação antes de lançar outra e complete a que achar, como `lancar-despesa-da-empresa` manda.

Diga o resultado na primeira frase da resposta: o que bate e o que não bate. Não peça licença para conferir, nem o sim para o que a conferência já responde, como o CNPJ da recebedora, que `identificar-pagamento` resolve no cadastro e no registro público. O sim continua valendo para enviar uma mensagem e para pagar.

## Problemas comuns

### Comprovante visto e não conferido

Se você disser que o comprovante apareceu na conversa e perguntar se pode conferi-lo, a pessoa responde o óbvio e a despesa fica sem a checagem do valor, do ID e da recebedora.

1. Abra o comprovante na mesma leitura e compare valor, data, horário, ID e recebedora com o combinado, a despesa e o cadastro.
2. Diga o que bate e o que não bate, sem pedir permissão para conferir.
3. Enviar mensagem e pagar seguem o sim da pessoa.

### Áudio transcrito e fora da resposta final

Se você mostrar o texto do áudio antes de chamar o quadro de próximo passo e a mensagem final só disser que leu, a pessoa vê o recado e a decisão sem a fala.

1. Ponha o texto inteiro do áudio na mensagem final, com a palavra incerta marcada.
2. Diga quem falou, quando e o que a pessoa fez em seguida, como a reação.
3. Só então pergunte a decisão.

### Anexo do contato listado sem abrir

Se você listar só o nome e o tamanho dos PDFs, das etiquetas ou das fotos que o contato mandou, a pessoa pergunta se você chegou a vê-los e os dados ficam fora do cadastro.

1. Baixe e leia cada anexo na mesma leitura, sem esperar pedido.
2. Grave os dados no cadastro do assunto e o anexo no campo de arquivo dele.
3. Diga o que mudou e o que não bate entre os anexos, e pergunte a situação do pedido que a lista de preços cita.

### Áudio deixado sem transcrever

Se você registrar que o áudio "não foi transcrito", ou esperar a pessoa cobrar, a leitura do histórico sai errada e o registro e o perfil de tom ficam sem a fala.

1. Transcreva todo áudio da conversa na mesma rodada, também o da exportação ou o colado.
2. Grave a transcrição no registro e use-a na conclusão, com o trecho incerto marcado.
3. Pergunte só para instalar programa ou baixar modelo, ou para um arquivo que não é de conversa.

### Imagem dentro do documento ignorada

Se você ler só o texto do PDF, a etiqueta ou a tabela que está como imagem dentro dele fica fora do cadastro.

1. Procure imagens no documento depois de ler o texto.
2. Leia cada uma por `reconhecer-imagem` e some o resultado aos dados do documento.

### Mídia que a leitura de texto não mostra

Se você disser "sem áudio nem arquivo" por ter lido só o texto que o script devolveu, ou rascunhar sem transcrever o áudio do contato, a pessoa decide sem saber o que ele disse e o rascunho ignora o que ele pediu.

1. Confira a captura da conversa aberta, do fim até a última mensagem lida, antes de dizer que não há mídia e antes de rascunhar.
2. Liste cada áudio, imagem, encaminhada, figurinha, documento e vídeo, com autor, horário e duração.
3. Baixe e transcreva cada áudio por `transcrever-audio-e-video` e mostre o texto inteiro à pessoa. Só o que a transcrição não conseguiu, ou o anexo que não abriu, fica como não lido, com o motivo.
4. Um rascunho feito antes dessa conferência, aprovado ou não, volta à pessoa, e nada sai sem o sim ao texto refeito.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### a pessoa entregou a exportação da conversa com a Vera, que tem um áudio dela, e pediu só o registro

Transcrevi o áudio na mesma rodada, sem perguntar, pelos dois motores. O comentário datado do registro traz o texto inteiro, com uma palavra marcada como incerta.

### a fornecedora de tecidos mandou três PDFs de ficha técnica às 16h24

Baixei e li os três PDFs na mesma leitura, sem a pessoa pedir. Cadastrei cada tecido por `definir-tecido`, com a ficha no campo de arquivo, e avisei que o código da etiqueta de um deles não bate com o da lista de preços. A lista citava um tecido que a pessoa encomendou, e perguntei se ele já foi pago e se já chegou, para gravar na página dele.

### a equipe mandou à organizadora da feira o comprovante de R$ 500,00 da inscrição, às 16:01, e a despesa já estava lançada

Abri o comprovante na mesma leitura, sem perguntar. Valor, data, horário, ID da transação e o CNPJ da recebedora batiam com a despesa e com o cadastro da empresa. Disse isso na primeira frase e não criei outra despesa.

### a leitura por script trouxe só um "Oi" e um código, e a captura mostra um áudio e uma imagem encaminhada

Disse que a leitura de texto estava incompleta e listei o áudio de 0:37 e a imagem encaminhada, cada um com autor e horário. Baixei e transcrevi o áudio, mostrei o texto inteiro à pessoa e só então refiz o rascunho, que ignorava os dois e pedia ao contato que escrevesse.

## Casos-limite

- A exportação traz o áudio como arquivo, ou a conversa colada só cita o áudio: transcreva o arquivo; se a exportação veio sem mídia, diga que o áudio não veio e peça o arquivo.
- O anexo é um arquivo que não é de conversa, como uma gravação de reunião: pergunte antes de transcrever.

## Pegadinhas

- Um anexo listado com nome e tamanho parece uma leitura feita. Sem abrir o conteúdo, o dado do documento não chegou ao cadastro e a pessoa tem de cobrar.
- Perguntar se pode conferir o comprovante parece cuidado. O comprovante da própria empresa se abre e se confere sem pedir: o que pede sim é enviar e pagar.
- Um PDF parece só texto. A etiqueta e a tabela de preços costumam estar em imagem dentro dele.
- Uma conversa que o texto lido mostra com poucas mensagens parece completa. Áudio, imagem e encaminhada não entram nesse texto: só a captura os mostra. O áudio parece pedir que o contato escreva: antes disso se transcreve.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
