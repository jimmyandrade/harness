---
locale: en
---

# photos

Skills and servers of the `photos` plugin, to find and bring photos. How the skills relate is in `README.md`, in this folder.

## Features

### procurar-fotos-do-produto
- **Stability**: experimental
- **Description**: Look for the photos of a product in the records and check its album against the raw media, saying how many photos it has, how many are recorded, and which are missing
- **Properties**:
  - Lives at `plugins/photos/skills/procurar-fotos-do-produto/SKILL.md`, in the `photos` plugin, which the `core` also loads until 2.0, at version 0.2.0
  - Reads an album by its link with `google_photos.js`, in the browser of the person, or brings the photos the person picks through the `google-photos` server
  - Downloads and records nothing before the person agrees
- **Test Criteria**:
  - [x] The skill is present at that path

### google-photos server
- **Stability**: experimental
- **Description**: MCP server that brings the photos a person picks on the Google Photos page
- **Properties**:
  - Lives at `plugins/photos/mcp/google-photos/`, declared in `.claude-plugin/marketplace.json`. The `core` does not declare it
  - Uses only the Picker API, on macOS, with a Google credential of the person
  - Keeps the login in the macOS keychain and saves only in the folder of the settings
- **Test Criteria**:
  - [x] The server starts from a clean copy of the plugin folder
  - [x] Each protection listed in the README of the server has a test
  - [ ] Connect, pick, download, and disconnect validated with a real Google account
