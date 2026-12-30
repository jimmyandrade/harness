---
locale: en
---

# messages

Skills of the `messages` plugin, for WhatsApp, email, and Slack: reading, writing, sending, and correcting messages, sorting conversations, following up on replies, the format of a text sent through the browser, and the check of a link under suspicion. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### abordar-contato
- **Stability**: experimental
- **Description**: Find whether we already talked to a company, organization or person and, with no record, propose and send the first message
- **Properties**:
  - Lives at `plugins/messages/skills/abordar-contato/SKILL.md`
  - Starts from the sources that definir-negociacao checks, and never ends with "no record found"
  - Searches the site, social profile, public contact, next edition and application form, and says what it found with the links
  - Tries the application when the form is open, and proposes a direct contact on the channel where the organization answers
  - Writes the first message in first person by whoever signs, with name and role, and quotes who referred the brand only when the person said so, without their name or kinship
  - Introduces the company to an organization with why it got interested, the city where it produces, the slogan introduced by a sentence, a subject that starts with the brand and names the organization, and a warm closing, asking only for a reply
  - Proposes one message for the organization profile, in the plural, and another for the profile of whoever runs it, with that person's name
  - Sends the approved text itself through the channels in the configured order, and hands the ready text over only when none sends
  - Proposes a short message to the group when the organization answers in one, and records every exchange through definir-negociacao
  - Answers a cold contact in two stages: only the question of who is writing, signed by whoever speaks for the brand, then the explanation after the reply, with the brand's position on the service offered
  - Leaves the record of the exchange to definir-negociacao, the tone to redigir-com-tom-de-voz, and the application to inscrever-na-oportunidade
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording the exchange, writing in the brand tone, and applying

### acompanhar-resposta-no-whatsapp
- **Stability**: experimental
- **Description**: Follow whether a contact answered a WhatsApp message, with one routine that reads the conversations that expect an action
- **Properties**:
  - Lives at `plugins/messages/skills/acompanhar-resposta-no-whatsapp/SKILL.md`
  - Keeps one routine for all conversations, not one per contact
  - Warns after `Dias sem resposta para avisar`, and changes the label when the answer arrives
  - Tells an answer from a copy of our own message
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real answer is noticed by the routine

### acompanhar-retornos-pendentes
- **Stability**: experimental
- **Description**: Keep one routine per channel that watches waiting conversations, notices, and panel states, and hands the result to the session
- **Properties**:
  - Lives at `plugins/messages/skills/acompanhar-retornos-pendentes/SKILL.md`
  - Keeps the pending items in `Registro das pendências`
  - Checks an active conversation more often, and goes back to the usual pace later
  - Never writes the answer or types a password
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real pending answer is handed to the session

### anexar-arquivo-no-whatsapp
- **Stability**: experimental
- **Description**: Attach and send an approved original file on WhatsApp Web, and check that it went out
- **Properties**:
  - Lives at `plugins/messages/skills/anexar-arquivo-no-whatsapp/SKILL.md`
  - Sends the original file, never a screenshot of it
  - Sends an image as a photo and not as a sticker
  - Has the page script `whatsapp_attach.js`, with its test next to it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real file is sent and checked in the conversation

### bloquear-remetente-de-spam
- **Stability**: experimental
- **Description**: Classify spam senders with a decision tree, record each decision in the business's own database, and hand over the lists to paste into the sender block and the browser URL block of the Google admin console
- **Properties**:
  - Lives at `plugins/messages/skills/bloquear-remetente-de-spam/SKILL.md`
  - Reads the database of blocked senders, the free providers, the shared platforms, the official brands, and the mode of each node from the project instructions
  - Sends a company the person may have an account with to `definir-filtro-de-email`, without asking for the database
  - Cleans the pasted list, drops senders that already have a decision, and never blocks the domain of a free provider or a shared platform
  - Blocks the address and the domain of a brand imitation without asking, and asks about each dedicated domain after looking for evidence in the mailbox and on the company site
  - Mirrors every domain of the browser URL block into the sender block, without scheme or path, when the project asks for it
  - Builds every list with a tested script, sorted alphabetically, without repeats and without what the admin screen already has
  - Keeps a cancelled subscription in the same database under its own node, never in a block list, and asks before blocking a sender that is only there
  - Asks who decided and never assumes it, stores the value so no tool turns it into a link, keeps the browser URL block as yes, no or maybe, and records each decision with the node, the reason, and when, and hands over one list per admin screen, with the link of each screen read from the project instructions, without changing the admin console
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses mailbox filters, marking a message as spam, and saving the setting in the admin console

