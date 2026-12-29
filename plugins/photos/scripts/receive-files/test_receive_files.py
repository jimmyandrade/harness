"""Tests for receive_files.py."""

from __future__ import annotations

import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from receive_files import build_server, safe_name  # noqa: E402


class SafeNameTest(unittest.TestCase):
    def test_keeps_a_plain_file_name(self) -> None:
        self.assertEqual(safe_name("/short-cobra-01.jpg"), "short-cobra-01.jpg")

    def test_drops_folders_and_traversal(self) -> None:
        self.assertEqual(safe_name("/../../etc/passwd"), "passwd")
        self.assertEqual(safe_name("/a/b/photo.jpg?x=1"), "photo.jpg")

    def test_an_empty_name_gets_a_default(self) -> None:
        self.assertEqual(safe_name("/"), "file.bin")


class ServerTest(unittest.TestCase):
    def setUp(self) -> None:
        self.inbox = Path(tempfile.mkdtemp())
        self.served = Path(tempfile.mkdtemp())
        (self.served / "catalog.js").write_text("window.x = 1;\n")
        self.server = build_server(self.inbox, self.served, port=0)
        self.base = f"http://127.0.0.1:{self.server.server_address[1]}"
        threading.Thread(target=self.server.serve_forever, daemon=True).start()

    def tearDown(self) -> None:
        self.server.shutdown()
        self.server.server_close()

    def request(self, path: str, method: str = "GET", body: bytes | None = None):
        return urllib.request.urlopen(urllib.request.Request(self.base + path, data=body, method=method))

    def test_a_post_saves_the_body_under_the_name(self) -> None:
        with self.request("/flow-d.jpg", "POST", b"jpeg-bytes") as answer:
            self.assertEqual(answer.status, 200)
            self.assertEqual(answer.headers["Access-Control-Allow-Origin"], "*")
        self.assertEqual((self.inbox / "flow-d.jpg").read_bytes(), b"jpeg-bytes")

    def test_a_post_cannot_leave_the_inbox(self) -> None:
        with self.request("/../escape.jpg", "POST", b"x"):
            pass
        self.assertTrue((self.inbox / "escape.jpg").is_file())
        self.assertFalse((self.inbox.parent / "escape.jpg").exists())

    def test_the_preflight_allows_a_page_on_another_site(self) -> None:
        with self.request("/x.jpg", "OPTIONS") as answer:
            self.assertEqual(answer.status, 204)
            self.assertEqual(answer.headers["Access-Control-Allow-Private-Network"], "true")

    def test_a_get_serves_a_script_to_the_page(self) -> None:
        with self.request("/catalog.js") as answer:
            self.assertEqual(answer.read(), b"window.x = 1;\n")
            self.assertEqual(answer.headers["Access-Control-Allow-Origin"], "*")

    def test_a_get_cannot_leave_the_served_folder(self) -> None:
        with self.assertRaises(urllib.error.HTTPError) as caught:
            self.request("/../../etc/hosts")
        self.assertEqual(caught.exception.code, 404)


class NoServedFolderTest(unittest.TestCase):
    def test_a_get_answers_404_without_a_served_folder(self) -> None:
        server = build_server(Path(tempfile.mkdtemp()), None, port=0)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            with self.assertRaises(urllib.error.HTTPError) as caught:
                urllib.request.urlopen(f"http://127.0.0.1:{server.server_address[1]}/catalog.js")
            self.assertEqual(caught.exception.code, 404)
        finally:
            server.shutdown()
            server.server_close()


if __name__ == "__main__":
    unittest.main()
