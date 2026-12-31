---
locale: en
---

# contacts

Skills of the `contacts` plugin, for contacts: companies, people, their social profiles, the history of what was talked and agreed with them, and how to mention a person. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### definir-empresa
- **Stability**: experimental
- **Description**: Register, update, validate, or consolidate a company, including a supplier
- **Properties**:
  - Lives at `plugins/contacts/skills/definir-empresa/SKILL.md`
  - Reads the company list, its property names, and its options from the data mapping of the project, when the person does not name another list
  - Leaves the existence check to identificar-duplicata, spelling to definir-grafia, the social profile to definir-perfil-social, and merging the same item to mesclar-registro
  - Requires a responsible person when validating an active, potential, or relevant supplier for a quote, purchase, partnership, or commercial relationship
  - Supports a minimal payment-recipient record from evidenced identity after deduplication, returns its page to the caller, and keeps a missing site and legal name pending, and a missing contact only for a continuing relationship, without declaring commercial validation complete
  - Prefers a manager, commercial representative, seller, owner, or the contact who handles service
  - Adds the supplier option to the audience type when that fits, without removing the values already there
  - Checks the related companies on the person and relates the company when that inverse link is missing
  - Uses notes only to qualify the role, context, pending item, or certainty, and does not treat the owners or the reviewer as that person
  - Records, on every run that writes the company, the run date and the skill name and version in the AI review date and version properties named by the data mapping, and treats a company with an empty review date as still to review
  - Relates the company to this skill's page in the skills list when the data mapping has the one-way reviewing-skill relation, and then keeps only the version number in the review version text
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses an existence-only check, spelling, social-profile normalization, merging the same item, and deleting without an order
  - [ ] A payment recipient identified by name and company identifier is registered without inventing a responsible contact and returned for linking to the payment
  - [ ] A company the skill writes gets the run date and `definir-empresa` with its version in the AI review properties, and a run over pending companies filters by the empty review date

### definir-negociacao
- **Stability**: experimental
- **Description**: Record a conversation with a company or a person in the discussion of the right page, and consult the project sources before asking a fact the conversation already answered
- **Properties**:
  - Lives at `plugins/contacts/skills/definir-negociacao/SKILL.md`
  - Reads the names of the lists and of the linking properties from the project instructions, and stops when the negotiation list is not in the connected workspace
  - Keeps a conversation tied to a deal, such as a quote, proposal, partnership or sale, on the negotiation page, and any other conversation on the discussion of the person page, without creating a negotiation
  - Writes one dated comment per date or block of messages, with the channel and who spoke, and reads the existing comments first so a message is not repeated
  - Registers the exchange in the same round as the sending, without asking, and says what it registered, with the page link, and what it did not
  - Calls the database lookup skill when the name of a list is neither in the mapping nor in the parameters, before stopping to ask
  - Checks the comments, the schedule, the registrations, the opportunity pages and the email before asking, and asks only what no source answers
  - Shows both versions with source and date when two sources disagree, and never picks one
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] The scenarios in `features/` pass in a real measurement

### definir-perfil-social
- **Stability**: experimental
- **Description**: Normalize a social profile when registering or consolidating it
- **Properties**:
  - Lives at `plugins/contacts/skills/definir-perfil-social/SKILL.md`
  - Creates the profile from the template of its channel and titles a WhatsApp profile with the number in international format
  - Reads the social profile list and its property names from the data mapping of the project, when the person does not name another list
  - Runs when a social profile is registered or consolidated, and leaves the existence check to identificar-duplicata and the page merge to mesclar-registro
  - Does not treat a single profile as proof the person is unique; the related person check stays with identificar-duplicata, and two records of the same person go to mesclar-registro
  - Writes the title as the normalized canonical identifier: a handle without @, in lowercase, and without spaces
  - Stores a website's full URL on the profile URL property, and keeps that URL out of the title
  - Records useful search forms in Variações de nome as a bullet list, one name per item, each item ending with a semicolon, including an @ form, letter case, a nickname, an alternate URL of the same origin, and forms with and without an acronym or a year
  - Links a similar but different profile in Não confundir com immediately, adds a clarifying search form, asks before saving when the pages are uncertain, and proposes the property when it is missing
  - Keeps each profile on its own canonical record
  - Does not only check existence, merge a record from another list, lock a person's or company's spelling, or delete without an order
  - When a spelling screenshot shows a missing profile, creates that profile, writes the fields the screenshot shows, stores the screenshot in the screenshots property, and relates the person
  - Records on the profile when the person stopped following it and why, in the person's words, asks for a missing reason instead of guessing it, proposes the reason property when it is missing, and keeps the old reason when the person follows the profile again
  - Never follows or unfollows anyone on the network
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses an existence-only check, merging a record from another list, locking a person's or company's spelling, and deleting without an order

### definir-pessoa
- **Stability**: experimental
- **Description**: Register or update a person
- **Properties**:
  - Lives at `plugins/contacts/skills/definir-pessoa/SKILL.md`
  - Names the file of a local person record by a parameter, the email by default, and lets secondary identifiers point to the same file so a person never gets a second one
  - Creates the page from the template of the list of people and registers the WhatsApp the person gave as a social profile
  - Asks the person who uses the skill for the city when no source gives the locality, without blocking the registration
  - Reads the list of people and its property names from the data mapping of the project
  - Creates a missing person in the list of people when a spelling screenshot shows that person
  - Writes the full name as the person's name and keeps the handle out of that name
  - Relates the social profile after the profile exists, and leaves the profile to definir-perfil-social
  - Uses an existing person instead of creating another, and lists several matches without creating
  - Searches the list of people restricted to it, by name and phone, and leaves the store customer to definir-cliente-da-loja
  - Does not invent email, phone, pronouns, audience, or a company
  - Calculates the birth date when a source shows the birthday and the age completed on it, and records in a comment that it is deduced, with the source
  - Leaves citing a person with a real mention to mencionar-pessoa
  - Does not only check existence, lock the spelling of someone already listed, register the profile, register the company, or delete without an order
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses an existence-only check, locking the spelling of someone already listed, registering the profile, registering the company, and deleting without an order

### mencionar-pessoa
- **Stability**: experimental
- **Description**: Cite a person in a published text with a real mention instead of the name as text
- **Properties**:
  - Lives at `plugins/contacts/skills/mencionar-pessoa/SKILL.md`
  - Finds the ID in the person's record and writes the mention as the platform asks: Slack, GitHub, Jira, or Confluence
  - Writes the Confluence page body in HTML, because Markdown does not generate a mention
  - Searches the platform by email when the record has no ID, uses only a single result, and asks otherwise
  - Saves the ID it found in the record
  - Asks the author before adding mentions to a text published long ago
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the person and writing the text in the brand tone
