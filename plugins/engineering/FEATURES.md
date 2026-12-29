---
locale: en
---

# engineering

Skills of the `engineering` plugin, to write software in a repository: branches, commits, code, tests, issues, pull requests, code review, repository documents, the news of a product for who uses it, and the disk space of the computer. How they relate is in `README.md`, in this folder.

## Features

### acompanhar-fila-de-revisao
- **Stability**: experimental
- **Description**: Run the cycle of the pull request review queue
- **Properties**:
  - Lives at `plugins/engineering/skills/acompanhar-fila-de-revisao/SKILL.md`
  - Checks the working hours and the calendar, and handles the pull requests of the person first
  - Closes the loop of the ones already reviewed before it picks a new one, and reviews one per run
  - Finds the requests through procurar-pedido-de-revisao
- **Test Criteria**:
  - [x] The skill is present at that path

### atender-revisao-de-pull-request
- **Stability**: experimental
- **Description**: Handle the review a pull request received: classify each suggestion, apply the safe ones, reply on each thread, and resolve the ones that were met
- **Properties**:
  - Lives at `plugins/engineering/skills/atender-revisao-de-pull-request/SKILL.md`
  - Takes the pull request from the caller. Without one, lists the pull requests of the person that have requested changes, open comments, or failing checks, and asks which to handle
  - Reads the context sheet from levantar-contexto-do-pull-request: review threads, review bodies such as a bot's summary, and conversation comments
  - Checks each comment against the current head of the pull request, and marks it valid, already fixed, outdated, or duplicate
  - Classifies each suggestion, from a person or a bot, as structural, a behavior change, a disagreement, or out of scope. A behavior change waits for the approval of the person, and a disagreement becomes a question
  - When a reviewer questions whether the pull request should exist, takes the decision to the person and keeps the pull request open, as a draft, with `Rótulo de PR a rever` (`question` by default, a label GitHub creates in every repository), until the person decides
  - Works in a separate copy of the repository, validates before committing, and never pushes a change that breaks the validation. Does not rewrite the content of commits already in the pull request on its own
  - When the branch is behind the base, rebases onto the remote base, resolves the conflict, and replaces the published branch without asking. The attendance is the authorization that criar-pull-request requires. Updating the branch is not approval to apply a behavior change
  - Takes a message that holds only the link of a review or a comment as the whole request: apply, reply, and resolve, for every open thread of the pull request
  - Reads the threads again before the tally, and goes back to reply on any handled thread that has no answer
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
  - [ ] With only the link of a review, every handled thread has a reply with the commit and is resolved before the tally

### atualizar-branch-do-pull-request
- **Stability**: experimental
- **Description**: Bring a pull request branch up to date with the base branch by rebase, and replace the published branch only with authorization
- **Properties**:
  - Skill at `plugins/engineering/skills/atualizar-branch-do-pull-request/`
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

### avaliar-atualizacoes-de-dependencia
- **Stability**: experimental
- **Description**: Work through the open dependency update pull requests from Dependabot and Renovate, oldest first, one at a time
- **Properties**:
  - Lives at `plugins/engineering/skills/avaliar-atualizacoes-de-dependencia/SKILL.md`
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

### classificar-melhoria-tecnica
- **Stability**: experimental
- **Description**: Decide whether an item belongs in the team's technical improvements document and in which section, with the reason
- **Properties**:
  - Lives at `plugins/engineering/skills/classificar-melhoria-tecnica/SKILL.md`
  - Walks the project's decision tree from top to bottom, and the first question that matches decides. Without a project tree it uses a short default one
  - Knows no section by name: the sections, the document, and the rules come from parameters, with three default sections that a project can rename, remove, or extend
  - Returns the section key, the status, and the reason in one sentence, and asks before it writes a new rule when no question matches
  - Does not edit the document and does not order items by priority
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] Three cases validated with the person

### comparar-interface-com-o-design
- **Stability**: experimental
- **Description**: Compare the screen or component the code renders with the design
- **Properties**:
  - Lives at `plugins/engineering/skills/comparar-interface-com-o-design/SKILL.md`
  - Looks for the design in the pull request, the task, and the whole design file before it asks the author for the link
  - Compares by screen size, theme, state, and scroll, and gives both values of each difference
  - Does not pick between two designs that disagree: it shows the two values and asks
