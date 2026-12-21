#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""群像卡库的离线检查、索引生成与摘要编译。"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

try:
    import cardparse                                                        # noqa: E402
    import build_index                                                      # noqa: E402
    import card_lint                                                        # noqa: E402
except ImportError as exc:                                                  # pragma: no cover
    print("[maint] 缺少同目录模块（cardparse.py / build_index.py / card_lint.py）：%s" % exc,
          file=sys.stderr)
    raise SystemExit(2)

ROOT = os.path.dirname(HERE)                      # 发布树根
DEFAULT_CARDS = os.path.join(ROOT, "dsh-cards", "cards")
DEFAULT_INDEX = os.path.join(ROOT, "dsh-cards", "build", "index.json")
DEFAULT_MANIFEST = os.path.join(ROOT, "dsh-cards", "manifest.json")
DEFAULT_RULES = os.path.join(HERE, "ops_rules.json")
DEFAULT_DIGEST = os.path.join(ROOT, "dsh-cognition-profile", "dsh-cards", "build", "personas.json")
SCHEMA_VERSION = "recall2/cards/2"
TOOL_VERSION = "maint/1"
_SHA16_RE = re.compile(r"^[0-9a-f]{16}$")
# 卡库包内索引的 cards_dir 写法：相对索引文件（build/index.json → ../cards），
# 这样整个 dsh-cards/ 目录可以搬走、被安装到任意路径，而不用改索引内容。
PACKAGED_CARDS_DIR = "../cards"
EXIT_OK, EXIT_FAIL, EXIT_USAGE = 0, 1, 2


# ---------------------------------------------------------------------------
# 公共
# ---------------------------------------------------------------------------
def _fail(msg, code=EXIT_USAGE):
    print("[maint] %s" % msg, file=sys.stderr)
    return code


def _load_json(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def _write_json(path, obj, compact=False):
    """写 JSON（原子替换）。

    ``compact=True`` 用于 index.json：与 build_index.build 的输出逐字节同风格
    （separators=(",", ":")），体积约比 indent=1 小 16%，且两次构建可比对。
    manifest.json 保持 indent=1，便于人读与 diff。
    """
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        if compact:
            json.dump(obj, fh, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
        else:
            json.dump(obj, fh, ensure_ascii=False, indent=1, sort_keys=True)
        fh.write("\n")
    os.replace(tmp, path)


def _write_index_md(cards_dir, index, manifest):
    """从卡片索引生成可浏览的目录。"""
    counts = manifest.get("counts") or {}
    cards = sorted(index.get("cards") or [], key=lambda c: c.get("pid") or "")
    lines = [
        "# 科学家卡片索引",
        "",
        "[卡库说明](../README.md) · [项目首页](../../README.md)",
        "",
        "这里有 %s 张源卡，共 %s 条记录。点击条目数可以查阅对应的研究经历和出处。"
        % (counts.get("cards"), format(counts.get("entries"), ",")),
        "",
        "| 人物标识 | 姓名 | 材料分级 | 材料语言 | 条目 |",
        "|---|---|---|---|---:|",
    ]
    for c in cards:
        pid = c.get("pid")
        person = (c.get("person") or pid).replace("|", "&#124;")
        lines.append("| `%s` | %s | %s | %s | [%s 条](%s.md) |" % (
            pid, person, c.get("tier") or "—", c.get("lang") or "", c.get("n_entries", ""), pid))
    lines.append("")
    path = os.path.join(cards_dir, "00_索引.md")
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))
    os.replace(tmp, path)
    return path


def _library_counts(lib):
    """卡片库口径（与 cardparse.counts 一致，另加 tier/group/persona）。"""
    c = cardparse.counts(lib)
    by_tier, by_group = {}, {}
    eligible = excluded = 0
    for pid, card in sorted((lib.get("cards") or {}).items()):
        by_tier[card.get("tier") or "—"] = by_tier.get(card.get("tier") or "—", 0) + 1
        by_group[card.get("group") or "—"] = by_group.get(card.get("group") or "—", 0) + 1
        # 允许行尾 # 注释，
        # 且按**文件字节**判（不依赖 cardparse 的 hdr 结构，避免"带注释就漏判"）。
        if _card_persona_excluded(card.get("path")):
            excluded += 1
        else:
            eligible += 1
    return {
        "cards": c["cards"],
        "entries": c["entries"],
        "entries_with_quotes": c["entries_with_quotes"],
        "entries_without_quotes": c["entries_without_quotes"],
        "quotes": c["quotes"],
        "evidence": c["evidence"],
        "by_layer": c["layers"],
        "by_tier": by_tier,
        "by_group": by_group,
        "persona_eligible": eligible,
        "persona_excluded": excluded,
    }


