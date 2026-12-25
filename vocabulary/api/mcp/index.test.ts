import assert from "node:assert/strict"
import { mkdtempSync, readFileSync, symlinkSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { spawn } from "node:child_process"
import { fileURLToPath } from "node:url"
import test from "node:test"

import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js"

import { callTool, createVocabularyServer, tools } from "./index.ts"
import { load } from "../shared/glossary.ts"

const frame = (message: unknown): string => `${JSON.stringify(message)}\n`

async function connectedClient(directory: string): Promise<Client> {
  const client = new Client({ name: "test", version: "0" })
  const [clientSide, serverSide] = InMemoryTransport.createLinkedPair()
  await createVocabularyServer(directory).connect(serverSide)
  await client.connect(clientSide)
  return client
}

const BODY = {
  language: "pt-BR",
  mode: "insert",
  terms: [
    {
      state: "situationally_allowed",
      term: "\u2026",
      category: "punctuation",
      description: "reticências",
      when: "quando o tom pede suavidade",
      examples: ["Leve também\u2026"],
    },
  ],
}

test("write_terms inserts a term and a bad category writes nothing", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  writeFileSync(file, "{}\n")
  const written = callTool(root, { name: "write_terms", arguments: BODY })
  assert.equal(written.isError, undefined)
  const entries = load(readFileSync(file, "utf8"))
  assert.equal(entries.find((entry) => entry.term === "\u2026")?.state, "allowed_with_care")
  assert.equal(entries.find((entry) => entry.term === "Leve também\u2026")?.state, "allowed_with_care")
  const before = readFileSync(file, "utf8")
  const refused = callTool(root, {
    name: "write_terms",
    arguments: { ...BODY, terms: [{ ...BODY.terms[0], term: "?", category: "pontuação" }] },
  })
  assert.equal(refused.isError, true)
  assert.equal(refused.content[0]?.text, "A category is an English word.")
  assert.equal(readFileSync(file, "utf8"), before)
})

test("lookup_term returns the stored row and exists_in_text returns booleans", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  writeFileSync(join(root, "pt-BR.json"), `${JSON.stringify({ casa: { state: "allowed" } }, null, 2)}\n`)
  const looked = callTool(root, { name: "lookup_term", arguments: { language: "pt-BR", term: "Casa" } })
  assert.equal(looked.isError, undefined)
  const row = JSON.parse(looked.content[0]?.text ?? "") as { exists: boolean; term: string }
  assert.equal(row.exists, true)
  assert.equal(row.term, "casa")
  const plural = callTool(root, { name: "lookup_term", arguments: { language: "pt-BR", term: "casas" } })
  const separate = JSON.parse(plural.content[0]?.text ?? "") as { exists: boolean }
  assert.equal(separate.exists, false)
  const mapped = callTool(root, { name: "exists_in_text", arguments: { language: "pt-BR", text: "casas rua" } })
  assert.deepEqual(JSON.parse(mapped.content[0]?.text ?? ""), { casas: false, rua: false })
})

test("write_terms stores a bad cart notice and a look line", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  writeFileSync(file, "{}\n")
  const stored = callTool(root, {
    name: "write_terms",
    arguments: {
      language: "pt-BR",
      mode: "insert",
      terms: [{
        state: "forbidden",
        term: "Seu carrinho está pronto para o checkout",
        category: "notification",
        description: "Não funciona como assunto de e-mail ou notificação: não cria tensão suficiente para a pessoa abrir.",
        substitution: "foco em look",
        rejected: [],
        alternatives: ["Você deixou um look pra trás"],
      }],
    },
  })
  assert.equal(stored.isError, undefined)
  const entries = load(readFileSync(file, "utf8"))
  assert.equal(entries.find((entry) => entry.term === "seu carrinho está pronto para o checkout")?.state, "forbidden")
  assert.equal(entries.find((entry) => entry.term === "Você deixou um look pra trás")?.state, "allowed")
})

test("write_terms refuses a positive example on a forbidden term", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  writeFileSync(file, "{}\n")
  const refused = callTool(root, {
    name: "write_terms",
    arguments: {
      language: "pt-BR",
      mode: "insert",
      terms: [{
        state: "forbidden",
        term: "🔥",
        category: "emoji",
        description: "fogo",
        substitution: "não usar",
        rejected: ["Legenda com 🔥"],
        alternatives: ["sem emoji"],
        examples: ["Legenda com 🔥"],
      }],
    },
  })
  assert.equal(refused.isError, true)
  assert.equal(refused.content[0]?.text, "A forbidden example belongs in rejected.")
  assert.equal(readFileSync(file, "utf8"), "{}\n")
})