### comparar-mensagem-enviada
- **Stability**: experimental
- **Description**: Find the message a person sent from a draft, and compare it with the draft part by part
- **Properties**:
  - Lives at `plugins/messages/skills/comparar-mensagem-enviada/SKILL.md`
  - Reads the sent message instead of asking for it
  - Passes what changed to the vocabulary when `Retroalimentar o vocabulário` is `sim`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real edited draft is compared with what was sent

### conferir-mensagem-contra-a-conversa
- **Stability**: experimental
- **Description**: Check each question and statement of a message against the conversation and the sources before showing it
- **Properties**:
  - Lives at `plugins/messages/skills/conferir-mensagem-contra-a-conversa/SKILL.md`
  - Takes out what was already said or answered, also by another person of the same organization
  - Separates requests from offers
  - Leaves the tone and the sending to other skills
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real draft loses a question the contact had answered

### corrigir-mensagem-enviada
- **Stability**: experimental
- **Description**: Correct a WhatsApp message that was already sent, by editing it in time or offering another way
- **Properties**:
  - Lives at `plugins/messages/skills/corrigir-mensagem-enviada/SKILL.md`
  - Edits only within the 15 minutes that WhatsApp allows
  - After that, offers to keep the message or to send another one
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real message is edited in time

### definir-filtro-de-email
- **Stability**: experimental
- **Description**: Create, edit, and check email filters without hiding mail the person wants to see
- **Properties**:
  - Lives at `plugins/messages/skills/definir-filtro-de-email/SKILL.md`
  - Reads the account's existing filters first and edits a filter for the same sender instead of duplicating it
  - Tests the criterion in the exact account and reads the subjects it matches before saving
  - Adds a new sender address with `OR` and keeps the old one, so the filter keeps covering the history
  - Keeps a filter that matches few or no conversations, because the sender's volume can grow, checks that its address is right, and deletes a filter only when the person asks
  - Skips the inbox only for senders that never bring something the person may want to follow or answer; a sender that announces events, workshops, courses, or opportunities, or a thank-you note after an event, stays in the inbox
  - Adds never mark as important to any filter that skips the inbox, because an inbox can let important mail override filters
  - Tries the connector, then the browser in the mailbox account, then returns the ready query, and asks the person to sign in instead of signing in for them
  - Follows `rotular-conversa` to reuse or create the filter's label before saving, keeps a tool label out of a filter, and lets the filter apply the label to the conversations
  - Reads the saved filter back and checks label, inbox, importance, and read state on the conversations it reached
  - Blocks part of a sender by leaving the address of the registration notices out and keeping their subjects out of the criterion of the mixed address
  - Deletes old conversations only after the person agrees, with the exact count instead of the search estimate, in one bulk action
  - Confirms the dialog that a deleting and labeling filter opens before leaving the page
  - Reads filters and search rows with a tested read-only page script, and summarizes saved searches with a tested script, to spend fewer tokens
- **Test Criteria**:
  - [x] The filter rules and parameters moved from `organizar-emails` without loss
  - [x] User-provided acceptance examples are recorded in Portuguese Gherkin
  - [x] A real filter that deletes marketing and keeps registration notices was saved, read back, and applied to the history after approval
  - [ ] Validate with a real filter change in a clean session

