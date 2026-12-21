#!/usr/bin/env python3
"""sculpt.py —— 把一份「五维科学家档案」（人写的 dossier）雕成一张可被插件读取的画像卡。

草稿生成规则
  1. **只搬运，不发明**。每条判断的 judgment / evidence.quote 必须是源文件里的逐字片段；
     我们只负责挑句子、分层、写 trigger/action/rubric 这些结构性字段。任何一句源文件里
     找不到的话都不许出现在 judgment 里。
  2. **可复核**。每张卡记 `derived_from` 与 `anchor_grade: book`（书/长文级锚点，不是行号），
     并把「逐字回查」写成 `--verify` 的硬门：quote 不在源文本里就报错，绝不静默。
  3. **draft 出身**。生成的卡一律 status=draft、tier=C、confidence≤0.55，并写清
     「从二手档案派生」；草稿保存在正式库之外，供维护者核对。
  4. **零依赖**：只用标准库；不联网、不调用模型。

用法：
  python3 tools/sculpt.py --persona <dossier.md> --out <dsh-cards/drafts>      # 单张
  python3 tools/sculpt.py --all --personas <dir> --out <dir> [--report r.json]
  python3 tools/sculpt.py --verify <dsh-cards/drafts> --personas <dir>          # 逐字回查
"""
from __future__ import annotations

import argparse
import json
import os
import sys
import re

SCHEMA = "sculpt/1"
VERSION = "1.4.0"

# 层归属：按「这一节在讲什么」分，不按标题字数分。
#   L1 前提与边界 | L2 做法 | L3 判断标准 | L4 不肯做
SECTION_LAYER = {
    "本体论透镜": "L1",
    "精神体温与智力洁癖": "L3",
    "智力洁癖": "L3",
    "心智步法": "L2",
    "破壁": "L2",
    "盲区": "L3",
    "执念阴影": "L3",
    "行动直觉": "L2",
}

LAYER_TITLE = {
    "L1": "L1 知识与前提边界",
    "L2": "L2 认知算子",
    "L3": "L3 判断规则",
    "L4": "L4 不肯做",
}

# 句子要“承载判据”才配做一条。这些是弱的入选信号，不是结论。
REFUSAL_CUES = ("反感", "无法容忍", "绝不", "拒绝", "厌恶", "不肯", "不屑", "不接受", "毫不在意", "不允许")
JUDGE_CUES = ("判据", "标准", "才算", "说明", "意味着", "凡是", "只要", "必须", "应当", "不能", "错误", "毛病", "问题")
ACTION_CUES = ("先", "第一步", "然后", "接着", "最后", "做法", "办法", "路径", "拆", "比", "试", "算", "写")
DIM_CUES = {
    "first_cut": ("切", "第一步", "先", "起点", "入手", "起点是"),
    "grip": ("抓", "把握", "核心", "关键", "骨头", "本质"),
    "detour": ("绕", "弯路", "拐", "弯路是", "回头看", "倒过来"),
    "blind_spot": ("盲", "错", "误判", "偏见", "成见", "看不到", "遮蔽"),
    "handoff": ("交", "传", "接", "教", "留给", "下一步"),
}


def die(msg: str, code: int = 2):
    sys.stderr.write("sculpt: " + msg + "\n")
    raise SystemExit(code)


# ------------------------------------------------------------------ 读档案
def strip_emphasis(text: str) -> str:
    """去掉 markdown 强调与行内公式定界符，得到「可以逐字比对」的规范文本。

    为什么先去掉：档案里 `**严格正交**`、`$\\max_\\xi$` 这类写法会让「引文逐字回查」
    永远失败，但去掉强调并不改变词句。这一步只做确定性的字符删除。
    """
    text = text.replace("\r\n", "\n")
    text = re.sub(r"\*\*(.+?)\*\*", r"\1", text)
    text = re.sub(r"(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)", r"\1", text)
    text = text.replace("`", "")
    return text


