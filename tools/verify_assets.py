"""Check that card sources, runtime data and the independent perspective files agree."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
PLUGIN = ROOT / "dsh-cognition-profile"


def check(ok, detail):
    if not ok:
        raise SystemExit(detail)


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def run(*args):
    subprocess.run([sys.executable, "-B", "tools/maint.py", *args], cwd=ROOT, check=True)


def main():
    run("rebuild-index", "--check")
    meta = read(ROOT / "dsh-cards/manifest.json")
    runtime = read(PLUGIN / "dsh-cards/build/personas.json")
    with tempfile.TemporaryDirectory() as work:
        temp = Path(work) / "personas.json"
        run("digest", "--out", str(temp))
        expected = read(temp)
    for data in (runtime, expected):
        data.pop("built_at", None)
    check(runtime == expected, "Run python3 tools/maint.py digest after updating cards.")
    import cardparse
    source = cardparse.load_library(str(ROOT / "dsh-cards/cards"))
    methods = {}
    for eid, item in source["entries"].items():
        if item.get("evidence"):
            continue
        works = source["cards"][item["pid"]]["sources"]
        url = item.get("basis", "")
        check(url.startswith("https://") and url in {s.split(" | ", 1)[0] for s in works},
              "Missing bibliography for method " + eid)
        methods[eid] = url
    recorded = read(ROOT / "dsh-cards/build/index.json")["entries"]
    check({row["eid"]: row["basis"] for row in recorded if "basis" in row} == methods,
          "Method bibliography differs from source.")
    check(all(not row["quote"] and not row["voice"] for card in runtime["cards"]
              for row in card["entries"] if row["eid"] in methods),
          "An inferred method was rendered as an attributed quotation.")
    print(f"OK: {len(methods)} authored entries with bibliography")
    # Check the material the model can actually see as well as the counts.
    by_id = {row["eid"]: row for c in runtime["cards"] for row in c["entries"]}
    indexed = {row["eid"]: row for row in recorded}
    references = suppressed = 0
    for eid, item in source["entries"].items():
        for pos, ev in enumerate(item.get("evidence") or []):
            if "quote_sha256" not in ev:
                check(ev.get("quote", "").strip(), "Missing quotation or locator for " + eid)
                continue
            check(cardparse.is_quote_reference(ev), "Invalid quote reference for " + eid)
            references += 1
            if pos == 0 and eid in by_id:
                check(by_id[eid]["quote"] == "", "Locator-only excerpt surfaced for " + eid)
                suppressed += 1
    print(f"OK: {references} citation-only records, {suppressed} empty runtime excerpts")
    for eid in methods:
        item = source["entries"][eid]
        text = cardparse.reading_text(item)
        check(eid in by_id, "No runtime passage for " + eid)
        check(by_id[eid]["text"] == text == indexed[eid].get("text"),
              "Edited passage clipped or lost in the index or runtime for " + eid)
        if item.get("confidence") in ("", None):
            check(indexed[eid]["conf"] is None, "Unexpected confidence for " + eid)
    for c in runtime["cards"]:
        check(c.get("auto_priority", "normal") == source["cards"][c["pid"]]["auto_priority"],
              "Selection priority lost for " + c["pid"])
    ids = {c["pid"] for c in runtime["cards"]}
    check(ids == set(meta["cards"]) and len(ids) == len(runtime["cards"]), "Card IDs disagree.")
    check(all(pid.startswith(("sci.", "anc.")) for pid in ids), "Unexpected card type.")
    live = {c["pid"] for c in runtime["cards"] if not c["excluded"]}
    lens_dir = PLUGIN / "lenses"
    manifest = read(lens_dir / "manifest.json")
    aux = read(lens_dir / "auxiliary_bank.json")
    lenses = {item["pid"]: item["lens_file"] for item in manifest["lenses"]}
    check(len(lenses) == len(manifest["lenses"]) == manifest["count"] == aux["count"], "Lens counts disagree.")
    check(set(lenses) == set(aux["banks"]), "Auxiliary IDs disagree.")
    check(set(lenses.values()) == {p.relative_to(PLUGIN).as_posix() for p in (lens_dir / "delabeled").glob("*.md")}, "Lens files disagree.")
    for pid, name in lenses.items():
        check(name == "lenses/delabeled/" + pid + ".md", "Lens ID mismatch: " + pid)
        check((PLUGIN / name).stat().st_size > 0, "Empty lens: " + name)
        check(aux["banks"][pid]["pid"] == pid, "Auxiliary record mismatch: " + pid)
    n = sum(len(bank[key]) for bank in aux["banks"].values()
            for key in ("bottleneckOperators", "postDraftVetoes"))
    print(f"OK: {len(ids)} cards, {len(live)} eligible, {len(lenses)} lenses, {n} auxiliary items, {len(live | set(lenses))} distinct candidates")


if __name__ == "__main__":
    main()