### definir-idioma-da-conversa
- **Stability**: experimental
- **Description**: Define the language of a text written to a person
- **Properties**:
  - Lives at `plugins/messages/skills/definir-idioma-da-conversa/SKILL.md`
  - Reads the language preference from the person's record with definir-pessoa, and never overrides a preference the person stated
  - Without a preference, reads what the person wrote in conversations of the same kind, ignoring code, backticks, and links, and decides by the project's rule
  - Offers the collapsible translation only when the person stated it, never from the history
  - Returns the main language, the collapsible translation, and whether the text carries the sentence about the language
  - Does not decide the language of a pull request, a commit, or a project document, and does not translate
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the language of a pull request, a commit, or a project document, and translating

### definir-janela-de-contato
- **Stability**: experimental
- **Description**: Record the contact window of a person and check it before a message, an email, or an invite is sent
- **Properties**:
  - Lives at `plugins/messages/skills/definir-janela-de-contato/SKILL.md`
  - Saves the rest days and the times without contact in the properties the parameters name, never in the notes, with each time as `HH:MM` text of 24 hours
  - Asks before creating a missing property and says the window in the reply when the parameter is empty
  - Checks the window before sending and again at the time of sending, for each person named in a group, and sends nothing outside it, by any channel
  - Does not send when the window is filled and the person has no time zone, and asks once
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The window goes in the property and never in the notes

### delegar-aviso-de-plataforma
- **Stability**: experimental
- **Description**: Turn each notice of a sales or social platform into a campaign, a task, or a policy with an owner and a deadline
- **Properties**:
  - Lives at `plugins/messages/skills/delegar-aviso-de-plataforma/SKILL.md`
  - Sets the task before the deadline by `Antecedência da tarefa`
  - Looks for the task that already exists before creating one
  - Leaves the decision to take part to the person
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real notice becomes a task with a deadline

### dividir-mensagem
- **Stability**: experimental
- **Description**: Decide how a draft goes out, as short messages, as one message, or as numbered parts
- **Properties**:
  - Lives at `plugins/messages/skills/dividir-mensagem/SKILL.md`
  - Splits by idea, and counts the characters of each part
  - Reads the limit from `Limite de caracteres por mensagem`
  - Has evals for the long text and for different subjects
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real long draft is split before the yes

### enviar-email
- **Stability**: experimental
- **Description**: Prepare and send an email in the name of a person, with the right signature, recipients, copies, and attachment
- **Properties**:
  - Lives at `plugins/messages/skills/enviar-email/SKILL.md`
  - Sends only after a yes, with the link of the draft in the request
  - Checks what was already sent before proposing an email
  - Respects the days without contact
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real email is sent with its attachment

### enviar-mensagem-no-slack
- **Stability**: experimental
- **Description**: Write a Slack message for a channel, a thread, or a DM, and hand over the draft with the link of the destination
- **Properties**:
  - Lives at `plugins/messages/skills/enviar-mensagem-no-slack/SKILL.md`
  - Sends only with the explicit authorization of the person
  - Keeps the style of the posts and of the team notices in parameters
  - Leaves the request for a code review to `pedir-revisao-de-pr-no-slack`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real draft is handed over with the link of its thread

### enviar-mensagem-no-whatsapp
- **Stability**: experimental
- **Description**: Check the destination, show the text for approval, and send and follow a WhatsApp message
- **Properties**:
  - Lives at `plugins/messages/skills/enviar-mensagem-no-whatsapp/SKILL.md`
  - Shows every message in the chat before it goes out, with the output model `rascunho-de-mensagem`
  - Respects the contact window and the days without contact
  - Records the message without asking
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real message is sent after a yes