def parse_persona(path: str) -> dict:
    raw = open(path, encoding="utf-8").read()
    text = strip_emphasis(raw)
    lines = text.split("\n")

    title = ""
    for line in lines:
        if line.startswith("# "):
            title = line[2:].strip()
            break
    meta = {}
    for line in lines[:12]:
        m = re.match(r"^-\s*([A-Za-z\u4e00-\u9fa5_（）()]+)\s*[:：]\s*(.+)$", line)
        if m:
            meta[m.group(1).strip()] = m.group(2).strip()

    pid = meta.get("ID") or meta.get("id") or ""
    pid = pid.strip("` ").strip()
    aliases = [a.strip() for a in (meta.get("Aliases") or "").split(",") if a.strip()]
    way = meta.get("看问题的思维方式（Way of Seeing）", "")
    voice = meta.get("精神体温与语调（Voice & Temperament）", "")

    sections = {}
    cur = None
    buf = []
    for line in lines:
        if line.startswith("## "):
            if cur:
                sections[cur] = "\n".join(buf).strip()
            cur = line[3:].strip()
            buf = []
        else:
            buf.append(line)
    if cur:
        sections[cur] = "\n".join(buf).strip()

    body = {k: v for k, v in sections.items() if k not in ("史料解释链", "史料锚点")}
    return {
        "path": path,
        "name": re.sub(r"\s*[（(].*?[)）]\s*$", "", title).strip() or title,
        "title": title,
        "pid_raw": pid,
        "aliases": aliases,
        "way": way,
        "voice": voice,
        "sections": body,
        "text": text,
    }


def sentences(text: str) -> list:
    parts = re.split(r"(?<=[。！？!?；;])", text)
    out = []
    for p in parts:
        p = p.strip()
        if len(p) >= 12:
            out.append(p)
    return out


def score(s: str, cues) -> int:
    return sum(1 for c in cues if c in s)


def pick(section_text: str, layer: str, used: set, limit: int = 2) -> list:
    """从一节里挑最像「判据」的句子。挑不到就退到最长的两句，绝不返回空。"""
    sents = [s for s in sentences(section_text) if s not in used]
    if not sents:
        return []
    cues = REFUSAL_CUES if layer == "L4" else (ACTION_CUES if layer == "L2" else JUDGE_CUES + REFUSAL_CUES)
    ranked = sorted(sents, key=lambda s: (score(s, cues), min(len(s), 160)), reverse=True)
    out = []
    for s in ranked:
        if len(out) >= limit:
            break
        out.append(s)
    return out


LEAD_BAD = "）)】」』”’，,。；;：:、—-· 　"


def clean_clause(s: str) -> str:
    s = s.strip()
    s = s.lstrip(LEAD_BAD)
    s = re.sub(r"^[（(][^）)]{0,3}[）)]", "", s).strip()
    return s.strip(LEAD_BAD).strip()


def clauses(s: str) -> list:
    """把一句拆成可独立引用的短句（保持原文用词与顺序）。"""
    parts = re.split(r"(?<=[。；！？!?])|(?<=——)|(?<=[：:])|(?<=，)", s)
    out = []
    for p in parts:
        p = clean_clause(p)
        if 8 <= len(p) <= 200:
            out.append(p)
    return out


IMPERATIVE = ("先", "首先", "把", "必须", "应当", "应该", "不要", "绝不", "直接", "只", "总是", "永远", "宁可", "与其")
ASSERTIVE = ("说明", "意味着", "原因", "所以", "因此", "才是", "就是", "判据", "标准", "本质", "病根", "根源", "只要", "凡是", "真正的")


BAD_LEAD = ("是", "而", "就", "也", "还", "并", "但", "却", "让", "使", "被", "对于",
            "以至于", "并在", "而是", "恰恰是", "那个", "这个", "确实", "大", "记录上", "看到", "大洋上")


