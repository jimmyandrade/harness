---
name: abrir-ocorrencia-no-condominio
description: Abre, corrige e acompanha uma ocorrência no portal do condomínio, como o Bydoor, com o relato, os pedidos e as fotos aprovados. Usada quando a pessoa quer registrar um problema do prédio, mesmo sem dizer ocorrência. NÃO serve para enviar e-mail à administração, avisar vizinhos nem dar parecer jurídico.
metadata:
  author: jimmyandrade
  version: "0.4.1"
  related:
    - anexar-arquivo
    - enviar-email
    - enviar-mensagem-no-whatsapp
    - evoluir-habilidade
    - usar-gerenciador-de-senhas
---

# Abrir ocorrência no condomínio

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Endereço do portal do condomínio` é a página em que a pessoa entra. Vazio, ache-a pelo site do sistema que o condomínio usa.
"Endereço do portal do condomínio": ""
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades dos plugins `data` e `messages` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

```mermaid
flowchart LR
  Q{O pedido é?} -->|registrar um problema| A[Passo 2]
  Q -->|corrigir ou completar uma ocorrência aberta| C[Passo 6]
  Q -->|saber se responderam| S[Passo 7]
  Q -->|escrever à administração por e-mail| E[enviar-email]
  Q -->|avisar os vizinhos no grupo| W[enviar-mensagem-no-whatsapp]
```

Antes de abrir outra, procure na lista do portal uma ocorrência da pessoa sobre o mesmo fato. Se existir, responda nela, pelo Passo 6.

### Passo 2

Junte o que aconteceu: data, hora de cada momento, lugar exato, quem foi avisado, o que respondeu e o que mudou depois. Leia as horas nas fotos e nas mensagens que a pessoa mandou na hora.

Mostre a sequência com as horas e peça que a pessoa a confira antes de redigir. O portal não deixa editar o que já foi registrado.

Um dia que a pessoa disse pela metade, como "na sexta", vira data só depois que ela confirma o dia que você calculou. O "hoje" de uma mensagem que ela repassa também: pergunte de que dia é a mensagem, e a foto sem data na mesma pergunta.

Pergunte só o que falta e o que a administração precisa para agir. Sem o número da vaga, um ponto de referência serve, como o carro parado nela. Sem o nome de quem atendeu, use a função, como "porteiro de plantão".

### Passo 3

Escreva em primeira pessoa, com o fato e os pedidos separados:

- **Assunto:** o que é e onde, com o pedido urgente, se houver.
- **Fatos:** em ordem de hora, só o que a pessoa viu, ouviu ou fotografou. O que não foi comprovado vai como aparência, como "material que parece".
- **Pedidos:** numerados, cada um com o que a administração deve fazer. O que se perde com o tempo, como a gravação das câmeras, vem primeiro, com o intervalo de horas e um prazo.

Não acuse nem aponte uma pessoa, uma sala ou uma empresa como culpada. A hipótese de um terceiro entra como hipótese dele, com o pedido de que a apuração a confirme ou afaste, ou fica de fora.

Se o caso envolve saúde, crime, dano ou conflito com vizinho, ofereça uma consulta jurídica antes do envio.

### Passo 4

Entre no portal pelo Chrome da pessoa. Siga `usar-gerenciador-de-senhas`, do plugin `connections`; sem ele, ou se o login não sair, peça que a pessoa entre na aba e diga qual botão usar. Não digite a senha.

No Bydoor, o caminho é:

```mermaid
flowchart LR
  P[Já sou Cliente] --> L[Login] --> D[Ocorrências] --> N[NOVA OCORRÊNCIA] --> F[Unidade, Assunto, Tipo, Descrição e Arquivos]
