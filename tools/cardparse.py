#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""cardparse.py — 画像卡的**唯一**解析器（纯 stdlib，无第三方依赖）。

索引构建、结构检查和摘要提取都在此解析群像卡。

卡片体例（不是合法 YAML，全部按下面方言解析）::

    # 姓名 · pid
    person: 姓名 / Name（生卒）
    portrait_id: sci.xxx
    tier: B
    lang: en
    group: sci
    retrieval_hooks:            # 行内 JSON 数组 或 块式 "- item" 列表
      - hooks 一条
    disclaimer: ...

    ## L1 知识边界              # 节标题：^#{2,3}\\s，标题以 L1..L6 开头即该节默认层
    - id: L1.sci.xxx.slug      # 块式条目
      layer: L1
      trigger: ...
      action: ...
      judgment: ...
      detector:
        kind: manual
        rubric: ...
      grade: L1
      confidence: 0.9
      evidence:
        - file: 语料/...txt
          lines: "12-18"
          quote: "..."
          voice: self
    - {id: L6.anc.x.y, layer: L6, ..., evidence: [{file: ..., quote: ...}]}   # flow 式条目

M2 契约（三个脚本共用同一实现，任何一处解析改动只许改这里）::

    parse_card(path) -> {meta, entries, ...}
        meta    = 卡片头部映射（`hdr` 是它的别名，老调用继续可用）
        entries = 文件顺序的 eid 列表；条目对象在 `entry_objs`，原始 dict 在 `raw_entries`

统一 schema（`SCHEMA`）::

    card  = {pid, person, file, path, meta, hdr, entries[eid], entry_objs, raw_entries,
             n_entries, n_quotes, tier, lang, group, hooks, sha256, lines, errors[{file,line,msg}]}
    entry = {eid, id, pid, section_layer, layer, trigger, action, judgment, question,
             detector{kind,rubric}, detector_kind, detector_rubric, detector_recovered,
             grade, confidence, evidence[{file,lines,chars,quote,voice,quote_sha256?}], quotes[str],
             parts[str], raw, nodes, basis}

两条真实畸形在这里统一处理，调用方不必各自打补丁：

1. **层级归层**：一律以条目自己的 `layer:` 字段为准，`## Lx` 标题只作 fallback。
   `cards/sci.feynman.md`、`cards/sci.grothendieck.md`、`cards/anc.wang-shuhe.md` 没有独立
   `## L3` 节（L3 条目挂在 `## L2` 末尾）——按标题切会把 9 条 L3 记成 L2。
2. **字段容器**：evidence 有流式 `[{…}]` 与块式 `- {…}` 两种；引号有双引/单引/无引三种；
   `detector: {kind: manual, rubric: …}` 在 rubric 含逗号时会降级成裸串，由
   `normalize_detector()` 按同一方言回解（2,627 条里有 1 条）。

解析失败**不许静默跳过**：`errors` 每项带 `{file,line,msg}`，`strict=True` 时第一条即抛
`CardParseError`，`str(exc)` 前缀是 `file:line:`。

使用::

    from cardparse import load_library, parse_card
    lib = load_library("dsh-cards/cards")      # {"cards","entries","duplicates","errors"}