def best_clause(text: str, cues, min_len: int = 14) -> str:
    cs = [c for c in clauses(text) if len(c) >= min_len and not c.startswith(BAD_LEAD)]
    if not cs:
        cs = [c for c in clauses(text) if len(c) >= min_len]
    if not cs:
        return clip(text, 140)
    ranked = sorted(cs, key=lambda c: (score(c, cues), -abs(len(c) - 60)), reverse=True)
    return clip(ranked[0], 140)


def clip(s: str, n: int = 200) -> str:
    s = s.strip()
    if len(s) <= n:
        return s
    cut = s[:n]
    # 回收句号/逗号边界，避免半句
    for mark in ("。", "；", "，", "、"):
        i = cut.rfind(mark)
        if i >= n * 0.55:
            return cut[: i + 1]
    return cut


def slug(s: str, n: int = 24) -> str:
    s = re.sub(r"[^0-9A-Za-z\u4e00-\u9fa5]+", "_", s).strip("_")
    return (s[:n] or "item").lower()


def pid_of(persona: dict, prefix: str = "sci") -> str:
    raw = persona["pid_raw"]
    if raw:
        raw = raw.lower().removeprefix(prefix + ".")
        raw = re.sub(r"[^a-z0-9-]", "", raw)
        return prefix + "." + raw if raw else ""
    name = re.sub(r"[^a-z0-9\u4e00-\u9fff -]", "", persona["name"].lower())
    name = re.sub(r"\s+", "-", name)
    return prefix + "." + (name or "unknown")


