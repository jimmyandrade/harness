---
locale: en
---

# legal

Skills of the `legal` plugin, for legal work: contracts and terms, legal opinions with the text of the law, and the registration and defense of a trademark. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### definir-contrato
- **Stability**: experimental
- **Description**: Draft, record, review, and update a contract or a term, such as a space assignment, a fair participation, a partnership, or an image release
- **Properties**:
  - Lives at `plugins/legal/skills/definir-contrato/SKILL.md`
  - Keeps each contract in `Lista de contratos` from the first draft, with its stage
  - Asks who hires and who is hired before it writes, and treats a payment as a hypothesis
  - Fills the parties from the lists of companies and people, and links the contact point, the people, the pieces, and the looks
  - Sends the draft to the agent in `Agente de revisão jurídica` before the signature, and only the person approves sending it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A draft with parties that nobody confirmed says that it depends on the confirmation
