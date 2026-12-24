import { existsSync } from "node:fs"
import { z } from "zod"
import { displayName, type MediaItem, saveMedia } from "./download.ts"
import { messageOf, SafeError } from "./errors.ts"
import type { GoogleLogin } from "./login.ts"

const API = "https://photospicker.googleapis.com/v1"
const TIMEOUT_MS = 30_000
const PAGE_SIZE = 100
/** A selection has at most 2000 items, so a longer list of pages is an error. */
const MAX_PAGES = 100
const DOWNLOADS_PER_CALL = 20
/** After this time a call starts no other photo and answers with what it saved. */
const BUDGET_MS = 45_000

/** An id of a photo never goes into an address, so it only has a limit. */
export const mediaId = z.string().min(1).max(2048)

/** The id of a selection goes into an address, so it never has a slash, a question mark, or only dots. */
export const sessionKey = z.string().regex(/^[A-Za-z0-9_-][A-Za-z0-9_.:=-]{0,511}$/)

const session = z.object({
  id: sessionKey,
  pickerUri: z.string().optional(),
  expireTime: z.iso.datetime({ offset: true }).optional(),
  mediaItemsSet: z.boolean().optional(),
  pollingConfig: z.object({ pollInterval: z.string().regex(/^\d+(\.\d+)?s$/).optional() }).optional(),
})

const picked = z.object({
  id: mediaId,
  createTime: z.iso.datetime({ offset: true }).optional(),
  type: z.enum(["TYPE_UNSPECIFIED", "PHOTO", "VIDEO"]).optional(),
  mediaFile: z.object({
    baseUrl: z.string(),
    filename: z.string().default(""),
    mediaFileMetadata: z
      .object({ width: z.number().optional(), height: z.number().optional(), videoMetadata: z.object({ processingStatus: z.string().optional() }).optional() })
      .optional(),
  }),
})
const pickedPage = z.object({ mediaItems: z.array(picked).default([]), nextPageToken: z.string().optional() })
type Picked = z.infer<typeof picked>

type Saved = { id: string; file: string }
type Failed = { id: string; reason: string }

/** What this server already did with a selection. last is the download that runs now, so another call waits for it. */
type Progress = { saved: Map<string, string>; tried: Set<string>; last: Promise<unknown> }

export type PhotosOptions = { login: GoogleLogin; open: (url: string) => Promise<void>; folder: string; fetch?: typeof fetch; budgetMs?: number }

function isPickerPage(text: string | undefined): text is string {
  if (!text || !URL.canParse(text)) return false
  const url = new URL(text)
  return url.protocol === "https:" && url.hostname === "photos.google.com" && url.port === "" && url.username === ""
}

const VIDEO_STATE: Record<string, MediaItem["state"]> = { READY: "ready", FAILED: "failed" }

function toMedia({ id, type, mediaFile }: Picked): MediaItem {
  const video = type === "VIDEO"
  return {
    id,
    name: mediaFile.filename,
    type: video ? "VIDEO" : "PHOTO",
    baseUrl: mediaFile.baseUrl,
    state: video ? (VIDEO_STATE[mediaFile.mediaFileMetadata?.videoMetadata?.processingStatus ?? ""] ?? "processing") : "ready",
  }
}

/** The photos a person picks on the Google Photos page. It sees nothing else of the library. */
export class GooglePhotos {
  readonly login: GoogleLogin
  readonly folder: string
  readonly #open: (url: string) => Promise<void>
  readonly #fetch: typeof fetch
  readonly #budgetMs: number
  readonly #progress = new Map<string, Progress>()

  constructor({ login, open, folder, fetch = globalThis.fetch, budgetMs = BUDGET_MS }: PhotosOptions) {
    this.#budgetMs = budgetMs
    this.login = login
    this.folder = folder
    this.#open = open
    this.#fetch = fetch
  }

  async startSelection() {
    const { id, pickerUri, expireTime } = await this.#request("/sessions", session, { method: "POST", body: "{}" })
    if (!isPickerPage(pickerUri)) throw new SafeError("Google sent an address outside Google Photos for the selection.")
    const opened = await this.#open(pickerUri).then(() => true, () => false)
    return { sessionId: id, page: pickerUri, opened, expiresAt: expireTime }
  }

  async checkSelection(sessionId: string, offset = 0) {
    const { mediaItemsSet, pollingConfig } = await this.#request(`/sessions/${encodeURIComponent(sessionId)}`, session)
    if (!mediaItemsSet) return { done: false as const, checkAgainIn: pollingConfig?.pollInterval }
    const all = await this.#list(sessionId)
    const items = all.slice(offset, offset + PAGE_SIZE).map(({ id, type, createTime, mediaFile }) => ({
      id,
      name: displayName(mediaFile.filename),
      type: type ?? "TYPE_UNSPECIFIED",
      createTime,
      width: mediaFile.mediaFileMetadata?.width,
      height: mediaFile.mediaFileMetadata?.height,
    }))
    return { done: true as const, total: all.length, items, ...(offset + PAGE_SIZE < all.length ? { nextOffset: offset + PAGE_SIZE } : {}) }
  }

