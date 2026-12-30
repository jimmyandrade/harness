# Funcionalidade: Completar o cronograma ao revisar a edição

## Regra: A data de um marco não fica só no comentário

### Exemplo: Datas só num comentário

- Dado que um comentário da edição traz o prazo da inscrição
- E que o cronograma da edição não tem essa etapa
- Quando a habilidade revisa a edição
- Então a etapa entra no cronograma por definir-cronograma
- E o comentário continua como está

### Exemplo: Mensagem nova da organização

- Dado que a organização mandou uma mensagem com um horário novo de montagem
- Quando a habilidade registra a mensagem
- Então o comentário guarda quem enviou, o canal e a data
- E a etapa de montagem recebe o horário novo por definir-cronograma
