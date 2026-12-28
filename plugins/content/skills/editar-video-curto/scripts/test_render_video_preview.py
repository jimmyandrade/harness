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
# Sample zones of the tests. The skill takes the real ones from its parameters.
ZONES = {
    "top": 100, "bottom": 1700, "left": 100, "right": 900, "textY": 1000,
    "textCentre": [900, 1200], "imageBoxes": [[150, 500], [1100, 1600]], "eyesY": 600,
    "minFontShare": 0.5,
}
# Sample frame and text style of the tests, different from the real ones for the same reason.
FRAME = {"width": 720, "height": 1280, "fps": 25}
STYLE = {
    "font": "", "size": 50, "fill": "#FFFFFF", "stroke": "#000000", "strokeWidth": 20,
    "frameColor": "#FFFFFF", "frameWidth": 10,
}
BASE = {"zones": ZONES, "frame": FRAME, "style": STYLE}


class SpecTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.base = Path(folder.name).resolve()
        (self.base / "a.mp4").touch()

    def load(self, **spec):
        return preview.load_spec({"source": "a.mp4", **BASE, **spec}, self.base)[:3]

    def test_style_comes_from_the_spec(self):
        style, cuts, cover = self.load(style={**STYLE, "fill": "#FF0000"}, cuts=[{"duration": 1}])
        self.assertEqual((style["fill"], style["size"]), ("#FF0000", 50))
        self.assertEqual(cuts[0]["source"], self.base / "a.mp4")
        self.assertIsNone(cover)

    def test_errors_name_the_cut(self):
        for spec, message in (
            ({"cuts": []}, "empty"),
            ({"cuts": [{}]}, 'cut 1: "duration"'),
            ({"cuts": [{"duration": 1, "source": "no.mp4"}]}, "not found"),
            ({"cuts": [{"duration": 1}], "style": {**STYLE, "colour": "x"}}, "unknown style"),
        ):
            with self.subTest(message), self.assertRaisesRegex(preview.SpecError, message):
                self.load(**spec)

    def test_frame_and_style_come_from_the_spec_and_are_all_required(self):
        cuts = [{"duration": 1}]
        for spec, message in (
            ({"frame": None}, '"frame" is missing'),
            ({"frame": {"width": 720, "height": 1280}}, '"frame" is missing: fps'),
            ({"frame": {**FRAME, "width": 721}}, '"width" must be an even'),
            ({"frame": {**FRAME, "extra": 1}}, "unknown frame keys: extra"),
            ({"style": None}, '"style" is missing'),
            ({"style": {k: v for k, v in STYLE.items() if k != "size"}}, '"style" is missing: size'),
            ({"style": {**STYLE, "size": "1"}}, '"size"'),
        ):
            with self.subTest(message), self.assertRaisesRegex(preview.SpecError, message):
                self.load(cuts=cuts, **spec)

    def test_zones_come_from_the_spec_and_are_all_required(self):
        cuts = [{"duration": 1}]
        without = {k: v for k, v in ZONES.items() if k != "eyesY"}
        for zones, message in (
            (None, '"zones" is missing'),
            (without, "missing: eyesY"),
            ({**ZONES, "extra": 1}, "unknown zone keys: extra"),
            ({**ZONES, "textCentre": [1]}, '"textCentre"'),
            ({**ZONES, "imageBoxes": []}, '"imageBoxes"'),
            ({**ZONES, "top": "1"}, '"top"'),
        ):
            with self.subTest(message), self.assertRaisesRegex(preview.SpecError, message):
                self.load(cuts=cuts, zones=zones)


class CaptionTest(unittest.TestCase):
    """The spoken caption has its own style, apart from the lettering."""

    caption = {"font": "", "size": 36, "fill": "#FFFFFF", "stroke": "#000000",
               "strokeWidth": 0, "box": "#000000"}

    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.base = Path(folder.name).resolve()
        (self.base / "a.mp4").touch()

    def load(self, **spec):
        return preview.load_spec({"source": "a.mp4", **BASE, **spec}, self.base)

    def test_a_caption_needs_its_own_style(self):
        with self.assertRaisesRegex(preview.SpecError, '"captionStyle" is missing'):
            self.load(cuts=[{"duration": 1, "caption": "Hi"}])

    def test_caption_style_is_apart_from_the_lettering(self):
        style, cuts, *_ = self.load(
            captionStyle=self.caption, cuts=[{"duration": 1, "caption": "Hi"}]
        )
        self.assertEqual((style["size"], style["caption"]["size"]), (50, 36))
        self.assertEqual((cuts[0]["captionY"], style["caption"]["maxWidth"]), (1000, 800))

    def test_caption_outside_the_middle_band(self):
        shot = {"lettering": [], "caption": "Hi", "captionY": 1700, "images": []}
        found = preview.zone_warnings(shot, [], {**STYLE, "maxWidth": 800}, "cut 1", ZONES)
        self.assertIn('"captionY" 1700', found[0])


