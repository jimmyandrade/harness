/**
 * The name and version of the vocabulary engine. An agent compares them with
 * the version the project pins before it reads or writes the glossary.
 */

import { readFileSync } from "node:fs"

// Three levels up is the package.json of the voice plugin from here, and the one of the repository root from vocabulary/dist/.
// Release Please bumps both, and a test compares them.
const VERSION = (JSON.parse(readFileSync(new URL("../../../package.json", import.meta.url), "utf8")) as { version: string }).version

export type VersionInfo = { name: "vocabulary"; version: string }

export function versionInfo(): VersionInfo {
  return { name: "vocabulary", version: VERSION }
}