test("write_terms refuses a general rule that carries a situation", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  writeFileSync(file, "{}\n")
  const refused = callTool(root, {
    name: "write_terms",
    arguments: {
      language: "pt-BR",
      mode: "insert",
      terms: [{ state: "allowed", term: "!", category: "punctuation", description: "Ponto", reason: "usar", examples: [], when: "na legenda" }],
    },
  })
  assert.equal(refused.isError, true)
  assert.equal(refused.content[0]?.text, "forbidden and allowed are general rules and take no when. Use allowed_with_care, discouraged, or strongly_discouraged.")
  assert.equal(readFileSync(file, "utf8"), "{}\n")
})

test("write_terms keeps a plural on its own row", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  writeFileSync(
    file,
    `${JSON.stringify({ casa: { state: "allowed", description: "lugar", examples: ["na casa"] }, casas: { state: "allowed" } }, null, 2)}\n`,
  )
  const written = callTool(root, {
    name: "write_terms",
    arguments: {
      language: "pt-BR",
      mode: "upsert",
      terms: [{ state: "allowed", term: "casas", category: "word", description: "moradias", reason: "morar", examples: ["várias"] }],
    },
  })
  assert.equal(written.isError, undefined)
  const entries = load(readFileSync(file, "utf8"))
  assert.equal(entries.find((entry) => entry.term === "casa")?.description, "lugar")
  assert.equal(entries.find((entry) => entry.term === "casas")?.description, "moradias")
})

test("the server answers initialize and write_terms on stdio", async () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  writeFileSync(join(root, "pt-BR.json"), "{}\n")
  const child = spawn(process.execPath, [fileURLToPath(new URL("./index.ts", import.meta.url)), "--glossary", root], {
    stdio: ["pipe", "pipe", "pipe"],
  })
  const frames: { id?: unknown; result?: { protocolVersion?: string; tools?: { name: string }[]; content?: { text: string }[] } }[] = []
  let buffer = Buffer.alloc(0)
  const done = new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("The server did not answer.")), 5000)
    child.stdout.on("data", (chunk: Buffer) => {
      buffer = Buffer.concat([buffer, chunk])
      while (buffer.length > 0) {
        const newline = buffer.indexOf("\n")
        if (newline === -1) return
        const line = buffer.subarray(0, newline).toString("utf8").trim()
        buffer = buffer.subarray(newline + 1)
        if (line === "") continue
        frames.push(JSON.parse(line))
        if (frames.length === 3) {
          clearTimeout(timer)
          resolve()
        }
      }
    })
    child.on("exit", (code) => {
      if (frames.length < 3) reject(new Error(`The server exited ${code}.`))
    })
  })
  child.stdin.write(
    frame({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "test", version: "0" } },
    }),
  )
  child.stdin.write(frame({ jsonrpc: "2.0", method: "notifications/initialized" }))
  child.stdin.write(frame({ jsonrpc: "2.0", id: 2, method: "tools/list" }))
  child.stdin.write(
    frame({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "write_terms", arguments: BODY },
    }),
  )
  try {
    await done
    assert.equal(frames[0]?.result?.protocolVersion, "2024-11-05")
    assert.deepEqual(
      frames[1]?.result?.tools?.map((tool) => tool.name),
      ["lookup_term", "lookup_terms", "exists_in_text", "classify_text", "write_terms", "delete_terms", "get_version", "migrate_glossary", "audit_glossary", "init_glossary"],
    )
    const payload = JSON.parse(frames[2]?.result?.content?.[0]?.text ?? "{}")
    assert.equal(payload.inserted.length, 1)
  } finally {
    child.kill()
  }
})

test("initialize reports the version in package.json", async () => {
  const { version } = JSON.parse(readFileSync(new URL("../../../package.json", import.meta.url), "utf8")) as { version: string }
  const client = await connectedClient(tmpdir())
  assert.deepEqual(client.getServerVersion(), { name: "vocabulary", version })
  await client.close()
})

