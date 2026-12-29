import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { describe, it } from "node:test"

import { API, main, parseCsv, pendingReleases, readReport, summarizeRelease } from "./mercado-pago.ts"

/** Reads a response recorded in the shape the Mercado Pago reports API documents. */
function fixture(name: string): string {
  return readFileSync(new URL(`./fixtures/${name}`, import.meta.url), "utf8")
}

type Call = { method: string; url: string; headers: Record<string, string>; body?: string }

/** A fetch that answers each `METHOD url` from a list of recorded bodies, one per call, and keeps the calls. */
function recordedFetch(routes: Record<string, string[]>) {
  const calls: Call[] = []
  const fetch = async (url: string, init: RequestInit = {}) => {
    const method = init.method ?? "GET"
    calls.push({ method, url, headers: init.headers as Record<string, string>, body: init.body as string | undefined })
    const queue = routes[`${method} ${url}`]
    const body = queue?.shift()
    return body === undefined ? new Response("{}", { status: 404 }) : new Response(body, { status: method === "POST" ? 202 : 200 })
  }
  return { fetch: fetch as typeof globalThis.fetch, calls }
}

const RELEASE = `${API}/v1/account/release_report`
const range = { begin: "2026-12-01T03:00:00Z", end: "2026-12-11T02:59:59Z" }

describe("parseCsv", () => {
  it("reads a semicolon report into rows keyed by the header", () => {
    const rows = parseCsv(fixture("release-report.csv"))
    assert.deepEqual(rows[1], {
      DATE: "2026-12-03T10:15:00.000-03:00", SOURCE_ID: "91000000001", EXTERNAL_REFERENCE: "pedido-1", RECORD_TYPE: "release",
      DESCRIPTION: "payment", NET_CREDIT_AMOUNT: "190.40", NET_DEBIT_AMOUNT: "0.00", GROSS_AMOUNT: "200.00", BALANCE_AMOUNT: "1190.40", PAYMENT_METHOD: "pix",
    })
  })

  it("keeps a quoted comma inside one field", () => {
    const rows = parseCsv(fixture("settlement-report.csv"))
    assert.equal(rows[2].SETTLEMENT_NET_AMOUNT, "285,60")
  })
})

describe("summarizeRelease", () => {
  it("takes the balance of the last row that has one", () => {
    const summary = summarizeRelease(parseCsv(fixture("release-report.csv")))
    assert.deepEqual(
      { initial: summary.initialBalance, balance: summary.balance, asOf: summary.balanceDate },
      { initial: 1000, balance: 785.6, asOf: "2026-12-08T09:30:00.000-03:00" },
    )
  })

  it("lists the movements of the period without the balance and total rows", () => {
    const summary = summarizeRelease(parseCsv(fixture("release-report.csv")))
    assert.deepEqual(summary.statement.map((row) => [row.description, row.amount]), [["payment", 190.4], ["payout", -500], ["payment", 95.2]])
  })

  describe("without a balance row", () => {
    it("returns no balance instead of a guess", () => {
      const summary = summarizeRelease(parseCsv("DATE;RECORD_TYPE;BALANCE_AMOUNT\n2026-12-01;total;\n"))
      assert.equal(summary.balance, null)
    })
  })
})

describe("summarizeRelease with the report the API serves", () => {
  it("takes the initial balance from the first row and the balance from the last dated row, not the total", () => {
    const summary = summarizeRelease(parseCsv(fixture("release-report-live.csv")))
    assert.deepEqual(
      { initial: summary.initialBalance, balance: summary.balance, asOf: summary.balanceDate },
      { initial: 10, balance: 55.2, asOf: "2026-12-03T11:00:01.000-03:00" },
    )
  })

  it("lists the movements without the reserves that a payout opens and closes", () => {
    const summary = summarizeRelease(parseCsv(fixture("release-report-live.csv")))
    assert.deepEqual(summary.statement.map((row) => [row.description, row.amount]), [["payment", 95.2], ["payout", -50]])
  })
})

describe("pendingReleases", () => {
  it("keeps only the money not released yet, with its release date", () => {
    const pending = pendingReleases(parseCsv(fixture("settlement-report.csv")))
    assert.deepEqual(pending, [{ sourceId: "91000000004", reference: "pedido-3", releaseDate: "2027-01-08T16:45:00.000-03:00", amount: 285.6, paymentMethod: "credit_card" }])
  })
})

