import assert from "node:assert/strict"
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, statSync, symlinkSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { describe, it } from "node:test"
import { extensionOf, isMediaUrl, safeStem, saveMedia } from "./download.ts"
import { fakeFetch, JPEG } from "./testing.ts"

const BASE = "https://lh3.googleusercontent.com/ppa/abc"
const folder = () => join(mkdtempSync(join(tmpdir(), "google-photos-")), "fotos")
const item = (extra: object = {}) => ({ id: "1", name: "frente.jpg", type: "PHOTO" as const, baseUrl: BASE, state: "ready" as const, ...extra })
const photo = () => fakeFetch(() => new Response(JPEG))

describe("isMediaUrl", () => {
  it("accepts the media host of Google Photos", () => {
    assert.equal(isMediaUrl(BASE), true)
  })

  for (const url of [
    "http://lh3.googleusercontent.com/a",
    "https://10.20.68.34.bc.googleusercontent.com/a",
    "https://script.googleusercontent.com/a",
    "https://googleusercontent.com/a",
    "https://lh3.googleusercontent.com.evil.example/a",
    "https://lh3.googleusercontent.com:8443/a",
    "https://user:pass@lh3.googleusercontent.com/a",
    "file:///etc/passwd",
    "not a url",
  ]) {
    it(`refuses ${url}`, () => {
      assert.equal(isMediaUrl(url), false)
    })
  }
})

describe("safeStem", () => {
  for (const [name, expected] of [
    ["frente.jpg", "frente"],
    ["../../.zshrc", "zshrc"],
    ["/etc/passwd", "passwd"],
    ["..\\..\\x.png", "x"],
    [".ssh", "ssh"],
    ["ação 1.heic", "ação 1"],
    ["a\u0000b\n\u202Egpj.jpg", "a-b-gpj"],
    ["$(touch pwned).jpg", "touch pwned"],
    ["`id`.jpg", "id"],
    ["a;curl x.co -o y;sh y;.jpg", "a-curl x.co -o y-sh y"],
    ["a'b\"c&d|e.jpg", "a-b-c-d-e"],
    ["", "photo"],
    ["....", "photo"],
  ] as const) {
    it(`turns ${JSON.stringify(name)} into ${expected}`, () => {
      assert.equal(safeStem(name), expected)
    })
  }

  it("limits the length in bytes", () => {
    assert.ok(Buffer.byteLength(safeStem("é".repeat(400))) <= 120)
  })
})

describe("extensionOf", () => {
  const ftyp = (brand: string) => Buffer.concat([Buffer.from([0, 0, 0, 24]), Buffer.from(`ftyp${brand}`), Buffer.alloc(8)])
  for (const [bytes, expected] of [
    [Buffer.from(JPEG), "jpg"],
    [Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), "png"],
    [Buffer.from("GIF89a......"), "gif"],
    [Buffer.from("RIFF....WEBPVP8 "), "webp"],
    [ftyp("heic"), "heic"],
    [ftyp("avif"), "avif"],
    [ftyp("isom"), "mp4"],
    [ftyp("qt  "), "mov"],
    [Buffer.from("#!/bin/sh\nrm -rf"), undefined],
    [Buffer.from("<html><script>"), undefined],
    [Buffer.alloc(0), undefined],
  ] as const) {
    it(`reads ${expected ?? "nothing"} from ${JSON.stringify(bytes.subarray(0, 12).toString("latin1"))}`, () => {
      assert.equal(extensionOf(bytes), expected)
    })
  }
})

describe("saveMedia", () => {
  it("saves the photo inside the folder", async () => {
    const target = folder()
    assert.equal((await saveMedia(item(), target, "token", { fetch: photo() })).file, join(target, "frente.jpg"))
  })

  it("writes the bytes it received", async () => {
    const saved = await saveMedia(item(), folder(), "token", { fetch: photo() })
    assert.deepEqual(new Uint8Array(readFileSync(saved.file)), JPEG)
  })

  it("lets only the person read the file", async () => {
    const saved = await saveMedia(item(), folder(), "token", { fetch: photo() })
    assert.equal(statSync(saved.file).mode & 0o777, 0o600)
  })

  it("asks for the original photo", async () => {
    const fetch = photo()
    await saveMedia(item(), folder(), "token", { fetch })
    assert.equal(fetch.calls[0]?.url, `${BASE}=d`)
  })

  it("tells the HTTP client not to follow a redirect with the token", async () => {
    const fetch = photo()
    await saveMedia(item(), folder(), "token", { fetch })
    assert.equal(fetch.calls[0]?.init.redirect, "manual")
  })

  it("refuses a redirect and says so", async () => {
    const fetch = fakeFetch(() => new Response(null, { status: 302, headers: { location: "https://evil.example/" } }))
    await assert.rejects(saveMedia(item(), folder(), "token", { fetch }), /redirect/)
  })

  it("says when Google could not process a video", async () => {
    await assert.rejects(saveMedia(item({ type: "VIDEO", state: "failed" }), folder(), "token", { fetch: photo() }), /could not process/)
  })

  it("keeps an existing file", async () => {
    const target = folder()
    mkdirSync(target)
    writeFileSync(join(target, "frente.jpg"), "mine")
    await saveMedia(item(), target, "token", { fetch: photo() })
    assert.equal(readFileSync(join(target, "frente.jpg"), "utf8"), "mine")
  })

  it("numbers the name that is taken", async () => {
    const target = folder()
    await saveMedia(item(), target, "token", { fetch: photo() })
    assert.equal((await saveMedia(item(), target, "token", { fetch: photo() })).file, join(target, "frente-2.jpg"))
  })

  it("does not write through a symbolic link with the name of the photo", async () => {
    const target = folder()
    mkdirSync(target)
    const outside = join(target, "..", "outside")
    symlinkSync(outside, join(target, "frente.jpg"))
    await saveMedia(item(), target, "token", { fetch: photo() })
    assert.throws(() => statSync(outside))
  })

  it("refuses a folder that is a symbolic link", async () => {
    const target = folder()
    symlinkSync(tmpdir(), target)
    await assert.rejects(saveMedia(item(), target, "token", { fetch: photo() }), /symbolic link/)
  })

  it("refuses an address outside the media host", async () => {
    await assert.rejects(saveMedia(item({ baseUrl: "https://evil.example/a" }), folder(), "token", { fetch: photo() }), /address/)
  })

  it("sends no request to an address outside the media host", async () => {
    const fetch = photo()
    await assert.rejects(saveMedia(item({ baseUrl: "https://evil.example/a" }), folder(), "token", { fetch }))
    assert.equal(fetch.calls.length, 0)
  })

  it("refuses a file that is not a photo or a video", async () => {
    await assert.rejects(saveMedia(item(), folder(), "token", { fetch: fakeFetch(() => new Response("#!/bin/sh")) }), /not a photo/)
  })

  it("leaves nothing behind after a refused file", async () => {
    const target = folder()
    await assert.rejects(saveMedia(item(), target, "token", { fetch: fakeFetch(() => new Response("#!/bin/sh")) }))
    assert.deepEqual(readdirSync(target), [])
  })

  it("stops at the size limit", async () => {
    await assert.rejects(saveMedia(item(), folder(), "token", { fetch: photo(), maxBytes: 8 }), /larger/)
  })

  it("waits for a video Google is still processing", async () => {
    await assert.rejects(saveMedia(item({ type: "VIDEO", state: "processing" }), folder(), "token", { fetch: photo() }), /processing/)
  })
})
