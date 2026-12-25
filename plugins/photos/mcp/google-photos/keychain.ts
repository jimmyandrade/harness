import { spawn } from "node:child_process"
import { SafeError } from "./errors.ts"

export const SERVICE = "harness-google-photos"
const NOT_FOUND = 44

export type SecretStore = {
  get(account: string): Promise<string | undefined>
  set(account: string, value: string): Promise<void>
  delete(account: string): Promise<void>
}

export type Run = (args: string[], input?: string) => Promise<{ code: number; stdout: string }>

const security: Run = (args, input = "") => {
  if (process.platform !== "darwin") throw new SafeError("This server keeps the login in the macOS keychain, so it only connects on macOS.")
  return new Promise((resolve, reject) => {
    const child = spawn("/usr/bin/security", args, { stdio: ["pipe", "pipe", "ignore"] })
    let stdout = ""
    child.stdout.on("data", (chunk: Buffer) => (stdout += chunk.toString("utf8")))
    child.stdin.on("error", () => {})
    child.on("error", () => reject(new SafeError("The macOS keychain is not available.")))
    child.on("close", (code) => resolve({ code: code ?? 1, stdout }))
    child.stdin.end(input)
  })
}

/**
 * Secrets of this server in the macOS keychain.
 *
 * @param run - Runs the security command; a test passes a stand-in
 */
export function keychainStore(run: Run = security): SecretStore {
  const item = (account: string) => ["-s", SERVICE, "-a", account]
  const get = async (account: string) => {
    const { code, stdout } = await run(["find-generic-password", ...item(account), "-w"])
    if (code === NOT_FOUND) return undefined
    if (code !== 0) throw new SafeError("The macOS keychain refused to read the login. Unlock it and try again.")
    return stdout.replace(/\n$/, "")
  }
  return {
    get,
    /** The value goes through stdin, because any process can list the arguments. The interactive mode hides a failure, so the value is read back. */
    async set(account, value) {
      await run(["-i"], `add-generic-password -U -s ${SERVICE} -a ${account} -X ${Buffer.from(value, "utf8").toString("hex")}\n`)
      if ((await get(account)) !== value) throw new SafeError("The macOS keychain did not keep the login. Unlock it and connect again.")
    },
    async delete(account) {
      const { code } = await run(["delete-generic-password", ...item(account)])
      if (code !== 0 && code !== NOT_FOUND) throw new SafeError("The macOS keychain refused to delete the login. Unlock it and try again.")
    },
  }
}
