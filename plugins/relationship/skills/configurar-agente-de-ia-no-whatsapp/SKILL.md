---
name: configurar-agente-de-ia-no-whatsapp
description: Configura e audita o agente de IA que responde clientes no WhatsApp, do público inicial restrito às fontes que a IA aprende, à transferência para pessoa, ao registro de cada mudança e à revisão das respostas. Usada quando a pessoa quer ligar, ajustar, ampliar, pausar ou auditar a IA do WhatsApp. NÃO serve para redigir mensagem, atender a conversa nem decidir a política.
compatibility: Precisa de internet.
metadata:
  author: jimmyandrade
  version: "0.3.0"
  related:
    - consultar-vocabulario
    - ler-conversa-no-whatsapp
    - definir-artigo-da-base-de-conhecimento
    - definir-politica
    - evoluir-habilidade
    - formalizar-decisao
    - triar-conversas
    - usar-whatsapp-web
---

# Configurar agente de IA no WhatsApp

## Parâmetros de configuração

Leia cada valor nos parâmetros das instruções do projeto, que a sessão pode não carregar: primeiro na entrada desta habilidade, depois na `Global` ou no primeiro nível. Sem valor, use o padrão abaixo; sem padrão, procure antes de perguntar.
```yaml
# `Público inicial da IA` é `lista restrita` ou `pausada`. `lista restrita` responde só aos números da lista de teste. `pausada` não responde e só aprende.
"Público inicial da IA": "lista restrita"
# `Fontes que a IA aprende` são os tipos de conteúdo que a pessoa aprova para a IA ler. Um tipo fora da lista não entra sem o sim da pessoa.
"Fontes que a IA aprende": ["políticas", "catálogo", "perguntas frequentes"]
# `Respostas revisadas por rodada` é `todas` ou um número. A revisão compara cada resposta da IA com o vocabulário e as políticas.
"Respostas revisadas por rodada": "todas"
"Modo de aprendizado": "perguntar"
```

## Instruções

As habilidades dos plugins `meetings` e `retail` citadas aqui só existem com eles instalados. Sem um deles, pule essa parte e diga qual plugin falta. Não invente a regra dela.

### Passo 1

O registro da configuração é a página do agente de IA, no mapeamento de dados do projeto, no workspace conectado. Sem ela nessa conexão, pare e peça. Cada mudança deste fluxo vira um comentário datado nela, com quem decidiu, quem executou, o que mudou e a fonte. Quem executou vem do histórico da plataforma, como o da instalação do app na loja, e nunca do usuário do git nem de um palpite. Sem o histórico, pergunte à pessoa quem é.

Antes de abrir qualquer tela, leia o registro e diga o estado atual: elegibilidade, termos, público, fontes e se a IA está ligada.

### Passo 2

Confira se o número é elegível. O recurso vale para empresas e idiomas selecionados, e o idioma da IA segue o número. Sem a opção do agente de IA nas ferramentas do aplicativo do celular, a empresa está na lista de espera: registre isso, diga que a configuração espera a Meta liberar e pare.

Antes de aceitar qualquer coisa, confira que a conta que está logada na Meta administra a conta de mensagens da empresa, abrindo o Gerenciador do WhatsApp com ela. Se a tela diz que a conta não tem acesso, o clique em continuar na página de boas-vindas não termina: pare, registre e peça ao dono da conta o acesso.

```mermaid
flowchart LR
  A{Como a configuração é feita?} -->|aplicativo do WhatsApp Business| B[Ferramentas, Agente de IA, no celular]
  A -->|integração por API| C[Gerenciador do WhatsApp, aba Meta Business Agent]
  B --> D[Passo 3]
  C --> D
```

O caminho por API pede a conta de mensagens, o portfólio da empresa, um app Meta com as duas permissões do WhatsApp, um usuário do sistema e um token. Quem cuida da integração cria esses itens, e esta habilidade só confere que existem.

Os dois caminhos atendem números diferentes. A documentação do agente por API exige um número de conta da plataforma, e não do aplicativo, e não diz que um número em coexistência, com o aplicativo e a API juntos, é elegível. Antes de propor coexistência para ter um número só, diga que a elegibilidade não está confirmada e o que ela desliga: listas de transmissão, grupos pela API e chamadas pela API. O agente do aplicativo atende o número do próprio aplicativo, e a conferência dele é no celular.

### Passo 3

Aceitar os termos da IA da Meta, informar o método de pagamento e ativar a IA para todos são da pessoa. O agente aceita os termos só com o sim dela, e nunca informa o pagamento nem digita dado de cartão. Antes de pedir, diga o que cada um autoriza: os termos valem para a empresa, a Meta cobra as mensagens da IA, e ativar para todos exige o pagamento.

A tela que avisa que o agente foi instalado pede o pagamento para ele começar a responder clientes. Antes de a pessoa adicioná-lo, restrinja o público, porque o público restrito responde sem pagamento e o público de todos não.

