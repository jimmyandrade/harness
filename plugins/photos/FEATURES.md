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
  - Lives at `plugins/photos/skills/procurar-fotos-do-produto/SKILL.md`, at version 0.3.0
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
  - Lives at `plugins/photos/skills/gerar-imagem-com-ia/SKILL.md`, and starts at version 0.1.0
  - Is the base layer of image generation: the skill that calls it says what the image shows
  - Delivers two versions or more on one comparison sheet, next to the reference photo, with enlarged details and the difference in words
  - Carries how to use Google Flow and runs its scripts of the `core`
  - Rebuilds a transparent image from captures over white and over black, with a script of its own, when the download is out of reach
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real image is generated with the skill

### recortar-fundo-de-imagem
- **Stability**: experimental
- **Description**: Take the background out of an image into a transparent PNG without a halo, on the computer when the background is light and uniform, and in an image tool otherwise
- **Properties**:
  - Lives at `plugins/photos/skills/recortar-fundo-de-imagem/SKILL.md`, and starts at version 0.1.0
  - `cut_out_background.py` removes the light, near-neutral pixels connected to the border and writes a new file, never over the original. `decode_image.swift` reads the image, on macOS
  - `cut_out_subject.swift` keeps only the subject the detector of macOS finds, for pale or translucent objects and uneven backgrounds
  - The edge is reviewed at 100% over a dark background, from the preview the script writes
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The script is tested on synthetic images, with a light piece, an enclosed light detail, and a grey shadow
  - [ ] A real product image is cut out and its edge reviewed

### escolher-ferramentas-de-imagem
- **Stability**: experimental
- **Description**: Choose which combinations of model and stack generate an image, in which order the versions show, and what they cost
- **Properties**:
  - Lives at `plugins/photos/skills/escolher-ferramentas-de-imagem/SKILL.md`
  - Reads the performance of each combination in `Banco dos modelos por stack`
  - Keeps a combination out of the ranking until it has `Mínimo de fotos avaliadas`
  - Does not count a pending review as a rejection
- **Test Criteria**:
  - [x] The skill is present at that path
  - [ ] A real generation uses the ranking

### escrever-texto-alternativo-da-foto
- **Stability**: experimental
- **Description**: Write, check, show and save the alt text of a photo, a slide or a video, with what the registry confirms
- **Properties**:
  - Lives at `plugins/photos/skills/escrever-texto-alternativo-da-foto/SKILL.md`, and starts at version 0.1.0
  - Names each visible garment with the name, the material and the colour of the registry, and asks when a source is missing
  - `draft_alt_text.py` drafts the text on the computer, on macOS 27 or later, and the draft is checked against the open image
  - Shows each text in full before the yes, and saves only the text that was shown
- **Test Criteria**:
  - [x] The skill is present at that path
  - [x] The script is tested for where it can run
  - [ ] A real photo gets its alt text through the skill
