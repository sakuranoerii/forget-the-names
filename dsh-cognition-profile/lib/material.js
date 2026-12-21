/**
 * 科研材料分段与抽样。每段 quote 都可按 where 回到原文中的行号区间。
 * 先按节分配名额，再按证据强度和间距选取片段，用 coverage 记录覆盖范围。
 */
import { createHash } from 'node:crypto'

export const LAND_SCHEMA = 'troupe-material/1'
const MAX_QUOTE = 160
/** 每批最多保留 240 个片段，长材料按节采样。 */
export const MAX_JOINTS = 240
/** 单节上限：没有它，一节长文会把预算吃光，其余节一条都取不到。 */
const PER_SECTION_CAP = 6
/** 无标题材料按空行段落聚成的段数上限。 */
const MAX_PARAGRAPH_SECTIONS = 30

/**
 * 关节标记。顺序即 `kind` 的优先级：
 * 能指位置的（数字/引用）优先于只能指语气（模态/因果）的。
 */
const MARKERS = [
  // reference 排在 quantity 前：`这与第 2 节的结论不一致` 里的数字是**引用位标**，
  // 不是量。两者都能指位置，但引用比裸数字更强，先认它。
  { kind: 'reference', re: /第\s*[0-9一二三四五六七八九十]+\s*[节章节页段图]|图\s*\d+|表\s*\d+|§\s*\d+|附录\s*[A-Z0-9]/ },
  // 位置标记类（后来补上的类别）：`L{n}` 是**本材料自己的**行号位标，比「第 N 节」更可回解。
  // `§/图N/表N` 已被 reference 认走（那里更强），这里只补 reference 不认的写法。
  { kind: 'position', re: /(?:^|[\s（(，。；：、])L\d+(?:\s*[-–~]\s*L?\d+)?(?![\d])|(?:Figure|Fig\.?|Table)\s*\d+/i },
  // 量不只有阿拉伯数字：「降低了两个数量级」「十分钟内」同样是可指的读数。
  // 只认「数词 + 实义量词」，`一种/一类` 这类泛指不算。
  { kind: 'quantity', re: /\d|[一二三四五六七八九十百千万亿半两几数]+\s*(?:倍|成|个数量级|数量级|个百分点|年|个月|小时|分钟|秒|天|周)/ },
  { kind: 'problem', re: /问题|卡点|缺口|失败|误差|异常|缺陷|不足|风险/ },
  { kind: 'modal', re: /必须|不能|应该|只有|除非|不得|务必|禁止/ },
  { kind: 'causal', re: /因为|所以|因此|导致|说明|证明|由于|从而|可见/ },
]

const CN_NUM_RE = /[一二三四五六七八九十百千万亿半两几数]+\s*(?:倍|成|个数量级|数量级|个百分点|年|个月|小时|分钟|秒|天|周)/
const UNIT_RE = /[%％]|\d\s*(?:个|条|次|人|天|小时|分钟|秒|年|月|日|倍|页|行|字|KB|MB|GB|ms|s)\b|\d+(?:\.\d+)?\s*[a-zA-Zμ]+/
/** 「有指代」：这一句在指材料里的某一处，但没有可回解的引用串。 */
const DEIXIS_RE = /这[一一处节段句条个里些]?|该[处节段]|上述|如上|如下|见下|见上|本节|本文|此处|这里|下文|上文/

const LINE_BREAK = /\r\n?|[\n\u2028\u2029]/g

/** 统一换行与行尾空白。保留行首缩进，确保 where 可回到原文。 */
export function normalizeObject(text) {
  return String(text ?? '').replace(LINE_BREAK, '\n')
    .replace(/(?<![ \t])[ \t]+$/gm, '').replace(/(?<!\n)\n+$/, '')
}

/** 行首偏移表：`where` ↔ 字符区间的双向映射都靠它。 */
function layout(text) {
  const starts = [0]
  for (let i = 0; i < text.length; i++) if (text[i] === '\n') starts.push(i + 1)
  return starts
}

function lineAt(starts, offset) {
  let lo = 0
  let hi = starts.length - 1
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1
    if (starts[mid] <= offset) lo = mid
    else hi = mid - 1
  }
  return lo + 1
}

