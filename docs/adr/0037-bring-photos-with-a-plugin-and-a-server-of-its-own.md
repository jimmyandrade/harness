---
locale: en
---

# Bring photos with a plugin and a server of its own

## Status

Accepted. It carries out #2175.

## Context

Skills of fashion, retail, and content need the photos of a product. They reached Google Photos only through a script that runs in the album page, in the browser of the person. Google publishes no MCP server for Google Photos, and the community server that was reviewed accepts network connections without a login, ends the processes on the port of its login, and writes to any path.

A server declared in the `core` starts in every project, which is what #2173 wants to undo for the vocabulary.

## Decision

A `photos` area plugin holds what finds and brings photos, from any service. Classifying, treating, and publishing a photo stay out of it: they belong to the area that uses the photo.

It ships an MCP server of our own for Google Photos, written on the low-level `Server` of the SDK, as ADR 0024 decides. It uses only the Picker API, so it sees only what the person picks. The marketplace entry of `photos` declares it, and the `core` does not.

Each service gets its own server, with its own login and permissions, under `plugins/photos/mcp/<service>/`. A second service never shares the credential of the first.

The plugin has its own `package.json`, lockfile, and launcher, because an install copies only the plugin folder. It depends on the MCP SDK and zod, in the versions of the `core`, and a test compares them. HTTP goes through the `fetch` of Node.js.

`procurar-fotos-do-produto` moves in with the album script. Until 2.0 the `core` keeps loading the skill, as it does for the other area plugins.

## Consequences

- To use the server before 2.0 a project enables `photos` next to the `core`, and `procurar-fotos-do-produto` shows twice.
- The Picker API does not open an album by its link, so the script stays for that case.
- The login lives in the macOS keychain, so the server connects only on macOS. Another system needs its own secret store.
- The launcher repeats the one of the vocabulary server. Sharing it would need a file outside the plugin folder.
- Codex and Cursor get the skill, not a tested server.
