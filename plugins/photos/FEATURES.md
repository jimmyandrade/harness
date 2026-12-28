---
locale: en
---

# photos

Skills and servers of the `photos` plugin, to find, bring, and prepare photos and images. How the skills relate is in `README.md`, in this folder.

## Features

### procurar-fotos-do-produto
- **Stability**: experimental
- **Description**: Look for photos through the album kept in the record of a product, an event, an opportunity, or a collection, and check the album of a product against the raw media, saying how many photos it has, how many are recorded, and which are missing
- **Properties**:
  - Lives at `plugins/photos/skills/procurar-fotos-do-produto/SKILL.md`, in the `photos` plugin, which the `core` also loads until 2.0, at version 0.3.0
  - Reads the album fields of the record, then of the records related to it, before asking the person for an address
  - Keeps the album already recorded and adds another one next to it
  - Reads an album by its link with `google_photos.js`, in the browser of the person, or brings the photos the person picks through the `google-photos` server
  - Downloads and records nothing before the person agrees
- **Test Criteria**:
  - [x] The skill is present at that path

### gerar-imagem-com-ia
- **Stability**: experimental
- **Description**: Generate or edit any image with an AI model, with references, a transparent background, an approved cost, and numbered versions
- **Properties**:
  - Lives at `plugins/photos/skills/gerar-imagem-com-ia/SKILL.md`, in the `photos` plugin, which the `core` also loads until 2.0, and starts at version 0.1.0
  - Is the base layer of image generation: the skill that calls it says what the image shows
  - Carries how to use Google Flow and runs its scripts of the `core`
  - Rebuilds a transparent image from captures over white and over black, with a script of its own, when the download is out of reach
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real image is generated with the skill

### recortar-fundo-de-imagem
- **Stability**: experimental
- **Description**: Take the background out of an image into a transparent PNG without a halo, on the computer when the background is light and uniform, and in an image tool otherwise
- **Properties**:
  - Lives at `plugins/photos/skills/recortar-fundo-de-imagem/SKILL.md`, in the `photos` plugin, which the `core` also loads until 2.0, and starts at version 0.1.0
  - `cut_out_background.py` removes the light, near-neutral pixels connected to the border and writes a new file, never over the original. `decode_image.swift` reads the image, on macOS
  - `cut_out_subject.swift` keeps only the subject the detector of macOS finds, for pale or translucent objects and uneven backgrounds
  - The edge is reviewed at 100% over a dark background, from the preview the script writes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The script is tested on synthetic images, with a light piece, an enclosed light detail, and a grey shadow
  - [ ] A real product image is cut out and its edge reviewed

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

### enquadrar-foto-de-produto
- **Stability**: experimental
- **Description**: Put the approved photo of a product on the format of each sales channel, with the whole garment and no AI, and fix a cropped link preview
- **Properties**:
  - Lives at `plugins/photos/skills/enquadrar-foto-de-produto/SKILL.md`, in the `photos` plugin, which the `core` also loads until 2.0, and starts at version 0.1.0
  - Runs `frame_product_photo.py` of the `core`, and asks before replacing a photo that is live or publishing a theme
  - `meta_debugger.js` asks the Meta Sharing Debugger to read a product link again and reads the preview, without logging in
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] Five photos of a live store were reframed and replaced
