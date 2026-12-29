---
locale: en
---

# Load the skills in Claude Code

Claude Code reads project skills only from `.claude/skills`, and follows symbolic links. The shared skills come from plugins, named `<plugin>:<skill>`. The `core` plugin has the rules of every answer and no skill. The repository can enable the plugin, but each machine installs it once. Run this runbook from the root of the project.

Read `Forma do harness`, `Papel do repositório atual`, and `Instalação do harness`. `INSTALL.md` has the table. Stop when the install is `global` or `Harness no repositório atual` is `não`: this repository does not receive a project install, and `não` does not mean the install is global. When the form is `repositório próprio` and the role is `projeto`, the install is `global`. When the form is `repositório existente`, continue and install the core in this repository. When the form is `próprio e repositórios` and the role is `projeto`, continue and install the business harness as well as the core. When the form, the role, or the install is absent, ask once and stop. Do not create the files below.

Each step ends with a check.

## Link the project skills

Skip this step when the project has no skills of its own.

```bash
mkdir -p .claude
ln -s ../.agents/skills .claude/skills
```

Commit the link.

Check: `ls .claude/skills/` lists the skills of the project.

## Enable the plugin in the repository

`.claude/settings.json` names the marketplace and enables `core`. A business harness already has it from [Copy the example files and the instructions template](business-repository.md#copy-the-example-files-and-the-instructions-template), pointing at its own marketplace. A project that only uses the core copies the example that points at this repository.

```bash
TAG="$(gh release view --repo jimmyandrade/harness --json tagName --jq .tagName)"
cp -Rn node_modules/harness/examples/project/. .
perl -pi -e "s/vX\.Y\.Z/$TAG/g" .claude/settings.json
```

Check: `jq '.enabledPlugins' .claude/settings.json` shows `core@<marketplace>` as `true`.

## Install the plugin for the project

Run this once per machine, from the root of each project that enables the plugin. Install it with `--scope project`: a user install enables the plugin in every project, including one that already gets its skills through a link, where each skill then shows twice. In the desktop app, typing `/plugin` opens the plugin screen and does not take arguments, so use the terminal.

Find the `claude` command. When it is not on `PATH`, macOS has the copy bundled with the desktop app.

```bash
CLAUDE="$(command -v claude || find "$HOME/Library/Application Support/Claude/claude-code" -path '*/MacOS/claude' -type f | sort -V | tail -1)"
```

Read the marketplace from `.claude/settings.json`, add it, and install the plugin.

```bash
MARKETPLACE="$(jq -r '.extraKnownMarketplaces | keys | first' .claude/settings.json)"
REPO="$(jq -r --arg m "$MARKETPLACE" '.extraKnownMarketplaces[$m].source.repo' .claude/settings.json)"
"$CLAUDE" plugin marketplace add "$REPO"
"$CLAUDE" plugin install "core@$MARKETPLACE" --scope project
```

Each area plugin that the project uses is installed the same way, such as `engineering` in a project that writes code. A business marketplace lists it first, as [Move to 2.0](migrate-to-2.md#list-the-plugins-in-a-business-marketplace) shows.

```bash
"$CLAUDE" plugin install "engineering@$MARKETPLACE" --scope project
```

Check: each install prints `Successfully installed plugin: <plugin>@<marketplace> (scope: project)`. When `.claude/settings.json` only changes in formatting, discard that change.

## Confirm in a new session

Open a new Claude Code session in the project. Sessions opened before the install do not see the plugin.

Check: typing `/engineering:`, or the name of another installed plugin, lists its skills, and typing the start of a project skill lists it with `(project)`.

## Do not

- Do not copy the skills of a plugin into `.claude/skills`. The plugin already brings them, and a copy goes stale.
