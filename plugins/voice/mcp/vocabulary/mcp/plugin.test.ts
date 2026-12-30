import assert from "node:assert/strict"
import { execFileSync, spawn, spawnSync } from "node:child_process"
import { chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs"
import { setTimeout as delay } from "node:timers/promises"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const ROOT = fileURLToPath(new URL("../../../../../", import.meta.url))

type Server = { command: string; args: string[]; env?: Record<string, string> }

function vocabularyServer(): Server {
  const { plugins } = JSON.parse(readFileSync(join(ROOT, ".claude-plugin/marketplace.json"), "utf8")) as { plugins: { name: string; mcpServers?: Record<string, Server> }[] }
  const server = plugins.find(({ name }) => name === "voice")?.mcpServers?.vocabulary
  assert.ok(server, "the voice entry of the marketplace declares the vocabulary server")
  return server
}

test("the voice plugin declares the vocabulary server and the launcher it runs", () => {
  const server = vocabularyServer()
  assert.equal(server.command, "sh")
  assert.deepEqual(server.args, ["${CLAUDE_PLUGIN_ROOT}/mcp/vocabulary/mcp/launch.sh"])
  assert.equal(existsSync(join(ROOT, ".mcp.json")), false, "the server is declared once, in the marketplace")
  assert.ok(statSync(join(ROOT, "plugins/voice/mcp/vocabulary/mcp/launch.sh")).isFile())
})

test("the plugin lets the project and the user pick the glossary", () => {
  const { env } = vocabularyServer()
  assert.equal(env?.HARNESS_ROOT, "${CLAUDE_PROJECT_DIR}")
  assert.equal(env?.HARNESS_GLOSSARY_DIR, "${HARNESS_GLOSSARY_DIR:-}")
})

/**
 * Copies the tracked files, as a plugin install does, so there is no node_modules and no dist/.
 * The launcher installs the runtime dependencies on its first run, so this needs npm and the registry.
 */
test("the launcher starts the server from a clean copy of the repository", { timeout: 300_000 }, async (t) => {
  const copy = mkdtempSync(join(tmpdir(), "harness-plugin-"))
  t.after(() => rmSync(copy, { recursive: true, force: true, maxRetries: 3 }))
  const files = execFileSync("git", ["ls-files", "-z"], { cwd: ROOT, encoding: "utf8" }).split("\0").filter(Boolean)
  for (const file of files) if (existsSync(join(ROOT, file))) cpSync(join(ROOT, file), join(copy, file), { recursive: true })
  const child = spawn("sh", [join(copy, "plugins/voice/mcp/vocabulary/mcp/launch.sh")], { cwd: tmpdir(), stdio: ["pipe", "pipe", "pipe"] })
  let stderr = ""
  child.stderr.on("data", (chunk: Buffer) => (stderr += chunk.toString("utf8")))
  const listed = new Promise<string[]>((resolve, reject) => {
    let buffer = ""
    child.stdout.on("data", (chunk: Buffer) => {
      buffer += chunk.toString("utf8")
      for (const line of buffer.split("\n")) {
        if (line.trim() === "") continue
        const frame = JSON.parse(line) as { id?: number; result?: { tools?: { name: string }[] } }
        if (frame.id === 2) resolve((frame.result?.tools ?? []).map((tool) => tool.name).sort())
      }
    })
    child.on("exit", (code) => reject(new Error(`The launcher exited with ${code}: ${stderr}`)))
  })
  for (const message of [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "test", version: "0" } } },
    { jsonrpc: "2.0", method: "notifications/initialized" },
    { jsonrpc: "2.0", id: 2, method: "tools/list" },
  ]) {
    child.stdin.write(`${JSON.stringify(message)}\n`)
  }
  try {
    assert.deepEqual(await listed, ["audit_glossary", "classify_text", "delete_terms", "exists_in_text", "get_version", "init_glossary", "lookup_term", "lookup_terms", "migrate_glossary", "write_terms"])
  } finally {
    child.kill()
  }
})