_PERSONA_ELIGIBLE_RE = re.compile(
    r"^\s*persona_eligible\s*:\s*(?:false|no|0)\s*(?:#.*)?$", re.M | re.I)


def _card_persona_excluded(path):
    """卡头 persona_eligible: false（允许行尾注释）→ True；读不到文件按 False。"""
    if not path or not os.path.isfile(path):
        return False
    with open(path, "r", encoding="utf-8", errors="replace") as fh:
        text = fh.read()
    # 只看卡头（第一个二级标题之前），避免正文里出现同名字样被误判
    head = re.split(r"(?m)^#{2,3}\s", text, maxsplit=1)[0]
    return bool(_PERSONA_ELIGIBLE_RE.search(head))


def _card_shas(lib):
    """pid -> 卡片文件原始字节的 sha256[:16]。

    注意：必须从**文件字节**算，不能取解析结果的 sha256 —— 卡库索引里卡对象不带
    sha256 字段，取它会让 manifest 的 cards 映射整片变成空串（曾发生过）。
    """
    out = {}
    for pid, card in sorted((lib.get("cards") or {}).items()):
        path = card.get("path")
        if path and os.path.isfile(path):
            with open(path, "rb") as fh:
                out[pid] = hashlib.sha256(fh.read()).hexdigest()[:16]
        else:
            out[pid] = (card.get("sha256") or "")[:16]
    return out


def _build(cards_dir, rules_path):
    if not os.path.isdir(cards_dir):
        raise SystemExit("[maint] 卡片目录不存在：%s" % cards_dir)
    return build_index.build(cards_dir, rules_path)


def _index_fingerprint(index):
    """忽略 built_at 的可比指纹：cards/entries/inverted 三项 + 逐卡 sha。"""
    return json.dumps({
        "version": index.get("version"),
        "cards": index.get("cards"),
        "entries": index.get("entries"),
        "inverted": index.get("inverted"),
        "sha": (index.get("manifest") or {}).get("cards"),
    }, ensure_ascii=False, sort_keys=True)


def _manifest_payload(lib, index, version, cards_dir):
    counts = _library_counts(lib)
    built_at = (index.get("manifest") or {}).get("built_at") or "1970-01-01T00:00:00Z"
    return {
        "schema_version": SCHEMA_VERSION,
        "tool_version": TOOL_VERSION,
        "version": version,
        "generated_at": built_at,
        "cards_dir": (index.get("manifest") or {}).get("cards_dir") or cards_dir,
        "counts": counts,
        "cards": _card_shas(lib),
    }


# ---------------------------------------------------------------------------
# lint
# ---------------------------------------------------------------------------
def cmd_lint(args):
    cards_dir = args.cards
    if not os.path.isdir(cards_dir):
        return _fail("卡片目录不存在：%s" % cards_dir)
    try:
        paths, findings, n_entries = card_lint.lint_library(cards_dir)
        summary = card_lint.summarize(paths, findings)
        summary["entries"] = n_entries
    except Exception as exc:                                                # noqa: BLE001
        return _fail("库级错误：%s: %s" % (type(exc).__name__, exc))
    if args.json:
        print(json.dumps({"summary": summary, "findings": findings},
                         ensure_ascii=False, indent=1))
    else:
        print(card_lint.render_text(paths, findings, summary, args.max_items))
    return EXIT_OK if summary["errors"] == 0 else EXIT_FAIL


