---
name: responder-pesquisa-de-feedback
description: Responde, em nome da empresa, uma pesquisa de opinião ou de perfil que uma organização ou um parceiro mandou, com o que a equipe já disse, e envia só com o sim da pessoa. Usada quando a pessoa manda o link de um formulário de avaliação, mesmo sem dizer pesquisa. NÃO serve para inscrição ou cadastro, feedback de cliente nem criar enquete.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - consultar-vocabulario
    - definir-feedback-de-cliente
    - inscrever-na-oportunidade
    - ler-conversa-no-whatsapp
    - procurar-fonte-de-dados
    - redigir-com-tom-de-voz
    - registrar-pesquisa
---

# Responder pesquisa de feedback

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.

```yaml
# `Pessoa que responde pela empresa` é o nome da pessoa dona que responde pela marca. As perguntas sobre "você" se respondem do ponto de vista dela. Vazio, e com mais de uma dona, pergunta.
"Pessoa que responde pela empresa": ""
# `Banco de pesquisas` guarda as pesquisas que a empresa respondeu e as que ela criou. Vazio: ache-o com `procurar-fonte-de-dados`.
"Banco de pesquisas": ""
```

## Instruções

`inscrever-na-oportunidade` só existe com o plugin `opportunities` instalado. Sem ele, diga que o plugin falta e não invente a regra dela.

### Passo 1

Abra o formulário e leia todas as perguntas, de todas as páginas, antes de escrever qualquer resposta.

```mermaid
flowchart LR
  A{O que o formulário pede?} -->|opinião, perfil ou necessidade da empresa| B[Siga aqui]
  A -->|inscrição ou cadastro| C[inscrever-na-oportunidade]
  A -->|registro do que um cliente disse| D[definir-feedback-de-cliente]
```

Quando a página seguinte só abre com a atual respondida, marque respostas provisórias para avançar e pare na última, sem enviar. Depois limpe o formulário pelo menu dele, abra-o de novo para conferir que está vazio e feche a aba: o rascunho pode ficar guardado mesmo sem login.

Anote cada pergunta com o texto e as opções exatas, se é obrigatória, se aceita mais de uma opção e o limite escrito no enunciado, como "até três". Anote também se o formulário pede nome, contato ou login, se promete anonimato e se diz um prazo. Sem prazo no formulário, procure-o na mensagem que trouxe o link.

### Passo 2

Descubra o que a empresa viveu com quem pergunta: quais edições, compras ou serviços, e quando. Confira a data e o status de cada um no registro. Ter se inscrito, visitado ou sido convidada não é ter participado.

Confirme que o registro é da mesma organização, porque eventos no mesmo lugar podem ter nomes parecidos.

Na pesquisa de perfil ou de necessidades, sem uma experiência única para avaliar, levante o que a empresa já usou de quem pergunta e leia o cadastro dela, que dá o porte, o tempo e os canais de venda.

Procure também no `Banco de pesquisas` se alguém da empresa já respondeu essa pesquisa, e o que respondeu nas anteriores da mesma organização. Sem sinal, diga onde procurou e que vale confirmar com a equipe: a resposta anônima não deixa rastro.

### Passo 3

Procure o que a equipe já disse sobre a experiência, nesta ordem. Sem o nome da lista nas instruções do projeto, ache-o usando a habilidade `procurar-fonte-de-dados`.

1. A página do evento, da compra ou do parceiro, com os comentários e a transcrição da conversa logo depois da experiência.
2. As reuniões de antes, em que a equipe disse por que escolheu participar.
3. O que a empresa escreveu a terceiros sobre a experiência, como a um colega que pediu opinião. A conversa que está no aplicativo segue `ler-conversa-no-whatsapp`.

Numa pesquisa de necessidades, comece pelas reuniões mais recentes sobre resultados e dificuldades: a prioridade da empresa muda em poucos meses.

Leia a transcrição inteira, e não só o resumo. A fala de um vizinho, de um cliente ou de outra marca, citada na conversa, não é opinião da empresa.

### Passo 4

Escreva uma resposta para cada pergunta e guarde de onde ela veio.

- Fato: vem do registro.
- Opinião: vem do que a equipe disse, sem aumentar nem suavizar o sentido.
- Nota, frequência ou opinião sem registro: proponha a opção que mais combina com o que foi dito, marque como sugestão e diga o motivo.
- Fato sobre quem responde, como o gênero, a escolaridade ou o tempo no ramo: só a pessoa declara. Não deduza do nome, do pronome nem de um curso citado. Use o ponto de vista de `Pessoa que responde pela empresa` e, sem registro, pergunte.

Na dúvida se um fato cabe numa opção, compare com o texto exato da opção e diga à pessoa por que cabe ou não.

As respostas de texto seguem `redigir-com-tom-de-voz` e `consultar-vocabulario` antes de a pessoa ver. A crítica vem com o que melhoraria, e o elogio só entra se a equipe elogiou.

Deixe fora o nome e a opinião de terceiros, números de venda e informação interna.

Deixe fora também o nome da marca, em pesquisa anônima ou que não pede identificação. Ele só entra se a pessoa liberar.

### Passo 5

