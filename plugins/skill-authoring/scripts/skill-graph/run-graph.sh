#!/bin/sh
# Write the skill graphs for the project in HARNESS_ROOT, or in the working directory:
# .agents/skills/README.md, when the project has that folder, and plugins/<plugin>/README.md for each plugin with skills.
# With --check, exit 1 naming the first README that is out of date.
set -eu
# The root of the core repository. The project the script checks is in HARNESS_ROOT.
CORE_ROOT="$(CDPATH= cd -- "$(dirname "$0")/../../../.." && pwd)"
# In the plugin cache, the core sits beside this plugin, as core/<version>, and brings the same script.
if [ ! -d "$CORE_ROOT/scripts/project-parameters" ]; then
  installed="$(ls -d "$CORE_ROOT"/core/*/plugins/skill-authoring/scripts/skill-graph/run-graph.sh 2>/dev/null | sort -V | tail -n 1)"
  if [ -z "$installed" ]; then
    echo "core harness not found: install the core plugin next to this one" >&2
    exit 2
  fi
  exec "$installed" "$@"
fi
VENV="${HARNESS_VENV:-$CORE_ROOT/.venv}"
if [ -n "${HARNESS_ROOT:-}" ]; then
  cd "$HARNESS_ROOT"
fi
if [ ! -x "$VENV/bin/python" ]; then
  python3 -m venv "$VENV"
fi
if ! "$VENV/bin/python" -c "import yaml" >/dev/null 2>&1; then
  "$VENV/bin/pip" install -q -r "$CORE_ROOT/plugins/skill-authoring/scripts/check-skill/requirements.txt"
fi
exec "$VENV/bin/python" "$CORE_ROOT/plugins/skill-authoring/scripts/skill-graph/skill-graph.py" "$@"
