---
locale: en
---

# connections

Skills of the `connections` plugin, to reach a service and sign in to it: the MCP server, the command line, the API, or the browser when a tool fails, and the password manager. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

## Features

### contornar-falha-de-ferramenta
- **Stability**: experimental
- **Description**: Try the other means of a session, in the configured order, when a tool or a connector fails, is missing, or the task depends on the browser, before asking the person
- **Properties**:
  - Lives at `plugins/connections/skills/contornar-falha-de-ferramenta/SKILL.md`, with the execution rules that left the project instructions and the `agents-md` model, as ADR 0029 decides
  - Tries other tools and paths of the same connection before calling a failure a lack of access, and tells a restriction, an empty search, and a permission error apart
  - Walks `Ordem dos canais de execução`, asking to turn on a connector the person can enable, and stops only when every means failed, saying what each returned
  - Never works around a permission or security refusal, and asks for the yes again before a side effect when the means changes
  - Calls the API a page uses instead of driving the browser, checks the focus before typing, and proposes the missing CLI, API, MCP, or skill once per service
- **Test Criteria**:
  - [x] The skill is present at that path

### usar-gerenciador-de-senhas
- **Stability**: experimental
- **Description**: Check whether the login of a service is saved in the password manager, and sign in to a site with it, without the agent seeing the password
- **Properties**:
  - Lives at `plugins/connections/skills/usar-gerenciador-de-senhas/SKILL.md`
  - Never reads, shows, or types a password, a user name, or a verification code
  - Checks a saved login without opening the site, and says "could not check" when no channel answers
  - On a login screen, asks the password manager first, and the person only when it is not connected, fails, or cannot answer the screen
  - Does not fill a login screen reached by a link in an email, a message, or a page
  - Checks which account is open before it reads or acts, stops at the account of another person, and switches only after a yes
  - Releases the authorization at the end
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real site is signed in to with the password manager
