#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""card_lint.py — 画像卡库静态检查器（纯 stdlib，条目解析复用 cardparse.py）。

只检查文件结构、条目和引文格式。内容质量由维护者结合原始材料判断。

用法（从仓库根或任意 cwd 都能跑，路径由 __file__ 推出）：

    python3 tools/card_lint.py --all
    python3 tools/card_lint.py --all --json > /tmp/card_lint.json
    python3 tools/card_lint.py --card sci.bohr
    python3 tools/card_lint.py --codes      # 只打问题码表
    python3 tools/card_lint.py --selftest   # 合成用例自测（写 /tmp）

退出码：0 = 没有 E 级问题（W 可以有）；1 = 有 E 级问题；2 = 库级错误（目录不存在 /
cardparse 缺失 / 参数非法）。CI 里直接看退出码即可。

常用问题码（全部问题码见 --codes，E=阻断、W=告警）：

    C01 E  卡头不是本方言的合法写法（未加引号的 `: `、制表符、重复键、无法识别的
           头部行、cardparse 整体解析异常）
    C02 E  flow 式条目 `- {…}`（范式 §1 硬约束：必须写成块式 `- id:` 起的多行）
    C03 E  evidence.voice 缺失或非法；L1–L4 用了非 self 声音（tier R +
           reconstruction:true 的还原卡按范式 §14 放行 biographer/witness/record；
           clinician 一律只许 L6）
    C04 E  grade 不在封闭枚举 {L1,L2,L3,L4}（证据强度档，与 layer 无关；把层号
           L6、卡 tier A/B、L0 写进 grade 都是越界）
    C05 E  confidence 不是 [0,1] 区间的数值（high/medium、被后续行吞并的脏值都报）
    C06 E  retrieval_hooks 条数不在 3–6
    C07 E  层配额超上限（L1≤3 / L2≤6 / L3≤4 / L4≤5 / L6≤3）；少于下限记 W
    C08 E  tier 缺失或不在 {A,B,C,R}
    C09 E  文件名 ≠ portrait_id（文件名必须是 `<pid>.md`）
    C10 E  同卡内同一 (file,lines) 锚被多条条目复用（违反「证据唯一」）
    C11 W  未知字段（头部 / 条目的键不在白名单；`name` 视作 person 的旧别名提示）
    C12 E  必填字段缺失（条目：id/layer/judgment/detector/evidence/grade/confidence；
            L1–L4 另要 trigger+action，L6 另要 action 或 nodes（trigger/question 可选）。
            头部 person/portrait_id/tier/sources/anchor/voice_mix/
           retrieval_hooks/disclaimer；条目 trigger/action/judgment/detector/
           evidence/grade/confidence）。materials_note、条目 layer 行缺失记 W。

已知边界（诚实声明，不假装覆盖）：
  * 不校验 quote 是否真是源文件逐字子串（那要读 语料/，属 verify 层，下一步做）；
  * 不判 voice 与实际语料是否一致（语义问题）；
  * 不检查 00_索引.md 与卡库同步（属 build_index/reindex 层）。