describe("readReport", () => {
  it("creates the report, waits until it is processed and downloads its file", async () => {
    const { fetch, calls } = recordedFetch({
      [`POST ${RELEASE}`]: [fixture("create-release.json")],
      [`GET ${RELEASE}/list`]: [fixture("list-release-pending.json"), fixture("list-release-processed.json")],
      [`GET ${RELEASE}/release-report-1-2026-12-14-120030.csv`]: [fixture("release-report.csv")],
    })
    const csv = await readReport("release", range, { token: "APP_USR-test", fetch, sleep: async () => {} })
    assert.deepEqual(
      { csv, calls: calls.map((call) => `${call.method} ${call.url.replace(API, "")}`) },
      {
        csv: fixture("release-report.csv"),
        calls: [
          "POST /v1/account/release_report",
          "GET /v1/account/release_report/list",
          "GET /v1/account/release_report/list",
          "GET /v1/account/release_report/release-report-1-2026-12-14-120030.csv",
        ],
      },
    )
  })

  it("tells each read of the list while it waits", async () => {
    const { fetch } = recordedFetch({
      [`POST ${RELEASE}`]: [fixture("create-release.json")],
      [`GET ${RELEASE}/list`]: [fixture("list-release-pending.json"), fixture("list-release-processed.json")],
      [`GET ${RELEASE}/release-report-1-2026-12-14-120030.csv`]: [fixture("release-report.csv")],
    })
    const lines: string[] = []
    await readReport("release", range, { token: "APP_USR-test", fetch, sleep: async () => {}, log: (line) => lines.push(line) })
    assert.deepEqual(lines, [
      "release report 99336983670 created; reading the list",
      "release report: pending, read 1 of 8; next read in 10s",
      "release report: processed, downloading release-report-1-2026-12-14-120030.csv",
    ])
  })

  describe("with the list the API serves for the release report", () => {
    it("downloads the newest file of the period when its status is enabled, though its id differs", async () => {
      const { fetch, calls } = recordedFetch({
        [`POST ${RELEASE}`]: [fixture("create-release.json")],
        [`GET ${RELEASE}/list`]: [fixture("list-release-enabled.json")],
        [`GET ${RELEASE}/reserve-release-1-manual-2026-12-14-175306.csv`]: [fixture("release-report-live.csv")],
      })
      await readReport("release", range, { token: "APP_USR-test", fetch, sleep: async () => {} })
      assert.equal(calls.at(-1)?.url, `${RELEASE}/reserve-release-1-manual-2026-12-14-175306.csv`)
    })
  })

  it("sends the period and the bearer token", async () => {
    const { fetch, calls } = recordedFetch({
      [`POST ${RELEASE}`]: [fixture("create-release.json")],
      [`GET ${RELEASE}/list`]: [fixture("list-release-processed.json")],
      [`GET ${RELEASE}/release-report-1-2026-12-14-120030.csv`]: [fixture("release-report.csv")],
    })
    await readReport("release", range, { token: "APP_USR-test", fetch, sleep: async () => {} })
    assert.deepEqual(
      { auth: calls[0].headers.Authorization, body: JSON.parse(calls[0].body ?? "{}") },
      { auth: "Bearer APP_USR-test", body: { begin_date: range.begin, end_date: range.end } },
    )
  })

  describe("when the API answers 403", () => {
    it("says which token to use", async () => {
      const fetch = (async () => new Response('{"blocked_by":"PolicyAgent","code":"PA_UNAUTHORIZED_RESULT_FROM_POLICIES","status":403}', { status: 403 })) as typeof globalThis.fetch
      await assert.rejects(readReport("release", range, { token: "APP_USR-x", fetch, sleep: async () => {} }), /production Access Token of an application created in the account/)
    })
  })

  describe("when the account has no configuration for the report", () => {
    it("says the configuration is missing and does not create it", async () => {
      const { fetch, calls } = recordedFetch({})
      const missing = (async (url: string, init: RequestInit = {}) => {
        await fetch(url, init)
        return new Response('{"message":"Configuration not found for user","error":"config_not_found_for_user","status":404}', { status: 404 })
      }) as typeof globalThis.fetch
      await assert.rejects(readReport("settlement", range, { token: "t", fetch: missing, sleep: async () => {} }), /settlement_report\/config/)
      assert.deepEqual(calls.map((call) => call.method), ["POST"])
    })
  })

  describe("when the report is never processed", () => {
    it("stops after the attempts", async () => {
      const pending = fixture("list-release-pending.json")
      const { fetch } = recordedFetch({
        [`POST ${RELEASE}`]: [fixture("create-release.json")],
        [`GET ${RELEASE}/list`]: [pending, pending, pending],
      })
      await assert.rejects(readReport("release", range, { token: "t", fetch, sleep: async () => {}, attempts: 3 }), /not ready/)
    })
  })

  describe("when the API refuses the token", () => {
    it("fails without showing the token", async () => {
      const fetch = (async () => new Response('{"message":"invalid_token"}', { status: 401 })) as typeof globalThis.fetch
      await assert.rejects(readReport("release", range, { token: "APP_USR-secret", fetch, sleep: async () => {} }), (error: Error) =>
        /401/.test(error.message) && !error.message.includes("APP_USR-secret"))
    })
  })
})

describe("main", () => {
  describe("when the all transactions report is refused", () => {
    it("still returns the balance and says why the pending releases are missing", async () => {
      const { fetch } = recordedFetch({
        [`POST ${RELEASE}`]: [fixture("create-release.json")],
        [`GET ${RELEASE}/list`]: [fixture("list-release-processed.json")],
        [`GET ${RELEASE}/release-report-1-2026-12-14-120030.csv`]: [fixture("release-report.csv")],
      })
      const result = await main(["--from", "2026-12-01", "--to", "2026-12-10"], { env: { MERCADO_PAGO_ACCESS_TOKEN: "t" }, fetch, sleep: async () => {} })
      assert.deepEqual(
        { balance: result.balance, pending: result.pendingReleases, error: /settlement_report answered 404/.test(String(result.errors.settlement)) },
        { balance: 785.6, pending: null, error: true },
      )
    })
  })

  describe("without MERCADO_PAGO_ACCESS_TOKEN", () => {
    it("stops before calling the API", async () => {
      const { fetch, calls } = recordedFetch({})
      await assert.rejects(main([], { env: {}, fetch }), /MERCADO_PAGO_ACCESS_TOKEN/)
      assert.equal(calls.length, 0)
    })
  })
})