"""
from __future__ import annotations

import hashlib
import json
import os
import re

SCHEMA = "recall2/cards/1"
LAYERS = ("L1", "L2", "L3", "L4", "L6")

# ---------------------------------------------------------------- 词法常量
HEADER_KEY_RE = re.compile(r"^([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.*)$")
SECTION_RE = re.compile(r"^(#{2,3})\s*(.*)$")
ENTRY_BLOCK_RE = re.compile(r"^- id:\s*(\S+)\s*$")
ENTRY_FLOW_RE = re.compile(r"^- \{(.*)$")
LAYER_RE = re.compile(r"^(L[1-6])(?!\d)")

# 条目必填字段：
#   L1–L4：id/layer/trigger/action/judgment/detector/evidence/grade/confidence
#   L6   ：id/layer/question/nodes/judgment/detector/evidence/grade/confidence
#           （L6 是轨迹层，用 question + nodes[{at,move,why}] 描述情节，**不要求** trigger/action）
# 兼容说明：现存 L6 卡把节点链写成 action 的散文（「按节点推进——{at: …} → {at: …}」），
# 没有 question/nodes 字段。这种写法算「兼容承载」：card_lint 只报 W 并建议拆分，不阻断。
_ENTRY_COMMON = ("judgment", "detector", "evidence", "grade", "confidence")
REQUIRED_BY_LAYER = {
    "L1": ("trigger", "action") + _ENTRY_COMMON,
    "L2": ("trigger", "action") + _ENTRY_COMMON,
    "L3": ("trigger", "action") + _ENTRY_COMMON,
    "L4": ("trigger", "action") + _ENTRY_COMMON,
    "L6": ("question", "nodes") + _ENTRY_COMMON,
}
OPTIONAL_BY_LAYER = {"L6": ("trigger", "action")}


def required_fields(layer, strict=False):
    """该层条目的必填字段。未知层按 L2 口径（宁严不松，别让错层号蒙混过关）。"""
    layer = str(layer or "").strip()
    if strict and layer == "L6":
        return REQUIRED_BY_LAYER["L6"]
    return REQUIRED_BY_LAYER.get(layer, REQUIRED_BY_LAYER["L2"])


def is_node_entry(entry):
    """L6 轨迹条目：layer == L6 或 id 以 L6. 开头。"""
    eid = str((entry or {}).get("eid") or (entry or {}).get("id") or "")
    return str((entry or {}).get("layer") or "") == "L6" or eid.startswith("L6.")


L6_ALTERNATIVE = ("trigger", "action")     # L6 可选格式，trigger+action 承载节点链（card_lint 收为 W）


def l6_style(entry):
    """L6 条目的写法：'nodes'（question+nodes）/ 'legacy'（trigger+action）/ 'none'。"""
    if not is_node_entry(entry):
        return ""
    has_nodes = all((entry or {}).get(k) not in (None, "", [], {})
                    for k in ("question", "nodes"))
    has_legacy = all((entry or {}).get(k) not in (None, "", [], {})
                     for k in L6_ALTERNATIVE)
    if has_nodes:
        return "nodes"
    return "legacy" if has_legacy else "none"


def reading_text(entry):
    """Compact authored prose. Only opt in to the full operation when it adds context."""
    act = str(entry.get("action") or "").strip()
    judgment = str(entry.get("judgment") or "").strip()
    join = str((entry.get("raw_fields") or entry).get("with_action", "")).lower() == "yes"
    if join and act and judgment and act not in judgment:
        return act if judgment in act else act + " " + judgment
    return judgment or act


def legacy_node_carrier(entry):
    """L6 用 trigger+action 承载节点链，可与 question+nodes 区分。"""
    return l6_style(entry) == "legacy"

FLOW_KEY_RE = re.compile(r"^([A-Za-z_][A-Za-z0-9_]*)\s*:\s*(.*)$", re.S)


class CardParseError(ValueError):
    """卡片方言解析失败。

    M2：异常本身必须带**文件与行号**。以前只拼进 msg 字符串、行号还是 0 的地方，
    调用方 catch 之后只剩一句「条目缺 id」，等于把畸形藏起来——183 卡全绿、条目悄悄少几条
    时没有任何读数能指回卡里的哪一行。现在 file/line 是属性，str() 也带 `file:line:` 前缀。
    """

    def __init__(self, msg, file="", line=0):
        self.file = str(file or "")
        self.line = int(line or 0)
        self.msg = str(msg)
        prefix = ""
        if self.file and self.line:
            prefix = "%s:%d: " % (self.file, self.line)
        elif self.file:
            prefix = "%s: " % self.file
        elif self.line:
            prefix = "line %d: " % self.line
        super().__init__(prefix + self.msg)


def _indent(line: str) -> int:
    return len(line) - len(line.lstrip(" "))


def _blank(line: str) -> bool:
    return not line.strip()


# ---------------------------------------------------------------------------
# flow 式（`{...}` / `[...]`）标量解析
# ---------------------------------------------------------------------------
def _skip_ws(s: str, i: int) -> int:
    while i < len(s) and s[i] in " \t\r\n":
        i += 1
    return i


def _flow_str(s: str, i: int):
    q = s[i]
    i += 1
    out = []
    while i < len(s):
        c = s[i]
        if c == "\\" and i + 1 < len(s):
            nxt = s[i + 1]
            out.append({"n": "\n", "t": "\t", '"': '"', "\\": "\\", "'": "'"}.get(nxt, "\\" + nxt))
            i += 2
            continue
        if q == "'" and c == "'" and i + 1 < len(s) and s[i + 1] == "'":
            # YAML 单引号串的转义是 `''`（不是反斜杠）：`... in my mind''s eye.` 里的 '' 是一个 '
            # 不处理就会在 mind 处提前闭合，把后面的 voice/quote 全丢进垃圾键（sci.nasmyth 实测）。
            out.append("'")
            i += 2
            continue
        if c == q:
            return "".join(out), i + 1
        out.append(c)
        i += 1
    raise ValueError("字符串未闭合")


def _flow_bare(s: str, i: int):
    start = i
    while i < len(s) and s[i] not in ",}]":
        i += 1
    raw = s[start:i].strip()
    if raw in ("", "null", "~"):
        return None, i
    if raw == "true":
        return True, i
    if raw == "false":
        return False, i
    try:
        return int(raw), i
    except ValueError:
        pass
    try:
        return float(raw), i
    except ValueError:
        return raw, i


def _flow_list(s: str, i: int):
    assert s[i] == "["
    i += 1
    out = []
    while True:
        i = _skip_ws(s, i)
        if i >= len(s):
            raise ValueError("列表未闭合")
        if s[i] == "]":
            return out, i + 1
        val, i = _flow_value(s, i)
        out.append(val)
        i = _skip_ws(s, i)
        if i < len(s) and s[i] == ",":
            i += 1
        elif i < len(s) and s[i] == "]":
            return out, i + 1
        elif i >= len(s):
            raise ValueError("列表未闭合")


def _flow_map(s: str, i: int):
    assert s[i] == "{"
    i += 1
    out = {}
    while True:
        i = _skip_ws(s, i)
        if i >= len(s):
            raise ValueError("映射未闭合")
        if s[i] == "}":
            return out, i + 1
        start = i
        while i < len(s) and s[i] not in ":}":
            i += 1
        key = s[start:i].strip().strip('"\'')
        if i >= len(s) or s[i] != ":":
            raise ValueError("映射缺冒号: %r" % s[start:i][:40])
        i += 1
        i = _skip_ws(s, i)
        val, i = _flow_value(s, i)
        out[key] = val
        i = _skip_ws(s, i)
        if i < len(s) and s[i] == ",":
            i += 1
        elif i < len(s) and s[i] == "}":
            return out, i + 1
        elif i >= len(s):
            raise ValueError("映射未闭合")


def _flow_value(s: str, i: int):
    i = _skip_ws(s, i)
    if i >= len(s):
        return None, i
    c = s[i]
    if c in "\"'":
        return _flow_str(s, i)
    if c == "[":
        return _flow_list(s, i)
    if c == "{":
        return _flow_map(s, i)
    return _flow_bare(s, i)


def parse_flow(text: str):
    """解析一段 flow 式文本（`{...}` 或 `[...]`）；不是 flow 式时抛 ValueError。"""
    i = _skip_ws(text, 0)
    if i >= len(text) or text[i] not in "[{":
        raise ValueError("不是 flow 式：%r" % text[:40])
    val, i = _flow_value(text, i)
    i = _skip_ws(text, i)
    if i != len(text):
        raise ValueError("flow 式后面还有内容：%r" % text[i:i + 40])
    return val


def _balanced(text: str) -> bool:
    depth = 0
    quote = None
    i = 0
    while i < len(text):
        c = text[i]
        if quote:
            if c == "\\":
                i += 2
                continue
            if c == quote:
                quote = None
        elif c in "\"'":
            quote = c
        elif c in "[{":
            depth += 1
        elif c in "]}":
            depth -= 1
            if depth < 0:
                return False
        i += 1
    return depth == 0 and quote is None


def _quote_closed(text: str, q: str) -> bool:
    i = 0
    while i < len(text):
        c = text[i]
        if c == "\\":
            i += 2
            continue
        if c == q:
            return True
        i += 1
    return False


def _unquote(text: str) -> str:
    text = text.strip()
    if len(text) >= 2 and text[0] == text[-1] and text[0] in "\"'":
        try:
            val, _ = _flow_str(text, 0)
            return val
        except ValueError:
            return text[1:-1]
    return text


def _strip_inline_comment(val: str) -> str:
    if val[:1] in ("\"", "'"):
        return val          # 引号内的 # 不可能是注释
    m = re.search(r"\s+#\s", val)
    if m:
        return val[: m.start()].rstrip()
    return val


# ---------------------------------------------------------------------------
# 块式方言：缩进驱动的 mapping / sequence（支持 `- key: v` + 更深的续行）
# ---------------------------------------------------------------------------
def _scalar(rest: str) -> str:
    return _unquote(_strip_inline_comment(rest.strip()))


def _read_flow_block(lines, i, first):
    """从 lines[i] 起累积 text 直到括号/引号配平。返回 (text, next_i)。"""
    text = first
    j = i
    while not _balanced(text) and j + 1 < len(lines):
        j += 1
        text += "\n" + lines[j]
    return text, j + 1


_ENTRY_START_RE = re.compile(r"^\s*-\s*\{?\s*id\s*:")


def _is_entry_start(line: str) -> bool:
    """是不是一条 entry 的开头（`- id: ...` 或 flow 式 `- {id: ...`）。

    零缩进列表（`retrieval_hooks:` 换行后顶格 `- 问句`）与卡库条目行手感相同，
    解析头部列表时必须靠这个判据止步，否则守卫会把后面所有条目吞成 hooks。
    """
    return bool(_ENTRY_START_RE.match(line or ""))


def _parse_block(lines, i, indent):
    """解析缩进 == indent 的块（映射或序列）。返回 (value, next_i)。"""
    i = _skip_blank(lines, i)
    if i >= len(lines):
        return None, i
    if _indent(lines[i]) < indent:
        return None, i
    if lines[i].lstrip().startswith("- "):
        return _parse_seq(lines, i, indent)
    return _parse_map(lines, i, indent)


def _skip_blank(lines, i):
    while i < len(lines) and _blank(lines[i]):
        i += 1
    return i


def _parse_seq(lines, i, indent, stop_at_entry: bool = False):
    out = []
    n = len(lines)
    while True:
        i = _skip_blank(lines, i)
        if i >= n:
            break
        line = lines[i]
        ind = _indent(line)
        if ind != indent or not line.lstrip().startswith("- "):
            break
        if stop_at_entry and _is_entry_start(line):
            break                      # 顶格列表结束：下面是条目段，不是列表项
        body = line.lstrip()[2:]
        body_ind = ind + 2
        if not body.strip():
            j = _skip_blank(lines, i + 1)
            if j < len(lines) and _indent(lines[j]) > ind:
                val, i = _parse_block(lines, j, _indent(lines[j]))
            else:
                val, i = None, i + 1
            out.append(val)
            continue
        m = FLOW_KEY_RE.match(body)
        if m:
            # `- key: value`：这是一个映射项，字段续行在 item 行之后（比 body_ind 更深）
            item, i = _parse_map(lines, i + 1, body_ind,
                                 inline_first=(m.group(1), m.group(2)))
            out.append(item)
            continue
        if body.lstrip()[:1] in "[{":
            text, i = _read_flow_block(lines, i, body.strip())
            try:
                out.append(parse_flow(text))
            except ValueError:
                out.append(text)
            continue
        out.append(_scalar(body))
        i += 1
    return out, i




def _pending_value(lines, i, indent, rest):
    """`- key: rest` 形态的值：值在 rest 上，或 rest 为空时取更深一层块。"""
    rest = (rest or "").strip()
    if rest:
        first = rest[:1]
        if first in "[{" and not _balanced(rest):
            text, j = _read_flow_block(lines, max(i - 1, 0), rest)
            try:
                return parse_flow(text), j
            except ValueError:
                return text, j
        if first in "[{":
            try:
                return parse_flow(rest), i
            except ValueError:
                return rest, i
        if first in "\"'":
            return _unquote(rest), i
        return _scalar(rest), i
    j = _skip_blank(lines, i)
    if j < len(lines) and _indent(lines[j]) > indent:
        return _parse_block(lines, j, _indent(lines[j]))
    return None, i


def _parse_map(lines, i, indent, inline_first=None):
    out = {}
    n = len(lines)
    pending = inline_first
    while True:
        i = _skip_blank(lines, i)
        if pending is not None:
            key, rest = pending
            pending = None
            # 待处理项的 `- key:` 行本身不在本块（body 已去掉该行），所以值只能来自
            # rest 自己，或 rest 为空时紧随其后的更深一块；不能调 _parse_value（它会把
            # `- key:` 行当成一行算掉，或原地返回造成死循环）。
            val, i = _pending_value(lines, i, indent, rest)
            out[key] = val
            continue
        else:
            if i >= n:
                break
            line = lines[i]
            ind = _indent(line)
            if ind != indent:
                break
            m = FLOW_KEY_RE.match(line.strip())
            if not m:
                i += 1
                continue
            key, rest = m.group(1), m.group(2)
            i += 1
        val, i = _parse_value(lines, i, indent, rest)
        out[key] = val
    return out, i


def _parse_value(lines, i, indent, rest):
    """读一个值：flow 式 / 引号标量 / 空（→ 更深一层的块）/ 一行标量。"""
    rest = (rest or "").strip()
    first = rest[:1]
    if not first:                      # 空值：下面是更深的块（注意空串是任何串的子串）
        j = _skip_blank(lines, i)
        if j >= len(lines):
            return None, i
        child_ind = _indent(lines[j])
        if child_ind > indent:
            return _parse_block(lines, j, child_ind)
        # 同级零缩进列表：`retrieval_hooks:` 换行后直接 `- 问句`（33 张卡这么写，YAML 合法）；
        # 必须止步于条目行，否则 `- id:` 会被当成列表项。
        if child_ind == indent and lines[j].lstrip().startswith("- ") \
                and not _is_entry_start(lines[j]):
            return _parse_seq(lines, j, child_ind, stop_at_entry=True)
        return None, i
    if first in "[{" and not _balanced(rest):
        text, j = _read_flow_block(lines, i - 1, rest)
        try:
            return parse_flow(text), j
        except ValueError:
            return text, j
    if first in "[{":
        try:
            return parse_flow(rest), i
        except ValueError:
            return rest, i
    if first in "\"'":
        text = rest
        j = i - 1
        while not _quote_closed(text[1:], text[0]) and j + 1 < len(lines):
            j += 1
            text += "\n" + lines[j].strip()
        return _unquote(text), j + 1
    # 一行标量 + 可能的续行（更深的、不像 `key: value` 的续行并进来）
    text = _scalar(rest)
    j = i
    while j < len(lines):
        line = lines[j]
        if _blank(line) or _indent(line) <= indent:
            break
        if FLOW_KEY_RE.match(line.strip()):
            break
        if line.lstrip().startswith("- ") or line.lstrip()[:1] in "[{":
            break
        text = (text + " " + line.strip()).strip()
        j += 1
    return text, j


# ---------------------------------------------------------------------------
# 卡片解析
# ---------------------------------------------------------------------------
def _split_frontmatter(lines):
    """返回 (header_lines, body_start)。边界：第一个 `^#{2,3}\\s` 或第一个条目行。"""
    for i, line in enumerate(lines):
        if SECTION_RE.match(line) or ENTRY_BLOCK_RE.match(line) or ENTRY_FLOW_RE.match(line):
            return lines[:i], i
    return lines, len(lines)


def _parse_sections(lines, start):
    """按 `## / ###` 切节，返回 [(layer_or_None, first_line, [line, ...]), ...]（含节前的散块）。

    `first_line` 是 `[line, ...]` 首行在整卡文件里的 1 基行号（M2 起用于把条目异常
    指回卡内绝对行号；以前只给节内偏移，报错行号对不上卡）。
    """
    sections = []
    cur_layer = None
    cur = []
    cur_start = start + 1
    for i, line in enumerate(lines[start:], start=start):
        m = SECTION_RE.match(line)
        if m:
            if cur:
                sections.append((cur_layer, cur_start, cur))
            title = m.group(2).strip()
            lm = LAYER_RE.match(title)
            cur_layer = lm.group(1) if lm else None
            cur = []
            cur_start = i + 2
            continue
        if not cur:
            cur_start = i + 1
        cur.append(line)
    if cur:
        sections.append((cur_layer, cur_start, cur))
    return sections


def _parse_entry_block(raw_lines, section_layer, line_no=0):
    """一段块式条目（首行 `- id: ...` 起）。返回 raw dict（含 _section_layer/_line）。

    `line_no` 是该条目首行在**整卡文件**里的 1 基行号（不是节内偏移）——
    M2 起每条 raw 都带 `_line`，异常与告警才能指回卡里哪一行，而不是只剩一句「条目缺 id」。
    """
    first = raw_lines[0]
    m = ENTRY_BLOCK_RE.match(first)
    if not m:
        raise CardParseError("条目首行不是 `- id:`：%r" % first[:60], line=line_no)
    body = raw_lines[1:]
    # 首行的 id 作为 inline_first 交给映射解析器，字段从缩进 2 起
    try:
        val, _ = _parse_map(body, 0, 2, inline_first=("id", m.group(1).strip()))
    except CardParseError as exc:
        # 字段级失败把行号翻成卡内绝对行号再往上抛
        raise CardParseError(exc.msg, line=(line_no + exc.line) if exc.line else line_no)
    out = dict(val) if isinstance(val, dict) else {}
    out.setdefault("id", m.group(1).strip())
    out["_section_layer"] = section_layer
    out["_line"] = line_no
    return out


def _parse_entries(lines, section_layer, first_line=1):
    """解析一节里的条目：块式 `- id:` 与 flow 式 `- {..}` 混排。返回 (entries, errors)。

    `first_line` 是 `lines[0]` 在整卡文件里的 1 基行号；错误里报的是**卡内绝对行号**。
    """
    entries, errors = [], []
    i, n = 0, len(lines)
    while i < n:
        line = lines[i]
        lineno = first_line + i
        if ENTRY_BLOCK_RE.match(line):
            j = i + 1
            while j < n:
                nxt = lines[j]
                if ENTRY_BLOCK_RE.match(nxt) or ENTRY_FLOW_RE.match(nxt) or SECTION_RE.match(nxt):
                    break
                j += 1
            try:
                entries.append(_parse_entry_block(lines[i:j], section_layer, lineno))
            except CardParseError as exc:
                errors.append({"line": exc.line or lineno, "msg": exc.msg})
            i = j
            continue
        fm = ENTRY_FLOW_RE.match(line)
        if fm:
            text, j = _read_flow_block(lines, i, "{" + fm.group(1))
            try:
                data = parse_flow(text)
            except ValueError as exc:
                errors.append({"line": lineno, "msg": "flow 条目解析失败: %s" % exc})
                data = None
            if isinstance(data, dict):
                data["_section_layer"] = section_layer
                data["_line"] = lineno
                entries.append(data)
            i = j
            continue
        i += 1
    return entries, errors


def is_quote_reference(ev):
    """A source locator without the text. The hash identifies the original UTF-8 excerpt."""
    loc = re.fullmatch(r"([1-9][0-9]*)(?:-([1-9][0-9]*))?", ev.get("lines", ""))
    return bool(not ev.get("quote") and ev.get("file") and ev.get("voice") and loc
                and (not loc[2] or int(loc[2]) >= int(loc[1]))
                and re.fullmatch(r"[0-9a-f]{64}", ev.get("quote_sha256", "")))


def entry_evidence(raw):
    """条目 -> [{file, lines, chars, quote, voice}]（块式/flow 式已统一）。"""
    out = []
    ev = raw.get("evidence")
    if isinstance(ev, list):
        for item in ev:
            if isinstance(item, dict):
                out.append({
                    "file": str(item.get("file") or "").strip(),
                    "lines": str(item.get("lines") or "").strip(),
                    "chars": str(item.get("chars") or "").strip(),
                    "quote": str(item.get("quote") or ""),
                    **({"quote_sha256": str(item.get("quote_sha256") or "").strip()}
                       if "quote_sha256" in item else {}),
                    "voice": str(item.get("voice") or "").strip(),
                })
            elif isinstance(item, str) and item.strip():
                out.append({"file": item.strip(), "lines": "", "chars": "",
                            "quote": "", "voice": ""})
    elif isinstance(ev, str) and ev.strip():
        out.append({"file": ev.strip(), "lines": "", "chars": "", "quote": "", "voice": ""})
    return out


# 证据强度档：只认 L1–L4（与 layer 无关）。L0/L6/A/B 等历史写法一律归 E（缺档）——
# 生成端与复核端只看四档，混入 L6（轨迹层）会让「证据厚度」比较失去意义。
_GRADE_ENUM = ("L1", "L2", "L3", "L4")


def _grade(val) -> str:
    g = str(val or "").strip().strip('"').strip("'").upper()
    return g if g in _GRADE_ENUM else "E"


def _as_list(val):
    if val is None:
        return []
    if isinstance(val, list):
        return val
    return [val]


_DETECTOR_STR_RE = re.compile(
    r"^\{\s*kind\s*:\s*([A-Za-z_][A-Za-z0-9_-]*)\s*,\s*rubric\s*:\s*(.*)\}\s*$", re.S)


def normalize_detector(val):
    """detector -> {"kind", "rubric"}；认不出来返回 ""（**不许**静默当成空 dict）。

    卡里有两种真实写法：块式映射（绝大多数）与 flow 串 `detector: {kind: manual, rubric: ...}`。
    后者一旦 rubric 里带逗号，`_flow_map` 会放弃并降级成裸串——M2 之前这里被原样吞掉，
    于是 2,627 条里 1 条（`sci.bohr.md` 的 `L4.sci.bohr.reject_removal_of_quantum_postulate`）
    detector 根本不是映射而没人知道。现在按同一方言把它回解成 {kind, rubric}。
    """
    if isinstance(val, dict):
        kind = str(val.get("kind") or "").strip()
        rubric = str(val.get("rubric") or "").strip()
        if kind or rubric:
            return {"kind": kind, "rubric": rubric}
        return ""
    text = str(val or "").strip()
    if not text:
        return ""
    m = _DETECTOR_STR_RE.match(text)
    if m:
        return {"kind": m.group(1).strip(), "rubric": m.group(2).strip()}
    return ""


def normalize_entry(raw, pid):
    """raw 条目 -> 统一 entry dict（含 quotes / parts / raw_text）。"""
    eid = str(raw.get("id") or raw.get("eid") or "").strip()
    layer = raw.get("layer")
    if isinstance(layer, list):
        layer = layer[0] if layer else None
    layer = str(layer or "").strip()
    lm = LAYER_RE.match(layer)
    layer = lm.group(1) if lm else str(raw.get("_section_layer") or "")

    def _txt(key):
        val = raw.get(key)
        if isinstance(val, list):
            val = " ".join(str(x) for x in val if isinstance(x, str))
        return str(val or "").strip()

    detector_raw = raw.get("detector")
    detector = normalize_detector(detector_raw)
    det_kind = detector["kind"] if detector else ""
    det_rubric = detector["rubric"] if detector else ""
    # 「flow 串被回解」是真实畸形，必须能被数出来（2,627 条里 1 条），不能悄悄当正常
    det_recovered = bool(isinstance(detector_raw, str) and str(detector_raw).strip() and detector)
    evidence = entry_evidence(raw)
    quotes = [e["quote"] for e in evidence if e["quote"]]
    parts = [p for p in (_txt("trigger"), _txt("action"), _txt("judgment")) if p]
    nodes = raw.get("nodes") if isinstance(raw.get("nodes"), list) else []
    # refs：L6 复引同卡情节条目时登记来源（`refs: [L2.x.y, L6.x.z]`）。
    # 只做登记与一致性检查，**不参与召回打分**（obj/op/kills 都不看它）。
    _refs = raw.get("refs")
    if isinstance(_refs, str):
        _refs = [x.strip() for x in _refs.replace("，", ",").split(",") if x.strip()]
    refs = [str(x).strip() for x in _refs if str(x).strip()] if isinstance(_refs, list) else []
    return {
        "eid": eid,
        "id": eid,
        "pid": pid,
        "section_layer": str(raw.get("_section_layer") or ""),
        "layer": layer,
        "trigger": _txt("trigger"),
        "action": _txt("action"),
        "judgment": _txt("judgment"),
        "question": _txt("question"),
        "detector": detector,
        "detector_kind": det_kind,
        "detector_rubric": det_rubric,
        "detector_recovered": det_recovered,
        "grade": "" if _txt("basis") and not _txt("grade") else _grade(_txt("grade")),
        "confidence": _txt("confidence"),
        "evidence": evidence,
        "quotes": quotes,
        "parts": parts,
        "nodes": nodes,
        "refs": refs,
        "basis": _txt("basis"),
        "raw": "\n".join(parts) + "\n" + "\n".join(quotes),
        "raw_fields": {k: v for k, v in raw.items() if not str(k).startswith("_")},
    }


def parse_card(path, strict=False):
    """解析一张卡。返回 card dict（见模块 docstring 的 schema）。"""
    with open(path, "rb") as fh:
        raw_bytes = fh.read()
    text = raw_bytes.decode("utf-8")
    lines = text.replace("\r\n", "\n").split("\n")
    head_lines, body_start = _split_frontmatter(lines)
    hdr_raw, _ = _parse_map(head_lines, 0, 0)
    hdr = hdr_raw if isinstance(hdr_raw, dict) else {}
    pid = hdr.get("portrait_id")
    if isinstance(pid, list):
        pid = pid[0] if pid else None
    pid = _unquote(str(pid or "")).strip()
    if not pid:
        title = next((l for l in head_lines if l.startswith("# ")), "")
        m = re.search(r"[·|]\s*([a-z][a-z0-9]*[.\-][A-Za-z0-9.\-]+)\s*$", title)
        pid = m.group(1) if m else ""
    entries, errors = [], []
    for section_layer, sec_first, sec_lines in _parse_sections(lines, body_start):
        got, errs = _parse_entries(sec_lines, section_layer, sec_first)
        entries.extend(got)
        errors.extend(errs)
    seen, dedup, raw_keep = set(), [], []
    for raw in entries:
        eid = str(raw.get("id") or "").strip()
        if not eid:
            errors.append({"line": raw.get("_line") or 0, "msg": "条目缺 id"})
            continue
        if eid in seen:
            errors.append({"line": raw.get("_line") or 0, "msg": "条目 id 重复：%s" % eid})
            continue
        seen.add(eid)
        dedup.append(normalize_entry(raw, pid))
        raw_keep.append(raw)
    fname = os.path.basename(path)
    for err in errors:
        err.setdefault("file", fname)
    # strict：任何一条解析错误都抛（带 file:line）。以前只有「一条条目都没解析出」才抛，
    # 于是「183 卡全绿、某些条悄悄消失」这类畸形可以一路走到索引里。
    if errors and strict:
        first = errors[0]
        raise CardParseError(first["msg"], file=fname, line=first.get("line") or 0)
    if not dedup and strict:
        raise CardParseError("没解析出任何条目", file=fname)
    hooks = [str(h).strip() for h in _as_list(hdr.get("retrieval_hooks")) if str(h).strip()]
    tier = hdr.get("tier")
    if isinstance(tier, list):
        tier = tier[0] if tier else None
    return {
        "path": path,
        "file": os.path.basename(path),
        "pid": pid,
        "person": _unquote(str(hdr.get("person") or "")).strip(),
        "tier": str(tier or "").strip(),
        "lang": str(hdr.get("lang") or "").strip(),
        "group": str(hdr.get("group") or "").strip(),
        "hooks": hooks,
        "hdr": hdr,
        # `meta` 是 `hdr` 的别名：M2 起 parse_card 对外承诺返回 {meta, entries}。
        # 保留 hdr 是因为 card_lint/maint 都按 hdr 取值，改键名属于无收益的破坏。
        "meta": hdr,
        "entries": [e["eid"] for e in dedup],
        "entry_objs": dedup,
        "raw_entries": raw_keep,
        "n_entries": len(dedup),
        "n_quotes": sum(len(e["quotes"]) for e in dedup),
        "errors": errors,
        "sha256": hashlib.sha256(raw_bytes).hexdigest(),
        "mtime": os.stat(path).st_mtime,
        "lines": len(lines),
        "schema": SCHEMA,
    }


# ---------------------------------------------------------------- 目录级
def _infer_lang(pid, text, hdr):
    if hdr.get("lang"):
        return str(hdr["lang"]).strip()
    if pid.startswith("anc.") or "语料/中文" in text:
        return "zh"
    return "en"


def _infer_group(pid, hdr):
    if hdr.get("group"):
        return str(hdr["group"]).strip()
    return pid.split(".", 1)[0] if "." in pid else "misc"


def load_library(cards_dir, strict=False):
    """读整个卡库 -> {"cards":{pid:card}, "entries":{eid:entry}, "duplicates", "errors"}。

    card 里的 `entries` 是**文件顺序**的 eid 列表（生成端按此取池）；entry 是统一 schema。
    """
    if not os.path.isdir(cards_dir):
        raise FileNotFoundError("卡片目录不存在：%s" % cards_dir)
    cards, entries, dupes, errors = {}, {}, [], []
    for name in sorted(os.listdir(cards_dir)):
        if not name.endswith(".md") or name.startswith("00_"):
            continue
        path = os.path.join(cards_dir, name)
        card = parse_card(path, strict=strict)
        for err in card["errors"]:
            errors.append({"file": name, "pid": card["pid"],
                           "line": err.get("line") or 0, "msg": err["msg"]})
        pid = card["pid"]
        if not pid:
            errors.append({"file": name, "pid": "", "msg": "缺 portrait_id"})
            continue
        if pid in cards:
            errors.append({"file": name, "pid": pid,
                           "msg": "portrait_id 与 %s 重复" % cards[pid]["file"]})
            continue
        cards[pid] = {
            "pid": pid,
            "person": card["person"],
            "file": name,
            "tier": card["tier"],
            "auto_priority": card["hdr"].get("auto_priority", "normal"),
            "lang": card["lang"] or _infer_lang(pid, "", card["hdr"]),
            "group": _infer_group(pid, card["hdr"]),
            "hooks": card["hooks"],
            # 头部其余块式字段照原样带出来：sources/materials_note/voice_mix 是复核与
            # 溯源要用的（C03 类检查），load_library 早前把它们丢了。
            "sources": card["hdr"].get("sources") or [],
            "materials_note": card["hdr"].get("materials_note") or "",
            "voice_mix": card["hdr"].get("voice_mix") or "",
            "entries": list(card["entries"]),
            "n_entries": card["n_entries"],
            "n_quotes": card["n_quotes"],
            "path": path,
        }
        for ent in card["entry_objs"]:
            if ent["eid"] in entries:
                dupes.append(ent["eid"])
            entries[ent["eid"]] = ent
    return {"cards": cards, "entries": entries,
            "duplicates": sorted(set(dupes)), "errors": errors, "schema": SCHEMA}


def counts(lib):
    """库里「条目/引文」口径的统一口径（写进 index manifest 与 00_索引.md）。"""
    ents = lib.get("entries") or {}
    with_q = [e for e in ents.values() if e.get("quotes")]
    return {
        "cards": len(lib.get("cards") or {}),
        "entries": len(ents),
        "entries_with_quotes": len(with_q),
        "entries_without_quotes": len(ents) - len(with_q),
        "quotes": sum(len(e.get("quotes") or []) for e in ents.values()),
        "evidence": sum(len(e.get("evidence") or []) for e in ents.values()),
        "layers": {L: sum(1 for e in ents.values() if e.get("layer") == L) for L in LAYERS},
    }


def main(argv=None):
    import argparse
    ap = argparse.ArgumentParser(description="卡片解析器（唯一实现）")
    ap.add_argument("cards_dir", nargs="?", default=os.path.join(
        os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))),
        "群像卡片"))
    ap.add_argument("--json", action="store_true")
    ap.add_argument("--card", default=None, help="只解析这一张（pid 或文件名）")
    ap.add_argument("--strict", action="store_true",
                    help="任何一条解析错误都抛 CardParseError（带 file:line），不吃哑巴亏")
    args = ap.parse_args(argv)
    if args.card:
        lib = load_library(args.cards_dir, strict=args.strict)
        card = lib["cards"].get(args.card) or lib["cards"].get(args.card.rstrip(".md"))
        card = lib["cards"].get(args.card) or lib["cards"].get(args.card.rstrip(".md"))
        if card is None:
            raise SystemExit("没有这张卡：%s" % args.card)
        print(json.dumps(card, ensure_ascii=False, indent=2))
        return 0
    lib = load_library(args.cards_dir, strict=args.strict)
    c = counts(lib)
    if args.json:
        print(json.dumps({"counts": c, "duplicates": lib["duplicates"],
                          "errors": lib["errors"][:20]}, ensure_ascii=False, indent=2))
    else:
        print("cards=%d entries=%d quotes=%d evidence=%d" %
              (c["cards"], c["entries"], c["quotes"], c["evidence"]))
        print("layers=%s" % c["layers"])
        print("duplicates=%d errors=%d" % (len(lib["duplicates"]), len(lib["errors"])))
        for e in lib["errors"][:10]:
            print("  !", e)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
