"""Weights of the image tools: start, add a tool and learn from the person's choice.

The weights are between 0 and 1 and always sum to 1. A choice pulls the chosen
tool up with a moving average, so the sum stays 1 without a second step.
"""

from __future__ import annotations

import argparse
import json
import sys

PRECISION = 4
TOLERANCE = 0.001
STEP = 0.2
ADJUSTED_FACTOR = 0.5


def _round_to_one(weights: dict[str, float], anchor: str) -> dict[str, float]:
    """Round each weight and give the rounding remainder to the anchor tool."""
    rounded = {name: round(value, PRECISION) for name, value in weights.items()}
    remainder = round(1.0 - sum(rounded.values()), PRECISION)
    rounded[anchor] = round(rounded[anchor] + remainder, PRECISION)
    return rounded


def check_sum(weights: dict[str, float]) -> None:
    if abs(sum(weights.values()) - 1.0) > TOLERANCE:
        raise ValueError(f"the weights sum to {sum(weights.values()):.4f}, not 1")


def start(tools: list[str]) -> dict[str, float]:
    """Equal weights, 1 over the number of tools. Learning needs two or more."""
    if len(set(tools)) < 2:
        raise ValueError("learning needs two or more tools")
    weights = {name: 1 / len(tools) for name in tools}
    return _round_to_one(weights, tools[0])


def add_tool(weights: dict[str, float], name: str) -> dict[str, float]:
    """A new tool enters at 1 over n and the others scale down to keep the sum 1."""
    check_sum(weights)
    if name in weights:
        raise ValueError(f"{name} is already in the list")
    n = len(weights) + 1
    entry = 1 / n
    scaled = {tool: value * (1 - entry) for tool, value in weights.items()}
    scaled[name] = entry
    return _round_to_one(scaled, name)


def update(
    weights: dict[str, float], chosen: str | None, kind: str, step: float = STEP
) -> dict[str, float]:
    """New weights after the person's answer.

    `approved` pulls the chosen tool with the full step, `adjusted` with half of
    it, and `rejected` (nothing was chosen) leaves the weights as they were.
    """
    check_sum(weights)
    if kind == "rejected":
        return dict(weights)
    if kind not in ("approved", "adjusted"):
        raise ValueError(f"unknown kind: {kind}")
    if chosen not in weights:
        raise ValueError(f"{chosen} is not in the list")
    push = step * (ADJUSTED_FACTOR if kind == "adjusted" else 1)
    new = {
        name: (1 - push) * value + (push if name == chosen else 0)
        for name, value in weights.items()
    }
    return _round_to_one(new, chosen)


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)

    s = sub.add_parser("start")
    s.add_argument("--tools", required=True, help="JSON list of tool names")

    a = sub.add_parser("add")
    a.add_argument("--weights", required=True, help="JSON object name -> weight")
    a.add_argument("--tool", required=True)

    u = sub.add_parser("update")
    u.add_argument("--weights", required=True, help="JSON object name -> weight")
    u.add_argument("--chosen", default=None)
    u.add_argument("--kind", required=True, choices=["approved", "adjusted", "rejected"])
    u.add_argument("--step", type=float, default=STEP)

    args = parser.parse_args(argv)
    try:
        if args.command == "start":
            result = start(json.loads(args.tools))
        elif args.command == "add":
            result = add_tool(json.loads(args.weights), args.tool)
        else:
            result = update(json.loads(args.weights), args.chosen, args.kind, args.step)
    except ValueError as error:
        print(f"error: {error}", file=sys.stderr)
        return 1
    print(json.dumps(result, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
