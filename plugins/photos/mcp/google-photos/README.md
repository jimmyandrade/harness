---
locale: en
---

# Google Photos MCP server

Brings the photos that a person picks on the Google Photos page. It uses only the [Photos Picker API](https://developers.google.com/photos/picker/guides/get-started-picker), so it never sees the rest of the library, and it cannot upload, change, or delete a photo. It needs macOS and Node.js 24.22.1 or newer.

## Set up

Each person uses a Google credential of their own.

1. In the [Google Cloud console](https://console.cloud.google.com/), create a project and turn on the **Google Photos Picker API**.
2. Set up the OAuth consent screen and add your Google account as a test user. While an external app is in **Testing**, [Google ends the login after 7 days](https://developers.google.com/identity/protocols/oauth2#expiration), and you connect again.
3. Create an OAuth client ID of the type **Desktop app**.
4. Put the client ID in the `env` of `~/.claude/settings.json`. The folder is optional; without it the photos go to `~/Pictures/google-photos`.

   ```json
   { "env": { "GOOGLE_PHOTOS_CLIENT_ID": "<client id>", "GOOGLE_PHOTOS_FOLDER": "~/Pictures/google-photos" } }
   ```

5. If Google gave the client a secret, store it in the keychain. The command asks for it, so it stays out of the shell history. Never paste it in a conversation.

   ```bash
   security add-generic-password -U -s harness-google-photos -a client-secret -w
   ```

6. Start a new session and ask to connect Google Photos.

To remove everything, ask to disconnect, then run `security delete-generic-password -s harness-google-photos -a client-secret`.

## What protects the person

- The MCP runs over stdio and opens no port. Only the login listens, on `127.0.0.1`, on a free port, for up to five minutes. It never ends a process of another program; the launcher only stops the npm that it started itself.
- The login uses PKCE and a state that works once, and refuses a request with another `Host`.
- The refresh token stays in the macOS keychain and the access token only in memory. Neither goes to a log, an error, or an answer.
- No tool takes an address, a path, or a folder. The token goes only to the Google addresses listed in the code, and never follows a redirect.
- A photo is saved only in the folder of the settings, never over another file or through a symbolic link with the name of the photo or of the folder, and only when its bytes are a photo or a video. The limit is 2 GiB a file.
- The server reads no `.env` file.

## Limits

- The macOS keychain trusts `/usr/bin/security`, which this server uses. A malicious program running in the same macOS account could ask it for the token. It would reach only photos picked for this credential.
- A file that Google serves through a redirect is refused. This can include videos, which were not tested with a real account yet.
