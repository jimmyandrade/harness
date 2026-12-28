---
locale: en
---

# home

Skills of the `home` plugin, for the home of a person, starting with the occurrences on the condominium portal. How they relate is in `README.md`, in this folder.

## Features

### abrir-ocorrencia-no-condominio
- **Stability**: experimental
- **Description**: Open, correct and follow up an occurrence on the portal of a condominium, such as Bydoor
- **Properties**:
  - Lives at `plugins/home/skills/abrir-ocorrencia-no-condominio/SKILL.md`, in the `home` plugin, which the `core` also loads until 2.0, at version 0.2.0
  - Checks the sequence of times with the person before writing, because the portal does not let anyone edit what is registered
  - Separates facts from numbered requests, puts first what is lost with time, and accuses nobody
  - Confirms a day said by half, such as "on Friday", and the day of a forwarded message before writing the date
  - Fills and reads the Bydoor form, and lists the occurrences, with `scripts/bydoor_occurrence.js`, which never submits
  - Shows the filled form with every attached file before asking to open it, and reports the protocol read from the list
  - Corrects through a reply in the same occurrence, so the protocol and the opening time stay
  - Leaves the attachment to anexar-arquivo, the email to enviar-email, and the notice to neighbors to enviar-mensagem-no-whatsapp
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the email to the administration, the notice to neighbors, and legal advice
