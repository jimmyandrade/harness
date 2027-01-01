import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import { fileURLToPath } from "node:url"

const REPORTER = fileURLToPath(new URL("test-annotations.ts", import.meta.url))

/** Run one test file in a throwaway folder with only the reporter, and return what it printed. */
const report = (body: string, actions = "true"): string => {
  const root = mkdtempSync(join(tmpdir(), "annotations-"))
  try {
    mkdirSync(join(root, "src"))
    writeFileSync(join(root, "src/broken.py"), "one\ntwo\n")
    writeFileSync(join(root, "case.test.mjs"), `import assert from "node:assert/strict"\nimport test from "node:test"\n${body}\n`)
    const env: NodeJS.ProcessEnv = { ...process.env, GITHUB_ACTIONS: actions }
    delete env.NODE_TEST_CONTEXT
    return spawnSync(process.execPath, ["--test", `--test-reporter=${REPORTER}`, "--test-reporter-destination=stdout", "case.test.mjs"], { cwd: root, env, encoding: "utf8" }).stdout
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
}

const FAILING = `test("sums", () => {\n  assert.equal(1, 2)\n})`

test("a failure is annotated on the line of its assertion", () => {
  assert.match(report(FAILING), /^::error file=case\.test\.mjs,line=4,title=sums::/m)
})

test("a file and line that the failure names are annotated too", () => {
  const output = report(`test("names", () => {\n  assert.deepEqual(["src/broken.py:2:two"], [])\n})`)
  assert.match(output, /^::error file=src\/broken\.py,line=2,title=names::/m)
})

test("a passing test prints nothing", () => {
  assert.equal(report(`test("ok", () => {})`), "")
})

test("outside GitHub Actions a failure prints nothing", () => {
  assert.equal(report(FAILING, ""), "")
})