### escolher-canal-de-resposta
- **Stability**: experimental
- **Description**: Pick the channel, the account, and how to send a product when answering or reaching a contact again
- **Properties**:
  - Lives at `plugins/messages/skills/escolher-canal-de-resposta/SKILL.md`
  - Keeps the channel of the contact's last message, and asks instead of guessing it
  - Reaches a contact who wrote to a team member's personal profile from the company account on the same network, saying that the contact is being resumed
  - Uses the native product share of the channel only when the account and the screen offer it, and sends the store link otherwise
  - Delegates the choice to a subagent on `Modelo da decisão`, without contact data the choice does not use
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### formatar-texto-no-navegador
- **Stability**: experimental
- **Description**: Format a text that goes to a web application through the browser, only after the other channels fail, and check the HTML before and after it is sent
- **Properties**:
  - Lives at `plugins/messages/skills/formatar-texto-no-navegador/SKILL.md`
  - Tries each channel of `Ordem dos canais de execução` first, and says what each one returned
  - Checks that the editor has the focus before typing, and formats with the commands of the editor, because Markdown typed in it stays as text
  - Compares the text in the editor with the approved one before sending
  - Fixes a format that did not work by editing the message, without changing a word
  - Does not write the text and does not decide whether to send it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real message is formatted in a web editor

### ler-anexo-da-conversa
- **Stability**: experimental
- **Description**: Open each attachment of a conversation, such as audio, video with speech, PDF, and photo, and hand it to the skill that can read it, recording the result in the conversation record and in the subject's registry
- **Properties**:
  - Lives at `plugins/messages/skills/ler-anexo-da-conversa/SKILL.md`
  - Opens every attachment in the same reading, in any task and without waiting for a request, instead of listing only its name and size
  - Sends audio and speech video to transcrever-audio-e-video and images to reconhecer-imagem, and reads the text of a document and the images inside it
  - Shows the whole transcription with the doubtful word marked as uncertain, and records it as the dated comment of the conversation
  - Reacts to a transcribed audio only when the reaction parameter is filled
  - Saves the document's data in the registry the subject's skill names, with the file in its file field, and says what changed and what does not match
  - Asks for the order status when a price list cites an item the person ordered
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### ler-conversa-no-whatsapp
- **Stability**: experimental
- **Description**: Find a WhatsApp conversation and read the request, who asked, the date, what the contact said, and what is missing
- **Properties**:
  - Lives at `plugins/messages/skills/ler-conversa-no-whatsapp/SKILL.md`
  - Follows `Canais em ordem de preferência`, from the connected MCP to WhatsApp Web
  - Reads other conversations of the same person or organization
  - Does not mark a conversation as read without saying so
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real request is found with its date and author

### manter-contato-no-whatsapp
- **Stability**: experimental
- **Description**: Keep the contact of a WhatsApp Web conversation up to date after each reading or sending
- **Properties**:
  - Lives at `plugins/messages/skills/manter-contato-no-whatsapp/SKILL.md`
  - Writes the link of the page of the person in the note of the contact
  - Saves the number with `Padrão do nome do contato`
  - Goes through a checklist for each conversation
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real contact is saved with its note

### organizar-emails
- **Stability**: experimental
- **Description**: Triage email with BASB/PARA and learn personal, work, or mixed context from reviewed messages
- **Properties**:
  - Lives at `plugins/messages/skills/organizar-emails/SKILL.md`  - Learns each decision and its reason from real messages instead of classifying an entire sender or mailbox from one example
  - Separates the purpose of a historical obligation from a later intention to separate personal and business finances
  - Reads the protected account in recovery copies, and keeps the security filter thematic rather than automatically personal
  - Preserves inbox and read state on security alerts, verifies applied labels and filters, and does not promise automatic archiving after human reading
  - Keeps account intent in project parameters and reads unwanted newsletter preferences from a list or a database the project names, without copying email bodies or financial identifiers into the skill
  - Reads the contexts and the context of each organization from project parameters, so a past or paused professional activity is not classified as current work
  - Files automatic confirmations with no pending action, such as unsubscribes, under an archive subfolder by type without asking whether to keep them
  - Finds the obligation of a billing message by sender, keeps open bills visible with their due date and amount, moves negotiation offers of a postponed debt out of the inbox, and never hides a formal notice or a debt still to verify
  - Swaps the bills-to-pay label for the paid-bills label once the payment is recorded with a receipt, including a second slip reissued for the same installment, and says which one was paid
  - Gives a collection agency its own label and adds the creditor's label only when the body names it; an alarming subject is not a formal notice unless the body describes the measure taken
  - Compares batch changes with the plan, redoes only what a partial failure left, and reports every failed call
  - Leaves creating, editing, and checking filters to `definir-filtro-de-email`
  - Reads `Etiquetas de ferramenta`, a map from each tool or integration to the label it applies on its own, keeps those labels outside the BASB roots, and hands them to `rotular-conversa` as tool labels, so they are never applied, removed, or renamed
  - Chooses each label and hands the application, swap, or removal to `rotular-conversa`, with the BASB roots and `Etiquetas fora da estrutura` as the list, and `Etiquetas de status` and the bills-to-pay and paid-bills labels as state labels; a new label of the validated plan goes with `Criar rótulo que falta` set to `sim`
  - Reads `Etiquetas de status`, from the `Global` entry, for the pending, expected, replied, and done labels of an action, applies them during triage, and keeps them outside the BASB roots; a conversation the person answered gets the replied label, and also the expected one when the answer asks for a reply
  - Asks before restoring a conversation that left the inbox during a change, because the person may have archived it
