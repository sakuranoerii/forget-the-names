"""Check the published coded ratings with Python 3.9+. No model or network."""
import csv
import json
from collections import Counter
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parent


def validate():
    for name in ("data", "additional"):
        directory = ROOT / name
        result = json.loads(subprocess.check_output(
            [sys.executable, "-B", str(directory / "recount.py")], cwd=directory))
        reference = json.loads((directory / "summary.json").read_text(encoding="utf-8"))
        if result != reference:
            raise ValueError(f"Recount differs from {name}/summary.json")
        print("Verified", ", ".join(result))

    with (ROOT / "data/h08_tracking.csv").open(encoding="utf-8", newline="") as stream:
        pairs = [(r["review_1"] + r["review_2"], r["final_1"] + r["final_2"])
                 for r in csv.DictReader(stream) if r["category"] == "secondary"]
    transitions = Counter(final for review, final in pairs if review == "LL")
    if (len(pairs) != 32 or transitions != Counter(LL=5, PP=5, FF=1)
            or any(r != "LL" and f == "LL" for r, f in pairs)):
        raise ValueError("Secondary proposal counts disagree with the reported cross-check")
    print("H08 secondary ideas absent in both review readings, grouped by final codes:",
          dict(sorted(transitions.items())))


if __name__ == "__main__":
    validate()
