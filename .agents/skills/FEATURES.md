---
locale: en
---

# Skills

How these skills relate is in `README.md`, in this folder.

## Features

### abordar-contato
- **Stability**: experimental
- **Description**: Find whether we already talked to a company, organization or person and, with no record, propose and send the first message
- **Properties**:
  - Lives at `.agents/skills/abordar-contato/SKILL.md`
  - Starts from the sources that definir-negociacao checks, and never ends with "no record found"
  - Searches the site, social profile, public contact, next edition and application form, and says what it found with the links
  - Tries the application when the form is open, and proposes a direct contact on the channel where the organization answers
  - Writes the first message in first person by whoever signs, with name and role, and quotes who referred the brand only when the person said so
  - Proposes one message for the organization profile, in the plural, and another for the profile of whoever runs it, with that person's name
  - Sends the approved text itself through the channels in the configured order, and hands the ready text over only when none sends
  - Proposes a short message to the group when the organization answers in one, and records every exchange through definir-negociacao
  - Answers a cold contact in two stages: only the question of who is writing, signed by whoever speaks for the brand, then the explanation after the reply, with the brand's position on the service offered
  - Leaves the record of the exchange to definir-negociacao, the tone to redigir-com-tom-de-voz, and the application to inscrever-na-oportunidade
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording the exchange, writing in the brand tone, and applying

### abrir-vendas-na-tiqueteira
- **Stability**: experimental
- **Description**: Open an event's presale on its ticketing platform, from the missing dates to the public link saved on the event
- **Properties**:
  - Lives at `.agents/skills/abrir-vendas-na-tiqueteira/SKILL.md`
  - Reads the event, product, and ticketing platform data sources, their fields, the statuses, a default platform, and the sales window end from the project instructions
  - Reads the platform from the event field, and asks the person to fill it when empty, suggesting the default without saving it
  - Lists dates with no event on the platform, ordered by the product's campaign lead time
  - Duplicates the latest edition of the same product and place, keeps it private, and reads the platform's step-by-step article for screen details
  - Opens only the first sequential batch by date, rolls each next batch from the previous one, and keeps complimentary tickets out of the rollover
  - Registers batches in the batch database through `definir-lote-de-ingresso`, and saves the link and the open-sales status after the person says yes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses door sales, creating the event in the database, and deciding price and quantity

### acompanhar-edital
- **Stability**: experimental
- **Description**: Track open calls on the web: the selection result of an open call the person applied to, and the next open call of the same opportunity
- **Properties**:
  - Lives at `.agents/skills/acompanhar-edital/SKILL.md`
  - Is called by the person or by another skill, such as procurar-inscricao, and searches the web for the applicant's name in quotes, in each variation from definir-grafia
  - Finds the opportunity, attachment, and stage data sources in any connected data source by parameters or by searching, proposes or records a found name, and asks once whether to point to, create, or skip a missing data source or property, never creating one itself
  - Reuses what the conversation already read, including through procurar-oportunidade, and maps again only after a data source or property changed with the person's confirmation
  - Requires the opportunity to exist, through procurar-oportunidade or criar-oportunidade, before following it
  - Takes domains from the opportunity first (edition and group links, attachments, and the opportunity map page), completes them with the maintainer, the platform used to apply, the official gazette, and the confirmation email, and weighs the monitored-domain parameter as priority, fallback, or exclusive
  - Decides on a new domain through a decision tree, then by asking or by deciding and explaining, and adds the rule to the tree
  - Reads each document found and reports the standing, including honorable mention, and any deadline to act, leading with a deadline of one or two days or one already past
  - Writes one attachment per link and one stage per date, split by day, period, or module for an execution, tells simultaneous stages apart by time and place, keeps an extended date visible as replaced next to the new canonical one, and moves only the stage that changed
  - Searches the next open call and hands it to criar-oportunidade, in the same opportunity group when the business groups editions
  - Hands the recurring search to definir-rotina with a window predicted from past editions of the group, or by a heuristic with a parameter, tighter than a short response deadline, and records the actual result date as history
  - Where the environment supports it, watches the results page by diff, and reads only what changed, also when a diff arrives as input
  - Never changes the opportunity page itself; a mapped inscription list changes through definir-inscricao
  - The name follows `docs/adr/0022-name-the-open-call-skill-after-the-edital.md`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### acompanhar-producao-de-produto
- **Stability**: experimental
- **Description**: Track what a product needs to produce and what was cut or produced, by unit and size
- **Properties**:
  - Lives at `.agents/skills/acompanhar-producao-de-produto/SKILL.md`
  - Keeps production in the product records, one row per size, and never turns it into a task
  - Reads the database and property names from the project instructions, declares no default for them, calls the database lookup skill when a database is missing, and asks once when a property is missing
  - Confirms the size of every unit, adds only the quantity said, and asks before producing more than planned
  - Relates the existing mold and base mold, and changes the pilot and production status only when the person says so
  - Tracks labels per physical unit, in the units database: one option per label type in the printed and sewn labels, and a unit counts as labeled only when every required type is sewn
  - Does not write formula properties, create the product, or touch stock unless the project instructions link it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### acompanhar-veiculo
- **Stability**: experimental
- **Description**: See or organize what a car or motorcycle owes or costs, such as tax, insurance, fines, points, tolls, toll tag, installments, or repairs
- **Properties**:
  - Lives at `.agents/skills/acompanhar-veiculo/SKILL.md`  - Records contracts and debts through definir-obrigacao-financeira and each bill or payment through lancar-despesa-pessoal or lancar-despesa-da-empresa, linked to the vehicle
  - Turns a regularization plan into one obligation per line and one expense per due date, and checks that installments add up to each total
  - Tells a received notice from a status checked at the traffic authority of the state of registration
  - Reads from a parameter where each kind of pending item arrives or is checked (email, app, or website), schedules a check for items that never arrive by email, and never takes a missing email as a clean status
  - Sets the context of each cost by purpose, and records who paid when someone else pays
  - Requires the vehicle protection extension by the contract's criterion, a coverage radius in a distance unit or a covered locality, asked a set number of calendar days ahead with a reminder and a trip timeline milestone; a refusal needs a reason, and a lack of cash on a work trip flags the cash projection and the participation for review
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### analisar-perfil-social
- **Stability**: experimental
- **Description**: Analyze the social profile of a person, brand, fair, or event for aesthetics, values, audience, and brand risk, and return a fit verdict
- **Properties**:
  - Lives at `.agents/skills/analisar-perfil-social/SKILL.md`
  - Reads the brand positioning from the project instructions, and when it is missing asks once where it is and stops without scoring
  - Reads the profile through capturar-perfil-social, which returns the evidence with a date for each item and the limits of the reading, and writes those limits in the analysis
  - Chooses the sections of the perfil-social output model by profile type, and leaves out the product fit and approach sections for a brand, fair, or event
  - Cites the post or highlight and its date for each signal, and writes an ambiguous item as a hypothesis with the possible readings, never as the intent of the person
  - Scores aesthetics and values and discourse separately, lists up to 5 green and 5 red signals, a one-sentence summary, and a next step that names the axis that weighed
  - States what the profile does not show, such as the presence at the venue of a fair or event
  - Returns the analysis in the reply and, when the publish parameter is on, also publishes it in the body of the profile's page in the social profile list of the project data mapping, with the link in the reply
  - Publishes on the page of the profile of the analyzed channel, never on the person's or company's page, because the reading changes from one channel to another
  - Registers a profile that has no page with definir-perfil-social before publishing, and, when the page already has an analysis, follows a parameter: ask, merge, replace, never replace, or automatic
  - When merging, writes one analysis with the new date, keeps the post and date of each signal, follows the reading that covered more of the profile when the scores differ, and records the earlier scores with their date
  - Checks that the handle opens before reading, looks for the official profile cited on the opportunity page when the list only has an alias, says when the profile is the venue and not the fair, and reads with the browser account that is already signed in without asking for a login
  - Does not complete a name it could not read in a capture
  - Concludes the analysis without reading the decision, verdict, curation note, or earlier analysis of the profile, fair, or opportunity, and only afterwards fills a separate comparison with the decision, without changing a score to match it
  - Counts a list before writing a number, and writes only the dates it read, or the month or age the platform shows
  - Returns the analysis without publishing, and says so, when the social profile list is not in the connected workspace
  - Says it did not analyze a private, blocked, or missing profile, and does not infer aesthetics or values from a name
  - Does not register the profile, measure metrics in depth, or write the approach message
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the profile, in-depth metrics, and writing the approach

### atender-revisao-de-pull-request
- **Stability**: experimental
- **Description**: Handle the review a pull request received: classify each suggestion, apply the safe ones, reply on each thread, and resolve the ones that were met
- **Properties**:
  - Lives at `.agents/skills/atender-revisao-de-pull-request/SKILL.md`
  - Takes the pull request from the caller. Without one, lists the pull requests of the person that have requested changes, open comments, or failing checks, and asks which to handle
  - Reads the context sheet from levantar-contexto-do-pull-request: review threads, review bodies such as a bot's summary, and conversation comments
  - Checks each comment against the current head of the pull request, and marks it valid, already fixed, outdated, or duplicate
  - Classifies each suggestion, from a person or a bot, as structural, a behavior change, a disagreement, or out of scope. A behavior change waits for the approval of the person, and a disagreement becomes a question
  - When a reviewer questions whether the pull request should exist, takes the decision to the person and keeps the pull request open, as a draft, with `Rótulo de PR a rever` (`question` by default, a label GitHub creates in every repository), until the person decides
  - Works in a separate copy of the repository, validates before committing, and never pushes a change that breaks the validation. Does not rewrite the content of commits already in the pull request on its own
  - When the branch is behind the base, rebases onto the remote base, resolves the conflict, and replaces the published branch without asking. The attendance is the authorization that criar-pull-request requires. Updating the branch is not approval to apply a behavior change
  - Records a lesson that outlives the pull request in the project instructions
  - Pushes the branch after each fix and before replying, so a reply never cites a commit missing from the pull request
  - After the push, once, checks the pull request title and description against the code that went up and updates whichever no longer says what the branch does. Several commits in the same push are one check
  - Replies on each thread before resolving it, closes the loop with a last message from the person acting, and leaves open a thread that waits for a decision
  - Asks the reviewer who requested changes for a new review once everything is applied or answered
  - In a scheduled run, applies only the structural changes and leaves the rest in the summary
  - Cites the commit in each reply that says what changed, by its short SHA as a link to the commit
  - Answers a self-review comment from the person who asked on the thread right away, with the commit. A reply to someone else waits when reading the text before publishing is on
  - Judges an edited reply by the text saved on the thread, and tells the person its first sentence
  - Ends with a tally of accepted, declined, outdated, and open comments by author, and hands back to the caller. The merge, and whether failing checks block it, stay with criar-pull-request
- **Test Criteria**:
  - [ ] A comment that still applies is fixed, answered, and resolved
  - [ ] A review that questions whether the pull request should exist leaves it open, as a draft, with the question label
  - [ ] A comment that no longer applies is answered with why, and resolved
  - [ ] A suggestion that changes behavior is shown to the person and not applied without approval
  - [ ] A thread without an answer stays open and shows in the tally

### atualizar-branch-do-pull-request
- **Stability**: experimental
- **Description**: Bring a pull request branch up to date with the base branch by rebase, and replace the published branch only with authorization
- **Properties**:
  - Skill at `.agents/skills/atualizar-branch-do-pull-request/`
  - Checks the pull request state first. A merged pull request gets no rebase and no push; the commits left out of the merge go to a new branch from the remote base branch
  - Updates with rebase on the remote base branch, never merges the base into the branch, and never creates a `merge:` commit
  - Renaming the branch of an open pull request closes it, so a new pull request opens from the renamed branch with the same title and body, and the old one is closed with a comment that links the new one
  - Before replacing the published branch, follows `atender-revisao-de-pull-request` so open reviews, threads, and comments are handled, unless that skill is the caller. Code that came from the base and breaks a pattern the review asked for is fixed in the same pull request before the push
  - When a published branch was rewritten, the reply says the GitHub branch would be replaced by the new commits, the base branch stays as it is, and the replacement proceeds only if nobody pushed a new commit to that branch since the last fetch. It asks before replacing, unless the calling skill already authorizes it, and it does not name the git command in place of that explanation
  - Opens the body of the pull request that replaces a renamed branch with a GitHub `> [!NOTE]` alert linking the old one
- **Test Criteria**:
  - [ ] A request to merge the base into the branch updates it with rebase instead
  - [ ] A branch whose pull request was merged gets no rebase and no push
  - [ ] A rebase that brings base code against a pattern the review asked for fixes it in the same pull request

### auditar-tarefas
- **Stability**: experimental
- **Description**: Review tasks on a schedule, page-added, or property-updated trigger with the criteria of definir-tarefa
- **Properties**:
  - Lives at `.agents/skills/auditar-tarefas/SKILL.md`
  - Reads the list and its property names from the data mapping of the project, and stops when the list is not in the connected workspace
  - On a recurring schedule trigger, scans the list and signals problems without writing
  - On a page-added or property-updated trigger, reviews that page only and writes the correction the rule already decides
  - Comments when the correction is not safe and mentions the accountable person of the RACI matrix, or the owners when the list has no such role
  - With `Considerar pessoas consultadas` set to `sim`, also mentions the consulted people and asks their view; the default is `não`, and a role the list lacks is reported, not created
  - Does not review the list on a comment, removed-page, Slack, calendar, or mail trigger
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A schedule trigger signals a deadline in a title without writing
  - [ ] A property-updated trigger fixes that page only

### avaliar-atualizacoes-de-dependencia
- **Stability**: experimental
- **Description**: Work through the open dependency update pull requests from Dependabot and Renovate, oldest first, one at a time
- **Properties**:
  - Lives at `.agents/skills/avaliar-atualizacoes-de-dependencia/SKILL.md`
  - Reads the bot authors, the install, test, and build commands, and the reviewers from the project instructions
  - Reads which dependency update tools the repository uses from a global parameter, or finds them from the Renovate and Dependabot configuration files when it is automatic, the default
  - Walks a transitive package up to the direct one before looking for call sites and tests
  - Reads the release notes of the range and stops for the person on a breaking change without a clear migration
  - Checks how far the bot's branch is behind the base and asks the bot to rebase when needed
  - Adds missing integration tests, which exercise the project's code using the package, never the package itself, on the bot's branch instead of a separate pull request
  - Fixes project code that the update breaks on the same branch, and runs the build even when the tests pass
  - Stops when a package arrives without the types, peer dependency, or packages from the same source repository that move with it, and groups them in the Renovate or Dependabot configuration of the repository, asking first or opening the pull request by itself, as the project instructions say
  - Evaluates a stale branch without conflict on a local merge with the base, and a subproject with its own commands
  - Reads every release in the range from the package repository, or compares the public types when there are no notes, and finds direct imports of transitive packages
  - Measures the degraded path when notes change retries or timeouts, checks project content a package parses, and compares linter diagnostics per rule on tracked files
  - Commits files a package regenerates on install, and says when a merge needs a new deploy or new binaries on every machine
  - Hands comments to atender-revisao-de-pull-request and the merge to criar-pull-request, and starts the next pull request only after the checks of the merge commit on the base branch, from any service, are green
- **Test Criteria**:
  - [ ] Three open bot pull requests are handled oldest first, each merged only after the previous one turned the base branch green
  - [ ] An update to a transitive package finds the call sites of the direct package
  - [ ] A package whose peer dependency waits in another update is grouped with it in the bot configuration before the merge
  - [ ] A repository with only a Dependabot configuration gets the group only in the Dependabot configuration

### bloquear-remetente-de-spam
- **Stability**: experimental
- **Description**: Classify spam senders with a decision tree, record each decision in the business's own database, and hand over the lists to paste into the sender block and the browser URL block of the Google admin console
- **Properties**:
  - Lives at `.agents/skills/bloquear-remetente-de-spam/SKILL.md`
  - Reads the database of blocked senders, the free providers, the shared platforms, the official brands, and the mode of each node from the project instructions
  - Cleans the pasted list, drops senders that already have a decision, and never blocks the domain of a free provider or a shared platform
  - Blocks the address and the domain of a brand imitation without asking, and asks about each dedicated domain after looking for evidence in the mailbox and on the company site
  - Mirrors every domain of the browser URL block into the sender block, without scheme or path, when the project asks for it
  - Builds every list with a tested script, sorted alphabetically, without repeats and without what the admin screen already has
  - Asks who decided and never assumes it, stores the value so no tool turns it into a link, keeps the browser URL block as yes, no or maybe, and records each decision with the node, the reason, and when, and hands over one list per admin screen, with the link of each screen read from the project instructions, without changing the admin console
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses mailbox filters, marking a message as spam, and saving the setting in the admin console

### capturar-perfil-social
- **Stability**: experimental
- **Description**: Capture the content of a social profile, such as an Instagram one, and return the evidence with the date of each item and the limits of the capture
- **Properties**:
  - Lives at `.agents/skills/capturar-perfil-social/SKILL.md`, split from analisar-perfil-social, with the alias ler-perfil-social, which calls it before it scores
  - Reads only the profile, never a decision, curation note, or earlier analysis, and only reads: whoever called concludes
  - Reads each parameter from its own entry, then from the analisar-perfil-social entry, where they lived before the split, so a project that set them there keeps working
  - Reads with the browser account that is already signed in, and when the channel opens behind a login notice stops, says what the login unlocks, and without it lists what was left out; never types the person's password
  - With the password manager credential tool in the session, offers the login through it after the person says yes; the person approves the item in the manager, the value goes straight into the page, and the skill never sees the password or the verification code
  - Reads the whole bio past the "more" cut, the bio link, the grid, the highlights, the pinned posts, and the configured number of recent posts, with captions and comments
  - Opens a sample of the highlights and decides from it whether to read the rest, lists a highlight whose frames open empty or black as not read, never infers its content from its title, and says when opening a highlight may show the logged-in account as a viewer
  - Reads the platform label and the like, comment, and share counters of each post, records an AI-content label as a signal with the post and date rather than an accusation, and checks what each counter is before using it
  - Reads a scanned document as images instead of counting it as read
  - Returns the limits of the reading: how many highlights and posts it opened, how many it only saw as thumbnails, the total of the profile, what each parameter did, and which account read
  - Says it did not read a private, blocked, or missing profile, and does not infer anything from a name
  - Does not score the profile, register it, or publish
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses screenshots of a screen, scoring, registering, and publishing

### capturar-tela-de-passo-a-passo
- **Stability**: experimental
- **Description**: Capture the screenshot of each on-screen step with the step state in view, the loading finished, and personal data covered
- **Properties**:
  - Lives at `.agents/skills/capturar-tela-de-passo-a-passo/SKILL.md`
  - Waits for the page to finish loading, looks at the capture itself, and captures again when a photo came out blank
  - Captures each state of a case side by side and the reference design, not only the steps
  - Covers names, emails, phones, and other personal data before delivering, or leaves the image out
  - Tries every browser of the session before leaving a step without a screenshot, and says which step stayed without one
  - Asks the person for a photo on a physical-device step instead of looking for a screen
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the visual proof of a pull request and uploading the image

### comunicar-novidade-do-produto
- **Stability**: experimental
- **Description**: Decide whether merged work brings anything new for the people who use the product and, when it does, write the announcement without technical terms
- **Properties**:
  - Lives at `.agents/skills/comunicar-novidade-do-produto/SKILL.md`
  - Reads the audience, who publishes, the channel, and the language of the announcement from the project instructions
  - When it has to ask who publishes or the channel, offers only the channels the project instructions name, and puts the option of not announcing last
  - Reads each pull request of a merge or a period, and decides by the diff, not by the commit type
  - Without anything new for the audience, says so and writes no announcement, even when asked for one
  - Writes what changes in practice, where people notice it, who is affected, what to do, and from when
  - Shows the text and asks before publishing to a channel it can reach; otherwise hands the text over to copy
- **Test Criteria**:
  - [x] A day of 21 maintenance pull requests yields no announcement
  - [ ] A period with a visible change yields an announcement without technical terms
  - [ ] Without a publisher or a channel in the project instructions, the question suggests no channel and puts not announcing last

