/**
 * Loaded with `node --import` by `npm test`. Every folder a test creates in the system temporary folder goes into one folder,
 * and the test runner removes it at the end. The variable marks the processes of the tests, which inherit the folder and must not remove it.
 */
import { mkdtempSync, rmSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

if (!process.env.HARNESS_TEST_RUN_FOLDER) {
  const folder = mkdtempSync(join(tmpdir(), "harness-tests-"))
  for (const name of ["HARNESS_TEST_RUN_FOLDER", "TMPDIR", "TMP", "TEMP"]) process.env[name] = folder
  const remove = () => rmSync(folder, { recursive: true, force: true, maxRetries: 3 })
  process.on("exit", remove)
  // The test runner ends itself on these signals without emitting `exit`.
  process.once("SIGINT", remove)
  process.once("SIGTERM", remove)
}
