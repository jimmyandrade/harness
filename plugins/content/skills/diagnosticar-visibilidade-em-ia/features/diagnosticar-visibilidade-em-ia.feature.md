# Funcionalidade: Diagnosticar a visibilidade da marca em busca e em respostas de IA por sazonalidade

A skill lê o que as IAs leem na loja e entrega ações priorizadas para uma janela sazonal, cada uma com o motivo e a medida que vai mostrar o efeito. Ela não altera a loja, não calcula número e não decide mídia paga nem meta.

## Regra: O diagnóstico parte de uma janela sazonal

### Exemplo: Janela pedida pelo nome

- Dado que a pessoa pede o diagnóstico para a Black Friday
- Quando a skill começa
- Então ela acha o início e o fim da janela por `procurar-data-significativa`
- E diz quantos dias faltam para o início

### Exemplo: Pedido sem janela

- Dado que a pessoa pede o diagnóstico sem dizer a sazonalidade nem o período
- Quando a skill começa
- Então ela pergunta a janela e para

## Regra: O que as IAs leem é lido, não suposto

### Exemplo: Item publicado

- Dado que o checklist do canal agêntico mostra 5 de 14 itens da base de conhecimento publicados
- Quando a skill confere a base de conhecimento
- Então ela marca a superfície como incompleta e conta os 9 itens que faltam
- E não diz que as IAs já leem a base

### Exemplo: Superfície que não deu para ler

- Dado que a skill não consegue ler os dados estruturados das páginas
- Quando ela monta o diagnóstico
- Então marca a superfície como não lida
- E não a trata como em ordem

## Regra: Cada ação tem motivo, medida e responsável

### Exemplo: Ação sem medida

- Dado que uma ação não tem uma métrica de `medir-visibilidade-em-ia` que mostre o efeito
- Quando a skill monta o plano
- Então a ação não entra no plano

### Exemplo: Texto e arte

- Dado que uma ação pede a página de uma sazonalidade
- Quando a skill entrega o plano
- Então o texto vai para `redigir-com-tom-de-voz` e a arte para quem a faz
- E a skill não escreve o texto nem altera a loja

## Regra: Os números vêm de `medir-visibilidade-em-ia`

### Exemplo: Pedido de número

- Dado que o plano precisa das sessões de IA da janela anterior
- Quando a skill precisa do número
- Então ela o pede a `medir-visibilidade-em-ia`
- E não o calcula

### Exemplo: Sem medição

- Dado que ainda não há medição de visibilidade
- Quando a skill monta o plano
- Então ela diz que a visibilidade não foi medida
- E a primeira ação do plano é medir a linha de base

## Regra: Prompts e presença física são hipóteses

### Exemplo: Prompts-alvo

- Dado que o negócio ainda não tem a lista de prompts monitorados
- Quando a skill propõe os grupos sem marca, de sazonalidade e de presença física
- Então ela os apresenta como hipótese
- E diz que a lista final é dado do negócio

### Exemplo: Presença física

- Dado que o negócio tem loja ou pop-up
- Quando a skill propõe perfil em mapas, imprensa local e páginas de evento
- Então ela os apresenta como hipótese de ativo de visibilidade
- E diz que a medição é que valida

## Regra: O nome do produto é conferido contra colisão de busca

### Exemplo: Nome limpo

- Dado que a janela vai promover um produto com um nome novo
- Quando a skill busca o nome sozinho e junto do nome da marca, com o SafeSearch ligado e desligado
- Então os resultados são do produto, da marca ou de um sentido inofensivo da palavra
- E o veredito do nome é limpo, com as buscas feitas e o país e o idioma

### Exemplo: Resultado oculto pelo SafeSearch

- Dado que, com o SafeSearch ligado, a busca do nome junto da marca mostra resultados ocultos
- Quando a skill confere com o SafeSearch desligado, lendo só o título, o endereço e o trecho da lista
- Então o resultado que aparece é de conteúdo adulto
- E o veredito do nome é colide, com a evidência
- E a skill não abre nenhuma página adulta

### Exemplo: Nome ambíguo

- Dado que a busca do nome mostra personagem de ficção e outra marca, sem conteúdo adulto
- Quando a skill dá o veredito
- Então ele é ambíguo
- E a ação proposta é desambiguar com o tipo do produto e a marca no título, ou mudar o nome

### Exemplo: Quem decide o nome

- Dado que o veredito de um nome é colide
- Quando a skill entrega o plano
- Então a ação é mudar o nome, e a decisão é da pessoa
- E o parecer de marca vai para a `propriedade-industrial`, a origem da palavra para a `curadoria-de-referencias-culturais` e o novo nome para a `direcao-criativa`

### Exemplo: Uma busca é uma amostra

- Dado que a skill fez a busca uma vez, no país e no idioma da pessoa
- Quando ela entrega o veredito
- Então diz que o resultado varia por lugar e idioma
- E que a conferência vale para o público que a pessoa informou

## Regra: A skill não decide mídia paga nem meta

### Exemplo: Pedido de verba

- Dado que a pessoa pergunta quanto investir em mídia paga na janela
- Quando a skill responde
- Então ela devolve o diagnóstico
- E diz que a verba e a meta são decisão da pessoa
