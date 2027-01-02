---
locale: en
---

# connections

Skills of the `connections` plugin, to reach a service and sign in to it: the MCP server, the command line, the API, the browser, or an iPhone app on the mirrored screen when a tool fails, and the password manager. How they relate is in `README.md`, in this folder. The output models that only its skills use live in `assets/templates/`, as ADR 0041 decides.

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

### usar-espelhamento-do-iphone
- **Stability**: experimental
- **Description**: Find or add an item, read a screen, or copy a link in an iPhone app through iPhone Mirroring on the Mac, when no other means has the data
- **Properties**:
  - Lives at `plugins/connections/skills/usar-espelhamento-do-iphone/SKILL.md`
  - Starts in the background and asks for the full screen only when typing or scrolling has no effect
  - Reads the term the app searched before it accepts an empty result
  - Compares the open item with the record, and never saves the link of a similar item
  - Adds a missing item only when asked, from an image that shows only that item, and checks that the screen creates an item and not a post
  - Stops when the person picks up the iPhone, and at a password, a code, or a login screen
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A share link is copied from a real app and saved in its record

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