class FilterTest(unittest.TestCase):
    image = {"height": 400, "rotation": 0, "x": 10, "y": 20}

    def test_transparent_image_is_cropped_and_not_framed(self):
        chain = preview.image_chain(
            self.image, {"transparent": True, "crop": "5:6:1:2"}, STYLE
        )
        self.assertEqual(chain, "format=rgba,crop=5:6:1:2,scale=-1:400")

    def test_opaque_image_gets_a_frame_and_rotation(self):
        chain = preview.image_chain(
            {**self.image, "rotation": 90}, {"transparent": False, "crop": None}, STYLE
        )
        self.assertIn("pad=iw+20:ih+20:10:10:color=0xFFFFFF", chain)
        self.assertIn("rotate=1.570796:c=none", chain)

    def test_text_goes_over_the_images(self):
        graph = preview.filter_graph(
            {"images": [self.image]}, [{"transparent": False, "crop": None}], STYLE, True, FRAME
        )
        self.assertIn("[over1][2:v]overlay=0:0", graph)
        self.assertIn("crop=720:1280,setsar=1,fps=25", graph)


class FaceTest(unittest.TestCase):
    """The face of a cut moves the text: no block covers it, and off centre is then fine."""

    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.base = Path(folder.name).resolve()
        (self.base / "a.mp4").touch()

    def load(self, cut):
        spec = {"source": "a.mp4", **BASE, "cuts": [{"duration": 1, **cut}]}
        return preview.load_spec(spec, self.base)[1][0]

    def warnings(self, **cut):
        return preview.zone_warnings(
            self.load(cut), [], {**STYLE, "maxWidth": 800}, "cut 1", ZONES
        )

    def test_text_may_be_split_in_blocks(self):
        cut = self.load({"text": [{"text": "First.", "textY": 300}, {"text": "Second."}]})
        self.assertEqual(
            [(b["text"], b["textY"]) for b in cut["lettering"]],
            [("First.", 300), ("Second.", 1000)],
        )

    def test_errors_name_the_block_and_the_face(self):
        for cut, message in (
            ({"text": [{"textY": 300}]}, 'cut 1, text 1: "text"'),
            ({"text": [{"text": "a", "textY": "1"}]}, 'cut 1, text 1: "textY"'),
            ({"face": [500]}, 'cut 1: "face"'),
        ):
            with self.subTest(message), self.assertRaisesRegex(preview.SpecError, message):
                self.load(cut)

    def test_off_centre_is_fine_when_the_face_takes_the_middle(self):
        self.assertEqual(self.warnings(face=[800, 1300], text="Hi", textY=300), [])

    def test_off_centre_still_warns_when_the_face_leaves_the_middle_free(self):
        self.assertIn('"textY" 300', self.warnings(face=[1300, 1600], text="Hi", textY=300)[0])


