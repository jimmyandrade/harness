import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { request } from "node:http"
import { afterEach, describe, it } from "node:test"
import { GoogleLogin, SCOPE } from "./login.ts"
import { fakeFetch, memoryStore } from "./testing.ts"

const logins: GoogleLogin[] = []
afterEach(() => {
  for (const login of logins.splice(0)) login.cancel()
})

const tokens = (extra: object = {}) => Response.json({ access_token: "access-1", expires_in: 3600, refresh_token: "refresh-1", scope: SCOPE, ...extra })

function setUp({ route = () => tokens(), stored = {}, timeoutMs = 60_000 }: { route?: (url: string, init: RequestInit) => Response; stored?: Record<string, string>; timeoutMs?: number } = {}) {
  const store = memoryStore(stored)
  const fetch = fakeFetch(route)
  const opened: URL[] = []
  const login = new GoogleLogin({ clientId: "client", store, fetch, open: async (url) => void opened.push(new URL(url)), timeoutMs })
  logins.push(login)
  return { login, store, fetch, opened }
}

/** Calls the callback as the browser does, with a Host header the test picks. */
function callback(redirect: string, query: Record<string, string>, host?: string, method = "GET") {
  const url = new URL(redirect)
  url.search = new URLSearchParams(query).toString()
  return new Promise<number>((resolve, reject) => {
    const sent = request(url, { method, headers: host ? { host } : {} }, (response) => {
      response.resume()
      response.on("end", () => resolve(response.statusCode ?? 0))
    })
    sent.on("error", reject)
    sent.end()
  })
}

async function started(options?: Parameters<typeof setUp>[0]) {
  const context = setUp(options)
  await context.login.start()
  const url = context.opened[0]
  assert.ok(url)
  const redirect = url.searchParams.get("redirect_uri") ?? ""
  return { ...context, url, redirect, state: url.searchParams.get("state") ?? "" }
}

const formOf = (init: RequestInit | undefined) => new URLSearchParams(String(init?.body))

describe("GoogleLogin.start", () => {
  it("opens the Google sign-in page", async () => {
    const { url } = await started()
    assert.equal(url.origin + url.pathname, "https://accounts.google.com/o/oauth2/v2/auth")
  })

  it("asks only for the photos the person picks", async () => {
    const { url } = await started()
    assert.equal(url.searchParams.get("scope"), "https://www.googleapis.com/auth/photospicker.mediaitems.readonly")
  })

  it("listens on the loopback address, on a free port", async () => {
    const { redirect } = await started()
    assert.match(redirect, /^http:\/\/127\.0\.0\.1:\d+$/)
  })

  it("binds only to the loopback address", async () => {
    const { login } = await started()
    assert.equal(login.address()?.address, "127.0.0.1")
  })

  it("uses a new state in each login", async () => {
    const [first, second] = [await started(), await started()]
    assert.notEqual(first.state, second.state)
  })

  it("closes its own earlier login", async () => {
    const { login, redirect, state } = await started()
    await login.start()
    await assert.rejects(callback(redirect, { state, code: "code" }))
  })

  it("closes the port when the browser does not open", async () => {
    const login = new GoogleLogin({ clientId: "client", store: memoryStore(), fetch: fakeFetch(() => tokens()), open: async () => { throw new Error("no browser") } })
    await assert.rejects(login.start())
    assert.equal(login.address(), undefined)
  })

  it("asks for the client id when it is missing", async () => {
    const login = new GoogleLogin({ clientId: "", store: memoryStore(), fetch: fakeFetch(() => tokens()), open: async () => {} })
    await assert.rejects(login.start(), /GOOGLE_PHOTOS_CLIENT_ID/)
  })
})

