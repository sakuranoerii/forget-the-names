"""Recount the H08 and H24 tables using only the accompanying CSV files."""

import argparse
import csv
import json
from collections import Counter
from itertools import product
from math import comb
from pathlib import Path
from statistics import mean

HERE = Path(__file__).resolve().parent
VERSIONS = ("2.3.0", "2.3.1", "2.3.2")
ARMS8 = VERSIONS + ("profile_free", "direct")
ARMS24 = VERSIONS + ("deletion", "technical", "direct")
Q8, Q24 = range(1, 9), range(1, 25)
CATEGORIES = ("focal", "secondary", "review_added")
CODES = set("FPLR")


def rows(name):
    with (HERE / name).open(encoding="utf-8", newline="") as f:
        return list(csv.DictReader(f))


def require(test, message):
    if not test:
        raise ValueError(message)


def index(records, expected, *columns):
    result = {(int(r["question"]), *(r[k] for k in columns)): r for r in records}
    require(len(records) == len(result) and set(result) == set(expected),
            f"Missing, duplicate or unexpected records for {columns}")
    return result


def rankings(records, questions, arms, columns=("rank_1", "rank_2"), key="arm"):
    table = index(records, product(questions, arms), key)
    ranks = {k: tuple(float(r[c]) for c in columns) for k, r in table.items()}
    for q, j in product(questions, range(len(columns))):
        counts = Counter(ranks[q, a][j] for a in arms)
        start = 1
        for rank, number in sorted(counts.items()):
            require(rank == start + (number - 1) / 2, f"Invalid midrank at question {q}")
            start += number
    means = {a: mean(mean(ranks[q, a]) for q in questions) for a in arms}
    return ranks, means


def tracking(records, questions, arms, categories=None):
    if categories:
        table = index(records, product(questions, arms, categories), "arm", "category")
    else:
        table = index(records, product(questions, arms), "arm")
    pairs = {}
    for key, row in table.items():
        selected = row.get("selected", "1")
        require(selected in ("0", "1"), f"Invalid selection at {key}")
        for j in ("1", "2"):
            stages = [row[f"{stage}_{j}"] for stage in ("review", "follow_up", "final")]
            if selected == "0":
                require(stages == ["-"] * 3, f"Unexpected ratings at {key}")
            else:
                review, follow, final = stages
                require({review, final} <= CODES and follow in CODES | {"-"},
                        f"Invalid tracking codes at {key}")
        if selected == "1":
            pairs[key] = row["final_1"] + row["final_2"]
    return pairs


def retention(pairs):
    counts = Counter(pairs)
    n = sum(counts.values())
    agreement = sum(counts[x + x] for x in CODES)
    return dict(n=n, both_F=counts["FF"], both_P=counts["PP"],
                both_L=counts["LL"], both_R=counts["RR"], discordant=n - agreement,
                agreement=agreement, both_F_or_P=sum(counts[x] for x in ("FF", "FP", "PF", "PP")),
                pairs=dict(sorted(counts.items())))


def sign(x):
    return (x > 0) - (x < 0)


def wtl(differences):
    counts = Counter(map(sign, differences))
    return [counts[1], counts[0], counts[-1]]


def compare(ranks, questions, a, b):
    differences = [mean(ranks[q, b]) - mean(ranks[q, a]) for q in questions]
    w, t, l = wtl(differences)
    n = w + l
    p = min(1.0, 2 * sum(comb(n, k) for k in range(min(w, l) + 1)) / 2**n)
    return dict(wtl=[w, t, l], mean_rank_advantage=mean(differences),
                two_sided_sign_p_unadjusted=p)