  /** Saves the items asked for, or the ones still missing. A second call for the same selection waits for the first, so no photo is saved twice. */
  downloadSelection(sessionId: string, itemIds?: string[], signal?: AbortSignal) {
    const progress = this.#progress.get(sessionId) ?? { saved: new Map(), tried: new Set(), last: Promise.resolve() }
    this.#progress.set(sessionId, progress)
    const result = progress.last.then(() => this.#download(sessionId, progress, itemIds, signal))
    progress.last = result.catch(() => {})
    return result
  }

  async #download(sessionId: string, { saved: files, tried }: Progress, itemIds: string[] | undefined, signal: AbortSignal | undefined) {
    const end = Date.now() + this.#budgetMs
    const all = await this.#list(sessionId)
    const isSaved = ({ id }: Picked) => existsSync(files.get(id) ?? "")
    const wanted = new Set(itemIds ?? all.map(({ id }) => id))
    const known = new Set(all.map(({ id }) => id))
    const chosen = all.filter(({ id }) => wanted.has(id))
    const saved: Saved[] = itemIds ? chosen.filter(isSaved).map(({ id }) => ({ id, file: files.get(id) ?? "" })) : []
    const failed: Failed[] = [...wanted].filter((id) => !known.has(id)).map((id) => ({ id, reason: "This item is not in the selection." }))
    const missing = chosen.filter((item) => !isSaved(item))
    /** The ones that already failed go last, so they never hold back the others. */
    const queue = [...missing.filter(({ id }) => !tried.has(id)), ...missing.filter(({ id }) => tried.has(id))].slice(0, DOWNLOADS_PER_CALL)
    for (const [index, item] of queue.entries()) {
      if (signal?.aborted || (index > 0 && Date.now() >= end)) break
      tried.add(item.id)
      try {
        const { file } = await saveMedia(toMedia(item), this.folder, await this.login.accessToken(), { fetch: this.#fetch, signal })
        files.set(item.id, file)
        saved.push({ id: item.id, file })
      } catch (error) {
        failed.push({ id: item.id, reason: messageOf(error) })
      }
    }
    const closed = all.length > 0 && all.every(isSaved)
    if (closed) await this.#endSelection(sessionId)
    return { folder: this.folder, saved, failed, notTried: missing.filter(({ id }) => !tried.has(id)).length, selectionClosed: closed }
  }

  /** The photos are already saved, so a selection that Google does not close only waits to expire. */
  async #endSelection(sessionId: string): Promise<void> {
    this.#progress.delete(sessionId)
    await this.#request(`/sessions/${encodeURIComponent(sessionId)}`, z.unknown(), { method: "DELETE" }).catch(() => {})
  }

  async #list(sessionId: string): Promise<Picked[]> {
    const items: Picked[] = []
    let pageToken: string | undefined
    for (let page = 0; page < MAX_PAGES; page++) {
      const query = new URLSearchParams({ sessionId, pageSize: String(PAGE_SIZE), ...(pageToken ? { pageToken } : {}) })
      const answer = await this.#request(`/mediaItems?${query}`, pickedPage)
      items.push(...answer.mediaItems)
      pageToken = answer.nextPageToken
      if (!pageToken) return items
    }
    throw new SafeError("The selection has more pages than Google Photos allows.")
  }

  async #request<Schema extends z.ZodType>(path: string, schema: Schema, init: RequestInit = {}): Promise<z.infer<Schema>> {
    const token = await this.login.accessToken()
    const response = await this.#fetch(`${API}${path}`, {
      ...init,
      headers: { authorization: `Bearer ${token}`, ...(init.body ? { "content-type": "application/json" } : {}) },
      redirect: "error",
      signal: AbortSignal.timeout(TIMEOUT_MS),
    })
    const body: unknown = await response.json().catch(() => undefined)
    if (!response.ok) throw new SafeError(refusal(response.status, body))
    const parsed = schema.safeParse(body)
    if (!parsed.success) throw new SafeError("Google Photos sent an unexpected answer.")
    return parsed.data
  }
}

/** What to do about a refusal, by its status. The text Google sent stays out, because it can repeat the request. */
function refusal(status: number, body: unknown): string {
  const code = (body as { error?: { status?: unknown } } | undefined)?.error?.status
  if (code === "FAILED_PRECONDITION") return "The selection is not finished, or this Google account has no active Google Photos."
  if (code === "RESOURCE_EXHAUSTED" || status === 429) return "Google Photos is limiting new requests. Wait and try again."
  if (status === 401) return "Google Photos did not accept the login. Call connect again."
  if (status === 403) return "Google Photos refused the access. Check that the Photos Picker API is on in the Google Cloud project."
  if (status === 404) return "This selection does not exist or was already closed. Start another one."
  return `Google Photos refused the request with status ${status}.`
}
