---
locale: en
---

# Troubleshooting

Failure diagnosis belongs here. A usage tip belongs in `INSTALL.md`. CI and actions belong in `CONTRIBUTING.md`.

## The checker asks for tiktoken

The message names `plugins/skill-authoring/scripts/check-skill/requirements.txt`.

1. Run `plugins/skill-authoring/scripts/check-skill/run-check.sh` from the project root.
2. The script creates `.venv` inside this harness when it is missing and installs the dependency. `HARNESS_VENV` points it at another directory.
3. Run it again. Exit code 0 closes the case.

## The folder icon hook cannot import yaml

The Lefthook `skill-folder-icon` command fails on checkout or commit with `ModuleNotFoundError: No module named 'yaml'`, raised from `project-parameters.py`.

1. The hook ran `set-folder-icon.py` with the system `python3`, which has no PyYAML. In a business harness, `lefthook.yml` still calls `python3 node_modules/harness/scripts/skill-folder-icon/set-folder-icon.py`.
2. Update the harness dependency, then replace that command, under `pre-commit` and `post-checkout`, with `node_modules/harness/scripts/skill-folder-icon/run-folder-icon.sh`, as in `examples/business-harness/lefthook.yml`. The script uses the virtual environment of the checker and installs PyYAML in it when it is missing. `HARNESS_VENV` points it at another directory.
3. When the message is `skill folder symbol is missing` instead, `node_modules/harness` is older than the version `package.json` pins, and reads a configuration file that no longer exists. Run `npm ci`.
4. Run `npx lefthook run post-checkout`. Exit code 0 closes the case.

## A test fails right after a dependency update

A hook test fails on code that is correct, after a pull request that moved a dependency in `package-lock.json` was merged or checked out. The installed version of that package, in `node_modules/<package>/package.json`, is older than the one in the lockfile.

1. Run `npm ci` and run the test again. A pass confirms the install was older than the lockfile.
2. To stop it from happening again, call `reinstall-dependencies` from `post-checkout` and `post-merge`, as in `examples/business-harness/lefthook.yml`. It runs `npm ci` whenever the lockfile changed.
3. In a worktree whose `node_modules` links to the main clone, the script skips: run `npm ci` in the main clone.

## The checker or the sync reads the wrong project

The message names a skill, a config key, or a mapping that belongs to another repository.

1. A script reads the project in `HARNESS_ROOT`, or the working directory when it is unset.
2. Run it from the project root, or set `HARNESS_ROOT` to that root.

## A setting is missing or invalid

The message is `"<key>" is missing from metadata.parameters of AGENTS.md`, or a finding on `AGENTS.md` such as `"<key>" is not a parameter of any skill nor a script setting`.

1. A missing setting is absent from the project and from the core. Update the harness dependency or the action tag, or add the key under `metadata.parameters.Global` in the frontmatter of the project `AGENTS.md`.
2. An unknown key is usually misspelled. Copy the key from the skill's `Parâmetros de configuração` block, or from the core `AGENTS.md` for a script setting.

## The default branch is not `main`

`gh repo view --json defaultBranchRef` names a work branch, such as `chore/install-core-harness`, and the repository has no `main`. Pull requests target that branch, and the Notion sync publishes from it.