def h08():
    ranks, means = rankings(rows("h08_ranks.csv"), Q8, ARMS8)
    pairs = tracking(rows("h08_tracking.csv"), Q8, ARMS8[:-1], CATEGORIES)
    results = {}
    for c in CATEGORIES:
        results[c] = {"all": retention(pairs[q, a, c] for q, a in product(Q8, ARMS8[:-1]))}
        results[c].update({a: retention(pairs[q, a, c] for q in Q8) for a in ARMS8[:-1]})
    top = [(q, a) for q, a in product(Q8, ARMS8[:-1]) if ranks[q, a] == (1, 1)]
    post_hoc = dict(
        n=len(top),
        runs=[dict(question=q, arm=a, **{c: pairs[q, a, c] for c in CATEGORIES})
              for q, a in top],
        counts={c: retention(pairs[q, a, c] for q, a in top) for c in CATEGORIES})
    rewrites = ("original", "same_prompt", "retention_prompt")
    rewrite_rows = rows("h08_rewrites.csv")
    _, rewrite_means = rankings(rewrite_rows, Q8, rewrites, ("rank",), "version")
    require(all(r[c] in CODES for r in rewrite_rows for c in CATEGORIES),
            "Invalid rewrite code")
    full = {v: {c: sum(r[c] == "F" for r in rewrite_rows if r["version"] == v)
                for c in CATEGORIES} for v in rewrites}
    return dict(final_mean_ranks=means, final_tracking=results,
                post_hoc_unanimous_rank_1=post_hoc,
                comparisons={f"2.3.2 vs {b}": compare(ranks, Q8, "2.3.2", b)
                             for b in ("profile_free", "direct")},
                separate_rewrite_mean_ranks=rewrite_means, separate_rewrite_single_rater_F=full)


def follow_up(ranks):
    table = index(rows("h24_deletion.csv"), product(Q24))
    old, new = [], []
    for q in Q24:
        row = table[q,]
        initial = [sign(a - b) for a, b in zip(ranks[q, "2.3.2"], ranks[q, "deletion"])]
        require(initial == [int(row[f"original_{j}"]) for j in (1, 2)],
                f"Original preferences disagree with final ranks at question {q}")
        repeat = [int(row[f"repeat_{j}"]) for j in (1, 2)]
        require(set(repeat) <= {-1, 0, 1}, f"Invalid repeat preferences at question {q}")
        old.append(mean(initial))
        new.append(mean(repeat))
    products = [x * y for x, y in zip(old, new)]
    return dict(original_reader_preferences_wtl=wtl(old), repeat_pair_wtl=wtl(new),
                same_nonzero_direction=sum(x > 0 for x in products),
                direction_reversed=sum(x < 0 for x in products),
                tied_in_at_least_one_round=products.count(0))


def h24():
    data = rows("h24_ranks.csv")
    require({r["pool"] for r in data} == {"draft", "redraft", "final"}, "Unknown pool")
    panels = {}
    for pool in ("draft", "redraft", "final"):
        arms = ARMS24 if pool == "final" else ARMS24[:-1]
        panels[pool] = rankings([r for r in data if r["pool"] == pool], Q24, arms)
    means = {pool: panel[1] for pool, panel in panels.items()}
    ranks = panels["final"][0]
    contrasts = [("2.3.1", "2.3.0"), ("2.3.1", "2.3.2"), ("2.3.2", "direct"),
                 ("deletion", "2.3.2"), ("technical", "2.3.2")]
    comparisons = {f"{a} vs {b}": compare(ranks, Q24, a, b) for a, b in contrasts}
    # The two version comparisons and the two passage interventions form separate families.
    for family in (contrasts[:2], contrasts[3:]):
        tests = [comparisons[f"{a} vs {b}"] for a, b in family]
        field = "two_sided_sign_p_unadjusted"
        low, high = sorted(tests, key=lambda test: test[field])
        low["holm_p"] = min(1.0, 2 * low[field])
        high["holm_p"] = max(low["holm_p"], high[field])
    blocks = [compare(ranks, range(q, q + 8), "2.3.2", "direct")["wtl"] for q in (1, 9, 17)]
    pairs = tracking(rows("h24_tracking.csv"), Q24, ARMS24[:-1])
    results = {"all": retention(pairs.values())}
    results.update({a: retention(v for (_, arm), v in pairs.items() if arm == a)
                    for a in ARMS24[:-1]})
    return dict(mean_ranks=means, final_six_way_comparisons=comparisons,
                version_232_vs_direct_wtl_by_block=blocks,
                deletion_vs_232_follow_up=follow_up(ranks),
                unselected=5 * len(Q24) - len(pairs), final_tracking=results)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="Compare with summary.json")
    args = parser.parse_args()
    result = {"H08": h08(), "H24": h24()}
    if args.check:
        reference = json.loads((HERE / "summary.json").read_text(encoding="utf-8"))
        require(result == reference, "Computed values differ from summary.json")
        print("H08 and H24 summaries agree with summary.json.")
    else:
        print(json.dumps(result, indent=2, allow_nan=False))