describe("the login callback", () => {
  it("keeps only the refresh token", async () => {
    const { redirect, state, store } = await started()
    await callback(redirect, { state, code: "code" })
    assert.deepEqual([...store.values], [["refresh-token", "refresh-1"]])
  })

  it("proves the login with the verifier of the challenge", async () => {
    const { redirect, state, url, fetch } = await started()
    await callback(redirect, { state, code: "code" })
    const verifier = formOf(fetch.calls[0]?.init).get("code_verifier") ?? ""
    assert.equal(createHash("sha256").update(verifier).digest("base64url"), url.searchParams.get("code_challenge"))
  })

  it("closes the port after the login", async () => {
    const { redirect, state, login } = await started()
    await callback(redirect, { state, code: "code" })
    assert.equal(login.address(), undefined)
  })

  it("refuses a wrong state", async () => {
    const { redirect } = await started()
    assert.equal(await callback(redirect, { state: "wrong", code: "code" }), 400)
  })

  it("does not exchange the code of a wrong state", async () => {
    const { redirect, fetch } = await started()
    await callback(redirect, { state: "wrong", code: "code" })
    assert.equal(fetch.calls.length, 0)
  })

  it("still accepts the right login after a wrong state", async () => {
    const { redirect, state } = await started()
    await callback(redirect, { state: "wrong", code: "code" })
    assert.equal(await callback(redirect, { state, code: "code" }), 200)
  })

  it("refuses another Host, such as a rebound name", async () => {
    const { redirect, state } = await started()
    assert.equal(await callback(redirect, { state, code: "code" }, "evil.example"), 400)
  })

  it("refuses another method", async () => {
    const { redirect, state } = await started()
    assert.equal(await callback(redirect, { state, code: "code" }, undefined, "POST"), 400)
  })

  it("exchanges the code once when the callback repeats", async () => {
    const { redirect, state, fetch } = await started()
    await Promise.allSettled([callback(redirect, { state, code: "code" }), callback(redirect, { state, code: "other" })])
    assert.equal(fetch.calls.length, 1)
  })

  it("keeps nothing when Google did not grant the scope", async () => {
    const { redirect, state, store } = await started({ route: () => tokens({ scope: "openid" }) })
    await callback(redirect, { state, code: "code" })
    assert.equal(store.values.size, 0)
  })

  it("reports a login the person refused", async () => {
    const { redirect, state, login } = await started()
    await callback(redirect, { state, error: "access_denied" })
    assert.equal((await login.status()).state, "failed")
  })

  it("stops waiting after the time limit", async () => {
    const { login } = await started({ timeoutMs: 20 })
    await new Promise((resolve) => setTimeout(resolve, 80))
    assert.equal(login.address(), undefined)
  })
})

/** A token answer that waits until the test releases it. */
function heldTokens(answer = () => tokens()) {
  let release = () => {}
  const held = new Promise<void>((resolve) => (release = resolve))
  let reached = () => {}
  const asked = new Promise<void>((resolve) => (reached = resolve))
  const fetch = fakeFetch(() => answer())
  const slow = Object.assign(async (...args: Parameters<typeof globalThis.fetch>) => {
    const response = fetch(...args)
    if (String(args[0]).endsWith("/token")) {
      reached()
      await held
    }
    return response
  }, { calls: fetch.calls })
  return { fetch: slow as typeof fetch, release, asked }
}

async function startedWith(fetch: ReturnType<typeof fakeFetch>, stored: Record<string, string> = {}) {
  const store = memoryStore(stored)
  const opened: URL[] = []
  const login = new GoogleLogin({ clientId: "client", store, fetch, open: async (url) => void opened.push(new URL(url)) })
  logins.push(login)
  await login.start()
  const redirect = opened[0]?.searchParams.get("redirect_uri") ?? ""
  return { login, store, opened, redirect, state: opened[0]?.searchParams.get("state") ?? "" }
}

describe("a login while something else happens", () => {
  it("is still waiting while Google confirms the code", async () => {
    const { fetch, release, asked } = heldTokens()
    const { login, redirect, state } = await startedWith(fetch)
    const answered = callback(redirect, { state, code: "code" })
    await asked
    const status = await login.status()
    release()
    await answered
    assert.equal(status.state, "waiting")
  })

  it("does not come back after the person disconnects", async () => {
    const { fetch, release, asked } = heldTokens()
    const { login, store, redirect, state } = await startedWith(fetch)
    const answered = callback(redirect, { state, code: "code" })
    await asked
    await login.disconnect()
    release()
    await answered
    assert.equal(store.values.size, 0)
  })

  it("revokes at Google the login that arrived too late", async () => {
    const { fetch, release, asked } = heldTokens()
    const { login, redirect, state } = await startedWith(fetch)
    const answered = callback(redirect, { state, code: "code" })
    await asked
    await login.disconnect()
    release()
    await answered
    assert.equal(fetch.calls.at(-1)?.url, "https://oauth2.googleapis.com/revoke")
  })

  it("does not keep an access renewed after the person disconnects", async () => {
    const { fetch, release, asked } = heldTokens()
    const login = new GoogleLogin({ clientId: "client", store: memoryStore({ "refresh-token": "refresh-0" }), fetch, open: async () => {} })
    const renewed = login.accessToken()
    await asked
    await login.disconnect()
    release()
    await assert.rejects(renewed)
    await assert.rejects(login.accessToken(), /connect/)
  })

  it("keeps the earlier login when the new code is refused", async () => {
    const { store, redirect, state } = await startedWith(fakeFetch(() => Response.json({ error: "invalid_grant" }, { status: 400 })), { "refresh-token": "refresh-0" })
    await callback(redirect, { state, code: "code" })
    assert.equal(store.values.get("refresh-token"), "refresh-0")
  })

  it("keeps a newer login when the older one is refused", async () => {
    const { fetch, release, asked } = heldTokens(() => Response.json({ error: "invalid_grant" }, { status: 400 }))
    const store = memoryStore({ "refresh-token": "refresh-0" })
    const login = new GoogleLogin({ clientId: "client", store, fetch, open: async () => {} })
    const renewed = login.accessToken()
    await asked
    store.values.set("refresh-token", "refresh-1")
    release()
    await assert.rejects(renewed)
    assert.equal(store.values.get("refresh-token"), "refresh-1")
  })

  it("stays connected when a new login is refused", async () => {
    const { login, redirect, state } = await startedWith(fakeFetch(() => tokens()), { "refresh-token": "refresh-0" })
    await callback(redirect, { state, error: "access_denied" })
    assert.equal((await login.status()).state, "connected")
  })

  it("leaves one login open when two start together", async () => {
    const { login, opened } = setUp()
    await Promise.all([login.start(), login.start()])
    const [first] = opened
    await assert.rejects(callback(first?.searchParams.get("redirect_uri") ?? "", { state: first?.searchParams.get("state") ?? "", code: "code" }))
  })
})