// 将读数和相邻单位视为整体，包括千分位、小数、科学记数与带符号的指数。
// 只用于确定切点，不解析数值或改写原文。
// 逗号只在连续的三位分组中按千分位处理。最多合并八组，避免把整行三位数 CSV 当成一个读数。
const MANTISSA = /[+−±-]?(?:(?:\d{1,3}(?:,\d{3}){1,8}(?!\d|,\d)|\d+(?:[:_]\d+)*)(?:\.\d+)?|\.\d+)(?:\(\d+\))?/
const EXPONENT = /(?:[ \t]*(?:[Ee]|[×·x][ \t]*10\^?|\^)[ \t]*(?:[{(]?[+−-]?\d+[)}]?|[⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)|[⁺⁻]?[⁰¹²³⁴⁵⁶⁷⁸⁹]+)?/
const UNIT = /(?:[ \t]*(?:[%％‰°℃℉A-Za-zμµΩÅ][%％‰°℃℉A-Za-zμµΩÅ0-9·/⁻⁰¹²³⁴⁵⁶⁷⁸⁹^−-]*|[皮纳微毫厘千兆]?(?:秒|米|克|帕|伏|安|瓦|赫兹)))?/
const READING = new RegExp(MANTISSA.source + EXPONENT.source + UNIT.source, 'g')

/** 以 160 字为目标分块。切点若落在读数中间，顺延至读数结束。 */
function chunks(text, from, to) {
  if (to - from <= MAX_QUOTE) return [[from, to]]
  const readings = text.slice(from, to).matchAll(READING)
  let reading = readings.next().value
  const out = []
  let p = from
  while (to - p > MAX_QUOTE) {
    let cut = -1
    for (let q = p + MAX_QUOTE; q > p + 40; q--) {
      if ('，,、；;：:'.includes(text[q - 1])) { cut = q; break }
    }
    if (cut < 0) cut = p + MAX_QUOTE
    while (reading && from + reading.index + reading[0].length <= cut) reading = readings.next().value
    if (reading && from + reading.index < cut) cut = from + reading.index + reading[0].length
    // 不把同一 Unicode 字符的两个 UTF-16 单元分配到不同引文。
    if (/^[\uDC00-\uDFFF]$/.test(text[cut])) cut--
    if (to - cut < 4) cut = to
    out.push([p, cut])
    p = cut
  }
  if (to > p) out.push([p, to])
  return out
}

function trimBounds(text, from, to) {
  while (from < to && /\s/.test(text[from])) from++
  while (to > from && /\s/.test(text[to - 1])) to--
  return [from, to]
}

/** 找到所有切点：句末标点、空行、markdown 标题行的两侧。cut 之后即新一句的开头。 */
function cutPoints(text) {
  const cuts = new Set([0, text.length])
  const add = (i) => { if (i > 0 && i < text.length) cuts.add(i) }
  for (const re of [/[。；！？!?]+/g, /\n[ \t]*\n/g]) {
    re.lastIndex = 0
    let m
    while ((m = re.exec(text))) add(m.index + m[0].length)
  }
  // 标题、封面元数据与相邻正文分开，即使上一行没有句号。
  const head = /^(?:#{1,6}[ \t]|[ \t]*>)[^\n]*\n?/gm
  let m
  while ((m = head.exec(text))) {
    if (m[0].startsWith('#') || isCoverMetaLine(m[0])) {
      add(m.index)
      add(m.index + m[0].length)
    }
  }
  return [...cuts].sort((a, b) => a - b)
}

/* ───────────────────────── 分节 ───────────────────────── */

const HEADING_RE = /^(#{1,3})[ \t]+/

/**
 * 分节：`^#{1,3}\s` 切 section（含标题行本身）；没有标题时按空行段落聚成 ≤30 段。
 * 返回的 `from/to` 是字符区间，`heading` 只用于人读。
 */
function sectionize(text, starts) {
  const lineStart = (i) => starts[i]
  const lineEnd = (i) => (i + 1 < starts.length ? starts[i + 1] - 1 : text.length)
  const headingLines = []
  for (let i = 0; i < starts.length; i++) {
    if (HEADING_RE.test(text.slice(lineStart(i), lineEnd(i)))) headingLines.push(i)
  }

  if (headingLines.length) {
    const out = []
    if (headingLines[0] > 0) out.push({ level: 0, heading: '', from: 0, to: lineStart(headingLines[0]) })
    for (let k = 0; k < headingLines.length; k++) {
      const h = headingLines[k]
      const to = k + 1 < headingLines.length ? lineStart(headingLines[k + 1]) : text.length
      const headLine = text.slice(lineStart(h), lineEnd(h)).trim()
      out.push({
        level: HEADING_RE.exec(headLine)[1].length,
        heading: headLine.replace(HEADING_RE, '').trim(),
        from: lineStart(h),
        to,
      })
    }
    return out
  }

  // 无标题：按空行段落切；段落多于 30 时按序号均分成 30 组（保持顺序、确定）。
  const paras = []
  const re = /\n[ \t]*\n/g
  let cursor = 0
  let m
  const pushPara = (a, b) => {
    const [s, e] = trimBounds(text, a, b)
    if (e > s) paras.push({ from: s, to: e })
  }
  while ((m = re.exec(text))) {
    pushPara(cursor, m.index)
    cursor = m.index + m[0].length
  }
  pushPara(cursor, text.length)
  if (!paras.length) return []
  const groups = Math.min(MAX_PARAGRAPH_SECTIONS, paras.length)
  const out = []
  for (let g = 0; g < groups; g++) {
    const a = Math.floor((g * paras.length) / groups)
    const b = Math.floor(((g + 1) * paras.length) / groups) - 1
    if (b < a) continue
    out.push({ level: 0, heading: '', from: paras[a].from, to: paras[b].to })
  }
  return out
}

/** 封面元数据（`> **给：** …` 这类）：不得进入首批关节。 */
function isCoverMeta(quote) {
  return /^>\s*\*\*[^*\n]{1,24}[：:]\s*\*\*/.test(quote.trim())
}
/** 封面元数据是**行级**属性：一个长 meta 行被切段后，后半段不以 `> **` 开头，仍属该行。 */
function isCoverMetaLine(line) {
  return /^>\s*\*\*[^*\n]{1,24}[：:]\s*\*\*/.test(String(line || '').trim())
}
/**
 * 可承载正文的行（`lines_density` 的分母口径，写死在这里）：
 * 空行、markdown 标题行、表格分隔行、代码围栏、封面元数据行——这五类**结构上不可能**成为
 * 关节引文（标题行会被 quote 排除、meta 行被排除、空行没有内容），
 * 把它们算进分母会让「看见多少」被结构性噪声稀释。`lines_total` 仍报材料的全部行数。
 */
function quotableLines(text) {
  const L = text.split('\n')
  const set = new Set()
  for (let i = 0; i < L.length; i++) {
    const l = L[i]
    if (!l.trim()) continue
    if (/^#{1,6}[ \t]/.test(l)) continue
    if (/^\|?[\s:|-]+\|?$/.test(l.trim()) && l.includes('-')) continue
    if (/^```/.test(l.trim())) continue
    if (isCoverMetaLine(l)) continue
    set.add(i + 1)
  }
  return set
}

/* ───────────────────────── 候选与证据强度 ───────────────────────── */

function evidenceOf(quote) {
  const hit = MARKERS.filter(x => x.re.test(quote))
  const hasNumber = /\d/.test(quote) || UNIT_RE.test(quote) || CN_NUM_RE.test(quote)
  const hasSource = hit.some(x => x.kind === 'reference')
  const hasRef = hit.some(x => x.kind === 'position') || DEIXIS_RE.test(quote)
  const tier = hasNumber && hasSource ? 4 : hasNumber ? 3 : hasSource ? 2 : hasRef ? 1 : 0
  return { hit, kind: hit.length ? hit[0].kind : 'plain', hasNumber, hasSource, hasRef, tier }
}

/**
 * 切候选：句/分句级片段，必须仍在原文里连续可回解。
 * 标题行与封面元数据不是候选；无标记的句子是 **plain** 候选，只用来补「整节没有关节」的洞。
 */
function candidateChunks(text, starts) {
  const cuts = cutPoints(text)
  const out = []
  const seen = new Set()
  const lines = text.split('\n')
  for (let i = 0; i + 1 < cuts.length; i++) {
    const [s0, e0] = trimBounds(text, cuts[i], cuts[i + 1])
    if (e0 === s0) continue
    for (const [cs, ce] of chunks(text, s0, e0)) {
      const [qs, qe] = trimBounds(text, cs, ce)
      const quote = text.slice(qs, qe)
      if (quote.length < 4 && !/\d/.test(quote)) continue
      if (quote.startsWith('#')) continue
      if (isCoverMeta(quote)) continue
      const firstLine = lines[lineAt(starts, qs) - 1]
      // 带句号或过长的标题可能已切成多段，后续片段不再以 # 开头。
      if (/^#{1,6}[ \t]/.test(firstLine) || isCoverMetaLine(firstLine)) continue
      if (seen.has(quote)) continue
      seen.add(quote)
      const ev = evidenceOf(quote)
      out.push({
        from: qs,
        to: qe,
        quote,
        line_start: lineAt(starts, qs),
        line_end: lineAt(starts, Math.max(qs, qe - 1)),
        anchored: ev.kind !== 'plain',
        ...ev,
      })
    }
  }
  return out
}

/** 同分时的最远点采样：先在组内取最早一条，之后每次取「离已选点最远」的一条。 */
function farthestPoint(group, need, already = []) {
  const picked = []
  const chosen = already.map(c => c.from)
  let pool = group.slice().sort((a, b) => a.from - b.from)
  while (picked.length < need && pool.length) {
    let best = 0
    if (!chosen.length) {
      best = 0
    } else {
      let bestDist = -1
      for (let i = 0; i < pool.length; i++) {
        let min = Infinity
        for (const p of chosen) min = Math.min(min, Math.abs(pool[i].from - p))
        if (min > bestDist) { bestDist = min; best = i }
      }
    }
    const [got] = pool.splice(best, 1)
    picked.push(got)
    chosen.push(got.from)
  }
  return picked
}

/**
 * 节内挑选：按证据强度分组（4→0），组内最远点采样。
 * 返回按材料位置排序，便于上层按文档顺序编号。
 */
function selectWithin(cands, quota) {
  const anchored = cands.filter(c => c.anchored)
  const plain = cands.filter(c => !c.anchored)
  if (!anchored.length) return plain.length ? [plain.slice().sort((a, b) => (b.to - b.from) - (a.to - a.from) || a.from - b.from)[0]] : []
  const byTier = new Map()
  for (const c of anchored) {
    if (!byTier.has(c.tier)) byTier.set(c.tier, [])
    byTier.get(c.tier).push(c)
  }
  const tiers = [...byTier.keys()].sort((a, b) => b - a)
  const picked = []
  for (const t of tiers) {
    if (picked.length >= quota) break
    picked.push(...farthestPoint(byTier.get(t), quota - picked.length, picked))
  }
  return picked.sort((a, b) => a.from - b.from)
}

/** 配额：先每节 1 条，剩余按候选数比例分配，单节 ≤ min(6, 剩余)。 */
function allocate(sections, budget, spread = false) {
  const live = sections.filter(s => s.cands.length > 0)
  const quota = new Map(live.map(s => [s, 0]))
  // 显式抽样时，若每节一条也放不下，就按有效章节等距选取并保留首尾。
  if (spread && budget > 1 && budget < live.length) {
    for (let i = 0; i < budget; i++) {
      const index = Math.round(i * (live.length - 1) / (budget - 1))
      quota.set(live[index], 1)
    }
    return quota
  }
  let left = Math.max(0, budget)
  for (const s of live) {
    if (left <= 0) break
    quota.set(s, 1)
    left -= 1
  }
  // Sainte-Laguë 式轮转：score = 权重 / (已配额 + 1)，同分按节序（确定）。
  while (left > 0) {
    let best = null
    let bestScore = -1
    for (const s of live) {
      const q = quota.get(s)
      if (q >= PER_SECTION_CAP || q >= s.cands.length) continue
      const score = s.cands.length / (q + 1)
      if (score > bestScore) { bestScore = score; best = s }
    }
    if (!best) break
    quota.set(best, quota.get(best) + 1)
    left -= 1
  }
  return quota
}

function assignSections(sections, cands) {
  // 两表均按位置排序。长材料按起点归节，只扫一遍候选。
  let cursor = 0
  for (const s of sections) {
    s.cands = []
    while (cursor < cands.length && cands[cursor].from < s.to) {
      const c = cands[cursor++]
      if (c.from >= s.from) s.cands.push(c)
    }
  }
}

/**
 * 分层采样：返回 joints 与 coverage（coverage 是「没看到什么」的自报，不是装饰）。
 * @param {string} object 材料原文
 * @param {{maxJoints?:number, spread?:boolean}} opts
 */
export function sampleJoints(object, { maxJoints = MAX_JOINTS, spread = false } = {}) {
  const text = normalizeObject(object)
  const lines = text.split('\n').length
  const empty = {
    sections_total: 0, sections_with_joints: 0, lines_total: lines,
    lines_spanned: [0, 0], ratio_sections: 0, lines_spanned_ratio: 0, lines_density: 0, truncated: false,
    lines_covered: 0, lines_quotable: 0, candidates_total: 0, candidates_sampled: 0,
  }
  if (!text.trim()) return { joints: [], coverage: empty, sections: [] }

  const starts = layout(text)
  const sections = sectionize(text, starts)
  const cands = candidateChunks(text, starts)
  assignSections(sections, cands)

  // 采样前检查材料中是否存在可定位的片段。
  const anyAnchored = sections.some(s => s.cands.some(c => c.anchored))
  if (!anyAnchored) {
    return { joints: [], coverage: { ...empty, sections_total: sections.filter(s => s.cands.length > 0).length }, sections }
  }

  const quota = allocate(sections, Math.max(1, Math.trunc(maxJoints)), spread)
  const picked = []
  const served = new Set()
  for (const s of sections) {
    const q = quota.get(s) || 0
    if (q <= 0) continue
    const got = selectWithin(s.cands, q)
    if (!got.length) continue
    served.add(s)
    picked.push(...got)
  }
  picked.sort((a, b) => a.from - b.from)
  const joints = picked.map((c, i) => ({
    joint_id: 'J' + (i + 1),
    where: 'L' + c.line_start + '-L' + c.line_end,
    from: c.from,
    to: c.to,
    quote: c.quote,
    kind: c.kind,
    has_number: c.hasNumber,
    has_source: c.hasSource,
  }))

  // 覆盖自报：section 覆盖率 + 实际引到的行（union of quote lines）。
  const covered = new Set()
  for (const j of joints) {
    const m = /^L(\d+)-L(\d+)$/.exec(j.where)
    if (!m) continue
    for (let l = Number(m[1]); l <= Number(m[2]); l++) covered.add(l)
  }
  const liveSections = sections.filter(s => s.cands.length > 0)
  const sectionsTotal = liveSections.length
  const sectionsWith = liveSections.filter(s => served.has(s)).length
  // truncated 的口径（由「11 行短材料 → truncated:false」这条用例倒逼出来的）：
  //   截断 = **采样预算**成了约束——`maxJoints` 用尽，或预算连「每节 1 条」都不够。
  //   单节 6 条上限是**设计配额**（故意把位置摊开），不算截断；否则任何 7 句以上的
  //   短材料都会被报成截断，`truncated` 就失去信息量。
  // 没取到的候选数不藏在 truncated 里，用 candidates_total / candidates_sampled 如实给出。
  const anchoredOf = s => (s.cands.some(c => c.anchored) ? s.cands.filter(c => c.anchored).length : 1)
  const candidatesTotal = sections.reduce((a, s) => a + (s.cands.length ? anchoredOf(s) : 0), 0)
  const budgetHit = joints.length >= Math.max(1, Math.trunc(maxJoints))
  const truncated = budgetHit || Math.max(1, Math.trunc(maxJoints)) < sectionsTotal
  // 口径改判：早先只有一个 `ratio_lines`，被当成「覆盖率」设了 0.55 的门槛——
  // 那是把**密度**当成了**覆盖**。现在拆成两个键，名字不许再混用：
  //   - `lines_spanned` / `lines_spanned_ratio`：**覆盖**。第一条与最后一条关节跨了多长的行域，
  //     配 `sections_with_joints / sections_total` 一起读，回答「有没有整节没被看过」。
  //   - `lines_density`：**纯信息，不设门槛**。被关节引到的可承载正文行 / 全部可承载正文行，
  //     回答「同一段被指了多少遍之外的『内容覆盖面』」。密度低不代表没看全（长表格、长附录会把它压低）。
  // 分母不算空行、标题行、表分隔行、代码围栏、封面元数据行（见 quotableLines 的注释）；
  // 分子分母都原样放在 coverage 里，谁都能复算，不需要相信我。
  const span = joints.length
    ? [Number(/^L(\d+)/.exec(joints[0].where)[1]), Number(/L(\d+)$/.exec(joints[joints.length - 1].where)[1])]
    : [0, 0]
  const quotable = quotableLines(text)
  const coveredQuotable = [...covered].filter(l => quotable.has(l)).length
  const coverage = {
    sections_total: sectionsTotal,
    sections_with_joints: sectionsWith,
    lines_total: lines,
    lines_spanned: span,
    ratio_sections: sectionsTotal ? Number((sectionsWith / sectionsTotal).toFixed(4)) : 0,
    lines_spanned_ratio: lines ? Number(((span[1] - span[0] + 1) / lines).toFixed(4)) : 0,
    lines_density: quotable.size ? Number((coveredQuotable / quotable.size).toFixed(4)) : 0,
    truncated,
    lines_covered: coveredQuotable,
    lines_quotable: quotable.size,
    candidates_total: candidatesTotal,
    candidates_sampled: joints.length,
  }
  return { joints, coverage, sections }
}

/**
 * 从材料中提取片段，以数组返回。
 * 内部走 `sampleJoints`；需要 coverage 时直接调 `sampleJoints`。
 */
export function jointsFromMaterial(object, { maxJoints = MAX_JOINTS } = {}) {
  return sampleJoints(object, { maxJoints }).joints
}

/**
 * 按实际选中片段的补集统计未读区间。所有坐标相对于调用方传入的原文，
 * 采用字符串 slice 的 UTF-16 半开区间。行号、项目符号等排版不计入原文。
 */
export function sampleForPrompt(source, landing, limit) {
  // 原有的 240 条解析记录按原文位置排序。若提示预算更小，从这些记录按节重选，
  // 不截取前缀。这样回执仍可区分解析总量和实际送出的原文。
  const starts = layout(landing.object)
  const budget = Math.trunc(limit)
  let kept = landing.joints
  if (budget < kept.length) {
    const sections = sectionize(landing.object, starts)
    assignSections(sections, kept.map(j => ({ ...j, anchored: j.kind !== 'plain', tier: evidenceOf(j.quote).tier })))
    const quota = allocate(sections, budget, true)
    kept = sections.flatMap(s => quota.get(s) ? selectWithin(s.cands, quota.get(s)) : [])
  }
  const dropped = []
  let cursor = 0
  let charsIncluded = 0
  // 分段时归一化了换行和行末空白。行内偏移保持不变，按行首差值映回原文，
  // 即使两段文字相同也不必搜索引文猜测位置。
  const rawStarts = [0]
  for (const m of source.matchAll(LINE_BREAK)) rawStarts.push(m.index + m[0].length)
  const originalOffset = offset => {
    const line = lineAt(starts, offset) - 1
    return rawStarts[line] + offset - starts[line]
  }
  function take(from, to) {
    if (from > cursor) dropped.push([cursor, from])
    cursor = to
    charsIncluded += to - from
    return source.slice(from, to)
  }
  const joints = kept.map(j => {
    const from = originalOffset(j.from)
    const to = originalOffset(j.to)
    // 恢复原始坐标后不再硬切。超出原排版预算时只省略行尾空白，
    // 原文中每个省略区间都记入 dropped，换行与下一行的完整读数保留。
    let start = from
    let quote = ''
    if (to - from > 240) {
      const padding = /(?<![ \t])[ \t]+(?=[\r\n\u2028\u2029])/g
      for (const m of source.slice(from, to).matchAll(padding)) {
        quote += take(start, from + m.index)
        start = from + m.index + m[0].length
      }
    }
    quote += take(start, to)
    const ev = evidenceOf(quote)
    return { where: j.where, quote, kind: ev.kind, has_number: ev.hasNumber }
  })
  if (cursor < source.length) dropped.push([cursor, source.length])
  const text = joints.map(j => '- [' + j.where + '] ' + j.quote).join('\n')
  return { text, charsIncluded, joints, dropped }
}

/** `L{start}-L{end}`（也接受 `L{n}`）→ 材料里的字符区间。回解不到就返回 null。 */
export function resolveWhere(object, where) {
  const text = normalizeObject(object)
  const m = /^L(\d+)(?:\s*-\s*L?(\d+))?$/.exec(String(where == null ? '' : where).trim())
  if (!m) return null
  const a = Number(m[1])
  const b = m[2] == null ? a : Number(m[2])
  if (!Number.isFinite(a) || !Number.isFinite(b) || a < 1 || b < a) return null
  const starts = layout(text)
  if (b > starts.length) return null
  const from = starts[a - 1]
  const to = b < starts.length ? starts[b] - 1 : text.length
  return { ok: true, start: a, end: b, from, to, text: text.slice(from, to) }
}

export function landingIdOf(object, joints) {
  const key = normalizeObject(object) + '|' + (Array.isArray(joints) ? joints : []).map(j => String(j && j.where)).join(',')
  return createHash('sha1').update(key, 'utf8').digest('hex').slice(0, 16)
}

const NEED = [
  '至少一段能指出具体位置的正文：含数字/量、条件句（必须/不能/除非）、引用（第N节/图N/表N）或问题句（问题/卡点/误差）之一',
  '关节从材料里切，不由插件生成；材料本身没有可指的位置时，先补材料，不要换框架',
]


export function land(args = {}) {
  const warnings = []
  const object = normalizeObject(args.object)
  if (!object.trim()) {
    return {
      ok: false, action: 'land', error: 'material_required',
      message: 'land 需要具体材料：没有材料就没有可指的关节。',
      need: NEED,
      hint: '请提供材料正文或其中一节。',
    }
  }
  const maxJoints = Number.isFinite(Number(args.max_joints)) ? Math.max(1, Math.trunc(Number(args.max_joints))) : MAX_JOINTS
  const spread = args.spread === true
  const { joints, coverage } = sampleJoints(object, { maxJoints, spread })
  const chars = object.length
  const lines = object.split('\n').length
  if (!joints.length) {
    return {
      ok: false, action: 'land', error: 'material_too_thin',
      message: '材料里切不出任何一个可回解的关节（' + chars + ' 字 / ' + lines + ' 行）。',
      chars, lines, coverage, need: NEED,
      hint: '请提供能定位读数、条件或引文的原文片段。',
    }
  }
  // 覆盖自报：材料没问题（ok 仍为 true），但没看全这件事必须被看见。
  if (coverage.ratio_sections < 1 || coverage.truncated) warnings.push('coverage_partial')
  // ratio_sections 与 truncated 描述覆盖情况。lines_density 单独记录密度。
  return {
    ok: true, action: 'land', schema: LAND_SCHEMA,
    landing_id: landingIdOf(object, joints),
    // object 原样带回：调用方只传 landing 不传材料时，verifyLanding 要靠它重算哈希。
    object, chars, lines, joints, coverage, max_joints: maxJoints, ...(spread && { spread }),
    counts: {
      joints: joints.length,
      with_number: joints.filter(j => j.has_number).length,
      with_source: joints.filter(j => j.has_source).length,
      plain: joints.filter(j => j.kind === 'plain').length,
    },
    warnings,
  }
}

/**
 * 按原分段预算重算引文和覆盖范围，核对位置及材料标识。
 */
export function verifyLanding(landing, object) {
  const l = landing && typeof landing === 'object' ? landing : null
  if (!l) return { ok: false, error: 'landing_required' }
  // 显式传入的材料优先：两边不一致时哈希必然对不上，正好当防篡改
  const material = normalizeObject(object ?? l.object ?? '')
  if (!material.trim()) return { ok: false, error: 'landing_required' }
  const maxJoints = Number.isInteger(l.max_joints) && l.max_joints > 0 ? l.max_joints : MAX_JOINTS
  const spread = l.spread === true
  const recomputed = sampleJoints(material, { maxJoints, spread })
  const joints = Array.isArray(l.joints) ? l.joints : recomputed.joints
  if (!joints.length) return { ok: false, error: 'landing_mismatch', reason: 'no_joints' }
  // 先查位置、再查哈希：位置查不出原因时给出 `reason`，比只报一个哈希不等好排查。
  for (const j of joints) {
    const r = resolveWhere(material, j && j.where)
    if (!r) return { ok: false, error: 'landing_mismatch', reason: 'where_unresolvable', where: String((j && j.where) || '') }
    if (j.quote && !r.text.includes(String(j.quote))) {
      return { ok: false, error: 'landing_mismatch', reason: 'quote_not_in_range', where: r.start + '-' + r.end }
    }
  }
  const expect = landingIdOf(material, joints)
  if (String(l.landing_id || '') !== expect) {
    return { ok: false, error: 'landing_mismatch', reason: 'id_mismatch', expected: expect }
  }
  if (joints.length !== recomputed.joints.length || joints.some((j, i) => {
    const expected = recomputed.joints[i]
    return j.where !== expected.where || j.quote !== expected.quote ||
      j.from !== expected.from || j.to !== expected.to
  })) {
    return { ok: false, error: 'landing_mismatch', reason: 'sample_mismatch' }
  }
  return { ok: true, landing: {
    landing_id: expect, object: material, max_joints: maxJoints,
    joints: recomputed.joints, coverage: recomputed.coverage, ...(spread && { spread }),
  } }
}