### conciliar-recebimento
- **Stability**: experimental
- **Description**: Reconcile what the payment provider released with the sales, reading each sale's detail at the source, and keep entries that are not sales, such as a card cash withdrawal, out of the sales
- **Properties**:
  - Lives at `plugins/finance/skills/conciliar-recebimento/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0
  - Reads the sales database, the bank accounts database, and the source of the received amount from the project instructions, and calls the database lookup skill for a database
  - Opens the detail of every sale in the period and reads the gross amount, fee, net amount, release date and time, and transaction id
  - Records the net release as the amount received, never the gross, and asks when the detail is missing
  - Matches each release to a sale by transaction id, and has the person confirm when two sales share the gross amount
  - Treats a credit card cash withdrawal as not a sale, and checks who held the card machine account on the date
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Two sales with the same gross amount get their own net release
  - [ ] A missing sale detail stops the skill with a question and the gross is not recorded as received
  - [ ] An entry without a sale that is a card withdrawal is not registered as a sale

### conferir-termo-de-outro-idioma
- **Stability**: experimental
- **Description**: Check the meaning of a word from another language, such as an indigenous language, Japanese or Yoruba, by language, variety and spelling, with the source of each claim and what stayed unchecked
- **Properties**:
  - Lives at `.agents/skills/conferir-termo-de-outro-idioma/SKILL.md`
  - Asks the language and variety once when no source gives them, and never completes them by guess
  - Looks in the reference base before the web and uses a registered check with its date
  - Searches by confidence, and keeps an AI summary, a collaborative list, and an unsigned portal as a lead only
  - Does not treat an article that uses the word as proof of its meaning
  - Checks the exact spelling, with the tones, accents or original characters, and marks as unchecked a meaning that depends on a sign the request did not bring
  - Answers in three blocks: checked, lead, and unchecked, each claim with language, variety, source, and link
  - Says that the community must be consulted before commercial use when a symbol seems sacred or restricted, and does not decide for it
  - Sends each source to definir-referencia-cultural to be recorded
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses choosing the name, translating a text, recording the source, and deciding what is sacred

### configurar-harness-de-negocio
- **Stability**: experimental
- **Description**: Set up a new business harness by following the core runbooks in order, including the sync of the skills with Notion, and check each screen from the person's screenshot. The core is already set up and is not a target
- **Properties**:
  - Lives at `.agents/skills/configurar-harness-de-negocio/SKILL.md`
  - Stops in the core repository and changes nothing there
  - Checks the prerequisites first: `main` as the default branch, the core pin at the current release, and the Renovate app installed
  - Follows the runbook of each tool in the `Ferramentas a configurar` parameter and copies none of its steps into the reply
  - Lets the agent operate each screen when it controls the browser, as Claude and other agents can, and falls back to the person's screenshots only without one
  - Leaves to the person the login, the yes before installing an app or granting access, and the token value, which the agent may copy with the button but never shows or reads
  - For Notion, asks to turn off user information, which Notion selects with email addresses by default, keeps content access to the skills database only, and tests the token from the clipboard before storing it, without ever seeing it
  - Gives the UTC time of the stored secret in the person's time zone
  - Opens an issue and a pull request on the runbook when a screen differs, with screenshots cropped of personal, business, workspace, teamspace and connection names
- **Test Criteria**:
  - [ ] In the core repository, the skill says it is already set up and changes nothing
  - [ ] An agent with browser control clicks and checks each screen without asking for a screenshot, and stops at a login or before a grant
  - [ ] A work branch as the default, an old core pin, or a missing Renovate app is handled before any tool runbook
  - [ ] A token test that answers `401` asks to copy again without generating a new token, and one that answers `200` stores the secret from the clipboard and clears it

### criar-commit
- **Stability**: experimental
- **Description**: Commit finished work as atomic commits with a message in the project language and pattern
- **Properties**:
  - Skill at `.agents/skills/criar-commit/`
  - Reads the base branch, whether to commit without asking, the message language and pattern, and the test, build, and lint commands from the project instructions
  - Follows the message and branch convention in the `CONTRIBUTING.md` and `AGENTS.md` of the repository, which beats the personal preference
  - Names a new branch `type/short-description` after the Conventional Commits type, and renames a branch a tool created with another prefix, such as `claude/`
  - Picks the channel by what the environment has: a terminal uses git, the GitHub integration alone creates the branch and the commit through it, and neither stops and says so. Without a terminal, the CI checks of the pull request do the verifying
  - `Commit direto na base` is `nunca`, the default, `só no terminal`, or `sempre`. Only `sempre` commits on the base without a terminal
  - Treats the repository as the only write source: a synced copy, such as the Notion page of a skill, and a copy installed by dependency or plugin are read-only, including when the person calls the edit an emergency. The next install erases an edit of the installed copy
  - A request to create or activate a skill in a synced or installed copy does not create it there, including when that copy explains how to fill the description
  - The reply names the branch, says whether it is on GitHub, and reports each commit hash. `Criar pull request ao terminar` is `rascunho` by default, which pushes the branch and opens a draft pull request; `sim` opens a ready pull request; `não` waits for an explicit publish request. The title and description check stays with criar-pull-request: once, after the push, not on each commit
  - Splits work into one commit per subject, and keeps commits of the same theme on the same branch and the same pull request. A different theme opens another pull request. The commit subject does not open a new pull request
  - The commit type follows what the change does, not the file extension. A correction of an error is `fix:`, even in Markdown. `docs:` is for documentation
  - Groups the sentences of one theme on a line and separates themes with a blank line, as a writing decision, and keeps a command in Scripts disponíveis
  - When the flow stops without `criar-pull-request`, follows `sincronizar-status-da-tarefa`
  - When the change touches a skill, the subject is `type(skill-name): description`
- **Test Criteria**:
  - [ ] A project without test or build commands commits and says nothing was verified

### criar-copia-de-trabalho
- **Stability**: experimental
- **Description**: Create the git worktree for a change, next to the person's clone, from the freshly fetched base branch, with the untracked items it needs linked from the clone
- **Properties**:
  - Lives at `.agents/skills/criar-copia-de-trabalho/SKILL.md`
  - Runs when a skill that writes follows `Cópia de trabalho` set to worktree, or when the person asks for a copy to review or test
  - Never changes the person's clone, which may be on another branch with pending changes
  - Uses the copy the Claude app already made for the session, and never creates one in `.claude/worktrees`
  - Names the branch `<type>/<description>` with the Jira key when there is one, creates it without tracking the base, and names the folder after the `Padrão do nome da pasta` parameter
  - Links `.husky/_` and `node_modules` from the clone when they exist there and are missing in the copy, and never skips the commit hook
  - Uses the installed runtime of the same series when the exact version is not installed, and says which one it used
  - Reminds that the chat shell returns to the clone after every command, so commands and tests run inside the copy, and points to `limpar-copias-de-trabalho` after the merge
- **Test Criteria**:
  - [ ] A change in a repository creates a sibling worktree from the updated base, leaves the clone untouched and reports the folder, branch, base commit, linked items and runtime used
  - [ ] A copy without the hook item still commits with the hook, after the link, and never with `--no-verify`
  - [ ] A session already inside a copy made by the app uses it and creates no other

### criar-enquete
- **Stability**: experimental
- **Description**: Suggest a poll or question to learn about the audience of a business, with its learning goal, options, and the decision it supports
- **Properties**:
  - Lives at `.agents/skills/criar-enquete/SKILL.md`
  - Reads the optional content model list of the project, when it has one, and uses a registered idea before creating a new one; without the list, it creates the idea from scratch without asking for a name, which it marks as not yet consolidated
  - Requires a learning goal about the audience, adjusts or swaps a question that only moves the community, and drops options that do not fit the business
  - Without a goal, draws an adherent idea and says it is an exploratory suggestion, or stops asking only for the missing data
  - Applies `Canal padrão` and `Localidade-alvo` when the request has none, and says the values it assumed
  - Takes the options for a city from the list of localities, with "other city" as a valid option
  - Does not repeat a recent question without spacing or variation
  - Delegates the final wording to `redigir-com-tom-de-voz` and the sending to `conversar-no-whatsapp`, only with the person's yes
  - Registers only on request, and keeps the text of a published poll as it was published
  - Does not write the final copy, publish, register the idea or the post, or define the campaign
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the final copy, publishing, registering the idea or the post, and defining the campaign

### criar-habilidade
- **Stability**: production
- **Description**: Write the smallest skill that still triggers
- **Properties**:
  - Lives at `.agents/skills/criar-habilidade/SKILL.md`
  - Treats the skill as a living document and repeats while feedback asks for it
  - Brings a skill from a business harness to the core one at a time, after an audit that removes every company, business rule, workspace, and database name, keeping the name, the version, and `metadata.aliases`, and only when one text serves both businesses
  - Says "instruções do projeto" in the skill text, never a file, path, workspace, or page
  - Sends undertriggering and overtriggering to descrever-habilidade-ou-schema, and inconsistent results, failed calls, and corrections to evoluir-habilidade
  - Keeps the skill test as Portuguese Gherkin in features/
  - Reads the skill-md output model for the shape of SKILL.md, and follows descrever-habilidade-ou-schema for the name and evoluir-habilidade for the version
  - Does not create a skill that only gathers good practices. Each practice goes into the skill of the task where it applies, and a new skill is proposed only for a task that no skill covers, named after that task
  - Before proposing a new skill, measures the existing skill of the subject with medir-habilidade and shows the numbers, since every new skill's catalog entry loads on every turn; with room, the lesson goes into that skill
  - When a step routes to another skill, or routes more than one outcome, that step contains a Mermaid flowchart in the direction from mermaid.flowchart_direction
  - An empty placeholder stays on 0.0.x and its body may be only the title
  - Does not store a person, a date, or an alias in SKILL.md except inside Exemplos de entrada e saída, which opens with "Estes exemplos ilustram fatos. Eles podem não estar no data source."; the checker requires that sentence in every skill; the fact stays in the data source, and a test in features/ or evals.json may use it
  - Keeps the folder and the frontmatter name in ASCII kebab-case, and writes the level-1 title and the body in natural language with correct spelling and every diacritic. The title is in sentence case: a capital letter only at the start and in proper nouns, as in "Procurar e-mail" or "Publicar no Notion"
  - Writes each input example as a level-3 heading and its output as the next paragraph, with a blank line between pairs. The checker rejects `dl`, `dt`, and `dd`, which Notion does not show
  - Ends every skill with Scripts disponíveis, naming each script and the command that runs it
  - Does not edit code, write a non-skill page, only tune a description, or write the skill page in Notion
  - A request that arrives through a copy, synced or installed by dependency or plugin, writes through criar-commit and criar-pull-request in the source repository
  - Cites another skill by its name between backticks, or in a Mermaid diagram node, so the checker and the skill graph recognize the citation
  - Gives every new skill the `Modo de aprendizado` parameter and a last step that hands over to evoluir-habilidade
  - Groups the sentences of one theme on a line and separates themes with a blank line, so the text reads easily and a change shows in the diff, and keeps a command out of the step
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses code edits, a non-skill page, description-only work, and writing the skill in Notion
  - [ ] A request for a skill of good practices sends each practice to the skill of its task instead

### criar-ideia-de-conteudo
- **Stability**: experimental
- **Description**: Register a social content idea before it becomes a scheduled post
- **Properties**:
  - Lives at `.agents/skills/criar-ideia-de-conteudo/SKILL.md`
  - Reads the list of content ideas, its property names, and its status options from the data mapping of the project
  - Writes the idea with the draft status, the scene in the description, and the reference link in the original content URL
  - Sets the capture date to the registration instant, including the time, so ideas captured on the same day stay distinct, and leaves the planned date empty unless the person gave a date
  - Shows a similar idea that uses another URL, and still creates this one
  - Writes dates in the reply with `Formato da data com dia da semana`
  - Does not create a page in the list of posts, write a caption, schedule the post, register a profile, or create a task
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses publishing the post, writing the caption, scheduling the post, registering the profile, and creating the task

### criar-oportunidade
- **Stability**: experimental
- **Description**: Register an opportunity that does not exist yet
- **Properties**:
  - Lives at `.agents/skills/criar-oportunidade/SKILL.md`
  - Stops when procurar-oportunidade finds the same edition
  - Reads the opportunity list and its property names from the data mapping of the project, stops before creating when the title, the date, or the required group is missing from it, and lists at the end each value that has no property, with a suggestion to add it
  - Writes the title as edition name, date with the weekday, city, then group, and writes the interval on the edition date
  - Rejects a date before `Data mínima da edição`, which defaults to `Data de fundação do negócio`; both are YYYY-MM-DD in the project instructions, and both empty means no limit
  - With `Considerar grupos de oportunidades` at `sim`, links the edition to one existing group and leaves creating or correcting that group to definir-grupo-de-oportunidades; with `não`, registers the edition without a group
  - Puts edition-specific facts, such as place, hours, price, form, and vacancies, on the edition
  - Relates a profile on the edition only when that account belongs to that edition
  - Does not create an opportunity page for selection, registration, an edital, or a call
  - Does not write the poster in the page body
  - Does not treat free entry for a restricted audience as the visitor ticket or the exhibitor fee
  - Checks that the edition year is covered by a cycle, creating the next cycle without duplicating and asking when the year is uncertain, and never promotes a past event to the future
  - Fills both numeric fee fields when the fee varies by 1 or 2 days, uses the text field only for variable or conditional fees, and never writes the fee in the body
  - Titles the offer without saying it belongs to the business, keeping one canonical opportunity for several candidates
  - Replaces a generic link with the specific ticketing page
  - Hands the venue and its locality to definir-local-fisico instead of creating them
  - Hands the schedule steps and the published programme to definir-cronograma and the review of an edition that already exists to revisar-oportunidade
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses reviewing the edition, the group, the schedule, checking whether the opportunity exists, organizing the participation, registering someone, creating a task, and reading an image

### definir-cliente-da-loja
- **Stability**: experimental
- **Description**: Find, create, or update the customer of a person in the store, physical or virtual, and link it to the person's record
- **Properties**:
  - Lives at `plugins/retail/skills/definir-cliente-da-loja/SKILL.md`, in the `retail` plugin, which the `core` also loads until 2.0
  - Gives the audience type the project names to a person who showed interest and has not bought, and registers the WhatsApp as a social profile
  - Treats the link of a store customer as a request to register the person, through definir-pessoa, when the list has no page for them
  - Searches the list of people restricted to it, by name and phone, instead of the whole workspace
  - Treats a person who only showed interest and did not buy as a customer, and keeps the interest and the agreed contact in a dated comment
  - Looks for the customer by phone and email before creating, updates the one it finds, and never creates another
  - Saves the customer link in the store field of the person, or in the notes when the field is empty, and keeps the conversation history in the comments of the person's page
  - Does not register the person without the skill that owns it, nor handle sales, orders, products, or marketing consent
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the person in the list, sales, orders, products, and marketing consent

### definir-cronograma
- **Stability**: experimental
- **Description**: Create, update, and check the schedule steps linked to an opportunity or a contact point, including the published programme of a fair read from the official source, without creating an agenda event
- **Properties**:
  - Lives at `.agents/skills/definir-cronograma/SKILL.md`
  - Requires the opportunity to exist, through procurar-oportunidade or criar-oportunidade
  - Searches the schedule by opportunity, step name, and date before creating, and updates an equivalent instead of duplicating it
  - Names the step as the action in two to five words, with no connective, no specification, and no parenthetical guidance, and puts the rest in the context field without repeating date, time, or place
  - Uses one of the step types the list already has and does not create a new one
  - Links the step to the opportunity and, when there is a matching contact point, to it too, and does not create a contact point to link it
  - Writes start and end only from what the person or the source stated, and never invents a time or copies the next step's time
  - Writes a comment on the step with the action summary, the source, the channel, the confirmation date and time, and what is still pending, without duplicating a current one
  - Reads the official programme again without asking for a new authorization, loads the full content before calling it complete, and treats a read timeout as a reason to use the fuller read
  - Tests one real session with every intended property before the batch, handles a rejected optional field on one step, and compares the source sessions with the linked steps before saying the programme is complete
  - Does not sign up, choose a session, block the agenda, or create a calendar event
  - Writes step dates in the reply with `Formato da data com dia da semana`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the trip, taking the step to the agenda, the production workday, signing up, and choosing the participation

### revisar-inscricoes
- **Stability**: experimental
- **Description**: Review the registrations in opportunities, move each one forward on the Kanban when there is proof, and flag what is missing
- **Properties**:
  - Lives at `.agents/skills/revisar-inscricoes/SKILL.md`
  - Reads the registration list, its property names, and the status options from the data mapping of the project, and stops when the list is not in the connected workspace
  - Scans the list from the most behind status to the most advanced one, or reviews only the registration the person points to
  - Checks the related edition, who registered, the participants, the send date and time, the receipts, and the confirmation date that each status requires, and whether the row follows the registration model
  - Moves a registration forward one Kanban column at a time, only with proof such as a receipt, an email, a conversation, or the contact point of the edition, and writes the status through definir-inscricao
  - Never invents a date, time, person, or receipt, and comments what is missing and mentions who registered, without repeating a request already commented
  - Leaves a registration with an error or in dispute for the person to decide
  - Moves a registration to not selected when the organization's result shows no spot, and only after a confirmed refusal when it was in dispute
  - Delivers the report in the output model relatorio-de-inscricoes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering, creating a new registration, and answering who registered

### revisar-oportunidade
- **Stability**: experimental
- **Description**: Review the content, body, and notes of an edition that already exists, keeping the notes block and the callout and moving each fact to the right property
- **Properties**:
  - Lives at `.agents/skills/revisar-oportunidade/SKILL.md`
  - Requires the edition to exist, through procurar-oportunidade or criar-oportunidade
  - Keeps an existing notes block, meeting, transcript, or summary on the edition intact, and may copy a supported fact into a property
  - Leaves a property empty and records the pending item in the curation notes when the block does not support the value
  - Preserves a guidance callout on the page and warns before finishing when it is missing and the person asks to organize the body
  - Turns body content actions into ideas and dated tasks, and asks when the date is not safe
  - Writes the strategic reading of fit as a permanent synthesis in the curation notes, without a checklist
  - Writes an incident as a dated comment on the edition, one comment per fact
  - Writes dates in the reply with `Formato da data com dia da semana`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the edition, the group, or the programme, signing up, and creating a task

### criar-ponto-de-contato
- **Stability**: experimental
- **Description**: Create the page of a physical contact point from an existing opportunity, and fix the number, cycle, visual order, status, or start of a point that already exists
- **Properties**:
  - Lives at `.agents/skills/criar-ponto-de-contato/SKILL.md`
  - Searches both lists for the name, uses an existing point instead of creating a second one, asks when several match, and sends a missing opportunity to criar-oportunidade
  - Links one opportunity and the relations the data mapping requires, and leaves a missing group to definir-grupo-de-oportunidades
  - Numbers the title by the highest number found in the point names plus one, not by the visual order alone, and writes the same number in the visual order
  - Fills the cycle with the period that contains the start date, because a point without a cycle disappears from the quarterly view
  - Starts the status at "Não iniciada" unless the person says another, and does not move it for a confirmed participation, a reservation, or a pre-production mention
  - Writes the start only from a date the person said or the opportunity confirms, treats a provisional reservation as no date, saves the date and time when the opening time is known, saves a single date when there is no time, and says when the start stayed empty
  - Fills a missing cycle and an empty visual order without asking, renumbers a repeated number without asking, and asks which status applies when the date has passed and the status is from an earlier phase
  - Links without asking the already-launched expenses that cite the event but have no touchpoint, and says which ones
  - Writes the event date in replies with the weekday, formatted from the YAML mapping under Parâmetros de configuração
  - Leaves the planning, the calendar event, and the trip to organizar-ponto-de-contato and definir-viagem
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the opportunity, planning what is left to organize, writing the calendar event, organizing a trip, and creating a task

### criar-pull-request
- **Stability**: experimental
- **Description**: Open and update a pull request without pushing to the base branch, and hand the merge to mesclar-pull-request
- **Properties**:
  - Before creating the branch, checks that the demand has a task in the tracker of the project, and suggests creating it first when it has none. The task key goes in the branch name and the pull request title as the repository convention says
  - Skill at `.agents/skills/criar-pull-request/`
  - Reads the repository, base branch, PR language, test and build commands, and push timing from the project instructions
  - Follows the `CONTRIBUTING.md` and `AGENTS.md` of the repository for branch, title, description, and checks, ahead of the personal preference
  - Searches the new and changed files and the pull request text for each term of `Termos que não podem aparecer` before opening, and sends a hit back for a fix
  - Opens a pull request only from a `type/short-description` branch, and renames a branch a tool created with another prefix before the push. A rename after the pull request opens closes it, so a new pull request replaces it
  - Before opening, looks for an open pull request with the same title or the same commit, from any branch, including one another agent opened, and updates it instead of opening a duplicate
  - Follows the pull request template of the repository when there is one
  - After the push, once, compares the title and the description with the code that went up, and updates whichever no longer says what the branch does, before answering. Several commits in the same push are one check. Another skill that pushed does the same check, still once
  - Without a terminal, opens the pull request through the GitHub integration, gives the link, and stops; the CI checks of the pull request do the testing
  - `Criar pull request ao terminar` is `rascunho` by default: the code change pushes the branch and opens a draft pull request, and the reply names the branch, says whether it is on GitHub, and includes the link. `sim` opens a ready pull request. `não` waits for an explicit publish request. A draft does not request review. Merging still needs an explicit request
  - `Fatiar por subtarefa` is `não` by default: commits of the same theme stay on the open pull request for that theme. `sim` opens one pull request per subtask. Stacking is for a theme that depends on a pull request still outside the base
  - When the branch already has a pull request or is behind the base branch, follows `atualizar-branch-do-pull-request` before the push
  - The label follows the commit type, not the file extension. `fix` uses the bug label. `docs` uses the documentation label. A Markdown file that corrects an error gets the bug label
  - Hands the labels to `rotular-item`: the type label, plus `Rótulo de PR bloqueado` (`blocked` by default) when the merge waits on something outside the pull request, such as a secret, another pull request, or a step by a person. The description says what is missing, and the label comes off once the block clears
  - Writes each step sentence on its own line, and keeps a command in Scripts disponíveis
  - At the end, follows `sincronizar-status-da-tarefa`
  - A merge request goes to mesclar-pull-request once the pull request is open
  - When the change was validated outside the checks of the pull request and the task has no record of it, follows `registrar-resultados-da-validacao-na-tarefa` before taking the pull request out of draft, and the pull request stays a draft without it
  - With the preview of the pull request published, puts its address in the pull request description and on the task
- **Test Criteria**:
  - [ ] A request to push to the base branch opens a pull request instead
  - [ ] A `claude/…` branch is renamed to `type/…` before its pull request opens
  - [ ] A pull request validated by a local test, with no record on the task, stays a draft and the reply says the record is missing
  - [ ] A pull request whose workflow reads a secret the repository does not have yet opens with the blocked label

### definir-agenda
- **Stability**: experimental
- **Description**: Create, review, alter, reserve, create demand, or sync a Google Calendar event
- **Properties**:
  - Lives at `.agents/skills/definir-agenda/SKILL.md`
  - Reads `Agendas` from the project instructions: each calendar by name and optional ID, with its use (`padrão`, `em uso`, `só leitura`, `aposentada`, or `ignorada`) and an optional purpose. Without a `padrão` calendar, the default is the account's main calendar
  - Reads the list and property names from the data mapping of the project
  - Creates, reviews, or alters a commitment, opportunity, meeting, delivery, or commercial event on Google Calendar, the operational agenda, which is probably connected through Notion Calendar, copying the name and time from the Notion source the person indicated
  - Before changing the title, time, date, place, or context of an event tied to an opportunity, a deal, or a contact point, reads the canonical Notion page and prefers the structured property it already has
  - When the agenda and Notion disagree, uses the most reliable and most recent canonical source, keeps the opportunity's structured date and time as the base, lets an explicit correction prevail, and says what the agenda updated and what it refused
  - Delegates the real event type to definir-tipo-do-evento before creating, reviewing, or altering, and writes only a commercial meeting, an internal commitment, a deadline, or a delivery
  - Searches the agenda by name variations before creating, updates a probable existing event, and asks before creating another when the match is uncertain
  - Before creating or altering, reads the calendars whose use is `aposentada` in `Agendas`, warns when one still has an event, suggests moving it to the default calendar, and moves it there when the person asks to move. It does not write the new event on the retired calendar
  - Checks that Calendar Tools, Google Calendar, Notion Calendar, or an equivalent agenda tool is connected, active, and ready before concluding it cannot act, starts the connection when the tool is available but not ready, continues the original task once it is ready, and explains a failed connection before offering a manual alternative
  - Leaves the route for an opportunity, a contact point, a course, a call, a recurring edition, a task, travel, and cost or payment to definir-tipo-do-evento
  - Writes, recreates, migrates, or reviews a contact-point event on the editable calendar named by organizar-ponto-de-contato, and does not use the removed dedicated calendar
  - Does not classify opportunity, deal, and contact point on its own; that distinction lives in definir-tipo-do-evento
  - Leaves a reservation, a provisional block, a pending event, or a reminder to definir-reserva
  - Leaves a career reservation made before demand exists to definir-agenda-de-popstar
  - Copies an annual Google Calendar title from the record in the list of significant dates and leaves that record to definir-data-significativa
  - Reads the date-with-weekday format from the YAML mapping under Parâmetros de configuração, the first level-2 heading, outside the frontmatter
  - Writes the weekday beside each date in replies, summaries, tables, and descriptions, after checking it against the event date, time, and time zone, and keeps the structured calendar field valid
  - Leaves the production day, the reduced journey, and Saturday alternation to definir-jornada-de-producao, and records the reduced day and the reason in the event description when that skill says so
  - Leaves a trip itinerary to definir-viagem
  - Leaves a trip, mission, opportunity, or Cronograma item that has a date and no confirmed start and end to sincronizar-cronograma, unless the person states it as the plan for a named day
  - Leaves the guest list to definir-convidado
  - Does not invent a date, a time, or a duration
  - When the person states what happens on a named day, records those blocks without asking permission, as all-day blocks when no hour was stated
  - Asks for the departure hour of a confirmed trip and does not record it without one; for a trip not yet confirmed, offers a reservation at an approximate hour or for the whole day
  - Does not write health guidance, and sends a block that would erase one of the `Compromissos de vida` to definir-agenda-de-popstar
  - Leaves the opportunity, the fair, the course, the call for entries, the recurring edition, and the task with their own skills, and offers to create a missing opportunity without creating it
  - Leaves a question about what is already on a day or a week to procurar-agenda
  - Leaves the popstar agenda, reverse planning, and life protection to definir-agenda-de-popstar
  - Leaves time audit to revisar-uso-do-tempo
  - Leaves the learning-resource page, its transcription, and its notes to definir-recurso-de-aprendizado
  - Checks spelling with definir-grafia before the title, sends an external event title to the skill that `Habilidade de tom de voz` names, when there is one, with the canonical name, and puts the canonical page link, one sentence, and only useful search variants in the description
  - Writes a title that a person or an AI can search, with the most searchable canonical name, and with edition, date, city, and a short context when those help
  - Does not save a title that is only Reservado, Evento, Reunião, or Feira, and a provisional title may start with Reservado para or A confirmar when it also carries the canonical name
  - Asks whether a meeting is in person or remote before creating it, and creates a Google Meet link when it is remote
  - Does not ask the person to name the skill
  - Closes with a short summary, lists each event as created, altered, kept, removed, or provisional, and names the time zone used
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the production day, the day or week lookup, the popstar agenda, reverse planning, life protection, time audit, the body of work, a significant date, a trip itinerary, registering the opportunity, organizing the contact point, and creating a task
  - [x] Before saving, the skill delegates the event type to definir-tipo-do-evento

### definir-agenda-de-popstar
- **Stability**: experimental
- **Description**: Turn a named intention into career structure, plan backward from a milestone, confirm each commitment's sense, and protect life
- **Properties**:
  - Lives at `.agents/skills/definir-agenda-de-popstar/SKILL.md`
  - Weighs each commitment with `Critério de sentido` from the project instructions
  - Turns a stated dream or objective into a milestone, commitments, responsible people, a duration, and completion evidence, and does not invent the person, the duration, or the evidence
  - Follows the popstar agenda, which turns intention into structure by combining the named segment, business, communication, money, health, affection, and rest so a career can last
  - Uses `Segmento` from the project instructions as the career segment, such as fashion or music, or the segment the person names
  - Turns a dream into a business through dates, commitments, processes, costs, and expected results, and keeps rigor distinct from perfection
  - Includes the `Atividades do segmento` of the project, and only what was named
  - Uses "Não faça uma peça de sucesso, faça história" as the sense criterion, confirms how each commitment supports history, positioning, revenue, learning, health, or important relationships, and does not invent that support
  - Records an investment of the person's own resources only with a hypothesis, a limit, a cost, a payback period, and a review criterion
  - Reschedules a commitment instead of dropping it, and after more than six months asks for a review of the block and a care action without writing health guidance
  - Organizes the next move for the career stage and prioritizes revenue and financial breath for authorial projects
  - Reads the block-review threshold from the YAML mapping under Parâmetros de configuração
  - Plans dependencies backward from the final date the person chose, includes the margin for review and unforeseen events only when the person or the source named it, and does not invent the slack
  - Answers a reverse plan with the milestone date, stages, dependencies, margin, expected cost, and completion criterion, plus a short summary and the time zone, and does not invent the cost or the criterion
  - Closes every reply with a short summary and the time zone when a date or time is present, and leaves each written event's status to definir-agenda
  - Protects the `Compromissos de vida` that the person, the source, or Google Calendar already named, and does not let a career block erase them
  - Does not write health guidance
  - Sends each defined block to definir-agenda and does not write the Google Calendar event
  - Reserves time for cultural activity, relationships, prospecting, communication, event participation, backstage, the activities of the segment, and lifestyle before spontaneous demand exists, only when the action coheres with the business, and does not register that block as an opportunity
  - Leaves the provisional or confirmed nature of that block to definir-reserva, time audit and the body of work to revisar-uso-do-tempo, a question about what is already on a day or a week to procurar-agenda, and managing a trip to definir-viagem
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing, reviewing, or altering the Google Calendar event, auditing time use, the day or week lookup, a significant date, travel, and replacing health guidance

### definir-arquivos-da-habilidade
- **Stability**: experimental
- **Description**: Place the scripts, references, templates, and tests of a skill, and write Scripts disponíveis
- **Properties**:
  - Lives at `.agents/skills/definir-arquivos-da-habilidade/SKILL.md`, split from criar-habilidade, which points to it
  - Has a script find the project through `HARNESS_ROOT` or the working folder and the core through its own location, never reading a core file the project has its own of
  - Keeps a skill's data in a folder named after it, and creates the skill before moving the data there
  - Keeps a script used by one skill in its `scripts/`, and a script used by several in `.agents/scripts/<nome>/`
  - Names scripts and shared script folders in `Idioma do nome dos scripts`, English by default and overridable in the project instructions
  - Keeps input and output templates out of the body, with one sentence that says when to read them
  - Opens a cited output model from the project's or the core's models folder, or in Notion from `Banco de modelos no Notion` or by its exact title, and says it is missing instead of inventing the format
  - Keeps commands out of the steps and lists them only in Scripts disponíveis, with a path for Notion, where the script may be missing
  - Keeps a case decision the skill learns from the person in a Mermaid decision tree in a `.mmd` file next to `config.yaml`, read top to bottom
  - Regenerates the skill graph in the skills `README.md` after `metadata.related` changes, and does not commit while the Lefthook check fails
- **Test Criteria**:
  - [x] The skill is present at that path

### escrever-documento-do-repositorio
- **Stability**: experimental
- **Description**: Write and update the Markdown documents of a repository, such as the architecture map, the features list, the spec of each feature, the install index, the runbooks, and the architecture decisions
- **Properties**:
  - Lives at `.agents/skills/escrever-documento-do-repositorio/SKILL.md`, with the rules that left the project instructions, as ADR 0029 decides, and the output template at `.agents/assets/templates/especificacao-de-funcionalidade.md`
  - Keeps each subject in one document, and keeps no list of files and folders in any document: an agent lists them from the command line for the current state
  - The skill check fails on a versioned Markdown document that keeps a file tree drawn with box-drawing branches
  - Keeps `ARCHITECTURE.md` to components, boundaries, and how they talk, with no folder structure section, updated in the same change
  - Keeps one hand-written entry per skill in the skills `FEATURES.md`
  - Keeps a product `FEATURES.md` as an index, one line per feature with its name, stability, and a link to its `spec.md`
  - Writes the behavior of each feature in its own `spec.md` under `Pasta das especificações`, in `Idioma das especificações`, with numbered testable requirements and acceptance scenarios, following the `especificacao-de-funcionalidade` output template, and links the how to the architecture, the decisions, and the runbooks
  - Keeps `INSTALL.md` as the index of one runbook per tool, each step with a command and a check, copying configuration from `examples/` and with no number in a step title
  - Keeps one architecture decision per file in `docs/adr/`, in `Idioma das decisões de arquitetura`, and only the decision that holds
  - Declares the `locale` of every Markdown document but the listed exceptions, cites a section by name with a relative link and its anchor, and never writes a release in the text
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-fonte-de-dados
- **Stability**: experimental
- **Description**: Describe a business data source with a JSON Schema and a separate Notion mapping, mark legacy fields, and create a new database in the right place
- **Properties**:
  - Lives at `.agents/skills/definir-fonte-de-dados/SKILL.md`, with the rules that left the project instructions, as ADR 0029 decides
  - Keeps logical names in the schema and the business names in the mapping, as ADR 0001 decides, in the business harness and never in the core
  - Has a core skill stop before writing when a required concept is missing from the mapping, and list a missing optional one at the end without writing it in the page body
  - Marks a legacy field with `deprecated`, a `legacy_` key, `x-replaced-by`, and `x-migration`, writes no new data to it, and deletes it only with the person's yes
  - Creates a new Notion database straight in the teamspace, or private for the person to move when the tool only creates it inside a page
- **Test Criteria**:
  - [x] The skill is present at that path

### escrever-data
- **Stability**: experimental
- **Description**: Write a date and a time in any text in the person's time zone, with the weekday computed, a period with a start and an end, and a relative date resolved
- **Properties**:
  - Lives at `.agents/skills/escrever-data/SKILL.md`, with the date rules that left the project instructions and the `agents-md` model, as ADR 0029 decides
  - Reads the local date and time from the command line before saying "today" or comparing with a deadline, and turns a UTC timestamp into the `Fuso horário` before writing the day
  - Computes every weekday with the core weekday script, never in its head or copied from an earlier message, and fixes a wrong one at once
  - Writes a period in a table with a start and an end column
  - Asks which date counts when "tomorrow" comes between 00h00 and 05h59, before scheduling, sending, or saving
- **Test Criteria**:
  - [x] The skill is present at that path

### contornar-falha-de-ferramenta
- **Stability**: experimental
- **Description**: Try the other means of a session, in the configured order, when a tool or a connector fails, is missing, or the task depends on the browser, before asking the person
- **Properties**:
  - Lives at `.agents/skills/contornar-falha-de-ferramenta/SKILL.md`, with the execution rules that left the project instructions and the `agents-md` model, as ADR 0029 decides
  - Tries other tools and paths of the same connection before calling a failure a lack of access, and tells a restriction, an empty search, and a permission error apart
  - Walks `Ordem dos canais de execução`, asking to turn on a connector the person can enable, and stops only when every means failed, saying what each returned
  - Never works around a permission or security refusal, and asks for the yes again before a side effect when the means changes
  - Calls the API a page uses instead of driving the browser, checks the focus before typing, and proposes the missing CLI, API, MCP, or skill once per service
- **Test Criteria**:
  - [x] The skill is present at that path

### procurar-antes-de-perguntar
- **Stability**: experimental
- **Description**: Look in the connected sources, the databases of the workspace, the trash, and the skills catalog before asking the person a fact, a confirmation, or where something is, or doing a task by hand
- **Properties**:
  - Lives at `.agents/skills/procurar-antes-de-perguntar/SKILL.md`, with the rules that left the project instructions and the `agents-md` model, as ADR 0029 decides
  - Runs the allowed lookups without asking again for a confirmation already given, and asks only for what the sources lack or a human decision
  - Answers a question with the analysis and the text, without sending it
  - Proposes a second search in the trash and the archive before saying an object does not exist, and restores nothing without the person
  - Runs the skill that covers a task before writing by hand, and resolves the next skill in the connected catalog
  - Finds the database, list, or field another skill needs when neither the project parameter nor the data mapping defines it, searching only databases and comparing their properties, as `procurar-banco-de-dados` did before it merged here; the old name stays as an alias
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] A filled database parameter is used without a search
  - [x] A similar database name without the properties is discarded
  - [x] Two candidate databases make the skill ask and not choose
  - [x] With no active database, the trash and the archived ones are searched, or the person is asked if the tool cannot reach them
  - [x] No candidate database makes the skill ask or suggest creation and not create without a yes

### escrever-valor-monetario
- **Stability**: experimental
- **Description**: Write an amount of money in any text, answer, table, or property, in the project's currency format, as a raw number in a numeric property, and with the dollar sign escaped in Notion
- **Properties**:
  - Lives at `.agents/skills/escrever-valor-monetario/SKILL.md`, with the Notion rule that left the project instructions, as ADR 0029 decides
  - Writes the value in `Formato do valor monetário` of the `Moeda`, with the cents of the source, never rounded; a sale price follows definir-formato-do-preco
  - Writes only the number in a numeric property
  - Escapes the dollar sign of a value in a Notion text, as in `R\$ 62,87`, because Notion reads the text between two plain dollar signs as a formula, and rereads the field
  - Writes another currency with its code and converts it only with a dated source
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-aplicacao-textil
- **Stability**: experimental
- **Description**: Register, correct, and link an appliqué, such as an embroidery or a patch, to the variant that has it, with its photo
- **Properties**:
  - Lives at `.agents/skills/definir-aplicacao-textil/SKILL.md`
  - Links the appliqué to the variant, never to the product or the fabric, and accepts from 0 to N appliqués per variant, so a variant without one is valid
  - Reads the appliqué database again and looks for a duplicate by name and motif before creating, and reuses an appliqué that exists, including in more than one variant
  - Keeps the motif as a field of the appliqué, with no relation to a print of the same motif
  - Does not treat the appliqué as a fabric or as a fabric composition row, and asks the person at registration whether it goes on the label, recording the answer in its record, suggesting a field to create when the database has none
  - Leaves the label text to the project default, which it never writes, and accepts an optional short override in a field of the record, only when the person asks for a specific text, refusing one above the character limit parameter, which is empty by default and asked once
  - Charges the person for everything about a new appliqué and its photo, leaves it pending without the photo, and does not charge an appliqué created before the project cutoff date
  - Warns that correcting an appliqué linked to more than one variant changes all of them
  - Calls the database lookup skill when the appliqué database or the photo field is empty in the project instructions, and never asks for the name first
  - Checks whether a motif is the print of a fabric or an appliqué of a variant, since an appliqué of one variant can look like the print of another fabric
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The appliqué is linked to the variant and not to the product or the fabric
  - [x] A variant without an appliqué is valid
  - [x] A new appliqué without a photo is charged and left pending, and one before the cutoff date is not
  - [x] An empty database parameter makes the skill call the database lookup skill and not ask for the name first

### definir-artigo-da-base-de-conhecimento
- **Stability**: experimental
- **Description**: Create, review, and update the knowledge-base article that answers a practical usage question
- **Properties**:
  - Lives at `.agents/skills/definir-artigo-da-base-de-conhecimento/SKILL.md`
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

### definir-artista
- **Stability**: experimental
- **Description**: Register or review an artist or band in the artists database from loose material
- **Properties**:
  - Lives at `.agents/skills/definir-artista/SKILL.md`, moved from a business harness
  - Reads the artists data source name, the field names, the entry curation status, the page and Spotify profile templates, and the sensitive and automatic fields from the project instructions
  - Finds the artists data source by that name through the database lookup skill and asks for the link only when the lookup does not resolve it
  - Runs procurar-artista first, and stops when it finds several pages
  - Shows a plan with the current value, the proposed value, and the source of each field, and writes only after confirmation
  - Keeps dated facts in chronological comments on the artist page, never in the internal notes
  - Writes sensitive fields only with the artist's consent, and keeps member documents on each person's page
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-ativo-imobilizado
- **Stability**: experimental
- **Description**: Register, review, and govern a durable fixed asset
- **Properties**:
  - Lives at `.agents/skills/definir-ativo-imobilizado/SKILL.md`
  - Reads the fixed asset list and its property names from the data mapping of the project, when the person does not name another list
  - Keeps durable, identifiable, non-fungible assets in the fixed asset list
  - States whether the item goes to the fixed asset list or the stock list before creating or linking a page
  - Keeps a durable good subject to depreciation, such as a machine, tool, rack, mannequin, display, computer, or structure, in the fixed asset list
  - Sends fabric, trim, thread, buttons, labels, packaging, production inputs, and consumable office material to the stock list through gerenciar-estoque, including when the purchase was an investment
  - Asks before creating or linking when the destination is unclear, including a hybrid item that wears and can be repaired, and when the choice is among fixed assets, stock, parts, production, or financial context alone
  - On create or update, links the matching entry from the expense list through the cost and investment entries when that property exists, and keeps the amount paid, the purchase date, the supplier, and the evidence used
  - Leaves the financial entry that originated the purchase to lancar-despesa-da-empresa, and does not treat the origin as resolved when no reliable entry exists
  - Starts a purchase of a durable good from that entry, and records the amount paid, the purchase date, and the buyer as the responsible person
  - Relates an existing cost category and an existing owner company, and does not treat the closed brand list as the company
  - Sends a supplier, manufacturer, brand company, or owning company to definir-empresa for lookup, registration, or reconciliation
  - Stores the SKU without a hyphen
  - Leaves state, maintenance, repair, loan, partnership, write-off, disposal, sale, loss, exchange, and depreciation of an existing asset to registrar-ciclo-do-ativo
  - Reads "do we have this asset today" as whether that fixed-asset record exists now, leaves that search to identificar-duplicata, and asks when the sentence does not separate the day from the asset
  - Searches similar assets in Notion through identificar-duplicata before creating or updating one, using the name, category, kind, brand, model, SKU, open and closed dimensions, supplier, purchase date, price, photo, product link, and financial entry when they exist
  - Shows what matches and what differs on a compatible asset, asks before merging, updating, linking, or creating, and does not create a duplicate from a slightly different title or description
  - Reads a receipt, invoice, item photo, product link, or context when it brings useful data, fills the matching structured property, keeps the financial receipt on the expense entry, and uses the page body for context, a decision, a pending item, or a note without a property
  - Leaves that search to identificar-duplicata and merging the same asset to mesclar-registro
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses stock, recording the payment, the asset life cycle, what is on today, an existence-only check, merging the same asset, creating the company, and creating the cost category

### definir-campanha-de-conteudo
- **Stability**: experimental
- **Description**: Create, review, follow, or close a content campaign, including promoting a topic to a campaign
- **Properties**:
  - Lives at `.agents/skills/definir-campanha-de-conteudo/SKILL.md`
  - Reads the list of content campaigns and its property names from the data mapping of the project, with the list of posts and the list of significant dates when the mapping has them
  - Anchors the window on a significant date, moves a past reference date to its next occurrence, and avoids overlapping another campaign or another dated narrative
  - Writes the strategy in the page body, with weekly stages that each carry an editorial role, suggested content, and metrics, and sends the promise and the call to action to `Habilidade de tom de voz`
  - Keeps the status in line with the window, and records the origin when a post topic becomes a campaign without deleting that post
  - Starts the editorial goal from `Referências da estratégia de conteúdo`, and any reference the person gives
  - Leaves the posts of the campaign to planejar-calendario-de-conteudo
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses creating the campaign posts, checking the calendar mix, writing the script or the caption, and registering the significant date

### definir-codigo-fiscal
- **Stability**: experimental
- **Description**: Register, review, and validate the NCM tax code of a good and link it to the variants
- **Properties**:
  - Lives at `.agents/skills/definir-codigo-fiscal/SKILL.md`
  - Leaves the duplicate check to identificar-duplicata and keeps one record per code number
  - Saves as the source a stable official link that opens the code, checked before saving, and fills the source when it is empty or broken
  - Keeps in the code record only the characteristics that lead to the classification (kind of good, use, predominant material and, for clothing, construction), never the products that use it
  - Records every confirmation, decision, or status change as a dated comment on the code page
  - Reads the predominant material from the composition list and never copies the composition to the code
  - For clothing, asks for the construction (knit or woven) together with the fiber, because the construction decides the chapter first
  - Moves a code to the AI-validated status after checking the official source, the composition, and the characteristics, and to the person-validated status, the stronger one, only with a person's yes
  - Asks all the classification traits at once when a variant is registered or launched: kind of good, how it is used, closing side, construction, and each material with its percentage
  - Publishes the code to the online store in the country harmonized code of the variant, keeping the code list as the source
  - Breaks a tie between two fitting headings with the project's tie-break criteria, applied in order, such as the lowest tax burden for the company's tax regime or the less gender-oriented heading, and leaves the choice to the person when none decides
  - For the lowest tax burden, reads the rate from the code list, or from the official source when it is missing, and records it on the code page with the source. The tax burden only breaks a tie that the chapter notes and the General Rules of Interpretation leave open
  - Links the code to the variant, not to the unit, and links it to the product only as a temporary step while the variant has no field
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses issuing the invoice, registering the material, and setting the price

### definir-composicao-textil
- **Stability**: experimental
- **Description**: Record, correct, and review the textile composition of a product variant, one row per part and fabric, and build the label composition without repeating a fabric
- **Properties**:
  - Lives at `.agents/skills/definir-composicao-textil/SKILL.md`
  - Finds the product and variant by name and name variations and reads all the variant composition rows before changing any
  - Links each part of the variant to a fabric (front one fabric, lining another) and copies neither the composition nor the print of the fabric
  - Picks the closest option of the part field, says which one it used, and asks for approval before creating an option
  - Keeps one row in the canonical part per variant, asks which face of a double-sided product is the canonical one, and warns that the SKU prefix may change
  - Points each row to the real fabric registered by the fabric skill, and uses a generic fabric only when the person does not know it
  - Builds the label with one item per distinct fabric, counts the same article in different colors once, and leaves out finishing parts whose fabric is already in the front or the back
  - Lists after the fabrics the appliqués of the variant that the record marked for the label, showing the override text when the record has one and saying the project default applies when it does not, without writing any text; unmarked ones stay out
  - Treats a print as part of the fabric, never of the composition or the product: another print is another fabric; an appliqué belongs to the variant, optional and from 0 to N, and is not a fabric composition row
  - Calls the database lookup skill when the composition database is empty in the project instructions, and asks the person for the canonical part and the finishing parts when those are empty
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] An empty database or canonical part parameter makes the skill ask and not choose
  - [x] A double-sided product has one canonical row and the other face in the back option
  - [x] The label counts a fabric once and leaves out repeated finishing parts
  - [x] A requested correction is written and an unlinked row is deleted only with approval

### definir-conta-bancaria
- **Stability**: experimental
- **Description**: Register, review, or update a bank or payment account, personal or business, and record what happened to it
- **Properties**:
  - Lives at `plugins/finance/skills/definir-conta-bancaria/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0
  - Leaves the existence-only check to identificar-duplicata, expenses to lancar-despesa-da-empresa, a received sale to the skill the project names, a missing company to definir-empresa, and a missing person to definir-pessoa
  - Treats a page whose title starts with a template title from the project instructions as a template and creates a new page instead of filling it
  - Links a business account to the holding company and a personal account to the holding person, and keeps both accounts of the same person apart
  - Fills branch, account, check digit, and holder only from the source
  - Keeps the account history in dated comments, never in the page body, and mentions other pages by ID
  - Reads the main Pix key from the account record and includes it, even a random one, when it gives payment details to someone who will pay; asks only when the project makes the key mandatory and the field is empty, then saves it in that field, and suggests the field when the list lacks it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording the sale or the expense, registering the company or the holder, and an existence-only check

