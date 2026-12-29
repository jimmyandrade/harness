#!/bin/sh
# Write the skill graphs for the project in HARNESS_ROOT, or in the working directory:
# .agents/skills/README.md, when the project has that folder, and plugins/<plugin>/README.md for each plugin with skills.
# With --check, exit 1 naming the first README that is out of date.
set -eu
CORE="$(CDPATH= cd -- "$(dirname "$0")/../../.." && pwd)"
VENV="${HARNESS_VENV:-$CORE/.venv}"
if [ -n "${HARNESS_ROOT:-}" ]; then
  cd "$HARNESS_ROOT"
fi
if [ ! -x "$VENV/bin/python" ]; then
  python3 -m venv "$VENV"
fi
if ! "$VENV/bin/python" -c "import yaml" >/dev/null 2>&1; then
  "$VENV/bin/pip" install -q -r "$CORE/.agents/scripts/check-skill/requirements.txt"
fi
exec "$VENV/bin/python" "$CORE/.agents/scripts/skill-graph/skill-graph.py" "$@"