Mostre todas as perguntas numeradas, cada uma com a resposta, e separe as sugestões do que a equipe disse. Dê o link das fontes.

Diga também o que pode identificar a empresa numa pesquisa anônima, como ter participado uma vez só ou um ramo raro entre os participantes, o prazo, se houver, e se a resposta pode ser editada depois.

Peça um sim para enviar. A pessoa que corrige uma resposta, completa um dado que faltava ou faz uma pergunta não aprovou o envio: aplique a mudança, mostre inteiro cada texto que mudou e peça o sim de novo.

### Passo 6

Com o sim, preencha com as respostas aprovadas, sem mudar uma palavra. Confira cada página antes de avançar, principalmente as que aceitam mais de uma opção, e a última antes de enviar.

Uma pergunta que mudou desde a leitura do Passo 1 volta para a pessoa antes do envio.

Envie uma vez e leia a tela de confirmação. Sem a confirmação, não diga que enviou e não envie de novo antes de conferir.

### Passo 7

Registre a pesquisa com `registrar-pesquisa`: a data e a hora do envio, quem aprovou, todas as respostas enviadas e o link para editar, se a tela de confirmação deu um. A página do evento, da compra ou do parceiro ganha um comentário com a menção a ela.

Sem `Banco de pesquisas`, ponha tudo no comentário e releia-o.

O dado pessoal de quem respondeu, como o gênero, fica fora do registro: diga só que foi enviado como a pessoa indicou.

Responda com a hora do envio, a confirmação lida e o link do registro.

## Problemas comuns

### Nota inventada

Se você preencher uma nota sem registro como se a equipe a tivesse dado, a empresa declara uma opinião que ninguém tem.

1. Marque a nota como sugestão e diga em que fala ela se apoia.
2. Peça que a pessoa confira primeiro as sugestões.

### Ponto de vista da pessoa errada

Se você responder às perguntas sobre "você" com os dados de quem pediu a tarefa, a pesquisa descreve quem não é a pessoa que toca o negócio.

1. Leia `Pessoa que responde pela empresa` antes de responder.
2. Sem o parâmetro, diga de quem é o ponto de vista e pergunte.

### Correção lida como aprovação

Se você enviar depois de uma correção ou de uma dúvida, a pessoa perde a chance de ver o texto final, e uma resposta anônima não tem como ser desfeita.

1. Aplique a correção e mostre o que mudou.
2. Espere um sim que fale do envio.

### Opinião só da página do evento

Se você parar na página do evento, perde a opinião mais clara, que a equipe pode ter escrito a um colega meses depois.

1. Procure o nome do evento também no histórico das conversas.
2. Quando duas opiniões se contradizem, mostre as duas com a data e pergunte qual vale.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### preencha este formulário

Li todas as perguntas sem enviar. O registro mostrou em quais edições a empresa expôs, e a conversa logo depois da última trouxe as críticas e os elogios. Mostrei cada resposta com a fonte e separei as notas, que eram sugestão minha. A pessoa corrigiu uma resposta e perguntou se um material da marca contava numa das opções. Corrigi, respondi, pedi o sim de novo e só então enviei. O banco de pesquisas guardou a hora e as respostas, e a página do evento ganhou um comentário com a menção.

## Casos-limite

- A empresa não participou do que a pesquisa avalia: diga isso e não responda por suposição.
- Nenhum registro de opinião: mostre as perguntas e peça a opinião da pessoa, sem propor texto.
- Uma opção repete a instrução da pergunta, como "Marque até três": é erro de quem montou o formulário. Não a marque.
- A pesquisa pergunta se a empresa quer receber contato ou divulgação: é um consentimento. Proponha uma opção como sugestão e destaque-a antes do sim.
- A última página convida para um grupo ou uma comunidade: não entre e conte à pessoa.
- O formulário exige login ou e-mail numa pesquisa que se diz anônima: avise antes do sim.
- O formulário pede documento, assinatura ou aceite de termos: esse campo é da pessoa.
- O prazo passou e o formulário ainda aceita respostas: diga isso e siga.
- A pessoa quer mudar uma resposta já enviada: use o link de edição. Sem ele, diga que um novo envio cria uma segunda resposta e espere a decisão.

## Pegadinhas

- Pesquisa anônima parece não identificar ninguém. Num grupo pequeno, a edição, o ramo e uma reclamação específica bastam para reconhecer a empresa.
- Uma escala de 1 a 5 parece aceitar uma nota só. O formulário pode tê-la montado com caixas de seleção, que aceitam várias.
- No Google Formulários, fechar a aba parece descartar o que foi preenchido. Com login, ele guarda o rascunho, e só limpar o formulário o apaga.
- No Microsoft Forms, recarregar a página parece começar do zero. Ele volta na página em que parou, com as respostas, mesmo sem login. A opção de limpar fica no menu do formulário.
- O "até três" do enunciado parece travar na terceira caixa. O formulário pode aceitar mais: conte as marcadas antes de enviar.
- A resposta enviada parece poder ser corrigida depois. No Google Formulários, a tela de confirmação só traz o link de edição se quem criou o formulário permitiu.
- O botão de avançar e o de enviar ficam no mesmo lugar. Na última página, ele envia.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
