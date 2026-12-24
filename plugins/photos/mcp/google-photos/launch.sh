#!/bin/sh
# Start the Google Photos MCP server from an installed `photos` plugin.
# The plugin ships the server as TypeScript and has no node_modules, so this script
# installs the runtime dependencies once per plugin version, inside that version,
# and runs the server with the type stripping of Node.js.
# It writes only to stderr: stdout belongs to the MCP protocol.
set -eu

# pwd -P resolves symlinks: npm misreads the lockfile under a symlinked path.
ROOT="$(CDPATH= cd -- "$(dirname "$0")/../.." && pwd -P)"

# Every failure says what happened and what to do next, for the person and for the agent that reads stderr.
fail() {
  echo "google-photos: $1 What to do: $2 The photos plugin skills still work without this server." >&2
  exit 1
}

# The launcher cannot pick a Node.js: it runs the first `node` on the PATH of the app that started it.
REQUIRED="24.22.1"
NODE_FIX="Make Node.js $REQUIRED or newer the default of your version manager, then quit and reopen the app, which keeps the PATH it was opened with."

command -v node >/dev/null 2>&1 || fail "Node.js is not on PATH." "$NODE_FIX"

FOUND="$(node -p 'process.versions.node' 2>/dev/null || true)"
version_at_least() {
  # Compares major, minor, and patch as integers; a pre-release suffix is ignored.
  [ -n "$1" ] || return 1
  old_ifs="$IFS"
  IFS=.
  # shellcheck disable=SC2086
  set -- $1 $2
  IFS="$old_ifs"
  [ "$#" -eq 6 ] || return 1
  for part in "$1" "$2" "$3" "$4" "$5" "$6"; do
    case "$part" in '' | *[!0-9]*) return 1 ;; esac
  done
  [ "$1" -gt "$4" ] && return 0
  [ "$1" -lt "$4" ] && return 1
  [ "$2" -gt "$5" ] && return 0
  [ "$2" -lt "$5" ] && return 1
  [ "$3" -ge "$6" ]
}
version_at_least "${FOUND%%[-+]*}" "$REQUIRED" ||
  fail "Node.js ${FOUND:-of unknown version} is on PATH, and Node.js $REQUIRED or newer is required." "$NODE_FIX"
[ "$(node -p 'Boolean(process.features.typescript)' 2>/dev/null)" = "true" ] ||
  fail "Node.js $FOUND does not strip TypeScript types by default." "$NODE_FIX"

# The marker is written only after npm ci finishes. A file of a package proves nothing:
# a launcher stopped in the middle of an install leaves half of node_modules behind.
MARKER="$ROOT/node_modules/.photos-installed"
# A host can start the server twice at once, and two npm ci in the same folder break each other.
# mkdir is atomic, so only one launcher installs; the others wait for its marker.
LOCK="$ROOT/.photos-install.lock"
if [ ! -f "$MARKER" ]; then
  command -v npm >/dev/null 2>&1 || fail "npm is not on PATH, and the dependencies are not installed." "Install npm with Node.js, or put it on the PATH of the app, then quit and reopen the app."
  free_lock() {
    rm -f "$LOCK/pid"
    rmdir "$LOCK" 2>/dev/null || true
  }
  held=0
  waited=0
  while :; do
    if mkdir "$LOCK" 2>/dev/null; then
      held=1
      trap free_lock EXIT
      trap 'free_lock; exit 1' INT TERM
      echo "$$" >"$LOCK/pid"
      break
    fi
    [ -f "$MARKER" ] && break
    # The lock names its launcher. A launcher that is gone left it behind: take it over.
    # The number arrives right after the folder, so a lock without one gets a few seconds.
    owner="$(cat "$LOCK/pid" 2>/dev/null || true)"
    if [ -n "$owner" ] || [ "$waited" -ge 5 ]; then
      if [ -z "$owner" ] || ! ps -p "$owner" >/dev/null 2>&1; then
        free_lock
        waited=0
        continue
      fi
    fi
    [ "$waited" -ne 1 ] || echo "google-photos: waiting for another start of this server to finish installing." >&2
    sleep 1
    waited=$((waited + 1))
  done
  if [ "$held" -eq 1 ]; then
    if [ ! -f "$MARKER" ]; then
      # --ignore-scripts keeps a dependency from running code during the install.
      (cd "$ROOT" && npm ci --omit=dev --ignore-scripts --no-audit --no-fund --loglevel=error >&2) ||
        fail "npm ci failed in $ROOT; the npm error is above." "Check the network and the npm registry, remove $ROOT/node_modules, and start the server again, such as by reconnecting plugin:photos:google-photos in /mcp."
      : >"$MARKER"
    fi
    free_lock
    trap - EXIT INT TERM
  fi
fi

exec node "$ROOT/mcp/google-photos/server.ts" "$@"