### definir-convidado
- **Stability**: experimental
- **Description**: Check each person's participation and locality before inviting them
- **Properties**:
  - Lives at `.agents/skills/definir-convidado/SKILL.md`
  - Verifies one by one who will actually attend, using registrations, opportunities, the schedule, trips, responsibility, confirmed descriptions, and localities as evidence
  - Does not invite every partner only because the commitment belongs to the company, sits on a shared calendar, or is a formative opportunity
  - Invites each person only for the commitment that matches their physical presence, confirmed participation, or operational responsibility when they are in different cities or squares in the same period
  - Treats a simultaneous geographic conflict as an agenda split
  - Removes a wrong guest only after authorization and names that correction in the operation summary
  - Asks before sending or removing an invite when individual participation stays ambiguous
  - Leaves the event time to definir-agenda, an untimed schedule item to sincronizar-cronograma, the registration status to definir-inscricao, and time audit to revisar-uso-do-tempo
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording the event time, syncing an untimed item, updating a registration, and auditing time use

### definir-cor
- **Stability**: experimental
- **Description**: Catalog a supplier or manufacturer color and link it to fabrics, trims, threads, and stock items
- **Properties**:
  - Lives at `.agents/skills/definir-cor/SKILL.md`
  - Writes the color number as text with the characters the supplier gave, including a leading zero and the library abbreviation, and never writes one library's hex on another
  - Titles the page with the company and the number, adding the commercial name in parentheses only when the supplier catalog gives it, and links the company in the company relation
  - Leaves the commercial name empty until confirmed and never assumes a generic visual name
  - Records the origin of the hex in the page body, not in the name variations, and leaves metals without a hex
  - Never starts a trial or a subscription and does not get around the Pantone paywall
  - Takes the family from the color page of the supplier library, warns only when the registered family differs from it, and does not correct it alone
  - Looks the color up before another skill links it to an item, and creates it with the company and the number when it is missing
  - Calls the duplicate and database lookup skills, and the company and spelling skills for the company
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] A code with a leading zero is written as text
  - [x] The TCX and TPG hex are never swapped
  - [x] The page title follows the company, number, and optional commercial name
  - [x] A color without an official name keeps the name empty
  - [x] A missing color is created with the company and the number before the link is made

### definir-aviamento
- **Stability**: experimental
- **Description**: Catalog a trim, link it to the products that use it, and propose or look up the expense of buying it
- **Properties**:
  - Lives at `plugins/fashion/skills/definir-aviamento/SKILL.md`, in the `fashion` plugin, and starts at version 0.1.8
  - Treats the trims database as the source of truth, and links a product to the trim through the `Usado em` relation, never as loose text in the product page
  - Looks the trim up first, including its name variations, links an existing one, creates a missing one with the minimum before linking it, and asks for confirmation when two records match
  - Keeps the short description free of any measure, and moves a measure it finds there into the millimeter properties
  - Writes only the width, height, and depth in millimeters as whole numbers, and never edits the centimeter and `Medidas` formulas
  - Fills the company that designed the trim and the producing company as separate properties, accepts the same company in both, and fills only the one it confirmed
  - Writes the name variations as a bulleted list with each term in quotes, separated by semicolons, ending with a period
  - Looks up or proposes the expense of buying the trim through the company expense skill, and sends the stock balance of a consumable trim to the stock skill
  - Keeps the cost trace in the product cost database when the trim weighs on the cost, without replacing the trims relation
  - Calls the duplicate, company, person, spelling, color, and stock skills
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] An existing trim is linked and not created again
  - [x] A missing trim is created with the minimum before the link is made
  - [x] A measure in the short description moves to the millimeter properties
  - [x] The formula properties are never written
  - [x] The design company and the producing company are filled as separate roles
  - [x] The name variations follow the quoted bullet list format
  - [x] The expense is looked up or proposed through the company expense skill, never created alone

### definir-cuidados-de-conservacao
- **Stability**: experimental
- **Description**: Define, correct, and review the care instructions on the label of a textile product variant by NBR NM ISO 3758, with the washing, bleaching, drying, ironing, and professional care symbols
- **Properties**:
  - Lives at `plugins/fashion/skills/definir-cuidados-de-conservacao/SKILL.md`, in the `fashion` plugin, and starts at version 0.1.0
  - Reads `Onde gravar os cuidados`: with `variante`, the default, it records the care on the variant, one property per process; with `tecido e aplicação`, it records the care from the sheet on each fabric and appliqué, computes the variant's care from its parts, says which process came from the project default, and never creates a care property on the variant
  - Treats the care as belonging to the variant, not the fabric, and reads the care of every fabric and appliqué of the variant from the supplier sheet, with the source link, never from memory
  - Asks the supplier for a missing care through the fabric skill and records no care for that variant until the sheet arrives
  - Builds one care for the product as a whole, keeping in each process the gentlest limit among the parts, and says which part limited each process
  - Writes the five processes in the order the technical regulation requires, and applies its rules: professional cleaning when washing is not allowed, natural drying when tumble drying is not, and "produto descartável" when nothing is allowed
  - Uses the symbols of the edition in `Edição da NBR NM ISO 3758`, 2026 by default, and adds the matching text to each symbol missing from `Edição citada pelo regulamento técnico`, 2013 by default
  - Sends a doubt about a symbol or a regulation rule to the agent in `Agente de norma ou lei`
  - Reviews in batch through a plan validated against the sheets, writes only after the person's yes, and hands over the variants whose care changed so their labels can be recreated, without printing any; with `tecido e aplicação`, the plan also lists the fabrics and appliqués to record and sets apart the variants that only gain the sheet as source
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] Two fabrics with different care give one care, with the part that limited each process
  - [x] Washing not allowed brings professional cleaning, and tumble drying not allowed brings natural drying
  - [x] A fabric without care on its sheet makes the skill ask the supplier and record no invented care
  - [x] A symbol that exists only in the newer edition gets its matching text
  - [x] The answer names the edition used and the source of each care
  - [x] The batch review shows a plan, writes after the yes, and lists the variants that changed
  - [x] Without `Onde gravar os cuidados`, the care is recorded on the variant as before
  - [x] With `tecido e aplicação`, the care is recorded on the fabric and appliqué, and no care property is created on the variant
  - [x] With `tecido e aplicação`, the batch plan sets apart the variants that only gain the sheet as source, and only the changed ones go to the label list

### definir-data-significativa
- **Stability**: experimental
- **Description**: Register, review, or alter a record in the list of significant dates
- **Properties**:
  - Lives at `.agents/skills/definir-data-significativa/SKILL.md`
  - Reads the list of significant dates and its property names from the data mapping of the project
  - Registers, reviews, and alters a commemorative date, holiday, milestone, season, or window in that list
  - Before creating a record, searches the main term and useful variations in the event title, filters by the same month or year when that window separates records, and compares the date, the category, and the source on each possible match
  - When an equivalent record is confirmed as the same event and date, points to it as canonical and fills the source or the notes when the material already has them
  - When similar names are confirmed as different editions, years, cities, or contexts, creates the record with a name that includes the year, edition, city, or country that separates them
  - Puts the year at the end of an annual event title, renames a record that lacks the year, and keeps different years as different records
  - Reads the date-with-weekday format, the annual-title pattern, and the calendar sources from the project instructions. Each source in `Fontes de calendário` has its URL and the country code that site uses, and the skill asks the code when a URL needs it and it is empty, the default
  - When a holiday or commemorative date has no source in the material, follows the calendar sources Notion usually uses, with that year and the country code of each source, without restricting the source to them, and reads a missing date from the page consulted
  - Writes the weekday beside each date in replies, summaries, tables, and descriptions, after checking it against the event date, time, and time zone, and keeps the structured field valid
  - Leaves a question about when the date falls, or whether it is already listed, to procurar-data-significativa
  - Leaves the day or week lookup and the calendar event to other skills
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses looking up when the date falls, the day or week lookup, creating or changing the calendar event, reverse planning, managing travel, registering the opportunity, organizing the contact point, and creating the task