# ---------------------------------------------------------------------------
# rebuild-index
# ---------------------------------------------------------------------------
def cmd_rebuild_index(args):
    cards_dir = args.cards
    out_path = args.out
    manifest_path = args.manifest
    rules = args.rules
    if not os.path.isfile(rules):
        return _fail("缺少规则表：%s" % rules)
    try:
        index, stats = _build(cards_dir, rules)
    except SystemExit as exc:                                               # build() 用 SystemExit 报参数错
        return _fail(str(exc))
    lib = cardparse.load_library(cards_dir)
    # 发布形态：索引随包走，cards_dir 用包内相对路径（消费端按索引文件位置解析）
    index.setdefault("manifest", {})["cards_dir"] = PACKAGED_CARDS_DIR
    manifest = _manifest_payload(lib, index, args.version, PACKAGED_CARDS_DIR)

    if args.check:
        problems = []
        if not os.path.isfile(out_path):
            problems.append("index.json 不存在：%s" % out_path)
        else:
            old = _load_json(out_path)
            if _index_fingerprint(old) != _index_fingerprint(index):
                problems.append("index.json 与卡库不同步（重建后会变）")
        if not os.path.isfile(manifest_path):
            problems.append("manifest.json 不存在：%s" % manifest_path)
        else:
            old_m = _load_json(manifest_path)
            for key in ("counts", "cards", "schema_version"):
                if old_m.get(key) != manifest.get(key):
                    problems.append("manifest.%s 与卡库不同步" % key)
                    break
        # 指纹自证：manifest.cards 必须非空、形如 16 位 hex，且与磁盘字节重算一致；
        # 同时与 index.json 内嵌 manifest.cards 对齐（两份指纹不许各说各话）。
        empty = [pid for pid, sha in manifest["cards"].items() if not sha]
        if empty:
            problems.append("manifest.cards 有 %d 项为空指纹（例：%s）"
                            % (len(empty), ", ".join(sorted(empty)[:3])))
        malformed = [pid for pid, sha in manifest["cards"].items()
                     if sha and not _SHA16_RE.match(sha)]
        if malformed:
            problems.append("manifest.cards 有 %d 项不是 16 位 hex（例：%s）"
                            % (len(malformed), ", ".join(sorted(malformed)[:3])))
        drifted = []
        for fname in sorted(os.listdir(cards_dir)):
            if not fname.endswith(".md") or fname.startswith("00_"):
                continue
            pid = fname[:-3]
            with open(os.path.join(cards_dir, fname), "rb") as fh:
                sha = hashlib.sha256(fh.read()).hexdigest()[:16]
            if manifest["cards"].get(pid) != sha:
                drifted.append(pid)
        if drifted:
            problems.append("manifest.cards 与磁盘卡不一致 %d 张（例：%s）"
                            % (len(drifted), ", ".join(drifted[:3])))
        embedded = (index.get("manifest") or {}).get("cards") or {}
        if embedded != manifest["cards"]:
            problems.append("index.json 内嵌指纹与 manifest.cards 不一致（重建可修）")
        if problems:
            for p in problems:
                print("[maint --check] %s" % p, file=sys.stderr)
            print("[maint --check] 修法：python3 tools/maint.py rebuild-index",
                  file=sys.stderr)
            return EXIT_FAIL
        print("[maint --check] OK：index.json/manifest.json 与 cards/ 一致"
              "（cards %d / entries %d / quotes %d）"
              % (manifest["counts"]["cards"], manifest["counts"]["entries"],
                 manifest["counts"]["quotes"]))
        return EXIT_OK

    _write_json(out_path, index, compact=True)
    _write_json(manifest_path, manifest)
    md_path = _write_index_md(cards_dir, index, manifest)
    print("[maint] index  → %s（%d 卡 / %d 条 / %.2f MB）"
          % (out_path, stats["cards"], stats["entries"],
             os.path.getsize(out_path) / 1048576.0))
    print("[maint] md索引 → %s（派生文档，勿手改）" % md_path)
    print("[maint] manifest → %s（v%s，eligible %d / excluded %d）"
          % (manifest_path, manifest["version"],
             manifest["counts"]["persona_eligible"],
             manifest["counts"]["persona_excluded"]))
    if stats.get("compile_failed"):
        print("[maint] 有 %d 条编译失败（见 stats）；修复后重跑"
              % len(stats["compile_failed"]), file=sys.stderr)
        return EXIT_FAIL
    return EXIT_OK


# ---------------------------------------------------------------------------
# 提取供探索使用的卡片摘要
_RISK_RE = re.compile(r"risk_flag|suicide_text|自杀|轻生|自伤|停药|大剂量|suicide|kill myself|self-medicat", re.I)
VOLITION_WORDS = ("宁可", "宁愿", "不肯", "绝不", "拒绝", "哪怕", "代价", "放弃",
                  "坚持", "只做", "不换", "不认", "赌", "不做", "不能", "认")


def _entry_text(e):
    return (e.get("judgment") or e.get("action") or "").strip()


def _entry_score(e):
    """人格强度启发式：带「宁可/不肯/代价/拒绝」类词的条目更像自由意志的落点。"""
    text = _entry_text(e)
    try:
        conf = float(e.get("confidence") or 0)
    except (TypeError, ValueError):
        conf = 0.0
    hits = sum(1 for w in VOLITION_WORDS if w in text)
    # The evidence supports the same judgment even when only its locator is distributed.
    cited = e.get("quotes") or any(cardparse.is_quote_reference(ev) for ev in e.get("evidence") or [])
    return 0.6 * hits + 0.4 * conf + (0.2 if cited else 0.0)


