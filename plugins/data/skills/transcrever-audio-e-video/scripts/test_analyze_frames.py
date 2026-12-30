import unittest

from analyze_frames import content, find_chrome, normalize, similar, words


class NormalizeTest(unittest.TestCase):
    def test_drops_icons_read_in_front_of_a_tab(self):
        self.assertEqual(normalize("• Peça ao Gemini"), normalize("* Peça ao Gemini"))
        self.assertEqual(normalize("La Workspace"), normalize("Workspace"))

    def test_keeps_a_bracketed_title(self):
        self.assertEqual(normalize("[2026] Visão de futuro"), "[2026] visão de futuro")


class ChromeTest(unittest.TestCase):
    def setUp(self):
        self.frames = [
            ["• Peça ao Gemini", "Docs", "15:47 | call", "Home banner"],
            ["* Peça ao Gemini", "Docs", "15:48 | call", "Home banner"],
            ["Peça ao Gemini", "M Docs", "15:49 | call", "Chat: scroll problem"],
            ["• Peça ao Gemini", "Docs", "15:50 | call", "Chat: video limits"],
        ]

    def test_finds_lines_on_most_frames(self):
        chrome = find_chrome(self.frames, 0.5)
        self.assertIn("peça ao gemini", chrome)
        self.assertIn("docs", chrome)
        self.assertNotIn("chat: video limits", chrome)

    def test_needs_four_frames(self):
        self.assertEqual(find_chrome(self.frames[:3], 0.5), set())

    def test_content_keeps_what_changes(self):
        chrome = find_chrome(self.frames, 0.5)
        self.assertEqual(content(self.frames[3], chrome), ["15:50 | call", "Chat: video limits"])


class SimilarTest(unittest.TestCase):
    def test_the_call_clock_does_not_make_frames_differ(self):
        a = words(["15:47 | call", "Home banner with video"])
        b = words(["15:48 | call", "Home banner with video"])
        self.assertEqual(similar(a, b), 1.0)

    def test_new_text_makes_frames_differ(self):
        a = words(["Home banner with video"])
        b = words(["Chat: the scroll is the problem"])
        self.assertLess(similar(a, b), 0.2)


if __name__ == "__main__":
    unittest.main()
