import { createHash, randomBytes, timingSafeEqual } from "node:crypto"
import { createServer, type IncomingMessage, type Server, type ServerResponse } from "node:http"
import type { AddressInfo } from "node:net"
import { z } from "zod"
import { messageOf, SafeError } from "./errors.ts"
import type { SecretStore } from "./keychain.ts"

export const SCOPE = "https://www.googleapis.com/auth/photospicker.mediaitems.readonly"
const AUTHORIZE = "https://accounts.google.com/o/oauth2/v2/auth"
const TOKEN = "https://oauth2.googleapis.com/token"
const REVOKE = "https://oauth2.googleapis.com/revoke"
const LOOPBACK = "127.0.0.1"
const REFRESH_TOKEN = "refresh-token"
const CLIENT_SECRET = "client-secret"
const REQUEST_TIMEOUT_MS = 30_000
const RENEW_BEFORE_MS = 60_000

const tokenResponse = z.object({
  access_token: z.string().min(1),
  expires_in: z.number().positive(),
  refresh_token: z.string().min(1).optional(),
  scope: z.string().optional(),
})
type TokenResponse = z.infer<typeof tokenResponse>

export type LoginStatus = { state: "not_configured" | "disconnected" | "waiting" } | { state: "connected"; lastFailure?: string } | { state: "failed"; reason: string }

export type LoginOptions = {
  clientId: string
  store: SecretStore
  open: (url: string) => Promise<void>
  fetch?: typeof fetch
  timeoutMs?: number
}

type Attempt = { server: Server; timer: NodeJS.Timeout }

function sameText(left: string, right: string): boolean {
  const [a, b] = [Buffer.from(left), Buffer.from(right)]
  return a.length === b.length && timingSafeEqual(a, b)
}

/** Google sign-in for a desktop app: PKCE, a single-use state, and a callback that listens only on the loopback address. */
export class GoogleLogin {
  readonly #clientId: string
  readonly #store: SecretStore
  readonly #open: (url: string) => Promise<void>
  readonly #fetch: typeof fetch
  readonly #timeoutMs: number
  #attempt: Attempt | undefined
  /** Changes when the person connects or disconnects, so an answer that Google sends late is recognized and dropped. */
  #generation = 0
  /** The generation of the login whose code Google is confirming. */
  #confirming: number | undefined
  #last: Promise<unknown> = Promise.resolve()
  #failure: string | undefined
  #access: { token: string; until: number } | undefined

  constructor({ clientId, store, open, fetch = globalThis.fetch, timeoutMs = 300_000 }: LoginOptions) {
    this.#clientId = clientId
    this.#store = store
    this.#open = open
    this.#fetch = fetch
    this.#timeoutMs = timeoutMs
  }

  /** Opens the Google sign-in page and waits for the answer in the background, until the time limit. */
  start(): Promise<void> {
    return this.#inTurn(() => this.#start())
  }