test("tools/list serves the hand-written tool schemas unchanged, and a tool call answers through the SDK", async () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  writeFileSync(join(root, "pt-BR.json"), "{}\n")
  const client = await connectedClient(root)
  assert.deepEqual((await client.listTools()).tools, tools)
  const written = await client.callTool({ name: "write_terms", arguments: BODY })
  assert.equal(JSON.parse((written.content as { text: string }[])[0]?.text ?? "{}").inserted.length, 1)
  const looked = await client.callTool({ name: "lookup_term", arguments: { language: "pt-BR", term: "\u2026" } })
  assert.equal(JSON.parse((looked.content as { text: string }[])[0]?.text ?? "{}").exists, true)
  await client.close()
})

test("an unknown method is a JSON-RPC method-not-found error from the SDK", async () => {
  const client = await connectedClient(tmpdir())
  await assert.rejects(client.request({ method: "nope" } as never, (await import("zod")).z.object({})), /-32601|Method not found/)
  await client.close()
})

test("write_terms keeps tags and lookup_term and exists_in_text filter by them", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  writeFileSync(file, "{}\n")
  const written = callTool(root, {
    name: "write_terms",
    arguments: {
      language: "pt-BR",
      mode: "insert",
      terms: [
        {
          state: "situationally_allowed",
          term: "meu povo",
          category: "greeting",
          description: "saudação ao público",
          when: "quando Maria Silva fala em primeira pessoa",
          examples: [],
          tags: ["maria-silva"],
        },
      ],
    },
  })
  assert.equal(written.isError, undefined)
  assert.deepEqual(load(readFileSync(file, "utf8")).find((entry) => entry.term === "meu povo")?.tags, ["maria-silva"])
  const other = callTool(root, { name: "lookup_term", arguments: { language: "pt-BR", term: "meu povo", tags: ["palco"] } })
  assert.equal((JSON.parse(other.content[0]?.text ?? "") as { exists: boolean }).exists, false)
  const own = callTool(root, { name: "lookup_term", arguments: { language: "pt-BR", term: "meu povo", tags: ["maria-silva"] } })
  assert.deepEqual((JSON.parse(own.content[0]?.text ?? "") as { tags: string[] }).tags, ["maria-silva"])
  const mapped = callTool(root, { name: "exists_in_text", arguments: { language: "pt-BR", text: "meu povo", tags: ["palco"] } })
  assert.equal(mapped.isError, undefined)
  const refused = callTool(root, { name: "lookup_term", arguments: { language: "pt-BR", term: "meu povo", tags: "palco" } })
  assert.equal(refused.isError, true)
  assert.equal(refused.content[0]?.text, "Provide the tags as a list.")
})

test("classify_text returns the level of each word and filters by tags", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  writeFileSync(
    join(root, "pt-BR.json"),
    `${JSON.stringify({ baratinho: { state: "forbidden", alternative: "acessível" }, povo: { state: "allowed", tags: ["palco"] } }, null, 2)}\n`,
  )
  const read = (args: Record<string, unknown>) =>
    callTool(root, { name: "classify_text", arguments: { language: "pt-BR", text: "baratinho povo", ...args } })
  const plain = JSON.parse(read({}).content[0]?.text ?? "") as { words: { to: string; recommended?: string }[] }
  assert.deepEqual(plain.words.map((word) => word.to), ["forbidden", "allowed"])
  assert.equal(plain.words[0]?.recommended, "acessível")
  const other = JSON.parse(read({ tags: ["festival"] }).content[0]?.text ?? "") as { words: { to: string }[] }
  assert.deepEqual(other.words.map((word) => word.to), ["forbidden", "not_registered"])
  const tagged = JSON.parse(read({ tags: ["palco"] }).content[0]?.text ?? "") as { words: { to: string }[] }
  assert.deepEqual(tagged.words.map((word) => word.to), ["forbidden", "allowed"])
  const refused = read({ tags: "palco" })
  assert.equal(refused.isError, true)
  assert.equal(refused.content[0]?.text, "Provide the tags as a list.")
})

test("classify_text reports the rows of more than one word in expressions", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  writeFileSync(join(root, "pt-BR.json"), '{ "em mãos": { "state": "forbidden", "alternative": "entrega" } }\n')
  const read = callTool(root, { name: "classify_text", arguments: { language: "pt-BR", text: "Entrego em mãos" } })
  const body = JSON.parse(read.content[0]?.text ?? "") as { expressions: { submitted: string; start: number; end: number; to: string; recommended?: string }[] }
  assert.deepEqual(body.expressions.map((item) => [item.submitted, item.start, item.end, item.to, item.recommended]), [["em mãos", 1, 3, "forbidden", "entrega"]])
})