- **Test Criteria**:
  - [x] The skill is present at that path

### comunicar-novidade-do-produto
- **Stability**: experimental
- **Description**: Decide whether merged work brings anything new for the people who use the product and, when it does, write the announcement without technical terms
- **Properties**:
  - Lives at `plugins/engineering/skills/comunicar-novidade-do-produto/SKILL.md`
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

### criar-commit
- **Stability**: experimental
- **Description**: Commit finished work as atomic commits with a message in the project language and pattern
- **Properties**:
  - Skill at `plugins/engineering/skills/criar-commit/`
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
  - Lives at `plugins/engineering/skills/criar-copia-de-trabalho/SKILL.md`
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

### criar-pull-request
- **Stability**: experimental
- **Description**: Open and update a pull request without pushing to the base branch, and hand the merge to mesclar-pull-request
- **Properties**:
  - Before creating the branch, checks that the demand has a task in the tracker of the project, and suggests creating it first when it has none. The task key goes in the branch name and the pull request title as the repository convention says
  - Skill at `plugins/engineering/skills/criar-pull-request/`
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
  - Applies the labels itself, reusing the ones that exist: the type label, plus `Rótulo de PR bloqueado` (`blocked` by default) when the merge waits on something outside the pull request, such as a secret, another pull request, or a step by a person. The description says what is missing, and the label comes off once the block clears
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

### definir-issue-do-github
- **Stability**: experimental
- **Description**: Open, review, edit, or translate a GitHub issue for a technical demand
- **Properties**:
  - Lives at `plugins/engineering/skills/definir-issue-do-github/SKILL.md`, with the output template at `plugins/engineering/assets/templates/issue-do-github.md`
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

### definir-post-mortem
- **Stability**: experimental
- **Description**: Write, review, and publish the post-mortem of an incident, blameless, in the project's destination and template
- **Properties**:
  - Lives at `plugins/engineering/skills/definir-post-mortem/SKILL.md`
  - Reads `Destino do post-mortem`, `Modelo do post-mortem`, `Padrão do título`, and `Seções do post-mortem` from the project instructions
  - Without a destination, searches the connected tool for the database or space that already holds post-mortems, and asks only when it finds none or more than one
  - Without a template, searches the connected tool for one, and otherwise follows the published post-mortems and the default sections
  - Writes the summary, impact, timeline, root cause, contributing factors, what worked, actions, and what changes in the standard, with the cause in the process and never in a person
  - Opens an action to undo each temporary measure by the date it expires, and keeps secrets and access codes out of the text
  - Updates the existing post-mortem of the same incident instead of opening another, and publishes only after the person says yes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The description refuses meeting minutes, test reports, and registering the task

### escrever-codigo
- **Stability**: experimental
- **Description**: Apply the code preferences of the person before code is written or changed
- **Properties**:
  - Lives at `plugins/engineering/skills/escrever-codigo/SKILL.md`
  - Works in a separate work copy, and reads the issue or task first
  - The convention of the repository wins over any preference of the skill
  - Follows escrever-teste first, so the failing test comes before the code
- **Test Criteria**:
  - [x] The skill is present at that path

### escrever-documento-do-repositorio
- **Stability**: experimental
- **Description**: Write and update the Markdown documents of a repository, such as the architecture map, the features list, the spec of each feature, the install index, the runbooks, and the architecture decisions
- **Properties**:
  - Lives at `plugins/engineering/skills/escrever-documento-do-repositorio/SKILL.md`, with the rules that left the project instructions, as ADR 0029 decides, and the output template at `plugins/core/assets/templates/especificacao-de-funcionalidade.md`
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

### escrever-teste
- **Stability**: experimental
- **Description**: Write or change unit tests before the code, in TDD
- **Properties**:
  - Lives at `plugins/engineering/skills/escrever-teste/SKILL.md`
  - Tests only the logic the project wrote, not fixed text or a third-party library
  - Follows the test convention of the project, with Better Specs as the default
  - Without a test command, says so and does not make up a runner