/**
 * Copies the launcher into a folder with a stand-in `node` that reports the given version and a stand-in `npm` that logs each call.
 * With `installed`, node_modules already has the marker of a finished install, so a version that passes the check reaches the final `exec node`, which prints "started".
 * With a non-zero `npmExit`, the stand-in npm fails like an install without network.
 */
function launcherCopy(version: string, installed: boolean, npmExit = 0) {
  const dir = mkdtempSync(join(tmpdir(), "harness-launcher-"))
  mkdirSync(join(dir, "mcp/vocabulary/mcp"), { recursive: true })
  mkdirSync(join(dir, "node_modules/zod"), { recursive: true })
  writeFileSync(join(dir, "node_modules/zod/package.json"), "{}\n")
  if (installed) writeFileSync(join(dir, "node_modules/.vocabulary-installed"), "")
  cpSync(join(ROOT, "plugins/voice/mcp/vocabulary/mcp/launch.sh"), join(dir, "mcp/vocabulary/mcp/launch.sh"))
  mkdirSync(join(dir, "bin"))
  const node = [
    "#!/bin/sh",
    'case "$1 $2" in',
    `  "-p process.versions.node") echo ${version} ;;`,
    '  "-p Boolean(process.features.typescript)") echo true ;;',
    "  *) echo started ;;",
    "esac",
    "",
  ].join("\n")
  /**
   * The stand-in npm takes a second, like a real install, so two launchers started together overlap.
   * It logs one line per call, with its pid and the second it started and ended, so a run with two installs shows whether they overlapped.
   */
  const npm = [
    "#!/bin/sh",
    "started=$(date +%s)",
    "sleep 1",
    `echo "pid=$$ started=$started ended=$(date +%s) $*" >> "${join(dir, "npm-calls.log")}"`,
    `exit ${npmExit}`,
    "",
  ].join("\n")
  writeFileSync(join(dir, "bin/node"), node)
  writeFileSync(join(dir, "bin/npm"), npm)
  chmodSync(join(dir, "bin/node"), 0o755)
  chmodSync(join(dir, "bin/npm"), 0o755)
  return dir
}

function launcherEnv(dir: string) {
  return { ...process.env, PATH: `${join(dir, "bin")}:/usr/bin:/bin` }
}

function npmCalls(dir: string) {
  const log = join(dir, "npm-calls.log")
  return existsSync(log) ? readFileSync(log, "utf8").trim().split("\n") : []
}

