/** An error whose message is written here, so it is safe to show. Any other error may carry an address or a token. */
export class SafeError extends Error {}

/** The text to show for an error, without what an unknown error says. */
export function messageOf(error: unknown): string {
  return error instanceof SafeError ? error.message : "The request failed. Check the connection and try again."
}
