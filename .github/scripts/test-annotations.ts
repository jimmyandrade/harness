import { existsSync, statSync } from "node:fs"
import { relative, resolve } from "node:path"
import { fileURLToPath } from "node:url"
import type { TestEvent } from "node:test/reporters"

const escape = (text: string): string => text.replaceAll("%", "%25").replaceAll("\r", "%0D").replaceAll("\n", "%0A")
const property = (text: string): string => escape(text).replaceAll(":", "%3A").replaceAll(",", "%2C")

const annotation = (file: string, line: number, title: string, message: string): string =>
  `::error file=${property(file)},line=${line},title=${property(title)}::${escape(message)}\n`

/** Every `folder/file.ext` or `folder/file.ext:line` in a message that is a file of the checkout. */
const namedFiles = (message: string): Map<string, number> => {
  const found = new Map<string, number>()
  for (const [, file, line] of message.matchAll(/(?<![\w./-])((?:[\w.-]+\/)+[\w.-]+\.\w+)(?::(\d+))?/g)) {
    if (!found.has(file) && existsSync(file) && statSync(file).isFile()) found.set(file, Number(line ?? 1))
  }
  return found
}

/**
 * Node test reporter: on GitHub Actions, turns each failed test into error annotations,
 * one on the line of the test that failed and one on each file its message names.
 */
export default async function* annotations(events: AsyncIterable<TestEvent>): AsyncGenerator<string> {
  for await (const event of events) {
    if (process.env.GITHUB_ACTIONS !== "true" || event.type !== "test:fail") continue
    const { name, file, line, details } = event.data
    const failure = details.error as Error & { failureType?: string; cause?: unknown }
    // A suite fails because of a test inside it, which has its own event.
    if (!file || failure.failureType === "subtestsFailed") continue
    const cause = failure.cause instanceof Error ? failure.cause : failure
    const path = file.startsWith("file:") ? fileURLToPath(file) : resolve(file)
    const frame = cause.stack?.split("\n").find((text) => text.includes(path) || text.includes(file))
    const failedAt = Number(frame?.match(/:(\d+):\d+\)?$/)?.[1] ?? line ?? 1)
    yield annotation(relative(process.cwd(), path), failedAt, name, cause.message)
    for (const [named, at] of namedFiles(cause.message)) yield annotation(named, at, name, cause.message)
  }
}