test("classify_text recommends the substitution of a row in the current format", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  writeFileSync(join(root, "pt-BR.json"), '{ "chave": { "state": "strongly_discouraged", "substitution": "feature toggle" } }\n')
  const read = callTool(root, { name: "classify_text", arguments: { language: "pt-BR", text: "ligue a chave" } })
  const words = (JSON.parse(read.content[0]?.text ?? "") as { words: { recommended?: string }[] }).words
  assert.equal(words[2]?.recommended, "feature toggle")
})

test("write_terms keeps the casing of a case-sensitive term and the reads report a mismatch", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  writeFileSync(file, "{}\n")
  const brand = { state: "allowed", category: "brand", description: "peça da marca", reason: "nome", examples: [] }
  const written = callTool(root, {
    name: "write_terms",
    arguments: { language: "pt-BR", mode: "insert", terms: [{ ...brand, term: "macOS", case_sensitive: true }, { ...brand, term: "Cueca" }] },
  })
  assert.equal(written.isError, undefined)
  const entries = load(readFileSync(file, "utf8"))
  assert.equal(entries.find((entry) => entry.term === "macOS")?.caseSensitive, true)
  assert.equal(entries.find((entry) => entry.term === "cueca")?.caseSensitive, undefined)
  const looked = callTool(root, { name: "lookup_term", arguments: { language: "pt-BR", term: "MacOS" } })
  assert.deepEqual(JSON.parse(looked.content[0]?.text ?? ""), {
    language: "pt-BR",
    submitted: "MacOS",
    exists: true,
    term: "macOS",
    state: "allowed",
    categories: ["brand"],
    description: "peça da marca",
    reason: "nome",
    examples: [],
    case_sensitive: true,
    case_matches: false,
  })
  const mapped = callTool(root, { name: "exists_in_text", arguments: { language: "pt-BR", text: "MacOS macOS cueca" } })
  assert.deepEqual(JSON.parse(mapped.content[0]?.text ?? ""), {
    MacOS: { exists: true, term: "macOS", case_matches: false },
    macOS: true,
    cueca: true,
  })
})

test("write_terms reports incomplete terms and migrate_glossary rewrites a deprecated state", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  writeFileSync(file, `${JSON.stringify({ "em mãos": { state: "situationally_allowed" } }, null, 2)}\n`)
  const written = callTool(root, {
    name: "write_terms",
    arguments: { language: "pt-BR", mode: "insert", terms: [{ state: "forbidden", term: "baratinho" }] },
  })
  assert.equal(written.isError, undefined)
  const body = JSON.parse(written.content[0]?.text ?? "")
  assert.deepEqual(body.incomplete, [{ term: "baratinho", missing: ["description", "substitution"] }])
  assert.deepEqual(body.warnings, ["1 row still uses a deprecated state or category. Run migrate."])
  const refused = callTool(root, {
    name: "write_terms",
    arguments: { language: "pt-BR", mode: "insert", validation: "enforce", terms: [{ state: "allowed", term: "casa", description: "lugar" }] },
  })
  assert.equal(refused.content[0]?.text, 'Provide the reason of "casa".')
  const migrated = callTool(root, { name: "migrate_glossary", arguments: { language: "pt-BR", write: true } })
  assert.equal(JSON.parse(migrated.content[0]?.text ?? "").written, true)
  assert.equal(JSON.parse(readFileSync(file, "utf8"))["em mãos"].state, "allowed_with_care")
})

test("write_terms keeps the stored fields that an update does not send", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  const stored = { casa: { state: "allowed_with_care", description: "lugar", when: "em convite", notes: "visto" } }
  writeFileSync(file, `${JSON.stringify(stored, null, 2)}\n`)
  const written = callTool(root, {
    name: "write_terms",
    arguments: { language: "pt-BR", mode: "update", terms: [{ state: "allowed_with_care", term: "casa", reason: "acolhe" }] },
  })
  assert.equal(written.isError, undefined)
  const row = JSON.parse(readFileSync(file, "utf8")).casa
  assert.deepEqual([row.description, row.when, row.notes, row.reason], ["lugar", "em convite", "visto", "acolhe"])
  const response = JSON.parse(written.content[0]?.text ?? "") as { updated: { description?: string; notes?: string }[] }
  assert.deepEqual([response.updated[0]?.description, response.updated[0]?.notes], ["lugar", "visto"])
})

