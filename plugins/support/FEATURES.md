---
locale: en
---

# support

Skills of the `support` plugin, to solve a reported problem: the investigation, the knowledge-base article that answers the question, and the screenshot of each step. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### capturar-tela-de-passo-a-passo
- **Stability**: experimental
- **Description**: Capture the screenshot of each on-screen step with the step state in view, the loading finished, and personal data covered
- **Properties**:
  - Lives at `plugins/support/skills/capturar-tela-de-passo-a-passo/SKILL.md`
  - Waits for the page to finish loading, looks at the capture itself, and captures again when a photo came out blank
  - Captures each state of a case side by side and the reference design, not only the steps
  - Covers names, emails, phones, and other personal data before delivering, or leaves the image out
  - Tries every browser of the session before leaving a step without a screenshot, and says which step stayed without one
  - Asks the person for a photo on a physical-device step instead of looking for a screen
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the visual proof of a pull request and uploading the image

### definir-artigo-da-base-de-conhecimento
- **Stability**: experimental
- **Description**: Create, review, and update the knowledge-base article that answers a practical usage question
- **Properties**:
  - Lives at `plugins/support/skills/definir-artigo-da-base-de-conhecimento/SKILL.md`
  - Reads the data source name, the field names, the initial status, the top notice, and the article sections from the project instructions
  - Searches the existing articles by question, variations, and topic, and updates the one that already answers
  - Keeps one question per article and links neighboring articles through the related field
  - Follows capturar-tela-de-passo-a-passo for each on-screen step, uploads the image, and places it right below the step with a caption of what the screen shows
  - Turns acceptance criteria from a skill or playbook into a checklist, a warning, or a step, never BDD inside the article
  - Writes without technical jargon, names the database, page, or property the person sees, and explains the difference between similar databases when it avoids a mistake
  - Reads the page in `Fonte de estratégia e cultura`, when the project sets one, before an article that guides a decision or a behavior
  - Sends instructions for the AI to criar-habilidade, a person's experience to definir-historia-de-usuario, and a delivery to definir-tarefa
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing a skill, a playbook, a user story, and a task

### investigar-problema
- **Stability**: experimental
- **Description**: Investigate a reported problem with a task, facts, checked hypotheses, and feedback to the reporter, then offer an article and a post-mortem
- **Properties**:
  - Lives at `plugins/support/skills/investigar-problema/SKILL.md`
  - Finds or creates the task first, and links it in every progress update
  - Gathers facts before hypotheses, including the reporter's screenshots, and separates what was seen from what is assumed
  - Checks each hypothesis at the source and changes nothing without the person's yes
  - Records the cause, evidence, and next step on the task, and replies to the reporter with the link
  - Asks at the end whether to write each item in `Registros ao fim da investigação`, through `definir-artigo-da-base-de-conhecimento` and `definir-post-mortem`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the article, the post-mortem, and fixing code
