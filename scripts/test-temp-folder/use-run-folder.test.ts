import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { after, describe, it } from "node:test"
import { fileURLToPath } from "node:url"

const ROOT = fileURLToPath(new URL("../../", import.meta.url))
const PRELOAD = fileURLToPath(new URL("./use-run-folder.ts", import.meta.url))

describe("the temporary folder of a test run", () => {
  const scratch = mkdtempSync(join(tmpdir(), "test-temp-folder-"))
  after(() => rmSync(scratch, { recursive: true, force: true }))

  /** Runs one test file that leaves a folder behind, and returns what is left in the system folder. */
  function leftovers(name: string, ending: string) {
    const system = join(scratch, name)
    mkdirSync(system)
    const file = join(scratch, `${name}.test.mjs`)
    const seen = join(scratch, `${name}.txt`)
    writeFileSync(file, `import { mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
test("leaves a folder", () => {
  const folder = mkdtempSync(join(tmpdir(), "left-"))
  writeFileSync(join(folder, "file"), "")
  writeFileSync(${JSON.stringify(seen)}, folder)
  ${ending}
})
`)
    const env: NodeJS.ProcessEnv = { ...process.env, TMPDIR: system, TMP: system, TEMP: system }
    delete env.HARNESS_TEST_RUN_FOLDER
    delete env.NODE_TEST_CONTEXT
    const { status } = spawnSync(process.execPath, ["--import", PRELOAD, "--test", file], { env, encoding: "utf8" })
    assert.ok(readFileSync(seen, "utf8").startsWith(system), "the test wrote inside the system folder of this run")
    return { status, left: readdirSync(system) }
  }

  it("is gone when the tests pass", () => {
    assert.deepEqual(leftovers("pass", ""), { status: 0, left: [] })
  })

  it("is gone when a test fails", () => {
    assert.deepEqual(leftovers("fail", `throw new Error("on purpose")`), { status: 1, left: [] })
  })

  it("is used by npm test", () => {
    const { scripts } = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as { scripts: { test: string } }
    assert.match(scripts.test, /^node --import \.\/scripts\/test-temp-folder\/use-run-folder\.ts --test /)
  })
})