### definir-formato-do-preco
- **Stability**: experimental
- **Description**: Decide whether a sale price is round or broken, its ending, and the rounding of the cash and installment prices
- **Properties**:
  - Lives at `plugins/retail/skills/definir-formato-do-preco/SKILL.md`, in the `retail` plugin, which the `core` also loads until 2.0
  - Keeps the round price as the default and accepts a broken one only with a stated function, such as conversion, entry product, campaign, clearance, or a price barrier
  - Rounds a price that comes from a fee or an installment term up to the nearest round price and shows that the net value is not below the base price
  - Gives the cash price the ending the project sets and says that it is a conversion price
  - Asks before treating a price that the person already set as changed to fit the format
  - Leaves recording the price, its history and its justification to registrar-preco-de-produto-fisico
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] A piece that must sustain desire gets a round price, and an entry item may get a broken one with the function said

### definir-idioma-da-conversa
- **Stability**: experimental
- **Description**: Define the language of a text written to a person
- **Properties**:
  - Lives at `.agents/skills/definir-idioma-da-conversa/SKILL.md`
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
  - Lives at `.agents/skills/definir-janela-de-contato/SKILL.md`
  - Saves the rest days and the times without contact in the properties the parameters name, never in the notes, with each time as `HH:MM` text of 24 hours
  - Asks before creating a missing property and says the window in the reply when the parameter is empty
  - Checks the window before sending and again at the time of sending, for each person named in a group, and sends nothing outside it, by any channel
  - Does not send when the window is filled and the person has no time zone, and asks once
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The window goes in the property and never in the notes

### definir-local-fisico
- **Stability**: experimental
- **Description**: Confirm the physical place of an event or contact point: space name, full address, venue company, and locality
- **Properties**:
  - Lives at `.agents/skills/definir-local-fisico/SKILL.md`
  - Reads the company list, the locality list, and their property names from the data mapping of the project
  - Asks when the space name or the full address is missing, and never deduces the address
  - Searches the venue company by name and spellings, asks before registering a missing one through definir-empresa, and only then links it
  - Validates the locality of the place against the locality of the company, and records and confirms a conflict before writing
  - Sends a city that is missing from the locality list to definir-localidade-geografica, and never uses the state as an approximation
  - Keeps a room, stage, or auditorium one level below the company, only where the mapping has a place for it, and asks otherwise
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the company itself, the city, state, or country, the trip, the calendar, and the opportunity

### definir-empresa
- **Stability**: experimental
- **Description**: Register, update, validate, or consolidate a company, including a supplier
- **Properties**:
  - Lives at `.agents/skills/definir-empresa/SKILL.md`
  - Reads the company list, its property names, and its options from the data mapping of the project, when the person does not name another list
  - Leaves the existence check to identificar-duplicata, spelling to definir-grafia, the social profile to definir-perfil-social, and merging the same item to mesclar-registro
  - Requires a responsible person when validating an active, potential, or relevant supplier for a quote, purchase, partnership, or commercial relationship
  - Supports a minimal payment-recipient record from evidenced identity after deduplication, returns its page to the caller, and keeps a missing site and legal name pending, and a missing contact only for a continuing relationship, without declaring commercial validation complete
  - Prefers a manager, commercial representative, seller, owner, or the contact who handles service
  - Adds the supplier option to the audience type when that fits, without removing the values already there
  - Checks the related companies on the person and relates the company when that inverse link is missing
  - Uses notes only to qualify the role, context, pending item, or certainty, and does not treat the owners or the reviewer as that person
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses an existence-only check, spelling, social-profile normalization, merging the same item, and deleting without an order
  - [ ] A payment recipient identified by name and company identifier is registered without inventing a responsible contact and returned for linking to the payment

### definir-estampa
- **Stability**: experimental
- **Description**: Register, correct, and link a print to the fabric that has it, with its photo
- **Properties**:
  - Lives at `.agents/skills/definir-estampa/SKILL.md`
  - Links the print to the fabric, never to the product or the variant, and registers a missing fabric with the fabric skill first
  - Reads the print database again and looks for a duplicate by name and motif before creating, and reuses a print that exists
  - Keeps the motif as a field of the print, with no relation to an appliqué of the same motif
  - Charges the person for the photo and the information of a new print, leaves it pending without the photo, and does not charge a print created before the project cutoff date
  - Warns that correcting a print linked to more than one fabric changes all of them
  - Calls the database lookup skill when the print database or the photo field is empty in the project instructions, and never asks for the name first
  - Checks whether a motif is the print of a fabric or an appliqué of a variant, since an appliqué of one variant can look like the print of another fabric
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The print is linked to the fabric and not to the product or the variant
  - [x] A duplicate is searched before creating
  - [x] A new print without a photo is charged and left pending, and one before the cutoff date is not
  - [x] An empty database parameter makes the skill call the database lookup skill and not ask for the name first

### definir-filtro-de-email
- **Stability**: experimental
- **Description**: Create, edit, and check email filters without hiding mail the person wants to see
- **Properties**:
  - Lives at `.agents/skills/definir-filtro-de-email/SKILL.md`
  - Reads the account's existing filters first and edits a filter for the same sender instead of duplicating it
  - Tests the criterion in the exact account and reads the subjects it matches before saving
  - Adds a new sender address with `OR` and keeps the old one, so the filter keeps covering the history
  - Keeps a filter that matches few or no conversations, because the sender's volume can grow, checks that its address is right, and deletes a filter only when the person asks
  - Skips the inbox only for senders that never bring something the person may want to follow or answer; a sender that announces events, workshops, courses, or opportunities, or a thank-you note after an event, stays in the inbox
  - Adds never mark as important to any filter that skips the inbox, because an inbox can let important mail override filters
  - Tries the connector, then the browser in the mailbox account, then returns the ready query, and asks the person to sign in instead of signing in for them
  - Follows `rotular-item` to reuse or create the filter's label before saving, keeps a tool label out of a filter, and lets the filter apply the label to the conversations
  - Reads the saved filter back and checks label, inbox, importance, and read state on the conversations it reached
- **Test Criteria**:
  - [x] The filter rules and parameters moved from `organizar-emails` without loss
  - [x] User-provided acceptance examples are recorded in Portuguese Gherkin
  - [ ] Validate with a real filter change in a clean session

### definir-fonograma
- **Stability**: experimental
- **Description**: Register or review a sound recording from its ISRC, streaming links, key, tempo, or credits, linked to its musical work
- **Properties**:
  - Lives at `.agents/skills/definir-fonograma/SKILL.md`
  - Finds the recordings database by the `Nome do data source de fonogramas` parameter and maps its fields through `Campos da base de fonogramas`
  - Searches by ISRC or track name before creating, and stops on more than one match
  - Takes the ISRC only from the distributor, keeps it when the distributor changes, and never invents it
  - Stores streaming links without tracking parameters
  - Links each recording to its musical work, following `definir-obra-musical` when the work is missing
- **Test Criteria**:
  - [ ] A new recording gets one page with a valid ISRC and clean links, linked to its work
  - [ ] A distributor change keeps the ISRC and leaves the takedown of the old distributor as pending until the tracks are live

### definir-grafia
- **Stability**: experimental
- **Description**: Settle the spelling of a person, a company, or a product named by the team, and keep a newly seen wrong form
- **Properties**:
  - Lives at `.agents/skills/definir-grafia/SKILL.md`
  - Says which name goes in each use: the civil name for a form that asks for the official document, the social name for a registration that accepts it and for every message, and stops to ask when the civil name is empty
  - Reads the list of people and the company list, with their property names, from the data mapping of the project, in the connected workspace
  - Writes the full name or the company name in the reply, and searches with every variation plus the correct first name and surname as plain text, without the from: operator
  - Treats a nickname and the correct first name of one record as the same person, and does not report a first-name search as a miss for the nickname
  - Appends a previous or wrong form in the same bullet style, without replacing the record name or the existing items, and leaves a rename or a canonical-name consolidation to mesclar-registro
  - Does not write when more than one record matches, and does not create the company
  - When a screenshot shows a missing person or profile, follows definir-pessoa and definir-perfil-social for what is missing, and uses the record that already exists
  - Resolves names in dictated commands accompanying images, including expense requests, before the caller writes them
  - Returns the canonical name, record link, and search variants to the caller without altering the original evidence or executing the operation
  - Treats phonetic similarity as a candidate, not identity confirmation; an explicit correction pointing at a record confirms the match
  - Resolves a product name from a team phrase, searching the product pages, the variants, and the stock units, before a text to a third party, shows the names found and asks which is canonical instead of trusting the registry title, writes the canonical name after the yes, and proposes moving the old title to the name variations without writing until the person agrees
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses creating the company, renaming the record, and executing the destination operation
  - [ ] The dictated-command correction returns the confirmed record and preserves existing variants

### definir-historia-de-usuario
- **Stability**: experimental
- **Description**: Write, review, or refine the user story of a demand that changes a person's experience at any touchpoint, with acceptance criteria and every interface text in the brand voice
- **Properties**:
  - Lives at `.agents/skills/definir-historia-de-usuario/SKILL.md`, with the output template at `.agents/assets/templates/historia-de-usuario.md`
  - Writes the story, assumptions, scope as a to-do list, out of scope, acceptance criteria in "Dado que", technical notes, interface texts and non-technical notes
  - Writes every interface text through `redigir-com-tom-de-voz`, including the texts of a "coming soon" feature
  - Puts the story in the task page body, keeps `Propriedade de contexto da tarefa` for context, definition of done, impact, risk and pending items, and puts bug evidence in `Propriedades de evidência da tarefa`
  - Turns each acceptance criterion into a numbered requirement of the feature `spec.md` when the delivery ships
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] The scenarios in `features/historia-de-usuario.feature` pass in a real case

### definir-instrucoes-do-projeto
- **Stability**: experimental
- **Description**: Write and review a project's instructions file so that it holds only what every session needs, as ADR 0008 decides
- **Properties**:
  - Lives at `.agents/skills/definir-instrucoes-do-projeto/SKILL.md`, with the output model `agents-md` at `.agents/assets/templates/agents-md.md`, cited by name
  - Measures the instructions with the skill checker before and after, against the skill body limits
  - Classifies each passage by destination: stays, contributing guide, architecture map, design document, a new skill, product documentation, the data, or the parameters in the frontmatter
  - Sends no list of files and folders to any document, since the command line lists them
  - Writes in the language set by "Idioma das instruções do projeto", Brazilian Portuguese by default, which a project changes in its own `AGENTS.md`, one rule per line, with separate parts for Notion only and coding tools only, and no part for anywhere: every rule lives in a skill
  - Builds `metadata.parameters` in the frontmatter as a tree, a `Global` entry and one entry per skill, copying each key from the skill and listing only values that differ from the defaults
  - Creates each destination before removing the passage, then updates the references to the old location
  - Keeps every YAML a skill or a project writes valid, with short one-line parameters, and reads it with a parser before saying it is done
  - Keeps the defaults in the core frontmatter and only the changed values in a business harness, and lets a project that runs only in a coding tool keep a skill's parameters in a `config.yaml` instead, never both, as ADR 0020 decides
- **Test Criteria**:
  - [ ] Instructions over the body token limit end under it, with every moved passage reachable from its destination
  - [ ] A parameter added for two skills lands in `Global` under the exact key the skills read

### definir-grupo-de-oportunidades
- **Stability**: experimental
- **Description**: Create, review, or correct the canonical group of an opportunity
- **Properties**:
  - Lives at `.agents/skills/definir-grupo-de-oportunidades/SKILL.md`
  - Reads `Considerar grupos de oportunidades` from the project instructions, and with `não` says the business does not use groups and stops
  - Reads the group list, the opportunity list, and their property names from the data mapping of the project, and stops before creating when the group title or the edition group is missing from it
  - Keeps the group title free of year, edition number, and date
  - Searches title, canonical name, aliases, organizer, venue, profile, and event family before creating a group, and asks when the match is uncertain
  - Puts recurring workshops of one organizer under one group, and leaves a program with its own audience in its own group
  - Relates an official social profile on the group
  - Turns a dateless page in the opportunity list into a group, and archives that page only after the stable facts are copied
  - Links the dated editions that have no group, for a business that starts considering groups
  - After linking an edition, checks for a duplicate group, relinks to the canonical one, merges useful data, and asks before archiving the duplicate
  - Keeps a notes block on the group intact, and lists at the end each value that has no property to go to
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the edition, checking whether the edition exists, organizing the participation, registering someone, creating a task, and reading an image

### definir-inscricao
- **Stability**: experimental
- **Description**: Define a registration, including one that is not in the list yet
- **Properties**:
  - Lives at `.agents/skills/definir-inscricao/SKILL.md`
  - Reads the registration list, its property names, and its status options from the data mapping of the project, stops before creating when the edition, the status, who made it, or the person or company is missing from it, and lists at the end each value that has no property
  - Updates one registration, and creates the row when the person sends a registration that is not there and the message or photo already names who made it and for which person or company
  - When a message or a completed-order photo confirms that participation, or the person states that the registration was made or confirmed, sets the status to the confirmed option
  - Celebrates after the status is saved, and does not stop at the celebration
  - When more than one registration matches and no page was named, names each and asks which to change before celebrating that confirmation
  - Leaves the other registrations of the event unchanged
  - On an existing row, changes only the named property, attaches the confirmation photo to the receipts in that same write, and does not fill the confirmation date unless the person states it
  - When the person states the day they sent the registration, writes that day and does not ask for the hour
  - Spells names through definir-grafia
  - Keeps a contested refusal on the registration as in contestation, proposes creating the option when missing, leaves the opportunity as not selected until the organization decides, and records the outcome in a dated comment
  - Sets lost when the registration could not be completed and not selected when it was sent and not chosen, waitlist included
  - Separates the deadline to confirm interest from the deadline to pay across every source, never invents a date, and does not call a participation safe without one unless it is confirmed and paid
  - Turns a pasted form into an in-progress registration whose body holds the form, never the opportunity body
  - Keeps a positive conversation as in progress until an operational confirmation, and points to the negotiation in the notes
  - Stores the order number and the registration code in separate properties, looks up the participant before creating, and attaches closing evidence to the opportunity
  - Does not put the photo in the page body, and does not decide whether a task exists
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses only celebrating without saving, only looking up who registered, and deciding whether a task exists

### definir-issue-do-github
- **Stability**: experimental
- **Description**: Open, review, edit, or translate a GitHub issue for a technical demand
- **Properties**:
  - Lives at `.agents/skills/definir-issue-do-github/SKILL.md`, with the output template at `.agents/assets/templates/issue-do-github.md`
  - Reads `Repositório` from the project instructions or the `origin` remote, and `Idioma da issue`, declared in `Global` and overridden per project
  - Searches open and closed issues before opening one, and stops when one already covers the demand
  - Writes a Conventional Commits title whose type comes from the effect of the delivery, with the description and the body in `Idioma da issue`
  - Reads the output template before writing or editing any issue, including one that comes from a finding in the middle of other work, and follows its sections in order
  - Uses the language the repository documents or uses in its recent issues when it differs from `Idioma da issue`, and says which language it used
  - Writes the problem with the real case, the proposal, and a verifiable done criterion
  - Translates an issue in another language without losing links or references
  - Marks a dependency in GitHub Relationships: blocked by, blocking, relates to, or parent. A comment that only says the dependency does not count
  - Does not close an issue by scanning the open list. The issue closes when the citing pull request merges and its done criterion is met
  - When a new issue replaces another, opens its body with a GitHub `> [!NOTE]` alert linking the old one, and closes the old one with a comment that opens with a `> [!IMPORTANT]` alert linking the new one
  - Attaches supporting material as an issue artifact instead of pasting it in the body or a comment: a plan as `plan`, research as `generic`, a diagram or prototype as `embedded_html`, an outside page as `link`. Edits the same artifact to keep its version history, and, when no connection can create artifacts, warns the person and follows `Material sem artifact`: `perguntar` offers the description, a comment, or both; `descrição` or `comentário` puts it there
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-jornada-de-producao
- **Stability**: experimental
- **Description**: Decide whether a day is a production day and how long that block lasts
- **Properties**:
  - Lives at `.agents/skills/definir-jornada-de-producao/SKILL.md`
  - Reads weekday production duration, reduced production duration, and reduced end time from the YAML mapping under Parâmetros de configuração
  - Uses the weekday production duration inside the agreed window, and the reduced duration ending at the reduced end time on a holiday, Saturday, or Sunday only after an explicit request
  - Leaves Saturdays committed to a fair, a pop-up, or a commercial event free of production, and follows the Saturday alternation interval the person defined
  - Leaves recording the event, including the reduced-day note in the description, to definir-agenda
  - Leaves the contact point to organizar-ponto-de-contato
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording the event, the day lookup, the popstar agenda, and organizing the contact point

### definir-lancamento-financeiro
- **Stability**: experimental
- **Description**: Interpret a simple sale, expense or financial money movement and route what is not that entry. Handles revenues, sales, expenses and payments. Do not confuse with musical or product launches.
- **Properties**:
  - Lives at `plugins/finance/skills/definir-lancamento-financeiro/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0
  - Reads `Moeda`, `Moedas estrangeiras`, `Habilidade de venda`, and `Habilidade de projeção de caixa` from the project instructions
  - Records an expense in a foreign currency with the original amount, the exchange rate, and the amount in `Moeda`, and asks when the rate is missing
  - Asks before recording when company or personal, sale or expense, or the payment form is missing
  - Keeps a personal entry out of the company source and sends a company expense to lancar-despesa-da-empresa
  - Sends a sale to the skill that `Habilidade de venda` names, when there is one, and does not store it in the expense list
  - Classifies a company expense with the configured classes and does not create a missing category
  - Adds the entry to what the source already has and does not rebuild or delete prior entries
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the DRE, the cash-flow statement, the price, the monthly plan, the durable good, and the fair cash projection
- **Aliases**: definir-lancamento

### definir-link-rastreavel
- **Stability**: experimental
- **Description**: Build, review, or fix the UTM parameters of a link by the standard meaning of each parameter, with no internal id or personal data
- **Properties**:
  - Lives at `.agents/skills/definir-link-rastreavel/SKILL.md`
  - Answers to the earlier names `definir-link-utm`, `definir-parametros-utm`, `definir-rastreio-de-link`, and `gerar-link-com-parametros-utm` through `metadata.aliases`
  - Reads the allowed sources and mediums from a field of a data source in the connected workspace when the project names one, or else from the parameter lists, and asks instead of inventing a value
  - Reads the own domains from parameters
  - Puts the internal role of a team member who promotes with their own profile in `utm_marketing_tactic`, from the `Táticas` list, with their public handle in the campaign name and never their name
  - Builds `utm_campaign` from the `Modelo do nome da campanha` template when the project sets one, dropping a bracketed part with its separator when its value is empty, and treats a generator, API, MCP or command line that builds the name another way as a failed check
  - Keeps `utm_term` empty except for a paid keyword or an automation keyword
  - Separates words in every value with one `Separador`, underscore by default, in every place that builds links (site, on-screen generator, API, MCP, command line), and converts slugs to it
  - Never puts an internal id (page, database, record, user, or CRM) or personal data in any parameter, and uses the public name, such as the event slug, in `utm_campaign`
  - Allows `utm_id` only for a public campaign id: one from an external platform, or one the project generates, which may combine the event with who promotes it (the brand, an artist, or an influencer); never a UUID or an id the site API returns
  - Keeps `utm_id` optional in a link generator, whether a screen, an API, an MCP, or a command line, and never fills it with the event id
  - Puts UTM on a link to the same site only when the `UTM em link no mesmo site` parameter says so, for sites whose next page forwards the UTMs to another site
  - Says "link to the same site" and "link to another site" instead of "internal link", which also names the internal area of a site
  - Reviews a link, a generator, or code and names each failed check, where it is, and the right value
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### definir-localidade-geografica
- **Stability**: experimental
- **Description**: Register, review, or fix a country, state, or city in the locations list
- **Properties**:
  - Lives at `.agents/skills/definir-localidade-geografica/SKILL.md`
  - Reads the list and its property names from the data mapping of the project, and stops before writing when the name, the type, or the parent is missing from it
  - Checks for a duplicate through identificar-duplicata before creating, and updates or relates the existing page instead
  - Keeps each page under the level right above it through the parent, country, state, city by default, and fixes an empty or wrong parent before finishing
  - Reads the hierarchy levels from the `Níveis da hierarquia` parameter or detects them in the workspace, so a business may add a planet, a continent, or a region, and limits a level to some countries through `Níveis só em certos países`
  - When the list is not in the data mapping, searches the connected workspace for it, confirms when several match, and asks whether to create it or where it is when none does, instead of stopping
  - Requires ISO 3166-1 on a country and ISO 3166-2 on a state, and leaves the city code optional
  - Names a state and a city by the project parameters `Padrão do nome do estado` and `Padrão do nome da cidade`
  - When a mentioned city is missing, asks its opportunity priority and creates it with that priority and the state as parent, and never uses the state as an approximation
  - Records the source and the pending doubt in the notes when the source is partial
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses only checking existence, spelling, merging, the physical venue or company, and deleting

### definir-lote-de-ingresso
- **Stability**: experimental
- **Description**: Check, register, or fix an event's ticket batch in the batch database, with the value, the fee, the quantity, the sales window, and the receiving account
- **Properties**:
  - Lives at `.agents/skills/definir-lote-de-ingresso/SKILL.md`
  - Reads the batch, event, and account data sources, the field names, the window statuses, whether the value includes the fee, and who decides the fee from the project instructions
  - Lists the batches linked to the event, and treats a batch written only in the event page body as a launch error
  - Fixes a batch already linked to the event instead of creating another record
  - Proposes price and quantity from the previous edition of the same product and place only with the person's yes
  - Asks who decides the fee before saving, and saves the value with or without the fee as the project says
  - Saves only after the person says yes, and counts a batch as launched only with its link
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses opening sales on a ticketing platform, deciding price and quantity, and checking a sales page

### definir-medicao-de-metrica
- **Stability**: experimental
- **Description**: Record the values of a metric in the measurement history, one record per reference period, and review or create the metric without duplicating the concept
- **Properties**:
  - Lives at `.agents/skills/definir-medicao-de-metrica/SKILL.md`
  - Reads `Propriedades de desambiguação` from the project instructions, and the lists and property names from the project's data mapping
  - Looks for the same metric by name, singular and plural, spelling, abbreviation and synonyms, and compares the disambiguation properties before creating one; stores the new name as a synonym when the list has room for it
  - Records each value with the quantity, the reference period, the record date, the metric and the measured entity, and updates the record of the same metric, entity, area and period instead of adding another
  - Never writes metric numbers on the page of the measured entity
  - Fills the geographic area only when the data breaks the value down explicitly, one record per area, and never infers it from a profile name or context
  - Leaves the current value of a linked key result to the measurement history, as definir-okr requires
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] The scenarios in `features/` pass in a real measurement

### definir-negociacao
- **Stability**: experimental
- **Description**: Record a conversation with a company or a person in the discussion of the right page, and consult the project sources before asking a fact the conversation already answered
- **Properties**:
  - Lives at `.agents/skills/definir-negociacao/SKILL.md`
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

### definir-obra-musical
- **Stability**: experimental
- **Description**: Register or review a musical work from its composition, lyrics, or its record at a collecting society, in the works database of the business
- **Properties**:
  - Lives at `.agents/skills/definir-obra-musical/SKILL.md`
  - Finds the works database by the `Nome do data source de obras` parameter through the database lookup skill and maps its fields through `Campos da base de obras`
  - Searches by title and first lines of the lyrics before creating, and stops on more than one match
  - Shows a plan with the current value, the proposed value, and the source of each field, and writes only after the person confirms
  - Keeps the full lyrics in the page body, under `# Letra`, and only the first line of the lyrics and of the chorus in properties
  - Never invents an ISWC, a society number, a protocol, or a date, and records the authenticated and anonymous lyrics only with proof
- **Test Criteria**:
  - [ ] A new work gets one page with the lyrics in the body, and the missing ISWC listed as pending
  - [ ] A work that already exists is revised, not duplicated