# ------------------------------------------------------------------ 建卡
def build_card(persona: dict, prefix: str = "sci", tier: str = "C", status: str = "draft") -> dict:
    pid = pid_of(persona, prefix)
    if not pid:
        die("档案缺 ID，无法定 pid：" + persona["path"])

    entries = []
    used = set()
    # 先按节标题定层；再补救 L4（拒绝类）——纯按标题分会让「不肯做」永远空。
    per_section = []
    for title, body in persona["sections"].items():
        layer = "L3"
        for key, lay in SECTION_LAYER.items():
            if key in title:
                layer = lay
                break
        per_section.append((title, body, layer))

    for title, body, layer in per_section:
        if layer == "L3":
            # 这一节里带强烈否定词的句子其实说的是「他不肯做什么」，归 L4。
            for s in sentences(body):
                if score(s, REFUSAL_CUES) >= 2 and ("反感" in s or "无法容忍" in s or "绝不" in s or "拒绝" in s):
                    layer = "L4"
                    break
        for s in pick(body, layer, used, limit=2):
            used.add(s)
            entries.append({"layer": layer, "quote": clip(s), "section": title})

    have = {e["layer"] for e in entries}
    for need in ("L1", "L2", "L3", "L4"):
        if need in have:
            continue
        # 补层：从还没用过的句子里按该层的线索挑一句
        pool = []
        for title, body, _ in per_section:
            for s in sentences(body):
                if s not in used:
                    pool.append(s)
        if not pool:
            continue
        cues = REFUSAL_CUES if need == "L4" else (ACTION_CUES if need == "L2" else JUDGE_CUES)
        best = sorted(pool, key=lambda s: (score(s, cues), -abs(len(s) - 90)), reverse=True)[0]
        used.add(best)
        entries.append({"layer": need, "quote": clip(best), "section": "（跨节补层）"})

    order = {"L1": 0, "L2": 1, "L3": 2, "L4": 3}
    entries.sort(key=lambda e: (order[e["layer"]], -len(e["quote"])))

    # 每层最多 3 条，总数 8–12，够插件取条也够人读
    capped, seen_layer = [], {}
    for e in entries:
        n = seen_layer.get(e["layer"], 0)
        if n >= 3:
            continue
        seen_layer[e["layer"]] = n + 1
        capped.append(e)
    entries = capped[:12] if len(capped) > 12 else capped

    items_by_layer = {}
    layer_no = {}
    for e in entries:
        layer_no[e["layer"]] = layer_no.get(e["layer"], 0) + 1
        eid = "%s.%s.x%d" % (e["layer"], pid, layer_no[e["layer"]])
        q = clip(e["quote"], 200)
        action = best_clause(q, IMPERATIVE) if score(q, IMPERATIVE) else clip(q, 120)
        judgment = best_clause(q, ASSERTIVE) if score(q, ASSERTIVE) else clip(q, 140)
        if action == judgment:                       # C16：避免 action 就是 judgment 的切片
            action = best_clause(q, IMPERATIVE, min_len=8)
            if action == judgment:
                action = clip(judgment.split("，")[0], 48)
        topic = short_title(e["section"])
        item = {
            "id": eid,
            "layer": e["layer"],
            "trigger": "轮到「%s」这类局面时（%s）" % (topic, clip(action, 22)),
            "action": action,
            "judgment": judgment,
            "detector": {
                "kind": "manual",
                "rubric": "看新文本是照「%s」这条办，还是反着来" % clip(action, 46),
            },
            "grade": e["layer"],
            "confidence": 0.4,
            "evidence": [{
                "lines": "",
                "file": "personas/" + os.path.basename(persona["path"]),
                "quote": q,
                "voice": "self",
            }],
            "status": status,
            "anchor_grade": "book",
            "fails_when": "档案是二手的：若原刊原文与此处转述不一致，本条以原文为准",
        }
        items_by_layer.setdefault(e["layer"], []).append(item)

    five_d = five_dim(persona)
    hdr = {
        "person": persona["title"] + ("（衍生档案）" if not persona["aliases"] else ""),
        "portrait_id": pid,
        "tier": tier,
        "lang": "zh",
        "group": pid.split(".", 1)[0],
        "status": status,
        "review_state": "machine_scaffold",
        "anchor_grade": "book",
        "derived_from": "personas/" + os.path.basename(persona["path"]),
        "materials_note": "本卡由输入的五维档案（%s）机械派生（review_state=machine_scaffold）："
                          "judgment 与 evidence.quote 是档案原句的逐字片段，trigger/action/rubric 是结构字段，"
                          "5D 也是逐字抽句。没有行号锚点（anchor_grade=book）。它可以直接进探索池供人看，"
                          "但**没有经过人/模型提炼**，不得当 canonical；升格前必须逐条改写并回到原刊定位。"
                          % os.path.basename(persona["path"]),
        "sources": sources_of(persona),
        "voice_mix": "self 30",
        "retrieval_hooks": hooks_of(persona),
        "profile_5d": five_d,
        "disclaimer": "由二手档案派生的合成画像，用于机器推理；不是本人观点，也不是史学结论。",
    }
    return {"hdr": hdr, "items_by_layer": items_by_layer, "n": len(entries), "pid": pid}


def short_title(title: str) -> str:
    t = re.sub(r"[（(][^）)]*[）)]", "", title).strip()
    for cut in ("——", "-", "："):
        if cut in t:
            t = t.split(cut)[0]
    return t.strip() or "同类问题"


def sources_of(persona: dict) -> list:
    ids, seen = [], set()
    text = persona.get("text") or ""
    for m in re.finditer(r"来源：`([^`]+)`", text):
        k = m.group(1).strip()
        if k and k not in seen:
            seen.add(k)
            ids.append(k)
    if not ids:                                       # 退路：史料锚点小节名
        m = re.search(r"## 史料锚点(.*)$", text, re.S)
        if m:
            ids = [x.strip() for x in re.findall(r"^### (.+)$", m.group(1), re.M) if x.strip()]
    return ids


def hooks_of(persona: dict) -> list:
    out = []
    for s in sentences(persona["way"] + "。" + persona["voice"]):
        out.append(clip(best_clause(s, ASSERTIVE), 40))
    for title, body in persona["sections"].items():
        ss = sentences(body)
        if ss:
            out.append(clip(best_clause(ss[0], ASSERTIVE), 40))
    seen, uniq = set(), []
    for h in out:
        if h and h not in seen:
            seen.add(h)
            uniq.append(h)
    return uniq[:6] if uniq else ["这个人会怎么看我手上这件事？"]