  async #start(): Promise<void> {
    if (!this.#clientId) throw new SafeError("GOOGLE_PHOTOS_CLIENT_ID is not set. The README of this server explains how to create the Google credential.")
    this.cancel()
    this.#generation++
    this.#failure = undefined
    const verifier = randomBytes(32).toString("base64url")
    const state = randomBytes(32).toString("base64url")
    const server = createServer()
    await new Promise<void>((resolve, reject) => {
      server.once("error", reject)
      server.listen(0, LOOPBACK, resolve)
    })
    const host = `${LOOPBACK}:${(server.address() as AddressInfo).port}`
    const redirect = `http://${host}`
    const timer = setTimeout(() => this.#give(attempt, "The login took too long. Connect again."), this.#timeoutMs)
    const attempt: Attempt = { server, timer }
    this.#attempt = attempt
    server.on("request", (request, response) => void this.#answer(attempt, { request, response, host, redirect, state, verifier }))
    const url = new URL(AUTHORIZE)
    url.search = new URLSearchParams({
      client_id: this.#clientId,
      redirect_uri: redirect,
      response_type: "code",
      scope: SCOPE,
      state,
      code_challenge: createHash("sha256").update(verifier).digest("base64url"),
      code_challenge_method: "S256",
      access_type: "offline",
      prompt: "consent",
    }).toString()
    try {
      await this.#open(url.href)
    } catch {
      this.cancel()
      throw new SafeError("The browser did not open for the Google login.")
    }
  }

  /** Where the login is listening, or nothing when no login is waiting. */
  address(): AddressInfo | undefined {
    return (this.#attempt?.server.address() as AddressInfo | null | undefined) ?? undefined
  }

  /** Stops a login that is waiting. It only closes the server this object opened. */
  cancel(): void {
    const attempt = this.#attempt
    if (!attempt) return
    this.#close(attempt)
    attempt.server.closeAllConnections()
  }

  async status(): Promise<LoginStatus> {
    if (!this.#clientId) return { state: "not_configured" }
    if (this.#attempt || this.#confirming === this.#generation) return { state: "waiting" }
    const stored = await this.#store.get(REFRESH_TOKEN)
    if (stored) return { state: "connected", ...(this.#failure ? { lastFailure: this.#failure } : {}) }
    return this.#failure ? { state: "failed", reason: this.#failure } : { state: "disconnected" }
  }

  /** A valid access token, renewed when it is about to expire. It lives only in memory. */
  async accessToken(): Promise<string> {
    if (this.#access && Date.now() < this.#access.until - RENEW_BEFORE_MS) return this.#access.token
    const refresh = await this.#store.get(REFRESH_TOKEN)
    if (!refresh) throw new SafeError("Google Photos is not connected. Call connect first.")
    const generation = this.#generation
    const tokens = await this.#requestToken({ grant_type: "refresh_token", refresh_token: refresh })
    if (generation !== this.#generation) throw new SafeError("The Google login changed. Try again.")
    return this.#keep(tokens)
  }

  /** Forgets the login on this computer and asks Google to revoke it. */
  disconnect(): Promise<{ revoked: boolean }> {
    return this.#inTurn(() => this.#disconnect())
  }

  async #disconnect(): Promise<{ revoked: boolean }> {
    this.cancel()
    this.#generation++
    const token = await this.#store.get(REFRESH_TOKEN)
    this.#access = undefined
    this.#failure = undefined
    await this.#store.delete(REFRESH_TOKEN)
    return { revoked: token ? await this.#revoke(token) : false }
  }

  async #revoke(token: string): Promise<boolean> {
    try {
      return (await this.#post(REVOKE, { token })).ok
    } catch {
      return false
    }
  }

  /** Runs one change of the login at a time, so two calls together do not leave a port open. */
  #inTurn<Result>(change: () => Promise<Result>): Promise<Result> {
    const result = this.#last.then(change)
    this.#last = result.catch(() => {})
    return result
  }

  #close(attempt: Attempt): void {
    clearTimeout(attempt.timer)
    attempt.server.close()
    if (this.#attempt === attempt) this.#attempt = undefined
  }

  #give(attempt: Attempt, reason: string): void {
    if (this.#attempt !== attempt) return
    this.#close(attempt)
    attempt.server.closeAllConnections()
    this.#failure = reason
  }

  async #answer(
    attempt: Attempt,
    { request, response, host, redirect, state, verifier }: { request: IncomingMessage; response: ServerResponse; host: string; redirect: string; state: string; verifier: string },
  ): Promise<void> {
    const reply = (status: number, text: string) => {
      response.writeHead(status, { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "referrer-policy": "no-referrer", connection: "close" })
      response.end(text)
    }
    const url = URL.canParse(request.url ?? "", redirect) ? new URL(request.url ?? "", redirect) : undefined
    const query = url?.searchParams
    const expected = request.method === "GET" && request.headers.host === host && url?.pathname === "/" && sameText(query?.get("state") ?? "", state)
    /** The first right answer closes the attempt, so the state works once. */
    if (!expected || this.#attempt !== attempt) return reply(400, "This is not the login that is waiting.")
    this.#close(attempt)
    const generation = this.#generation
    this.#confirming = generation
    try {
      const code = query?.get("code")
      if (!code) throw new SafeError("The login was refused on the Google page.")
      const tokens = await this.#requestToken({ grant_type: "authorization_code", code, code_verifier: verifier, redirect_uri: redirect })
      if (!tokens.scope?.split(" ").includes(SCOPE)) throw new SafeError("Google did not grant access to the picked photos. Connect again and accept it.")
      if (!tokens.refresh_token) throw new SafeError("Google did not send a lasting login. Connect again.")
      if (generation === this.#generation) await this.#store.set(REFRESH_TOKEN, tokens.refresh_token)
      if (generation !== this.#generation) {
        await this.#drop(tokens.refresh_token)
        return reply(400, "This login was replaced or disconnected.")
      }
      this.#keep(tokens)
      reply(200, "Google Photos is connected. You can close this tab.")
    } catch (error) {
      const reason = messageOf(error)
      if (generation === this.#generation) this.#failure = reason
      reply(400, reason)
    } finally {
      if (this.#confirming === generation) this.#confirming = undefined
    }
  }

  /** Forgets a login that arrived after the person changed their mind. A newer login stays. */
  async #drop(token: string): Promise<void> {
    if ((await this.#store.get(REFRESH_TOKEN)) === token) await this.#store.delete(REFRESH_TOKEN)
    await this.#revoke(token)
  }

  #keep(tokens: TokenResponse): string {
    this.#failure = undefined
    this.#access = { token: tokens.access_token, until: Date.now() + tokens.expires_in * 1000 }
    return tokens.access_token
  }

  /** Google treats the secret of a desktop client as optional, so it is sent only when the person stored one. */
  async #requestToken(fields: Record<string, string>): Promise<TokenResponse> {
    const secret = await this.#store.get(CLIENT_SECRET)
    const response = await this.#post(TOKEN, { client_id: this.#clientId, ...(secret ? { client_secret: secret } : {}), ...fields })
    const body: unknown = await response.json().catch(() => undefined)
    if (response.ok) {
      const parsed = tokenResponse.safeParse(body)
      if (parsed.success) return parsed.data
      throw new SafeError("Google sent an unexpected login answer.")
    }
    const reason = (body as { error?: unknown } | undefined)?.error
    if (reason === "invalid_grant") {
      const refused = fields.refresh_token
      if (refused && (await this.#store.get(REFRESH_TOKEN)) === refused) await this.#store.delete(REFRESH_TOKEN)
      throw new SafeError("The Google login expired or was revoked. Call connect again.")
    }
    if (reason === "invalid_client" || reason === "invalid_request" || reason === "unauthorized_client") {
      throw new SafeError("Google refused the credential. Check GOOGLE_PHOTOS_CLIENT_ID and the client secret in the keychain, as the README of this server explains.")
    }
    throw new SafeError(`Google refused the login with status ${response.status}. Try again later.`)
  }

  #post(url: string, fields: Record<string, string>): Promise<Response> {
    return this.#fetch(url, { method: "POST", body: new URLSearchParams(fields), redirect: "error", signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) })
  }
}
