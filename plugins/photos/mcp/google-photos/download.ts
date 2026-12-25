import { randomUUID } from "node:crypto"
import { constants } from "node:fs"
import { copyFile, link, lstat, mkdir, open, rm } from "node:fs/promises"
import { join } from "node:path"
import { SafeError } from "./errors.ts"

export type MediaItem = { id: string; name: string; type: "PHOTO" | "VIDEO"; baseUrl: string; state: "ready" | "processing" | "failed" }

export type SaveOptions = { fetch?: typeof fetch; maxBytes?: number; signal?: AbortSignal | undefined }

const MAX_BYTES = 2 * 1024 ** 3
const MAX_NAME_BYTES = 120
const MAX_SAME_NAME = 1000
const HEAD_BYTES = 16
/** The limit is on silence, not on the whole file: a long video on a slow connection still arrives. */
const SILENCE_MS = 60_000

/** The hosts are listed one by one: googleusercontent.com also serves the machines and the scripts of Google customers. */
const MEDIA_HOST = /^lh[3-6]\.googleusercontent\.com$/

/** Whether an address is one of the media hosts of Google Photos, over HTTPS and on the default port. */
export function isMediaUrl(text: string): boolean {
  if (!URL.canParse(text)) return false
  const url = new URL(text)
  return url.protocol === "https:" && url.port === "" && url.username === "" && url.password === "" && MEDIA_HOST.test(url.hostname)
}

const lastPart = (name: string) => (name.normalize("NFC").split(/[/\\]/).at(-1) ?? "").replace(/^[.\-\s]+/, "")

/** The name of a photo without folder, extension, hidden prefix, or character that a shell or a file system reads as a command: only letters, numbers, space, dot, dash, and underscore stay. */
export function safeStem(name: string): string {
  const clean = lastPart(name)
    .replace(/\.[A-Za-z0-9]{1,5}$/, "")
    .replace(/[^\p{L}\p{M}\p{N} ._-]+/gu, "-")
    .replace(/^[.\-\s]+|[.\-\s]+$/g, "")
  let stem = ""
  for (const character of clean) {
    if (Buffer.byteLength(stem + character) > MAX_NAME_BYTES) break
    stem += character
  }
  return stem || "photo"
}

/** The name to show for a photo. */
export function displayName(name: string): string {
  return `${safeStem(name)}${lastPart(name).match(/\.[A-Za-z0-9]{1,5}$/)?.[0] ?? ""}`
}

/** The extension of a photo or a video by its first bytes, or nothing for any other file. */
export function extensionOf(bytes: Uint8Array): string | undefined {
  const text = Buffer.from(bytes.subarray(0, HEAD_BYTES)).toString("latin1")
  if (text.startsWith("\xff\xd8\xff")) return "jpg"
  if (text.startsWith("\x89PNG\r\n\x1a\n")) return "png"
  if (/^GIF8[79]a/.test(text)) return "gif"
  if (/^RIFF[^]{4}WEBP/.test(text)) return "webp"
  if (text.startsWith("II*\0") || text.startsWith("MM\0*")) return "tif"
  if (text.slice(4, 8) !== "ftyp") return undefined
  const brand = text.slice(8, 12)
  if (/^(hei[cxms]|hev[cx]|mif1|msf1)$/.test(brand)) return "heic"
  if (/^avi[fs]$/.test(brand)) return "avif"
  if (brand === "qt  ") return "mov"
  return /^(iso|mp4|avc|M4V|3g|dash|MSNV)/.test(brand) ? "mp4" : undefined
}

async function prepareFolder(folder: string): Promise<void> {
  await mkdir(folder, { recursive: true, mode: 0o700 }).catch((error: NodeJS.ErrnoException) => {
    if (error.code !== "EEXIST") throw new SafeError("The folder of the photos could not be created.")
  })
  const found = await lstat(folder)
  if (found.isSymbolicLink()) throw new SafeError("The folder of the photos is a symbolic link. Set GOOGLE_PHOTOS_FOLDER to the real folder.")
  if (!found.isDirectory()) throw new SafeError("The folder of the photos is a file.")
}

/** Gives the finished file its name. Both ways fail when the name exists, a symbolic link included, so nothing is overwritten. */
async function claimName(partial: string, folder: string, stem: string, extension: string): Promise<string> {
  for (let count = 1; count <= MAX_SAME_NAME; count++) {
    const file = join(folder, `${stem}${count === 1 ? "" : `-${count}`}.${extension}`)
    try {
      await link(partial, file).catch((error: NodeJS.ErrnoException) => {
        if (error.code === "EEXIST") throw error
        return copyFile(partial, file, constants.COPYFILE_EXCL)
      })
      return file
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw new SafeError("The photo could not be saved in the folder.")
    }
  }
  throw new SafeError("The folder has too many photos with the same name.")
}

/**
 * Download one picked photo or video into the folder of the person.
 *
 * @param item - What Google answered for the item, never what a tool received
 * @param folder - Folder set by the person
 * @param token - Access token, sent only to a media host and never through a redirect
 * @param options - HTTP client, size limit, and the signal that cancels the download
 */
export async function saveMedia(item: MediaItem, folder: string, token: string, { fetch = globalThis.fetch, maxBytes = MAX_BYTES, signal }: SaveOptions = {}): Promise<{ file: string; bytes: number }> {
  if (item.state === "failed") throw new SafeError("Google could not process this video, so it cannot be downloaded.")
  if (item.state === "processing") throw new SafeError("Google is still processing this video. Try again later.")
  if (!isMediaUrl(item.baseUrl)) throw new SafeError("Google sent an address outside the media hosts this server accepts.")
  await prepareFolder(folder)
  const silence = new AbortController()
  const timer = setTimeout(() => silence.abort(), SILENCE_MS)
  try {
    return await receive(item, folder, token, { fetch, maxBytes, signal: signal ? AbortSignal.any([silence.signal, signal]) : silence.signal, heard: () => void timer.refresh() })
  } finally {
    clearTimeout(timer)
  }
}

type Receiving = { fetch: typeof fetch; maxBytes: number; signal: AbortSignal; heard: () => void }

async function receive(item: MediaItem, folder: string, token: string, { fetch, maxBytes, signal, heard }: Receiving): Promise<{ file: string; bytes: number }> {
  const response = await fetch(`${item.baseUrl}${item.type === "VIDEO" ? "=dv" : "=d"}`, {
    headers: { authorization: `Bearer ${token}` },
    redirect: "manual",
    signal,
  })
  if (response.status >= 300 && response.status < 400) throw new SafeError("Google answered with a redirect, which this server does not follow.")
  if (!response.ok || !response.body) throw new SafeError(`Google refused the download with status ${response.status}.`)
  const partial = join(folder, `.google-photos-${randomUUID()}.part`)
  try {
    const handle = await open(partial, "wx", 0o600)
    let head = Buffer.alloc(0)
    let bytes = 0
    try {
      for await (const chunk of response.body as AsyncIterable<Uint8Array>) {
        heard()
        bytes += chunk.byteLength
        if (bytes > maxBytes) throw new SafeError("The file is larger than the limit of this server.")
        if (head.length < HEAD_BYTES) head = Buffer.concat([head, chunk.subarray(0, HEAD_BYTES)])
        await handle.writeFile(chunk)
      }
    } finally {
      await handle.close()
    }
    const extension = extensionOf(head)
    if (!extension) throw new SafeError("The file is not a photo or a video this server knows.")
    return { file: await claimName(partial, folder, safeStem(item.name), extension), bytes }
  } finally {
    await rm(partial, { force: true })
  }
}
