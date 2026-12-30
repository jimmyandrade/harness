# Funcionalidade: Preencher o cronograma de toda oportunidade

## Regra: O cronograma não espera a participação

### Exemplo: Oportunidade de que o negócio não vai participar

- Dado que a oportunidade está cadastrada, o negócio não vai participar e não há ponto de contato
- E que a fonte traz o encerramento das inscrições e o horário do evento
- Quando a habilidade preenche o cronograma
- Então grava as etapas do encerramento das inscrições, da abertura e do fechamento
- E liga cada etapa só à oportunidade
- E não cria ponto de contato nem evento na agenda

### Exemplo: Ponto de contato criado depois

- Dado que as etapas estão ligadas só à oportunidade
- Quando o ponto de contato da oportunidade passa a existir
- Então as etapas recebem o vínculo com ele
- E nenhuma etapa é criada de novo

## Regra: A etapa só nasce de uma data da fonte

### Exemplo: Montagem sem data

- Dado que a fonte traz o horário do evento e não informa a montagem
- Quando a habilidade preenche o cronograma
- Então não cria a etapa de montagem
- E a resposta diz que a fonte não informa a montagem e por qual canal perguntar

### Exemplo: Fonte só com os dias do evento

- Dado que a fonte traz dois dias de evento, sem horário
- Quando a habilidade preenche o cronograma
- Então grava a etapa de abertura de cada dia, sem horário

## Regra: O marco sem tipo próprio não muda a lista

### Exemplo: Resultado da seleção

- Dado que a lista não tem um tipo para o resultado da seleção
- E que ela tem um tipo genérico de atividade
- Quando a habilidade grava a etapa do resultado
- Então usa o tipo genérico e diz no nome da etapa qual é o marco
- E não cria opção na lista

## Regra: O marco fora dos dias do evento não é divergência

### Exemplo: Inscrição que encerra antes do evento

- Dado que a inscrição encerra semanas antes do evento
- Quando a habilidade grava a etapa
- Então a data da oportunidade fica como está
