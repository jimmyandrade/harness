---
locale: en
---

# Architecture Overview

This document describes the components of this repository, what each one does, and how they talk to each other. It is written for agents and people who need to find their way before changing anything. Other documents link here instead of repeating it. Update it when a component or a boundary changes, not when a file, a folder, or a skill is added.

No document keeps the list of files and folders, because it changes with every change. List it from the command line for the current state, such as `git ls-files` for the versioned files or `ls -R <folder>` for a folder.

This repository is the core harness. A business harness is a separate, private repository that uses it, as decided in `docs/adr/0005-split-the-core-from-business-harnesses.md`.

## 1. Repositories

A business harness is a repository of its own, with the same `.agents/` layout holding its own skills, data source schemas and mappings, glossary, and output styles, and `node_modules/harness` holding a pinned release of this repository, which gives it the checker, the Notion sync, and the shared skills. The code of the vocabulary engine is in `plugins/voice/mcp/vocabulary/`, as ADR 0044 decides. `vocabulary/` keeps its build, its documents, and the format of the glossary, and a business harness reads the compiled engine from `node_modules/harness/vocabulary`. The vocabulary module also exports the MCP server itself, `createVocabularyServer` (`harness/vocabulary/mcp`, from `plugins/voice/mcp/vocabulary/mcp/index.ts`), which builds the low-level `Server` of `@modelcontextprotocol/sdk` for a glossary, as ADR 0024 decides, so any SDK transport serves it, a reusable MCP server HTTP utilities library (`plugins/voice/mcp/vocabulary/shared/mcp-http.ts`) and type declarations (`plugins/voice/mcp/vocabulary/types.ts`), so a business harness that serves the vocabulary over HTTP imports them typed instead of loading compiled files by path. The protocol types and the HTTP transport come from `@modelcontextprotocol/sdk`. The library keeps the CORS header fields, the write-tool gate, and the bearer token check, and `createVocabularyHttpHandler` serves the vocabulary server over the SDK's Streamable HTTP transport with them, as `vocabulary/docs/runbooks/mcp-hosts.md` shows. `Forma do harness` chooses a business harness repository, an install inside a repository that already exists, or both, with the other repositories installing that business harness and the core. A repository whose install is `global` uses the plugin already installed in the tool and receives no dependency, skills link, or plugin files of its own. None of these choices decides where the glossary lives. `INSTALL.md` has the table.

## 2. High-Level System Diagram

```mermaid
flowchart LR
  subgraph core["Core harness (this repository)"]
    skills["Shared skills"]
    checker["check-skill"]
    sync["sync-notion-pages"]
  end
  subgraph business["Business harness"]
    bskills["Business skills"]
    mapping["Notion mapping"]
  end
  business -- "npm dependency, actions, marketplace, pinned to a tag" --> core
  checker -- "checks" --> bskills
  sync -- "reads" --> mapping
  sync -- "writes pages" --> notion[("Notion skills database")]
  sync -- "writes model pages, when mapped" --> models[("Notion models database")]
  skills -- "core plugin" --> claude["Claude Code, Codex, Cursor"]
  bskills -- "links in .claude/skills, .cursor/skills" --> agents["Claude Code, Cursor"]
```

## 3. Core Components

### 3.1. Frontend

None. People reach the core through their agent (Claude Code, Cursor), GitHub, and Notion.

### 3.2. Backend Services

#### 3.2.1. Skill checker

- Name: `check-skill`
- Description: Checks each changed `SKILL.md` against the harness rules and the settings in the project `AGENTS.md`, including related skills, Gherkin files, and the skill graph.
- Technologies: Python 3.14
- Deployment: Lefthook on commit; composite action in CI

#### 3.2.2. Notion sync

- Name: `sync-notion-pages`
- Description: Creates or updates one Notion page per changed skill, through the caller's mapping, the page of the project instructions when they change, and one page per changed model, through the caller's model mapping when it has one.
- Technologies: TypeScript on Node.js 24, `@notionhq/client`
- Deployment: Composite action on each release of a business harness
- Modules: `sync-notion-pages.ts` is the entry point that decides what to publish. `skill-pages.ts` writes the skill pages and the project instructions page, and `template-pages.ts` writes the model pages. They share `notion.ts` (API shape, properties, icon, status, title lookup), `frontmatter.ts`, and `project.ts` (project and core roots, git changes). A new kind of page is one more module next to them, called from the entry point.

