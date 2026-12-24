import assert from "node:assert/strict"
import { describe, it } from "node:test"
import { keychainStore, type Run } from "./keychain.ts"

type Ran = { args: string[]; input: string | undefined }

/** Stands in for the security command, with one stored value. */
function fakeSecurity(stored?: string, keeps = true) {
  const ran: Ran[] = []
  let value = stored
  const run: Run = async (args, input) => {
    ran.push({ args, input })
    if (args[0] === "-i") {
      const hex = input?.match(/-X ([0-9a-f]+)/)?.[1] ?? ""
      if (keeps) value = Buffer.from(hex, "hex").toString("utf8")
      return { code: 0, stdout: "" }
    }
    if (value === undefined) return { code: 44, stdout: "" }
    if (args[0] === "delete-generic-password") value = undefined
    return { code: 0, stdout: `${value ?? ""}\n` }
  }
  return { run, ran }
}

describe("keychainStore", () => {
  it("returns a stored value without the line break", async () => {
    assert.equal(await keychainStore(fakeSecurity("secret").run).get("refresh-token"), "secret")
  })

  it("returns nothing when the item is missing", async () => {
    assert.equal(await keychainStore(fakeSecurity().run).get("refresh-token"), undefined)
  })

  it("keeps the value out of the arguments, which every process can list", async () => {
    const { run, ran } = fakeSecurity()
    await keychainStore(run).set("refresh-token", "secret")
    const hex = Buffer.from("secret").toString("hex")
    assert.equal(ran.some(({ args }) => args.join(" ").includes("secret") || args.join(" ").includes(hex)), false)
  })

  it("reads the value back and fails when the keychain did not keep it", async () => {
    await assert.rejects(keychainStore(fakeSecurity(undefined, false).run).set("refresh-token", "secret"), /keychain/i)
  })

  it("does not put the value in the error", async () => {
    await assert.rejects(keychainStore(fakeSecurity(undefined, false).run).set("refresh-token", "secret"), (error: Error) => !error.message.includes("secret"))
  })

  it("accepts deleting an item that is missing", async () => {
    await assert.doesNotReject(keychainStore(fakeSecurity().run).delete("refresh-token"))
  })

  it("fails when the keychain refuses to read", async () => {
    await assert.rejects(keychainStore(async () => ({ code: 51, stdout: "" })).get("refresh-token"), /keychain/i)
  })
})
