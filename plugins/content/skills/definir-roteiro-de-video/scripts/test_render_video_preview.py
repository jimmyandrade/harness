import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import render_video_preview as preview  # noqa: E402

FFMPEG = bool(shutil.which("ffmpeg") and shutil.which("ffprobe"))


class SpecTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.base = Path(folder.name).resolve()
        (self.base / "a.mp4").touch()

    def load(self, **spec):
        return preview.load_spec({"source": "a.mp4", **spec}, self.base)

    def test_style_overrides_only_what_is_given(self):
        style, cuts, cover = self.load(style={"fill": "#FF0000"}, cuts=[{"duration": 1}])
        self.assertEqual((style["fill"], style["size"]), ("#FF0000", 76))
        self.assertEqual(cuts[0]["source"], self.base / "a.mp4")
        self.assertIsNone(cover)

    def test_errors_name_the_cut(self):
        for spec, message in (
            ({"cuts": []}, "empty"),
            ({"cuts": [{}]}, 'cut 1: "duration"'),
            ({"cuts": [{"duration": 1, "source": "no.mp4"}]}, "not found"),
            ({"cuts": [{"duration": 1}], "style": {"colour": "x"}}, "unknown style"),
        ):
            with self.subTest(message), self.assertRaisesRegex(preview.SpecError, message):
                self.load(**spec)


class FilterTest(unittest.TestCase):
    image = {"height": 400, "rotation": 0, "x": 10, "y": 20}

    def test_transparent_image_is_cropped_and_not_framed(self):
        chain = preview.image_chain(
            self.image, {"transparent": True, "crop": "5:6:1:2"}, preview.STYLE
        )
        self.assertEqual(chain, "format=rgba,crop=5:6:1:2,scale=-1:400")

    def test_opaque_image_gets_a_frame_and_rotation(self):
        chain = preview.image_chain(
            {**self.image, "rotation": 90}, {"transparent": False, "crop": None}, preview.STYLE
        )
        self.assertIn("pad=iw+32:ih+32:16:16:color=0xFFFFFF", chain)
        self.assertIn("rotate=1.570796:c=none", chain)

    def test_text_goes_over_the_images(self):
        graph = preview.filter_graph(
            {"images": [self.image]}, [{"transparent": False, "crop": None}], preview.STYLE, True
        )
        self.assertIn("[over1][2:v]overlay=0:0", graph)


@unittest.skipUnless(
    FFMPEG and sys.platform == "darwin" and shutil.which("swiftc"), "needs macOS, ffmpeg and swiftc"
)
class RenderTest(unittest.TestCase):
    """Renders a sample made on the spot: one source with sound and one without."""

    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.base = Path(folder.name).resolve()
        self.make("testsrc2=s=1280x720:r=25:d=3", "a.mp4",
                  ["-f", "lavfi", "-i", "sine=d=3", "-shortest"])
        self.make("smptebars=s=720x1280:r=30:d=3", "mute.mp4")
        self.make("color=red:s=300x300", "opaque.png", ["-frames:v", "1"])
        self.make("color=black@0:s=300x300,format=rgba,drawbox=x=50:y=50:w=100:h=200:"
                  "color=green@1:t=fill:replace=1", "cut-out.png", ["-frames:v", "1"])

    def make(self, source, name, extra=()):
        subprocess.run(
            ["ffmpeg", "-loglevel", "error", "-f", "lavfi", "-i", source, *extra,
             str(self.base / name)],
            check=True,
        )

    def test_finds_the_visible_area(self):
        self.assertEqual(
            preview.inspect_image(self.base / "cut-out.png"),
            {"transparent": True, "crop": "100:200:50:50"},
        )
        self.assertFalse(preview.inspect_image(self.base / "opaque.png")["transparent"])

    def test_renders_video_and_cover(self):
        images = [
            {"path": "opaque.png", "x": 300, "y": 1300, "height": 400, "rotation": -8},
            {"path": "cut-out.png", "x": 800, "y": 1300, "height": 500},
        ]
        spec = {
            "source": "a.mp4",
            "cuts": [
                {"start": 0.5, "duration": 1, "text": "Hello 🎄", "textY": 300, "images": images},
                {"source": "mute.mp4", "duration": 1},
            ],
            "cover": {"start": 1, "text": "Cover", "textY": 960},
        }
        (self.base / "spec.json").write_text(json.dumps(spec), encoding="utf-8")
        result = preview.assemble(
            self.base / "spec.json", self.base / "out.mp4", self.base / "cover.jpg"
        )
        probe = json.loads(subprocess.run(
            ["ffprobe", "-v", "error", "-of", "json", "-show_streams", "-show_format",
             result["video"]],
            check=True, capture_output=True, text=True,
        ).stdout)
        video, audio = sorted(probe["streams"], key=lambda s: s["codec_type"], reverse=True)
        self.assertEqual(
            (video["width"], video["height"], video["r_frame_rate"]), (1080, 1920, "30/1")
        )
        self.assertEqual((audio["codec_name"], audio["sample_rate"]), ("aac", "48000"))
        self.assertAlmostEqual(float(probe["format"]["duration"]), 2, delta=0.15)
        self.assertTrue(Path(result["cover"]).stat().st_size)


if __name__ == "__main__":
    unittest.main()
