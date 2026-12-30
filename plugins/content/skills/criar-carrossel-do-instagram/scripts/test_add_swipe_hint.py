import contextlib
import io
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import add_swipe_hint as hint  # noqa: E402

FFMPEG = bool(shutil.which("ffmpeg") and shutil.which("ffprobe"))
SIZE = (360, 480)


class FiltersTest(unittest.TestCase):
    def test_refuses_an_edge_that_covers_the_arrow(self):
        with self.assertRaisesRegex(hint.HintError, "covers the arrow"):
            hint.filters(SIZE, (60, 20), (20, 20), 180, 10, 6, 18)

    def test_refuses_a_call_wider_than_the_slide(self):
        with self.assertRaisesRegex(hint.HintError, "do not fit"):
            hint.filters(SIZE, (400, 20), (20, 20), 180, 22, 6, 18)

    def test_image_has_no_movement(self):
        self.assertNotIn("mod(t", hint.filters(SIZE, (60, 20), (20, 20), 180, 22, 6, 0))


@unittest.skipUnless(FFMPEG, "needs ffmpeg and ffprobe")
class RenderTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.folder = Path(folder.name)
        self.draw("slide.png", "blue", SIZE)
        self.draw("next.png", "red", SIZE)
        self.draw("word.png", "white", (60, 20))
        self.draw("arrow.png", "white", (20, 20))

    def draw(self, name, color, size):
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i",
                        f"color={color}:s={size[0]}x{size[1]}", "-frames:v", "1", str(self.folder / name)], check=True)

    def run_script(self, output, *extra):
        out, err = io.StringIO(), io.StringIO()
        paths = [str(self.folder / name) for name in ("slide.png", output)]
        calls = ["--word", str(self.folder / "word.png"), "--arrow", str(self.folder / "arrow.png")]
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            code = hint.main([*paths, *calls, *extra])
        return code, out.getvalue(), err.getvalue()

    def pixel(self, name, x, y, at=0):
        done = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", str(at), "-i", str(self.folder / name),
                               "-frames:v", "1", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"],
                              capture_output=True, check=True)
        start = (y * SIZE[0] + x) * 3
        return tuple(done.stdout[start:start + 3])

    def assert_color(self, pixel, name):
        red, green, blue = pixel
        self.assertEqual({"red": (True, False, False), "blue": (False, False, True), "white": (True, True, True)}[name],
                         (red > 200, green > 200, blue > 200), pixel)

    def test_only_the_edge_of_the_next_slide_comes_in(self):
        code, out, err = self.run_script("slide.mp4", "--next", str(self.folder / "next.png"))
        self.assertEqual(0, code, err)
        self.assertEqual((18, 6), (json.loads(out)["sheet"], json.loads(out)["seconds"]))
        self.assert_color(self.pixel("slide.mp4", 355, 400, 0), "blue")
        self.assert_color(self.pixel("slide.mp4", 355, 400, 1.7), "red")
        self.assert_color(self.pixel("slide.mp4", 355, 400, 5.9), "blue")
        # The photo stays where it is, and the call is there from the first frame.
        for at in (0, 1.7):
            self.assert_color(self.pixel("slide.mp4", 180, 400, at), "blue")
            self.assert_color(self.pixel("slide.mp4", 280, 182, at), "white")

    def test_image_version_shows_the_call_and_nothing_of_the_next_slide(self):
        code, _, err = self.run_script("still.png")
        self.assertEqual(0, code, err)
        self.assert_color(self.pixel("still.png", 280, 182), "white")
        self.assert_color(self.pixel("still.png", 358, 400), "blue")

    def test_never_replaces_the_source_image(self):
        code, _, err = self.run_script("slide.png")
        self.assertEqual(1, code)
        self.assertIn("would replace", err)

    def test_video_needs_the_next_slide(self):
        code, _, err = self.run_script("slide.mp4")
        self.assertEqual(1, code)
        self.assertIn("--next", err)


if __name__ == "__main__":
    unittest.main()
