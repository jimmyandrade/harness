---
name: questionario-de-persona
description: Formato do questionário para conhecer uma buyer persona, com as configurações do formulário, as perguntas com tipo e opções, e o campo do Canvas de Persona ou do perfil que cada resposta preenche.
metadata:
  version: "0.1.0"
---

## Contexto

Use este modelo para montar um formulário que ajuda a conhecer uma persona. A habilidade `criar-formulario-de-pesquisa` lê este modelo como ponto de partida e tira a pergunta que já tem resposta ou que não apoia a decisão da pesquisa.

`Alimenta` diz o que a resposta preenche: o campo do Canvas de Persona e a seção do modelo `perfil-de-pessoa`. Essa linha é de quem monta e não aparece no formulário. A ligação é pelo texto da pergunta, porque o número muda quando uma pergunta entra ou sai.

O que está entre `<` e `>` vem dos parâmetros de `criar-formulario-de-pesquisa`.

## Configurações (recomendado)

- Coletar e-mail: **desligado**
- Perguntas obrigatórias: **todas**, exceto as marcadas como **(opcional)**
- Escalas: **1–5** (escala linear)

## Formato

### 1) Dados básicos

1. **Como você quer que a gente te chame? (nome, nome social ou apelido)** (resposta curta)
    - Alimenta: Nome, no Canvas; Dedo 1, no perfil
2. **Qual é a sua idade?** (múltipla escolha)
    - 16–19
    - 20–24
    - 25–29
    - 30–34
    - 35–39
    - 40–49
    - 50+
    - Prefiro não responder
    - Alimenta: Idade, no Canvas; Informações gerais, no perfil
3. **Profissão/cargo (o que mais te descreve hoje?)** (múltipla escolha)
    - Estudante
    - CLT
    - PJ / Autônome
    - Empreende / dona(o) de negócio
    - Artista / creator / freelancer criativo
    - Em transição / procurando trabalho
    - Outro: _
    - Alimenta: Profissão, no Canvas; Dedo 3, no perfil
4. **Se você mora em `<Cidade principal da pesquisa>`: em qual regional você mora?** (múltipla escolha)
    - `<cada item de Regiões da cidade principal>`
    - Não moro em `<Cidade principal da pesquisa>`, moro numa cidade vizinha
    - Moro em outra cidade: _
    - Alimenta: Cidade, no Canvas; Dedo 2, no perfil
5. **Se você marcou "Não moro em `<Cidade principal da pesquisa>`": onde você mora na região?** (múltipla escolha, numa seção que só essas pessoas veem)
    - `<cada item de Cidades vizinhas da pesquisa>`
    - Outra: _
    - Alimenta: Cidade, no Canvas; Dedo 2, no perfil
6. **Gênero / expressão (como você se reconhece?)** (múltipla escolha)
    - Mulher cis
    - Homem cis
    - Pessoa trans
    - Pessoa não-binária
    - Outra: _
    - Prefiro não responder
    - Alimenta: Gênero, no Canvas; Dedo 1, no perfil
7. **Orientação sexual** (múltipla escolha)
    - Lésbica
    - Gay
    - Bissexual
    - Pansexual
    - Assexual
    - Heterossexual
    - Outra: _
    - Prefiro não responder
    - Alimenta: sem campo no Canvas; Informações gerais, no perfil
8. **Status de relacionamento** (múltipla escolha)
    - Solteira(o)
    - Em relacionamento
    - Casada(o) / união estável
    - Prefiro não responder
    - Alimenta: Relacionamento, no Canvas; Dedo 4, no perfil
9. **Numa semana comum, por onde você costuma circular mais? (marque até 5)** (caixas de seleção)
    - Trabalho presencial / escritório
    - Faculdade / escola / curso
    - Coworking
    - Academia / pilates / yoga
    - Parque / rua / caminhada
    - Café / padaria
    - Restaurante / bar
    - Feira / mercado / supermercado
    - Brechó / shopping / rua de comércio
    - Estúdio / ateliê / ensaio (dança, música, arte)
    - Igreja / terreiro / espaço espiritual
    - Casa de amigas(os) / rolê na casa de alguém
    - Outro: _
    - Alimenta: sem campo no Canvas; Rotina, no perfil
10. **Em quais turnos você mais tá na rua?** (múltipla escolha)
    - Manhã
    - Tarde
    - Noite
    - Varia muito
    - Alimenta: sem campo no Canvas; Rotina, no perfil
11. **Cite pelo menos 3 lugares que você frequenta na sua cidade durante a semana** (resposta longa)
    - Alimenta: sem campo no Canvas; Rotina, no perfil

### 2) Bio + Declaração/Comportamento (sucinto)