Os valores da cobrança ficam na página de cobrança da Meta. A habilidade não os cita nem os estima: peça à pessoa que os confira e registre o que ela decidiu.

Conectar a loja virtual ao agente é uma autorização à parte, também da pessoa. A Meta pede instalar um app na loja com acesso a dados de clientes, da equipe e da loja, e o botão da página pode ficar parado até essa autorização. Quando o pop-up abrir, pare, copie os acessos que ele lista, diga que a IA só precisa do catálogo para começar e registre a decisão da pessoa.

### Passo 4

Escolha o que a IA aprende nas `Fontes que a IA aprende`. Cada informação vem das políticas e do catálogo do projeto, com `definir-politica` e `consultar-vocabulario`, e nunca do conhecimento geral do modelo. Não coloque dado de cliente, de pessoa ou de conversa.

Com a loja virtual conectada, a IA já chega com a descrição e as políticas da loja, e editar esses campos na Meta é temporário, porque reconectar a loja os substitui. Antes de ligar, leia o que a IA sabe, sem salvar, e compare com as políticas do projeto. A correção entra na loja, não na Meta, e o texto da IA não pode levar marcação crua nem marcador interno.

As formas de pagamento se leem na loja, em pagamentos e em canais de vendas, e não nas páginas antigas do projeto. Diga qual forma vale em cada canal, como loja virtual, ponto de venda e redes, e se a compra direto pelo WhatsApp existe. Um app da Meta que só visualiza a loja não fecha pedido, então a IA indica o site. Uma forma que a loja não ativa, como o débito, sai do texto, e o que a loja não mostra, como as parcelas, volta à pessoa.

O que a política manda evitar vira o tópico a evitar da IA. O que a política manda passar a uma pessoa vira a regra de transferência. Uma regra que a política ainda não tem volta à pessoa por `formalizar-decisao`, antes de entrar na IA.

### Passo 5

Comece pelo menor público: o `Público inicial da IA`. Com `lista restrita`, cadastre só os números de teste. Com `pausada`, a IA aprende com as conversas novas sem responder.

Teste conversando com a IA como um cliente faria, com perguntas que a política responde, perguntas que ela não responde e um pedido que deve ir a uma pessoa. Comece pelo ambiente de teste da Meta, que não cobra nem fala com clientes, e repita ao vivo com a lista restrita, porque a resposta ao vivo pode diferir da do ambiente de teste, como no idioma. Registre cada pergunta e a resposta no comentário da página. Uma resposta fora da política volta ao Passo 4, e o teste recomeça.

### Passo 6

Ampliar o público é decisão da pessoa. Mostre os testes, as respostas revisadas e o custo, e peça o sim por `formalizar-decisao`. Com o sim, amplie um degrau por vez, do público de teste a conversas de anúncios, a clientes que não são contatos e, por fim, a todas as novas conversas, e registre cada degrau.

Uma conversa já em andamento só recebe respostas da IA depois de dias sem mensagem, e a pessoa pode reiniciá-las nela. Diga isso antes de a pessoa estranhar o silêncio.

O idioma da IA segue o número, e um número de outro país faz a IA responder no idioma dele. A conversa também mostra o aviso de que a IA da Meta recebe as mensagens e pode usá-las para melhorar a própria qualidade. Diga os dois à pessoa antes de ampliar o público, e registre o que ela decidiu.

### Passo 7

A documentação oficial da Meta não traz um log nem um histórico das respostas da IA. A trilha de auditoria é desta empresa e se faz assim.

1. Cada resposta da IA entra no registro com a data, a conversa, o que o cliente perguntou, o que a IA respondeu e a configuração vigente. A fonte é o tráfego de mensagens da integração ou a leitura da conversa, por `ler-conversa-no-whatsapp`.
2. A varredura de conversas marca como respondida pela IA a conversa em que ela falou, por `triar-conversas`.
3. Nada se apaga do registro, e a correção entra como um comentário novo.

### Passo 8

A cada rodada, revise as `Respostas revisadas por rodada` contra o vocabulário e as políticas. Procure uma regra quebrada, um valor ou prazo inventado, um termo proibido e uma transferência que faltou.

Achada uma resposta fora da regra, peça o sim da pessoa para pausar a IA na conversa ou no geral, corrija a fonte do Passo 4 e registre o achado, a pausa e a correção. A ordem da pessoa para pausar já é esse sim.

### Passo 9

Para pausar, use o menor alcance que resolve.

```mermaid
flowchart LR
  A{O que pausar?} -->|uma conversa| B[Desativar as respostas da IA na conversa]
  A -->|todas as novas conversas| C[Escolher pausada, mas aprendendo]
  A -->|integração por API| D[Desligar o agente nas configurações]
```

