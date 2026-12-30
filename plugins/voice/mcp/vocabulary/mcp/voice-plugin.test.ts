import assert from "node:assert/strict"
import { cpSync, mkdtempSync, readFileSync, rmSync } from "node:fs"
import { spawnSync } from "node:child_process"
import { tmpdir } from "node:os"
import { basename, join } from "node:path"
import { describe, it } from "node:test"
import { fileURLToPath } from "node:url"

const PLUGIN = fileURLToPath(new URL("../../../", import.meta.url))
const ROOT = join(PLUGIN, "../..")
const LAUNCHER = "mcp/vocabulary/mcp/launch.sh"

type Server = { command: string; args: string[]; env: Record<string, string> }
type Package = { version: string; dependencies: Record<string, string> }
const json = <T>(path: string): T => JSON.parse(readFileSync(path, "utf8")) as T

describe("the voice plugin", () => {
  const { plugins } = json<{ plugins: { name: string; mcpServers?: Record<string, Server> }[] }>(join(ROOT, ".claude-plugin/marketplace.json"))
  const voice = plugins.find(({ name }) => name === "voice")?.mcpServers?.vocabulary

  it("starts the vocabulary server with the launcher in its own folder", () => {
    assert.deepEqual([voice?.command, voice?.args], ["sh", [`\${CLAUDE_PLUGIN_ROOT}/${LAUNCHER}`]])
  })

  it("is the only plugin that starts the server, so a project without it does not load the tools", () => {
    assert.equal(json<{ mcpServers?: object }>(join(ROOT, ".claude-plugin/plugin.json")).mcpServers, undefined)
    assert.deepEqual(plugins.filter(({ mcpServers }) => mcpServers?.vocabulary).map(({ name }) => name), ["voice"])
  })

  it("has the version and the dependencies of the core, which reports them as its own", () => {
    const own = json<Package>(join(PLUGIN, "package.json"))
    const root = json<Package>(join(ROOT, "package.json"))
    assert.equal(own.version, root.version)
    assert.deepEqual(own.dependencies, { "@modelcontextprotocol/sdk": root.dependencies["@modelcontextprotocol/sdk"], zod: root.dependencies.zod })
  })

  it("gets the version of each release from Release Please", () => {
    const { packages } = json<{ packages: { ".": { "extra-files": { path: string; jsonpath: string }[] } } }>(join(ROOT, "release-please-config.json"))
    assert.ok(packages["."]["extra-files"].some(({ path, jsonpath }) => path === "plugins/voice/package.json" && jsonpath === "$.version"))
  })
})

/** Copies only the plugin folder, as an install does. The first start needs npm and the registry. */
it("the launcher answers from a copy of the plugin folder alone", { timeout: 300_000 }, (t) => {
  const parent = mkdtempSync(join(tmpdir(), "voice-plugin-"))
  t.after(() => rmSync(parent, { recursive: true, force: true, maxRetries: 3 }))
  const copy = join(parent, "voice")
  cpSync(PLUGIN, copy, { recursive: true, filter: (path) => basename(path) !== "node_modules" })
  const input = [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "test", version: "0" } } },
    { jsonrpc: "2.0", method: "notifications/initialized" },
    { jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "get_version", arguments: {} } },
  ].map((message) => `${JSON.stringify(message)}\n`).join("")
  const { stdout, stderr } = spawnSync("sh", [join(copy, LAUNCHER)], { cwd: tmpdir(), encoding: "utf8", input })
  const answer = stdout.split("\n").filter(Boolean).map((line) => JSON.parse(line) as { id: number; result?: { content: { text: string }[] } }).find(({ id }) => id === 2)
  assert.deepEqual(JSON.parse(answer?.result?.content[0]?.text ?? "{}"), { name: "vocabulary", version: json<Package>(join(ROOT, "package.json")).version }, stderr)
})
