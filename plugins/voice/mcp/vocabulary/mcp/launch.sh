#!/bin/sh
# Start the vocabulary MCP server from an installed `voice` plugin, or from the `core`, which has this folder too.
# The plugin ships the server as TypeScript and has no node_modules, so this script
# installs the runtime dependencies once per plugin version, inside that version,
# and runs the server with the type stripping of Node.js.
# It writes only to stderr: stdout belongs to the MCP protocol.
set -eu

# pwd -P resolves symlinks: npm misreads the lockfile under a symlinked path.
ROOT="$(CDPATH= cd -- "$(dirname "$0")/../../.." && pwd -P)"

# Every failure says what happened and what to do next, for the person and for the agent that reads stderr.
fail() {
  echo "vocabulary: $1 What to do: $2 The skills still work without this server; https://github.com/jimmyandrade/harness/blob/main/vocabulary/docs/runbooks/mcp-hosts.md explains the fallback." >&2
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
MARKER="$ROOT/node_modules/.vocabulary-installed"
# A host can start the server twice at once, and two npm ci in the same folder break each other.
# Only the launcher that creates the claim file in the lock folder installs; the others wait for its marker.
# mkdir alone does not decide it: in uutils 0.8.0 and 0.10.0, which Ubuntu 26.04 ships, two mkdir of the same
# folder can both answer success. The noclobber of the shell creates the file with O_EXCL, so one creation wins.
# The launcher that holds the lock leaves another empty file in it, pid-<its process number>.
LOCK="$ROOT/.vocabulary-install.lock"
held=0
npm_pid=

take_lock() {
  mkdir "$LOCK" 2>/dev/null || return 1
  (set -C && : >"$LOCK/claim") 2>/dev/null || return 1
  touch "$LOCK/pid-$$" 2>/dev/null
}

free_lock() {
  [ "$held" -eq 1 ] || return 0
  held=0
  rm -f "$LOCK/pid-$$" "$LOCK/claim"
  rmdir "$LOCK" 2>/dev/null || true
}

# Stops npm too: an npm that outlives its launcher would write under the install of the next one.
stop() {
  trap - INT TERM
  if [ -n "$npm_pid" ]; then
    kill "$npm_pid" 2>/dev/null || true
    wait "$npm_pid" 2>/dev/null || true
  fi
  exit "$1"
}

lock_owner() {
  for entry in "$LOCK"/pid-*; do
    if [ -e "$entry" ]; then echo "${entry##*/pid-}"; fi
  done
}

# The number of a dead launcher can belong to another program by now, so the command counts too.
# A ps that cannot show the command leaves the answer to the process number.
is_live_launcher() {
  kill -0 "$1" 2>/dev/null || ps -p "$1" >/dev/null 2>&1 || return 1
  case "$(ps -ww -p "$1" -o args= 2>/dev/null || true)" in
    '' | *launch.sh*) return 0 ;;
  esac
  return 1
}

if [ ! -f "$MARKER" ]; then
  command -v npm >/dev/null 2>&1 || fail "npm is not on PATH, and the dependencies are not installed." "Install npm with Node.js, or put it on the PATH of the app, then quit and reopen the app."
  trap free_lock EXIT
  trap 'stop 130' INT
  trap 'stop 143' TERM
  warned=0
  ownerless=0
  while [ ! -f "$MARKER" ]; do
    if take_lock; then
      held=1
      break
    fi
    owner="$(lock_owner)"
    if [ -z "$owner" ]; then
      # The owner file arrives right after the claim. A lock that stays without one
      # belongs to a launcher that died in between; rmdir only removes an empty folder.
      ownerless=$((ownerless + 1))
      if [ "$ownerless" -gt 5 ]; then
        rm -f "$LOCK/claim"
        rmdir "$LOCK" 2>/dev/null || true
        ownerless=0
        continue
      fi
    else
      ownerless=0
      # A dead launcher had the number this one has now.
      if [ "$owner" = "$$" ]; then
        held=1
        break
      fi
      if ! is_live_launcher "$owner"; then
        # Of all the launchers that see the dead owner, the rename succeeds for one, and that one takes the lock.
        # rm does not work here: on APFS, several processes can succeed in removing the same file.
        if mv "$LOCK/pid-$owner" "$LOCK/pid-$$" 2>/dev/null; then
          held=1
          break
        fi
        continue
      fi
      if [ "$warned" -eq 0 ]; then
        echo "vocabulary: waiting for another start of this server, process $owner, to finish installing the dependencies." >&2
        warned=1
      fi
    fi
    sleep 1
  done
  if [ "$held" -eq 1 ] && [ ! -f "$MARKER" ]; then
    # --ignore-scripts skips prepare, which needs the development dependencies to compile.
    # npm runs in the background because sh handles a signal at once during wait, but only after a foreground command ends.
    (cd "$ROOT" && exec npm ci --omit=dev --ignore-scripts --no-audit --no-fund --loglevel=error) >&2 &
    npm_pid=$!
    wait "$npm_pid" ||
      fail "npm ci failed in $ROOT; the npm error is above." "Check the network and the npm registry, remove $ROOT/node_modules, and start the server again, such as by reconnecting the vocabulary server in /mcp. TROUBLESHOOTING.md, in the case of the vocabulary server and ERR_MODULE_NOT_FOUND, has the steps."
    npm_pid=
    : >"$MARKER"
  fi
  free_lock
  trap - EXIT INT TERM
fi

exec node "$ROOT/mcp/vocabulary/mcp/index.ts" "$@"
