import assert from "node:assert/strict"
import { execFileSync, spawn, spawnSync } from "node:child_process"
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import test, { after, describe, it } from "node:test"

const NPM = process.platform === "win32" ? "npm.cmd" : "npm"
const ROOT = fileURLToPath(new URL("../../../../..", import.meta.url))

type Frame = { id?: unknown; result?: { tools?: { name: string }[] } }

let installed: string | undefined
let project: string | undefined

after(() => {
  if (project) rmSync(project, { recursive: true, force: true, maxRetries: 3 })
})

/**
 * Installs the committed HEAD from git, once, as a project does, so the prepare script builds dist/.
 * Uncommitted changes are not part of that install.
 */
function installedProject(): string {
  if (installed) return installed
  project = mkdtempSync(join(tmpdir(), "harness-install-"))
  writeFileSync(join(project, ".npmrc"), "save-exact=true\nallow-git=root\n")
  writeFileSync(join(project, "package.json"), `${JSON.stringify({ name: "scratch", private: true })}\n`)
  const head = execFileSync("git", ["rev-parse", "HEAD"], { cwd: ROOT, encoding: "utf8" }).trim()
  execFileSync(NPM, ["install", "--save-dev", "--prefer-offline", "--no-audit", "--no-fund", "--silent", `git+file://${ROOT}#${head}`], {
    cwd: project,
    stdio: ["ignore", "ignore", "inherit"],
  })

  installed = project
  return project
}

test("the command in examples/mcp.json lists the tools from an installed copy", { timeout: 300_000 }, async () => {
  const project = installedProject()
  const config = JSON.parse(readFileSync(join(project, "node_modules/harness/vocabulary/examples/mcp.json"), "utf8")) as {
    mcpServers: Record<string, { command: string; args: string[] }>
  }
  const server = config.mcpServers.vocabulary
  assert.ok(server, "examples/mcp.json names the vocabulary server")
  const child = spawn(server.command === "node" ? process.execPath : server.command, server.args, {
    cwd: project,
    stdio: ["pipe", "pipe", "pipe"],
  })
  let stderr = ""
  child.stderr.on("data", (chunk: Buffer) => {
    stderr += chunk.toString("utf8")
  })
  const frames: Frame[] = []
  let buffer = ""
  const listed = new Promise<Frame>((resolve, reject) => {
    child.stdout.on("data", (chunk: Buffer) => {
      buffer += chunk.toString("utf8")
      let newline = buffer.indexOf("\n")
      while (newline !== -1) {
        const line = buffer.slice(0, newline).trim()
        buffer = buffer.slice(newline + 1)
        if (line !== "") {
          const frame = JSON.parse(line) as Frame
          frames.push(frame)
          if (frame.id === 2) resolve(frame)
        }
        newline = buffer.indexOf("\n")
      }
    })
    child.on("exit", (code) => reject(new Error(`The server exited with ${code}: ${stderr}`)))
  })
  for (const message of [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "test", version: "0" } } },
    { jsonrpc: "2.0", method: "notifications/initialized" },
    { jsonrpc: "2.0", id: 2, method: "tools/list" },
  ]) {
    child.stdin.write(`${JSON.stringify(message)}\n`)
  }
  try {
    const frame = await listed
    assert.deepEqual(frame.result?.tools?.map((tool) => tool.name).sort(), ["audit_glossary", "classify_text", "delete_terms", "exists_in_text", "get_version", "init_glossary", "lookup_term", "lookup_terms", "migrate_glossary", "write_terms"])
  } finally {
    child.kill()
  }
})

describe("package exports", () => {
  describe("when the package is installed under node_modules", { timeout: 300_000 }, () => {
    for (const [specifier, name] of [
      ["harness/vocabulary/mcp-http", "createVocabularyHttpHandler"],
      ["harness/vocabulary/mcp", "createVocabularyServer"],
      ["harness/vocabulary/types", "createVocabularyHttpHandler"],
    ] as const) {
      it(`imports ${specifier}`, () => {
        const project = installedProject()

        const exported = execFileSync(process.execPath, ["--input-type=module", "--eval", `console.log(Object.keys(await import("${specifier}")).join())`], { cwd: project, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] })

        assert.ok(exported.trim().split(",").includes(name), exported)
      })
    }

    it("gives a TypeScript project the types of each export", () => {
      const project = installedProject()
      writeFileSync(join(project, "consumer.mts"), `import { createVocabularyServer } from "harness/vocabulary/mcp"
import { createVocabularyHttpHandler } from "harness/vocabulary/mcp-http"
import type { TermState } from "harness/vocabulary/types"

// @ts-expect-error a directory is a string
createVocabularyHttpHandler(1)
// @ts-expect-error a directory is a string
createVocabularyServer(1)
// @ts-expect-error not a state
const state: TermState = "unknown"
`)
      const options = ["--noEmit", "--strict", "--skipLibCheck", "--module", "nodenext", "--target", "es2022", "--typeRoots", join(ROOT, "node_modules/@types"), "--types", "node"]

      const check = spawnSync(process.execPath, [join(ROOT, "node_modules/typescript/bin/tsc"), ...options, "consumer.mts"], { cwd: project, encoding: "utf8" })

      assert.equal(check.status, 0, check.stdout)
    })
  })
})
