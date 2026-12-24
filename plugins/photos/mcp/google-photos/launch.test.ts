import assert from "node:assert/strict"
import { spawn, spawnSync } from "node:child_process"
import { chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { basename, join } from "node:path"
import { after, before, describe, it } from "node:test"
import { fileURLToPath } from "node:url"

const PLUGIN = fileURLToPath(new URL("../../", import.meta.url))
const ROOT = join(PLUGIN, "../..")
const LAUNCHER = "mcp/google-photos/launch.sh"
type Package = { dependencies: Record<string, string> }
type Answer = { result?: { tools?: { name: string }[]; content?: { text: string }[] } }
type Entry = { name: string; mcpServers?: Record<string, { command: string; args: string[]; env: Record<string, string> }> }
const json = <T>(path: string): T => JSON.parse(readFileSync(path, "utf8")) as T

describe("the photos plugin", () => {
  const { plugins } = json<{ plugins: Entry[] }>(join(ROOT, ".claude-plugin/marketplace.json"))
  const server = plugins.find(({ name }) => name === "photos")?.mcpServers?.["google-photos"]

  it("starts the server with its launcher", () => {
    assert.deepEqual([server?.command, server?.args], ["sh", [`\${CLAUDE_PLUGIN_ROOT}/${LAUNCHER}`]])
  })

  it("takes only the client id and the folder from the person, and no secret", () => {
    assert.deepEqual(server?.env, { GOOGLE_PHOTOS_CLIENT_ID: "${GOOGLE_PHOTOS_CLIENT_ID:-}", GOOGLE_PHOTOS_FOLDER: "${GOOGLE_PHOTOS_FOLDER:-}" })
  })

  it("is the only plugin that starts the server, so a project without photos does not load it", () => {
    const core = json<{ mcpServers: object }>(join(ROOT, ".claude-plugin/plugin.json"))
    assert.equal("google-photos" in core.mcpServers, false)
  })

  it("uses the versions the core already checks", () => {
    const own = json<Package>(join(PLUGIN, "package.json")).dependencies
    const core = json<Package>(join(ROOT, "package.json")).dependencies
    assert.deepEqual(own, { "@modelcontextprotocol/sdk": core["@modelcontextprotocol/sdk"], zod: core.zod })
  })
})

describe("the server code", () => {
  const folder = join(PLUGIN, "mcp/google-photos")
  const code = readdirSync(folder)
    .filter((name) => /\.(ts|sh)$/.test(name) && !name.endsWith(".test.ts"))
    .map((name) => readFileSync(join(folder, name), "utf8"))
    .join("\n")

  it("listens in one place only, on the loopback address", () => {
    assert.deepEqual(code.match(/\.listen\(.*/g), [".listen(0, LOOPBACK, resolve)"])
  })

  it("never ends a process", () => {
    assert.doesNotMatch(code, /\bkill\b|\blsof\b|pkill/)
  })
})

/** Copies only the plugin folder, as an install does. The first start needs npm and the registry. */
describe("the launcher, from a clean copy of the plugin", () => {
  const copy = join(mkdtempSync(join(tmpdir(), "photos-plugin-")), "photos")
  const project = mkdtempSync(join(tmpdir(), "photos-project-"))
  const answers = new Map<number, Answer>()

  before(async () => {
    cpSync(PLUGIN, copy, { recursive: true, filter: (path) => basename(path) !== "node_modules" })
    writeFileSync(join(project, ".env"), "GOOGLE_PHOTOS_CLIENT_ID=from-env-file\nGOOGLE_PHOTOS_FOLDER=/from-env-file\n")
    const child = spawn("sh", [join(copy, LAUNCHER)], {
      cwd: project,
      env: { ...process.env, GOOGLE_PHOTOS_CLIENT_ID: "", GOOGLE_PHOTOS_FOLDER: "" },
      stdio: ["pipe", "pipe", "pipe"],
    })
    let stderr = ""
    child.stderr.on("data", (chunk: Buffer) => (stderr += chunk.toString("utf8")))
    await new Promise<void>((resolve, reject) => {
      let buffer = ""
      child.stdout.on("data", (chunk: Buffer) => {
        buffer += chunk.toString("utf8")
        const lines = buffer.split("\n")
        buffer = lines.pop() ?? ""
        for (const line of lines) {
          const message = JSON.parse(line) as Answer & { id: number }
          answers.set(message.id, message)
          if (answers.has(2) && answers.has(3)) resolve()
        }
      })
      child.on("exit", (code) => reject(new Error(`The launcher exited with ${code}: ${stderr}`)))
      for (const message of [
        { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "test", version: "0" } } },
        { jsonrpc: "2.0", method: "notifications/initialized" },
        { jsonrpc: "2.0", id: 2, method: "tools/list" },
        { jsonrpc: "2.0", id: 3, method: "tools/call", params: { name: "connection_status", arguments: {} } },
      ]) {
        child.stdin.write(`${JSON.stringify(message)}\n`)
      }
    })
    child.stdin.end()
    child.kill()
  }, { timeout: 300_000 })

  after(() => answers.clear())

  it("ends with the host while a login waits", async () => {
    const child = spawn(process.execPath, ["--input-type=module", "-e", `
      import { stopWithHost } from ${JSON.stringify(join(copy, "mcp/google-photos/server.ts"))}
      import { GoogleLogin } from ${JSON.stringify(join(copy, "mcp/google-photos/login.ts"))}
      const login = new GoogleLogin({ clientId: "client", store: { get: async () => undefined }, open: async () => {} })
      stopWithHost(login)
      process.stdin.resume()
      await login.start()
      console.log("waiting")
    `], { stdio: ["pipe", "pipe", "inherit"], timeout: 10_000 })
    child.stdout.once("data", () => child.stdin.end())
    assert.equal(await new Promise((resolve) => child.on("exit", resolve)), 0)
  })

  it("lists the tools", () => {
    assert.equal(answers.get(2)?.result?.tools?.length, 6)
  })

  it("ignores the .env file of the project", () => {
    const status = JSON.parse(answers.get(3)?.result?.content?.[0]?.text ?? "{}") as { state: string; folder: string }
    assert.deepEqual([status.state, status.folder.includes("from-env-file")], ["not_configured", false])
  })
})