### definir-obrigacao-financeira
- **Stability**: experimental
- **Description**: Register or review a contract or debt that generates charges, such as a plan, a consortium, a card, or a loan
- **Properties**:
  - Lives at `plugins/finance/skills/definir-obrigacao-financeira/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0  - Keeps the obligation apart from each bill or payment, which goes to lancar-despesa-pessoal or lancar-despesa-da-empresa
  - Sets the context from the original purpose and the status from evidence, with a review date or a review condition for a postponed debt
  - Treats a collection agency, a negotiation offer, or a "CPF notified" subject as unconfirmed, and points to the creditor's official channel
  - Always states the due date with the amount, or says the amount is missing and where to find it
  - Moves a due date that falls on a weekend or holiday to the next business day when the contract says so, checking holidays through procurar-data-significativa and the legal source
  - Sends due-date reminders to the calendar of the obligation's context
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### definir-okr
- **Stability**: experimental
- **Description**: Create, review and update the objectives and key results of an area in a cycle, and connect them to the Sprint
- **Properties**:
  - Lives at `.agents/skills/definir-okr/SKILL.md`
  - Reads `Nome da área`, `Máximo de objetivos por área`, `Máximo de key results por objetivo`, `Verbos do key result` and `Fontes da estratégia` from the project instructions
  - Starts the objectives from the area page and the vision of the area in the cycle, and checks each objective against the strategy sources
  - Keeps objectives qualitative and few, each with an owning area and a champion
  - Writes each key result as verb, description, target value and target date, with an absolute target whenever there is one and the percentage as a derived reading
  - Records the direction of every key result and links a reduction key result to the measurement record of its base, never a typed number, so a value at or below the target counts as reached; reads the current value from the measurement history of the metric, and sends a missing base measurement to definir-medicao-de-metrica
  - Checks the progress a list shows against a tested local script for the four directions, and treats the formulas in the skill as the reference when the data source already computes progress and reached by formula
  - Moves a task-like key result to definir-tarefa, avoids a target of 1 or 100%, and renames an untitled key result before anything else
  - Links each key result to actions with a stated mechanism, and refuses an action without one
  - Gates closing the OKRs on what the area must deliver and how it measures it, with a checklist
  - Starts the Sprint from the key results in force and updates them with the evidence of the Sprint review
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] The scenarios in `features/` pass in a real cycle
  - [ ] Three cases validated with the person

### definir-perfil-social
- **Stability**: experimental
- **Description**: Normalize a social profile when registering or consolidating it
- **Properties**:
  - Lives at `.agents/skills/definir-perfil-social/SKILL.md`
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
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses an existence-only check, merging a record from another list, locking a person's or company's spelling, and deleting without an order

### definir-pessoa
- **Stability**: experimental
- **Description**: Register or update a person
- **Properties**:
  - Lives at `.agents/skills/definir-pessoa/SKILL.md`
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
  - Leaves citing a person with a real mention to mencionar-pessoa
  - Does not only check existence, lock the spelling of someone already listed, register the profile, register the company, or delete without an order
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses an existence-only check, locking the spelling of someone already listed, registering the profile, registering the company, and deleting without an order

### definir-planejamento-financeiro
- **Stability**: experimental
- **Description**: Build or revise one month of financial planning
- **Properties**:
  - Lives at `plugins/finance/skills/definir-planejamento-financeiro/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0
  - Reads `Moeda` and `Habilidade de projeção de caixa` from the project instructions
  - Plans sales, expenses, a profit goal, cash, and practical actions for the month
  - Asks for a forecast or a goal the person did not state, and does not invent them
  - Leaves recording to definir-lancamento-financeiro, the statements of what already happened to revisar-financas, and the cash projection to the skill that `Habilidade de projeção de caixa` names, when there is one
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording a sale or expense, building the income statement, moving stock, and projecting fair cash

### definir-post-mortem
- **Stability**: experimental
- **Description**: Write, review, and publish the post-mortem of an incident, blameless, in the project's destination and template
- **Properties**:
  - Lives at `.agents/skills/definir-post-mortem/SKILL.md`
  - Reads `Destino do post-mortem`, `Modelo do post-mortem`, `Padrão do título`, and `Seções do post-mortem` from the project instructions
  - Without a destination, searches the connected tool for the database or space that already holds post-mortems, and asks only when it finds none or more than one
  - Without a template, searches the connected tool for one, and otherwise follows the published post-mortems and the default sections
  - Writes the summary, impact, timeline, root cause, contributing factors, what worked, actions, and what changes in the standard, with the cause in the process and never in a person
  - Opens an action to undo each temporary measure by the date it expires, and keeps secrets and access codes out of the text
  - Updates the existing post-mortem of the same incident instead of opening another, and publishes only after the person says yes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses meeting minutes, test reports, and registering the task

### definir-preco-de-produto
- **Stability**: experimental
- **Description**: Record, change, or check the price of products, reading the price history from a configured source before asking
- **Properties**:
  - Lives at `.agents/skills/definir-preco-de-produto/SKILL.md`
  - Reads the price history from the source set by the price history source parameter (Notion database by default, Shopify, or both) and falls back to the page version history for prices older than that source, following the version history reading mode (always, never, ask, or automatic when the source has no answer), for the product and its variation but not its unit
  - Says which source it consulted and asks only what the source does not answer
  - Adds a new row for each catalog price change with product, channel, reason, who decided, previous and new price, effective date, cost on the date, and comparison price
  - Never edits or deletes an old history row: a correction goes in a new row
  - Defines a price said for a group of products by the stock of the place, removes what sold before, and waits for confirmation of the list
  - Asks the person where to record a point-of-sale price and where to read stock by place when those parameters are empty, and calls the database lookup skill when the product, variation, or price history database is empty
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The history source is read before any question about a previous price
  - [x] A price change adds a row and an old row is never edited
  - [x] A group price lists the stock of the place and waits for confirmation
  - [x] An empty destination parameter makes the skill ask and not choose

### definir-referencia-cultural
- **Stability**: experimental
- **Description**: Search for and record a source about a cultural reference in the project's reference base, with source level, credit, and open, restricted, or sacred use
- **Properties**:
  - Lives at `.agents/skills/definir-referencia-cultural/SKILL.md`
  - Looks in the reference base before searching the web and reuses a source that already exists, even under another title or spelling
  - Records every source found, including the discarded ones, with the reason, the consult date, what the source says, and what it does not bring
  - Ranks each source by level, and keeps an AI summary and an unsigned list of names as a lead only
  - Marks the use of a symbol or name as open, restricted, sacred, or unchecked, and says the community must be consulted before commercial use when it is not open
  - Never creates schema and never writes a value without a property into the page body: it lists the missing property at the end and suggests creating it
  - Leaves the check of a word's meaning to conferir-termo-de-outro-idioma
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses checking the meaning, choosing the name, creating the art, and registering the collection

### definir-recurso-de-aprendizado
- **Stability**: experimental
- **Description**: Keep a class in the list of learning resources and on Google Calendar, linked to the opportunity
- **Properties**:
  - Lives at `.agents/skills/definir-recurso-de-aprendizado/SKILL.md`
  - Stores the class as a page in the list of learning resources, linked to the opportunity, for the transcription and the notes
  - Keeps that page in sync with the event on Google Calendar, which is probably connected through Notion Calendar
  - Searches the calendar by title variations before saying the resource is not registered
  - Creates or updates the page from the event's date, times, title, location, meeting link, and description
  - Links the page to the canonical opportunity or group when the relation is clear
  - A class may be online or in person, and the difference waits for what the person teaches
  - Leaves the day or week lookup to procurar-agenda, and the calendar event to definir-agenda
  - Writes the weekday beside each class date in replies and descriptions, after checking it against the event date, time, and time zone, and keeps Data e hora as a valid start and end
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the day or week lookup, creating or changing the Google Calendar event, registering the opportunity, organizing the contact point, and creating the task

### definir-reel-do-instagram
- **Stability**: experimental
- **Description**: Create, review, complete, or register an Instagram Reel in the list of posts
- **Properties**:
  - Lives at `.agents/skills/definir-reel-do-instagram/SKILL.md`
  - Reads the list of posts, the list of content formats, and their property names from the data mapping of the project
  - Finds the Reel format record by `Formato do Reel`, or, when it is empty, searches the list of formats for the Instagram Reel and asks when it finds more than one
  - Gets the script from definir-roteiro-de-video and sends the caption wording to `Habilidade de tom de voz`
  - Links the Reel to one or more narrative axes from the list of narrative axes, and takes the name, date, time, and address of an event from the event page
  - In an event Reel, makes the lines and the caption each say on their own what happens, the date, the time, the address, why it is worth going, and the action, without relying on comments or outside context
  - Writes a caption that complements the video, fits the caption limit of the format, and ends with one main call to action tied to the goal, naming the action and where to do it, on the same path as the call to action of the video and with a destination that exists when the post goes out
  - Puts hashtags in their own property, at the ideal count of the format without passing its maximum, or up to 5 when the format has none, each tying the topic to the niche of the profile
  - Counts the Reels in the 7-day window that starts on the posting date against the minimum and maximum goals of the format, shows the other formats in that window, and suggests another date without blocking
  - Compares the Reel with the posts of the 7 days before and after, so the same topic, axis, or narrative does not repeat in a row, and states the goal it serves from `Referências da estratégia de conteúdo`, a Notion page or other references with the original content strategy, or from the person, asking before writing when there is none
  - Writes the caption only to the AI caption, keeps the human caption, keeps the notice that opens the page body, and writes the script below it
  - Answers in the output template `.agents/assets/templates/reel-do-instagram.md`, one heading per page property plus the body, with the human caption left empty
  - Links exactly one author profile, the one that publishes, and records a collab in the editorial notes instead
  - Keeps one page per Reel, links the format and the author profile as relations, keeps counts and checks out of the page body, lists a value without a mapped property at the end instead of writing it in the body, and reads the page again after writing
  - Reviews an existing Reel by reading the whole page first, shows the before, the after, and the gain for each changed item, treats body text without clear authorship as human, and replaces human text only with a yes for that passage
  - Follows `Arquétipos da marca` or records the persona as inferred in the editorial notes, and does not invent the profile, the speaker, the date, or the format limits
  - Reads the whole project instructions before writing, not only the parameters, and starts from the default definitions of the business and its founder when the request does not name the author profile, the speaker, or the persona
  - Takes the default author profile from the Instagram profile linked to `Empresa do negócio` in the list of companies, or, with `Perfis por praça` set to `sim`, from the list of social profiles by the place of the Reel, and asks when either is missing
  - Defines the voice before writing or changing the script: the speaker owns the lines, the author profile owns the caption, the delivery notes name the speaker, the call to action points to the author profile, and only the profiles the person named are tagged
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses choosing words in the tone of voice, registering only the idea, publishing the post, and creating a carousel

### definir-registro-de-reuniao
- **Stability**: experimental
- **Description**: Register or fix the record of a meeting from a pasted transcript, wherever the project keeps its records
- **Properties**:
  - Lives at `.agents/skills/definir-registro-de-reuniao/SKILL.md`
  - Reads from the project instructions where the records live: local files, a Notion database, Confluence pages, or documents in Google Drive, and asks once when the type or the address is empty
  - Keeps an index file for local files, and treats the Notion database, the Confluence page tree, or the Google Drive folder as the index
  - Keeps an index document in Google Drive only for meeting documents outside the folder, such as those another account created, and lists them by link
  - Names a local file with an ASCII slug and titles a Notion page, a Confluence page, or a Google Drive document with natural text, each by its own pattern from the project instructions
  - Uses a document that already holds the transcript, such as the notes a meeting tool generates, as the record, without copying its text
  - Looks the meeting up in the index before creating it, and fixes the existing record instead of creating another
  - Finds the title, date, start time, and participants through procurar-agenda before asking, and asks once when no single event fits
  - Registers a missing participant through definir-pessoa, and keeps the right spelling and the wrong forms speech recognition produced through definir-grafia
  - Checks a Notion database for a duplicate through identificar-duplicata, and leaves two records of the same meeting to mesclar-registro
  - Starts every record with a level 1 heading and a block with date, participants, and source
  - Keeps the raw transcript unchanged after the summary, and applies spelling corrections only to the summary
  - Records as a decision only what was said as a decision, and marks illegible passages as uncertain
  - Does not assign an action to a person from the pronoun or the position of a line when the transcript does not say who speaks, and asks for each assignment with the hypothesis ready
  - Lists each unknown name or term with the lines around it and asks, and records only what the person confirms, in the spelling variations for a name and in a source of corrections for any other term
  - Keeps the topics the project lists out of the summary, while the raw transcript keeps them
  - Never sends a record outside the place the project names
  - When the person asks for comments on the tasks a meeting cites, follows preparar-tarefa-do-pull-request with only what the summary says and no transcript excerpt
  - Does not find the context of a past meeting or write the minutes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### definir-reserva
- **Stability**: experimental
- **Description**: Keep a reservation, a provisional block, a pending event, or a reminder provisional until participation is explicitly confirmed
- **Properties**:
  - Lives at `.agents/skills/definir-reserva/SKILL.md`
  - Keeps that provisional nature when there is no explicit confirmation, and does not turn a reservation into confirmed participation only because an opportunity is approved
  - Updates the title and the description when the person confirms participation, and records stock, payment, curation, agenda, travel, or a third-party confirmation as a pending condition
  - Leaves the calendar write to definir-agenda, a career reservation made before demand to definir-agenda-de-popstar, and an untimed schedule item to sincronizar-cronograma
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording the event time, reserving career time, syncing an untimed item, and auditing time use

### definir-roteiro-de-video
- **Stability**: experimental
- **Description**: Write, review, or adapt a ready-to-record script for a short video
- **Properties**:
  - Lives at `.agents/skills/definir-roteiro-de-video/SKILL.md`
  - Writes the full lines scene by scene, with a hook in the first 3 seconds, time ranges, on-screen text, and each line in a blockquote after a specific bracketed delivery note that names the speaker, tone, pace, volume, stressed word, and pause
  - Puts the recording part first and short, and keeps delivery notes, scene actions, and recording direction out of the lines, the on-screen text, and the caption
  - Adapts a reference script by keeping its structure and narrative triggers and changing the literal theme, with real and verifiable people and a source link for every fact
  - Gives a workable way around each likely obstacle to recording, such as unlicensed audio or someone who does not want to appear
  - Ends with why the script will work, and follows `Arquétipos da marca` or marks the persona as inferred
  - Reads `Referências da estratégia de conteúdo`, and any reference the person gives, before writing, so the script serves the brand's content strategy
  - Sends the wording to `Habilidade de tom de voz`, and leaves the caption and the post to the skill that called it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses choosing words in the tone of voice, writing the caption, registering the post, and generating the video with AI

### definir-rotina
- **Stability**: experimental
- **Description**: Create, review, and audit a scheduled or event-triggered routine so it runs only when someone uses the result
- **Properties**:
  - Skill at `.agents/skills/definir-rotina/`
  - Before creating, lists the existing routines and adjusts one that reads the same source instead of creating another
  - Before creating a routine, and before asking a long conversation or another bot for a result, looks for the same result already made by a routine or another person, and points to it
  - When different bots read the same source, one collector bot per source collects, organizes, and hands each item to the bot specialized in that kind of communication
  - Measures the temperature of the data, how often the source really changes, from the dates of its last updates, and never runs more often than that
  - Prefers a trigger, RSS included, over periodic polling when the source offers one. Without a trigger, a result that does not need to be fresh runs only on business days, and reports run on `Cadência de relatório`, weekly by default
  - Cleanup, status updates, and heavy processing that alert no one run in `Janela de manutenção`, outside business hours
  - A routine of a campaign or a project carries its end date, and `Ao fim do período`, `pausar` by default, pauses it when the period ends
  - A routine that alerts a person or sends a message runs only within `Horário comercial`
  - Does not assume a scheduled run can or cannot pause itself. `Pausar a própria rotina`, `tentar e perguntar` by default, tries the pause once and, when the tool refuses, reports in one line that the person pauses the routine by name; `perguntar` only reports
  - A standalone audit looks for savings: triggers, fewer runs, merged routines, and pausing instead of deleting. Each proposal says how much it saves, and it applies only after the person confirms
  - Does not create a routine only to watch usage, since each check also consumes
  - Watches a page with no webhook or feed through a page-change monitor that diffs it against its last saved version, fires on a change, and reads only what changed; without a monitor, says one would spare the rereading
- **Test Criteria**:
  - [ ] A daily collection that does not need fresh data runs only on business days
  - [ ] Three routines reading the same inbox are proposed as one
  - [ ] A source that changes once a day gets a daily routine, even when asked to poll every minute
  - [ ] A request for a report that a routine already published points to it
  - [ ] A run whose scheduling tool refuses the self-pause reports in one line and does not retry

### definir-tarefa
- **Stability**: experimental
- **Description**: Register, review, edit, or judge a merge of tasks with one set of criteria
- **Properties**:
  - Lives at `.agents/skills/definir-tarefa/SKILL.md`
  - Reads the property names and the status options of the task list from the data mapping of the project
  - Rewrites the title so it says what will be accomplished and keeps the deadline out
  - Does not accept a title that only says to go somewhere, such as going to print shops
  - Records a target date in the deadline, not in the title or in the notes, and states that date with the weekday in the reply
  - Writes the definition of done as a short checklist of verifiable evidence
  - Leaves the physical contact point to the skill that `Habilidade do ponto de contato` names, when there is one, and keeps a reference link and a note in their properties, not in the page body
  - Alerts the owner when the deadline has passed and the task is not complete
  - Puts a blocking note in the notes, not in the title
  - Starts the title with an infinitive verb
  - Checks the title, the deadline, the owner, and the definition of done against specific, measurable, achievable, relevant, and time-bound
  - Reports a verdict and what is missing for each task, and closes with the actions to take
  - Suggests merging tasks the person named when they are the same work, and does not keep a vague title or copy a creation date
  - Opens the task the person named, and opens the links the person passed without searching the list for other tasks
  - When the person states the benefit, writes it into the notes in that reply, in the present, and keeps the note already there
  - When a spelling is uncertain, follows definir-grafia and writes the correct form
  - Writes the request date as the day the request arose in this conversation, leaves it empty when that day is only in a chat the agent cannot read, and does not copy the start or the deadline into that field
  - Sends a schedule, page-added, or property-updated trigger to auditar-tarefas
  - With `Considerar pessoas informadas` set to `sim`, comments what changed and mentions the informed people after applying a correction. Both role parameters default to `não`
  - When creating a task with a missing point, asks in the same question who is accountable and the roles whose parameter is `sim`, and leaves an unnamed role empty
  - For a swap, such as a card or a supplier, writes one definition-of-done item for the new one in place and one for what happens to the old one, and asks that when it was not said
  - Takes the request day as the start when the deadline is that same day, without asking
  - Does not change the title, status, deadline, definition of done, or owner until the person asks to apply that correction
  - Does not only check existence, mark a task complete, or turn a rule without a deliverable into a task
  - Does the work the AI can do now, such as searching, reading, checking or recording, and delivers the result instead of creating or offering a task, keeping the task for a human action or for what the person chose to leave for later
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses checking existence, reviewing tasks on a trigger, scanning the list, marking a task complete, and turning a rule without a deliverable into a task
  - [ ] A new task with `Considerar pessoas informadas` set to `sim` asks who is informed before creating it
  - [ ] A card swap without what happens to the old card asks that before creating the task

### definir-tecido
- **Stability**: experimental
- **Description**: Register, correct, and complete a fabric from the supplier technical sheet or label, with one page per color, the composition in percentages, and the sheet attached
- **Properties**:
  - Lives at `.agents/skills/definir-tecido/SKILL.md`
  - Looks for the sheet in the quote, the invoice, the product pages, the fabric photos, the conversations, and the email before asking the supplier, and asks only for what is missing
  - Treats each color of a fabric on the sheet as a page: one page per color, asking the color the sheet does not give
  - Writes the composition as one row per fiber, named with the percentage and the fiber abbreviation, and reuses a row that exists
  - Fills an empty composition, leaves an equal one, corrects a different one when the fabric is the sheet article, and keeps one from another purchase with a comment and a task
  - Links the print to the fabric page, asks which print when the sheet does not say, and never writes the print on the product or the variant
  - Charges the person for what a new fabric lacks: the composition, the technical data the sheet does not give, and a photo, from which it registers the print of a printed fabric; a fabric created before the project cutoff date is not charged
  - Updates the sheet section of a page instead of adding another, and puts the PDF in the sheet file field when the project defines it
  - Calls the database lookup skill when the fabric database, the composition database, the print database, or the photo field is empty in the project instructions, and asks the abbreviation of a missing fiber
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The sheet sources are searched before the supplier is asked
  - [x] An empty database parameter makes the skill ask and not choose
  - [x] A composition from another purchase is kept, commented, and tracked by a task
  - [x] The sheet section is updated and never duplicated
  - [x] A new fabric without sheet or photo is charged and left pending, and one before the cutoff date is not

### definir-tipo-do-evento
- **Stability**: experimental
- **Description**: Decide the real type of a commitment before the agenda writes it
- **Properties**:
  - Lives at `.agents/skills/definir-tipo-do-evento/SKILL.md`
  - Classifies the commitment before a create, review, or alter, and asks when the type is unclear
  - Treats an opportunity as the edition, the date, the curation, and the chance to participate, a deal as the conversation or commercial meeting, and a contact point as real participation
  - Does not turn a meeting or a review into a contact point, and does not record an approved opportunity as a contact point until the participation days are confirmed
  - Sends an existing opportunity to procurar-oportunidade, a missing one to an offer of criar-oportunidade, a contact point to organizar-ponto-de-contato, a course to procurar-oportunidade and definir-recurso-de-aprendizado, a call to the opportunity regulation, a recurring edition to definir-grupo-de-oportunidades, a task to definir-tarefa, travel to definir-viagem, and cost or payment to lancar-despesa-da-empresa
  - Leaves the write of a commercial meeting, an internal commitment, a deadline, or a delivery to definir-agenda, and keeps a deadline distinct from a delivery
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the Google Calendar event, reserving career time, auditing time use, and looking up the day

### definir-viagem
- **Stability**: experimental
- **Description**: Register, update, deduplicate, and organize one canonical trip of the business
- **Properties**:
  - Lives at `.agents/skills/definir-viagem/SKILL.md`
  - Reads the trip, lodging, locality, and schedule lists and their property names from the data mapping of the project
  - Keeps one canonical trip on the trip list, locates it by origin, destination, and equal or overlapping dates before any create, treats BH and Belo Horizonte as the same origin and RJ, Rio, and Rio de Janeiro as the same destination, updates a safe match, asks when several match or the match is unsafe, asks for a missing route or dates instead of creating, and creates one trip with only confirmed data when none matches. Keeps origin, destination, dates, lodging, and existing investments on that trip. Resolves origin and destination through the locality list, links the page that already matches the name or the abbreviation, and does not create a locality
  - Chooses the travel stage from the closed list. Saída is leaving home, the hotel, or a meeting point. Ida and Volta are the general outbound and return legs when no more specific milestone exists. Check-in confirms the trip or enters the lodging. Embarque is boarding. Decolagem and Pouso are the flight's actual departure and arrival. Transfer is organized ground movement. Atividade is a visit or program. Check-out is leaving the lodging. Airport arrival keeps an empty stage
  - Updates a schedule row that already matches the trip, the name, the stage, and the date when its time is empty or equal, asks when that time differs or several rows match, and creates a separate row for each other operational milestone, linked to the trip and to the opportunity when that opportunity already exists. Puts an informed time on Início planejado, puts Fim planejado only when the source gives an end of that same event, fills each actual time only when that timestamp is known, keeps a future event as Planejado, and records a known date with a pending time as the date plus the pending note in Contexto e observações, without an approximate time
  - Answers who will drive the person, or whether a bus is needed, from the flight number and the takeoff time of the outbound and return legs, and does not substitute boarding or another milestone for that takeoff
  - Leaves an unconfirmed time empty, and does not copy the next milestone's time or use an all-day block in its place
  - Distinguishes a confirmed fact, a pending item, and conflicting sources. Leaves the pending item empty and named, keeps both conflicting sources, and lets a more recent and explicitly official source prevail. Does not invent a city, an airport, a hotel, a time, a transfer, or a responsibility
  - Links each lodging to the trip only when the name or the address is reliable, because a trip can have more than one. An address without a confirmed name becomes the lodging title. The written address, the address complement, the map place, the room, the breakfast, and a covered expense without a ledger entry stay on that lodging. A financial entry follows lancar-despesa-da-empresa and relates to the trip, and an organization-covered amount stays distinct from an expense the participant owes. General weather and packing guidance, such as cold, heat, dry weather, rain, and what kind of clothes to bring, stays named on the trip. It is not a product of the business, and no property is created for it. Cronograma keeps the operational event, its stage, its times, its owners, and the note for that event
  - Puts a flight number, which has no property of its own, in the milestone context, without repeating date, time, or place
  - Does not write the flight, the lodging, or the guidance on an opportunity or a registration
  - Does not create a trip when the person only asks whether one exists or which day it falls on
  - Leaves a dated milestone with no confirmed start and end to sincronizar-cronograma, a confirmed calendar time and a named-day plan to definir-agenda, and a financial proof or an amount to lancar-despesa-da-empresa
  - Does not promote the trip to confirmed without evidence, and does not cancel it without explicit evidence
  - Does not close a trip by the person's own vehicle until acompanhar-veiculo has the protection extension requested or refused
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording an event that already has a time, syncing a date-only milestone, posting the amount, registering the opportunity, and registering someone

### classificar-estado-do-termo
- **Stability**: experimental
- **Description**: Decide the level, the context, and the tags of a voice-vocabulary term before it is registered
- **Properties**:
  - Lives at `.agents/skills/classificar-estado-do-termo/SKILL.md`
  - Rates a term on five levels: forbidden, strongly_discouraged, discouraged, allowed_with_care, and allowed
  - Reads the brand sources named in the project instructions before answering or writing. An ambiguous channel, audience, line, commercial intent, or situation waits for a question
  - Keeps a term that only fits one context on a middle level, with when. allowed and forbidden stay general rules
  - Adds tags to a context term of one speaker, event, or channel, reusing a tag already in the glossary, and keeps when as the rule in words
  - Treats an emoji and a combination as a term, and sends a cliche to forbidden with a scene to use instead of a synonym
  - Leaves the field check to validar-plano-de-vocabulario and the write to gravar-termos-no-vocabulario, and does not invent a term
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the term, checking the fields, writing brand text, and rating a term without the brand sources


