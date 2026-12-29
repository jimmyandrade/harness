import assert from "node:assert/strict"
import { mkdtempSync } from "node:fs"
import { createRequire } from "node:module"
import { tmpdir } from "node:os"
import { join } from "node:path"
import test from "node:test"
import { pathToFileURL } from "node:url"

import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js"

test("a business harness creates the vocabulary server from harness/vocabulary/mcp and connects a transport", async () => {
  // The voice plugin has a package.json of its own, so the name harness resolves only from the repository root.
  const entry = createRequire(new URL("../../../../../package.json", import.meta.url)).resolve("harness/vocabulary/mcp")
  const { createVocabularyServer } = (await import(pathToFileURL(entry).href)) as typeof import("./index.ts")
  const server = createVocabularyServer(mkdtempSync(join(tmpdir(), "glossary-")))
  const client = new Client({ name: "test", version: "0" })
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair()
  await server.connect(serverSide)
  await client.connect(clientSide)

  assert.deepEqual(await client.ping(), {})
  assert.equal((await client.listTools()).tools.length, 10)
  await client.close()
})
