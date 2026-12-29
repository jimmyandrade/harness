/**
 * Reads the balance, the statement and the money still to be released of a Mercado Pago account
 * through its reports API, so a skill does not open the account page in the browser.
 *
 * It only reads: it calls the report endpoints and nothing that moves money.
 * The token comes from MERCADO_PAGO_ACCESS_TOKEN and is never written or printed.
 *
 *   node plugins/finance/skills/revisar-financas/scripts/mercado-pago.ts --from 2026-12-01 --to 2026-12-14
 */

/** The base address of the Mercado Pago API. */
export const API = "https://api.mercadopago.com"

/** The variable that holds the production Access Token of the account owner. */
export const TOKEN_VARIABLE = "MERCADO_PAGO_ACCESS_TOKEN"

/** `release` is the released money report, with the balance; `settlement` is the all transactions report, with the release dates. */
export type ReportKind = "release" | "settlement"

export type Range = { begin: string; end: string }

export type Options = {
  token: string
  fetch?: typeof globalThis.fetch
  sleep?: (ms: number) => Promise<void>
  /** How many times the list is read before giving up. */
  attempts?: number
  /** The first wait between two reads of the list; it doubles on each read. */
  interval?: number
  /** Tells each step while the report is generated; the command line writes it to stderr. */
  log?: (line: string) => void
}

type Row = Record<string, string>

type ReportTask = { id?: number; status?: string; file_name?: string; begin_date?: string; end_date?: string }

/** Splits one CSV line, keeping a quoted separator inside its field. */
function splitLine(line: string, separator: string): string[] {
  const fields: string[] = []
  let field = ""
  let quoted = false
  for (let index = 0; index < line.length; index++) {
    const char = line[index]
    if (char === '"' && quoted && line[index + 1] === '"') {
      field += '"'
      index++
    } else if (char === '"') {
      quoted = !quoted
    } else if (char === separator && !quoted) {
      fields.push(field)
      field = ""
    } else {
      field += char
    }
  }
  fields.push(field)
  return fields
}

/** Reads a report file into rows keyed by the header; the separator is the one the header uses, `;` or `,`. */
export function parseCsv(csv: string): Row[] {
  const lines = csv.replace(/^﻿/, "").split(/\r?\n/).filter((line) => line.trim() !== "")
  if (lines.length === 0) return []
  const separator = lines[0].includes(";") ? ";" : ","
  const header = splitLine(lines[0], separator).map((name) => name.trim())
  return lines.slice(1).map((line) => {
    const fields = splitLine(line, separator)
    return Object.fromEntries(header.map((name, index) => [name, (fields[index] ?? "").trim()]))
  })
}

/** Reads an amount written with a dot or a comma as the decimal mark; empty is null. */
function amount(value: string | undefined): number | null {
  if (value === undefined || value === "") return null
  const normalized = value.includes(",") && !value.includes(".") ? value.replace(",", ".") : value.replace(/,/g, "")
  const number = Number(normalized)
  return Number.isFinite(number) ? number : null
}

const BALANCE_ROWS = new Set(["initial_available_balance", "available_balance", "total"])

/** The initial balance row: `initial_available_balance`, or, in the report the API serves, the first row with no source and no description. */
function isInitial(row: Row, index: number): boolean {
  return row.RECORD_TYPE === "initial_available_balance" || (row.RECORD_TYPE === undefined && index === 0 && !row.SOURCE_ID && !row.DESCRIPTION)
}

/** The total row: `total`, or, in the report the API serves, the row with no date. */
function isTotal(row: Row): boolean {
  return row.RECORD_TYPE === "total" || !row.DATE
}

/**
 * Summarizes the released money report: the balance at the start, the balance after the last movement, and the movements.
 * The balance is the last BALANCE_AMOUNT of a dated row of the period, not a live reading; the total row carries 0.00 there.
 * The `reserve_for_*` rows hold and give back the money of a payout or payment that follows them, so the statement leaves them out.
 */