class ZoneTest(unittest.TestCase):
    """The Reel zones: warnings for text and images that fall under the app interface."""

    opaque = {"transparent": False, "crop": None, "size": (600, 400)}

    def image(self, **values):
        return {"path": Path("p.png"), "x": 540, "y": 1325, "height": 300, "rotation": 0, **values}

    def warnings(self, text="Hi", text_y=1000, images=(), style=(), zones=ZONES):
        lettering = [{"text": text, "textY": text_y}] if text else []
        shot = {"lettering": lettering, "images": list(images)}
        return preview.zone_warnings(
            shot, [self.opaque] * len(images),
            {**STYLE, "maxWidth": 800, **dict(style)}, "cut 1", zones,
        )

    def test_text_height_and_width_default_to_the_zones(self):
        with tempfile.TemporaryDirectory() as folder:
            (Path(folder) / "a.mp4").touch()
            style, cuts, *_ = preview.load_spec(
                {"source": "a.mp4", **BASE, "cuts": [{"duration": 1, "text": "Hi"}]}, Path(folder)
            )
        self.assertEqual((cuts[0]["lettering"], style["maxWidth"]), ([{"text": "Hi", "textY": 1000}], 800))

    def test_inside_the_zones_there_is_no_warning(self):
        self.assertEqual(self.warnings(images=[self.image()]), [])
        self.assertEqual(self.warnings(images=[self.image(y=325, height=150)]), [])

    def test_text_outside_the_middle_band_or_too_wide(self):
        self.assertIn('"textY" 1700', self.warnings(text_y=1700)[0])
        self.assertIn('"maxWidth" 940', self.warnings(style={"maxWidth": 940})[0])
        wider = {**ZONES, "textCentre": [900, 1800]}
        self.assertEqual(self.warnings(text_y=1700, zones=wider), [])
        self.assertEqual(self.warnings(text="", text_y=1700), [])

    def test_image_in_a_margin_or_outside_both_boxes(self):
        for values in ({"x": 300}, {"y": 800}, {"y": 1550}, {"rotation": 45}):
            with self.subTest(values):
                self.assertIn("cut 1, image 1", self.warnings(images=[self.image(**values)])[0])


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
            {"transparent": True, "crop": "100:200:50:50", "size": (100, 200)},
        )
        self.assertFalse(preview.inspect_image(self.base / "opaque.png")["transparent"])

    def test_never_wraps_and_shrinks_the_font_instead(self):
        drawer = preview.build_drawer(self.base)
        style = {**STYLE, "maxWidth": 500}

        def draw(text):
            shot = {"text": text, "textY": ZONES["textY"]}
            return preview.draw_text(shot, style, FRAME, drawer, self.base / "t.png", [])

        short = draw("Hi")
        long = draw("a-very-long-hyphenated-word and more words that would have wrapped")
        two = draw("Hi\nthere")
        self.assertTrue(preview.too_small(long["size"], style, 2 / 3))
        self.assertFalse(preview.too_small(short["size"], style, 2 / 3))
        self.assertEqual(short["size"], 50)
        self.assertLess(long["size"], 50)
        self.assertLess(long["height"], short["height"])
        self.assertAlmostEqual(two["height"], 2 * short["height"], delta=4)

    def test_text_and_caption_box_stay_inside_lopsided_zones(self):
        drawer = preview.build_drawer(self.base)
        zones = {**ZONES, "left": 80, "right": 500}
        for kind, look in (("text", STYLE), ("caption", CaptionTest.caption)):
            style = {**look, "maxWidth": 420}
            shot = {kind: "a line long enough to take the whole width", f"{kind}Y": 640}
            layer = self.base / f"{kind}.png"
            drawn = preview.draw_text(shot, style, FRAME, drawer, layer, [], kind, zones)
            wide, high, left, top = map(int, preview.inspect_image(layer)["crop"].split(":"))
            self.assertGreaterEqual(left, 80 - 2, kind)
            self.assertLessEqual(left + wide, 500 + 2, kind)
            self.assertAlmostEqual(left + wide / 2, 290, delta=6, msg=kind)
            self.assertGreaterEqual(drawn["height"] + 2, high, kind)

    def test_draws_a_caption_box_and_warns_when_it_overlaps_the_lettering(self):
        spec = {
            "source": "a.mp4",
            **BASE,
            "captionStyle": CaptionTest.caption,
            "cuts": [{"duration": 1, "text": "Big words", "caption": "spoken words"}],
        }
        (self.base / "spec.json").write_text(json.dumps(spec), encoding="utf-8")
        result = preview.assemble(self.base / "spec.json", self.base / "out.mp4")
        self.assertIn("overlap", " ".join(result["warnings"]))
        self.assertEqual([t["kind"] for t in result["texts"]], ["text", "caption"])

    def test_warns_for_every_block_that_covers_the_face_or_another_block(self):
        spec = {
            "source": "a.mp4",
            **BASE,
            "cuts": [{
                "duration": 1, "face": [800, 1100],
                "text": [{"text": "Top", "textY": 300}, {"text": "Middle", "textY": 950},
                         {"text": "Also top", "textY": 310}],
            }],
        }
        (self.base / "spec.json").write_text(json.dumps(spec), encoding="utf-8")
        result = preview.assemble(self.base / "spec.json", self.base / "out.mp4")
        found = " | ".join(result["warnings"])
        self.assertIn('text at 950 covers the face', found)
        self.assertNotIn('text at 300 covers the face', found)
        self.assertIn("overlap", found)
        self.assertEqual([t["kind"] for t in result["texts"]], ["text"] * 3)

    def test_renders_video_and_cover(self):
        images = [
            {"path": "opaque.png", "x": 300, "y": 1300, "height": 400, "rotation": -8},
            {"path": "cut-out.png", "x": 800, "y": 1300, "height": 500},
        ]
        spec = {
            "source": "a.mp4",
            **BASE,
            "cuts": [
                {"start": 0.5, "duration": 1, "text": "Hello 🎄", "textY": 300, "images": images},
                {"source": "mute.mp4", "duration": 1},
            ],
            "cover": {"start": 1, "text": "Cover", "textY": 960},
        }
        (self.base / "spec.json").write_text(json.dumps(spec), encoding="utf-8")
        result = preview.assemble(
            self.base / "spec.json", self.base / "out.mp4", self.base / "cover.jpg",
            self.base / "check",
        )
        self.assertEqual(
            [Path(p).name for p in result["checks"]], ["cut001.jpg", "cut002.jpg", "cover.jpg"]
        )
        self.assertTrue(all(Path(p).stat().st_size for p in result["checks"]))
        probe = json.loads(subprocess.run(
            ["ffprobe", "-v", "error", "-of", "json", "-show_streams", "-show_format",
             result["video"]],
            check=True, capture_output=True, text=True,
        ).stdout)
        video, audio = sorted(probe["streams"], key=lambda s: s["codec_type"], reverse=True)
        self.assertEqual(
            (video["width"], video["height"], video["r_frame_rate"]), (720, 1280, "25/1")
        )
        self.assertEqual((audio["codec_name"], audio["sample_rate"]), ("aac", "48000"))
        self.assertAlmostEqual(float(probe["format"]["duration"]), 2, delta=0.15)
        self.assertTrue(Path(result["cover"]).stat().st_size)


if __name__ == "__main__":
    unittest.main()