def _quote_of(e):
    # Never attach a later excerpt to the first source's voice.
    evidence = e.get("evidence") or []
    if evidence and "quote_sha256" in evidence[0]:
        return ""
    qs = e.get("quotes") or []
    if isinstance(qs, list) and qs:
        return str(qs[0]).strip()
    for ev in e.get("evidence") or []:
        if isinstance(ev, dict) and ev.get("quote"):
            return str(ev["quote"]).strip()
    return ""


def _clip(s, n):
    s = " ".join(str(s or "").split())
    return s if len(s) <= n else s[: max(0, n - 1)].rstrip() + "…"


def _utc_now():
    return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())


_GROUP_ALIASES = (("古籍", "anc"), ("anc", "anc"), ("科学家", "sci"), ("现代", "sci"), ("sci", "sci"))


def _canonical_group(raw):
    """把卡头的族名（古籍/现代/科学家…）归一到 sci|anc，与 build_index.py 同口径。"""
    text = str(raw or "").strip()
    if isinstance(raw, list):
        text = str(raw[0]) if raw else ""
    low = text.lower()
    for needle, code in _GROUP_ALIASES:
        if needle in low:
            return code
    return "other"


def _digest_card(card, ents):
    ents = ents or []
    by_layer = {}
    authored = []
    for e in ents:
        if e.get("basis") and not e.get("evidence"):
            authored.append(e)
        else:
            by_layer.setdefault(e.get("layer"), []).append(e)
    picked = []
    # Keep the legacy selection for quoted entries. Authored passages are
    # individually curated and eligible irrespective of their position or layer.
    for layer, cap in (("L4", 1), ("L2", 2), ("L3", 1), ("L6", 1), ("L1", 1)):
        pool = sorted(by_layer.get(layer) or [], key=_entry_score, reverse=True)
        picked.extend(pool[:cap])
        if len(picked) >= 5:
            break
    picked = picked[:5] + authored
    out = []
    for e in picked:
        ev = e.get("evidence") or []
        voice = ""
        if isinstance(ev, list) and ev and isinstance(ev[0], dict):
            voice = str(ev[0].get("voice") or "")
        fails = e.get("fails_when") or []
        if isinstance(fails, list):
            fails = [str(x.get("text") if isinstance(x, dict) else x).strip() for x in fails]
        else:
            fails = [str(fails).strip()]
        kills = e.get("kills") or e.get("kills_when") or []
        out.append({
            "eid": e.get("eid") or e.get("id"),
            "layer": e.get("layer"),
            # spark/2：判据三件套 + 动作 + 失效边界（各截断 120 字），供席位渲染直接引用。
            "act": _clip(e.get("action") or "", 120),
            "judgment": _clip(e.get("judgment") or e.get("obj") or "", 120),
            "kills": _clip("；".join(str(k) for k in kills) if isinstance(kills, list) else str(kills), 120),
            "fails_when": _clip("；".join(f for f in fails if f), 120),
            "op": _clip(e.get("op") or "", 40),
            "text": _clip(cardparse.reading_text(e), 180),
            "trigger": _clip(e.get("trigger"), 70),
            "quote": _clip(_quote_of(e), 180),
            "voice": voice,
        })
    note = str(card.get("materials_note") or "")
    body = " ".join(str(e.get("judgment") or "") + " " + str(e.get("action") or "")
                    for e in ents)
    raw = ""
    path = card.get("path") or card.get("file")
    if path:
        try:
            raw = open(str(path), encoding="utf-8", errors="replace").read()
        except OSError:
            raw = ""
    risky = bool(_RISK_RE.search(raw or (note + " " + body)))
    hooks = [str(h).strip() for h in (card.get("hooks") or []) if str(h).strip()][:4]
    return {
        "pid": card.get("pid"),
        "person": card.get("person"),
        "tier": card.get("tier"),
        "lang": card.get("lang"),
        "group": _canonical_group(card.get("group")),
        "persona_weight": 0.6 if card.get("tier") == "R" else 1.0,
        **({"auto_priority": "secondary"} if card.get("auto_priority") == "secondary" else {}),
        "excluded": _card_persona_excluded(card.get("path")),
        "reconstructed": card.get("tier") == "R",
        "hooks": hooks,
        "entries": out,
        "n_entries": card.get("n_entries") or len(ents),
    }