function launchWithNodeVersion(version: string) {
  const dir = launcherCopy(version, true)
  return spawnSync("sh", [join(dir, "mcp/vocabulary/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir) })
}

for (const version of ["24.22.0", "24.9.9", "23.0.0", "22.18.0"]) {
  test(`the launcher refuses Node.js ${version}, below 24.22.1, and names both versions`, () => {
    const result = launchWithNodeVersion(version)
    assert.notEqual(result.status, 0)
    assert.equal(result.stdout, "", "stdout belongs to the MCP protocol")
    assert.match(result.stderr, new RegExp(`Node\\.js ${version.replaceAll(".", "\\.")} is on PATH`))
    assert.match(result.stderr, /24\.22\.1 or newer is required/)
    assert.match(result.stderr, /vocabulary\/docs\/runbooks\/mcp-hosts\.md/)
    assert.match(result.stderr, /What to do: Make Node\.js 24\.22\.1 or newer the default/)
  })
}

for (const version of ["24.22.1", "24.22.2", "24.23.0", "25.0.0", "100.0.0"]) {
  test(`the launcher accepts Node.js ${version}, from 24.22.1 on, and starts the server`, () => {
    const result = launchWithNodeVersion(version)
    assert.equal(result.status, 0, result.stderr)
    assert.equal(result.stdout.trim(), "started")
  })
}

test("the launcher skips the install when a finished install left its marker", () => {
  const dir = launcherCopy("24.22.1", true)
  const result = spawnSync("sh", [join(dir, "mcp/vocabulary/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir) })
  assert.equal(result.status, 0, result.stderr)
  assert.deepEqual(npmCalls(dir), [])
})

/** A launcher stopped in the middle of an install leaves node_modules/zod/package.json without the rest of the package. */
test("the launcher installs again over a half-installed node_modules", () => {
  const dir = launcherCopy("24.22.1", false)
  const result = spawnSync("sh", [join(dir, "mcp/vocabulary/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir) })
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stdout.trim(), "started")
  assert.equal(npmCalls(dir).length, 1)
  assert.ok(existsSync(join(dir, "node_modules/.vocabulary-installed")))
})

/** A host can start the server twice at once, such as a restart during the first connection or two sessions opening together. */
test("two launchers started together install once and both start the server", async () => {
  const dir = launcherCopy("24.22.1", false)
  const origin = Date.now()
  const run = () =>
    new Promise<{ code: number | null; stdout: string; stderr: string; startedAt: number; exitedAt: number }>((resolve) => {
      const startedAt = Date.now() - origin
      const child = spawn("sh", [join(dir, "mcp/vocabulary/mcp/launch.sh")], { env: launcherEnv(dir) })
      let stdout = ""
      let stderr = ""
      child.stdout.on("data", (chunk: Buffer) => (stdout += chunk.toString("utf8")))
      child.stderr.on("data", (chunk: Buffer) => (stderr += chunk.toString("utf8")))
      child.on("exit", (code) => resolve({ code, stdout, stderr, startedAt, exitedAt: Date.now() - origin }))
    })
  const results = await Promise.all([run(), run()])
  for (const result of results) {
    assert.equal(result.code, 0, result.stderr)
    assert.equal(result.stdout.trim(), "started")
  }
  const calls = npmCalls(dir)
  const state = {
    marker: existsSync(join(dir, "node_modules/.vocabulary-installed")),
    lock: existsSync(join(dir, ".vocabulary-install.lock")),
    launchers: results.map(({ code, startedAt, exitedAt, stderr }) => ({ code, startedAtMs: startedAt, exitedAtMs: exitedAt, stderr })),
  }
  assert.equal(calls.length, 1, `expected one install, got ${calls.length}: ${JSON.stringify(calls)}; state after both exited: ${JSON.stringify(state)}`)
})

/**
 * The mkdir of uutils, which Ubuntu 26.04 ships in versions 0.8.0 and 0.10.0, can answer success to two processes that create the same folder together.
 * This stand-in always does it, so the test does not depend on the moment.
 */
test("launchers install once even when mkdir answers success for a folder that is already there", { timeout: 60_000 }, async () => {
  const dir = launcherCopy("24.22.1", false)
  slowInstall(dir, 1)
  writeFileSync(join(dir, "bin/mkdir"), '#!/bin/sh\n/bin/mkdir "$@" 2>/dev/null || [ -d "$1" ]\n')
  chmodSync(join(dir, "bin/mkdir"), 0o755)
  const launchers = Array.from({ length: 8 }, () => startLauncher(dir))
  const exits = await Promise.all(launchers.map(({ exited }) => exited))
  assert.deepEqual(exits.map(({ code }) => code), Array(8).fill(0))
  assert.equal(installsSince(dir).length, 1)
  assert.equal(existsSync(join(dir, ".vocabulary-install.lock")), false)
})

test("a failed install says what to do, frees the lock, and leaves no marker", () => {
  const dir = launcherCopy("24.22.1", false, 1)
  const result = spawnSync("sh", [join(dir, "mcp/vocabulary/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir) })
  assert.notEqual(result.status, 0)
  assert.equal(result.stdout, "", "stdout belongs to the MCP protocol")
  assert.match(result.stderr, /npm ci failed/)
  assert.match(result.stderr, /What to do: .*remove .*node_modules/)
  assert.match(result.stderr, /TROUBLESHOOTING\.md/)
  assert.equal(existsSync(join(dir, ".vocabulary-install.lock")), false)
  assert.equal(existsSync(join(dir, "node_modules/.vocabulary-installed")), false)
})

/**
 * Makes the stand-in npm take the given seconds and leave `npm-started` when it begins, so a test can act in the middle of an install.
 * With `fastWait`, the `sleep` of the launcher returns almost at once, so hundreds of waits fit in a few seconds.
 */
function slowInstall(dir: string, seconds: number, fastWait = false) {
  const npm = ["#!/bin/sh", `: > "${join(dir, "npm-started")}"`, `/bin/sleep ${seconds}`, `echo "pid=$$ $*" >> "${join(dir, "npm-calls.log")}"`, ""].join("\n")
  writeFileSync(join(dir, "bin/npm"), npm)
  if (!fastWait) return
  writeFileSync(join(dir, "bin/sleep"), "#!/bin/sh\nexec /bin/sleep 0.01\n")
  chmodSync(join(dir, "bin/sleep"), 0o755)
}

function startLauncher(dir: string) {
  const child = spawn("sh", [join(dir, "mcp/vocabulary/mcp/launch.sh")], { env: launcherEnv(dir) })
  const output = { stdout: "", stderr: "" }
  child.stdout.on("data", (chunk: Buffer) => (output.stdout += chunk.toString("utf8")))
  child.stderr.on("data", (chunk: Buffer) => (output.stderr += chunk.toString("utf8")))
  const exited = new Promise<{ code: number | null; signal: NodeJS.Signals | null }>((resolve) => child.on("exit", (code, signal) => resolve({ code, signal })))
  return { child, output, exited }
}

async function untilExists(path: string) {
  for (let tries = 0; tries < 500; tries++) {
    if (existsSync(path)) return
    await delay(20)
  }
  assert.fail(`${path} did not appear in 10 seconds`)
}

/** Kills a launcher in the middle of its install, as a host does when it gives up, and returns once its orphaned npm is over. */
async function abandonInstall(dir: string) {
  slowInstall(dir, 1)
  const abandoned = startLauncher(dir)
  await untilExists(join(dir, "npm-started"))
  abandoned.child.kill("SIGKILL")
  await abandoned.exited
  await untilExists(join(dir, "npm-calls.log"))
  assert.ok(existsSync(join(dir, ".vocabulary-install.lock")), "the killed launcher leaves its lock behind")
  writeFileSync(join(dir, "npm-calls.log"), "")
}

function installsSince(dir: string) {
  return npmCalls(dir).filter((line) => line !== "")
}

test("the launcher takes over at once the lock of a launcher that died", { timeout: 60_000 }, async () => {
  const dir = launcherCopy("24.22.1", false)
  await abandonInstall(dir)
  const result = spawnSync("sh", [join(dir, "mcp/vocabulary/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir), timeout: 4_000 })
  assert.equal(result.status, 0, `the launcher did not start in 4 seconds: ${result.stderr}`)
  assert.equal(result.stdout.trim(), "started")
  assert.equal(installsSince(dir).length, 1)
  assert.equal(existsSync(join(dir, ".vocabulary-install.lock")), false)
})

test("launchers that find the same abandoned lock install once", { timeout: 60_000 }, async () => {
  const dir = launcherCopy("24.22.1", false)
  await abandonInstall(dir)
  const launchers = Array.from({ length: 8 }, () => startLauncher(dir))
  const deadline = setTimeout(() => launchers.forEach(({ child }) => child.kill("SIGKILL")), 15_000)
  const exits = await Promise.all(launchers.map(({ exited }) => exited))
  clearTimeout(deadline)
  assert.deepEqual(exits.map(({ code }) => code), Array(8).fill(0))
  assert.equal(installsSince(dir).length, 1)
})

/** The number of a dead process goes to a new one, such as after a restart of the computer. This test process stands in for it. */
test("the launcher takes over a lock whose process number now belongs to another program", { timeout: 60_000 }, async () => {
  const dir = launcherCopy("24.22.1", false)
  mkdirSync(join(dir, ".vocabulary-install.lock"))
  writeFileSync(join(dir, `.vocabulary-install.lock/pid-${process.pid}`), "")
  const result = spawnSync("sh", [join(dir, "mcp/vocabulary/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir), timeout: 4_000 })
  assert.equal(result.status, 0, `the launcher did not start in 4 seconds: ${result.stderr}`)
})

/** Process numbers repeat often in a container. The `exec` keeps the number that the lock was given. */
test("the launcher takes over a lock whose process number is now its own", { timeout: 60_000 }, () => {
  const dir = launcherCopy("24.22.1", false)
  const lock = join(dir, ".vocabulary-install.lock")
  const script = 'mkdir "$1"; : > "$1/pid-$$"; exec sh "$2"'
  const result = spawnSync("sh", ["-c", script, "sh", lock, join(dir, "mcp/vocabulary/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir), timeout: 4_000 })
  assert.equal(result.status, 0, `the launcher did not start in 4 seconds: ${result.stderr}`)
})

/** A launcher killed right after it creates the lock leaves an empty folder. */
test("the launcher takes over a lock without an owner after a few waits", { timeout: 60_000 }, () => {
  const dir = launcherCopy("24.22.1", false)
  mkdirSync(join(dir, ".vocabulary-install.lock"))
  const result = spawnSync("sh", [join(dir, "mcp/vocabulary/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir), timeout: 12_000 })
  assert.equal(result.status, 0, `the launcher did not start in 12 seconds: ${result.stderr}`)
})

/** A launcher killed between its claim and its owner file leaves the claim alone in the folder. */
test("the launcher takes over a claimed lock without an owner after a few waits", { timeout: 60_000 }, () => {
  const dir = launcherCopy("24.22.1", false)
  mkdirSync(join(dir, ".vocabulary-install.lock"))
  writeFileSync(join(dir, ".vocabulary-install.lock/claim"), "")
  const result = spawnSync("sh", [join(dir, "mcp/vocabulary/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir), timeout: 12_000 })
  assert.equal(result.status, 0, `the launcher did not start in 12 seconds: ${result.stderr}`)
  assert.equal(existsSync(join(dir, ".vocabulary-install.lock")), false)
})

test("the launcher waits for a live install past 300 waits and says so on stderr", { timeout: 60_000 }, async () => {
  const dir = launcherCopy("24.22.1", false)
  slowInstall(dir, 12, true)
  const first = startLauncher(dir)
  await untilExists(join(dir, "npm-started"))
  const second = startLauncher(dir)
  const exits = await Promise.all([first.exited, second.exited])
  assert.deepEqual(exits.map(({ code }) => code), [0, 0])
  assert.equal(installsSince(dir).length, 1)
  assert.match(second.output.stderr, /waiting for another start of this server/)
  assert.equal(second.output.stdout.trim(), "started", "stdout belongs to the MCP protocol")
})

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  test(`the launcher stops its install on ${signal}, frees the lock, and does not start the server`, { timeout: 60_000 }, async () => {
    const dir = launcherCopy("24.22.1", false)
    slowInstall(dir, 3)
    const launcher = startLauncher(dir)
    await untilExists(join(dir, "npm-started"))
    launcher.child.kill(signal)
    assert.notEqual((await launcher.exited).code, 0)
    assert.equal(launcher.output.stdout, "")
    assert.equal(existsSync(join(dir, ".vocabulary-install.lock")), false)
    assert.equal(existsSync(join(dir, "node_modules/.vocabulary-installed")), false)
    assert.deepEqual(installsSince(dir), [], "npm was stopped before it finished")
  })
}