- **Test Criteria**:
  - [x] The skill is present at that path

### escrever-texto-da-revisao
- **Stability**: experimental
- **Description**: Write the body and the inline comments of a pull request review
- **Properties**:
  - Lives at `plugins/engineering/skills/escrever-texto-da-revisao/SKILL.md`
  - Writes in the language of the person who receives it, not in the language of the pull request
  - Takes the thanks and the closing from the vocabulary, and classifies every text before it shows it
  - Asks instead of ordering when the comment posture is a question
- **Test Criteria**:
  - [x] The skill is present at that path

### fatiar-pull-request
- **Stability**: experimental
- **Description**: Split a demand into one draft per review question, and stack the drafts
- **Properties**:
  - Lives at `plugins/engineering/skills/fatiar-pull-request/SKILL.md`
  - One review question is what a person judges without opening another subject
  - Commits of the same question stay in the same pull request
  - Links the stack on GitHub
- **Test Criteria**:
  - [x] The skill is present at that path

### fechar-pull-request
- **Stability**: experimental
- **Description**: Close a pull request without merging, with the reason and the links that prove it, and do what comes after the close
- **Properties**:
  - Lives at `plugins/engineering/skills/fechar-pull-request/SKILL.md`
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

### levantar-ambiente-do-repositorio
- **Stability**: experimental
- **Description**: Find out the working environment of a repository before code, tests, a commit, or a pull request
- **Properties**:
  - Lives at `plugins/engineering/skills/levantar-ambiente-do-repositorio/SKILL.md`
  - Finds the runtime, the commands, the skills, and the conventions of the repository
  - Compares the installed dependencies with the lockfile, and says when the install is out of date
  - Reads the form, the role, and the install of the harness, and asks once when one is empty
- **Test Criteria**:
  - [x] The skill is present at that path

### levantar-contexto-do-pull-request
- **Stability**: experimental
- **Description**: Gather the context of a pull request before a review, a reply, or a change
- **Properties**:
  - Lives at `plugins/engineering/skills/levantar-contexto-do-pull-request/SKILL.md`
  - Says the state in the first line, and reads the whole description
  - Tries the permutations of a number that does not match the subject
  - Labels an open pull request without a label before any merge is proposed
- **Test Criteria**:
  - [x] The skill is present at that path

### liberar-espaco-em-disco
- **Stability**: experimental
- **Description**: Free disk space on a Mac without losing a file, only from caches that rebuild themselves
- **Properties**:
  - Lives at `plugins/engineering/skills/liberar-espaco-em-disco/SKILL.md`
  - Does not sync to Notion, because it needs a shell
  - Measures free space and swap first, then the known folders in the background, one level deeper in the largest
  - Sorts each item into a cache that rebuilds itself, a cache its app clears better, or a file of the person, which it only sizes
  - Never deletes by itself: hands over the delete command for the person to run, even after a yes
  - Measures again after each cleanup and reports the space freed against the baseline
  - Explains that Activity Monitor totals bytes written since boot and that swap moves free space up and down
- **Test Criteria**:
  - [ ] Only caches that rebuild themselves are proposed for deletion, and the person's files show only their size
  - [ ] The agent hands over the delete command and deletes nothing itself

### limpar-copias-de-trabalho
- **Stability**: experimental
- **Description**: Remove the git worktrees and the local branches already merged into the base, including those of other sessions, after checking that nothing is lost
- **Properties**:
  - Lives at `plugins/engineering/skills/limpar-copias-de-trabalho/SKILL.md`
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

### mesclar-pull-request
- **Stability**: experimental
- **Description**: Merge an open pull request and do what comes after the merge, also when the person says they merged
- **Properties**:
  - Lives at `plugins/engineering/skills/mesclar-pull-request/SKILL.md`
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

### pedir-revisao-de-pr-no-slack
- **Stability**: experimental
- **Description**: Write the review request of a pull request for the Slack channel of the team
- **Properties**:
  - Lives at `plugins/engineering/skills/pedir-revisao-de-pr-no-slack/SKILL.md`
  - Hands over the draft with the link of the thread