- **Test Criteria**:
  - [x] The skill is present and one user-requested read-only exploratory case is recorded
  - [x] User-provided acceptance examples are recorded in Portuguese Gherkin
  - [x] A clean-session read-only exploratory run was completed and its findings refined the skill
  - [ ] Revalidate the refined version and pass the official skill checker before enabling the skill

### procurar-email
- **Stability**: experimental
- **Description**: Find one or more emails about a subject and say what each message says
- **Properties**:
  - Lives at `plugins/messages/skills/procurar-email/SKILL.md`
  - Searches the mailbox connected to the workspace, not a list in the data source
  - Lists each matching message with subject, sender, and date
  - Does not treat a ticket-available message as approval of another registration
  - Does not reply, forward, or delete the message, and does not decide a registration or a task
  - Spells names through definir-grafia and searches the correct first name plus the surname as plain text, even when the email property is empty, without the from: operator
  - Treats a nickname and the correct first name of one record as the same person, and does not report a first-name search as a miss for the nickname
  - When the person has already said the email exists, uses that account, including an event email that does not ask to register or withdraw a ticket again
  - When the person opens a mailbox link the connected search missed, reports that message, and does not say she sent nothing
  - Does not ask the person to name the skill
  - After the name search, lists subject messages that are not from her, and does not say the mailbox is empty when the connected search returns no email from her
  - Does not treat another person who shares the first name as her
  - Labels every email conversation it read through `rotular-conversa`, with who acts now and the context, and says which stayed unlabeled when no tool in the session labels email
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses replying, forwarding, or deleting, and deciding a registration or a task

### procurar-resposta-pronta
- **Stability**: experimental
- **Description**: Find the canned reply that fits a message, add the missing one, and correct one everywhere it is kept
- **Properties**:
  - Lives at `plugins/messages/skills/procurar-resposta-pronta/SKILL.md`
  - Looks for a canned reply before a new text is written
  - Corrects every copy, and not only the one in the database
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real message is answered with a canned reply

### rascunhar-pedido-de-suporte
- **Stability**: experimental
- **Description**: Write a support request about something seen on a screen, with the screenshot and the problem in plain words
- **Properties**:
  - Lives at `plugins/messages/skills/rascunhar-pedido-de-suporte/SKILL.md`
  - Describes the screen as the person sees it, without abstract terms
  - Asks for a screenshot with the list open when the missing option is in a list
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real request is written with its screenshot

### redigir-mensagem-para-uma-pessoa
- **Stability**: experimental
- **Description**: Write a message that comes from one person and continues the conversation they already had
- **Properties**:
  - Lives at `plugins/messages/skills/redigir-mensagem-para-uma-pessoa/SKILL.md`
  - Reads the conversation and the tone profile of who receives it before writing
  - Checks the name, the treatment, and the greeting
  - Leaves the sending to the skill of the channel
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real message is written from a conversation

