#!/usr/bin/env python3
"""Receive files that a browser page sends, and serve scripts for the page to load, on 127.0.0.1.

A page fetches a file with the person's session and POSTs the bytes to http://127.0.0.1:<port>/<name>;
the server saves them in the inbox under that name. With --serve, a GET returns a file of that folder,
so a page can load a saved script without the agent sending its text. Only the file name of the path
counts: folders and `..` are dropped, so nothing leaves the inbox or the served folder. Every answer
carries the headers Chrome asks before a public page reaches a local address.
"""

from __future__ import annotations

import argparse
import http.server
import mimetypes
from pathlib import Path
from urllib.parse import unquote, urlsplit

DEFAULT_PORT = 8765


def safe_name(path: str) -> str:
    """Return only the file name of a request path, without query, folders or `..`."""
    name = Path(unquote(urlsplit(path).path)).name
    return name if name not in ("", ".", "..") else "file.bin"


def build_server(inbox: Path, served: Path | None, port: int = DEFAULT_PORT) -> http.server.HTTPServer:
    inbox.mkdir(parents=True, exist_ok=True)

    class Handler(http.server.BaseHTTPRequestHandler):
        def cors(self) -> None:
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "*")
            self.send_header("Access-Control-Allow-Private-Network", "true")
            self.send_header("Cache-Control", "no-store")

        def do_OPTIONS(self) -> None:  # noqa: N802
            self.send_response(204)
            self.cors()
            self.end_headers()

        def do_POST(self) -> None:  # noqa: N802
            name = safe_name(self.path)
            size = int(self.headers.get("Content-Length", 0))
            (inbox / name).write_bytes(self.rfile.read(size))
            self.send_response(200)
            self.cors()
            self.end_headers()
            self.wfile.write(name.encode())

        def do_GET(self) -> None:  # noqa: N802
            file = served / safe_name(self.path) if served else None
            if file is None or not file.is_file():
                self.send_response(404)
                self.cors()
                self.end_headers()
                return
            body = file.read_bytes()
            self.send_response(200)
            self.cors()
            self.send_header("Content-Type", mimetypes.guess_type(file.name)[0] or "application/octet-stream")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *args: object) -> None:
            pass

    return http.server.HTTPServer(("127.0.0.1", port), Handler)


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("inbox", type=Path, help="folder where the received files are saved")
    parser.add_argument("--serve", type=Path, help="folder whose files a GET returns, such as a skill's scripts/")
    parser.add_argument("--port", type=int, default=DEFAULT_PORT)
    args = parser.parse_args()
    server = build_server(args.inbox, args.serve, args.port)
    print(f"http://127.0.0.1:{server.server_address[1]}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