Depois de pausar, abra a tela e confira que a IA parou. Só então diga que parou e registre.

### Passo 10

Ao terminar, siga `evoluir-habilidade` conforme `Modo de aprendizado`.

## Problemas comuns

### Termos aceitos pelo agente

Se você clicar em continuar na tela de boas-vindas da IA, a empresa aceita termos e uma cobrança que a pessoa não autorizou.

1. Pare na tela de termos e diga o que o aceite autoriza.
2. Espere a pessoa aceitar, ou o sim dela para o agente clicar.
3. Registre o aceite, com a data e quem o fez.

### IA ligada para todos no primeiro dia

Se você ativar a IA para todas as conversas antes do teste, um cliente real recebe a primeira resposta errada e não há registro do que ela dizia.

1. Comece pelo `Público inicial da IA`.
2. Amplie um degrau por vez, com o sim da pessoa.
3. Registre cada degrau.

### Auditoria esperada da Meta

Se você assumir que a Meta guarda o histórico das respostas da IA, a pergunta sobre o que a IA disse a um cliente fica sem resposta.

1. Monte a trilha do Passo 7 antes de ampliar o público.
2. Registre cada resposta no momento em que ela acontece.
3. Não apague nem reescreva um comentário já gravado.

### IA ensinada com conhecimento geral

Se você escrever as informações da empresa de memória, a IA repete um prazo ou um valor que a política não tem.

1. Leia a política e o catálogo.
2. Se a regra não existe, peça-a por `formalizar-decisao`.
3. Escreva na IA só o que está na política.

## Exemplos de entrada e saída

Estes exemplos ilustram fatos. Eles podem não estar no data source.

### recebemos acesso à IA do WhatsApp, vamos configurar

A habilidade leu o registro, conferiu que a opção do agente de IA aparece nas ferramentas, parou na tela de termos e disse o que o aceite autoriza e que a Meta cobra as mensagens. Depois do aceite da pessoa, cadastrou só o número de teste, ensinou a IA com as políticas e o catálogo e registrou cada passo no comentário da página.

### a IA disse um prazo de entrega que a gente não tem

A habilidade pediu o sim para pausar a IA, pausou no menor alcance, confirmou na tela que ela parou, achou o prazo na fonte que a IA aprendeu, corrigiu a política com `formalizar-decisao` e registrou o achado, a pausa e a correção.

## Casos-limite

- A opção do agente de IA não aparece: a empresa está na lista de espera. Registre e pare.
- A pessoa quer ativar para todos já: mostre o custo e os testes que faltam e peça o sim por `formalizar-decisao`.
- A conversa em andamento não recebe resposta da IA: a IA só responde depois de dias sem mensagem, a menos que a pessoa a reinicie nela.
- O contato é outra empresa com agente de IA: a resposta da IA pode não estar disponível. Atenda por uma pessoa.
- A política não cobre a pergunta do cliente: a IA transfere para uma pessoa, e a lacuna vai à pessoa como decisão.
- O registro da configuração não está na conexão: pare e peça.

## Pegadinhas

- A documentação oficial não traz log nem histórico das respostas da IA, e os valores da cobrança ficam em outra página. A auditoria e o custo são conferidos à parte.
- No caminho por API, a configuração antes do onboarding do agente devolve que o agente não foi encontrado. O cabeçalho de versão dos endpoints do agente é a 2.0.0, e sem ele vale a antiga.
- O clique em continuar na página de boas-vindas pode abrir um pop-up de outra janela, como a instalação do app na loja virtual, e o botão fica em "Configurando…" até a pessoa responder. Recarregar a página volta à tela inicial e não prova que o aceite falhou.
- A visão geral do Gerenciador do WhatsApp pode mostrar "IA ativa" numa conta enquanto a aba do agente diz que ele está desativado para outro número, e a IA ativa responde de verdade. Mande uma mensagem de teste a cada número e nome de usuário da empresa e leia a resposta antes de dizer que a IA está desligada.
- O link da página de boas-vindas e a tela de cobrança podem trazer o ID de contas diferentes, e o Gerenciador mostra mais de uma conta de mensagens, como uma de teste com número de teste. Confira qual número é o da empresa antes de ligar o agente.
- O WhatsApp Web da conta comercial não mostra o agente de IA: a tela de ferramentas comerciais e as configurações dele não têm esse item, e a sessão dona do WhatsApp Web, por `usar-whatsapp-web`, só prova a ausência ali, não na conta. A elegibilidade se confere no celular.
- O público da IA não sobrepõe o roteamento por ponto de entrada nem o controle da conversa.
- As respostas da IA podem já estar ligadas pelo Gerenciador de Anúncios, e a tela do celular pede para terminar a configuração no aplicativo.
- O aceite dos termos no celular é Continuar e depois Aceitar, depois de ler o código QR.

## Scripts disponíveis

- Nenhum.

1. Não há script para executar.
