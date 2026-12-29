---
locale: en
---

# Connect MCP hosts to the vocabulary server

An MCP host is the application a person talks to. It reads a list of MCP servers and starts them. There are two ways to start the `vocabulary` server, and a host uses one of them, never both.

- Claude Code with the `core` plugin starts it by itself. `.claude-plugin/plugin.json` declares it, so there is nothing to clone, install, or build. [Start the server from the `core` plugin](#start-the-server-from-the-core-plugin) explains how it runs and how to point it at a glossary.
- Every other host, and Claude Code when the plugin cannot start the server, reads a project list that comes from the npm dependency. The list is `.agents/mcp.json`, with `mcpServers` as the first key. The steps from [Install the package and write the project list](#install-the-package-and-write-the-project-list) on set it up.

The server reads the glossary in `.agents/glossary/` of the project that is open. `HARNESS_GLOSSARY_DIR` points it at another directory.

Cursor reads `.cursor/mcp.json`. Claude Code reads `.mcp.json` at the project root. Claude Desktop, Windsurf, and Cline keep their list outside the repository, so each one gets a link to `.agents/mcp.json`. VS Code expects `servers` as the first key, so it does not use this list. The Cursor and Codex manifests of the plugin do not declare the server, so those two hosts use the project list.

`.mcp.json` is a link to `.agents/mcp.json`, not a second copy. Run the steps from [Install the package and write the project list](#install-the-package-and-write-the-project-list) on from the root of the project, after the project has a `package.json`. A link replaces the whole file it points from: copy anything you still need into `.agents/mcp.json` first. If you move the clone, create the links again. Each step ends with a check.

## Start the server from the `core` plugin

The plugin declares a server named `vocabulary`. Claude Code shows it as `plugin:core:vocabulary` and starts it when the plugin is enabled, in every project. It runs `plugins/voice/mcp/vocabulary/mcp/launch.sh`, which:

1. Stops with a message on stderr when `node` is missing, when its version is older than 24.22.1, or when it does not strip TypeScript types by default. The message names the version found and the version required, and every message of the launcher ends with what to do, after `What to do:`. The plugin ships the server as TypeScript, with no `dist/`, and Node.js strips types outside `node_modules`, where the plugin does not live. The launcher cannot choose a Node.js: it runs the first `node` on the `PATH` of the app that started it, as `docs/adr/0020-require-node-24-22-1-for-the-vocabulary-server.md` decides.
2. Runs `npm ci --omit=dev --ignore-scripts` inside the folder of the `voice` plugin, which in the `core` is `plugins/voice/`, when `node_modules/.vocabulary-installed` is missing. The launcher writes that file only after npm ci finishes, so a `node_modules` left half-installed gets installed again. That happens once per plugin version, on the first start, and needs npm and the registry. When the host starts the server twice at once, only one launcher installs, under the lock `.vocabulary-install.lock` in the plugin folder, and the others wait for it and say so on stderr. The launcher that creates the file `claim` in the lock folder is the one that installs, because the `mkdir` of Ubuntu 26.04 can answer success to two launchers at once. The lock also holds the process number of its launcher: a lock whose launcher died is taken over at once, and one whose launcher is alive is respected for as long as the install takes. A launcher that gets INT or TERM during the install stops npm, frees the lock, and exits without starting the server. `prepare` is skipped because it compiles with the development dependencies.
3. Runs `mcp/vocabulary/mcp/index.ts` of that folder.

The `voice` plugin declares the same server, which Claude Code shows as `plugin:voice:vocabulary`. Until 2.0 the `core` declares it too, so a project with both enabled has it twice: disable one of them in `/mcp`. From 2.0 on, only `voice` starts it.

The glossary is `.agents/glossary/` of the project that is open: the plugin passes `HARNESS_ROOT=${CLAUDE_PROJECT_DIR}`. To read another directory, such as a glossary you keep for every project, set `HARNESS_GLOSSARY_DIR` in the environment Claude Code starts with, for example in the `env` of `~/.claude/settings.json`. The plugin reads it with an empty default, so it needs no edit.

```json
{ "env": { "HARNESS_GLOSSARY_DIR": "/path/to/glossary" } }
```

A project of a business that keeps its glossary in another repository, the business harness, sets the same key in its own `.claude/settings.local.json`, with the absolute path of that `.agents/glossary/`. Use the project file, not the user one, on a machine that works for more than one business: the user file would give every project the glossary of one of them. The path belongs to one machine, so keep that file out of git. Writes go to that folder, so commit them in the harness repository. Restart the session after the change. Check: `lookup_term` returns a term of that glossary.

The server does not look for the business harness by itself. When the folder it reads is missing, its error names the folder and this variable.

When the server cannot start, the `core` skills still load. The cause can be a Node.js older than 24.22.1 on the `PATH`, no npm, no network on the first start, or a `node_modules` that an older launcher left half-installed, as `TROUBLESHOOTING.md` describes. Claude Code lists `plugin:core:vocabulary` as failed in `/mcp`, and the launcher says why on stderr. Use the steps from [Install the package and write the project list](#install-the-package-and-write-the-project-list) on, which do not depend on the plugin.

To make a Node.js 24.22.1 or newer the one the plugin finds, make it the default of your version manager and start the app again, because an app keeps the `PATH` it was opened with. With `nvm`:

```sh
nvm install 24.22.1
nvm alias default 24.22.1
```

Quit and reopen the app, then check that `/mcp` lists `plugin:core:vocabulary` as connected. A shell that already ran `nvm use` for another version does not change the `PATH` of an app that is already open.

Do not run two servers named `vocabulary`. A server you configured by hand, in `.mcp.json`, in `~/.claude.json`, or with `claude mcp add`, is a second server next to `plugin:core:vocabulary`, with its own tool names, so the agent sees every tool twice. Pick one:

- Keep the plugin: remove the server you configured, with `claude mcp remove vocabulary --scope user`, `--scope project`, or `--scope local`, whichever `claude mcp list` shows.
- Keep your server, for example one from a clone or from [Install the package and write the project list](#install-the-package-and-write-the-project-list) on: disable `plugin:core:vocabulary` in `/mcp`.

Check: `/mcp` in Claude Code lists `plugin:core:vocabulary` as connected and no other `vocabulary` server. To test the launcher without a host, run `sh plugins/voice/mcp/vocabulary/mcp/launch.sh < /dev/null && echo ok` from the plugin folder: it prints `ok`.

## Install the package and write the project list

Skip this step and the ones after it in Claude Code while the plugin server of [Start the server from the `core` plugin](#start-the-server-from-the-core-plugin) is connected: a second `vocabulary` server duplicates every tool.

```bash
npm install --save-dev github:jimmyandrade/harness
mkdir -p .agents
cp -n node_modules/harness/vocabulary/examples/mcp.json .agents/mcp.json
ln -sfn .agents/mcp.json .mcp.json
```

The list starts `node node_modules/harness/vocabulary/dist/mcp/index.js`. Node.js does not strip TypeScript types under `node_modules`, so a list that starts a `.ts` file of the package fails with `ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING`. Change that path to `node_modules/harness/vocabulary/dist/mcp/index.js`. The `prepare` script of the package writes `dist/` during the install, so do not install with `--ignore-scripts`. npm may list that script as not covered by `allowScripts`. It still runs.

Check: `jq -r '.mcpServers | keys[]' .agents/mcp.json` prints `vocabulary`, `readlink .mcp.json` prints `.agents/mcp.json`, and `node node_modules/harness/vocabulary/dist/mcp/index.js < /dev/null && echo ok` prints `ok`.

## Link Cursor

```bash
mkdir -p .cursor
ln -sfn ../.agents/mcp.json .cursor/mcp.json
```

Commit the link.

Check: `readlink .cursor/mcp.json` prints `../.agents/mcp.json`.

## Link Claude Desktop

On macOS the file is `~/Library/Application Support/Claude/claude_desktop_config.json`. It also stores Claude Desktop preferences.

```bash
ln -sfn "$PWD/.agents/mcp.json" "$HOME/Library/Application Support/Claude/claude_desktop_config.json"
```

On Linux the file is `~/.config/Claude/claude_desktop_config.json`. On Windows it is `%APPDATA%\Claude\claude_desktop_config.json`.

Check: `readlink` on that file prints the path of `.agents/mcp.json`.

## Link Windsurf

On macOS and Linux the file is `~/.codeium/windsurf/mcp_config.json`. On Windows it is `%USERPROFILE%\.codeium\windsurf\mcp_config.json`.

```bash
mkdir -p "$HOME/.codeium/windsurf"
ln -sfn "$PWD/.agents/mcp.json" "$HOME/.codeium/windsurf/mcp_config.json"
```

Check: `readlink` on that file prints the path of `.agents/mcp.json`.

## Link Cline

The VS Code extension on macOS uses `~/Library/Application Support/Code/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json`. The same extension in Cursor uses `Cursor` in place of `Code`. The Cline CLI uses `~/.cline/data/settings/cline_mcp_settings.json`.

```bash
mkdir -p "$HOME/Library/Application Support/Code/User/globalStorage/saoudrizwan.claude-dev/settings"
ln -sfn "$PWD/.agents/mcp.json" "$HOME/Library/Application Support/Code/User/globalStorage/saoudrizwan.claude-dev/settings/cline_mcp_settings.json"
```

On Linux the extension file is under `~/.config/Code/User/globalStorage/saoudrizwan.claude-dev/settings/`. On Windows it is under `%APPDATA%\Code\User\globalStorage\saoudrizwan.claude-dev\settings\`.

Check: `readlink` on that file prints the path of `.agents/mcp.json`.

## Serve the server over HTTP

A host that cannot start a local process, such as an agent in a web app, reaches the server over HTTP. `createVocabularyHttpHandler` of `harness/vocabulary/mcp-http` serves it over the Streamable HTTP transport of the MCP SDK, stateless and with JSON responses. It takes a Web Standard `Request` and returns a `Response`, so a Vercel function is the handler itself:

```ts
// api/vocabulary.ts
import { fileURLToPath } from "node:url"

import { createVocabularyHttpHandler } from "harness/vocabulary/mcp-http"

const handler = createVocabularyHttpHandler(fileURLToPath(new URL("../.agents/glossary", import.meta.url)))

export const POST = handler
export const OPTIONS = handler
```

The function imports the package, so the project depends on it: `npm install --save-dev github:jimmyandrade/harness`, as [Install the package and write the project list](#install-the-package-and-write-the-project-list) does. `harness/vocabulary/mcp-http`, like `harness/vocabulary/mcp` and `harness/vocabulary/types`, resolves to the JavaScript and the type declarations that `prepare` writes in `dist/`, so do not install with `--ignore-scripts`.

Check: `node -e 'import("harness/vocabulary/mcp-http").then(() => console.log("ok"))'` prints `ok`.

Two environment variables of the deployment set what it allows:

- `BEARER_TOKEN`: when set, a request needs `Authorization: Bearer <token>`, and any other gets 401.
- `BLOCK_WRITE_OPERATIONS`: when `true`, the server offers no write tool, such as `write_terms`, in `tools/list`, and refuses a call to one.

Over HTTP, `get_version` does not ask the client to compare versions, as the local server does: the client cannot update the engine that answers.

The transport answers the protocol: the methods it takes, the body and its size limit, and the JSON-RPC errors. The handler adds the CORS headers of `VOCABULARY_CORS`, or the ones passed as `cors`, to every response.

## Confirm in a host

Restart the host and ask it to look up a term of the glossary.

Check: the host lists the `vocabulary` tools `lookup_term`, `lookup_terms`, `exists_in_text`, `classify_text`, `write_terms`, `delete_terms`, `get_version`, `migrate_glossary`, and `init_glossary`.