"""

import argparse
import hashlib
import json
import os
import re
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_CARDS = os.path.abspath(os.path.join(HERE, "..", "dsh-cards", "cards"))
sys.path.insert(0, HERE)
try:                                                  # 条目解析的唯一实现
    import cardparse
except ImportError:                                   # pragma: no cover - 部署缺文件
    cardparse = None

SCHEMA = "cardlint/1"

CODES = {
    "C01": ("E", "卡头不是合法方言（未加引号的 `: `、制表符、重复键、无法识别的头部行、解析异常）"),
    "C02": ("E", "flow 式条目 `- {…}`（必须块式）"),
    "C03": ("E", "evidence.voice 缺失/非法，或 L1–L4 用了非 self 声音"),
    "C04": ("E", "grade 不在 {L1,L2,L3,L4}"),
    "C05": ("E", "confidence 不是 [0,1] 数值"),
    "C06": ("E", "retrieval_hooks 条数不在 3–6"),
    "C07": ("E", "层配额超上限"),
    "C08": ("E", "tier 缺失或非法"),
    "C09": ("E", "文件名 ≠ portrait_id"),
    "C10": ("E", "同卡内同一锚复用：quote 相同=E，仅 lines 相同=W（锚粒度粗）"),
    "C11": ("W", "未知字段"),
    "C12": ("E", "必填字段缺失"),
    "C13": ("E", "status/anchor_grade 非法或与 derived_from 不自洽"),
    "C14": ("E", "带 derived_from 的卡缺 profile_5d 或五维不全"),
    "C15": ("E", "status=draft 的条目缺 fails_when 或 confidence>0.6"),
    "C16": ("W", "action 与 judgment 同句（机械切片症状，须改写成算子）"),
}

TIERS = ("A", "B", "C", "R")
STATUSES = ("canonical", "draft", "retired")
ANCHOR_GRADES = ("line", "book", "none")
FIVE_KEYS = ("first_cut", "grip", "detour", "blind_spot", "handoff")
LAYERS = ("L1", "L2", "L3", "L4", "L6")
GRADES = ("L1", "L2", "L3", "L4")
VOICES = ("self", "witness", "clinician", "record", "biographer", "editor")
# 范式 §14：第三方还原卡（tier R + reconstruction:true）L1–L4 允许的第三方声音
R_VOICES = ("self", "biographer", "witness", "record", "editor")
QUOTA_MAX = {"L1": 3, "L2": 6, "L3": 4, "L4": 5, "L6": 3}      # 范式 §5/§12；L6 上限 3（患者日记可 3 条轨迹）
QUOTA_MIN = {"L1": 1, "L2": 4, "L3": 3, "L4": 3, "L6": 1}      # 下限只告警

KNOWN_HEADER = {
    "person", "portrait_id", "tier", "lang", "group", "sources", "anchor",
    "anchor_note", "voice_mix", "retrieval_hooks", "disclaimer", "materials_note",
    "materials_note_append", "reconstruction", "persona_weight", "persona_eligible", "auto_priority",
    "rename_test",   # R3 换名检验记录
    # R3 卡片写作实际引入的说明性头字段（内容有价值，统一收编进 schema v2）
    "person_note",   # 人物↔传主校勘说明（异体字/生卒存疑/不入条目的理由）
    "voice_note",    # 声音分层与取样范围说明（谁的第一人称可采信、谁只进 L6）
    "anchor_files",  # 本卡全部锚定文件清单（块式列表）
    "selfcheck",     # 该卡的自检记录（跑过什么命令、读数），只作审计留痕
    # 卡库分层字段（C13–C15 校验）：canonical 与 draft 同库不同池
    "status",        # canonical | draft | retired；缺省按 canonical
    "anchor_grade",  # line | book | none；book 表示只有二手档案、无行号
    "review_state",  # machine_scaffold | human_pass（draft 的来源状态）
    "derived_from",  # 派生的源档（如 personas/einstein.md）
    "profile_5d",    # 五维研究摘要（first_cut/grip/detour/blind_spot/handoff）
    "op_profile",    # 该卡的算子分布摘要（16 类计数）
}
# 已弃用头字段：仍在 3 张卡里，给出可执行的改名提示（比「未知字段」更有用）
DEPRECATED_HEADER = {"note": "materials_note"}
HEADER_ALIASES = {"name": "person"}                    # name 是 person 的别名
REQUIRED_HEADER = ("person", "portrait_id", "tier", "sources", "anchor",
                   "voice_mix", "retrieval_hooks", "disclaimer")

# 群像条目允许的字段
ENTRY_FIELDS = {
    "id", "layer", "scope", "trigger", "action", "judgment", "question",
    "detector", "grade", "confidence", "evidence", "cost", "status",
    "createdAt", "lastConfirmedAt", "expiresAt",
    # L1
    "domain", "can", "cannot", "minModel", "lastBrokenAt",
    # L3
    "dimension", "weight", "anchors",
    # L4
    "object", "level", "reasonPred",
    # L5
    "kind", "value", "hierarchy",
    # L6
    "problem", "criterion", "nodes", "edges", "at", "move", "why", "observed",
    # 范式 §14 还原卡
    "basis", "reconstruction", "with_action",
    # 跨层复用证据时的显式指回（R3 数据模型裁定）
    "refs",
    # R3 卡片写作实际引入的可证伪性/材料字段：条目级，全部只作语义补充，不参与召回
    "fails_when", "review_state", "anchor_grade",
    # 反证条件（G2 可证伪：什么情况下这条判断倒）
    "withdraw_if",   # 撤回条件（同族写法，与 retract_if 等价语义）
    "sample_size",   # 该条目所依据的材料规模（条数/人数/页数）
    "era_claim",     # 时代性断言（只在某年代语境成立）
    "subject",       # 条目的主语（第三人称卡区分「我/他」时用）
    "risk_flag",     # 过度推断风险标记
    "canonical",     # 与其它卡同构念时的规范条目 id
    "note",          # 条目级注释（不入召回）
}
# 必填按层分（R3 数据模型裁定）：
#   所有条目：{id, layer, judgment, detector, evidence, grade, confidence}
#   L1–L4：另要 trigger + action
#   L6：另要 action **或** nodes（触发语 trigger/question 均可选，两种风格等价）
REQUIRED_ENTRY = ("judgment", "detector", "evidence", "grade", "confidence")
REQUIRED_ENTRY_NARRATIVE = ("trigger", "action")
L6_CONTENT_FIELDS = ("action", "nodes")

HEADER_KEY_RE = re.compile(r"^([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.*)$")
FLOW_ENTRY_RE = re.compile(r"^- \{")
ENTRY_ID_RE = re.compile(r"^- id:\s*(\S+)\s*$")


# ---------------------------------------------------------------------------
# 单卡检查
# ---------------------------------------------------------------------------
def _norm_quote(text):
    """比对用：把 NBSP/中文全角空格/连续空白压成单空格（与 cardparse/源文归一一致）。"""
    if not text:
        return ""
    text = text.replace("\u00a0", " ").replace("\u2009", " ").replace("\u3000", " ")
    return re.sub(r"\s+", " ", text).strip()


def _finding(code, level, file, pid, line, eid, msg):
    return {"code": code, "level": level, "file": file, "pid": pid,
            "line": line, "eid": eid, "msg": msg}


def _split_header(lines):
    """卡头 = 第一个 `^#{2,3}\\s` 或第一个条目行之前（与 cardparse 同一边界）。"""
    for i, line in enumerate(lines):
        if re.match(r"^#{2,3}\s", line) or ENTRY_ID_RE.match(line) or FLOW_ENTRY_RE.match(line):
            return lines[:i]
    return lines


# 卡头里「值可以是列表」的键：这些键后面顶格 `- ` 项是本方言合法写法
# （卡库里 33 张卡把 retrieval_hooks 写成零缩进列表；sources 也有同样写法）。
HEADER_LIST_KEYS = frozenset((
    "sources", "retrieval_hooks", "tags", "aliases", "related", "refs",
    "see_also", "materials", "evidence_files", "hooks",
))


def _header_syntax_findings(hdr_lines):
    """C01：本方言比严格 YAML 宽松，但下列写法连方言都读错/读丢。

    零缩进列表项（顶格 `- `）是合法写法，前提是它紧跟在某个列表型键之后
    （中间可隔空行/注释）；否则仍按「无法识别的头部行」报。
    """
    out, seen = [], set()
    in_zero_list = False
    for idx, raw in enumerate(hdr_lines, 1):
        line = raw.rstrip("\n").rstrip("\r")
        if not line.strip() or line.lstrip().startswith("#"):
            continue                                  # 空行/注释不打断列表上下文
        if line.startswith(" ") or line.startswith("\t"):
            if "\t" in line:
                out.append((idx, "卡头含制表符（请改空格缩进）"))
            continue                                  # 缩进行交给方言解析
        if line == "-" or line.startswith("- "):
            if in_zero_list:
                continue                              # 列表型键之后的顶格列表项：合法
            out.append((idx, "顶格列表项的前面不是列表型键：%r" % line[:60]))
            continue
        m = HEADER_KEY_RE.match(line)
        if not m:
            in_zero_list = False
            out.append((idx, "无法识别的头部行：%r" % line[:60]))
            continue
        key, rest = m.group(1), m.group(2).strip()
        in_zero_list = (key in HEADER_LIST_KEYS) and not rest
        if key in seen:
            out.append((idx, "重复键 %s（方言只取第一次出现）" % key))
        seen.add(key)
        if rest and rest[0] not in "\"'[{&*|>" and ": " in rest:
            out.append((idx, "%s 的值是未加引号的 plain scalar，内含 ': '（加引号包裹）" % key))
    return out


def _bad_nodes(nodes):
    """L6 节点必须是 [{at, move, why}]；返回缺 at/move 的节点数（非列表按 1 计）。"""
    if not isinstance(nodes, list):
        return 1
    bad = 0
    for node in nodes:
        if not isinstance(node, dict) or node.get("at") in (None, "") or not node.get("move"):
            bad += 1
    return bad


def _grade_error(grade):
    return grade not in GRADES


def _confidence_error(conf):
    try:
        val = float(conf)
    except (TypeError, ValueError):
        return True
    return not (0.0 <= val <= 1.0)


def _check_voice(voice, layer, tier, reconstruction):
    """返回错误说明；None 表示通过。"""
    if not voice:
        return "evidence 缺 voice"
    if voice not in VOICES:
        return "voice=%r 不在 {self,witness,clinician,record,biographer,editor}" % voice
    if voice == "clinician" and layer != "L6":
        return "voice=clinician 只能用于 L6 时间线（规格 §3.5）"
    if layer in ("L1", "L2", "L3", "L4") and voice != "self":
        if not (tier == "R" and reconstruction):
            return "%s 条目用了 voice=%s；只有 tier R + reconstruction:true 的还原卡才允许第三方声音（范式 §14）" % (layer, voice)
        if voice not in R_VOICES:
            return "%s 条目用了 voice=%s；还原卡在这几层只允许 %s" % (layer, voice, "/".join(R_VOICES))
    return None


def lint_card(path, cards_dir="", card_filter=None):
    """检查一张卡 → findings 列表。解析失败只返回 C01 一条（其余无从查起）。"""
    name = os.path.basename(path)
    pid_hint = name[:-3] if name.endswith(".md") else name
    try:
        with open(path, encoding="utf-8") as fh:
            text = fh.read()
    except OSError as exc:
        return [_finding("C01", "E", name, pid_hint, 0, "", "读不出来：%s" % exc)]
    lines = text.replace("\r\n", "\n").split("\n")
    out = []

    # C02：flow 式条目（先用原文判，解析器救不回来也不影响报码）
    flow_lines = [i + 1 for i, line in enumerate(lines) if FLOW_ENTRY_RE.match(line)]
    if flow_lines:
        out.append(_finding("C02", "E", name, pid_hint, flow_lines[0], "",
                            "flow 式条目 %d 条（首条第 %d 行）：改写成块式 `- id:` + 逐字段多行"
                            % (len(flow_lines), flow_lines[0])))

    # C01：头部方言
    for line_no, msg in _header_syntax_findings(_split_header(lines)):
        out.append(_finding("C01", "E", name, pid_hint, line_no, "", msg))

    if cardparse is None:
        out.append(_finding("C01", "E", name, pid_hint, 0, "",
                            "cardparse.py 不在 %s，无法解析条目" % HERE))
        return out
    try:
        card = cardparse.parse_card(path)
    except Exception as exc:                        # CardParseError 及其它方言崩溃
        out.append(_finding("C01", "E", name, pid_hint, getattr(exc, "line", 0) or 0, "",
                            "cardparse 解析异常：%s" % str(exc)[:160]))
        return out

    # M2：条目级解析错误必须报出来，不许静默跳过（否则「183 卡全过」可以掩盖漏条目）。
    # cardparse 给的 line 是卡内绝对行号，直接进 finding。
    for err in (card.get("errors") or []):
        out.append(_finding("C01", "E", name, card.get("pid") or pid_hint,
                            int(err.get("line") or 0), "",
                            "条目解析失败：%s" % str(err.get("msg") or "")[:160]))

    pid = card.get("pid") or ""
    tier = card.get("tier") or ""
    hdr = card.get("hdr") or {}
    reconstruction = bool(hdr.get("reconstruction")) and \
        str(hdr.get("reconstruction")).strip().lower() not in ("false", "no", "0", "")

    # C09：文件名必须是 <pid>.md
    if pid and pid_hint != pid:
        out.append(_finding("C09", "E", name, pid, 0, "",
                            "文件名 %s 与 portrait_id %s 不一致（改成 %s.md）"
                            % (name, pid, pid)))
    # C08：tier
    if not tier:
        out.append(_finding("C08", "E", name, pid, 0, "", "缺 tier（A/B/C/R）"))
    elif tier not in TIERS:
        out.append(_finding("C08", "E", name, pid, 0, "",
                            "tier=%r 不在 {A,B,C,R}" % tier))

    # C11/C12：头部字段
    alias_seen = []
    for key in sorted(hdr):
        if key in KNOWN_HEADER:
            continue
        if key in HEADER_ALIASES:
            alias_seen.append(key)
            out.append(_finding("C11", "W", name, pid, 0, "",
                                "头部字段 %s 是旧别名（规范字段是 %s）"
                                % (key, HEADER_ALIASES[key])))
        elif key in DEPRECATED_HEADER:
            out.append(_finding("C11", "W", name, pid, 0, "",
                                "头部字段 %r 已弃用，请改名 %s（二者语义相同，下游只认后者）"
                                % (key, DEPRECATED_HEADER[key])))
        else:
            out.append(_finding("C11", "W", name, pid, 0, "",
                                "未知头部字段 %r（不在白名单，易被下游静默忽略）" % key))
    for key in REQUIRED_HEADER:
        if key == "person" and (hdr.get("person") or alias_seen):
            continue
        if not hdr.get(key):
            out.append(_finding("C12", "E", name, pid, 0, "", "缺必填头部字段 %s" % key))
    if not hdr.get("materials_note"):
        out.append(_finding("C12", "W", name, pid, 0, "",
                            "缺 materials_note（范式 §12：tier A/B/R 都应写材料与推断链）"))

    # C13：状态与锚级
    status = str(hdr.get("status") or "canonical").strip()
    anchor_grade = str(hdr.get("anchor_grade") or "line").strip()
    derived = str(hdr.get("derived_from") or "").strip()
    if status not in STATUSES:
        out.append(_finding("C13", "E", name, pid, 0, "",
                            "status=%r 不在 {canonical,draft,retired}" % status))
    if anchor_grade not in ANCHOR_GRADES:
        out.append(_finding("C13", "E", name, pid, 0, "",
                            "anchor_grade=%r 不在 {line,book,none}" % anchor_grade))
    if derived and not str(hdr.get("status") or "").strip():
        out.append(_finding("C13", "W", name, pid, 0, "",
                            "有 derived_from 却没写 status（默认按 canonical，会混进正式池）"))
    if anchor_grade == "book" and not str(hdr.get("anchor_note") or "").strip():
        out.append(_finding("C13", "W", name, pid, 0, "",
                            "anchor_grade=book 但缺 anchor_note（无法判断资料来源）"))

    # C14：五维摘要
    if derived:
        five = hdr.get("profile_5d")
        if not isinstance(five, dict):
            out.append(_finding("C14", "E", name, pid, 0, "",
                                "有 derived_from 但缺 profile_5d 对象"))
        else:
            miss = [k for k in FIVE_KEYS if not str(five.get(k) or "").strip()]
            if miss:
                out.append(_finding("C14", "W", name, pid, 0, "",
                                    "profile_5d 缺维 %s" % ",".join(miss)))
            short = [k for k in FIVE_KEYS
                     if str(five.get(k) or "").strip() and not 8 <= len(str(five.get(k))) <= 120]
            if short:
                out.append(_finding("C14", "W", name, pid, 0, "",
                                    "profile_5d 维度长度不在 8–120 字：%s" % ",".join(short)))
            # 断句/引号不配对：切片或拼接留下的半句，缺少可执行的信息。
            for k in FIVE_KEYS:
                v = str(five.get(k) or "").strip()
                if not v:
                    continue
                pairs = (("“", "”"), ("「", "」"), ("（", "）"), ("(", ")"))
                bad = [a + b for a, b in pairs if v.count(a) != v.count(b)]
                if bad:
                    out.append(_finding("C14", "W", name, pid, 0, "",
                                        "profile_5d.%s 引号/括号不配对：%s" % (k, ",".join(bad))))
                if len(v) > 24 and v[-1] in "的和与及或在把被从对为但而且就都还也":
                    out.append(_finding("C14", "W", name, pid, 0, "",
                                        "profile_5d.%s 是断句（停在虚词上）：%s" % (k, v[-12:])))

    if hdr.get("auto_priority", "normal") not in ("normal", "secondary"):
        out.append(_finding("C12", "E", name, pid, 0, "", "auto_priority 须为 normal 或 secondary"))
    # C06：hooks 条数
    hooks = card.get("hooks") or []
    if not (3 <= len(hooks) <= 6):
        out.append(_finding("C06", "E", name, pid, 0, "",
                            "retrieval_hooks %d 条，须 3–6 条（范式 §1）" % len(hooks)))

    # 逐条目
    layer_counts = {L: 0 for L in LAYERS}
    anchor_use = {}
    seen_eid = set()
    for ent in card.get("entry_objs") or []:
        eid = ent.get("eid") or ""
        layer = ent.get("layer") or ""
        raw = ent.get("raw_fields") or {}
        if not eid:
            out.append(_finding("C12", "E", name, pid, 0, "", "条目缺 id"))
            continue
        if eid in seen_eid:
            out.append(_finding("C01", "E", name, pid, 0, eid, "同一个 id 出现两次"))
        seen_eid.add(eid)
        layer = layer if layer in LAYERS else ""
        if layer:
            layer_counts[layer] += 1
        # 必填条目字段（按层不同）
        if "layer" not in raw:
            out.append(_finding("C12", "E", name, pid, 0, eid, "缺必填字段 layer"))
        need = list(REQUIRED_ENTRY)
        if "with_action" in raw and str(raw["with_action"]).lower() not in ("yes", "no"):
            out.append(_finding("C12", "E", name, pid, 0, eid, "with_action 须为 yes 或 no"))
        if str(raw.get("with_action", "")).lower() == "yes" and not ent.get("action"):
            out.append(_finding("C12", "E", name, pid, 0, eid, "with_action 需要 action"))
        # A method inferred from a named work is not a quotation.
        if not ent.get("evidence") and ent.get("basis"):
            basis = str(ent["basis"]).strip()
            known = {str(s).split(" | ", 1)[0] for s in hdr.get("sources", [])}
            if re.fullmatch(r"https://[^/\s]+/\S+", basis) and basis in known:
                # Independently written summaries have a work reference, not a
                # quotation or a calibrated numerical estimate of certainty.
                need = [field for field in need if field not in ("evidence", "confidence", "grade")]
            else:
                out.append(_finding("C12", "E", name, pid, 0, eid, "basis 必须是卡头书目所列的完整 HTTPS 网址"))
        if layer in ("L1", "L2", "L3", "L4"):
            need += list(REQUIRED_ENTRY_NARRATIVE)
        for key in need:
            if ent.get(key) in (None, "", [], {}):
                out.append(_finding("C12", "E", name, pid, 0, eid,
                                    "缺必填字段 %s" % key))
        if layer == "L6":
            if not any(ent.get(k) not in (None, "", [], {}) for k in L6_CONTENT_FIELDS):
                out.append(_finding("C12", "E", name, pid, 0, eid,
                                    "L6 缺 action 或 nodes（二者至少一个）"))
            nodes = ent.get("nodes")
            if nodes not in (None, "", [], {}):
                bad = _bad_nodes(nodes)
                if bad:
                    out.append(_finding("C12", "W", name, pid, 0, eid,
                                        "nodes 里 %d 个节点缺 at/move（L6 节点须 {at,move,why}）" % bad))
        if "layer" not in raw:
            out.append(_finding("C12", "W", name, pid, 0, eid,
                                "条目没写 layer: 行（现在靠 id 前缀/节标题推断，建议显式写）"))
        # C04 grade / C05 confidence
        grade = ent.get("grade") or ""
        if grade and _grade_error(grade):
            out.append(_finding("C04", "E", name, pid, 0, eid,
                                "grade=%r 越界（合法 L1/L2/L3/L4＝证据强度档；层号 L6、卡 tier A/B/C/R、L0 都不是 grade）" % grade))
        conf = ent.get("confidence") or ""
        if conf and _confidence_error(conf):
            out.append(_finding("C05", "E", name, pid, 0, eid,
                                "confidence=%r 不是 [0,1] 数值" % conf[:40]))
        # C03 voice + C12 evidence 子字段 + C10 锚复用
        for ev in ent.get("evidence") or []:
            where = "%s#%s" % (os.path.basename(ev.get("file") or ""), ev.get("lines") or "")
            if not ev.get("file"):
                out.append(_finding("C12", "E", name, pid, 0, eid,
                                    "evidence 缺 file（%s）" % where))
            if "quote_sha256" in ev:
                if not cardparse.is_quote_reference(ev):
                    out.append(_finding("C12", "E", name, pid, 0, eid,
                                        "引文定位需文件、行号、来源声音、有效 SHA-256，且不得同时附原文（%s）" % where))
            elif not (ev.get("quote") or "").strip():
                out.append(_finding("C12", "E", name, pid, 0, eid,
                                    "evidence 缺 quote（%s）" % where))
            err = _check_voice(ev.get("voice") or "", layer, tier, reconstruction)
            if err:
                out.append(_finding("C03", "E", name, pid, 0, eid, "%s（%s）" % (err, where)))
            key = (ev.get("file") or "", ev.get("lines") or "")
            if key[0] and key[1]:
                # An omitted excerpt must not collide with every other empty slot.
                identity = ev.get("quote_sha256") or hashlib.sha256(
                    _norm_quote(ev.get("quote")).encode("utf-8")).hexdigest()
                anchor_use.setdefault(key, []).append((eid, layer, identity))
        # C11：未知条目字段
        unknown = [k for k in raw if k not in ENTRY_FIELDS]
        if unknown:
            out.append(_finding("C11", "W", name, pid, 0, eid,
                                "未知条目字段 %s" % ",".join(sorted(unknown)[:6])))
        # C15：draft 不得冒充满证
        rf = ent.get("raw_fields") or {}
        if status == "draft":
            if not str(rf.get("fails_when") or "").strip():
                out.append(_finding("C15", "E", name, pid, 0, eid,
                                    "status=draft 的条目缺 fails_when（draft 必须写清哪一步会倒）"))
            try:
                conf2 = float(ent.get("confidence"))
            except (TypeError, ValueError):
                conf2 = None
            if conf2 is not None and conf2 > 0.6:
                out.append(_finding("C15", "E", name, pid, 0, eid,
                                    "status=draft 的 confidence=%.2f>0.6（二手骨架不许冒充高置信）" % conf2))
        # C16：切片告警
        act = str(ent.get("action") or "").strip()
        jud = str(ent.get("judgment") or "").strip()
        if act and jud and act == jud:
            out.append(_finding("C16", "W", name, pid, 0, eid,
                                "action 与 judgment 完全相同：这是句子切片，不是可执行算子"))
        elif act and jud and jud.startswith(act) and len(act) >= 8:
            out.append(_finding("C16", "W", name, pid, 0, eid,
                                "action 是 judgment 的前缀切片：触发词被写进了动作位"))
    # C10：锚复用（层感知）。
    #   E = 同一锚上「同一段 quote」被**同层** ≥2 条条目复用（真重复，违反证据唯一）；
    #   W = 跨层复用同一段 quote（L6 复用前层证据属允许，建议 refs: [eid] 显式指回）；
    #   W = 同一锚但 quote 各不相同（锚粒度粗，建议 chars 或更精确 lines）。
    for (efile, elines), uses in sorted(anchor_use.items()):
        eids = {u[0] for u in uses}
        if len(eids) < 2:
            continue
        where = "%s#%s" % (os.path.basename(efile), elines)
        quoted = {}
        for eid, layer, quote in uses:
            quoted.setdefault(quote, []).append((eid, layer or "?"))
        reported = False
        for quote, pairs in sorted(quoted.items(), key=lambda kv: (-len(kv[1]), kv[0])):
            distinct = {p[0] for p in pairs}
            if len(distinct) < 2:
                continue
            by_layer = {}
            for eid, lay in pairs:
                by_layer.setdefault(lay, set()).add(eid)
            same = {lay: ids for lay, ids in by_layer.items() if len(ids) > 1}
            if same:
                lay, ids = sorted(same.items())[0]
                out.append(_finding("C10", "E", name, pid, 0, "",
                                    "锚 %s 上同一段 quote 在 %s 内被 %d 条条目复用（证据唯一）：%s"
                                    % (where, lay, len(ids), ",".join(sorted(ids)))))
            else:
                out.append(_finding("C10", "W", name, pid, 0, "",
                                    "锚 %s 上同一段 quote 被跨层 %d 条条目复用（%s）：跨层（含 L6）允许，"
                                    "建议加 refs: [eid] 显式指回"
                                    % (where, len(distinct),
                                       ",".join(sorted({p[1] for p in pairs})))))
            reported = True
        if not reported:
            out.append(_finding("C10", "W", name, pid, 0, "",
                                "锚 %s 被 %d 条条目共用（quote 各不相同）：锚粒度偏粗，建议改用 chars 或更精确 lines"
                                % (where, len(eids))))
    # C07：层配额
    for layer in LAYERS:
        got = layer_counts[layer]
        if got > QUOTA_MAX[layer]:
            out.append(_finding("C07", "E", name, pid, 0, "",
                                "%s 有 %d 条，超上限 %d（范式 §5）" % (layer, got, QUOTA_MAX[layer])))
        elif got < QUOTA_MIN[layer] and not (layer == "L6" and tier == "B"):
            out.append(_finding("C07", "W", name, pid, 0, "",
                                "%s 只有 %d 条，低于下限 %d" % (layer, got, QUOTA_MIN[layer])))
    return out


# ---------------------------------------------------------------------------
# 库级入口
# ---------------------------------------------------------------------------
def discover_cards(cards_dir):
    if not os.path.isdir(cards_dir):
        raise FileNotFoundError("卡片目录不存在：%s" % cards_dir)
    return sorted(os.path.join(cards_dir, n) for n in os.listdir(cards_dir)
                  if n.endswith(".md") and not n.startswith("00_"))


def lint_library(cards_dir, card_filter=None):
    paths = discover_cards(cards_dir)
    if card_filter:
        want = card_filter[:-3] if card_filter.endswith(".md") else card_filter
        paths = [p for p in paths
                 if os.path.basename(p) in (card_filter, want + ".md") or want in p]
        if not paths:
            raise FileNotFoundError("匹配不到卡：%s" % card_filter)
    findings, n_entries = [], 0
    for path in paths:
        try:
            card = cardparse.parse_card(path) if cardparse else None
            if card is not None:
                n_entries += card.get("n_entries") or 0
        except Exception:
            pass
        findings.extend(lint_card(path, cards_dir))
    findings.extend(_template_findings(paths))
    return paths, findings, n_entries


TEMPLATE_RE = re.compile(r"^(?:action|judgment):\s*(.+)$")


def _template_findings(paths, min_len=14, min_cards=3):
    """跨卡复用的长句 = 模板句；它让 165 张卡读起来像同一个人写的。"""
    seen = {}
    for path in paths:
        try:
            text = open(path, encoding="utf-8").read()
        except OSError:
            continue
        pid = os.path.basename(path)[:-3]
        for i, line in enumerate(text.splitlines(), 1):
            m = TEMPLATE_RE.match(line.strip())
            if not m:
                continue
            sent = m.group(1).strip().strip('"').strip("'")
            if len(sent) < min_len:
                continue
            key = re.sub(r"[\s，。；：、「」“”（）()]", "", sent)[:60]
            if len(key) < min_len:
                continue
            seen.setdefault(key, []).append((pid, path, i, sent[:60]))
    out = []
    for key, uses in seen.items():
        pids = {u[0] for u in uses}
        if len(pids) < min_cards:
            continue
        pid, path, line, sent = uses[0]
        out.append(_finding("C16", "W", os.path.basename(path), pid, line, "",
                            "模板句在 %d 张卡上复用（%s…）：应改成这个人自己的话"
                            % (len(pids), sent)))
    return out


def summarize(paths, findings):
    errs = [f for f in findings if f["level"] == "E"]
    warns = [f for f in findings if f["level"] == "W"]
    by_code = {}
    for f in findings:
        by_code.setdefault(f["code"], {"E": 0, "W": 0})[f["level"]] += 1
    bad_cards = sorted({f["file"] for f in errs})
    return {"cards": len(paths), "findings": len(findings), "errors": len(errs),
            "warnings": len(warns), "bad_cards": len(bad_cards),
            "by_code": dict(sorted(by_code.items())),
            "bad_card_files": bad_cards}


def render_text(paths, findings, summary, max_items=0):
    out = []
    by_file = {}
    for f in findings:
        by_file.setdefault(f["file"], []).append(f)
    for name in sorted(by_file):
        items = sorted(by_file[name], key=lambda x: (x["level"] != "E", x["code"], x["eid"]))
        shown = items if max_items <= 0 else items[:max_items]
        out.append("%s  (%d 项%s)" % (name, len(items),
                                      "" if max_items <= 0 or len(items) <= max_items
                                      else "，只显示前 %d" % max_items))
        for f in shown:
            tail = ("  " + f["eid"]) if f["eid"] else "  (卡级)"
            # M2：有行号就带出来——「哪一行的什么坏了」是修的前提。
            where = ("第 %d 行 " % f["line"]) if f.get("line") else ""
            out.append("  %s %s%s  %s%s" % (f["level"], f["code"], tail, where, f["msg"]))
        if shown is not items and max_items > 0:
            out.append("  … 另有 %d 项" % (len(items) - max_items))
    out.append("")
    out.append("== 汇总 ==")
    out.append("  卡 %d 张；findings %d 条（E %d / W %d）；有 E 的卡 %d 张"
               % (summary["cards"], summary["findings"], summary["errors"],
                  summary["warnings"], summary["bad_cards"]))
    cols = " ".join("%s:%dE/%dW" % (c, v["E"], v["W"]) for c, v in summary["by_code"].items())
    out.append("  " + (cols or "（无）"))
    return "\n".join(out)


def selftest(verbose=True):
    """合成最小卡库，逐码触发一次，证明每个码都真的会报。"""
    if cardparse is None:
        print("[selftest] cardparse 缺失，跳过", file=sys.stderr)
        return 2
    tmp = tempfile.mkdtemp(prefix="cardlint_selftest_")
    good = """# 测试人 · sci.test

