---
locale: en
---

# music

Skills of the `music` plugin, for music work: sound recordings, musical works, artist records, copyright, and the career and booking of a music artist. How they relate is in `README.md`, in this folder.

## Features

### definir-artista
- **Stability**: experimental
- **Description**: Register or review an artist or band in the artists database from loose material
- **Properties**:
  - Lives at `plugins/music/skills/definir-artista/SKILL.md`, moved from a business harness
  - Reads the artists data source name, the field names, the entry curation status, the page and Spotify profile templates, and the sensitive and automatic fields from the project instructions
  - Finds the artists data source by that name through the database lookup skill and asks for the link only when the lookup does not resolve it
  - Runs procurar-artista first, and stops when it finds several pages
  - Shows a plan with the current value, the proposed value, and the source of each field, and writes only after confirmation
  - Keeps dated facts in chronological comments on the artist page, never in the internal notes
  - Writes sensitive fields only with the artist's consent, and keeps member documents on each person's page
- **Test Criteria**:
  - [x] The skill is present at that path

### definir-fonograma
- **Stability**: experimental
- **Description**: Register or review a sound recording from its ISRC, streaming links, key, tempo, or credits, linked to its musical work
- **Properties**:
  - Lives at `plugins/music/skills/definir-fonograma/SKILL.md`
  - Finds the recordings database by the `Nome do data source de fonogramas` parameter and maps its fields through `Campos da base de fonogramas`
  - Searches by ISRC or track name before creating, and stops on more than one match
  - Takes the ISRC only from the distributor, keeps it when the distributor changes, and never invents it
  - Stores streaming links without tracking parameters
  - Links each recording to its musical work, following `definir-obra-musical` when the work is missing
- **Test Criteria**:
  - [ ] A new recording gets one page with a valid ISRC and clean links, linked to its work
  - [ ] A distributor change keeps the ISRC and leaves the takedown of the old distributor as pending until the tracks are live

### definir-obra-musical
- **Stability**: experimental
- **Description**: Register or review a musical work from its composition, lyrics, or its record at a collecting society, in the works database of the business
- **Properties**:
  - Lives at `plugins/music/skills/definir-obra-musical/SKILL.md`
  - Finds the works database by the `Nome do data source de obras` parameter through the database lookup skill and maps its fields through `Campos da base de obras`
  - Searches by title and first lines of the lyrics before creating, and stops on more than one match
  - Shows a plan with the current value, the proposed value, and the source of each field, and writes only after the person confirms
  - Keeps the full lyrics in the page body, under `# Letra`, and only the first line of the lyrics and of the chorus in properties
  - Never invents an ISWC, a society number, a protocol, or a date, and records the authenticated and anonymous lyrics only with proof
- **Test Criteria**:
  - [ ] A new work gets one page with the lyrics in the body, and the missing ISWC listed as pending
  - [ ] A work that already exists is revised, not duplicated

### procurar-artista
- **Stability**: experimental
- **Description**: Find whether an artist or band is already in the artists database from loose material
- **Properties**:
  - Lives at `plugins/music/skills/procurar-artista/SKILL.md`, with `scripts/read-profile.py`, moved from a business harness
  - Reads the artists and events data source names, the related data sources, and the field names from the project instructions
  - Searches one identifier at a time by exact query, and treats a matching name alone as a hypothesis
  - Reads Spotify and YouTube links through their embed and oEmbed pages, which answer without login
  - Writes nothing and routes to definir-artista or mesclar-registro
- **Test Criteria**:
  - [x] The skill is present at that path