def five_dim(persona: dict) -> dict:
    """五维：第一刀 / 抓什么 / 绕哪 / 盲区 / 交出去什么。

    这五个字段对应科研档案的五节，做的是「挑那一节最承重的一句」，不另写新话。
    """
    out = {}
    used = set()
    ranking = []
    for dim, cues in DIM_CUES.items():
        for title, body in persona["sections"].items():
            for s in sentences(body):
                sc = score(s, cues) + (1 if any(c in title for c in cues) else 0)
                ranking.append((sc, dim, s))
    ranking.sort(key=lambda t: (-t[0], -len(t[2])))
    for sc, dim, sent in ranking:
        if dim in out or sent in used:
            continue
        clause = best_clause(sent, DIM_CUES[dim] + ("我", "会", "先", "往往", "总是"), min_len=18)
        if not clause or len(clause) < 18:
            continue
        if not (("我" in clause) or score(clause, ASSERTIVE + IMPERATIVE) >= 1):
            continue
        out[dim] = clip(clause, 120)
        used.add(sent)
    for dim in DIM_CUES:
        out.setdefault(dim, "")
    return out


# ------------------------------------------------------------------ 渲染
def render(card: dict) -> str:
    hdr = card["hdr"]
    L = []
    L.append("# %s · %s" % (hdr["person"], hdr["portrait_id"]))
    L.append("person: %s" % hdr["person"])
    L.append("portrait_id: %s" % hdr["portrait_id"])
    L.append("tier: %s" % hdr["tier"])
    L.append("lang: %s" % hdr["lang"])
    L.append("group: %s" % hdr["group"])
    L.append("status: %s" % hdr["status"])
    L.append("review_state: %s" % hdr.get("review_state", "machine_scaffold"))
    L.append("anchor_grade: %s" % hdr["anchor_grade"])
    L.append("derived_from: %s" % hdr["derived_from"])
    srcs = hdr.get("sources") or []
    if srcs:
        L.append("sources:")
        for src in srcs:
            L.append("  - %s" % src)
    L.append("materials_note: %s" % hdr["materials_note"])
    L.append("anchor: book")
    L.append("anchor_note: 二手档案（无行号）；quote 与档案逐字一致，回查用 sculpt.py --verify")
    L.append("voice_mix: %s" % hdr["voice_mix"])
    L.append("retrieval_hooks: %s" % json.dumps(hdr["retrieval_hooks"], ensure_ascii=False))
    L.append("profile_5d: %s" % json.dumps(hdr["profile_5d"], ensure_ascii=False))
    L.append("disclaimer: %s" % hdr["disclaimer"])
    for layer in ("L1", "L2", "L3", "L4"):
        items = card["items_by_layer"].get(layer) or []
        if not items:
            continue
        L.append("")
        L.append("## " + LAYER_TITLE[layer])
        for it in items:
            L.append("- id: %s" % it["id"])
            L.append("  layer: %s" % it["layer"])
            L.append("  trigger: %s" % it["trigger"])
            L.append("  action: %s" % it["action"])
            L.append("  judgment: %s" % it["judgment"])
            L.append("  detector: %s" % json.dumps(it["detector"], ensure_ascii=False))
            L.append("  grade: %s" % it["grade"])
            L.append("  confidence: %s" % it["confidence"])
            L.append("  evidence: %s" % json.dumps(it["evidence"], ensure_ascii=False))
            L.append("  status: %s" % it["status"])
            L.append("  anchor_grade: %s" % it["anchor_grade"])
            L.append("  fails_when: %s" % it["fails_when"])
    return "\n".join(L) + "\n"


def fname_of(pid: str) -> str:
    return pid + ".md"