#### 3.2.3. Plugin

- Name: `core`
- Description: Ships the shared skills to Claude Code, Codex, and Cursor, as `docs/adr/0011-publish-the-plugin-to-codex-and-cursor-from-the-claude-code-manifests.md` decides. In Claude Code it also starts the vocabulary server through `plugins/voice/mcp/vocabulary/mcp/launch.sh`, as `docs/adr/0019-start-the-vocabulary-server-from-the-core-plugin.md` decides. It also ships the `responder-a-pessoa` output style from `output-styles/`, which a project picks in its settings and the Notion sync appends to the project instructions page, as `docs/adr/0033-keep-the-rules-of-every-answer-in-an-output-style.md` decides.
- Technologies: `.claude-plugin/plugin.json`, read by Claude Code and Codex; `.cursor-plugin/plugin.json`, read by Cursor
- Deployment: Marketplace `harness` in this repository, or a business marketplace that lists it with a `url` source pinned to a tag; in Cursor, a team marketplace imported from this repository. A personal dashboard list and Grok Bot do not load it. The steps are in `docs/runbooks/cursor.md`

#### 3.2.4. Vocabulary API, CLI, and MCP

- Name: `vocabulary`
- Description: Looks up a term, reports which words of a text exist, classifies a term or a text, inserts, updates, or deletes glossary rows one by one or in a batch, lists every problem of a refused batch at once, tests a batch with a dry run that writes nothing, migrates rows that use a deprecated level, and reports its own version.
- Technologies: TypeScript on Node.js 24, Zod, as `vocabulary/docs/adr/0004-validate-the-api-with-zod.md` decides. The type check is TypeScript 7, as `vocabulary/docs/adr/0005-typecheck-with-typescript-7.md` decides.
- Deployment: the `core` plugin in Claude Code, through `plugins/voice/mcp/vocabulary/mcp/launch.sh`; `node node_modules/harness/vocabulary/dist/mcp/index.js` from a project that installed the package, as every other host does. Node.js does not strip types under `node_modules`, so `prepare` compiles `dist/` on install, as `vocabulary/docs/adr/0007-build-on-install.md` decides.
- Shared pieces: each lives in one place, and a new route test or check uses it instead of repeating it. The host of the HTTP server is `HOST`, in `plugins/voice/mcp/vocabulary/shared/http.ts`. A route test starts the server with `withServer`, from `plugins/voice/mcp/vocabulary/shared/testing.ts`, which stays out of the build. The checks of a write compose in `guarded`, in `plugins/voice/mcp/vocabulary/shared/schema.ts`, and the real link check lives in `plugins/voice/mcp/vocabulary/shared/links.ts`. Every entry point asks `isMain`, in `plugins/voice/mcp/vocabulary/shared/main.ts`, whether it is the script Node.js started, comparing real paths so a call through a symbolic link still runs.

#### 3.2.5. Google Photos MCP

- Name: `google-photos`
- Description: Brings the photos a person picks on the Google Photos page, as `docs/adr/0037-bring-photos-with-a-plugin-and-a-server-of-its-own.md` decides.
- Technologies: TypeScript on Node.js 24, Zod, the MCP SDK, and the Google Photos Picker API
- Deployment: the `photos` plugin in Claude Code, through `plugins/photos/mcp/google-photos/launch.sh`, on macOS

## 4. Data Stores

### 4.1. Files in git

- Name: Skills, models, configuration, mappings
- Type: Markdown, YAML, and JSON files
- Purpose: Git is the write source of every skill and setting
- Key Schemas/Collections: `.agents/skills/<name>/SKILL.md` and `plugins/<plugin>/skills/<name>/SKILL.md`, `plugins/<plugin>/agents/<name>.md`, `plugins/<plugin>/assets/templates/<name>.md`, `AGENTS.md` and the parameters in its frontmatter, `.agents/mappings/skill-page.notion.json`, `.agents/mappings/template-page.notion.json`

### 4.2. Notion

- Name: Skills database of each business
- Type: Notion data source
- Purpose: Readable copy of the skills for the people of that workspace; only the sync writes it

- Name: Models database of each business, optional
- Type: Notion data source
- Purpose: Readable copy of the models, as ADR 0012 and ADR 0015 decide; the sync writes the mapped properties and the body, and people keep the other properties

