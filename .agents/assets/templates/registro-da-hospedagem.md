---
name: registro-da-hospedagem
description: Formato do texto que fica no registro de uma hospedagem candidata ou usada, com o link com datas, o preço, a nota, as avaliações baixas lidas, o anfitrião, o que falta confirmar e o estado da triagem.
metadata:
  version: "0.3.0"
---

## Contexto

Use este modelo para o texto livre que acompanha a hospedagem no banco de dados, tanto a candidata de uma cotação quanto a que a pessoa usou. As habilidades `cotar-hospedagem` e `definir-hospedagem` leem este modelo quando gravam o registro. O texto serve para a próxima busca não reler a plataforma.

## Formato

Em um parágrafo por tema, nesta ordem:

- Estado: <em cotação, em análise, em espera, aprovada, reserva pedida, reservada com o código, ou um final: reprovada com o motivo, cancelada, concluída>. Cancelada só vale para a reserva efetuada e depois cancelada. A data da reserva fica na propriedade própria, nunca neste texto.
- Link: <o link do anúncio com as datas e os hóspedes; sem datas quando a estadia já passou>.
- Preço e nota: <total do período, diária média, nota e número de avaliações, com a faixa de estrelas>.
- O que tem: <cama, ar-condicionado, estacionamento e o horário, e o que mais pesa para quem viaja>.
- Anfitrião: <nome, anos, o ID do perfil quando há, a resposta às avaliações baixas>.
- Avaliações baixas lidas: <data da leitura, o que cada uma diz, inteiras>.
- Distância: <em km até o compromisso, medida ou estimada>.
- Falta confirmar: <o que só o anfitrião responde>.

O complemento do endereço guarda só o complemento do endereço. As propriedades da hospedagem ficam preenchidas: o check-in e o check-out com data e hora, os hóspedes, o anfitrião quando se sabe quem é, o endereço, o código da reserva, o acesso, com o meio de cada camada (garagem e unidade) e as instruções sem senha, e a política de reembolso, com a data da reserva, até quando o reembolso é integral e parcial e o percentual do parcial.

## Estilo

Texto direto, em frases curtas, sem opinião sem fonte. Cada número leva a unidade. O que não se sabe fica em "Falta confirmar", e não se inventa.
