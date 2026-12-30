import assert from "node:assert/strict"
import { spawn, spawnSync } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { setTimeout as delay } from "node:timers/promises"
import { after, describe, it } from "node:test"
import { fileURLToPath } from "node:url"

const ROOT = fileURLToPath(new URL("../../", import.meta.url))
const PRELOAD = fileURLToPath(new URL("./use-run-folder.ts", import.meta.url))

describe("the temporary folder of a test run", () => {
  const scratch = mkdtempSync(join(tmpdir(), "test-temp-folder-"))
  after(() => rmSync(scratch, { recursive: true, force: true }))

  /** Prepares one test file that leaves a folder behind and writes its path to `seen`. */
  function testFile(name: string, ending: string) {
    const system = join(scratch, name)
    mkdirSync(system)
    const file = join(scratch, `${name}.test.mjs`)
    const seen = join(scratch, `${name}.txt`)
    writeFileSync(file, `import { mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
test("leaves a folder", async () => {
  const folder = mkdtempSync(join(tmpdir(), "left-"))
  writeFileSync(join(folder, "file"), "")
  writeFileSync(${JSON.stringify(seen)}, folder)
  ${ending}
})
`)
    const env: NodeJS.ProcessEnv = { ...process.env, TMPDIR: system, TMP: system, TEMP: system }
    delete env.HARNESS_TEST_RUN_FOLDER
    delete env.NODE_TEST_CONTEXT
    return { system, seen, env, args: ["--import", PRELOAD, "--test", file] }
  }

  function leftovers(name: string, ending: string) {
    const { system, seen, env, args } = testFile(name, ending)
    const { status } = spawnSync(process.execPath, args, { env, encoding: "utf8" })
    assert.ok(readFileSync(seen, "utf8").startsWith(system), "the test wrote inside the system folder of this run")
    return { status, left: readdirSync(system) }
  }

  it("is gone when the tests pass", () => {
    assert.deepEqual(leftovers("pass", ""), { status: 0, left: [] })
  })

  it("is gone when a test fails", () => {
    assert.deepEqual(leftovers("fail", `throw new Error("on purpose")`), { status: 1, left: [] })
  })

  /** Node.js does not emit `exit` when a signal ends the test runner. */
  for (const signal of ["SIGINT", "SIGTERM"] as const) {
    it(`is gone when ${signal} stops the tests`, { timeout: 30_000 }, async () => {
      const { system, seen, env, args } = testFile(signal, "await new Promise((resolve) => setTimeout(resolve, 20_000))")
      const child = spawn(process.execPath, args, { env, stdio: "ignore" })
      const ended = new Promise((resolve) => child.on("exit", resolve))
      while (!existsSync(seen) && child.exitCode === null) await delay(20)
      child.kill(signal)
      await ended
      assert.deepEqual(readdirSync(system), [])
    })
  }

  it("is used by npm test", () => {
    const { scripts } = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as { scripts: { test: string } }
    assert.match(scripts.test, /^node --import \.\/scripts\/test-temp-folder\/use-run-folder\.ts --test /)
  })
})