def _max_mtime(root):
    """目录内最新文件 mtime → ISO 秒级 UTC；空目录退回零时刻。"""
    newest = 0.0
    for base, _dirs, files in os.walk(str(root)):
        for fn in files:
            if fn.endswith(".md"):
                try:
                    newest = max(newest, os.path.getmtime(os.path.join(base, fn)))
                except OSError:
                    pass
    if not newest:
        return "1970-01-01T00:00:00Z"
    return time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(newest))


def cmd_digest(args):
    lib = cardparse.load_library(args.cards)
    try:
        with open(args.manifest, "r", encoding="utf-8") as fh:
            manifest = json.load(fh)
    except (OSError, ValueError):
        manifest = {}
    by_pid = {}
    for e in (lib.get("entries") or {}).values() if isinstance(lib.get("entries"), dict) else []:
        pid = e.get("pid") or ""
        if pid:
            by_pid.setdefault(pid, []).append(e)
    cards = [_digest_card(c, by_pid.get(pid) or [])
             for pid, c in sorted((lib.get("cards") or {}).items())]
    payload = {
        "schema_version": "spark/2",
        # 确定性：取卡片 mtime 最大值，不用墙钟（同输入同字节）。
        "built_at": _max_mtime(args.cards),
        "cards_version": manifest.get("version") or "",
        "source": os.path.basename(os.path.abspath(args.cards)),
        "counts": {
            "cards": len(cards),
            "eligible": sum(1 for c in cards if not c["excluded"]),
            "entries": sum(len(c["entries"]) for c in cards),
        },
        "cards": cards,
    }
    out = args.out or DEFAULT_DIGEST
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    _write_json(out, payload, compact=True)
    print("[maint] personas → %s（%d 卡 / %d 条摘录 / %d B）"
          % (out, payload["counts"]["cards"], payload["counts"]["entries"],
             os.path.getsize(out)))
    return EXIT_OK


# ---------------------------------------------------------------------------
# CLI
# ---------------------------------------------------------------------------
def build_parser():
    ap = argparse.ArgumentParser(
        prog="maint.py", description="卡片检查、索引与摘要")
    sub = ap.add_subparsers(dest="cmd", required=True)

    def common(p):
        p.add_argument("--cards", default=DEFAULT_CARDS, help="卡片目录")
        p.add_argument("--out", default=DEFAULT_INDEX, help="index.json 输出路径")
        p.add_argument("--manifest", default=DEFAULT_MANIFEST, help="manifest.json 路径")
        p.add_argument("--rules", default=DEFAULT_RULES, help="ops_rules.json 路径")

    p_lint = sub.add_parser("lint", help="静态检查卡库（C01–C16）")
    common(p_lint)
    p_lint.add_argument("--all", action="store_true", help="（默认即全库，兼容写法）")
    p_lint.add_argument("--json", action="store_true", help="输出 JSON")
    p_lint.add_argument("--max-items", type=int, default=0,
                        help="每卡最多显示几条（0=全部）")
    p_lint.set_defaults(func=cmd_lint)

    p_ri = sub.add_parser("rebuild-index", help="重建 index.json + manifest.json")
    common(p_ri)
    p_ri.add_argument("--check", action="store_true",
                      help="只校验现有 index/manifest 是否与卡库同步（CI 用）")
    p_ri.set_defaults(func=cmd_rebuild_index)

    p_dig = sub.add_parser("digest", help="生成灵性发言用的人格摘要 personas.json（零 LLM）")
    p_dig.add_argument("--cards", default=DEFAULT_CARDS, help="卡片目录")
    p_dig.add_argument("--manifest", default=DEFAULT_MANIFEST, help="manifest.json 路径")
    p_dig.add_argument("--out", default=None, help="输出路径（默认 dsh-cognition-profile/dsh-cards/build/personas.json）")
    p_dig.set_defaults(func=cmd_digest)

    return ap


def main(argv=None):
    args = build_parser().parse_args(argv)
    if getattr(args, "cmd", "") == "rebuild-index":
        args.version = "1.0.0"
        if os.path.isfile(os.path.join(args.manifest)):
            try:
                args.version = _load_json(args.manifest).get("version") or "1.0.0"
            except (OSError, ValueError):
                pass
    try:
        return args.func(args)
    except KeyboardInterrupt:
        return _fail("已中断", EXIT_USAGE)


if __name__ == "__main__":
    sys.exit(main())