/** A copy of the launcher with a stand-in node and npm, so no test installs anything. */
function launchWith({ version = "24.22.1", npmExit = 0 }: { version?: string; npmExit?: number }) {
  const dir = mkdtempSync(join(tmpdir(), "photos-launcher-"))
  mkdirSync(join(dir, "mcp/google-photos"), { recursive: true })
  mkdirSync(join(dir, "node_modules"))
  mkdirSync(join(dir, "bin"))
  cpSync(join(PLUGIN, LAUNCHER), join(dir, LAUNCHER))
  writeFileSync(join(dir, "bin/node"), `#!/bin/sh\ncase "$2" in process.versions.node) echo ${version} ;; Boolean*) echo true ;; *) echo started ;; esac\n`)
  writeFileSync(join(dir, "bin/npm"), `#!/bin/sh\nexit ${npmExit}\n`)
  for (const name of ["node", "npm"]) chmodSync(join(dir, "bin", name), 0o755)
  return { dir, ...spawnSync("sh", [join(dir, LAUNCHER)], { encoding: "utf8", env: { ...process.env, PATH: `${join(dir, "bin")}:/usr/bin:/bin` } }) }
}

/** The lock that a launcher ended in the middle of an install leaves, with the number of its process. */
function launchWithLock(pid: number) {
  const { dir } = launchWith({ npmExit: 1 })
  writeFileSync(join(dir, "bin/npm"), "#!/bin/sh\nexit 0\n")
  mkdirSync(join(dir, ".photos-install.lock"))
  writeFileSync(join(dir, ".photos-install.lock/pid"), `${pid}\n`)
  return spawnSync("sh", [join(dir, LAUNCHER)], { encoding: "utf8", timeout: 4_000, env: { ...process.env, PATH: `${join(dir, "bin")}:/usr/bin:/bin` } })
}

describe("the launcher", () => {
  it("takes over the lock of a launcher that is gone", () => {
    const gone = spawnSync("true").pid
    assert.equal(launchWithLock(gone).stdout.trim(), "started")
  })

  it("waits for a launcher that is still installing, and says so", () => {
    assert.match(launchWithLock(process.pid).stderr, /waiting/i)
  })

  it("starts the server after the install", () => {
    assert.equal(launchWith({}).stdout.trim(), "started")
  })

  it("refuses an old Node.js and says which one it needs", () => {
    assert.match(launchWith({ version: "22.18.0" }).stderr, /22\.18\.0 is on PATH.*24\.22\.1 or newer/)
  })

  it("keeps stdout for the protocol when it fails", () => {
    assert.equal(launchWith({ npmExit: 1 }).stdout, "")
  })

  it("frees the lock after a failed install", () => {
    assert.equal(existsSync(join(launchWith({ npmExit: 1 }).dir, ".photos-install.lock")), false)
  })
})