export function summarizeRelease(rows: Row[]) {
  const initial = rows.find(isInitial)
  const withBalance = rows.filter((row) => !isTotal(row) && amount(row.BALANCE_AMOUNT) !== null)
  const last = withBalance.at(-1)
  const statement = rows
    .filter((row, index) => !isInitial(row, index) && !isTotal(row) && !BALANCE_ROWS.has(row.RECORD_TYPE) && !row.DESCRIPTION?.startsWith("reserve_for_"))
    .map((row) => ({
      date: row.DATE,
      sourceId: row.SOURCE_ID,
      reference: row.EXTERNAL_REFERENCE,
      description: row.DESCRIPTION,
      amount: Math.round(((amount(row.NET_CREDIT_AMOUNT) ?? 0) - (amount(row.NET_DEBIT_AMOUNT) ?? 0)) * 100) / 100,
      balance: amount(row.BALANCE_AMOUNT),
      paymentMethod: row.PAYMENT_METHOD,
    }))
  return {
    initialBalance: amount(initial?.BALANCE_AMOUNT) ?? amount(initial?.NET_CREDIT_AMOUNT),
    balance: last ? amount(last.BALANCE_AMOUNT) : null,
    balanceDate: last?.DATE ?? null,
    statement,
  }
}

/** Lists the transactions of the all transactions report whose money is not released yet. */
export function pendingReleases(rows: Row[]) {
  return rows
    .filter((row) => row.IS_RELEASED?.toUpperCase() === "FALSE")
    .map((row) => ({
      sourceId: row.SOURCE_ID,
      reference: row.EXTERNAL_REFERENCE,
      releaseDate: row.MONEY_RELEASE_DATE,
      amount: amount(row.SETTLEMENT_NET_AMOUNT) ?? amount(row.REAL_AMOUNT) ?? amount(row.TRANSACTION_AMOUNT),
      paymentMethod: row.PAYMENT_METHOD,
    }))
}

/** Calls the API and fails with the status and the answer, never with the token. */
async function call(options: Options, method: string, path: string, body?: unknown): Promise<Response> {
  const fetch = options.fetch ?? globalThis.fetch
  const response = await fetch(`${API}${path}`, {
    method,
    headers: { Authorization: `Bearer ${options.token}`, "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (!response.ok) {
    const raw = await response.text()
    const text = options.token.length >= 8 ? raw.split(options.token).join("***") : raw
    const hint = response.status === 401 || response.status === 403
      ? ` Use the production Access Token of an application created in the account itself, not a sample, test or other account's token.`
      : raw.includes("config_not_found_for_user")
        ? ` The account has no configuration for this report yet. Creating it changes the account, so this script does not: ask the account owner, then POST ${path.replace(/\/(list|[^/]+\.csv)$/, "")}/config once.`
        : response.status === 404
          ? ` The reference documents no 404 for this call.`
          : ""
    throw new Error(`Mercado Pago ${method} ${path} answered ${response.status}: ${text.slice(0, 300)}${hint}`)
  }
  return response
}

/** The statuses of a report whose file can be downloaded: the settlement list says `processed`, the release list says `enabled`. */
const READY = new Set(["processed", "enabled"])

/**
 * Finds the task of this report in the list: by id, or by the same period.
 * The release list gives its own ids, not the one the create call answered, and lists the newest file first.
 */
function findTask(list: ReportTask[], created: ReportTask, range: Range): ReportTask | undefined {
  return list.find((task) => created.id !== undefined && task.id === created.id) ??
    list.find((task) => task.begin_date === range.begin && task.end_date === range.end)
}

/** Creates a report of the period, waits until the list shows it processed, and returns its CSV. */
export async function readReport(kind: ReportKind, range: Range, options: Options): Promise<string> {
  const base = `/v1/account/${kind}_report`
  const sleep = options.sleep ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)))
  const attempts = options.attempts ?? 8
  const log = options.log ?? (() => {})
  const created = (await (await call(options, "POST", base, { begin_date: range.begin, end_date: range.end })).json()) as ReportTask
  log(`${kind} report ${created.id ?? "(no id)"} created; reading the list`)
  let wait = options.interval ?? 10_000
  for (let attempt = 1; attempt <= attempts; attempt++) {
    const list = (await (await call(options, "GET", `${base}/list`)).json()) as ReportTask[]
    const task = findTask(Array.isArray(list) ? list : [], created, range)
    if (task?.file_name && (task.status === undefined || READY.has(task.status))) {
      log(`${kind} report: ${task.status ?? "ready"}, downloading ${task.file_name}`)
      return (await call(options, "GET", `${base}/${encodeURIComponent(task.file_name)}`)).text()
    }
    if (attempt < attempts) {
      const state = !task ? "not in the list yet" : task.status !== undefined && READY.has(task.status) ? `${task.status} but the list has no file_name` : task.status ?? "no status"
      log(`${kind} report: ${state}, read ${attempt} of ${attempts}; next read in ${wait / 1000}s`)
      await sleep(wait)
      wait *= 2
    }
  }
  throw new Error(`The ${kind} report of ${range.begin} to ${range.end} is not ready after ${attempts} reads of the list. Run again later.`)
}