```

- **Unidade:** vem preenchida. Confira se é a da pessoa.
- **Tipo:** Observação, Informação, Manutenção, Reclamação, Dúvida, Sugestão, Solicitação, Elogio, Limpeza ou Segurança. Um caso com pedidos à administração é Solicitação, e um que é sobretudo pergunta é Dúvida.

No Bydoor, preencha e releia o formulário com `scripts/bydoor_occurrence.js`, que nunca envia.

Leia na lista quem vê as ocorrências. Quando outros moradores podem ver, diga isso à pessoa antes do sim e tire do texto o dado que ela não quer expor.

Anexe as fotos por `anexar-arquivo`, depois de abrir cada uma e conferir se mostra rosto, placa ou documento. Converta para JPEG a foto num formato que o portal não aceita, como o WebP que a conversa entrega, e guarde a cópia fora da pasta temporária.

### Passo 5

Com o formulário preenchido e ainda não enviado, releia nele cada campo. Mostre à pessoa a unidade, o assunto, o tipo, a descrição inteira e o nome de cada arquivo que a página lista. Peça o sim para abrir a ocorrência com esse conteúdo.

Só depois do sim, envie uma vez. Leia na lista o protocolo, a data e a hora de abertura, o status, o destinatário e se os anexos seguiram. Sem o protocolo, não diga que a ocorrência foi aberta.

Entregue esses dados à pessoa e diga onde ficaram as fotos originais. Elas são a prova: não as apague nem as mova sem avisar, e sugira uma cópia fora da pasta de downloads.

Proponha o e-mail à administração por `enviar-email`, com o protocolo no assunto, quando o caso tem prazo ou o portal mostra ocorrências antigas sem solução.

### Passo 6

Para corrigir ou completar, abra a ocorrência e use a resposta dela, que no Bydoor é RESPONDER OCORRÊNCIA. Não a remova nem abra outra: isso perde o protocolo e a hora de abertura.

A resposta diz o que estava errado, o que é certo e que os pedidos continuam valendo. Ela também só sai com o sim da pessoa ao texto. Depois, confira no andamento a data, a hora e o texto.

O mesmo erro pode estar num e-mail ou numa mensagem sobre o caso. Corrija o que ainda não saiu e diga à pessoa o que já saiu errado.

### Passo 7

Para saber em que pé está, leia o status e o andamento no portal, e a resposta que chegou por e-mail. Compare com cada pedido e diga qual foi atendido, qual foi recusado, com o motivo, e qual ficou sem resposta.

No Bydoor, abra a ocorrência pela lista, em Ocorrências. Os detalhes trazem o protocolo, o status, quem alterou por último e as abas ANDAMENTO, IMAGENS e ARQUIVOS, com a quantidade de cada anexo.

Se o andamento só tem texto da pessoa, a administração não respondeu por ali, mesmo que tenha respondido por e-mail. Diga as duas coisas, e ofereça registrar na ocorrência o que veio por e-mail, para o histórico ficar completo.

Confira também se as fotos continuam anexadas. Se a pessoa perdeu as originais, ofereça baixar as do portal, e baixe só com o sim.

Prazo vencido sem resposta vai à pessoa com o próximo passo possível, como cobrar por escrito ou levar o caso ao órgão público que cuida do assunto. Quem decide é ela.

### Passo 8

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Hora errada registrada

Se você deduzir a hora de um fato pela ordem das mensagens, a ocorrência fica com a sequência errada, e o portal não deixa editar o texto.

1. Mostre a sequência com as horas antes de redigir.
2. Se o erro já foi registrado, corrija pela resposta da ocorrência.

### Formulário que a leitura não acha

Se você procurar os campos só com as ferramentas de leitura da página, elas não veem o formulário e parece que ele não abriu.

1. Tire um print: o formulário pode estar dentro de um iframe.
2. Leia e confira os campos pelo documento do iframe.

### Fotos perdidas depois do envio

Se você deixar as fotos só na pasta de downloads, uma limpeza as apaga, e o anexo do portal vira a única cópia.

1. Diga em que pasta elas estão.
2. Sugira guardar as originais num lugar com cópia de segurança.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### abre no Bydoor, com as fotos, que achei lixo hospitalar na garagem

Escrevi "material que parece resíduo de serviço de saúde", com a hora de cada foto, e pus em primeiro lugar o pedido de guardar as gravações das câmeras. A pessoa não sabia o número da vaga, e o carro parado nela serviu de referência. Mostrei o formulário com as 3 fotos listadas, abri com o sim e entreguei o protocolo.

### a segunda ligação não foi nesse horário

Respondi na própria ocorrência com a hora certa e disse que os pedidos continuavam valendo. A correção apareceu no andamento acima do texto original, e o protocolo ficou o mesmo. Corrigi também o e-mail que ainda não tinha saído.

## Casos-limite

- Há risco imediato, como fogo, gás ou uma pessoa ferida: diga à pessoa para acionar a emergência e a portaria antes. A ocorrência vem depois.
- O portal é outro: siga os mesmos passos e leia na tela o nome dos campos e dos tipos.
- O portal não aceita o anexo depois dos caminhos de `anexar-arquivo`: pergunte se a pessoa quer abrir sem as fotos e mandá-las por e-mail com o protocolo.
- A página demora depois do envio: procure a ocorrência na lista antes de enviar de novo, para não abrir duas.

## Pegadinhas

- No Bydoor, o formulário fica num iframe. `find` e `read_page` só devolvem o menu, e o endereço direto do formulário volta para a página com o iframe.
- No Bydoor, o envio não mostra o protocolo: a página volta para a lista, e ele aparece no começo da linha da ocorrência.
- No Bydoor, o destinatário "Administração (Público)" marca a ocorrência que outros moradores veem. O formulário de abertura não pergunta isso: confira na lista como a sua ficou.
- A resposta nova entra acima do texto original no andamento. O erro continua visível embaixo.
- No Bydoor, a ocorrência aberta pelo Painel, em Últimas Ocorrências, é só um resumo, sem o protocolo e sem as fotos. Os detalhes completos abrem pela lista.
- No Bydoor, Remover fica ao lado de Download em cada foto, e REMOVER OCORRÊNCIA ao lado de RESPONDER OCORRÊNCIA. Confira o botão num print antes de clicar.
- Uma ocorrência com o status "Em Andamento" parece atendida. Ela pode estar parada há meses: vale a data do último andamento.

## Scripts disponíveis

- `scripts/bydoor_occurrence.js`: no Bydoor, preenche o formulário, relê os campos e os anexos, e lista as ocorrências com o protocolo e o status.

1. Rode o arquivo na página do portal, já com o login, e de novo quando a página recarregar.
2. No formulário, `bydoorOccurrence.fill({ subject, type, description })`. Um tipo que não existe devolve os que existem e não preenche nada.
3. Anexe por `anexar-arquivo`. No iframe, a entrada de arquivo é `ctl00_content_frmLayoutInfo_uplFile_TextBox0_Input`.
4. `bydoorOccurrence.read()` antes de pedir o sim e de novo antes do envio.
5. Na lista, `bydoorOccurrence.list()` lê a página atual. Passe as outras páginas antes de dizer que não há ocorrência sobre o assunto.