# ------------------------------------------------------------------ 命令
def cmd_one(args):
    persona = parse_persona(args.persona)
    card = build_card(persona, args.prefix, args.tier, args.status)
    os.makedirs(args.out, exist_ok=True)
    path = os.path.join(args.out, fname_of(card["pid"]))
    text = render(card)
    with open(path, "w", encoding="utf-8") as fh:
        fh.write(text)
    print(json.dumps({"ok": True, "path": path, "pid": card["pid"], "entries": card["n"]}, ensure_ascii=False))
    return path


def cmd_all(args):
    files = sorted(f for f in os.listdir(args.personas) if f.endswith(".md") and f != "INDEX.md")
    rows = []
    for f in files:
        persona = parse_persona(os.path.join(args.personas, f))
        card = build_card(persona, args.prefix, args.tier, args.status)
        os.makedirs(args.out, exist_ok=True)
        path = os.path.join(args.out, fname_of(card["pid"]))
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(render(card))
        rows.append({"persona": f, "pid": card["pid"], "entries": card["n"],
                     "layers": sorted(card["items_by_layer"]), "path": path})
    report = {"schema": SCHEMA, "version": VERSION, "count": len(rows), "cards": rows}
    if args.report:
        with open(args.report, "w", encoding="utf-8") as fh:
            json.dump(report, fh, ensure_ascii=False, indent=2)
    print(json.dumps(report, ensure_ascii=False)[:2000])
    return report


def cmd_verify(args):
    """逐字回查：卡上每条 evidence.quote 必须能在对应档案里原样找到。"""
    import glob
    if not os.path.isdir(args.personas):
        print("sculpt --verify 需要档案目录：--personas <dir>", file=sys.stderr)
        return 2
    bad, checked = [], 0
    for path in sorted(glob.glob(os.path.join(args.cards, "*.md"))):
        text = strip_emphasis(open(path, encoding="utf-8").read())
        pid = os.path.basename(path)[:-3]
        # 找档案
        src = None
        for cand in sorted(os.listdir(args.personas)):
            if not cand.endswith(".md"):
                continue
            p = parse_persona(os.path.join(args.personas, cand))
            if pid_of(p, args.prefix) == pid:
                src = p
                break
        if not src:
            bad.append({"file": os.path.basename(path), "msg": "找不到对应档案"})
            continue
        body = src["text"]
        for m in re.finditer(r'"quote":\s*"((?:[^"\\]|\\.)*)"', text):
            q = json.loads('"' + m.group(1) + '"')
            checked += 1
            if q and q not in body:
                bad.append({"file": os.path.basename(path), "quote": q[:80], "msg": "引文不在档案里"})
    if not checked:
        bad.append({"msg": "没有读到可核对的引文，请检查草稿路径和条目。"})
    out = {"schema": SCHEMA + "/verify", "checked": checked, "bad": len(bad), "problems": bad[:20]}
    print(json.dumps(out, ensure_ascii=False, indent=2))
    return 0 if not bad else 1


def main(argv=None):
    ap = argparse.ArgumentParser(description="dossier -> 画像卡（确定性、零依赖）")
    ap.add_argument("--persona", help="单份档案 md")
    ap.add_argument("--personas", default="personas", help="档案目录")
    ap.add_argument("--out", default="dsh-cards/drafts", help="输出目录")
    ap.add_argument("--prefix", default="sci", choices=["sci", "anc"])
    ap.add_argument("--tier", default="C")
    ap.add_argument("--status", default="draft")
    ap.add_argument("--all", action="store_true")
    ap.add_argument("--verify", metavar="CARDS_DIR", dest="verify_dir")
    ap.add_argument("--report")
    args = ap.parse_args(argv)

    if args.verify_dir:
        args.cards = args.verify_dir
        return cmd_verify(args)
    if args.all:
        cmd_all(args)
        return 0
    if not args.persona:
        die("需要 --persona 或 --all")
    cmd_one(args)
    return 0


if __name__ == "__main__":
    sys.exit(main())