### classificar-melhoria-tecnica
- **Stability**: experimental
- **Description**: Decide whether an item belongs in the team's technical improvements document and in which section, with the reason
- **Properties**:
  - Lives at `.agents/skills/classificar-melhoria-tecnica/SKILL.md`  - Walks the project's decision tree from top to bottom, and the first question that matches decides. Without a project tree it uses a short default one
  - Knows no section by name: the sections, the document, and the rules come from parameters, with three default sections that a project can rename, remove, or extend
  - Returns the section key, the status, and the reason in one sentence, and asks before it writes a new rule when no question matches
  - Does not edit the document and does not order items by priority
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### definir-vocabulario
- **Stability**: experimental
- **Description**: Register and update one or more voice-vocabulary terms
- **Properties**:
  - Lives at `.agents/skills/definir-vocabulario/SKILL.md`
  - Builds the plan for one language and hands each stage to classificar-estado-do-termo, validar-plano-de-vocabulario, and gravar-termos-no-vocabulario
  - Takes the language from the whole communication, not from the file at hand: an English e-mail goes to en, and an English word inside Portuguese text goes to pt-BR
  - Uses insert when the person is registering and does not name a mode, update when an existing term changes, and upsert when the batch does both
  - Sends a question about a missing term or its variations to procurar-variacao-de-termo
  - Leaves writing brand text to redigir-com-tom-de-voz, and does not invent a term
  - Stores a labeled before-and-after pair as two terms in one batch: the before phrase is forbidden and points at the after phrase, which is allowed
  - Shows every field it wrote itself, such as the description, the substitution, and the alternatives, exactly as it will be stored, in a code block, before it asks for the person's yes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing or approving brand text, classifying a phrase, and inventing a term

### gravar-termos-no-vocabulario
- **Stability**: experimental
- **Description**: Search, test, and write voice-vocabulary terms
- **Properties**:
  - Lives at `.agents/skills/gravar-termos-no-vocabulario/SKILL.md`
  - Finds which terms of a plan are already stored in one call, with `lookup-terms` or the MCP tool `lookup_terms`, reading an expression of more than one word as a whole
  - Corrects a stored term by sending only the fields that change, reading the row before and after, and clearing a field only when the person asks
  - Searches the spelling before it writes, keeps a plural, a gender, and an accent as their own rows, and suggests the other forms without writing them
  - Asks for related terms before a new forbidden term is written, bringing a suggestion taken from the vocabulary with the row it came from, writing it only with the person's yes, and never inventing one
  - Runs `audit` after a forbidden term is written and proposes, from the vocabulary, a replacement for each example or alternative that now holds the term, checked with `classify-text` and written only with the person's yes
  - Tests a large or imported batch with a dry run before it writes, and fixes every problem the refusal lists in one pass
  - Reads and writes with `node node_modules/harness/vocabulary/dist/cli.js lookup`, `exists`, and `terms` when there is a terminal, and with the MCP tools `lookup_term`, `exists_in_text`, and `write_terms` when there is not
  - Imports a batch from another tool with `terms --file`
  - Deletes a row, or drops the tags of one, only after the person says which row goes: it reads the row first, tests with a dry run, keeps the row the delete returns, and clears a link first when another row still names the spelling, with `delete` or the MCP tool `delete_terms`
  - Checks the engine version with `version` or the MCP tool `get_version` against the version the project pins, and updates an outdated plugin or dependency before it reads or writes
  - Stops without a terminal and without the MCP server, as in a Notion agent
  - Creates the missing language file in the repository open in the session when `Glossário no repositório atual` is `sim`, and only in `Pasta do glossário` when it is `não`. That folder is the glossary, not the harness
  - Sends a question about a missing term or its variations to procurar-variacao-de-termo
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses rating the term, checking the fields, asking which variations exist, writing brand text, and inventing a term

### descrever-habilidade-ou-schema
- **Stability**: experimental
- **Description**: Write or correct a skill or schema description, and test whether a skill description triggers, even when the person does not say description
- **Properties**:
  - Lives at `.agents/skills/descrever-habilidade-ou-schema/SKILL.md`
  - Does not write the skill body, grade output quality, describe a product, or write the skill page in Notion
  - Writes every description in the third person, always. The first sentence says what the skill does. "Usada quando" follows with the intent of whoever asks and does not open the description. "Use essa habilidade sempre que" is an imperative and does not belong. "NÃO serve para" closes the description when there is something the skill must not do
  - Keeps the triggers in the description, because Notion automatic use loads that property and decides from it whether to load the skill
  - Requires a trigger suite with an obvious task and a paraphrased request that should load the skill, and an unrelated topic plus a near miss the skill does not cover that should not
  - On undertriggering, when the skill does not load, the person enables it by hand, or asks when to use it, adds detail and the technical term
  - On overtriggering, when the skill loads for an irrelevant query, the person disables it, or the purpose is confusing, tightens the negative triggers
  - Leaves the skill name and the prompt examples out of the description; the examples stay in the body
  - A request that arrives through a copy, synced or installed by dependency or plugin, writes through criar-commit and criar-pull-request in the source repository
  - Rewrites a schema description and each property description that already has text, and keeps every fact already there
  - Writes the description of the project instructions too, in their frontmatter: it fires on any task of the workspace, and `NÃO serve para` covers changing the instructions themselves
  - Names the skill in ASCII kebab-case with the verb first: `procurar` to know whether something exists, `definir` when creating, reviewing, and editing share the same criteria, `criar` only to create, `revisar` only to review, and `lancar` for a sale or an expense; the entity may be more than one word, up to 64 characters, and deleting a resource gets no skill
  - Renames the skill, a script, or a workflow when its scope changes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the body, grading output, describing a product, and writing the skill page in Notion

### diagnosticar-funil
- **Stability**: experimental
- **Description**: Say in which stage of the sales funnel an opportunity with another company is, and why
- **Properties**:
  - Lives at `.agents/skills/diagnosticar-funil/SKILL.md`
  - Reads the stages only from the learning resources the project names, and stops and asks when there are none
  - Chooses the stage from the context, the conversation, the reply received and the negotiation, and justifies it with the evidence
  - Says the stage is uncertain, what is missing and the next question or action when the evidence does not support one
  - Puts the stage and the evidence in the final answer every time, even when the delivery is only a ready message
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the opportunity, writing the message, and creating the task

### emitir-documento-oficial
- **Stability**: experimental
- **Description**: Issue official certificates and clearances as PDFs from government portals, starting with the CCMEI
- **Properties**:
  - Lives at `.agents/skills/emitir-documento-oficial/SKILL.md`
  - Lists the documents the request needs and follows only a click path already recorded for that document
  - Reads the holder's CNPJ, CPF, and name from `Fonte dos dados do titular`, never from memory, and asks the person to type the number when the tool cannot
  - Stops at the gov.br login and asks before authorizing data sharing or accepting a term
  - Holds one section per known document, with a Mermaid click path and its traps; the CCMEI is the first
  - Does not issue a document that has no section: it asks for a recorded session or the service address and adds the section through evoluir-habilidade
  - Stores each PDF in `Onde guardar os documentos` with the issue date
  - Does not open a company, change a registration, or pay a tax slip
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A CCMEI request reads the holder from `Fonte dos dados do titular`, stops at login, asks before authorizing, and stores the PDF with the issue date
  - [ ] A request for a document without a section does not invent a click path
  - [ ] Three cases validated with the person

### evoluir-habilidade
- **Stability**: experimental
- **Description**: Change a skill or the project instructions on request or from a run's feedback, and open the pull request
- **Properties**:
  - Lives at `.agents/skills/evoluir-habilidade/SKILL.md`
  - A request to test a skill goes to testar-habilidade, which comes back here with the run's result
  - A direct request to change a skill also uses this skill: it checks where the skill comes from, edits the source repository right away, bumps the version, and in the same turn commits and opens the pull request through criar-commit and criar-pull-request, without asking whether the person wants the lesson in a commit. `Criar pull request ao terminar` decides the opening: `rascunho` opens a draft, `sim` opens it ready, `não` does not publish and the reply names the branch. It then proposes a real case, without counting the change as validated before that run. A copy installed by dependency or plugin is not edited, because the next install erases it
  - Treats the skill as a living document and iterates from feedback
  - On inconsistent results, a failed call, or a correction from the person, improves the instructions and adds error handling
  - Sends undertriggering and overtriggering to descrever-habilidade-ou-schema
  - Edits the skill that was validated in that same conversation
  - Does not test the skill, create the first version of a skill, only check whether the description triggers, only review without running, or write the skill page in Notion
  - A request that arrives through a copy, synced or installed by dependency or plugin, writes through criar-commit and criar-pull-request in the source repository
  - Size and run profile follow medir-habilidade
  - Runs at the end of every core skill, following the `Modo de aprendizado` parameter (`sim`, `não`, `perguntar`, default `perguntar`): `não` stops. `perguntar` and `sim` record each lesson as a commit on an English-named branch and follow criar-pull-request, without asking whether the person wants the commit. `Criar pull request ao terminar` decides the opening: `rascunho` opens a draft, `sim` opens it ready, `não` does not publish. The command already sets the assignee and the label. With `rascunho`, the draft is marked ready when the person ends the sequence. After the push, once, the title and the description are checked against the code that went up, even when several lessons went up together
  - Takes the project instructions as a target too: feedback on the agent's behavior edits them in the format of `definir-instrucoes-do-projeto` and raises `metadata.version`, without evals or features of their own
  - Raises the version by the kind of change, and treats a rename as a breaking change, with `!`, a `BREAKING CHANGE:` footer, and every previous name in metadata.aliases
  - Reads the skill-md output model before editing a SKILL.md
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description says it changes a skill on request or from feedback, and refuses testing, creating the first version, only checking whether the description triggers, only reviewing, and writing the skill page in Notion

### escrever-copywriting
- **Stability**: experimental
- **Description**: Write text that attracts, converts, or sells from real hooks of the brand, as options the person chooses from
- **Properties**:
  - Lives at `.agents/skills/escrever-copywriting/SKILL.md`
  - Answers three questions before writing: what the reader must understand to act, how the text connects with them, and whether it makes them feel something
  - Reads real hooks from `Fontes de ganchos` and the `Banco de copywriting` in the project instructions, and asks for the source when it is empty
  - Delivers 2 or 3 angles, each with the hook, its source, and why it attracts someone who does not know the brand, in the `opcoes-de-copywriting` model
  - Rejects text that sounds like copy, such as generic phrases, empty invitations, and promises nobody agreed on
  - Turns a fact the source does not confirm into a question, and says what was left unchecked when there is no time
  - Sends the chosen text to `redigir-com-tom-de-voz` and, for a post, to `escrever-legenda-do-post`
  - Does not set the brand voice, format the post caption, publish, or decide for the person
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses choosing the brand voice, formatting the caption, publishing, and deciding for the person

### extrair-tarefas-da-reuniao
- **Stability**: experimental
- **Description**: Turn the action items of a registered meeting into tasks, one per item, without duplicates, in the sprint of the meeting date
- **Properties**:
  - Lives at `.agents/skills/extrair-tarefas-da-reuniao/SKILL.md`
  - Reads the meeting, the task list, and the sprint list from the project data mapping, and stops when one of them is not in the connected workspace
  - Acts only when the meeting status is ready to process, moves it to in progress before writing, and to processed at the end, with the three status names in the project instructions
  - Writes nothing and says it waits when the status is anything else, and asks when the meeting is already in progress
  - Keeps only short items with an infinitive verb and an observable result, and leaves out context, opinions, hypotheses, and history
  - Fills the owner only when the text names who does it, never from a pronoun
  - Picks the sprint whose period contains the meeting date, and leaves the sprint empty with a warning when none or more than one fits
  - Checks each item through procurar-tarefa and the order of identificar-duplicata, and merges items of the same meeting that ask for the same delivery
  - Validates a plan of every item before writing, and creates each new task through definir-tarefa with the status the project instructions name
  - Uses an existing equivalent task as canonical, and fills only its empty sprint, after the person confirms which sprint fits, with the sprint of the meeting date as the suggestion
  - Explains the factual difference of a similar task, and asks when unsure
  - Does not register the meeting or change anything else in an existing task
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### fazer-fechamento
- **Stability**: experimental
- **Description**: Close the finances of one touchpoint, such as an event, a show or a pop-up, or of an interval, in Notion or in a spreadsheet
- **Properties**:
  - Lives at `plugins/finance/skills/fazer-fechamento/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0
  - Reads `Onde fica o fechamento`, `Nome do ponto de contato`, `Apelidos de intervalo`, `Início da semana`, `Regras de divisão`, `Fontes` and `Moeda` from the project instructions
  - Asks what to close when the request names neither a touchpoint nor an interval, and asks whether the closing lives in Notion or the spreadsheet when `Onde fica o fechamento` is empty
  - Edits the existing spreadsheet and never creates a new file, and stops when the connector cannot edit it
  - Gives the same totals, payments and charges in Notion and in the spreadsheet
  - Shows the plan before writing, writes only the fields the mapping allows, and keeps the payment status, date and receipt
  - Does not estimate a missing figure or a missing split rule, and says what is missing and from whom
  - Compares the counted cash with the recorded sales of a touchpoint with a till
  - Checks the status of the touchpoint against its date and pending items before accepting a closed cash, and links the expenses that cite the event but have no touchpoint
  - Looks for unrecorded food consumption on the dates, names a payment source that no connection reaches and offers the browser or an extract, and offers to ask the partner when there is no split rule
  - Leaves an unrecorded cost to lancar-despesa-da-empresa, a missing Pix to definir-conta-bancaria, an overdue settlement to definir-obrigacao-financeira, and the result of the interval to revisar-financas
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] The scenarios in `features/fazer-fechamento.feature` pass in Notion and in the spreadsheet

### fechar-pull-request
- **Stability**: experimental
- **Description**: Close a pull request without merging, with the reason and the links that prove it, and do what comes after the close
- **Properties**:
  - Lives at `.agents/skills/fechar-pull-request/SKILL.md`
  - Closes only on the person's request or when another skill closes a replaced pull request, and someone else's pull request only on that person's explicit request
  - Finds a link for every fact of the closing comment, and keeps the pull request open and asks when a fact has no proof
  - Compares each file of the pull request with the base before saying nothing is lost, and names the files that differ and why
  - Opens the comment with the reason, lists one linked fact per item, ends with what happens to the branch, in `Idioma do comentário de fechamento`, and comments and closes in one step with `Apagar a branch ao fechar`
  - Moves an open review thread to the pull request that replaces this one
  - After the close, confirms CLOSED, syncs every linked task through sincronizar-status-da-tarefa and cleans the working copy through limpar-copias-de-trabalho
  - When another pull request replaces this one, opens the closing comment with a GitHub `> [!IMPORTANT]` alert linking the replacement
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A pull request that repeats a merged one closes with a comment that states the reason and links the merged pull request and the commit on the base
  - [ ] A close request without a reason and without a link keeps the pull request open and asks for the reason

### gerenciar-estoque
- **Stability**: experimental
- **Description**: Update the balance of an exhaustible item and leave payment outside
- **Properties**:
  - Lives at `plugins/retail/skills/gerenciar-estoque/SKILL.md`, in the `retail` plugin, which the `core` also loads until 2.0
  - Reads the stock list and its property names from the data mapping of the project, when the person does not name another list
  - Updates the current balance for an entry or an exit and leaves an unknown balance empty
  - Accepts only metro, unidade, pacote, rolo, and kit as the balance unit
  - Sends the cash effect to definir-lancamento-financeiro and does not record the payment or create a cost category
  - Asks the quantity before suggesting a replenishment
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses a durable good, recording the payment, and creating the cost category

### gerenciar-pedidos-de-delivery
- **Stability**: experimental
- **Description**: Manage the food orders placed in a delivery app, during a trip or in any period: read the history, decide whose each order is, check it against the recorded food expenses and point out what is missing
- **Properties**:
  - Lives at `.agents/skills/gerenciar-pedidos-de-delivery/SKILL.md`
  - Takes the order history from what the person brought, never inventing an order, and asks for the detail of an order before recording it
  - Decides whether an order belongs to the trip or period by its delivery address, not by its date alone, and leaves out the orders delivered elsewhere, such as the city of origin
  - Searches the expenses of the trip or period and the ones recorded without the link, compares by order number, amount paid, date and place, and completes the link on the existing expense instead of creating another
  - Treats a second card of the same place near a recorded order as a possible redelivery, asking before pointing it out as missing
  - Hands each missing order to lancar-despesa-da-empresa, with the trip when there is one, and a personal one to lancar-despesa-pessoal
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] An order delivered in the city of origin on the day of departure stays out of the list
  - [ ] An expense recorded without the trip is linked, not duplicated
  - [ ] Three cases validated with the person

### identificar-duplicata
- **Stability**: experimental
- **Description**: Check for an equivalent record before creating one, and point at the existing record
- **Properties**:
  - Lives at `.agents/skills/identificar-duplicata/SKILL.md`
  - Registers a person with a partial name, without a surname, only with an identifier that tells them apart, and otherwise records them as a cited contact in a dated comment
  - When the data mapping of the project describes the list, reads the property names from it
  - Runs when the person searches or tries to register a new record, including when another skill asks for the check
  - Searches the name as written, plus alternative names and different spellings: acronyms, nicknames, former names, and the name with and without an edition or year
  - When one equivalent exists, points at that page as the existing canonical record
  - Includes alias, name variation, and spelling fields the source already stores, and treats do-not-confuse-with as a different record
  - Opens each possible match and compares official site, locality, dates, organizer, and social profiles when the page has them
  - When two records of the same item already exist, the reply is a diff of what each page brings, including a field filled on one side and empty on the other, and it does not name a canonical record
  - When similar names are confirmed as different entities, keeps each entity on its own canonical record and writes Não confundir com immediately when the list already has that property or an equivalent
  - Follows a fixed order for a new item or a conflict: search the main name and the variations, compare the official link when it applies plus dates, place, and profiles, hand a duplicate to mesclar-registro, link a lookalike in Não confundir com, update Variações de nome in the standard format, and record a permanent difference in the disambiguation text with a time-bound fact in a dated comment
  - Asks before saving when the pages to link are uncertain, and when a minimum disambiguation property is missing warns, proposes creating it, and does not treat the disambiguation as ready
  - On every comparison of similar records, says whether Não confundir com exists, relates confirmed different records before finishing when that relation exists, and after authorization creates the relation and only then records the link
  - Keeps a name variation for forms of the same canonical record, puts a permanent difference in the disambiguation text, links distinct records in Não confundir com, and puts a time-bound fact in a dated comment
  - Keeps that permanent context out of name variations and out of spelling
  - Leaves a social profile link to definir-perfil-social, and leaves the canonical choice of duplicates to mesclar-registro
  - When one social profile exists, still searches the list of people for another record of the same person, reports the diff, and does not treat Não confundir com as the separator of that duplicate
  - Does not ask the person to name the skill
  - Does not create, merge, delete, lock spelling, or pick among similar records
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses consolidating names, deleting, creating the record, locking spelling, and choosing among similar records

### identificar-pagamento
- **Stability**: experimental
- **Description**: Identify who received an expense already paid and from which account the money left, and link both to the same expense
- **Properties**:
  - Lives at `plugins/finance/skills/identificar-pagamento/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0
  - Resolves the recipient company by the name and the tax number on the evidence, and never takes the payment institution or a deduced legal name for it
  - Uses identificar-duplicata before creating, and definir-empresa only with proven data
  - Compares each identifier on the receipt with the registered recipient and shows both values side by side before going on when one differs, even by a letter
  - Links the source account only when the receipt identifies it unambiguously or the person confirmed it for this payment
  - Crosses the type and visible digits of the account holder's document with the registered documents, respecting the mask
  - Keeps the link empty and reports the gap while the account is unknown, without blocking the entry
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the signup for a fair or event, registering the company or the account, and choosing the category

### investigar-problema
- **Stability**: experimental
- **Description**: Investigate a reported problem with a task, facts, checked hypotheses, and feedback to the reporter, then offer an article and a post-mortem
- **Properties**:
  - Lives at `.agents/skills/investigar-problema/SKILL.md`
  - Finds or creates the task first, and links it in every progress update
  - Gathers facts before hypotheses, including the reporter's screenshots, and separates what was seen from what is assumed
  - Checks each hypothesis at the source and changes nothing without the person's yes
  - Records the cause, evidence, and next step on the task, and replies to the reporter with the link
  - Asks at the end whether to write each item in `Registros ao fim da investigação`, through `definir-artigo-da-base-de-conhecimento` and `definir-post-mortem`
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the article, the post-mortem, and fixing code

### lancar-despesa-da-empresa
- **Stability**: experimental
- **Description**: Record a payment and trace the financial entry that originated a durable asset
- **Properties**:
  - Lives at `plugins/finance/skills/lancar-despesa-da-empresa/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0
  - Reads the expense list and its property names from the data mapping of the project, when the person does not name another list
  - Checks each mapped property name against the source schema, uses the equivalent property the schema shows when a mapped name is missing, such as a renamed title, reports the divergence so the mapping gets fixed, and asks before writing when no safe equivalent exists
  - Records a payment in a currency of `Moedas estrangeiras` with the original amount, the exchange rate, its date and source, and the amount in `Moeda`, and asks when the rate is missing
  - Searches by recipient variations, document, amount, date, and payment method before creating an expense, without asking permission to search
  - Reuses an existing entry and preserves its evidence instead of recording the same purchase twice
  - Records an absent expense in the same execution when its business purpose is confirmed or inferable from context, and asks when that purpose is uncertain
  - Keeps original evidence in the mapped attachment property and reports missing optional fields without inventing them
  - Searches the cost category by product and purpose before leaving it empty, links the one that fits, proposes the most specific when several fit, and suggests creating a category with a name and group when none fits, creating it only after the person agrees
  - Leaves the recipient company and the source account to identificar-pagamento, which links both to the same expense without blocking the entry while the account is unknown
  - Uses a vehicle plate only to find the existing vehicle, links the expense to it through the mapped relation, checking the vehicle side too, keeps the trip relation apart, keeps the plate out of the expense title, description, and notes, and reports the limitation instead of writing the plate as free text when no relation is mapped
  - Verifies the saved entry before reporting that it was recorded
  - Traces the financial entry that originated the purchase or acquisition of a durable asset
  - Leaves the asset page, the split between fixed assets and stock, and a controllable-item purchase to definir-ativo-imobilizado
  - Sends a sale or a mixed sale-and-expense sentence to definir-lancamento-financeiro
  - Does not invent the amount or the date
  - Reads image evidence through reconhecer-imagem and checks names from both the evidence and the accompanying command through definir-grafia before writing
  - Reuses completed recognition and spelling checks, preserving the original operation without recursive handoffs
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses the opportunity, the signup update, the task, the agenda, and registering the asset
  - [ ] A confirmed or inferable business expense is recorded after an existence search; an existing expense is reused
  - [ ] A mixed purchase from image evidence excludes the personal item and identifies the person with the confirmed canonical name

### lancar-despesa-pessoal
- **Stability**: experimental
- **Description**: Find or record a personal expense, such as a purchase, a bill, an installment, or a payment slip
- **Properties**:
  - Lives at `plugins/finance/skills/lancar-despesa-pessoal/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0  - Never records a personal expense in the company list, even for a partner
  - Links a bill to the obligation that generated it, with the installment as number/total
  - Leaves the payment date empty until there is a receipt, and keeps original and paid amounts apart
  - Records who paid when someone other than the debtor pays
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### lancar-venda
- **Stability**: experimental
- **Description**: Register, complete, correct, or reconcile a sale of one or more products, linking the customer and units that already exist and leaving an audit trail
- **Properties**:
  - Lives at `plugins/retail/skills/lancar-venda/SKILL.md`, in the `retail` plugin, which the `core` also loads until 2.0
  - Reads the sales database, the optional units database, and the invoice rule from the project instructions, and asks once when a value other than a database is empty, and calls the database lookup skill for a database
  - Follows procurar-venda before creating, by order number, order link, and transaction id, or by the real date, the customer, and the units when none of the three exists, and links a late store order to the original sale
  - Never creates the person, product, unit, or variant, and never writes the sold pieces or the stock balance
  - Records the discount reason and keeps nominal price, discount, credit, amount paid, and amount received distinct, with fees and transfers never counted as a discount
  - Shows a per-field diff when sources diverge and has the person confirm the canonical value of each field
  - Takes the amount received, the net release, from the received-amount reconciliation skill
  - Flags a shipped sale that needs an invoice from the configured start date, except for the delivery form that does not ship
  - Leaves a page comment, before the change, for each migration, correction, reversal, or reconciliation decision
- **Test Criteria**:
  - [ ] The skill is present at that path
  - [ ] An existing sale is updated and a second one is never created
  - [ ] A missing customer or unit stops the skill with a question
  - [ ] Divergent sources produce a per-field diff before any change
  - [ ] An empty database parameter makes the skill call the database lookup skill and not ask for the name first