1. **Qual dessas frases parece mais com a sua bio hoje?** (múltipla escolha)
    - "Sou prática(o), mas gosto de um detalhe fora do óbvio."
    - "Uso roupa como linguagem/identidade; preciso me reconhecer no espelho."
    - "Priorizo conforto e presença, sem abrir mão de estética."
    - "Meu estilo muda por fase/humor; gosto de experimentar."
    - "Tenho um visual mais clássico, mas curto tensionar com algo diferente."
    - Outra: _
    - Alimenta: Declaração/Comportamento, no Canvas; Como consome moda, no perfil
2. **Como você gosta que as pessoas te vejam quando você se veste? (marque até 2)** (caixas de seleção)
    - Confiante
    - Elegante
    - Autoral / diferente
    - Sexy / provocativa(o)
    - Neutra(o) / agênero
    - Confortável / "livre"
    - Misteriosa(o)
    - Outra: _
    - Alimenta: Declaração/Comportamento, no Canvas; Como consome moda, no perfil

### 3) Personalidade (espectros, em escala)

*(Escala 1–5: 1 = totalmente à esquerda / 5 = totalmente à direita)*

As quatro alimentam Personalidade, no Canvas, e Identidade e autopercepção, no perfil.

1. **Sociabilidade: Extrovertida ↔ Introvertida** (escala 1–5)
2. **Sensibilidade: Racional ↔ Sensível** (escala 1–5)
3. **Ousadia: Conservador ↔ Ousado** (escala 1–5)
4. **Método: Prático ↔ Metódico** (escala 1–5)

### 4) Interesses / Hobbies

1. **O que você curte fazer e que tipos de lugares você costuma escolher pra lazer e diversão?** (caixas de seleção)
    - Música / shows
    - Festas / rolês noturnos / pista / evento noturno
    - Arte / exposições / museus / centro cultural
    - Cinema / séries / teatro
    - Moda / styling
    - Evento de moda / feira criativa
    - Brechó / garimpo / feira
    - Viagem
    - Gastronomia / bar / restaurante
    - Café
    - Academia / esporte
    - Natureza
    - Parque / rua / praça
    - Leitura
    - Games
    - Casa de amigas(os) / encontro em casa
    - Outro: _
    - Alimenta: Interesses/Hobbies, no Canvas; Informações gerais, no perfil
2. **Me indica até 3 lugares que a gente precisa conhecer aí na sua cidade pra viver bons momentos e chegar causando** (resposta longa)
    - Alimenta: sem campo no Canvas; Informações gerais, no perfil
3. **Quando você cola nesses lugares, como você costuma se vestir?** (múltipla escolha)
    - Básico bem resolvido
    - Mais arrumada(o), com peça de destaque
    - Mais confortável, sem pensar muito
    - Alterna muito conforme o humor
    - Tenho um "uniforme" que repito
    - Outro: _
    - Alimenta: sem campo no Canvas; Como consome moda, no perfil
4. **Me conta um look completo que você vestiria pra chegar e marcar presença num rolê** (resposta longa)
    - Texto de apoio: *Como se a gente fosse se arrumar junto: quais peças você escolhe (de cima a baixo), qual calçado, quais acessórios, e o que nesse look faz você se reconhecer e se sentir forte?*
    - Alimenta: sem campo no Canvas; Como consome moda, no perfil

### 5) Metas

1. **O que mais tá te movendo agora? (marque até 2)** (caixas de seleção)
    - Ganhar mais dinheiro / estabilidade
    - Ser reconhecida(o) pelo que faz
    - Ter mais liberdade (tempo/rotina)
    - Viver mais experiências (viagem, cultura)
    - Construir identidade/estilo próprio
    - Cuidar de saúde/corpo/energia
    - Pertencer a uma cena/comunidade
    - Outro: _
    - Alimenta: Metas, no Canvas; Identidade e autopercepção, no perfil

### 6) Mídias e formato de comunicação

1. **Onde você mais descobre marcas/looks? (marque até 2)** (caixas de seleção)
    - Instagram
    - TikTok
    - Pinterest
    - YouTube
    - Indicação de amigas(os)
    - Feira/evento presencial
    - Loja física
    - Outro: _
    - Alimenta: Mídias e Formato de comunicação, no Canvas; Como consome moda, no perfil
2. **O que te convence mais quando você consome conteúdo de marca?** (múltipla escolha)
    - Foto editorial/lookbook
    - Vídeo "look em movimento"
    - Prova real em corpos diferentes
    - Bastidores (processo, ateliê)
    - Story com fala direta (sem muita edição)
    - Depoimento de cliente
    - Outro: _
    - Alimenta: Mídias e Formato de comunicação, no Canvas; Como consome conteúdo nas redes sociais, no perfil

