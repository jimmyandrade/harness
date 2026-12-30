import json
import pathlib
import sys
import tempfile
import unittest

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import set_icon_and_cover

ADDRESS = "https://shop.example/files/shirt-front.png"
EMOJI = {"type": "emoji", "emoji": "👕"}
DEFAULT_ICON = {"type": "external", "external": {"url": "https://www.notion.so/icons/shirt_gray.svg"}}
DEFAULT_COVER = {"type": "external", "external": {"url": "https://www.notion.so/images/page-cover/woodcuts_1.jpg"}}
OTHER_PHOTO = {"type": "file", "file": {"url": "https://files.example/other.png"}}


class FakeNtn:
    """Pages kept in memory; an attached upload is read back as a hosted file, as Notion does."""

    def __init__(self, pages, ignore_updates=False):
        self.pages = pages
        self.uploads = 0
        self.ignore_updates = ignore_updates

    def __call__(self, args, stdin=None):
        if args[0] == "files":
            self.uploads += 1
            return json.dumps({"id": f"upload-{self.uploads}"})
        page = next(arg for arg in args if arg.startswith("v1/pages/")).rsplit("/", 1)[1]
        if page not in self.pages:
            raise RuntimeError("page not found")
        if "PATCH" in args and not self.ignore_updates:
            for side, image in json.loads(args[-1]).items():
                if image["type"] == "file_upload":
                    image = {"type": "file", "file": {"url": "https://files.example/new.png"}}
                self.pages[page][side] = image
        return json.dumps(self.pages[page])


def blank():
    return {"icon": None, "cover": None}


class SetIconAndCoverTest(unittest.TestCase):
    def test_one_upload_serves_the_product_its_variants_and_its_units(self):
        run = FakeNtn({"product": blank(), "variant": blank(), "unit": blank()})
        with tempfile.TemporaryDirectory() as folder:
            photo = pathlib.Path(folder) / "shirt.png"
            photo.write_bytes(b"x")
            result = set_icon_and_cover.set_images(str(photo), ["product", "variant", "unit"], run=run)
        self.assertEqual(run.uploads, 1)
        self.assertEqual(len(result["set"]), 6)
        self.assertEqual((result["kept"], result["failed"]), ([], []))

    def test_an_emoji_and_the_notion_defaults_give_way(self):
        run = FakeNtn({"a": {"icon": EMOJI, "cover": DEFAULT_COVER}, "b": {"icon": DEFAULT_ICON, "cover": None}})
        result = set_icon_and_cover.set_images(ADDRESS, ["a", "b"], run=run)
        self.assertEqual(len(result["set"]), 4)
        self.assertEqual(run.pages["a"]["icon"]["external"]["url"], ADDRESS)

    def test_another_image_stays_and_only_the_empty_side_is_set(self):
        run = FakeNtn({"a": {"icon": OTHER_PHOTO, "cover": None}})
        result = set_icon_and_cover.set_images(ADDRESS, ["a"], run=run)
        self.assertEqual(result["kept"], [{"page": "a", "side": "icon"}])
        self.assertEqual(result["set"], [{"page": "a", "side": "cover"}])
        self.assertEqual(run.pages["a"]["icon"], OTHER_PHOTO)

    def test_replace_changes_an_image_that_is_there(self):
        run = FakeNtn({"a": {"icon": OTHER_PHOTO, "cover": OTHER_PHOTO}})
        result = set_icon_and_cover.set_images(ADDRESS, ["a"], replace=True, run=run)
        self.assertEqual(len(result["set"]), 2)

    def test_a_page_that_fails_does_not_stop_the_others(self):
        run = FakeNtn({"b": blank()})
        result = set_icon_and_cover.set_images(ADDRESS, ["missing", "b"], run=run)
        self.assertEqual(result["failed"], [{"page": "missing", "error": "page not found"}])
        self.assertEqual(len(result["set"]), 2)

    def test_an_update_that_did_not_stick_is_a_failure(self):
        run = FakeNtn({"a": blank()}, ignore_updates=True)
        result = set_icon_and_cover.set_images(ADDRESS, ["a"], run=run)
        self.assertEqual(result["set"], [])
        self.assertEqual(len(result["failed"]), 2)

    def test_a_replacement_file_that_did_not_stick_is_a_failure(self):
        run = FakeNtn({"a": {"icon": OTHER_PHOTO, "cover": OTHER_PHOTO}}, ignore_updates=True)
        with tempfile.TemporaryDirectory() as folder:
            photo = pathlib.Path(folder) / "shirt.png"
            photo.write_bytes(b"x")
            result = set_icon_and_cover.set_images(str(photo), ["a"], replace=True, run=run)
        self.assertEqual(result["set"], [])

    def test_refuses_an_address_that_expires(self):
        signed = "https://files.example/shirt.png?X-Amz-Expires=3600&X-Amz-Signature=abc"
        with self.assertRaises(ValueError):
            set_icon_and_cover.set_images(signed, ["a"], run=FakeNtn({"a": blank()}))


if __name__ == "__main__":
    unittest.main()