### ler-anexo-da-conversa
- **Stability**: experimental
- **Description**: Open each attachment of a conversation, such as audio, video with speech, PDF, and photo, and hand it to the skill that can read it, recording the result in the conversation record and in the subject's registry
- **Properties**:
  - Lives at `.agents/skills/ler-anexo-da-conversa/SKILL.md`
  - Opens every attachment in the same reading, in any task and without waiting for a request, instead of listing only its name and size
  - Sends audio and speech video to transcrever-audio-e-video and images to reconhecer-imagem, and reads the text of a document and the images inside it
  - Shows the whole transcription with the doubtful word marked as uncertain, and records it as the dated comment of the conversation
  - Reacts to a transcribed audio only when the reaction parameter is filled
  - Saves the document's data in the registry the subject's skill names, with the file in its file field, and says what changed and what does not match
  - Asks for the order status when a price list cites an item the person ordered
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### limpar-copias-de-trabalho
- **Stability**: experimental
- **Description**: Remove the git worktrees and the local branches already merged into the base, including those of other sessions, after checking that nothing is lost
- **Properties**:
  - Lives at `.agents/skills/limpar-copias-de-trabalho/SKILL.md`
  - Does not sync to Notion, because it needs a shell
  - Runs at the end of every session whose work landed, and removes without asking: the checks are the safety
  - Leaves the worktrees the Claude app made, in `.claude/worktrees`, to the app's own cleanup, and the session's own worktree to its exit tool
  - Removes a worktree only when it is not the main checkout or a folder of an open session, has no change outside git other than installed dependencies, and its work is on a remote branch or in an open or merged pull request. The session check reads the working directory of each open terminal and each open workspace. The remote check lists open and merged pull requests. A copy is not kept because that lookup was skipped
  - Treats a missing remote branch after a squash merge as landed when the pull request is merged
  - Removes the local branch too, prunes worktrees whose folder is gone, and reports the space freed and why each kept worktree stayed
  - Checks every local branch no worktree uses, including those another session or tool created, and gives each one a decision
  - Removes such a branch when its commit is on a remote branch or in the base, is the head of its merged or closed pull request, or, without a pull request, its files reached the base through another merged pull request; keeps one whose commit exists only on this machine
- **Test Criteria**:
  - [ ] A session with merged pull requests ends with their worktrees and branches removed and the space freed reported
  - [ ] Local branches of merged or closed pull requests, with no worktree, are removed, and a branch with a commit only on this machine stays
  - [ ] A worktree with an untracked file other than dependencies stays, with the reason
  - [x] Old local branches of other tasks, merged by their own pull request or through another one, are removed with the link of that pull request

### liberar-espaco-em-disco
- **Stability**: experimental
- **Description**: Free disk space on a Mac without losing a file, only from caches that rebuild themselves
- **Properties**:
  - Lives at `.agents/skills/liberar-espaco-em-disco/SKILL.md`
  - Does not sync to Notion, because it needs a shell
  - Measures free space and swap first, then the known folders in the background, one level deeper in the largest
  - Sorts each item into a cache that rebuilds itself, a cache its app clears better, or a file of the person, which it only sizes
  - Never deletes by itself: hands over the delete command for the person to run, even after a yes
  - Measures again after each cleanup and reports the space freed against the baseline
  - Explains that Activity Monitor totals bytes written since boot and that swap moves free space up and down
- **Test Criteria**:
  - [ ] Only caches that rebuild themselves are proposed for deletion, and the person's files show only their size
  - [ ] The agent hands over the delete command and deletes nothing itself

### medir-habilidade
- **Stability**: experimental
- **Description**: Measure a skill's size and the profile of a run
- **Properties**:
  - Lives at `.agents/skills/medir-habilidade/SKILL.md`
  - Reports body tokens and their share of the body limit, plus lines, words, body characters, and catalog tokens
  - Uses the same body slice and token encoding as the skill check
  - Reads the limits from the project of the measured skill, with the core configuration as fallback
  - Treats a body or a line count at the limit as failing, and a word or catalog count at the limit as passing
  - Profiles a run that already happened: duration and the step that spent the time
  - Does not decide whether the skill met the case, and does not write the eval JSON
  - Runs in Claude, Cursor, or another harness
  - A Notion session stops before looking for the script, does not open the repository to run it, and does not estimate numbers
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses Notion, opening the repository from Notion, testing whether the skill met the case, evolving the skill, and writing the eval
  - [x] A limit missing from the project comes from the harness that ships the skill, and a limit in the project wins

### mencionar-pessoa
- **Stability**: experimental
- **Description**: Cite a person in a published text with a real mention instead of the name as text
- **Properties**:
  - Lives at `.agents/skills/mencionar-pessoa/SKILL.md`
  - Finds the ID in the person's record and writes the mention as the platform asks: Slack, GitHub, Jira, or Confluence
  - Writes the Confluence page body in HTML, because Markdown does not generate a mention
  - Searches the platform by email when the record has no ID, uses only a single result, and asks otherwise
  - Saves the ID it found in the record
  - Asks the author before adding mentions to a text published long ago
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the person and writing the text in the brand tone

### mesclar-pull-request
- **Stability**: experimental
- **Description**: Merge an open pull request and do what comes after the merge, also when the person says they merged
- **Properties**:
  - Lives at `.agents/skills/mesclar-pull-request/SKILL.md`
  - Merges only on an explicit request, and never in the request that opened the pull request without a terminal
  - `Exigir aprovação de outra pessoa` is `nunca`, `só sem terminal`, the default, or `sempre`. It holds the merge until another person approves; a green check or owning the repository does not replace that approval
  - Hands pending review comments from people or bots to atender-revisao-de-pull-request, and holds the merge while a thread waits for the person
  - `Exigir CI verde`, on by default, holds the merge while a check fails or is pending; off, it merges and reports the checks that did not pass
  - Merges with `Tipo de merge` and deletes the branch. When the automatic mode denies the merge, it hands over the command and stops
  - After the merge, or the person's notice of it, confirms MERGED and the hash and, in the same reply, syncs every linked task through sincronizar-status-da-tarefa, checks the sync with another tool, announces through comunicar-novidade-do-produto when `Comunicar novidade após o merge` is on, and cleans the working copy through limpar-copias-de-trabalho
  - After the merge, reads the review comments nobody handled, including a pending review that only its author sees. On the person's own pull request, opens a new one from the base with the fixes; on someone else's, asks the person to pick one action per comment (resolve it, reply asking what was done, open an issue, or open a pull request) through the client's question screen, or a numbered list without one
  - When a check sits in the queue, reads the repository queue, says how many runs are ahead, checks the commit of each run of the branch, says that closing and reopening the PR only adds new runs at the end of the queue, and proposes cancelling only runs of a commit the same branch already replaced
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A merge request on a pull request with an unresolved thread handles the review comments first
  - [ ] A merge request with a failing check stops and names the check while `Exigir CI verde` is on
  - [ ] A merged pull request of the person with a pending review comment gets a new pull request with the fix
  - [ ] A merged pull request of someone else with an unhandled comment gets a question per comment before any action
  - [ ] A notice that a pull request was merged moves the linked task to its merged status in the same reply

### mesclar-registro
- **Stability**: experimental
- **Description**: Consolidate records already identified as the same item into one canonical record
- **Properties**:
  - Lives at `.agents/skills/mesclar-registro/SKILL.md`
  - Runs after the records are already the same item, and leaves the existence check to identificar-duplicata
  - Routes skill handoffs from the first step in a flowchart
  - Treats two person records of the same person as the same item even when only one social profile exists, and does not use Não confundir com to separate that duplicate
  - Refuses similar names that are not the same entity, and leaves each entity on its own canonical record
  - Leaves the disambiguation relation to identificar-duplicata, and a social profile link to definir-perfil-social, and does not leave that correction only in the chat
  - Picks one canonical record, preferring a correct official link and then the record with more filled data
  - Keeps the canonical name in the title and records a previous name, nickname, wrong spelling, or ambiguous form in the variation property the database already has, without deleting existing items
  - Uses the variation property the data mapping of the project names for the list, or the variation field the list already has
  - Warns and proposes the variation property when it is missing, and adds the previous name when a recent rename left that field empty
  - Is triggered by a plain rename of an existing record, with no merge, and adds the previous name to the variation property before the rename counts as done
  - Records every rename in the same pass as a dated comment on the page, with the previous name, the new name, and who asked, next to the previous name in the variations, without asking first and without counting the rename as done before the title, the variation, and the comment are written
  - Records a name the person used by mistake for another record as a variation of the right record, with a note of the confusion, and tells the confusion in the dated comment without creating a record for it
  - Before copying, the reply is a diff of what the canonical page brings and what each duplicate brings, marking what only one page has and what conflicts
  - Copies onto the canonical record any property or relation that only a duplicate has and that does not conflict
  - Deletes the duplicate only when the person ordered it, after every property and relation merges safely; a conflict returns a diff and waits for which value is canonical
  - In the lists `Listas que excluem a duplicata reconciliada` names, empty by default, deletes a reconciled duplicate instead of archiving it, after the useful data and relations are on the canonical record, and asks before deleting when that could lose information or the duplicate is uncertain
  - Sends a consolidated supplier company to definir-empresa for the responsible person, and does not leave that person only in a note or only in the owners relation
  - Records a retired value on the property the list already has for that, or in the page body
  - Does not check existence alone, create the record, lock spelling, register the disambiguation relation, or delete without an order
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses avoiding a duplicate, registering the disambiguation relation, creating the record, locking spelling, and deleting without an order

### organizar-emails
- **Stability**: experimental
- **Description**: Triage email with BASB/PARA and learn personal, work, or mixed context from reviewed messages
- **Properties**:
  - Lives at `.agents/skills/organizar-emails/SKILL.md`  - Learns each decision and its reason from real messages instead of classifying an entire sender or mailbox from one example
  - Separates the purpose of a historical obligation from a later intention to separate personal and business finances
  - Reads the protected account in recovery copies, and keeps the security filter thematic rather than automatically personal
  - Preserves inbox and read state on security alerts, verifies applied labels and filters, and does not promise automatic archiving after human reading
  - Keeps account intent and unwanted newsletter preferences in project parameters, without copying email bodies or financial identifiers into the skill
  - Reads the contexts and the context of each organization from project parameters, so a past or paused professional activity is not classified as current work
  - Files automatic confirmations with no pending action, such as unsubscribes, under an archive subfolder by type without asking whether to keep them
  - Finds the obligation of a billing message by sender, keeps open bills visible with their due date and amount, moves negotiation offers of a postponed debt out of the inbox, and never hides a formal notice or a debt still to verify
  - Swaps the bills-to-pay label for the paid-bills label once the payment is recorded with a receipt, including a second slip reissued for the same installment, and says which one was paid
  - Gives a collection agency its own label and adds the creditor's label only when the body names it; an alarming subject is not a formal notice unless the body describes the measure taken
  - Compares batch changes with the plan, redoes only what a partial failure left, and reports every failed call
  - Leaves creating, editing, and checking filters to `definir-filtro-de-email`
  - Reads `Etiquetas de ferramenta`, a map from each tool or integration to the label it applies on its own, keeps those labels outside the BASB roots, and hands them to `rotular-item` as tool labels, so they are never applied, removed, or renamed
  - Chooses each label and hands the application, swap, or removal to `rotular-item`, with the BASB roots and `Etiquetas fora da estrutura` as the list, and `Etiquetas de status` and the bills-to-pay and paid-bills labels as state labels; a new label of the validated plan goes with `Criar rótulo que falta` set to `sim`
  - Reads `Etiquetas de status`, from the `Global` entry, for the pending, expected, replied, and done labels of an action, applies them during triage, and keeps them outside the BASB roots; a conversation the person answered gets the replied label, and also the expected one when the answer asks for a reply
  - Asks before restoring a conversation that left the inbox during a change, because the person may have archived it
- **Test Criteria**:
  - [x] The skill is present and one user-requested read-only exploratory case is recorded
  - [x] User-provided acceptance examples are recorded in Portuguese Gherkin
  - [x] A clean-session read-only exploratory run was completed and its findings refined the skill
  - [ ] Revalidate the refined version and pass the official skill checker before enabling the skill

### organizar-ponto-de-contato
- **Stability**: experimental
- **Description**: Plan and organize a physical contact point of the business, including a pop-up store
- **Properties**:
  - Lives at `.agents/skills/organizar-ponto-de-contato/SKILL.md`
  - Reads `Agendas` from the project instructions: each calendar by name and optional ID, with its use (`padrão`, `em uso`, `só leitura`, `aposentada`, or `ignorada`) and an optional purpose. Without a `padrão` calendar, the default is the account's main calendar
  - Previous name: organizar-feira
  - Treats a fair as a physical contact point when it is the business's real participation
  - Leaves a meeting or a review with an organization to definir-agenda, and does not create a contact point on the agenda from an approved opportunity until the participation days are confirmed
  - Keeps on the agenda only the participation days the person confirmed or wanted, and removes or cancels a wrong-day event when the person corrects it
  - Prefers one event per confirmed day of the same opportunity, marks the title with the day position, and uses an all-day event or a range only for a continuous trip or a long occupation
  - Writes a contact-point event on the calendar of `Agendas` whose purpose is contact points, or the default calendar, ignores a calendar whose use is `ignorada` even when history still names it, records the contact point scope and the canonical page in the description, migrates an event from another editable calendar and cancels the old one, and when the old calendar cannot be edited creates the equivalent event and says the duplicate must be removed manually
  - Treats Pontos de contato as the canonical order and number, does not split an event only because the calendar title number differs, updates that title after the other identifiers match, and asks before renaming when the match stays ambiguous
  - Reads the editable calendar and the removed calendar from the YAML mapping under Parâmetros de configuração
  - Leaves creating the page of the point and fixing its number, cycle, visual order, status, or start to criar-ponto-de-contato
  - Leaves organizing a trip to definir-viagem
  - Leaves the closing, the settlement with the partner and the cash closing to fazer-fechamento
  - Treats contact points as one list and opportunities as another
  - When a reminder names that point, asks which contact point and which opportunity, and does not leave those relations empty
  - Does not invent the page or create a second one with the same name
  - Does not copy the reminder's day onto the contact point or the opportunity dates
  - Does not write the task title, the deadline, or the definition of done
  - When the person asks what is left to organize, lists open linked tasks and gaps already on the pages, orders them by the event date, states that date with the weekday, and does not create tasks in that reply
  - Does not ask the person to name the skill
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the opportunity, checking whether the opportunity already exists, organizing a trip, writing the task title, the deadline, and the definition of done, checking whether the task exists, and registering someone

### perfilar-tom-de-voz
- **Stability**: experimental
- **Description**: Profile how a person or a channel writes from a real sample and register the patterns in the glossary
- **Properties**:
  - Lives at `.agents/skills/perfilar-tom-de-voz/SKILL.md`
  - Profiles only on an explicit request, for the person or channel the requester names
  - Reads the sample from the source named in the project instructions and leaves out the messages of the requester and of bots
  - Extracts only patterns that repeat, and writes a short summary of the tone where the project instructions say
  - Registers the concrete patterns with `definir-vocabulario` under the tag of the person or channel, preferring small reusable terms to whole phrases
  - Records where the sample came from, and shows the requester what it derived
  - Never quotes a message from a private conversation in another context
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing text, registering a loose term, and profiling without a request

### pesquisar-compra
- **Stability**: experimental
- **Description**: Research what to buy, check what the business already has, and recommend options with price, source, and date, without buying
- **Properties**:
  - Skill at `.agents/skills/pesquisar-compra/`
  - Reads the expense, stock, and fixed asset lists before searching the web, and shows an item or a balance that already serves instead of recommending a purchase
  - Also reads the purchase requirement and production cost lists when the project has them, and uses today's cost to show when the purchase pays for itself
  - Takes the seller from the payment record of a past purchase and searches the seller's own store when the marketplace blocks reading
  - Writes the requirements first and marks each one with its source, and marks as not confirmed what nobody confirmed
  - Prefers the maker over the shop over a buying guide, and treats a guide or an affiliate page as a hint, not as proof of compatibility
  - Gives each price with the shop and the date of the lookup, and says when the price came only from a search result or the page is sold out
  - Does not work around a shop that blocks automated reading: it uses what the search showed and asks for the description or a question to the seller
  - Never buys, adds to a cart, or fills in payment details
  - Writes nothing: after the person says they bought, it hands the record to `lancar-despesa-da-empresa`, `gerenciar-estoque`, or `definir-ativo-imobilizado`
- **Test Criteria**:
  - [ ] An item with a balance in stock is shown before any web search
  - [ ] A model that only a guide recommends is marked as not confirmed, with the question for the maker or the seller
  - [ ] A price comes with the shop and the date
  - [ ] A blocked shop page is not retried by another route
  - [ ] The skill ends at the links and does not place an order
  - [ ] A supply in the expenses but missing from stock is reported with a suggestion of `gerenciar-estoque`, without writing

### planejar-calendario-de-conteudo
- **Stability**: experimental
- **Description**: Suggest what to post, plan a week or a campaign, announce an event across posts, or check the calendar mix
- **Properties**:
  - Lives at `.agents/skills/planejar-calendario-de-conteudo/SKILL.md`
  - Reads the list of posts, the list of content formats, the list of narrative axes, and the optional supporting lists from the data mapping of the project
  - Checks what already exists, what is planned, and what can be reused before it suggests a new topic, and cites the page behind each suggestion
  - Counts only a published status or a post URL as published
  - Uses `Referências da estratégia de conteúdo`, and any reference the person gives, as a source behind each suggestion
  - Shows the mix by format against the 7-day goals, by narrative axis, and by narrative, and does not put two narratives in the same week
  - Treats a content campaign as occupying its window from start to end, even before it has posts, and assigns a post to a campaign by its relation when the mapping has one, or by its date inside the window
  - Builds an event sequence before the event from the event page, with pieces ready for sale only, and each post says on its own what happens, the date, the time, the address, why it is worth going, and the action
  - Proposes the author profile of each post from the profiles linked to `Empresa do negócio`, by the channel of the format, or by the place of the post or event when `Perfis por praça` is `sim`
  - Creates nothing before the person approves, and sends each approved Reel to definir-reel-do-instagram
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses writing the script, the caption, or the Reel post, registering only the idea, and publishing

### procurar-agenda
- **Stability**: experimental
- **Description**: Say what is already on the agenda for a day or a week
- **Properties**:
  - Lives at `.agents/skills/procurar-agenda/SKILL.md`
  - Reads `Agendas` from the project instructions: each calendar by name and optional ID, with its use (`padrão`, `em uso`, `só leitura`, `aposentada`, or `ignorada`) and an optional purpose. Without a `padrão` calendar, the default is the account's main calendar
  - Reads `Apelidos da agenda`, the names the person calls the calendar by, from the project instructions
  - Reads Google Calendar, the operational agenda, which is probably connected through Notion Calendar, and does not create, review, or change a commitment
  - Checks that the agenda tool is connected, active, and ready before concluding it cannot look up the day, starts the connection when the tool is available but not ready, and continues the original lookup once it is ready
  - Opens when the request calls the calendar by a name in `Apelidos da agenda`, or when the person asks how the day is, what they have today, or what is already on the day or the week, even without the words agenda, calendar, event, commitment, or time
  - Sends a create or change to definir-agenda and popstar or reverse planning to definir-agenda-de-popstar in the same turn
  - Resolves a request that is not the agenda and offers agenda help
  - Checks context before treating the name as a client, a supplier, a brand, or a person, and asks when the doubt is real
  - Does not invent a date, a time, or a duration
  - Leaves the popstar agenda, reverse planning, and life protection to definir-agenda-de-popstar, time audit to revisar-uso-do-tempo, reservation and the calendar event to definir-agenda, a significant date to definir-data-significativa, and managing a trip to definir-viagem
  - Leaves the learning-resource page to definir-recurso-de-aprendizado and keeps a question about whether a class is on the day
  - Writes the weekday beside each date in the reply, after checking it against the event date, time, and time zone, and does not create or change the event
  - Reads retired calendar products from the calendars whose use is `aposentada` in `Agendas`, matches the calendar name rather than the event title, covers that calendar when the person names it, asks for any day, or asks to look again, warns when it still has an event, and suggests moving that event to the default calendar. The move follows definir-agenda
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description opens on a nickname of the calendar from the project, and on a question about how the day is, what the person has today, or what is already on the day or the week
  - [x] The description refuses reverse planning, auditing time use, reserving, creating or changing the agenda, registering a significant date, and managing travel

### procurar-artista
- **Stability**: experimental
- **Description**: Find whether an artist or band is already in the artists database from loose material
- **Properties**:
  - Lives at `.agents/skills/procurar-artista/SKILL.md`, with `scripts/read-profile.py`, moved from a business harness
  - Reads the artists and events data source names, the related data sources, and the field names from the project instructions
  - Searches one identifier at a time by exact query, and treats a matching name alone as a hypothesis
  - Reads Spotify and YouTube links through their embed and oEmbed pages, which answer without login
  - Writes nothing and routes to definir-artista or mesclar-registro
- **Test Criteria**:
  - [x] The skill is present at that path

### procurar-data-significativa
- **Stability**: experimental
- **Description**: Say when a significant date falls, or whether it is already in the list of significant dates
- **Properties**:
  - Lives at `.agents/skills/procurar-data-significativa/SKILL.md`
  - Reads the list of significant dates and its property names from the data mapping of the project
  - Searches the event title by a direct query and by a semantic search
  - Treats another year of an annual event as another record and does not pick one when the question omits the year
  - Answers with the event, the date, and the link, and writes the weekday beside each date
  - Includes the planning the notes already have, signals when the notes contradict the date, and does not narrate the search or name the skill
  - When no record matches, says so and searches in the same reply, following the calendar sources Notion usually uses, with the named year or the current year and the country code of each source, without restricting the search to them, and does not treat the web date as a list record
  - Follows `Fontes de calendário`, where each source has its URL and the country code that site uses, and asks the code when a URL needs it and it is empty, the default
  - Does not create or alter the record
  - Leaves registering, reviewing, and altering the record to definir-data-significativa
  - Leaves the day or week lookup and the calendar event to other skills
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering, reviewing, or altering the record, the day or week lookup, creating or changing the calendar event, and managing travel

### procurar-email
- **Stability**: experimental
- **Description**: Find one or more emails about a subject and say what each message says
- **Properties**:
  - Lives at `.agents/skills/procurar-email/SKILL.md`
  - Searches the mailbox connected to the workspace, not a Notion list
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
  - Labels every email conversation it read through `rotular-item`, with who acts now and the context, and says which stayed unlabeled when no tool in the session labels email
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses replying, forwarding, or deleting, and deciding a registration or a task

### procurar-inscricao
- **Stability**: experimental
- **Description**: Answer who registered, whether the registration is confirmed, or whether a ticket was withdrawn
- **Properties**:
  - Lives at `.agents/skills/procurar-inscricao/SKILL.md`
  - Reads the registration list, its property names, and its status options from the data mapping of the project, and searches it in the title and in the notes
  - Names each person in the note and does not answer yes for the whole event
  - When several registrations match one event, says the answer depends on which withdrawal is meant, with status, date, and page link for each
  - Treats a pre-registration as neither approval nor withdrawal, follows procurar-email when an email is needed, suggests acompanhar-edital, and points to the other contact channels with the organizer
  - Treats the participant and the person who recorded the row as different people
  - Searches every form of a name through definir-grafia, and uses the correct spelling only in the reply
  - When the person states that the registration was made or confirmed, follows definir-inscricao so the celebration comes with the saved status
  - Shows the code, the order number, the amount, and the receipt when the record has them, unless a parameter hides them
  - Does not decide whether a task exists, and does not create, edit, or complete the registration
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses deciding whether a task exists, and creating, editing, or completing the registration

### procurar-oportunidade
- **Stability**: experimental
- **Description**: Check whether an opportunity already exists before another skill creates it
- **Properties**:
  - Lives at `.agents/skills/procurar-oportunidade/SKILL.md`
  - Reads the opportunity list and its property names from the data mapping of the project
  - Searches a fragment of the edition name in the title and in the name variations, with a direct query and a semantic search
  - Treats the same name on another date as another edition
  - When one edition matches, shows the title, the date, and the link, and a confirmed order continues to definir-inscricao in that same reply
  - When several might match, lists them and does not pick
  - When none match, says it does not exist, links the list, repeats the name, the date with the weekday, and the place, and does not create it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses creating the opportunity, organizing the participation, creating a task, and reading an image

### procurar-tarefa
- **Stability**: experimental
- **Description**: Check whether a task about a subject already exists before opening another
- **Properties**:
  - Lives at `.agents/skills/procurar-tarefa/SKILL.md`
  - Searches a fragment of the subject in the task list the person supplies, with a direct query and a semantic search
  - When the person does not name a list, reads the task list and its property names from the data mapping of the project, in the connected workspace
  - When the task is absent, says so for that list, mentions a close note, and asks before a workspace-wide search
  - When the subject is a ticket or a registration, follows procurar-inscricao and does not say whether the withdrawal happened
  - Says which fragment it used and does not mention a task that only shares a word
  - Does not create, edit, or complete the task, and does not search notes, meetings, or pages outside that list
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses creating, editing, or completing the task, and searching outside the task list

