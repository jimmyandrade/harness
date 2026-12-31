---
locale: en
---

# relationship

Skills and agents of the `relationship` plugin, for the relationship with customers and community. How the skills relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### analisar-atendimento
- **Stability**: experimental
- **Description**: Analyze a recorded service conversation and guide the next one
- **Properties**:
  - Lives at `plugins/relationship/skills/analisar-atendimento/SKILL.md`
- **Test Criteria**:

### atender-cliente
- **Stability**: experimental
- **Description**: Lead a direct sale conversation from the funnel stage to closing and after sale, and choose the next step
- **Properties**:
  - Lives at `plugins/relationship/skills/atender-cliente/SKILL.md`, at version 0.1.0
  - Takes the stage from `diagnosticar-funil` when the project has the resources of that funnel
  - Treats a conversation as stalled 24 hours after our last message, by default
  - Writes through `redigir-mensagem-para-uma-pessoa` and records through `definir-negociacao`
- **Test Criteria**:

### configurar-agente-de-ia-no-whatsapp
- **Stability**: experimental
- **Description**: Set up the AI agent that answers customers on WhatsApp
- **Properties**:
  - Lives at `plugins/relationship/skills/configurar-agente-de-ia-no-whatsapp/SKILL.md`
- **Test Criteria**:

### criar-formulario-de-pesquisa
- **Stability**: experimental
- **Description**: Build a form survey to learn about customers or the audience, with each question tied to a decision, and read the answers
- **Properties**:
  - Lives at `plugins/relationship/skills/criar-formulario-de-pesquisa/SKILL.md`
  - Drops a question that feeds no persona field and no decision, and does not ask again what an earlier survey answered
  - Keeps a question that applies only to some people in a section that only they see, and sets the limit of options in the form too
  - Asks for personal data only when the decision depends on it, with a way not to answer
  - Checks the published form in a window with no login before the link goes out, and publishes only after a yes
  - Follows `criar-enquete` for the hypotheses and for the verdict on the answers
  - Starts a persona survey from the output model `questionario-de-persona`, with the city, the regions and the price ranges asked every time or read from the latest persona survey, as a parameter decides, and sums up the answers with the output model `perfil-de-pessoa`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses a social media poll, an application, and answering the survey of another organization
  - [ ] A real survey is built with the skill

### definir-feedback-de-cliente
- **Stability**: experimental
- **Description**: Record the feedback of a customer
- **Properties**:
  - Lives at `plugins/relationship/skills/definir-feedback-de-cliente/SKILL.md`
  - Follows the output model `registro-de-feedback`: every fact goes to its own property, with the product as a relation, and the page body keeps only the filling guidance
  - Records the reply that was really sent in the loop closure, apart from the suggested one
  - Records what the person tells about their life, such as a trip, on the page of the person, and turns it into a content idea when it works as a question for more people
- **Test Criteria**:

### diagnosticar-funil
- **Stability**: experimental
- **Description**: Say in which stage of a funnel a case is, and why, for a sale to a company, a sale to a person, and the experience of a customer
- **Properties**:
  - Lives at `plugins/relationship/skills/diagnosticar-funil/SKILL.md`
  - Chooses the funnel first, and treats a social network as a channel, not as a funnel
  - Reads the stages only from the learning resources that the project names for that funnel, and stops and asks when there are none
  - Chooses the stage from what already happened in the case, and justifies it with the evidence
  - Says the stage is uncertain, what is missing and the next question or action when the evidence does not support one
  - Puts the funnel, the stage and the evidence in the final answer every time, even when the delivery is only a ready message
  - Leaves the count of visits in a stand to `registrar-funil-da-expografia`
- **Test Criteria**:
  - [x] The skill is present at that path, with one eval per funnel
  - [x] The description refuses registering the opportunity, writing the message, and creating the task
  - [ ] A real case of each funnel is diagnosed

### registrar-atendimento
- **Stability**: experimental
- **Description**: Record a spoken service conversation with its raw transcript, audio, and briefing
- **Properties**:
  - Lives at `plugins/relationship/skills/registrar-atendimento/SKILL.md`
- **Test Criteria**:

### registrar-pesquisa
- **Stability**: experimental
- **Description**: Record in the survey list a form survey that the company answered or created
- **Properties**:
  - Lives at `plugins/relationship/skills/registrar-pesquisa/SKILL.md`
  - Writes the page with the output model `registro-de-pesquisa`
  - Copies the answers that were sent, or the form as it was published, and not the draft
  - Keeps one page per edition of a survey, linked from the page of the event, the purchase, or the partner
  - Leaves out the personal data of who answered
  - Keeps in properties what filters the list, and proposes the missing ones with a specific name
  - Creates no list and no property without a yes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses a social media poll and the feedback of a customer
  - [ ] A real survey is recorded with the skill

### responder-pesquisa-de-feedback
- **Stability**: experimental
- **Description**: Answer, on behalf of the company, a feedback survey that an organization, a supplier, or a partner sent
- **Properties**:
  - Lives at `plugins/relationship/skills/responder-pesquisa-de-feedback/SKILL.md`
  - Reads every question on every page before writing an answer, and submits nothing while reading
  - Takes the opinions from what the team already said, and marks as a suggestion a score that nobody gave
  - Shows every answer, says what could identify the company in an anonymous survey, and submits only after a yes to the submission
  - Asks the person for their own data, such as gender and schooling, and keeps it out of the record
  - Records the time and the answers with `registrar-pesquisa`, or in a comment on the page of the event, the purchase, or the partner when the project has no survey list
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses an application, the feedback of a customer, and creating a poll
  - [x] A second real survey, about the profile and the needs of the company, is answered with the skill
