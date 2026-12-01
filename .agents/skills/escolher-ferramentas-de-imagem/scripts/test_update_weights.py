"""Tests for update_weights.py."""

from __future__ import annotations

import json
import subprocess
import sys
import unittest
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))

from update_weights import add_tool, start, update  # noqa: E402

SCRIPT = HERE / "update_weights.py"


def total(weights: dict[str, float]) -> float:
    return round(sum(weights.values()), 4)


class StartTest(unittest.TestCase):
    def test_splits_the_weight_equally_and_sums_to_one(self) -> None:
        weights = start(["A", "B", "C"])
        self.assertEqual(total(weights), 1.0)
        self.assertAlmostEqual(weights["A"], 0.3334, places=4)

    def test_needs_two_tools_to_learn(self) -> None:
        with self.assertRaises(ValueError):
            start(["A"])


class UpdateTest(unittest.TestCase):
    def test_approved_pulls_the_chosen_up_and_keeps_the_sum(self) -> None:
        weights = {"A": 0.5, "B": 0.5}
        new = update(weights, "A", "approved")
        self.assertEqual(new, {"A": 0.6, "B": 0.4})
        self.assertEqual(total(new), 1.0)

    def test_adjusted_pushes_half_as_much(self) -> None:
        new = update({"A": 0.5, "B": 0.5}, "A", "adjusted")
        self.assertEqual(new, {"A": 0.55, "B": 0.45})

    def test_rejected_leaves_the_weights_as_they_were(self) -> None:
        weights = {"A": 0.7, "B": 0.3}
        self.assertEqual(update(weights, None, "rejected"), weights)

    def test_sum_is_one_after_many_rounds_with_three_tools(self) -> None:
        weights = start(["A", "B", "C"])
        for pick in ["A", "B", "A", "C", "A", "A", "B"]:
            weights = update(weights, pick, "approved")
            self.assertEqual(total(weights), 1.0)

    def test_no_weight_reaches_zero(self) -> None:
        weights = {"A": 0.5, "B": 0.5}
        for _ in range(30):
            weights = update(weights, "A", "approved")
        self.assertGreater(weights["B"], 0)

    def test_unknown_tool_is_refused(self) -> None:
        with self.assertRaises(ValueError):
            update({"A": 0.5, "B": 0.5}, "Z", "approved")

    def test_weights_that_do_not_sum_to_one_are_refused(self) -> None:
        with self.assertRaises(ValueError):
            update({"A": 0.5, "B": 0.4}, "A", "approved")


class AddToolTest(unittest.TestCase):
    def test_new_tool_starts_at_one_over_n_and_the_others_scale_down(self) -> None:
        new = add_tool({"A": 0.6, "B": 0.4}, "C")
        self.assertEqual(total(new), 1.0)
        self.assertAlmostEqual(new["C"], 0.3333, places=4)
        self.assertGreater(new["A"], new["B"])


class CliTest(unittest.TestCase):
    def test_prints_the_new_weights_as_json(self) -> None:
        run = subprocess.run(
            [sys.executable, "-I", str(SCRIPT), "update", "--weights", '{"A":0.5,"B":0.5}',
             "--chosen", "A", "--kind", "approved"],
            capture_output=True, text=True, check=True,
        )
        self.assertEqual(json.loads(run.stdout), {"A": 0.6, "B": 0.4})

    def test_exits_with_an_error_when_the_sum_is_wrong(self) -> None:
        run = subprocess.run(
            [sys.executable, "-I", str(SCRIPT), "update", "--weights", '{"A":0.9,"B":0.4}',
             "--chosen", "A", "--kind", "approved"],
            capture_output=True, text=True,
        )
        self.assertNotEqual(run.returncode, 0)


if __name__ == "__main__":
    unittest.main()
