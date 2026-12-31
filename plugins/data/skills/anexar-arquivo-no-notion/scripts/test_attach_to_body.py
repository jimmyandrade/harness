import json
import pathlib
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import attach_to_body


class FakeNtn:
    """A page body kept in memory, read one block at a time to go through the pages of the answer."""

    def __init__(self, damaged=()):
        self.blocks = []
        self.uploads = {}
        self.damaged = damaged

    def __call__(self, args, stdin=None):
        if args[0] == "files":
            name = args[args.index("--filename") + 1]
            content = stdin.read()
            self.uploads[f"upload-{name}"] = b"damaged" if name in self.damaged else content
            return json.dumps({"id": f"upload-{name}"})
        if "PATCH" in args:
            for block in json.loads(args[-1])["children"]:
                value = block[block["type"]]
                caption = [{"plain_text": value["caption"][0]["text"]["content"]}]
                self.blocks.append({"type": block["type"], block["type"]: {
                    "type": "file", "file": {"url": value["file_upload"]["id"]}, "caption": caption}})
            return "{}"
        start = int(args[1].split("start_cursor=")[1]) if "start_cursor=" in args[1] else 0
        more = start + 1 < len(self.blocks)
        return json.dumps({"results": self.blocks[start:start + 1], "has_more": more,
                           "next_cursor": str(start + 1) if more else None})

    def read(self, url):
        return self.uploads[url]


class AttachToBodyTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.paths = [pathlib.Path(folder.name) / name for name in ("card.png", "tile.png", "placements.json")]
        for path, content in zip(self.paths, (b"card", b"a large tile", b"{}")):
            path.write_bytes(content)

    def test_shows_an_image_and_leaves_a_large_one_and_the_data_as_files(self):
        run = FakeNtn()
        result = attach_to_body.attach("page", self.paths, run=run, read=run.read, preview_limit=5)
        self.assertEqual([block["type"] for block in run.blocks], ["image", "file", "file"])
        self.assertEqual(result, {"added": ["card.png", "tile.png", "placements.json"], "different": [], "missing": []})

    def test_skips_a_file_that_is_already_in_the_body_and_still_compares_it(self):
        run = FakeNtn()
        attach_to_body.attach("page", self.paths[:2], run=run, read=run.read)
        self.paths[0].write_bytes(b"changed later")
        result = attach_to_body.attach("page", self.paths, run=run, read=run.read)
        self.assertEqual(result, {"added": ["placements.json"], "different": ["card.png"], "missing": []})
        self.assertEqual(len(run.blocks), 3)

    def test_reports_a_file_that_came_back_different(self):
        run = FakeNtn(damaged=("tile.png",))
        result = attach_to_body.attach("page", self.paths, run=run, read=run.read)
        self.assertEqual(result["different"], ["tile.png"])


if __name__ == "__main__":
    unittest.main()
