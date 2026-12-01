import assert from "node:assert/strict"
import { execFileSync, spawn, spawnSync } from "node:child_process"
import { chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const ROOT = fileURLToPath(new URL("../../../", import.meta.url))

type Server = { command: string; args: string[]; env?: Record<string, string> }

function vocabularyServer(): Server {
  const plugin = JSON.parse(readFileSync(join(ROOT, ".claude-plugin/plugin.json"), "utf8")) as { mcpServers?: Record<string, Server> }
  const server = plugin.mcpServers?.vocabulary
  assert.ok(server, ".claude-plugin/plugin.json declares the vocabulary server")
  return server
}

test("the core plugin declares the vocabulary server and the launcher it runs", () => {
  const server = vocabularyServer()
  assert.equal(server.command, "sh")
  assert.deepEqual(server.args, ["${CLAUDE_PLUGIN_ROOT}/vocabulary/api/mcp/launch.sh"])
  assert.equal(existsSync(join(ROOT, ".mcp.json")), false, "the server is declared once, in plugin.json")
  assert.ok(statSync(join(ROOT, "vocabulary/api/mcp/launch.sh")).isFile())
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
test("the launcher starts the server from a clean copy of the plugin", { timeout: 300_000 }, async () => {
  const copy = mkdtempSync(join(tmpdir(), "harness-plugin-"))
  const files = execFileSync("git", ["ls-files", "-z"], { cwd: ROOT, encoding: "utf8" }).split("\0").filter(Boolean)
  for (const file of files) if (existsSync(join(ROOT, file))) cpSync(join(ROOT, file), join(copy, file), { recursive: true })
  const child = spawn("sh", [join(copy, "vocabulary/api/mcp/launch.sh")], { cwd: tmpdir(), stdio: ["pipe", "pipe", "pipe"] })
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
  mkdirSync(join(dir, "vocabulary/api/mcp"), { recursive: true })
  mkdirSync(join(dir, "node_modules/zod"), { recursive: true })
  writeFileSync(join(dir, "node_modules/zod/package.json"), "{}\n")
  if (installed) writeFileSync(join(dir, "node_modules/.vocabulary-installed"), "")
  cpSync(join(ROOT, "vocabulary/api/mcp/launch.sh"), join(dir, "vocabulary/api/mcp/launch.sh"))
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
  return spawnSync("sh", [join(dir, "vocabulary/api/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir) })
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
  const result = spawnSync("sh", [join(dir, "vocabulary/api/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir) })
  assert.equal(result.status, 0, result.stderr)
  assert.deepEqual(npmCalls(dir), [])
})

/** A launcher stopped in the middle of an install leaves node_modules/zod/package.json without the rest of the package. */
test("the launcher installs again over a half-installed node_modules", () => {
  const dir = launcherCopy("24.22.1", false)
  const result = spawnSync("sh", [join(dir, "vocabulary/api/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir) })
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
      const child = spawn("sh", [join(dir, "vocabulary/api/mcp/launch.sh")], { env: launcherEnv(dir) })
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

test("a failed install says what to do, frees the lock, and leaves no marker", () => {
  const dir = launcherCopy("24.22.1", false, 1)
  const result = spawnSync("sh", [join(dir, "vocabulary/api/mcp/launch.sh")], { encoding: "utf8", env: launcherEnv(dir) })
  assert.notEqual(result.status, 0)
  assert.equal(result.stdout, "", "stdout belongs to the MCP protocol")
  assert.match(result.stderr, /npm ci failed/)
  assert.match(result.stderr, /What to do: .*remove .*node_modules/)
  assert.match(result.stderr, /TROUBLESHOOTING\.md/)
  assert.equal(existsSync(join(dir, ".vocabulary-install.lock")), false)
  assert.equal(existsSync(join(dir, "node_modules/.vocabulary-installed")), false)
})