### 4.3. Glossary files

- Name: Brand glossary of each project
- Type: One UTF-8 JSON file per language
- Purpose: The project owns its terms. This repository ships no glossary
- Key Schemas/Collections: `.agents/glossary/<language>.json` of the open project, or the directory in `HARNESS_GLOSSARY_DIR`. The format is in `$schema` and in `vocabulary/schemas/`, as `vocabulary/docs/adr/0003-store-the-brand-glossary-as-json.md` and `vocabulary/docs/adr/0018-version-the-glossary-file-format.md` decide

## 5. External Integrations / APIs

- Notion API: Purpose: publish skill and model pages. Integration Method: `@notionhq/client` with the business token.
- GitHub: Purpose: pull requests, CI, releases, and composite actions. Integration Method: GitHub Actions and the `gh` CLI.
- Renovate: Purpose: move the pins of the core in business harnesses. Integration Method: the preset in `default.json`.

## 6. Deployment & Infrastructure

- Cloud Provider: GitHub
- Key Services Used: GitHub Actions, GitHub Releases
- CI/CD Pipeline: `.github/workflows/ci.yml` checks and tests; Release Please tags each release. Details are in `CONTRIBUTING.md`.
- Monitoring & Logging: GitHub Actions logs and job summaries

## 7. Security Considerations

- Authentication: The Notion token is a secret of each business harness, passed to the sync action.
- Authorization: The Notion integration sees only the skills database shared with it.
- Data Encryption: Delegated to GitHub secrets and the Notion API over HTTPS.
- Vocabulary server: listens only on `127.0.0.1` and trusts the host that starts it. It takes no token. A business harness that serves it over HTTP uses `createVocabularyHttpHandler` of `plugins/voice/mcp/vocabulary/shared/mcp-http.ts`, which checks the token in `BEARER_TOKEN` and offers no write tool while `BLOCK_WRITE_OPERATIONS` is `true`.
- Google Photos server: runs over stdio, keeps its login in the macOS keychain, sends it only to fixed Google hosts, and saves only in the folder the person set. Details are in `plugins/photos/mcp/google-photos/README.md`.
- Key Security Tools/Practices: This repository is public and holds no token, workspace, database, or business name. Details are in `SECURITY.md`.

## 8. Development & Testing Environment

- Setup: `INSTALL.md`, section "Work in this repository"
- Testing frameworks: `node --test` for TypeScript, as decided in `docs/adr/0006-test-with-the-node-test-runner.md`; Python test scripts for the checker and the graph
- Code quality tools: `tsc --noEmit`, the skill checker, Lefthook
- Build: `npm run build` writes `vocabulary/dist/`. `npm ci` and an install from git run it through `prepare`

## 9. Future Considerations / Roadmap

- Move the remaining shared skills from business harnesses after their audit.
- Keep the Renovate preset moving every pin, including `.claude/settings.json`.

## 10. Project Identification

- Project Name: haRness (core)
- Repository URL: https://github.com/jimmyandrade/harness
- Primary Contact/Team: Jimmy Andrade
- Date of Last Update: 2026-10-30

## 11. Glossary / Acronyms

- Core harness: this repository, shared by every business.
- Business harness: a private repository with the skills and data of one business.
- Skill: a `SKILL.md` with instructions an agent loads for one kind of task.
- Mapping: the JSON file that names the Notion properties and status options of one business. For the sync, the data source id comes from a GitHub secret, as [ADR 0023](docs/adr/0023-keep-the-notion-data-source-id-in-a-secret.md) decides.
- Glossary: the per-language list of the terms of a business, each rated on five levels from forbidden to allowed. It can live in the open repository or only on the computer. The engine that reads it is in `vocabulary/` in this repository. The glossary directory is not the harness.
- Marketplace: the catalog that lists plugins to install. Claude Code and Codex read `.claude-plugin/marketplace.json`. Cursor has no marketplace file in this repository: a team imports the repository, and that import follows a branch. A personal list in the dashboard is not that import.
- MCP: Model Context Protocol, how an agent calls the vocabulary tools, such as `lookup_term`, `write_terms`, and `get_version`.
- ADR: Architecture Decision Record, in `docs/adr/` for the core and in `vocabulary/docs/adr/` for the engine.
