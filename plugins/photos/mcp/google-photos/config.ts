import { isAbsolute, join, relative, resolve, sep } from "node:path"
import { SafeError } from "./errors.ts"

export type Config = { clientId: string; folder: string }

/**
 * Read what the person set in the environment. The folder comes only from here: no tool changes it.
 *
 * @param env - Environment of the process; no .env file is read
 * @param home - Home folder of the person
 * @throws When the folder is relative, contains the home folder, or goes through a hidden folder
 */
export function readConfig(env: Record<string, string | undefined>, home: string): Config {
  const set = env.GOOGLE_PHOTOS_FOLDER?.trim() || "~/Pictures/google-photos"
  const expanded = set === "~" || set.startsWith("~/") ? join(home, set.slice(1)) : set
  if (!isAbsolute(expanded)) throw new SafeError("GOOGLE_PHOTOS_FOLDER must be an absolute path or start with ~/.")
  const folder = resolve(expanded)
  /** The disk of macOS ignores case by default, so /users/ana is the home folder too. */
  const homeFromFolder = relative(folder.toLowerCase(), home.toLowerCase())
  if (homeFromFolder === "" || !homeFromFolder.startsWith("..")) {
    throw new SafeError("GOOGLE_PHOTOS_FOLDER must be a folder for photos, not the home folder or one above it.")
  }
  if (folder.split(sep).some((part) => part.startsWith("."))) throw new SafeError("GOOGLE_PHOTOS_FOLDER must not go through a hidden folder.")
  return { clientId: env.GOOGLE_PHOTOS_CLIENT_ID?.trim() ?? "", folder }
}
