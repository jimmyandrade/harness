import functools
import http.server
import importlib.util
import pathlib
import tempfile
import threading
import unittest
import urllib.request

spec = importlib.util.spec_from_file_location(
    "serve_local_files", pathlib.Path(__file__).with_name("serve_local_files.py")
)
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class ServeLocalFilesTest(unittest.TestCase):
    def setUp(self):
        self.folder = tempfile.TemporaryDirectory()
        pathlib.Path(self.folder.name, "foto.jpg").write_bytes(b"jpg")
        handler = functools.partial(
            module.handler_for("https://portal.example.com"), directory=self.folder.name
        )
        self.server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
        threading.Thread(target=self.server.serve_forever, daemon=True).start()
        self.base = f"http://127.0.0.1:{self.server.server_address[1]}/"

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.folder.cleanup()

    def test_file_comes_with_the_page_origin(self):
        with urllib.request.urlopen(self.base + "foto.jpg") as response:
            self.assertEqual(response.read(), b"jpg")
            self.assertEqual(
                response.headers["Access-Control-Allow-Origin"], "https://portal.example.com"
            )
            self.assertEqual(response.headers["Access-Control-Allow-Private-Network"], "true")

    def test_preflight_is_answered(self):
        request = urllib.request.Request(self.base + "foto.jpg", method="OPTIONS")
        with urllib.request.urlopen(request) as response:
            self.assertEqual(response.status, 204)

    def test_usage_without_origin(self):
        self.assertEqual(module.main([self.folder.name]), 2)
        self.assertEqual(module.main([self.folder.name, "portal.example.com"]), 2)


if __name__ == "__main__":
    unittest.main()