test("write_terms lists every problem of a refused batch and writes nothing", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  writeFileSync(file, "{}\n")
  const refused = callTool(root, {
    name: "write_terms",
    arguments: {
      language: "pt-BR",
      mode: "upsert",
      terms: [
        { state: "allowed", term: "casa", description: "lugar", reason: "acolhe", examples: ["casa"] },
        { state: "allowed", term: "lar", description: "lugar", reason: "acolhe", tags: ["palco"] },
      ],
    },
  })
  assert.equal(refused.isError, true)
  const text = refused.content[0]?.text ?? ""
  assert.match(text, /^2 problems\. The batch was not written\./)
  assert.match(text, /"casa" cannot be its own example\./)
  assert.match(text, /"lar": A term tagged for one context/)
  assert.equal(readFileSync(file, "utf8"), "{}\n")
})

test("write_terms with dry_run reports the write and leaves the glossary unchanged", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  writeFileSync(file, "{}\n")
  const checked = callTool(root, {
    name: "write_terms",
    arguments: {
      language: "pt-BR",
      mode: "insert",
      dry_run: true,
      terms: [
        { state: "allowed", term: "porta", description: "entrada", reason: "acolhe" },
        { state: "forbidden", term: "baratinho", description: "barato demais" },
        { state: "allowed", term: "casa", description: "lugar", reason: "acolhe", examples: ["casa"] },
      ],
    },
  })
  assert.equal(checked.isError, undefined)
  const body = JSON.parse(checked.content[0]?.text ?? "")
  assert.equal(body.dry_run, true)
  assert.deepEqual(body.refused, [{ term: "casa", reason: '"casa" cannot be its own example.' }])
  assert.deepEqual(body.incomplete, [{ term: "baratinho", missing: ["substitution"] }])
  assert.equal(readFileSync(file, "utf8"), "{}\n")
  const tool = tools.find((item) => item.name === "write_terms")
  assert.match(tool?.description ?? "", /cannot be its own example/)
  assert.match(tool?.description ?? "", /no when and no tags/)
})

test("lookup_terms reads several terms in order and a term of several words as a whole", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  writeFileSync(
    join(root, "pt-BR.json"),
    `${JSON.stringify({ casa: { state: "allowed" }, "quem mais puder, ajuda bastante": { state: "allowed" } }, null, 2)}\n`,
  )
  const looked = callTool(root, {
    name: "lookup_terms",
    arguments: { language: "pt-BR", terms: ["Casa", "quem mais puder, ajuda bastante", "casas"] },
  })
  assert.equal(looked.isError, undefined)
  const body = JSON.parse(looked.content[0]?.text ?? "") as { language: string; results: { exists: boolean; term?: string }[] }
  assert.equal(body.language, "pt-BR")
  assert.deepEqual(body.results.map((result) => result.exists), [true, true, false])
  assert.equal(body.results[0]?.term, "casa")
  const refused = callTool(root, { name: "lookup_terms", arguments: { language: "pt-BR", terms: [] } })
  assert.equal(refused.isError, true)
  assert.equal(refused.content[0]?.text, "Provide the terms.")
})

test("init_glossary creates the glossary of a new language and keeps an existing one", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const missing = callTool(root, { name: "lookup_term", arguments: { language: "es", term: "casa" } })
  assert.equal(missing.content[0]?.text, "No glossary for es yet. Create it with init.")
  const created = callTool(root, { name: "init_glossary", arguments: { language: "es" } })
  assert.deepEqual(JSON.parse(created.content[0]?.text ?? ""), { language: "es", created: true })
  assert.equal(readFileSync(join(root, "es.json"), "utf8"), "{}\n")
  const again = callTool(root, { name: "init_glossary", arguments: { language: "es" } })
  assert.deepEqual(JSON.parse(again.content[0]?.text ?? ""), { language: "es", created: false })
})