describe("GoogleLogin.accessToken", () => {
  it("renews the access with the stored token", async () => {
    const { login } = setUp({ stored: { "refresh-token": "refresh-0" } })
    assert.equal(await login.accessToken(), "access-1")
  })

  it("reuses the access while it is valid", async () => {
    const { login, fetch } = setUp({ stored: { "refresh-token": "refresh-0" } })
    await login.accessToken()
    await login.accessToken()
    assert.equal(fetch.calls.length, 1)
  })

  it("does not follow a redirect with a token", async () => {
    const { login, fetch } = setUp({ stored: { "refresh-token": "refresh-0" } })
    await login.accessToken()
    assert.equal(fetch.calls[0]?.init.redirect, "error")
  })

  it("forgets a token that Google no longer accepts", async () => {
    const { login, store } = setUp({ stored: { "refresh-token": "refresh-0" }, route: () => Response.json({ error: "invalid_grant" }, { status: 400 }) })
    await assert.rejects(login.accessToken())
    assert.equal(store.values.has("refresh-token"), false)
  })

  it("keeps the token when Google is out of service", async () => {
    const { login, store } = setUp({ stored: { "refresh-token": "refresh-0" }, route: () => new Response("", { status: 503 }) })
    await assert.rejects(login.accessToken())
    assert.equal(store.values.has("refresh-token"), true)
  })

  it("does not repeat in the error what Google answered", async () => {
    const { login } = setUp({ stored: { "refresh-token": "refresh-0" }, route: () => new Response("refresh-0 leaked", { status: 500 }) })
    await assert.rejects(login.accessToken(), (error: Error) => !error.message.includes("refresh-0"))
  })

  it("asks to connect without a stored token", async () => {
    await assert.rejects(setUp().login.accessToken(), /connect/)
  })
})

describe("the client secret", () => {
  it("goes to Google when the person stored one in the keychain", async () => {
    const { login, fetch } = setUp({ stored: { "refresh-token": "refresh-0", "client-secret": "secret" } })
    await login.accessToken()
    assert.equal(formOf(fetch.calls[0]?.init).get("client_secret"), "secret")
  })

  it("stays in the keychain after disconnecting", async () => {
    const { login, store } = setUp({ stored: { "refresh-token": "refresh-0", "client-secret": "secret" } })
    await login.disconnect()
    assert.deepEqual([...store.values.keys()], ["client-secret"])
  })
})

describe("GoogleLogin.disconnect", () => {
  it("revokes the access at Google", async () => {
    const { login, fetch } = setUp({ stored: { "refresh-token": "refresh-0" }, route: () => new Response("") })
    await login.disconnect()
    assert.equal(fetch.calls[0]?.url, "https://oauth2.googleapis.com/revoke")
  })

  it("forgets the token even when Google does not answer", async () => {
    const { login, store } = setUp({ stored: { "refresh-token": "refresh-0" }, route: () => { throw new Error("offline") } })
    await login.disconnect()
    assert.equal(store.values.size, 0)
  })

  it("says when the access was not revoked", async () => {
    const { login } = setUp({ stored: { "refresh-token": "refresh-0" }, route: () => new Response("", { status: 500 }) })
    assert.deepEqual(await login.disconnect(), { revoked: false })
  })
})