person: 测试人 / Test
portrait_id: sci.test
tier: B
lang: zh
group: sci
sources: 语料/大师_现代/test.txt | 标题 | 2001 | 作者
anchor: lines
voice_mix: self 20
retrieval_hooks: ["钩子一", "钩子二", "钩子三"]
materials_note: 合成用例
disclaimer: 仅用于自测

## L1 知识边界

- id: L1.sci.test.boundary
  layer: L1
  trigger: 遇到实验判断
  action: 先声明我不做实验
  judgment: 只用别人发表的结果判断
  detector: {kind: manual, rubric: 是否先划边界}
  grade: L1
  confidence: 0.9
  evidence: [{file: 语料/大师_现代/test.txt, lines: "1-1", quote: "I don't do experiments.", voice: self}]

## L2 认知算子

- id: L2.sci.test.op
  layer: L2
  trigger: 开会前
  action: 先列三条路再选
  judgment: 选代价最小的一条
  detector: {kind: manual, rubric: 是否列出多条路}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/大师_现代/test.txt, lines: "2-2", quote: "List alternatives first.", voice: self}]
"""
    cases = []
    sample = 'quote: "List alternatives first."'
    ref = 'quote_sha256: "' + hashlib.sha256(b"List alternatives first.").hexdigest() + '"'
    cases.extend([
        ("missing-quote", "sci.test.md", good.replace(sample, 'quote: ""'), {"C12"}),
        ("both-forms", "sci.test.md", good.replace(sample, sample + ", " + ref), {"C12"}),
        ("malformed-hash", "sci.test.md", good.replace(sample, "quote_sha256: x"), {"C12"}),
        ("missing-lines", "sci.test.md", good.replace(sample, ref).replace('lines: "2-2", ', ''), {"C12"}),
        ("reversed-lines", "sci.test.md", good.replace(sample, ref).replace('"2-2"', '"3-1"'), {"C12"}),
        ("locator-only", "sci.test.md", good.replace(sample, ref), {"C07"}),
    ])
    method = re.sub(r"(?m)^  evidence: .+$", "  basis: https://example.org/work", good)
    cases.append(("undeclared-basis", "sci.test.md", method, {"C12"}))
    cases.append(("empty-basis", "sci.test.md", method.replace("  basis: https://example.org/work", ""), {"C12"}))
    # 合成卡只有 L1/L2 各 1 条，C07 的「低于下限」告警属预期（W 级，不算失败）
    cases.append(("good", "sci.test.md", good, {"C07"}))
    cases.append(("flow", "sci.test.md", good.replace(
        "- id: L2.sci.test.op\n  layer: L2\n  trigger: 开会前\n  action: 先列三条路再选\n  judgment: 选代价最小的一条\n  detector: {kind: manual, rubric: 是否列出多条路}\n  grade: L2\n  confidence: 0.8\n  evidence: [{file: 语料/大师_现代/test.txt, lines: \"2-2\", quote: \"List alternatives first.\", voice: self}]",
        '- {id: L2.sci.test.op, layer: L2, trigger: 开会前, action: 先列三条路再选, judgment: 选代价最小的一条, grade: L2, confidence: 0.8}'),
        {"C02"}))
    cases.append(("voice", "sci.test.md", good.replace(
        'quote: "List alternatives first.", voice: self',
        'quote: "List alternatives first.", voice: clinician'), {"C03"}))
    cases.append(("grade", "sci.test.md", good.replace("grade: L2", "grade: A"), {"C04"}))
    cases.append(("grade-l4-ok", "sci.test.md", good.replace("grade: L2", "grade: L4"), set()))
    cases.append(("conf", "sci.test.md", good.replace("confidence: 0.8", "confidence: high"), {"C05"}))
    cases.append(("hooks", "sci.test.md", good.replace(
        'retrieval_hooks: ["钩子一", "钩子二", "钩子三"]', 'retrieval_hooks: ["钩子一"]'), {"C06"}))
    cases.append(("tier", "sci.test.md", good.replace("tier: B\n", ""), {"C08"}))
    cases.append(("fname", "other-name.md", good, {"C09"}))
    cases.append(("quota", "sci.test.md", good + "\n".join(
        "- id: L2.sci.test.extra%d\n  layer: L2\n  trigger: t\n  action: a\n  judgment: j\n  detector: {kind: manual, rubric: r}\n  grade: L2\n  confidence: 0.7\n  evidence: [{file: 语料/大师_现代/test.txt, lines: \"%d-%d\", quote: \"q%d\", voice: self}]\n" % (i, i + 3, i + 3, i)
        for i in range(5)), {"C07"}))
    cases.append(("dup", "sci.test.md", good.replace(
        'quote: "List alternatives first.", voice: self',
        'quote: "I don\'t do experiments.", voice: self').replace(
        'lines: "2-2"', 'lines: "1-1"'), {"C10"}))
    cases.append(("unknown", "sci.test.md", good.replace("tier: B\n", "tier: B\nreview_status: draft\n"), {"C11"}))
    cases.append(("missing", "sci.test.md", good.replace("  action: 先列三条路再选\n", ""), {"C12"}))
    bad_header = good.replace("materials_note: 合成用例", "materials_note: 见 voice: self")
    cases.append(("header", "sci.test.md", bad_header, {"C01"}))
    # 零缩进列表（sources/retrieval_hooks）是本方言合法写法，不许报 C01
    zero_list = good.replace(
        'sources: 语料/大师_现代/test.txt | 标题 | 2001 | 作者',
        'sources:\n- 语料/大师_现代/test.txt | 标题 | 2001 | 作者').replace(
        'retrieval_hooks: ["钩子一", "钩子二", "钩子三"]',
        'retrieval_hooks:\n- 钩子一\n- 钩子二\n- 钩子三')
    cases.append(("zero-indent-list-ok", "sci.test.md", zero_list, {"C07"}))
    cases.append(("zero-indent-orphan", "sci.test.md", good.replace(
        "materials_note: 合成用例", "materials_note: 合成用例\n- 孤零零一项"), {"C01"}))
    cases.append(("junk-header-line", "sci.test.md", good.replace(
        "materials_note: 合成用例", "materials_note: 合成用例\n这不是字段行"), {"C01"}))
    # L6 两种合法写法（schema v2 的 question+nodes / 旧的 trigger+action）
    L6_NEW = ("\n## L6 轨迹\n\n"
              "- id: L6.sci.test.traj\n  layer: L6\n  question: 面对取舍先问什么\n"
              "  nodes:\n    - at: 1998-03\n      move: 先写判据\n      why: 免得事后择\n"
              "  judgment: 先定判据再评\n  detector: {kind: manual, rubric: 是否先写判据}\n"
              "  grade: L4\n  confidence: 0.7\n"
              "  evidence: [{file: 语料/大师_现代/test.txt, lines: \"5-5\", quote: \"Criteria first.\", voice: self}]\n")
    L6_OLD = ("\n## L6 轨迹\n\n"
              "- id: L6.sci.test.traj\n  layer: L6\n  trigger: 遇到取舍\n  action: 先写判据\n"
              "  judgment: 先定判据再评\n  detector: {kind: manual, rubric: 是否先写判据}\n"
              "  grade: L4\n  confidence: 0.7\n"
              "  evidence: [{file: 语料/大师_现代/test.txt, lines: \"5-5\", quote: \"Criteria first.\", voice: self}]\n")
    cases.append(("l6-nodes-ok", "sci.test.md", good + L6_NEW, set()))
    cases.append(("l6-action-ok", "sci.test.md", good + L6_OLD, set()))
    cases.append(("l6-no-content", "sci.test.md", good + L6_OLD.replace(
        "  action: 先写判据\n", ""), {"C12"}))
    # 同一 quote 同层复用 → E；跨层（含 L6）复用 → 只 W
    dup_same_layer = good.replace(
        'quote: "List alternatives first.", voice: self',
        'quote: "I don\'t do experiments.", voice: self').replace(
        'lines: "2-2"', 'lines: "1-1"')
    dup_same_layer = dup_same_layer.replace("  layer: L2\n", "  layer: L1\n").replace(
        "- id: L2.sci.test.op", "- id: L1.sci.test.op")
    cases.append(("c10-same-layer-e", "sci.test.md", dup_same_layer, {"C10"}))
    cases.append(("c10-cross-layer-w", "sci.test.md", good + L6_NEW.replace(
        'lines: "5-5", quote: "Criteria first."',
        'lines: "1-1", quote: "I don\'t do experiments."'), set()))

    ok = True
    for name, fname, text, want in cases:
        path = os.path.join(tmp, fname)
        with open(path, "w", encoding="utf-8") as fh:
            fh.write(text)
        issues = lint_card(path)
        got = {f["code"] for f in issues}
        if name == "locator-only" and any(f["level"] == "E" for f in issues):
            ok = False
            print("[selftest] FAIL locator-only", issues, file=sys.stderr)
        missing = want - got
        if missing:
            ok = False
            if verbose:
                print("[selftest] FAIL %-8s 期望 %s 实得 %s" % (name, sorted(want), sorted(got)),
                      file=sys.stderr)
        elif verbose:
            print("[selftest] ok   %-8s %s" % (name, sorted(got) or "（无问题）"))
    if verbose:
        print("[selftest] 注：C07 在合成卡上是「低于下限」的 W 级告警，属预期")
        print("[selftest] %s（临时卡库 %s）" % ("PASS" if ok else "FAIL", tmp))
    return 0 if ok else 1


def main(argv=None):
    ap = argparse.ArgumentParser(
        description="画像卡库静态检查器（C01–C12；解析复用 cardparse.py）")
    ap.add_argument("--all", action="store_true", help="检查整个卡库（默认行为）")
    ap.add_argument("--cards", default=DEFAULT_CARDS, help="卡片目录（默认 dsh-cards/cards）")
    ap.add_argument("--card", default=None, help="只查一张（pid 或文件名）")
    ap.add_argument("--json", action="store_true", help="JSON 输出（机器读）")
    ap.add_argument("--codes", action="store_true", help="只打印问题码表")
    ap.add_argument("--max-items", type=int, default=0, help="每卡最多显示几条（0=全部）")
    ap.add_argument("--selftest", action="store_true", help="合成用例自测")
    args = ap.parse_args(argv)

    if args.codes:
        for code, (level, desc) in sorted(CODES.items()):
            print("%s %s  %s" % (code, level, desc))
        return 0
    if args.selftest:
        return selftest()
    if cardparse is None:
        print("card_lint: 找不到 cardparse.py（应在 %s）" % HERE, file=sys.stderr)
        return 2
    try:
        paths, findings, n_entries = lint_library(args.cards, args.card)
    except FileNotFoundError as exc:
        print("card_lint: %s" % exc, file=sys.stderr)
        return 2
    summary = summarize(paths, findings)
    if args.json:
        payload = {"schema": SCHEMA, "cards_dir": os.path.abspath(args.cards),
                   "entries": n_entries, "summary": summary, "findings": findings,
                   "codes": {c: {"level": l, "desc": d} for c, (l, d) in CODES.items()}}
        print(json.dumps(payload, ensure_ascii=False, indent=2, sort_keys=True))
    else:
        print(render_text(paths, findings, summary, args.max_items))
        print("  条目 %d 条 · 解析器 %s · 只查形式，不判内容" % (
            n_entries, getattr(cardparse, "SCHEMA", "?")))
    return 0 if summary["errors"] == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
