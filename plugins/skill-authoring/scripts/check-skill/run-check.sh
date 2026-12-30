#!/bin/sh
# Run the skill checker for the project in HARNESS_ROOT, or in the working directory,
# then check that .agents/skills/README.md and each plugins/<plugin>/README.md match the skill graph, that the plugin manifests agree,
# that every pin of the core names the same tag, that every model in .agents/assets/templates and in each plugin is valid,
# and that no versioned Markdown document keeps a file tree.
# The virtual environment lives in this harness, so a project does not need its own.
set -eu
# The root of the core repository. The project the script checks is in HARNESS_ROOT.
CORE_ROOT="$(CDPATH= cd -- "$(dirname "$0")/../../../.." && pwd)"
# In the plugin cache, the core sits beside this plugin, as core/<version>, and brings the same script.
if [ ! -d "$CORE_ROOT/scripts/project-parameters" ]; then
  installed="$(ls -d "$CORE_ROOT"/core/*/plugins/skill-authoring/scripts/check-skill/run-check.sh 2>/dev/null | sort -V | tail -n 1)"
  if [ -z "$installed" ]; then
    echo "core harness not found: install the core plugin next to this one" >&2
    exit 2
  fi
  exec "$installed" "$@"
fi
SCRIPT="$CORE_ROOT/plugins/skill-authoring/scripts/check-skill"
GRAPH="$CORE_ROOT/plugins/skill-authoring/scripts/skill-graph/skill-graph.py"
MANIFESTS="$CORE_ROOT/scripts/plugin-manifests/plugin-manifests.py"
PINS="$CORE_ROOT/scripts/core-pins/core-pins.py"
MODELS="$CORE_ROOT/scripts/check-models/check-models.py"
FILE_TREE="$CORE_ROOT/scripts/check-file-tree/check-file-tree.py"
VENV="${HARNESS_VENV:-$CORE_ROOT/.venv}"
if [ -n "${HARNESS_ROOT:-}" ]; then
  cd "$HARNESS_ROOT"
fi

if [ ! -x "$VENV/bin/python" ]; then
  python3 -m venv "$VENV"
fi
if ! "$VENV/bin/python" -c "import tiktoken" >/dev/null 2>&1; then
  "$VENV/bin/pip" install -q -r "$SCRIPT/requirements.txt"
fi

# The project instructions file, also named in the project-parameters module.
INSTRUCTIONS=AGENTS.md
status=0
only_skills=1
count=$#
for arg in "$@"; do
  case "$arg" in
    # The model check below reads every model, so a model is not passed to the skill checker.
    .agents/assets/templates/*.md|plugins/*/assets/templates/*.md) ;;
    */SKILL.md|"$INSTRUCTIONS"|*/"$INSTRUCTIONS") set -- "$@" "$arg" ;;
    *) only_skills=0 ;;
  esac
done
shift "$count"
if [ "$count" -gt 0 ] && [ "$#" -eq 0 ] && [ "$only_skills" -eq 1 ]; then
  : # Only models changed.
elif [ "$only_skills" -eq 1 ]; then
  "$VENV/bin/python" "$SCRIPT/check-skill.py" "$@" || status=1
else
  "$VENV/bin/python" "$SCRIPT/check-skill.py" || status=1
fi
"$VENV/bin/python" "$GRAPH" --check || status=1
"$VENV/bin/python" "$MANIFESTS" || status=1
"$VENV/bin/python" "$PINS" || status=1
"$VENV/bin/python" "$MODELS" || status=1
"$VENV/bin/python" "$FILE_TREE" || status=1
exit "$status"
