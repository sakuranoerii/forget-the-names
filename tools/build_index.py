#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""build_index.py — 召回 v2 离线索引编译器（纯 stdlib、确定性、无 LLM）。

使用 python3 tools/maint.py rebuild-index 生成群像卡库索引。
索引结构
    version / manifest{cards_dir, cards{pid: sha16}, built_at}
    cards[]{pid, tier, lang, group, persona_weight, capacity, role_hint,
            hooks[], cost_units[], anchors_n}
    entries[]{eid, pid, layer, op, obj[<=3], fires_when, act, kills,
              cost{unit,max}, conf, anchor}
    inverted{obj_token: [eid, ...]}

确定性口径（自测要求两次运行 byte 相同）
    * 不读时钟：manifest.built_at 取卡片文件 mtime 的最大值（同一快照恒定），
      而不是 now()；
    * 不读随机 / 网络 / 环境变量；json.dump(..., sort_keys=True,
      ensure_ascii=False, separators=(",", ":"))；
    * 所有集合先排序再用；op 规则按 (priority 降序, id 升序) 匹配，首条命中为准。

编译失败口径
    字段缺失到无法解析（无 portrait_id / 无条目 id / 无 layer 且节标题也补不出 /
    条目四个文本字段全空）→ 记入 compile_failed，索引里不含该项，CLI 见
    compile_failed 非空即 exit 1 拒绝出结果（不静默跳过；每条 why 带 `file:line`）。
    可降级恢复的缺失（缺 trigger、缺 action、缺 confidence、layer 来自节标题）
    → 恢复后记入 warnings 计数，不影响出结果，但会给 CLI 报出。

