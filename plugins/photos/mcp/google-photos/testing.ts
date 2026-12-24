import type { SecretStore } from "./keychain.ts"

/** A secret store in memory, so no test touches the keychain of the person. */
export function memoryStore(initial: Record<string, string> = {}): SecretStore & { values: Map<string, string> } {
  const values = new Map(Object.entries(initial))
  return {
    values,
    get: async (account) => values.get(account),
    set: async (account, value) => void values.set(account, value),
    delete: async (account) => void values.delete(account),
  }
}

export type Call = { url: string; init: RequestInit }

/** A fetch that records each call and answers from the route, so no test reaches Google. */
export function fakeFetch(route: (url: string, init: RequestInit) => Response): typeof fetch & { calls: Call[] } {
  const calls: Call[] = []
  const fake = async (input: string | URL | Request, init: RequestInit = {}) => {
    calls.push({ url: String(input), init })
    return route(String(input), init)
  }
  return Object.assign(fake as typeof fetch, { calls })
}

export const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, 0, 0, 1])
