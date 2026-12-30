import json
import pathlib
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import attach_files


class FakeNtn:
    def __init__(self, names):
        self.files = [{"name": name} for name in names]
        self.uploads = 0

    def __call__(self, args, stdin=None):
        if args[0] == "files":
            self.uploads += 1
            return json.dumps({"id": f"upload-{self.uploads}"})
        if "PATCH" in args:
            self.files = json.loads(args[-1])["properties"]["Fotos"]["files"]
            return "{}"
        return json.dumps({"properties": {"Fotos": {"type": "files", "files": self.files}}})


class AttachTest(unittest.TestCase):
    def test_keeps_the_old_files_and_skips_the_attached_one(self):
        with tempfile.TemporaryDirectory() as folder:
            paths = [pathlib.Path(folder) / name for name in ("old.jpg", "new.jpg")]
            for path in paths:
                path.write_bytes(b"x")
            run = FakeNtn(["old.jpg"])
            result = attach_files.attach("page", "Fotos", paths, run)
        self.assertEqual(result, {"added": ["new.jpg"], "missing": [], "total": 2})
        self.assertEqual(run.uploads, 1)

    def test_refuses_a_property_that_is_not_a_files_property(self):
        with self.assertRaises(RuntimeError):
            attach_files.files_of("page", "Outra", FakeNtn([]))


if __name__ == "__main__":
    unittest.main()
