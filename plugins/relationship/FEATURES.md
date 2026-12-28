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
  - Lives at `plugins/relationship/skills/analisar-atendimento/SKILL.md`, which the `core` also loads until 2.0
- **Test Criteria**:

### atender-cliente
- **Stability**: experimental
- **Description**: Lead a direct sale conversation from the funnel stage to closing and after sale, and choose the next step
- **Properties**:
  - Lives at `plugins/relationship/skills/atender-cliente/SKILL.md`, which the `core` also loads until 2.0, at version 0.1.0
  - Treats a conversation as stalled 24 hours after our last message, by default
  - Writes through `redigir-mensagem-para-uma-pessoa` and records through `definir-negociacao`
- **Test Criteria**:

### configurar-agente-de-ia-no-whatsapp
- **Stability**: experimental
- **Description**: Set up the AI agent that answers customers on WhatsApp
- **Properties**:
  - Lives at `plugins/relationship/skills/configurar-agente-de-ia-no-whatsapp/SKILL.md`, which the `core` also loads until 2.0
- **Test Criteria**:

### definir-feedback-de-cliente
- **Stability**: experimental
- **Description**: Record the feedback of a customer
- **Properties**:
  - Lives at `plugins/relationship/skills/definir-feedback-de-cliente/SKILL.md`, which the `core` also loads until 2.0
  - Follows the output model `registro-de-feedback`: every fact goes to its own property, with the product as a relation, and the page body keeps only the filling guidance
  - Records the reply that was really sent in the loop closure, apart from the suggested one
- **Test Criteria**:

### registrar-atendimento
- **Stability**: experimental
- **Description**: Record a spoken service conversation with its raw transcript, audio, and briefing
- **Properties**:
  - Lives at `plugins/relationship/skills/registrar-atendimento/SKILL.md`, which the `core` also loads until 2.0
- **Test Criteria**:
