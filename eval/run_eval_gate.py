#!/usr/bin/env python3
"""Check the six research prompts, local routing and score calculation, or generate the evaluation packet."""
from __future__ import annotations
import argparse, json, subprocess, sys
from copy import deepcopy
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import taste_bench as tb


def check_ballots(mapping: dict, sample: dict) -> None:
    """Exercise the full packet and reject a single bad ballot in an otherwise complete run."""
    complete = {judge: {q: deepcopy(answers["Q1"]) for q in mapping} for judge, answers in sample.items()}
    result = tb.score_dual_pool_judgments(mapping, complete)
    assert result["allJudges"]["P"]["evaluationsCount"] == 4 * len(mapping)
    assert result == tb.score_dual_pool_judgments(mapping, {key[-2:]: value for key, value in complete.items()})
    compact = {q: {k: tb.normalize_arm_code(v) for k, v in row.items()} for q, row in mapping.items()}
    alternate = deepcopy(complete)
    first = alternate["Judge_N1"]["Q1"]
    first["Best_Single"] = first.pop("single")
    first["Best_Second_Seat"] = first.pop("second")
    assert result == tb.score_dual_pool_judgments(compact, alternate)

    def reject(data, key=mapping):
        try:
            tb.score_dual_pool_judgments(key, data)
        except ValueError:
            return
        raise AssertionError("Scorer accepted a malformed ballot or blind mapping.")

    reject({k: v for k, v in complete.items() if k != "Judge_N2"})
    reject({**complete, "P1": complete["Judge_P1"]})
    reject({**complete, "Judge_P1": {k: v for k, v in complete["Judge_P1"].items() if k != "Q3"}})
    reject(complete, {**mapping, "Q3": {"A": "D", "B": "P", "X": "C"}})
    reject(complete, {**mapping, "Q3": {"A": "D", "B": "P", "C": "P"}})
    for change in (
        {"single": "C"}, {"single": "X"}, {"second": "D"}, {"Best_Single": "A"},
        {"A": [2] * 3}, {"B": [3] * 5}, {"C": None},
        *({"A": [2, 3, 4, invalid]} for invalid in (0.5, 4.5, 2.8, "3", True, float("nan"), float("inf"))),
    ):
        bad = deepcopy(complete)
        bad["Judge_P2"]["Q5"].update(change)
        reject(bad)
    for field in ("A", "single", "second"):
        bad = deepcopy(complete)
        del bad["Judge_N1"]["Q2"][field]
        reject(bad)


def run_ci() -> dict:
    problems = tb.list_taste_problems()
    validations = [tb.validate_taste_problem(p) for p in problems]
    bad = [v for v in validations if not v["ok"]]
    if bad:
        raise SystemExit(f"Problem validation failed: {bad}")

    # Verify taste_bench bridges to the packaged Node engine
    m_q1 = tb.match_orthogonal_mentors(problems[0]["prompt"], count=3)
    m_q5 = tb.match_orthogonal_mentors(problems[4]["prompt"], count=3)
    engine_mode = tb.get_engine_mode()
    if engine_mode != "node_troupe":
        raise SystemExit(f"Expected taste_bench engine mode 'node_troupe', got {engine_mode!r}")
    if len(m_q1) != 3 or len(m_q5) != 3 or m_q1 == m_q5:
        raise SystemExit(f"taste_bench mentor matching looks degenerate: Q1={m_q1}, Q5={m_q5}")

    pkt = tb.build_dual_pool_evaluation_packet()
    q1_map = {"Q1": pkt["blindMapping"]["Q1"]}
    synth = {
        "Judge_N1": {"Q1": {"A": [3.0, 3.0, 3.0, 3.0], "B": [4.0, 4.0, 4.0, 4.0], "C": [3.5, 3.5, 3.5, 3.5], "single": "B", "second": "C"}},
        "Judge_N2": {"Q1": {"A": [3.0, 3.0, 3.0, 3.0], "B": [4.0, 4.0, 4.0, 4.0], "C": [3.5, 3.5, 3.5, 3.5], "single": "B", "second": "C"}},
        "Judge_P1": {"Q1": {"A": [2.5, 2.5, 2.5, 2.5], "B": [4.0, 4.0, 4.0, 4.0], "C": [3.0, 3.0, 3.0, 3.0], "single": "B", "second": "C"}},
        "Judge_P2": {"Q1": {"A": [2.5, 2.5, 2.5, 2.5], "B": [4.0, 4.0, 4.0, 4.0], "C": [3.0, 3.0, 3.0, 3.0], "single": "B", "second": "C"}},
    }
    rt = tb.score_dual_pool_judgments(q1_map, synth)
    assert rt["ok"] and rt["shannonGibsonMetrics"]["deltaPortraitNetGain"] == 4.0

    check_ballots(pkt["blindMapping"], synth)

    pkg = HERE.parent / "dsh-cognition-profile"
    subprocess.run(["node", "--test"], cwd=pkg, check=True, stdout=sys.stderr)
    subprocess.run(["node", "scripts/smoke.mjs"], cwd=pkg, check=True, stdout=sys.stderr)
    return {
        "ok": True,
        "mode": "ci",
        "version": json.loads((HERE.parent / "dsh-cognition-profile/package.json").read_text(encoding="utf-8"))["version"],
        "problemsValidated": len(problems),
        "tasteBenchEngineMode": engine_mode,
        "codecRoundTrip": "pass",
        "failLoudGuard": "pass",
        "nodeTests": "pass",
        "smoke": "pass",
    }


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--mode", choices=["ci", "release"], default="ci")
    args = ap.parse_args()
    out = run_ci() if args.mode == "ci" else tb.build_dual_pool_evaluation_packet()
    print(json.dumps(out, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