1. GitHub made the first branch pushed to the empty repository its default branch. [Create `main` first](docs/runbooks/business-repository.md#create-main-first), in the business repository runbook, now prevents it.
2. Create `main` at the head of that branch: `gh api --method POST repos/<owner>/<repo>/git/refs -f ref=refs/heads/main -f sha=<head of the branch>`.
3. Make `main` the default branch in Settings, General, or with `gh api --method PATCH repos/<owner>/<repo> -f default_branch=main`.
4. Move each open pull request to `main` with `gh pr edit <number> --base main`, before deleting the old branch: deleting the base of a pull request closes it.
5. Delete the old branch once `gh api repos/<owner>/<repo>/compare/main...<old branch>` shows it 0 commits ahead.
6. In each local copy, run `git fetch --prune origin`, `git remote set-head origin -a`, and `git switch main`.
7. `gh repo view --json defaultBranchRef --jq .defaultBranchRef.name` prints `main`, and `gh pr list --json baseRefName` lists no other base. That closes the case.

## The plugin manifests disagree

The checker prints a line that starts with `.cursor-plugin/plugin.json` or `.claude-plugin/marketplace.json`.

1. `.claude-plugin/` is the source of truth. A line on `.cursor-plugin/plugin.json` names the field and both values. Copy the value from `.claude-plugin/plugin.json`.
2. A line that names a plugin `source` Codex skips is usually the `core` entry of a marketplace copied before Codex support. Replace it with the `core` entry of `examples/business-harness/.claude-plugin/marketplace.json`, with `vX.Y.Z` replaced by the tag the other pins use.
3. Run `run-check.sh` again. Exit code 0 closes the case.

## The Renovate `core harness` pull request fails the check

In a business harness, the `check` job of a `core harness` pull request opened by Renovate fails, while `main` passed with the previous release. Renovate does not merge it by itself while the check fails.

1. Renovate only moves the pins: the workflows, `package.json`, `package-lock.json`, and `.claude-plugin/marketplace.json`. The workflow runs the checker of the new release, so a release that adds a rule fails on a file the rule now refuses, until that file changes too. The message names the file and the rule.
2. Read `CHANGELOG.md` of this repository from the pinned release up to the new one. A breaking change or a feature that changes a file the runbooks copy names what the business harness needs. Compare its files with `examples/business-harness/` at the new tag.
3. Commit the fix on the Renovate branch, or open a pull request from a `chore/` branch with the same pins and the fix. With the second, merge it and leave the Renovate pull request open: Renovate closes it on its next run, because the pins already match.
4. A failure after the fix is a single transition. Later Renovate pull requests only move the tags, and pass while no rule changes again. For example, the release that publishes the plugin to Codex refuses a `github` plugin source; once the `core` entry uses a `url` source, Renovate moves its `ref` with the second regex of `default.json`, as in "The plugin manifests disagree".
5. Run `run-check.sh` on the branch. Exit code 0, and a passing `check` job, close the case.

## Renovate opens no pull request after a release

The release exists, but the Dependency Dashboard of a business harness still lists the previous tag under the detected dependencies, after a run.

1. Renovate caches the list of tags for a while. A run in the first minutes after a release can miss the new tag.
2. Check the box at the end of the Dependency Dashboard issue to ask for another run, later. [Run it once](docs/runbooks/renovate.md#run-it-once), in the Renovate runbook, covers a run from the Mend portal.
3. To move the pins now, open the pull request by hand from a `chore/` branch, as [The Renovate `core harness` pull request fails the check](#the-renovate-core-harness-pull-request-fails-the-check) describes.
4. The dashboard listing the new tag, or a `core harness` pull request, closes the case.

## npm refuses a pin of the core with EALLOWGIT

Moving a pin by hand, `npm install -D "harness@github:jimmyandrade/harness#vX.Y.Z"` stops with `npm error code EALLOWGIT` and `Refusing to fetch`.

1. `allow-git` is `root`: npm 11.17 uses that value by default, and `~/.npmrc` can set it too. `npm config get allow-git` prints it. With that value, npm refuses to resolve a new git dependency, even one listed in `package.json`.
2. Allow it for that one command: `npm install -D "harness@github:jimmyandrade/harness#vX.Y.Z" --allow-git=all`. The setting in `~/.npmrc` stays as it is.
3. `npm ci` installs from `package-lock.json` and does not need the flag. With npm 11.17 or later and `allow-scripts` set in `~/.npmrc`, it can stop with `EALLOWSCRIPTS` instead: see the next section. Renovate does not read `~/.npmrc` and needs neither.
4. `package.json` and `package-lock.json` naming the new tag, and `run-check.sh` exiting 0, close the case.

## npm lists the core install script as not reviewed

`npm install` or `npm ci` in a business harness ends with `npm warn allow-scripts   harness@X.Y.Z (prepare: npm run build)` and `Run npm approve-scripts --allow-scripts-pending to review`.

1. The core is a git dependency, and its `prepare` script builds the vocabulary in `node_modules/harness/vocabulary/dist`. From npm 11.17, `allowScripts` in the project `package.json` records which dependencies may run install scripts. In that release a script missing from it still runs, and npm only warns. A later release will block it, and the vocabulary will be left without `dist`.
2. Approve it once, by name and without a version, in the project folder: `npm approve-scripts --no-allow-scripts-pin harness`. npm writes `"allowScripts": { "github:jimmyandrade/harness": true }` in `package.json`. The entry names the source and holds for every tag, so the next `core harness` pull request of Renovate needs no new approval. A pinned entry, the default of `npm approve-scripts`, would have to be approved again on every pin move.
3. Commit `package.json`.
4. `npm approve-scripts --allow-scripts-pending` printing `No packages with unreviewed install scripts.`, and `npm ci` with no `allow-scripts` warning, close the case.

## npm warns EBADENGINE for the core

An install of a project that depends on the core, often a build on a host such as Vercel, prints `npm warn EBADENGINE Unsupported engine`, with `package: 'harness@X.Y.Z'`, `required: { node: '>=24.22.1' }`, and an older `current` version, such as Node.js 22.

1. `engines.node` of the core asks for Node.js 24.22.1 or newer, because the vocabulary MCP server needs it. npm only warns: the install and the build go on, unless `engine-strict` is set.
2. In a project where the core is only a development dependency, such as a website that its agents work on, the warning does not break the build, and the vocabulary server does not run there. It still means the host builds on a Node.js version that the core does not support.
3. Set the Node.js version of the project to 24: `"engines": { "node": "24.x" }` in `package.json`, and the same field in the root package of `package-lock.json`. Vercel and most hosts read it, and it also sets the Node.js version that the functions run on, so check the preview build before merging.
4. A build with no `EBADENGINE` line closes the case.

## npm stops a git dependency with EALLOWSCRIPTS

`npm ci` or `npm install` in a business harness stops with `npm error code EALLOWSCRIPTS` and `--allow-scripts is not allowed in project-scoped installs`, printed twice, once by a second npm process. `node_modules` is left empty.

1. The core is a git dependency. To prepare one, npm runs a second `npm install` in the cloned folder and passes its own settings down as environment variables. From npm 11.17, a project install refuses `allow-scripts` given on the command line, and the second npm reads the setting it inherited from `~/.npmrc` as if it came from the command line. `npm -v` prints the version, and `npm config get allow-scripts` prints the setting.
2. Run the install ignoring the user configuration for that one command, in the project folder: `npm_config_userconfig=/dev/null npm ci`. To move a pin, add both: `npm_config_userconfig=/dev/null npm install -D "harness@github:jimmyandrade/harness#vX.Y.Z" --allow-git=all`. Ignoring `~/.npmrc` does not lift `allow-git`, because `root` is also the npm default. The file stays as it is.
3. Without `~/.npmrc`, the command also loses the tokens it holds. Git dependencies over SSH and public packages do not need them; a package from a private registry does.
4. `node_modules/harness` and `node_modules/vocabulary` present, and `run-check.sh` exiting 0, close the case.

## Cursor shows an old core

Customize, or a plugin page named `core` or `harness-core`, lists skills from a commit older than the default branch. Enable Auto Refresh is not on the page. The dashboard lists the repository under Your Marketplaces, with only Remove, and has no Team Marketplaces section.

1. Your Marketplaces is a personal install. It has no Enable Auto Refresh. Cursor keeps the commit from when the repository was added. Removing the repository and adding it again installs that same commit. The steps that do move are in `docs/runbooks/cursor.md`.
2. The account menu in Cursor, and Get Grok Bot in that menu, do not open the dashboard. The dashboard is [cursor.com/dashboard](https://cursor.com/dashboard). Enable Auto Refresh is under Plugins & MCPs, Team Marketplaces, the imported marketplace, Marketplace Settings, Plugin Repository. Team Marketplaces exists on a Teams or Enterprise plan, for an admin. When the account belongs to a team and the page still shows only Your Marketplaces, switch to that team in the dashboard header.
3. On that team marketplace, turn Enable Auto Refresh on. The Cursor GitHub App must be installed on the repository and allowed to read it. Cursor re-indexes at most once every 10 minutes and keeps the latest commit of the default branch. Refresh in Plugin Repository re-indexes once, without the app. Restart Cursor, or focus the window. A Cloud Agent that is already running keeps the version it started with. The import follows the default branch, not the tag in `package.json`.
4. A project that needs the tag in `package.json` keeps the links of [Choose the plugins](docs/runbooks/cursor.md#choose-the-plugins) to [Confirm in Cursor](docs/runbooks/cursor.md#confirm-in-cursor), in the Cursor runbook. Renovate moves that pin, as `docs/runbooks/renovate.md` describes. Remove the personal marketplace so the same skill is not listed twice.
5. Grok Bot does not read those links or this plugin. Connect apps lists apps from the Cursor Marketplace. A skill a Bot saves belongs to that Bot. There is no install of this repository in Grok Bot.
6. Customize listing the skills of the indexed commit, or `ls` of the project link after `npm ci` listing the skills under `node_modules/harness/plugins/<plugin>/skills`, closes the case.

## The Claude app shows an old core

A session in the Claude desktop app lists skills or subagents of a core older than the tag in `package.json`. The Agent tool lists no `core:<name>` subagent, although `claude plugin list`, run in the project, shows `core@<marketplace>` at the new tag and enabled.

1. The app loads the `core` plugin enabled on the claude.ai account, from a copy it syncs under `~/Library/Application Support/Claude/`, in a `rpm/plugin_<id>` folder. That copy takes the place of the `core@<marketplace>` installed in the project, because both are named `core`. Moving the pin and updating the project plugin do not change it.
2. To see which copy a session loaded, load a skill of a plugin and read the `Base directory for this skill` line. The `.claude-plugin/plugin.json` of that plugin folder has the version, and its `agents` field lists the subagents that copy loads.
3. Quit the app and open it again. It syncs the account plugin and gets the new release when the account plugin already has it. When the copy still has the old version, the account plugin has not reached it yet: the new version is published on claude.ai.
4. A session that started before the reopen keeps the subagent list it started with, even after its skill list changes. Open a new session.
5. The subagents load from the files listed in the `agents` field of `.claude-plugin/plugin.json`. That field makes Claude Code ignore a root `agents/` folder, and it takes only `.md` files: `claude plugin validate` refuses a folder with `Invalid string: must end with ".md"`. It lists only the agents of the core. For the others, enable the plugin of the area.
6. A new session listing the `core:<name>` subagents, and a `Base directory for this skill` whose `plugin.json` has the expected version, close the case.

## The vocabulary server closes the connection with ERR_MODULE_NOT_FOUND

`/mcp` lists `plugin:voice:vocabulary` as failed, or `plugin:core:vocabulary` in 1.x, and the session says `CONNECTION_CLOSED` or "Connection closed". The skills of the `voice` plugin work. The server log names a file of a package that is missing, such as `node_modules/zod/index.js`, and an older log of the same start may show `npm error code ENOTEMPTY`.

1. Read the log. Claude Code keeps it in `~/Library/Caches/claude-cli-nodejs/<project folder>/mcp-logs-plugin-voice-vocabulary/`, or `mcp-logs-plugin-core-vocabulary/` in 1.x, one file per start, with the stderr of the launcher. `ERR_MODULE_NOT_FOUND` under the plugin folder, with `node_modules/zod/package.json` still there, is this case. A Node.js or npm message is the case in [Start the server from the `core` plugin](vocabulary/docs/runbooks/mcp-hosts.md#start-the-server-from-the-core-plugin).
2. The cause is two starts at once. The host can start the server twice, such as a restart during the first connection or two sessions opening together, and both launchers ran `npm ci` in the same plugin folder. One removed what the other was writing, and a launcher that checks only `node_modules/zod/package.json` took the leftover file as a finished install, so every later start skipped the install.
3. Find the plugin folder in the log path of the missing file. The Claude desktop app may run a copy synced from a claude.ai organization, under `~/Library/Application Support/Claude/local-agent-mode-sessions/`, instead of the one in `~/.claude/plugins/cache/`.
4. The server installs at the root of the `voice` plugin, or in `plugins/voice/` of the `core` plugin in 1.x. Remove `node_modules` from there, and `.vocabulary-install.lock` if it is there. Both hold only installed dependencies, which the launcher installs again.
5. Start a new session, or reconnect `plugin:voice:vocabulary` in `/mcp`. The first start installs the dependencies again.
6. The current launcher installs under a lock and checks `node_modules/.vocabulary-installed`, which it writes only after npm ci finishes, so it repairs a half-installed folder by itself. `/mcp` listing `plugin:voice:vocabulary` as connected closes the case.

## The vocabulary server answers "No glossary for pt-BR yet" in a project that has one

`/mcp` lists `plugin:voice:vocabulary` as connected, yet every read answers that the language has no glossary, and `.agents/glossary/pt-BR.json` is in the project.

1. The plugin passes `HARNESS_ROOT=${CLAUDE_PROJECT_DIR}`. A host that starts the server before it binds the session to the project can pass a temporary folder, such as one under `~/.claude/spares/`, so the server looked for the glossary there.
2. The server now uses the working folder when `HARNESS_ROOT` has no `.agents/glossary/` and the working folder has one. Update the `core` plugin and start a new session.
3. On an older plugin, set `HARNESS_GLOSSARY_DIR` to the `.agents/glossary` folder of the project, or open the session from the project folder, and reconnect `plugin:voice:vocabulary` in `/mcp`.
