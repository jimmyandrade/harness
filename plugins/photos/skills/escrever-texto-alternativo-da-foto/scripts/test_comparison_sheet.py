"""Tests for comparison_sheet.py."""

from __future__ import annotations

import json
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from comparison_sheet import build_page  # noqa: E402

SCRIPT = HERE / "comparison_sheet.py"
PIXEL = bytes.fromhex(
    "89504e470d0a1a0a0000000d4948445200000001000000010806000000"
    "1f15c4890000000d49444154789c6360000002000001e221bc330000000049454e44ae426082"
)


def item(image: Path, **changes: str) -> dict[str, str]:
    base = {
        "image": str(image),
        "title": "camisa-frente",
        "current": "Camisa vista de cima, de frente.",
        "suggestion": "Frente da camisa, vista de cima.",
        "problem": "O lado e a câmera se confundem.",
    }
    return {**base, **changes}


class BuildPageTest(unittest.TestCase):
    def setUp(self) -> None:
        self.folder = Path(tempfile.mkdtemp())
        self.image = self.folder / "a.png"
        self.image.write_bytes(PIXEL)

    def test_each_item_carries_its_number_title_and_both_texts(self) -> None:
        page = build_page([item(self.image), item(self.image, title="calça-costas")])
        self.assertIn(">01<", page)
        self.assertIn(">02<", page)
        self.assertIn("camisa-frente", page)
        self.assertIn("calça-costas", page)
        self.assertIn("Camisa vista de cima, de frente.", page)
        self.assertIn("Frente da camisa, vista de cima.", page)
        self.assertIn("O lado e a câmera se confundem.", page)

    def test_the_image_is_embedded_so_the_page_stands_alone(self) -> None:
        page = build_page([item(self.image)])
        self.assertIn("data:image/png;base64,", page)
        self.assertNotIn(str(self.image), page)

    def test_the_image_describes_itself_with_the_suggestion(self) -> None:
        page = build_page([item(self.image)])
        self.assertIn('alt="Frente da camisa, vista de cima."', page)

    def test_text_is_escaped(self) -> None:
        page = build_page([item(self.image, current='Etiqueta com <b> e "aspas".')])
        self.assertIn("Etiqueta com &lt;b&gt; e &quot;aspas&quot;.", page)

    def test_an_item_without_a_suggestion_says_so(self) -> None:
        page = build_page([item(self.image, suggestion="")])
        self.assertIn("Sem sugestão", page)

    def test_the_status_of_the_image_is_shown(self) -> None:
        page = build_page([item(self.image, status="Precisa revisar")])
        self.assertIn("Status da imagem", page)
        self.assertIn("Precisa revisar", page)

    def test_an_item_without_a_status_says_so(self) -> None:
        page = build_page([item(self.image)])
        self.assertIn("Sem status no registro", page)

    def test_a_missing_field_is_refused(self) -> None:
        broken = item(self.image)
        del broken["current"]
        with self.assertRaises(ValueError):
            build_page([broken])

    def test_a_missing_image_is_refused(self) -> None:
        with self.assertRaises(ValueError):
            build_page([item(self.folder / "none.png")])


class CommandLineTest(unittest.TestCase):
    def run_script(self, *arguments: str) -> subprocess.CompletedProcess[str]:
        return subprocess.run([sys.executable, str(SCRIPT), *arguments], capture_output=True, text=True)

    def test_without_arguments_it_prints_the_usage(self) -> None:
        done = self.run_script()
        self.assertEqual(done.returncode, 2)
        self.assertIn("usage:", done.stderr)

    def test_it_writes_the_page(self) -> None:
        folder = Path(tempfile.mkdtemp())
        image = folder / "a.png"
        image.write_bytes(PIXEL)
        items = folder / "items.json"
        items.write_text(json.dumps([item(image)]), encoding="utf-8")
        out = folder / "sheet.html"
        done = self.run_script(str(items), str(out))
        self.assertEqual(done.returncode, 0, done.stderr)
        self.assertIn("camisa-frente", out.read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
