"""Serve one local folder to one web page origin, so the page can fetch the files and attach them.

Usage: python3 -I serve_local_files.py <folder> <page origin> [port]
Example: python3 -I serve_local_files.py ~/Downloads/fotos https://portal.example.com 8765
"""
import functools
import http.server
import sys

USAGE = "usage: serve_local_files.py <folder> <page origin> [port]"


def handler_for(origin: str):
    """Handler that lets only the given origin read the files, including from an https page."""

    class Handler(http.server.SimpleHTTPRequestHandler):
        def end_headers(self):
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Access-Control-Allow-Private-Network", "true")
            super().end_headers()

        def do_OPTIONS(self):
            self.send_response(204)
            self.end_headers()

    return Handler


def main(argv: list[str]) -> int:
    if len(argv) not in (2, 3) or not argv[1].startswith(("https://", "http://")):
        print(USAGE, file=sys.stderr)
        return 2
    folder, origin = argv[0], argv[1].rstrip("/")
    port = int(argv[2]) if len(argv) == 3 else 8765
    handler = functools.partial(handler_for(origin), directory=folder)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    print(f"serving {folder} to {origin} at http://127.0.0.1:{port}/", flush=True)
    server.serve_forever()
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