### 7) Desafios + fricções

1. **Qual é a maior dificuldade na hora de comprar roupa hoje?** (múltipla escolha)
    - Caimento/modelagem (não veste como deveria)
    - Não acho peças agênero/neutras que me representem
    - Preço vs qualidade não fecha
    - Tamanho/grade inconsistente
    - Falta de durabilidade/acabamento
    - Medo de errar comprando online
    - Atendimento/julgamento no ponto de venda
    - Outro: _
    - Alimenta: Desafios, no Canvas; Como consome moda, no perfil
2. **Quais partes do corpo mais impactam o caimento pra você? (marque até 2)** (caixas de seleção)
    - Ombro
    - Peito/busto
    - Cintura
    - Quadril
    - Coxa
    - Comprimento (manga/perna)
    - Nada específico
    - Alimenta: Desafios, no Canvas; Como consome moda, no perfil

### 8) Motivações

1. **Quando você compra uma peça, o que pesa mais na decisão?** (múltipla escolha)
    - Me reconhecer (identidade)
    - Me sentir confiante
    - Me sentir desejada(o)/potente
    - Conforto e praticidade
    - Qualidade/durabilidade
    - Exclusividade/autoral
    - Outro: _
    - Alimenta: Motivações, no Canvas; Como consome moda, no perfil
2. **O que mais faz uma peça "valer o preço" pra você? (marque até 2)** (caixas de seleção)
    - Modelagem que funciona no meu corpo
    - Tecido e acabamento
    - Durabilidade / manutenção fácil
    - Conceito/história
    - Experiência de compra/atendimento
    - Detalhes (ex.: botão extra, fragmento colecionável, etc.)
    - Garantia/cuidados claros
    - Alimenta: Motivações, no Canvas; Como consome moda, no perfil
3. **Em média, quanto você costuma investir num look completo?** (múltipla escolha)
    - `<cada item de Faixas de investimento num look>`
    - Prefiro não responder
    - Alimenta: sem campo no Canvas; Como consome moda, no perfil
4. **Em média, quanto você costuma investir numa peça?** (múltipla escolha)
    - `<cada item de Faixas de investimento numa peça>`
    - Prefiro não responder
    - Alimenta: sem campo no Canvas; Como consome moda, no perfil

### 9) Marcas favoritas

1. **Que tipo de marca te inspira mais? (marque até 2)** (caixas de seleção)
    - Streetwear
    - Alfaiataria contemporânea
    - Moda autoral/conceitual
    - Minimalismo/clean
    - Fashion experimental/maximalista
    - Fetichista/clubwear
    - Praia/verão
    - Outra: _
    - Alimenta: Marcas Favoritas, no Canvas; Como consome moda, no perfil
2. **Cite até 3 marcas/lojas/perfis que você ama** (resposta curta)
    - Alimenta: Marcas Favoritas, no Canvas; Como consome moda, no perfil

### 10) Características-chave

1. **Quais 3 palavras te descrevem melhor? (marca só 3)** (caixas de seleção)
    - Direta(o)
    - Sensível
    - Intens@
    - Prática(o)
    - Estética apurada
    - Discreta(o)
    - Ousada(o)
    - Metódica(o)
    - Livre
    - Clássica(o)
    - Outra: _
    - Alimenta: Características-chave, no Canvas; Identidade e autopercepção, no perfil

### 11) Pergunta ouro (1 aberta)

1. **Se você pudesse mudar UMA coisa na moda pra te atender melhor, o que seria?** (resposta longa)
    - Alimenta: Declaração/Comportamento, no Canvas; Como consome moda, no perfil

## Mapa para preencher o Canvas de Persona

Dois campos do Canvas não vêm de pergunta: quem monta a persona os preenche.

- **Prioridade**
- **Foto**

Os outros campos, na ordem do Canvas:

- **Nome / Idade / Profissão / Cidade / Gênero / Relacionamento:** seção 1
- **Declaração/Comportamento:** seções 2 e 11
- **Personalidade:** seção 3
- **Interesses/Hobbies:** seção 4
- **Metas:** seção 5
- **Mídias e Formato de comunicação:** seção 6
- **Desafios:** seção 7
- **Motivações:** seção 8
- **Marcas Favoritas:** seção 9
- **Características-chave:** seção 10

## Estilo

O texto das perguntas fala com quem responde, no tom de voz da marca. A pergunta sem opção "Outro", "Nada específico" ou "Prefiro não responder" ganha uma quando alguém pode não se encaixar.

O limite do enunciado, como "marque até 2", também entra na validação do formulário.

A faixa de 16 a 19 anos inclui menores de idade. Com menores no público, tire as perguntas de dado pessoal, como a orientação sexual, ou comece a pesquisa em 18 anos.