自测命令与输出摘要见文件末尾注释。
"""
from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import sys

# 唯一解析器（同目录 cardparse.py）。M2 起**没有**自带 fallback：以前这里留着一整套
# 平行解析（parse_header/parse_entries/parse_card 约 390 行），虽然当前走不到，但它就是
# 三套体例能漂移的入口——谁改一处 fallback 就多一套语义。解析只许改 cardparse.py。
try:
    import cardparse
except ImportError as exc:            # pragma: no cover - 部署错误，不是数据错误
    raise SystemExit("build_index 需要同目录 cardparse.py：%s" % exc)
_PARSE_CARD = cardparse.parse_card
import time

VERSION = "recall2/1"
HERE = os.path.dirname(os.path.abspath(__file__))
REPO_ROOT = os.path.dirname(HERE)
DEFAULT_CARDS_DIR = os.path.join(REPO_ROOT, "dsh-cards", "cards")
DEFAULT_OUT = os.path.join(REPO_ROOT, "dsh-cards", "build", "index.json")
DEFAULT_RULES = os.path.join(HERE, "ops_rules.json")

TIERS = ("A", "B", "C", "R")
LAYERS = ("L1", "L2", "L3", "L4", "L6")
OPS = (
    "VETO_ROUTE", "PREMISE_AUDIT", "COUNT_TERMS", "REFRAME", "ANALOGY",
    "COST_AUDIT", "TEST_DESIGN", "BOUNDARY", "PRIORITY", "REPLICATE",
    "LIMIT_CHECK", "DEFINE", "SCALE_ESTIMATE", "ERROR_AUDIT", "CONSTRUCTION",
    "PRECEDENT",
)

# ---------------------------------------------------------------------------
# 词法常量
# ---------------------------------------------------------------------------
CJK_RUN_RE = re.compile(r"[\u3400-\u9fff]+")
LATIN_TOKEN_RE = re.compile(r"[A-Za-z][A-Za-z0-9_.\-]{3,}")
LAYER_RE = re.compile(r"^(L[1-6])(?!\d)")

# 高频虚字：含这些字的 CJK bigram 不进 obj（它们不承担区分度）
STOP_CHARS = set(
    "的了着过是在不没也都就才又还和与或而且但却这那其之为以于从到对把被让使得地吗呢"
    "吧啊呀哦嗯个些种条件次步点儿上下里外你我他她它们您咱很更最太挺再又还并且只因所"
    "如果虽然然后于是因此所以但是可以可能应该必须已经正在将要把从向"
)
STOP_BIGRAMS = frozenset(
    """
    一个 一种 一些 一样 一直 一起 一边 两条 两种 两步 三步 一份 一件 一次 一条 一部
    这条 这种 这些 那样 那些 这个 那个 自己 我们 他们 它们 你们 什么 怎么 为什 如何
    不是 不能 不会 不再 不用 不要 不该 不许 没有 无法 而是 就是 也是 都是 还是 只是
    但是 可是 然而 因为 所以 由于 如果 假如 虽然 即使 而且 并且 或者 以及 关于 对于
    通过 根据 按照 按照 按照 目前 现在 已经 正在 将要 可以 应该 必须 需要 能够 得以
    这条 这条 这种 这些 那些 什么 怎样 多少 几个 几种 多条 内容 部分 情况 问题 方法
    过程 结果 时候 方面 地方 东西 事情 方式 手段 目的 原因 因此 所以 然后 之后 之前
    其中 其他 其它 以上 以下 之间 之内 之外 之上 之下 以后 以前 同时 此外 另外 例如
    比如 也就 就是 才有 都会 都能 都会 不会 也能 都能 就要 就要 一直 一定 一般 一步
    """.split()
)

# 成本单位关键词表（顺序即优先级：time > money > effort > risk）
COST_UNITS = (
    ("time", ("时间", "十年", "几年", "多年", "耗时", "花了", "花掉", "月", "年", "日")),
    ("money", ("经费", "钱", "预算", "花钱", "买", "雇", "仪器", "工资", "成本高", "昂贵")),
    ("effort", ("人力", "精力", "苦", "累", "反复", "长期", "费力", "工作量", "手工")),
    ("risk", ("风险", "危险", "冒险", "牺牲", "名誉", "声望", "声誉", "担责", "代价", "失败")),
)

# kills 抽取：先找带否决语气的第一个分句
KILL_RE = re.compile(
    r"[^，。；：、\n]{0,26}(?:否决|拒绝|不许|不要|不该|不能|不认|不承认|不把|不用|不靠|"
    r"不值得|不必要|宁可|放弃|排除|一律不|不屑|不算)[^，。；：、\n]{0,24}"
)
CLAUSE_SPLIT_RE = re.compile(r"[，。；：、,;:!\?！？\s]+")


# ---------------------------------------------------------------------------
# 文本工具
# ---------------------------------------------------------------------------
def clip(text, n):
    """按码点截断到 n 字以内；优先在分句边界截断，返回值始终是原文前缀。"""
    text = (text or "").strip()
    if len(text) <= n:
        return text
    cut = text[:n]
    best = -1
    for idx, ch in enumerate(cut):
        if ch in "，。；：、,;:!?！？ ":
            best = idx
    if best >= int(n * 0.55):
        return cut[:best].rstrip("，。；：、,;:!?！？ ")
    return cut.rstrip("，。；：、,;:!?！？ ")


def cjk_bigrams(text):
    out = []
    for run in CJK_RUN_RE.findall(text or ""):
        for k in range(len(run) - 1):
            bg = run[k: k + 2]
            if bg[0] in STOP_CHARS or bg[1] in STOP_CHARS:
                continue
            if bg in STOP_BIGRAMS:
                continue
            out.append(bg)
    return out


def latin_tokens(text):
    return [m.group(0).lower() for m in LATIN_TOKEN_RE.finditer(text or "")]


def entry_text(entry):
    parts = [
        str(entry.get("trigger") or ""),
        str(entry.get("action") or ""),
        str(entry.get("judgment") or ""),
        str(entry.get("question") or ""),
    ]
    nodes = entry.get("nodes")
    if isinstance(nodes, list):
        for nd in nodes:
            if isinstance(nd, dict):
                parts.append(str(nd.get("move") or ""))
                parts.append(str(nd.get("why") or ""))
            else:
                parts.append(str(nd))
    return " ".join(p for p in parts if p)


def _as_list(val):
    if val is None or val == "":
        return []
    if isinstance(val, list):
        return val
    return [val]


def _as_float(val, default=0.5):
    try:
        return round(float(val), 2)
    except (TypeError, ValueError):
        return default


# ---------------------------------------------------------------------------
# op 规则编译
# ---------------------------------------------------------------------------
def load_rules(path):
    with open(path, encoding="utf-8") as fh:
        data = json.load(fh)
    if not isinstance(data, dict) or not isinstance(data.get("rules"), list):
        raise SystemExit("ops_rules.json 结构不对：缺 rules 列表")
    fallback = data.get("fallback_op", "PRECEDENT")
    if fallback not in OPS:
        raise SystemExit("ops_rules.json fallback_op 不在 16 码内: %r" % (fallback,))
    rules = []
    for idx, rule in enumerate(data["rules"]):
        op = rule.get("op")
        if op not in OPS:
            raise SystemExit("ops_rules.json 第 %d 条 op 不在 16 码内: %r" % (idx, op))
        layers = rule.get("layers") or list(LAYERS)
        bad = [l for l in layers if l not in LAYERS]
        if bad:
            raise SystemExit("ops_rules.json 第 %d 条 layers 非法: %r" % (idx, bad))
        try:
            any_re = [re.compile(p) for p in (rule.get("any") or [])]
            all_re = [re.compile(p) for p in (rule.get("all") or [])]
            none_re = [re.compile(p) for p in (rule.get("none") or [])]
        except re.error as exc:
            raise SystemExit("ops_rules.json 第 %d 条正则错误: %s" % (idx, exc))
        rules.append({
            "id": rule.get("id") or "R%03d" % idx,
            "priority": int(rule.get("priority", 0)),
            "layers": frozenset(layers),
            "any": any_re,
            "all": all_re,
            "none": none_re,
            "op": op,
            "why": rule.get("why") or "",
        })
    rules.sort(key=lambda r: (-r["priority"], r["id"]))
    return rules, fallback


def compile_op(layer, text, rules, fallback):
    """返回 (op, rule_id)；rule_id == "__fallback__" 表示兜底。"""
    for rule in rules:
        if layer not in rule["layers"]:
            continue
        if rule["all"] and not all(rx.search(text) for rx in rule["all"]):
            continue
        if rule["any"] and not any(rx.search(text) for rx in rule["any"]):
            continue
        if rule["none"] and any(rx.search(text) for rx in rule["none"]):
            continue
        return rule["op"], rule["id"]
    return fallback, "__fallback__"


# ---------------------------------------------------------------------------
# 条目编译
# ---------------------------------------------------------------------------
EMPTY_ANCHOR = {"file": "", "line_start": None, "line_end": None, "voice": ""}


def anchor_object(pair):
    """`(file, lines, voice)` -> `{file, line_start, line_end, voice}`。

    lines 是卡里的原样串：`"772-776"`（区间，实测 2,256 条）、`"20"`（单行，195 条）、
    `""`（缺行号，176 条）。单行时 line_start == line_end；缺行号给 None 而不是 0——
    0 会被下游当成"第 0 行"。
    """
    fname = os.path.basename(str(pair[0] or "").strip())
    raw_lines = str(pair[1] or "").strip() if len(pair) > 1 else ""
    voice = str(pair[2] or "").strip() if len(pair) > 2 else ""
    start = end = None
    m = re.match(r"^\s*(\d+)\s*(?:[-~–]\s*(\d+))?\s*$", raw_lines)
    if m:
        start = int(m.group(1))
        end = int(m.group(2)) if m.group(2) else start
    return {"file": fname, "line_start": start, "line_end": end, "voice": voice}

def compile_entry(raw, pid, rules, fallback, warnings):
    """返回 (entry_dict 或 None, err)。"""
    eid = str(raw.get("id") or "").strip()
    if not eid:
        return None, "条目缺 id"
    layer = raw.get("layer")
    if isinstance(layer, list):
        layer = layer[0] if layer else None
    layer = str(layer).strip() if layer else ""
    lm = LAYER_RE.match(layer)
    if lm:
        layer = lm.group(1)
    else:
        sec = raw.get("_section_layer")
        if sec in LAYERS:
            layer = sec
            warnings["layer_from_section"] = warnings.get("layer_from_section", 0) + 1
        else:
            return None, "条目 %s 缺 layer 且节标题补不出" % eid
    trigger = str(raw.get("trigger") or "").strip()
    question = str(raw.get("question") or "").strip()
    action = str(raw.get("action") or "").strip()
    judgment = str(raw.get("judgment") or "").strip()
    nodes = raw.get("nodes")
    node_moves = []
    if isinstance(nodes, list):
        for nd in nodes:
            if isinstance(nd, dict) and nd.get("move"):
                node_moves.append(str(nd.get("move")).strip())
    if not trigger:
        warnings["trigger_missing"] = warnings.get("trigger_missing", 0) + 1
    if not action and not node_moves:
        warnings["action_missing"] = warnings.get("action_missing", 0) + 1
    fires_when = trigger or question or action or judgment
    if not fires_when:
        return None, "条目 %s 四个文本字段全空" % eid
    act = action or " → ".join(node_moves) or judgment or question
    text = entry_text(raw)
    op, rule_id = compile_op(layer, text, rules, fallback)
    kills = ""
    m = KILL_RE.search(text)
    if m:
        kills = clip(m.group(0), 30)
    cost_unit = "none"
    cost_max = 0
    for unit, words in COST_UNITS:
        hits = sum(1 for w in words if w in text)
        if hits:
            cost_unit = unit
            cost_max = min(3, hits)
            break
    conf_raw = raw.get("confidence")
    unscored = bool(raw.get("basis")) and conf_raw in (None, "")
    if not unscored and conf_raw in (None, ""):
        warnings["conf_missing"] = warnings.get("conf_missing", 0) + 1
    conf = None if unscored else _as_float(conf_raw)
    evidence = raw.get("evidence")
    anchors = []
    if isinstance(evidence, list):
        for ev in evidence:
            if isinstance(ev, dict):
                anchors.append((str(ev.get("file") or ""), str(ev.get("lines") or ""),
                                str(ev.get("voice") or "")))
    anchor = anchor_object(anchors[0]) if anchors else EMPTY_ANCHOR

    # detector：卡里 2,627 条全是 `{kind: manual, rubric: …}`，按原样透传。
    # 认不出来的**不伪造** kind：给空 kind 并在 stats 里计数（warnings），让缺口可查。
    det = cardparse.normalize_detector(raw.get("detector"))
    if not det:
        warnings["detector_missing"] = warnings.get("detector_missing", 0) + 1
        det = {"kind": "", "rubric": ""}
    # cast / fails_when：卡里现在一条都没有（183 张卡实测 0 处），一律空数组 +
    # 卡级 fields_missing 标记，好让消费端把「没有」和「解析失败」分开。
    # 真出现了就原样透传，别丢：
    cast_raw = raw.get("cast")
    cast = cast_raw if isinstance(cast_raw, list) else []
    fails_raw = raw.get("fails_when")
    fails_when = fails_raw if isinstance(fails_raw, list) else []
    if not isinstance(cast_raw, list):
        warnings["cast_missing"] = warnings.get("cast_missing", 0) + 1
    if not isinstance(fails_raw, list):
        warnings["fails_when_missing"] = warnings.get("fails_when_missing", 0) + 1

    entry = {
        # 键顺序即 M2 契约顺序（JOINTS/消费端按此取数）
        "act": clip(act, 40),
        "layer": layer,
        "op": op,
        "obj": [],
        "eid": eid,
        "pid": pid,
        # 全文，不截断：下游要能拿它做逐字匹配（旧值 clip 到 40 码点后与卡里 trigger
        # 不一致的实测 328/353 条）。没有 trigger 的 18 条沿用旧回退链 question→action→judgment，
        # 回退次数单独计数，别让回退假装是 trigger。
        "fires_when": fires_when,
        "anchor": dict(anchor),
        "detector": det,
        "cast": cast,
        "fails_when": fails_when,
        "conf": conf,
        "cost": {"unit": cost_unit, "max": cost_max},
        "kills": kills,
        "_rule": rule_id,
        "_text": text,
        "_evidence_n": len(anchors),
        "_raw_conf": conf,
        "_fires_from": "trigger" if trigger else "fallback",
    }
    if not anchors and raw.get("basis"):
        entry["basis"] = str(raw["basis"]).strip()
        entry["text"] = cardparse.reading_text(raw)
        entry["act"] = act
    return entry, None


OBJ_DF_MIN = 2        # obj 词元至少出现在 2 条条目里（否则倒排无共享，§0「123 卡恰 0 分」）
OBJ_DF_MAX = 300      # 超过 300 条的词元（理论/实验/判据一类）不作为唯一话题词
OBJ_GENERIC_DF = 20   # 高于此 df 视为「泛话题锚点」，每条目最多取 1 个


def select_obj_tokens(entries):
    """obj 词元选择（确定性，纯整数比较）：每条目 3 个词元 =

        [泛话题锚点] df >= OBJ_GENERIC_DF 中 df 最高者（brief 里的 2-4 字内容词
                     通常就是这类词，保证常见问句也能与 obj 相交）；
        [专属词 x2]  df < OBJ_GENERIC_DF 中按 tf * len 降序（tf 高、词长更长者
                     更能代表该条目在谈什么）。

    为什么不用纯 idf：全库 226,387 个 2-4 字串里 90% 是单例（df=1），纯 idf 会把
    每条目都塞满「只出现一次」的罕见串，倒排键数≈条目数×3、彼此无共享 →
    §2.3 的 obj_overlap 分项恒 0（实测 LBM brief 的内容词只剩 1 个）。
    df 下限 2 让词元天然在条目间共享，上限 300 剔掉无区分度的泛词。"""
    df = {}
    tf_by_entry = []
    for e in entries:
        counts = {}
        for tok in cjk_bigrams(e["_text"]) + latin_tokens(e["_text"]):
            counts[tok] = counts.get(tok, 0) + 1
        tf_by_entry.append(counts)
        for tok in counts:
            df[tok] = df.get(tok, 0) + 1
    for e, counts in zip(entries, tf_by_entry):
        cand = [(tok, tf, df[tok]) for tok, tf in counts.items()
                if OBJ_DF_MIN <= df[tok] <= OBJ_DF_MAX]
        generic = sorted((c for c in cand if c[2] >= OBJ_GENERIC_DF),
                         key=lambda c: (-c[2], c[0]))
        specific = sorted((c for c in cand if c[2] < OBJ_GENERIC_DF),
                          key=lambda c: (-(c[1] * len(c[0])), -len(c[0]), c[0]))
        picked = [c[0] for c in generic[:1]]
        for c in specific:
            if c[0] not in picked:
                picked.append(c[0])
            if len(picked) >= 3:
                break
        if len(picked) < 3:
            # 兜底：任何出现过的词元里取最长的（仍确定性）
            for tok in sorted(counts, key=lambda t: (-len(t), t)):
                if tok not in picked:
                    picked.append(tok)
                if len(picked) >= 3:
                    break
        e["obj"] = picked[:3]
    return df


# ---------------------------------------------------------------------------
# capacity / role_hint / persona_weight
# ---------------------------------------------------------------------------
def compute_capacity(entries):
    n = len(entries)
    layers = {e["layer"] for e in entries}
    if n < 8:
        return "THIN"
    if layers and layers <= {"L4"}:
        return "VETO_ONLY"
    l2 = [e for e in entries if e["layer"] == "L2"]
    l2_evidence = sum(e.get("_evidence_n", 0) for e in l2)
    if l2 and l2_evidence >= 3:
        return "FULL"
    return "HALF"


def compute_role_hint(entries):
    """role_hint：这张卡在 stage C 里最适合担任什么角色（单标签，确定性）。

    analogy  —— 有 ≥1 条 L2 类比算子（跨分支搬形式；全库仅 25 张，是 §2.4 配额的稀缺资源）
    veto     —— L4 占比 ≥35%（否决集压倒性富）或 ≥25%
    boundary —— L1 占比 ≥17%（知识边界富：适合说「这超出我能判的」）
    do       —— 其余
    判定顺序固定 analogy → veto(≥35%) → boundary → veto(≥25%) → do。
    """
    n = len(entries)
    if not n:
        return "do"
    l4 = sum(1 for e in entries if e["layer"] == "L4")
    l1 = sum(1 for e in entries if e["layer"] == "L1")
    analogy = sum(1 for e in entries if e["layer"] == "L2" and e["op"] == "ANALOGY")
    if analogy >= 1:
        return "analogy"
    if l4 * 100 >= n * 35:
        return "veto"
    if l1 * 100 >= n * 17:
        return "boundary"
    if l4 * 100 >= n * 25:
        return "veto"
    return "do"


def compute_persona_weight(tier, hdr):
    """tier R 还原卡：0.6；materials_note 明确声明两份独立材料互证 → 0.8。

    注意否向表述：`sci.kelvin` 的 materials_note 写的是「没有第二条判断由两份独立材料
    逐句互证」，语义是否定，不能判 0.8 —— 故要求正向短语且前面 20 字内无否定词。
    """
    if tier != "R":
        return 1.0
    note = str(hdr.get("materials_note") or "")
    recon = hdr.get("reconstruction")
    if recon not in (True, "true", "True", "yes"):
        return 0.6
    pos = re.search(
        r"(两份|两条|两处|两个)\s*(独立)?\s*(材料|来源|证据|判断)[^。；;]{0,24}"
        r"(互证|互相印证|逐句互证|同向|一致)",
        note,
    )
    neg = re.search(
        r"(没有|无|未|非|缺乏|不存在)[^。；;]{0,24}(两份|两条|两处)\s*(独立)?\s*(材料|来源|证据|判断)",
        note,
    )
    if pos and not neg:
        return 0.8
    return 0.6


def card_person(hdr, index_row):
    """stage C 精简视图要「person 名」：优先索引「人」列（最短），退化取卡头 person 首段。"""
    if index_row and index_row.get("person"):
        return index_row["person"]
    raw = str(hdr.get("person") or "").strip()
    if not raw:
        return ""
    raw = re.split(r"[（(]", raw)[0]
    raw = raw.split("/")[0].strip()
    return raw[:40]


def card_lang(hdr, index_row):
    lang = hdr.get("lang")
    if isinstance(lang, list):
        lang = lang[0] if lang else None
    if lang:
        return str(lang).strip()
    if index_row and index_row.get("lang"):
        return index_row["lang"]
    return "en"


GROUP_ALIASES = (
    ("古籍", "anc"),
    ("anc", "anc"),
    ("科学家", "sci"),
    ("现代", "sci"),
    ("sci", "sci"),
)


def canonical_group(raw):
    """把卡片头 / 索引小节的族名归一到 sci|anc|inv|other。

    §2.4 的同族限制比较 (group, lang)，族名必须稳定：索引里的小节名是
    「科学家卡（现代 / 欧美，132 张）」这种带统计的标题，卡片头里写的是「现代」「古籍」，
    两套写法必须归一到同一套族码，否则同族判不出来。
    """
    text = str(raw or "").strip()
    low = text.lower()
    for needle, code in GROUP_ALIASES:
        if needle in low:
            return code
    return "other"


def card_group(hdr, pid, index_row):
    group = hdr.get("group")
    if isinstance(group, list):
        group = group[0] if group else None
    code = canonical_group(group)
    if code != "other":
        return code
    if index_row and index_row.get("group"):
        code = canonical_group(index_row["group"])
        if code != "other":
            return code
    if pid.startswith("anc."):
        return "anc"
    if pid.startswith("sci."):
        return "sci"
    return "other"


# ---------------------------------------------------------------------------
# 00_索引.md：只用来补 lang / group / tier（卡片头缺字段时），不做主键
# ---------------------------------------------------------------------------
def _canonical_cards_dir(cards_dir):
    """manifest.cards_dir 写成「相对仓库根」的形式：这样 `build_index.py dsh-cards/cards`
    与 `build_index.py`（默认绝对路径）产出的 index.json byte 完全相同（同输入同结果）。"""
    try:
        rel = os.path.relpath(os.path.abspath(cards_dir), REPO_ROOT)
    except ValueError:          # Windows 跨盘符等
        rel = os.path.abspath(cards_dir)
    if rel.startswith(".."):
        rel = os.path.abspath(cards_dir)
    return rel.replace(os.sep, "/")


def load_index_md(cards_dir):
    path = os.path.join(cards_dir, "00_索引.md")
    rows = {}
    if not os.path.exists(path):
        return rows
    section = ""
    with open(path, encoding="utf-8") as fh:
        for line in fh:
            line = line.rstrip("\n")
            if line.startswith("#"):
                section = line.strip("# ").strip()
                continue
            if not line.startswith("|"):
                continue
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if len(cells) < 4:
                continue
            pid = cells[0].strip("` ")
            if not re.match(r"^[a-z]+\.[A-Za-z0-9_.\-]+$", pid):
                continue
            rows[pid] = {
                "person": cells[1].strip() if len(cells) > 1 else "",
                "tier": cells[2] if len(cells) > 2 and cells[2] not in ("", "—", "-") else "",
                "lang": cells[3] if len(cells) > 3 else "",
                "group": section,
            }
    return rows


# ---------------------------------------------------------------------------
# 主构建
# ---------------------------------------------------------------------------
def builder_id(path=None):
    """索引构建器指纹：sha256(本脚本) + 行数。

    为什么要有这个字段：同一批卡换一版 build_index.py 重编，entries 会**全部不同**
    （anchor 变字符串、detector/cast 丢失），而 index.json 本身没有任何痕迹能区分是谁编的。
    写进 manifest 后，读到索引就能判断它是不是当前工具产出的。
    """
    import hashlib
    path = path or os.path.abspath(__file__)
    with open(path, "rb") as fh:
        raw = fh.read()
    return {
        "sha256": hashlib.sha256(raw).hexdigest(),
        "lines": raw.count(b"\n"),
        "name": os.path.basename(path),
    }


def build(cards_dir, rules_path, verbose=False):
    t0 = time.time()
    rules, fallback = load_rules(rules_path)
    if not os.path.isdir(cards_dir):
        raise SystemExit("卡片目录不存在: %s" % cards_dir)
    index_rows = load_index_md(cards_dir)
    files = sorted(
        f for f in os.listdir(cards_dir)
        if f.endswith(".md") and not f.startswith("00_")
    )
    compile_failed = []
    warnings = {}
    n_quotes = 0
    n_entries_noq = 0
    cards_parsed = []
    seen_pid = {}
    for fname in files:
        path = os.path.join(cards_dir, fname)
        try:
            card = _PARSE_CARD(path) if _PARSE_CARD is not None else parse_card(path)
        except (UnicodeDecodeError, ValueError) as exc:
            compile_failed.append({"file": fname, "pid": "", "why": "解析异常: %s" % exc})
            continue
        for err in card["errors"]:
            # M2：错误必须带卡内行号（cardparse 给的 line 是绝对行号），
            # 否则「哪一张卡的第几行坏了」只能靠人去 grep，等于静默跳过。
            line = err.get("line") or 0
            compile_failed.append({
                "file": fname,
                "pid": card["pid"],
                "line": line,
                "why": ("%s:%d: %s" % (fname, line, err["msg"])) if line else err["msg"],
            })
        if not card["pid"]:
            compile_failed.append({"file": fname, "pid": "", "why": "缺 portrait_id 且标题也推不出"})
            continue
        if card["pid"] in seen_pid:
            compile_failed.append({
                "file": fname,
                "pid": card["pid"],
                "why": "portrait_id 与 %s 重复" % seen_pid[card["pid"]],
            })
            continue
        seen_pid[card["pid"]] = fname
        cards_parsed.append(card)

    # 第一遍：编译条目
    all_entries = []
    per_card_entries = {}
    for card in cards_parsed:
        pid = card["pid"]
        rows = index_rows.get(pid, {})
        entries = []
        for raw in card.get("raw_entries") or []:
            ent, err = compile_entry(raw, pid, rules, fallback, warnings)
            if err:
                compile_failed.append({"file": card["file"], "pid": pid, "why": err})
                continue
            entries.append(ent)
            qs = [str(ev.get("quote") or "") for ev in (raw.get("evidence") or [])
                  if isinstance(ev, dict)]
            qs = [q for q in qs if q.strip()]
            n_quotes += len(qs)
            if not qs:
                n_entries_noq += 1
        if not entries:
            compile_failed.append({"file": card["file"], "pid": pid, "why": "卡片无可用条目"})
            continue
        per_card_entries[pid] = entries
        all_entries.extend(entries)

    # obj 词元（需要全库 df，故单独一遍）
    select_obj_tokens(all_entries)

    # 组装卡片
    cards = []
    for card in cards_parsed:
        pid = card["pid"]
        entries = per_card_entries.get(pid)
        if not entries:
            continue
        rows = index_rows.get(pid, {})
        hdr = card["hdr"]
        tier = hdr.get("tier")
        if isinstance(tier, list):
            tier = tier[0] if tier else None
        tier = str(tier).strip() if tier else ""
        tm = re.match(r"^([ABCR])\b", tier)
        tier = tm.group(1) if tm else (rows.get("tier") or "—")
        hooks = _as_list(hdr.get("retrieval_hooks"))
        hooks = [str(h).strip() for h in hooks if str(h).strip()]
        if not hooks:
            warnings["hooks_missing"] = warnings.get("hooks_missing", 0) + 1
        cost_units = sorted({e["cost"]["unit"] for e in entries if e["cost"]["unit"] != "none"})
        # 来源多样性：该卡 evidence 里 file 去重数 + 条目数（心理学复审：单来源卡 138/183，
        # 每来源平均 12.2 条 → 召回端需要这个字段做来源校准，不需要再看卡面）。
        src_files = set()
        for raw in card.get("raw_entries") or []:
            for ev in raw.get("evidence") or []:
                f = ev.get("file") if isinstance(ev, dict) else ev
                f = str(f or "").strip()
                if f:
                    src_files.add(f)
        cards.append({
            "pid": pid,
            "person": card_person(hdr, rows),
            "tier": tier,
            "lang": card_lang(hdr, rows),
            "group": card_group(hdr, pid, rows),
            "persona_weight": compute_persona_weight(tier, hdr),
            **({"auto_priority": "secondary"} if hdr.get("auto_priority") == "secondary" else {}),
            "capacity": compute_capacity(entries),
            "role_hint": compute_role_hint(entries),
            "hooks": hooks,
            "cost_units": cost_units,
            "anchors_n": sum(e.get("_evidence_n", 0) for e in entries),
            "n_entries": len(entries),
            "n_sources": len(src_files),
            # 卡级「字段有没有」：cast / fails_when 现在 183 张卡一处都没有，条目里给的是
            # 空数组；这里标记清楚，好让消费端把「卡里没有这个字段」与「解析失败」分开。
            "fields_missing": {
                "cast": all(not e["cast"] for e in entries),
                "fails_when": all(not e["fails_when"] for e in entries),
            },
            "detector_kinds": sorted({e["detector"]["kind"] for e in entries if e["detector"]["kind"]}),
        })
    cards.sort(key=lambda c: c["pid"])

    # 组装条目 + 倒排
    entries_out = []
    inverted = {}
    fallback_n = 0
    for e in sorted(all_entries, key=lambda x: (x["pid"], x["eid"])):
        if e["_rule"] == "__fallback__":
            fallback_n += 1
        # 键顺序 = M2 契约顺序：{act,layer,op,obj,eid,pid,fires_when,anchor,detector,
        # cast,fails_when,conf,cost,kills}。内部私键（_rule/_text/_evidence_n）不出索引。
        entries_out.append({
            "act": e["act"],
            "layer": e["layer"],
            "op": e["op"],
            "obj": e["obj"],
            "eid": e["eid"],
            "pid": e["pid"],
            "fires_when": e["fires_when"],
            "anchor": e["anchor"],
            **({"basis": e["basis"], "text": e["text"]} if e.get("basis") else {}),
            "detector": e["detector"],
            "cast": e["cast"],
            "fails_when": e["fails_when"],
            "conf": e["conf"],
            "cost": e["cost"],
            "kills": e["kills"],
        })
        for tok in e["obj"]:
            inverted.setdefault(tok, set()).add(e["eid"])
    inverted_out = {tok: sorted(eids) for tok, eids in sorted(inverted.items())}

    # manifest
    cards_manifest = {}
    max_mtime = 0.0
    for card in cards_parsed:
        cards_manifest[card["pid"]] = card["sha256"][:16]
        max_mtime = max(max_mtime, card["mtime"])
    built_at = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime(max_mtime)) if max_mtime else "1970-01-01T00:00:00Z"

    index = {
        "version": VERSION,
        "manifest": {
            "builder": builder_id(),
            "cards_dir": _canonical_cards_dir(cards_dir),
            "cards": cards_manifest,
            "built_at": built_at,
            # 条目/引文口径（cardparse.counts 同一口径）：entries 与 load_catalog 必须相等，
            # quotes 是**逐字引文**条数，evidence 是 evidence 项数（含无 quote 的 file/lines）
            "counts": {
                "entries": len(entries_out),
                "entries_with_quotes": len(entries_out) - n_entries_noq,
                "entries_without_quotes": n_entries_noq,
                "quotes": n_quotes,
                "evidence": sum(c["anchors_n"] for c in cards),
        "quotes": n_quotes,
        "entries_without_quotes": n_entries_noq,
            },
        },
        "cards": cards,
        "entries": entries_out,
        "inverted": inverted_out,
    }

    stats = {
        "cards": len(cards),
        "entries": len(entries_out),
        "evidence": sum(c["anchors_n"] for c in cards),
        "quotes": n_quotes,
        "entries_without_quotes": n_entries_noq,
        "compile_failed": compile_failed,
        "fallback_n": fallback_n,
        "warnings": warnings,
        "op": {},
        "capacity": {},
        "role_hint": {},
        "tier": {},
        "layer": {},
        "obj_tokens": len(inverted_out),
        "seconds": time.time() - t0,
        "version": VERSION,
    }
    for e in entries_out:
        stats["op"][e["op"]] = stats["op"].get(e["op"], 0) + 1
        stats["layer"][e["layer"]] = stats["layer"].get(e["layer"], 0) + 1
    for c in cards:
        stats["capacity"][c["capacity"]] = stats["capacity"].get(c["capacity"], 0) + 1
        stats["role_hint"][c["role_hint"]] = stats["role_hint"].get(c["role_hint"], 0) + 1
        stats["tier"][c["tier"]] = stats["tier"].get(c["tier"], 0) + 1
    return index, stats


def dump_index(index, out_path):
    payload = json.dumps(index, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    data = payload.encode("utf-8")
    tmp = out_path + ".tmp"
    with open(tmp, "wb") as fh:
        fh.write(data)
        fh.write(b"\n")
    os.replace(tmp, out_path)
    return len(data) + 1


def print_stats(stats, out_path, nbytes=None, stream=sys.stdout):
    def _p(*args):
        print(*args, file=stream)

    _p("== build_index stats ==")
    _p("version           : %s" % stats["version"])
    _p("cards             : %d" % stats["cards"])
    _p("entries           : %d" % stats["entries"])
    _p("evidence(anchors) : %d" % stats["evidence"])
    _p("quotes            : %d" % stats.get("quotes", 0))
    _p("no-quote entries  : %d" % stats.get("entries_without_quotes", 0))
    _p("obj tokens        : %d" % stats["obj_tokens"])
    _p("layer             : %s" % " ".join("%s=%d" % (k, stats["layer"][k]) for k in sorted(stats["layer"])))
    _p("op                : %s" % " ".join("%s=%d" % (k, stats["op"][k]) for k in sorted(stats["op"], key=lambda o: (-stats["op"][o], o))))
    _p("capacity          : %s" % " ".join("%s=%d" % (k, stats["capacity"][k]) for k in sorted(stats["capacity"])))
    _p("role_hint         : %s" % " ".join("%s=%d" % (k, stats["role_hint"][k]) for k in sorted(stats["role_hint"])))
    _p("tier              : %s" % " ".join("%s=%d" % (k, stats["tier"][k]) for k in sorted(stats["tier"])))
    total = max(1, stats["entries"])
    _p("PRECEDENT total   : %d (%.2f%%)" % (stats["op"].get("PRECEDENT", 0), 100.0 * stats["op"].get("PRECEDENT", 0) / total))
    _p("PRECEDENT fallback: %d (%.2f%%)  <- 无规则命中、走 fallback_op" % (stats["fallback_n"], 100.0 * stats["fallback_n"] / total))
    _p("warnings          : %s" % (" ".join("%s=%d" % (k, stats["warnings"][k]) for k in sorted(stats["warnings"])) or "none"))
    _p("compile_failed    : %d%s" % (len(stats["compile_failed"]), "" if not stats["compile_failed"] else " -> " + json.dumps(stats["compile_failed"][:5], ensure_ascii=False)))
    if nbytes is not None:
        _p("index bytes       : %d (%.2f MB)" % (nbytes, nbytes / 1048576.0))
        _p("index path        : %s" % out_path)
    _p("build seconds     : %.3f" % stats["seconds"])


def main(argv=None):
    ap = argparse.ArgumentParser(description="召回 v2 离线索引编译器（纯 stdlib、确定性）")
    ap.add_argument("cards_dir", nargs="?", default=DEFAULT_CARDS_DIR,
                    help="卡片目录（默认 dsh-cards/cards）")
    ap.add_argument("out_path", nargs="?", default=DEFAULT_OUT, help="输出 index.json 路径")
    ap.add_argument("--out", dest="out_opt", default=None, help="同 out_path（给编排脚本用的显式写法）")
    ap.add_argument("--cards", dest="cards_opt", default=None, help="同 cards_dir（给编排脚本用的显式写法）")
    ap.add_argument("--rules", default=DEFAULT_RULES, help="ops_rules.json 路径")
    ap.add_argument("--stats-only", action="store_true", help="只编译出统计，不写文件")
    ap.add_argument("--quiet", action="store_true", help="不打印统计")
    args = ap.parse_args(argv)
    cards_dir = args.cards_opt or args.cards_dir
    out_path = args.out_opt or args.out_path
    if args.out_opt is None and args.out_path == DEFAULT_OUT and args.cards_dir == DEFAULT_CARDS_DIR:
        out_path = DEFAULT_OUT

    index, stats = build(cards_dir, args.rules)
    nbytes = None
    if not args.stats_only:
        nbytes = dump_index(index, out_path)
    if not args.quiet:
        print_stats(stats, out_path, nbytes=nbytes)
    return 0 if not stats["compile_failed"] else 1


# ---------------------------------------------------------------------------
if __name__ == "__main__":
    sys.exit(main())