/** Turns a local date, YYYY-MM-DD in Brasília time, into the UTC start or end of that day. */
function utc(date: string, end: boolean): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`Use the date as YYYY-MM-DD, not ${date}.`)
  const local = new Date(`${date}T${end ? "23:59:59" : "00:00:00"}-03:00`)
  return local.toISOString().replace(/\.\d{3}Z$/, "Z")
}

/** Reads `--from` and `--to`; without them, the last 30 days up to today. */
function period(args: string[], today = new Date()): Range {
  const value = (flag: string) => {
    const index = args.indexOf(flag)
    return index === -1 ? undefined : args[index + 1]
  }
  const local = (date: Date) => new Date(date.getTime() - 3 * 3600_000).toISOString().slice(0, 10)
  const to = value("--to") ?? local(today)
  const from = value("--from") ?? local(new Date(today.getTime() - 30 * 86400_000))
  return { begin: utc(from, false), end: utc(to, true) }
}

/**
 * Reads both reports of the period and returns the balance, the statement and the pending releases.
 * A report the API refuses does not hide the other: its part is null and `errors` says why.
 */
export async function main(
  args: string[],
  context: { env?: Record<string, string | undefined>; fetch?: typeof globalThis.fetch; sleep?: Options["sleep"]; log?: Options["log"] } = {},
) {
  const token = (context.env ?? process.env)[TOKEN_VARIABLE]
  if (!token) throw new Error(`Set ${TOKEN_VARIABLE} with the production Access Token of the account, from Your integrations in Mercado Pago Developers.`)
  const range = period(args)
  const options = { token, fetch: context.fetch, sleep: context.sleep, log: context.log }
  const [release, settlement] = await Promise.allSettled([readReport("release", range, options), readReport("settlement", range, options)])
  if (release.status === "rejected" && settlement.status === "rejected") throw release.reason
  const errors: Partial<Record<ReportKind, string>> = {}
  if (release.status === "rejected") errors.release = (release.reason as Error).message
  if (settlement.status === "rejected") errors.settlement = (settlement.reason as Error).message
  const summary = release.status === "fulfilled"
    ? summarizeRelease(parseCsv(release.value))
    : { initialBalance: null, balance: null, balanceDate: null, statement: null }
  return {
    period: range,
    ...summary,
    pendingReleases: settlement.status === "fulfilled" ? pendingReleases(parseCsv(settlement.value)) : null,
    errors,
    scheduledDebits: "not in the API: the reports show a debit only when it is charged",
  }
}

if (import.meta.main) {
  main(process.argv.slice(2), { log: (line) => console.error(line) })
    .then((result) => {
      console.log(JSON.stringify(result, null, 2))
      for (const message of Object.values(result.errors)) console.error(message)
    })
    .catch((error: Error) => {
      console.error(error.message)
      process.exitCode = 1
    })
}