### procurar-venda
- **Stability**: experimental
- **Description**: Answer whether a sale was already registered and which sales happened on a day, of a product, or for a person, reading only
- **Properties**:
  - Lives at `plugins/retail/skills/procurar-venda/SKILL.md`, in the `retail` plugin, which the `core` also loads until 2.0
  - Reads the sales database from the project instructions, falling back to the entry of lancar-venda, and calls the database lookup skill when it is empty
  - Searches by date or period, product or variant, customer, touchpoint, order number, order link, transaction id, and amount, with every criterion the person gave
  - Finds the page of the person, product, unit, or touchpoint first and searches the sales linked to it, with every spelling of a name through definir-grafia
  - Compares an amount with the amount paid for the products, the amount with shipping, and the amount received, and says which one matched
  - Shows, for each sale, the page link, the order, the date and time, the amount, the payment status, the customer, the variants, and the linked units, and says which field is empty
  - Shows every similar sale without choosing, and a sale that matches only part of the criteria with what matches and what diverges
  - With no result, names the criteria used and says it found nothing
  - Never creates, completes, or corrects a sale, which stays with lancar-venda
- **Test Criteria**:
  - [ ] The skill is present at that path
  - [ ] The description refuses registering, completing, correcting, or reconciling the sale
  - [ ] A sale is found by each criterion alone
  - [ ] Several similar sales are all shown and none is chosen
  - [ ] No result names the criteria used and creates nothing

### procurar-variacao-de-termo
- **Stability**: experimental
- **Description**: Say whether a term or its gender, number, or spelling variations are in the glossary
- **Properties**:
  - Lives at `.agents/skills/procurar-variacao-de-termo/SKILL.md`
  - Reads every form in one call with `node node_modules/harness/vocabulary/dist/cli.js lookup-terms`, or the MCP tool `lookup_terms` without a terminal, and stops without both
  - Says which forms are registered, with their state, and which are not
  - Suggests registering the missing forms and asks the state of each one, without writing
  - Sends the registration to definir-vocabulario
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering or updating a term, writing brand text, and inventing a form

### prospectar-oportunidades
- **Stability**: experimental
- **Description**: Prospect new opportunities, such as fairs, open calls, and events, in the right place: the active trip's destination, the highest-priority location, or the headquarters
- **Properties**:
  - Lives at `.agents/skills/prospectar-oportunidades/SKILL.md`
  - Is called by the person or by a routine from definir-rotina, and reads the business model canvas and the playbook of fitting opportunities from the project instructions
  - When the canvas or the playbook is missing from the parameters, searches the connected workspace and suggests what it found; with nothing found, proposes creating the page through an interview and saves it only on the person's yes; a routine run without both pages does not prospect
  - Picks the target location from a trip inside the active-trip window, then the highest-priority location, then the headquarters, and does not search a vetoed location
  - Orders opportunity groups by search priority, smallest number first, and treats an empty priority as none, never as high
  - Stops at the parameters that cap candidates and web searches per run, and says what is left for the next run
  - Requires a dated source with the year, and skips a weak source, a bare social profile, and a link from another city or event
  - Hands the existence check to procurar-oportunidade and the registration to criar-oportunidade, and leaves the human decision to the person
  - For a multi-day opportunity on a trip, registers only the days in common with the trip, without the fair days, through sincronizar-cronograma
  - Asks whether the person accepts, then offers criar-ideia-de-conteudo, definir-tarefa, and definir-inscricao
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### projetar-caixa
- **Stability**: experimental
- **Description**: Project the cash of the next fairs and other opportunities, from each participation's reserve to the period total compared with the recommended safe cash
- **Properties**:
  - Lives at `plugins/finance/skills/projetar-caixa/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0
  - Reads the opportunity, location, and contact point sources and every figure (recommended safe cash, contingency, minimum cost for a smaller point, default horizon) from the project instructions, and asks once when one is empty
  - Uses the registration fee of the specific fair, falls back to the location floor as a provisional fee and says so, and never assumes zero
  - Computes the projected safe cash as the larger of the costs already booked and the safe fee plus the complementary cost, times one plus the contingency, and takes the larger of that and the group floor as the reserve
  - Keeps revenue goals, production, travel, lodging, and the revenue share out of the reserve, and lets the contingency absorb food, travel, parking, and structure
  - Uses the date the person cites and says when the registration is on another date
  - Says whether the period cash is above, equal to, or below the recommended safe cash, and lists the historical references apart from the projected period and the current parameters
  - Only reads: it never changes the structure of the databases it consults
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] An empty database makes the skill call the database lookup skill, and an empty figure makes it ask once and not choose
  - [x] An unknown fee is never zero and a missing floor is asked for
  - [x] The reserve is the larger of the projected safe cash and the group floor
  - [x] The response compares the period cash with the recommended safe cash

### projetar-layout-de-feira
- **Stability**: experimental
- **Description**: Design numbered layout options for a fair the business organizes or quotes, dividing the floor plan into stalls of equal area and visibility
- **Properties**:
  - Lives at `.agents/skills/projetar-layout-de-feira/SKILL.md`
  - Asks for the technical floor plans and confirms in one question what the plan does not show, such as pillars, balcony, toilets, spans, aisles, entrance, and the area variation threshold
  - Reads the fair from the contact points, then the opportunities, then the request, and the number of stalls from the opportunity, asking when it is missing or zero
  - Takes the racks, tables, and chairs per exhibitor from the project parameters, with the measures of the fixed assets they name
  - Returns options A, B, C with strategy, stalls, balcony, aisle flow, facing, islands, feeling, visibility, and entrance reading, and offers the images
  - Checks every option with validar-layout-de-feira before delivering
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses checking a ready map, choosing a stall as an exhibitor, and hanging pieces on the rack

### reconhecer-imagem
- **Stability**: experimental
- **Description**: Read what an image says and pass that text to another skill
- **Properties**:
  - Lives at `.agents/skills/reconhecer-imagem/SKILL.md`
  - Script `scripts/recognize.py` ships with the core, finds the project from `HARNESS_ROOT` or the working directory, and reads `Idiomas do reconhecimento` from its project instructions
  - On a machine with the repository and swiftc, runs recognize.py and reuses the compiled cache
  - On Notion, without that script, reads the image and does not run tesseract
  - When the script is present, does not read the image file itself
  - Reads the recognition languages from its `Idiomas do reconhecimento` parameter
  - Drops the phone and ad chrome, and does not treat a stray syllable as a name
  - Passes text to the next skill without another recognition pass; preserves originals as evidence for a financial entry
  - When the text has an edition name and a date, and the person did not name the next skill, passes that text to procurar-oportunidade without asking, then to criar-oportunidade when the edition is not found
  - Routes a note, receipt, bill, or transaction to lancar-despesa-da-empresa before treating a completed order as an event signup
  - When the reading is a completed or confirmed event order, passes it to definir-inscricao after the edition lookup, and does not write the registration itself
  - When the reading is a person or a social profile, passes it to definir-grafia and does not stop at the text
  - When the next skill is not in the conversation's skill list, delivers the text and asks whether to call that skill by name, without saying it is unavailable
  - Stops at the text only when the routing flow has no recipient and the person did not name the next skill
  - Does not register the opportunity itself, organize a fair, or create a task
  - Keeps the written or dictated command that accompanies the image as the operation's intent, separate from the reading, and hands both to the next skill
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering an entity, creating a task, and reading text that is already written
  - [ ] A receipt and the matching transaction reach the expense workflow without a written request to record them
  - [ ] A receipt with a dictated expense command reaches lancar-despesa-da-empresa with the requested operation intact

### redigir-com-tom-de-voz
- **Stability**: experimental
- **Description**: Write, suggest, review, and rewrite brand text in the project's voice
- **Properties**:
  - Lives at `.agents/skills/redigir-com-tom-de-voz/SKILL.md`
  - Writes in the voice of the project that is open and reads that project's glossary, with `node node_modules/harness/vocabulary/dist/cli.js lookup` and `exists` when there is a terminal and the CLI is installed, and with the MCP tools when there is no terminal or the CLI is not available
  - Without a terminal and without the MCP server, as in a Notion agent, reads the glossary only from a source the project instructions name, or stops
  - Reads the glossary with the tags of the speaker, the event, and the channel of the text, so a term of another context stays out
  - Writes the stored spelling of a case-sensitive term when a read reports case_matches false
  - Consults the vocabulary and this skill's voice rules before creating, writing, editing, reviewing, or replying, and waits when the context, the channel, the audience, the brand sources, the glossary, or the creative intent is missing
  - Uses each term as its level says: forbidden never, strongly_discouraged only on request or under the exception in when, discouraged only with the scene in when, allowed_with_care as when says
  - Keeps out a forbidden term, a generic phrase, AI-sounding text, and language the glossary marks as misaligned
  - Treats an emoji as a glossary term. Without a row, the copy waits
  - Replaces a cliché with the image, scene, action, effect, or situation in its description, and leaves rejected phrases out
  - Sends term registration to definir-vocabulario
  - Writes an external event title when the person asks, keeps the canonical name they already gave, and does not write the calendar event or lock the spelling
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses answering the person chatting with the AI, locking spelling, changing a content format, and assuming a customer, a piece, an opportunity, or commercial history

### registrar-aporte-ou-retirada
- **Stability**: experimental
- **Description**: Record the money a person tied to the company puts into it or takes out of it, such as a contribution, a loan, a repayment, or a withdrawal, after the opinion of the accounting agent
- **Properties**:
  - Lives at `plugins/finance/skills/registrar-aporte-ou-retirada/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0
  - Reads the movements list from the data source the person gives or from the project instructions, and stops when it is not in the connected workspace
  - Checks that the destination account belongs to the company by the tax number of the Pix key on the receipt
  - Calls the accounting agent with the facts and shows its opinion before saving, and keeps the nature as to be confirmed until the person decides
  - Looks the movement up by transaction ID before creating it, and creates one page per movement
  - Records a repayment in cash as a movement in the opposite direction linked to the loan, and reads the balance to repay from the list instead of rebuilding it from the conversation
  - Sends a repayment in products to the sale skill, and never turns the person's money into an expense
  - Does not create the list or a property, and records the data as a dated comment on the account page when the list has no place for it
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses sales, expenses, durable assets, and debts with charges

### registrar-ciclo-do-ativo
- **Stability**: experimental
- **Description**: Record what happens to a durable asset after it exists
- **Properties**:
  - Lives at `.agents/skills/registrar-ciclo-do-ativo/SKILL.md`
  - Reads the fixed asset list and its property names from the data mapping of the project, when the person does not name another list
  - Records state, maintenance, repair, loan, partnership, write-off, disposal, sale, loss, exchange, and depreciation on the existing asset
  - Uses the partnerships and loans property for a loan or partnership, and the purchase date plus the price paid for depreciation
  - Writes Observações patrimoniais when no structured property exists, and suggests a property without creating it before a yes
  - Does not delete the page, invent a depreciation method, create a status property, or create the asset page
  - Leaves a payment that has financial evidence to lancar-despesa-da-empresa, and does not create an expense without that evidence
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the asset, choosing stock, recording the payment, and creating the company

### registrar-preco-de-combustivel
- **Stability**: experimental
- **Description**: Record the fuel price seen or paid at a roadside station, with time, brand, side of the road, map location, and the receipt as an expense when the person fills up
- **Properties**:
  - Lives at `.agents/skills/registrar-preco-de-combustivel/SKILL.md`
  - Reads the fuel price database from the data source the person gives, uses the database lookup skill when it is missing, and stops when it is not in the connected workspace
  - Treats every price the person tells as a station on the trip's side of the road without asking, and keeps a station the person calls out as on the opposite side out, because the person cannot turn to fill up there
  - Creates one row per station notice and never merges two notices because the brand, price, or place candidate match, and links look-alike rows with a do-not-confuse-with relation in both directions
  - Marks a price read in passing without a photo, and records the order of the stations and the side of the road
  - Resolves the station by the name and tax number on the receipt, never by a web search, and keeps the brand apart
  - Computes the price per liter as the amount paid divided by the liters when the pump price is covered, and asks the person to confirm it
  - Treats the phone position as ahead of the station, because the car keeps moving while the person reports the price, and looks for the station behind it using the references the person gives, such as a neighboring business
  - Uses a place candidate for the map location only when the references confirm it, and otherwise keeps the phone position, marked as approximate and as ahead of the station
  - Posts the expense through the company expense skill and links it to the price row, the trip, and the vehicle, and keeps only the last four digits of the card
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses posting only the expense, registering the trip, and recommending where to stop

### registrar-resultados-da-validacao-na-tarefa
- **Stability**: experimental
- **Description**: Record on the task, in a single comment, the results of the validation at each stage of the work (local, pull request preview, pre-production, production), with the address of the environment, and edit that comment as the work moves on
- **Properties**:
  - Lives at `.agents/skills/registrar-resultados-da-validacao-na-tarefa/SKILL.md`, and keeps `registrar-validacao-na-tarefa` as an alias
  - Finds the stage from the facts, not from the task status: no pull request pushed is local, an open pull request is the preview, merged and in pre-production is pre-production, released and live is production
  - Repeats the validations of the `Validações por etapa` parameter (unit tests, end-to-end tests, visual evidence) in the environment of the current stage, and records each result in the section of that stage
  - After the local stage, puts the address of the environment of the stage in every place of the `Destinos do endereço do ambiente` parameter (the task, the Slack message, the GitHub issue when there is one and the pull request description), and says so when the project publishes no preview
  - Reads the task comments first and edits its own comment instead of opening another, because the comment tool edits but never deletes
  - States only what was seen or run, marks inference as "indício, não prova", says the stage, folder, branch and environment of each result, and never writes "no regression"
  - Reads the workflow trigger before saying where or when a CI test runs
  - Proposes the edit of a task description sentence the comment made outdated, and returns the direct link of the comment
- **Test Criteria**:
  - [ ] A pull request that is open adds a "Preview do PR" section with the results against the preview address, and the address is checked in every destination
  - [ ] A result from the local environment is never recorded in the section of another stage
  - [ ] A second result for the same validation edits the existing comment and updates the count, with no second comment
  - [ ] The comment lists what was not checked and never claims absence of regression
### revisar-financas
- **Stability**: experimental
- **Description**: Read cash, profit, the income statement, cash flow, diagnosis, audit, or selling price
- **Properties**:
  - Lives at `plugins/finance/skills/revisar-financas/SKILL.md`, in the `finance` plugin, which the `core` also loads until 2.0
  - Reads `Moeda` and `Habilidade de projeção de caixa` from the project instructions, and leaves the cash projection to the skill it names, when there is one
  - Reads what is already recorded and does not create an entry
  - Presents financial figures in `Moeda`, tables first, then a short summary, alerts, and practical guidance
  - Uses the income-statement and cash-flow templates, with months across the columns, or one column for any other interval or touchpoint
  - Reads any interval or an alias from `Apelidos de intervalo`, such as the week or the month, and asks for the interval when the request names neither an interval nor a touchpoint
  - Narrows the result to one touchpoint, named by `Nome do ponto de contato`, from the entries the source links to it
  - Writes an audit in three parts only when the data is enough, and asks for the desired margin before suggesting a price
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording a sale or expense, moving stock, planning the month, and projecting fair cash

### revisar-habilidade
- **Stability**: experimental
- **Description**: Review a written skill, flag description and structure issues, and suggest tests from its purpose
- **Properties**:
  - Lives at `.agents/skills/revisar-habilidade/SKILL.md`
  - Flags a vague description, a missing trigger, and a structural problem. A description is always in the third person and opens with what the skill does. "Usada quando" follows and does not open it. "Use essa habilidade sempre que" is an imperative and does not belong. "NÃO serve para" closes it when there is something the skill must not do
  - Flags a step written as one line, and a step that cites a command instead of leaving it in Scripts disponíveis
  - Flags a step that calls another skill with "por" instead of "siga" or "usando a habilidade"
  - Identifies the risk of triggering too often or too rarely
  - Suggests an obvious task and a paraphrased request that should trigger, and an unrelated topic plus a near miss that should not
  - Suggests each acceptance criterion already written as a Portuguese Gherkin example, and a with-skill against without-skill comparison
  - Does not write the feature file, create the first version, run the test, or write the skill page in Notion
  - A request that arrives through a copy, synced or installed by dependency or plugin, writes through criar-commit and criar-pull-request in the source repository
  - Checks the structure of a skill against the skill-md output model
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses creating the first version, running the test and editing the skill, only measuring size, and writing the skill page in Notion

### revisar-uso-do-tempo
- **Stability**: experimental
- **Description**: Audit whether planned time supports the priority objective, and review the body of work
- **Properties**:
  - Lives at `.agents/skills/revisar-uso-do-tempo/SKILL.md`
  - Audits creation, visibility, revenue, and personal life against the priority objectives the person or the source named, and says whether more than half of the planned time supports them and where to adjust
  - Reads the priority-time share from the YAML mapping under Parâmetros de configuração
  - Sums only durations Google Calendar shows, and does not estimate a share or choose the priority objective
  - Classifies each commitment by the objective and life area the person or the source already named, and reports a missing classification as an absence
  - Identifies absences, excesses, and recurring reschedules that Google Calendar shows, and does not invent the count or reschedule the event
  - Answers with the proportion of aligned commitments, gaps by area, recurring reschedules, and recommended adjustments, and does not estimate that proportion
  - Answers a bulk action as a table with one row per commitment and columns for alignment, gap by area, recurring reschedule, and recommended adjustment, and does not invent a column
  - Does not write the Google Calendar event
  - Checks that the agenda tool is connected, active, and ready before concluding it cannot audit, starts the connection when the tool is available but not ready, and continues the original audit once it is ready
  - Leaves the event to definir-agenda, career structure to definir-agenda-de-popstar, and a question about what is already on a day or a week to procurar-agenda
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses creating, reviewing, altering, or reserving the event, the popstar agenda, reverse planning, life protection, the day or week lookup, and choosing the priority objective

### rotular-item
- **Stability**: experimental
- **Description**: Apply, swap, and remove organizing labels on an item of a system, such as a pull request, an issue, an email, or a page, from the list and the choice of the calling skill
- **Properties**:
  - Skill at `.agents/skills/rotular-item/`
  - The calling skill chooses the label and says why; this skill does not decide what the item is about
  - Reads the labels the system already has and reuses one with the same meaning instead of creating a look-alike
  - Never applies, removes, or renames a label that belongs to a tool
  - Creates a state label the calling skill requires when it is missing; another missing label is created only with `Criar rótulo que falta` set to `sim`
  - Labels the item in the same operation that creates it, when the system allows
  - Swaps a state label in the same round when the state changes, and reads the item back
  - Leaves hashtags and content categories to the content skills and the voice
  - Called by `criar-pull-request`, `levantar-contexto-do-pull-request`, `organizar-emails`, and `definir-filtro-de-email`, which keep their own choice and parameters
  - Owns `Etiquetas de status` and `Etiquetas de contexto`, which a project sets once in the `Global` entry for every skill that labels a conversation
  - Labels every email or WhatsApp conversation another skill read or replied to: the state label from who acts now, and the context the calling skill chose; a conversation with the right labels stays as it is
  - Says which conversations stayed unlabeled when the status labels or a labeling tool are missing
  - Swapping the state removes only the previous state label; context labels and labels of another structure, such as the email BASB tree, stay
- **Test Criteria**:
  - [ ] A missing `blocked` state label is created and applied
  - [ ] An item whose block cleared loses the `blocked` label
  - [ ] An existing label with another spelling and the same meaning is reused
  - [ ] A WhatsApp conversation where a message was sent ends with the expected-action list and the context list

### sincronizar-cronograma
- **Stability**: experimental
- **Description**: Keep a dated item with no confirmed time off the calendar
- **Properties**:
  - Lives at `.agents/skills/sincronizar-cronograma/SKILL.md`
  - Reads the schedule list and its property names from the data mapping of the project
  - Does not create an all-day event as a stand-in for a missing time
  - Keeps the item on the schedule list, pending a time, and off the agenda until temporal evidence exists, unless the person confirms the commitment is all-day
  - Updates the real start and the real end from later evidence and keeps the original plan
  - Splits distinct real commitments into separate items
  - Prefers one atomic event for each real schedule item, pointing at that canonical item, and removes a duplicate umbrella only after the safe atomic items exist and no exclusive data would be lost
  - Uses the next milestone as the end only after the person authorizes that rule, records the rule, and otherwise leaves the end pending
  - Converts, updates, or removes an all-day placeholder once a real time exists, then reads the agenda again
  - Leaves an event that already has a start and an end, and a plan the person states for a named day, to definir-agenda
  - Leaves registering, reviewing, or organizing the canonical trip to definir-viagem
  - Leaves the guest list to definir-convidado
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses recording an event that already has a time, creating an all-day stand-in, deciding the guest, the production day, and the day lookup

### sincronizar-status-da-tarefa
- **Stability**: experimental
- **Description**: Move tasks, cards, or issues through their status flow from the state of the pull request linked to each one
- **Properties**:
  - Lives at `.agents/skills/sincronizar-status-da-tarefa/SKILL.md`
  - Runs after a commit is created and after a pull request changes state, without waiting for the person to ask for a status sweep
  - Works with any task tracker, reading from the project instructions the task query, the status flow, the status for a merged, ready, draft, or blocked pull request, the labels that mean blocked, how a task links to a pull request, and whether to confirm the plan
  - Links a task to a pull request only after reading its title and body, and marks a link made only by subject
  - Starts from the pull request that just changed, compares its subject with open tasks, and records the link after the plan is confirmed
  - Records the link on the open pull request, or on the task when the pull request is already merged
  - With no status flow, records the confirmed link and leaves the status unchanged
  - Does not close a task by scanning the open list. The task closes when the citing pull request is still open, then merges, and the task's done criterion is met
  - Leaves unchanged, with the reason, a task whose pull request was closed without merging, cites another key, or needs judgment
  - Writes a plan, rereads the task and the pull request before running it, and asks for confirmation when the project says so
  - Moves one task at a time, one status step at a time, and reads the returned status before the next step
  - Records a denied or failed call as not done, with the status the task really has, without retrying or working around it
  - Reports by final status from what the tool returned, and counts the totals from the final list
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] After a commit or a pull request state change, the skill runs without a separate sweep request
  - [ ] Three cases validated with the person

### testar-habilidade
- **Stability**: experimental
- **Description**: Test a skill with a real run and compare it with the previous version and without the skill
- **Properties**:
  - Lives at `.agents/skills/testar-habilidade/SKILL.md`
  - Asks for the skill, the task, the inputs, and the outputs before judging
  - Records a case in evals/evals.json only after the person ran the prompt, and never invents one
  - Records each acceptance criterion the person sent as a Portuguese Gherkin feature in features/, one feature per functionality the person uses, starting with # language: pt, and counts it as validated only after that run. A step, the text format, and a diff are not a feature
  - Compares the current skill, the previous version when it exists, and a run without the skill, only when the person asks while `Executar testes` is `sob pedido`, the default, or on every test when it is `sempre`
  - Compares the run without the skill and with the skill on back-and-forth, failed calls, and tokens, from the run record
  - Starts every run clean, in a child task or a separate session
  - Edits the validated skill in the same conversation through evoluir-habilidade
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### transcrever-audio-e-video
- **Stability**: experimental
- **Description**: Transcribe a local audio or video file with the local Whisper, detecting whether it is installed and proposing the install only after the person says yes
- **Properties**:
  - Lives at `.agents/skills/transcrever-audio-e-video/SKILL.md`
  - Reads the model folder, the model file, the spoken language, the prompt terms, and the output folder from the project instructions
  - Detects whisper-cli, ffmpeg, and the model file, and asks before installing or downloading anything, saying what it downloads and that it is free and local
  - Never sends the file to an external service unless the person asks, and then says the file leaves the machine
  - Extracts the audio to 16 kHz mono wav in the output folder without touching the original, and runs whisper-cli with `-ml 0`, the language, the prompt terms, and txt and srt outputs
  - Reads the text before reporting, says that it does not identify who speaks and that proper names may be wrong, and keeps unclear passages out of a meeting record until the person listens
  - Hands the text to definir-registro-de-reuniao when it becomes a meeting record
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### validar-plano-de-vocabulario
- **Stability**: experimental
- **Description**: Check the fields of a voice-vocabulary plan before it is written
- **Properties**:
  - Lives at `.agents/skills/validar-plano-de-vocabulario/SKILL.md`
  - Keeps categories English words in every language, translated by the Categorias parameter, and keeps the term and the notes in that language
  - Keeps the explanation of the word in description and the reason to use it in reason, without copying one into the other
  - Reports an expected field the person did not give as incomplete, and passes the Validação dos campos parameter as validation
  - Records who decided with an individual e-mail, never a shared role account, and keeps the history of a term in notes
  - Writes a placeholder, such as [link da tarefa], in place of a real link in the term and its examples, and keeps the address in source
  - Refuses to write when the validation fails, and does not invent a field
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses registering the term, rating it, writing it, and inventing a field

### validar-layout-de-feira
- **Stability**: experimental
- **Description**: Check a fair layout, designed by the business or received as the organizer's map, against the floor plan, the organizer's rules, and the stalls already used
- **Properties**:
  - Lives at `.agents/skills/validar-layout-de-feira/SKILL.md`
  - Checks an organizer layout against five criteria: equal visibility, nobody behind a pillar, equal area within the threshold, balcony in line with the parapet, and a presentation-ready answer
  - As an exhibitor, gathers the stalls of past editions of the same opportunity group, the organizer's rules from the negotiation, and the measures of what the business takes
  - Returns a table per stall with measure, fit, pillar, rule, past use, and verdict, treats a forbidden rack as a veto, and keeps a rule still to be confirmed as pending
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses designing the layout, booking or paying the stall, and recording the negotiation