- **Test Criteria**:
  - [x] The skill is present at that path

### preparar-tarefa-do-pull-request
- **Stability**: experimental
- **Description**: Make sure the demand has a task before the pull request
- **Properties**:
  - Lives at `plugins/engineering/skills/preparar-tarefa-do-pull-request/SKILL.md`
  - Searches with procurar-tarefa before it proposes a new task
  - Checks that the description follows the model of its type
  - Reads the permission map before it proposes a write, and records the result of each one
- **Test Criteria**:
  - [x] The skill is present at that path

### procurar-pedido-de-revisao
- **Stability**: experimental
- **Description**: Find the pull requests someone asked the person to review
- **Properties**:
  - Lives at `plugins/engineering/skills/procurar-pedido-de-revisao/SKILL.md`
  - Scans the team chat and GitHub from the date of the last scan of each source
  - Ranks each candidate by its source, with direct messages first
  - Opens a new round on a pull request already reviewed
- **Test Criteria**:
  - [x] The skill is present at that path

### publicar-resposta-de-revisao
- **Stability**: experimental
- **Description**: Publish the reply to a review received from a person or a bot
- **Properties**:
  - Lives at `plugins/engineering/skills/publicar-resposta-de-revisao/SKILL.md`
  - Prefers an inline comment on the lines the decision changes
  - Mentions the login, cites the commit with a link, and shows the lines that changed
  - Leaves a reply on every thread handled
- **Test Criteria**:
  - [x] The skill is present at that path

### publicar-revisao-de-codigo
- **Stability**: experimental
- **Description**: Review a pull request and publish one review with the inline comments
- **Properties**:
  - Lives at `plugins/engineering/skills/publicar-revisao-de-codigo/SKILL.md`
  - Gathers the context through levantar-contexto-do-pull-request, and reads the code in a separate work copy
  - Asks the questions of the review lens, in `references/lente-de-revisao.md`
  - Stops when the pull request is merged or closed
- **Test Criteria**:
  - [x] The skill is present at that path

### registrar-evidencia-visual
- **Stability**: experimental
- **Description**: Record what a person sees when the work ends, on the pull request and the task
- **Properties**:
  - Lives at `plugins/engineering/skills/registrar-evidencia-visual/SKILL.md`
  - Covers each surface in every theme of the project
  - Uses the output model `evidencia-visual-do-pr`
  - Says there is no visual evidence when the screen does not change
- **Test Criteria**:
  - [x] The skill is present at that path

### registrar-resultados-da-validacao-na-tarefa
- **Stability**: experimental
- **Description**: Record on the task, in a single comment, the results of the validation at each stage of the work (local, pull request preview, pre-production, production), with the address of the environment, and edit that comment as the work moves on
- **Properties**:
  - Lives at `plugins/engineering/skills/registrar-resultados-da-validacao-na-tarefa/SKILL.md`, and keeps `registrar-validacao-na-tarefa` as an alias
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

### sincronizar-status-da-tarefa
- **Stability**: experimental
- **Description**: Move tasks, cards, or issues through their status flow from the state of the pull request linked to each one
- **Properties**:
  - Lives at `plugins/engineering/skills/sincronizar-status-da-tarefa/SKILL.md`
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

### testar-ponta-a-ponta
- **Stability**: experimental
- **Description**: Plan, run, and debug end-to-end tests
- **Properties**:
  - Lives at `plugins/engineering/skills/testar-ponta-a-ponta/SKILL.md`
  - Walks the path of the user in a real environment
  - Leaves the test code to escrever-teste
  - Never types a credential or creates real data
- **Test Criteria**:
  - [x] The skill is present at that path

### validar-acessibilidade-da-interface
- **Stability**: experimental
- **Description**: Check the accessibility of an interface change by running it
- **Properties**:
  - Lives at `plugins/engineering/skills/validar-acessibilidade-da-interface/SKILL.md`
  - Checks forced colors, the accessibility tree, and the spoken screen reader
  - Says what was checked and what was not
  - Runs the same check on the version before a fix, to prove that it caught the problem
- **Test Criteria**:
  - [x] The skill is present at that path