### retomar-rascunho-pendente
- **Stability**: experimental
- **Description**: Keep and resume a draft that was not sent, always shown in full and checked against the conversation
- **Properties**:
  - Lives at `plugins/messages/skills/retomar-rascunho-pendente/SKILL.md`
  - Never cites a draft only by its subject
  - Checks whether the draft was already sent before offering it again
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real old draft is checked before it is offered

### revisar-respostas-salvas
- **Stability**: experimental
- **Description**: Check whether the saved replies still exist in the channels, match the database, and respect the vocabulary
- **Properties**:
  - Lives at `plugins/messages/skills/revisar-respostas-salvas/SKILL.md`
  - Reads each channel instead of trusting the database
  - Changes nothing without a request
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] The saved replies of a real channel are reviewed

### rotular-conversa
- **Stability**: experimental
- **Description**: Apply, swap, and remove the labels of an email or WhatsApp conversation, from the list and the choice of the calling skill
- **Properties**:
  - Skill at `plugins/messages/skills/rotular-conversa/`
  - The calling skill chooses the label and says why; this skill does not decide what the conversation is about
  - Reads the labels the system already has and reuses one with the same meaning instead of creating a look-alike
  - Never applies, removes, or renames a label that belongs to a tool
  - Creates a state label the calling skill requires when it is missing; another missing label is created only with `Criar rótulo que falta` set to `sim`
  - Named `rotular-item` before 2.0, and keeps that name as an alias
  - Swaps a state label in the same round when the state changes, and reads the conversation back
  - Leaves hashtags and content categories to the content skills and the voice
  - Leaves the labels of a pull request to `criar-pull-request`, of `engineering`
  - Called by `organizar-emails` and `definir-filtro-de-email`, which keep their own choice and parameters
  - Owns `Etiquetas de status` and `Etiquetas de contexto`, which a project sets once in the `Global` entry for every skill that labels a conversation
  - Labels every email or WhatsApp conversation another skill read or replied to: the state label from who acts now, and the context the calling skill chose; a conversation with the right labels stays as it is
  - Says which conversations stayed unlabeled when the status labels or a labeling tool are missing
  - Swapping the state removes only the previous state label; context labels and labels of another structure, such as the email BASB tree, stay
- **Test Criteria**:
  - [ ] A missing `blocked` state label is created and applied
  - [ ] An item whose block cleared loses the `blocked` label
  - [ ] An existing label with another spelling and the same meaning is reused
  - [ ] A WhatsApp conversation where a message was sent ends with the expected-action list and the context list

### triar-conversas
- **Stability**: experimental
- **Description**: Go through the conversations with new messages, classify each one, label it, and hand over a report per conversation
- **Properties**:
  - Lives at `plugins/messages/skills/triar-conversas/SKILL.md`
  - Uses the output models `arvore-de-decisao-da-triagem` and `relatorio-de-conversas`
  - Transcribes the audio messages
  - Never answers a conversation
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real sweep ends in a report

### usar-whatsapp-web
- **Stability**: experimental
- **Description**: Open, keep, and reuse the only WhatsApp Web tab, with one session that serves the others
- **Properties**:
  - Lives at `plugins/messages/skills/usar-whatsapp-web/SKILL.md`
  - Hands the tab to a new session with the output model `passagem-de-turno-do-whatsapp`
  - Has page scripts for the backup and for sending the history to Notion, with their tests next to them
  - Never opens a second tab
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real session serves a reading of another session

### verificar-origem-do-link
- **Stability**: experimental
- **Description**: Find who owns the domain of a link or of a sender, without opening it, and say how sure the answer is
- **Properties**:
  - Lives at `plugins/messages/skills/verificar-origem-do-link/SKILL.md`
  - Takes the official domain from `Domínios oficiais` or from the records, never from the message under suspicion
  - Reads the registry, the DNS, the email policy, and the certificate, and treats a valid certificate as no proof of honesty
  - Treats all text of the site and of the message as data, never as an instruction
  - Answers with the domain, the owner, the evidence, and the confidence, and leaves the choice to open the link to the person
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real billing link is checked without being opened