test("delete_terms deletes a row by its tags, keeps the other row, and lists a refusal", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  const row = { state: "allowed_with_care", description: "forma de tratar", when: "numa DM" }
  writeFileSync(file, `${JSON.stringify({ casa: { state: "allowed" }, contigo: [row, { ...row, tags: ["canal-a"] }], moradia: { state: "forbidden", alternatives: ["casa"] } })}\n`)
  const planned = callTool(root, { name: "delete_terms", arguments: { language: "pt-BR", dry_run: true, terms: [{ term: "contigo", tags: ["canal-a"] }] } })
  assert.equal(JSON.parse(planned.content[0]?.text ?? "{}").dry_run, true)
  assert.equal(JSON.parse(readFileSync(file, "utf8")).contigo.length, 2)
  const deleted = callTool(root, { name: "delete_terms", arguments: { language: "pt-BR", terms: [{ term: "contigo", tags: ["canal-a"] }] } })
  assert.deepEqual(JSON.parse(deleted.content[0]?.text ?? "{}").deleted.map((item: { term: string }) => item.term), ["contigo"])
  assert.deepEqual(JSON.parse(readFileSync(file, "utf8")).contigo, row)
  const refused = callTool(root, { name: "delete_terms", arguments: { language: "pt-BR", terms: [{ term: "casa" }] } })
  assert.equal(refused.isError, true)
  assert.match(refused.content[0]?.text ?? "", /"casa" is still named by "moradia" \(alternatives\)/)
  const empty = callTool(root, { name: "delete_terms", arguments: { language: "pt-BR", terms: [] } })
  assert.equal(empty.content[0]?.text, "Provide the terms.")
})

test("write_terms refuses a real link in an example", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  const file = join(root, "pt-BR.json")
  writeFileSync(file, "{}\n")
  const refused = callTool(root, {
    name: "write_terms",
    arguments: { ...BODY, terms: [{ ...BODY.terms[0], examples: ["Leve também https://example.com/tarefa"] }] },
  })
  assert.equal(refused.isError, true)
  assert.match(refused.content[0]?.text ?? "", /A term or an example takes no real link/)
  assert.equal(readFileSync(file, "utf8"), "{}\n")
})

test("get_version returns the version in package.json", () => {
  const { version } = JSON.parse(readFileSync(new URL("../../../package.json", import.meta.url), "utf8")) as { version: string }
  const result = callTool(tmpdir(), { name: "get_version", arguments: {} })
  assert.equal(result.isError, undefined)
  assert.deepEqual(JSON.parse(result.content[0]?.text ?? "{}"), { name: "vocabulary", version })
})

test("get_version asks for the version comparison only in a project that pins one", () => {
  const description = tools.find((tool) => tool.name === "get_version")?.description ?? ""
  assert.match(description, /If you work in a project that pins/)
})

test("the server answers initialize when the path to it goes through a symbolic link", async () => {
  const link = join(mkdtempSync(join(tmpdir(), "link-")), "harness")
  symlinkSync(fileURLToPath(new URL("../../..", import.meta.url)), link)
  const child = spawn(process.execPath, [join(link, "vocabulary", "api", "mcp", "index.ts"), "--glossary", tmpdir()], {
    stdio: ["pipe", "pipe", "pipe"],
  })
  const answer = new Promise<string>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("The server did not answer.")), 5000)
    let output = ""
    child.stdout.on("data", (chunk: Buffer) => {
      output += chunk.toString("utf8")
      const newline = output.indexOf("\n")
      if (newline === -1) return
      clearTimeout(timer)
      resolve(output.slice(0, newline))
    })
    child.on("exit", (code) => {
      clearTimeout(timer)
      reject(new Error(`The server exited ${code} without answering.`))
    })
  })
  child.stdin.write(
    frame({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { protocolVersion: "2024-11-05", capabilities: {}, clientInfo: { name: "test", version: "0" } },
    }),
  )
  try {
    assert.equal(JSON.parse(await answer).result?.protocolVersion, "2024-11-05")
  } finally {
    child.kill()
  }
})

test("classify_text reads forbidden_in and allowed_in from the tags of the read", () => {
  const root = mkdtempSync(join(tmpdir(), "glossary-"))
  writeFileSync(
    join(root, "pt-BR.json"),
    `${JSON.stringify({ vcs: { state: "allowed_with_care", allowed_in: ["chat"], forbidden_in: ["review"], reason: "Informal.", alternatives: ["vocês"] } }, null, 2)}\n`,
  )
  const read = (tags: string[]) =>
    JSON.parse(callTool(root, { name: "classify_text", arguments: { language: "pt-BR", text: "vcs", tags } }).content[0]?.text ?? "") as {
      words: { to: string; base_state?: string; reason?: string; alternatives?: string[] }[]
    }
  assert.deepEqual(read([]).words.map((word) => word.to), ["allowed_with_care"])
  assert.deepEqual(read(["chat"]).words.map((word) => [word.to, word.base_state]), [["allowed", "allowed_with_care"]])
  const review = read(["review"]).words[0]
  assert.deepEqual([review?.to, review?.base_state, review?.reason, review?.alternatives], ["forbidden", "allowed_with_care", "Informal.", ["vocês"]])
})
