/**
 * 群像探索。默认按问题信号、思考方式差异和地域配额选出独立视角。
 * 以 renderAct2 审视初稿，必要时用 renderAct3 返回原视角，最后用 renderSynthesis 联合定稿。
 * address 保留五类介绍人的点名方式。
 */
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto'
import { existsSync, readFileSync, realpathSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { LAYER_NAMES, SparkDigestError, rankKey, loadDigest, resolveDigestPath, cardsRoot } from './spark.js'
import { land, sampleForPrompt } from './material.js'

/** 五类介绍人。顺序即席位顺序，也用于稳定排序。 */
export const CATEGORIES = [
  { id: 'cn-classical', label: '中国古典', region: 'cn' },
  { id: 'cn-modern-early', label: '中国近代', region: 'cn' },
  { id: 'cn-modern-late', label: '中国现代', region: 'cn' },
  { id: 'west-early', label: '西方早期', region: 'west' },
  { id: 'west-modern', label: '西方现代', region: 'west' },
]

export const CATEGORY_IDS = CATEGORIES.map(c => c.id)

/** 花名册：每位介绍人只服务一个类目；life 是生涯区间（取卡头里的年份，没有就不猜）。 */
export const HOST_ROSTER = [
  { pid: 'anc.shen-kuo', cat: 'cn-classical', axis: 'L4', life: [1031, 1095] },
  { pid: 'anc.xu-guangqi', cat: 'cn-classical', axis: 'L2', life: [1562, 1633] },
  { pid: 'anc.song-yingxing', cat: 'cn-classical', axis: 'L4', life: [1587, 1666] },
  { pid: 'anc.xu-xiake', cat: 'cn-classical', axis: 'L4', life: [1587, 1641] },
  { pid: 'sci.yung-wing', cat: 'cn-modern-early', axis: 'L4', life: [1828, 1911] },
  { pid: 'sci.wu-liande', cat: 'cn-modern-early', axis: 'L2', life: [1879, 1960] },
  { pid: 'sci.hua-luogeng', cat: 'cn-modern-late', axis: 'L4', life: [1910, 1985] },
  { pid: 'sci.wang-xuan', cat: 'cn-modern-late', axis: 'L4', life: [1921, 1992] },
  { pid: 'sci.yang', cat: 'cn-modern-late', axis: 'L4', life: [1922, 2024] },
  { pid: 'sci.humboldt', cat: 'west-early', axis: 'L4', life: [1769, 1859] },
  { pid: 'sci.davy', cat: 'west-early', axis: 'L4', life: [1778, 1829] },
  { pid: 'sci.liebig', cat: 'west-early', axis: 'L2', life: [1803, 1873] },
  { pid: 'sci.feynman', cat: 'west-modern', axis: 'L4', life: [1918, 1988] },
  { pid: 'sci.gellmann', cat: 'west-modern', axis: 'L2', life: [1929, 2019] },
]

const ERA_PAD = 40
const LAYER_PICK_ORDER = { L2: 0, L4: 1, L6: 2, L3: 3, L1: 4 }
const KIND_LABEL = ['同代同门', '同代', '同门', '别处']
const YEAR_RE = /(1[0-9]{3}|20[0-9]{2})/g

function clampInt(value, lo, hi, fallback) {
  const raw = value === undefined || value === null || value === '' ? fallback : Number(value)
  return Number.isFinite(raw) ? Math.max(lo, Math.min(hi, Math.trunc(raw))) : fallback
}

function sortByRank(list, brief, prefix, seed) {
  return [...list].sort((a, b) => {
    const ka = rankKey(brief, prefix + a.pid, seed)
    const kb = rankKey(brief, prefix + b.pid, seed)
    return ka < kb ? 1 : ka > kb ? -1 : 0
  })
}

/** 族：只认 pid 前缀。 */
export function familyOf(pid) {
  return String(pid || '').split('.')[0]
}

/** 从 person / pid 里取生涯年份；取不到返回 null（不猜）。 */
export function eraOf(card) {
  const text = `${(card && card.person) || ''} ${(card && card.pid) || ''}`
  const years = [...text.matchAll(YEAR_RE)].map(m => Number(m[1]))
  if (!years.length) return null
  const start = Math.min(...years)
  const end = Math.max(...years)
  return { start, end, mid: (start + end) / 2 }
}

function overlaps(a, b) {
  if (!a || !b) return false
  return Math.abs(a.mid - b.mid) <= ERA_PAD
}

export function shortName(person, pid) {
  let s = String(person || '').trim()
  s = s.replace(/[（(][^）)]*[）)]/g, '').trim()
  if (!s) s = String(pid || '').replace(/^[a-z]+\./, '')
  if (/[\u4e00-\u9fff]/.test(s)) {
    const cjk = s.split(/[\/／]/)[0].trim()
    return cjk.replace(/[\s·・*]+$/g, '') || String(pid || '').replace(/^[a-z]+\./, '')
  }
  const parts = s.split(/\s+/).filter(Boolean)
  return parts[parts.length - 1] || s
}

function labelOf(catId) {
  return (CATEGORIES.find(c => c.id === catId) || {}).label || '指定介绍人'
}

const REGION_PID_OVERRIDES = Object.freeze({
  'sci.lee': 'cn',
})
const COMPOUND_CN_SURNAME_RE = /^(欧阳|太史|端木|上官|司马|东方|独孤|南宫|万俟|闻人|夏侯|诸葛|尉迟|公羊|赫连|澹台|皇甫|宗政|濮阳|公冶|太叔|申屠|公孙|慕容|仲孙|钟离|长孙|宇文|司徒|鲜于|司空|闾丘|子车|亓官|司寇|巫马|公西|颛孙|壤驷|公良|漆雕|乐正|宰父|谷梁|拓跋|夹谷|轩辕|令狐|段干|百里|呼延|东郭|南门|羊舌|微生|公户|公玉|公仪|梁丘|公仲|公上|公门|公山|公坚|左丘|公伯|西门|公祖|第五|公乘|贯丘|公皙|南荣|东里|东宫|仲长|子书|子桑|即墨|达奚|褚师)/

export function inferRegion(card) {
  if (card && (card.region === 'cn' || card.region === 'west')) return card.region
  const pid = String((card && card.pid) || '')
  const roster = HOST_ROSTER.find(h => h.pid === pid)
  if (roster) {
    const cat = CATEGORIES.find(c => c.id === roster.cat)
    if (cat && (cat.region === 'cn' || cat.region === 'west')) return cat.region
  }
  if (pid.startsWith('anc.')) return 'cn'
  if (REGION_PID_OVERRIDES[pid]) return REGION_PID_OVERRIDES[pid]

  const person = String((card && card.person) || '')
  const head = person.split(/[/／（(]/)[0].trim()
  if (/[·・]/.test(head)) return 'west'
  const cjkOnly = head.replace(/[^\u4e00-\u9fff]/g, '')
  if (cjkOnly.length >= 4 && !COMPOUND_CN_SURNAME_RE.test(cjkOnly)) return 'west'

  const lang = String((card && card.lang) || '').toLowerCase()
  if (lang.startsWith('en')) return 'west'
  if (lang.startsWith('zh')) {
    if (/\b(Sir|Lord|von|van|de|du|la|le|'t|’t|St\.|the younger|Jr\.|Sr\.)\b/i.test(person) || /[À-ÖØ-öø-ÿ]/.test(person)) {
      return 'west'
    }
    if (/^sci\.[a-z]+$/.test(pid)) return 'west'
    return 'cn'
  }
  return 'west'
}

export function pickCategoryIds(brief, seed, count) {
  const n = clampInt(count, 1, CATEGORIES.length, CATEGORIES.length)
  if (n >= CATEGORIES.length) return CATEGORY_IDS.slice()
  const keyOf = id => rankKey(brief, '@cat:' + id, seed)
  const ranked = [...CATEGORIES].sort((a, b) => {
    const ka = keyOf(a.id)
    const kb = keyOf(b.id)
    return ka < kb ? 1 : ka > kb ? -1 : 0
  })
  if (n === 1) return [ranked[0].id]
  const chosen = []
  const cn = ranked.find(c => c.region === 'cn')
  const west = ranked.find(c => c.region === 'west')
  if (cn) chosen.push(cn.id)
  if (west) chosen.push(west.id)
  for (const c of ranked) {
    if (chosen.length >= n) break
    if (!chosen.includes(c.id)) chosen.push(c.id)
  }
  return CATEGORIES.filter(c => chosen.includes(c.id)).map(c => c.id)
}

function seatOf(pid, card, categoryId, axis) {
  return {
    pid,
    card,
    categoryId,
    categoryLabel: labelOf(categoryId),
    axis: axis || null,
    era: eraOf(card),
  }
}

export function resolveSeats(cards, brief, seed, opts = {}) {
  const byPid = new Map((cards || []).filter(c => c && c.pid).map(c => [c.pid, c]))
  const warnings = []
  const hostsArg = Array.isArray(opts.hosts) ? opts.hosts.map(h => String(h || '').trim()).filter(Boolean) : []
  const wanted = hostsArg.length ? hostsArg : pickCategoryIds(brief, seed, opts.hostCount)
  const seats = []
  const seen = new Set()
  for (const want of wanted) {
    if (CATEGORY_IDS.includes(want)) {
      const roster = HOST_ROSTER.filter(h => h.cat === want && byPid.has(h.pid))
      if (!roster.length) {
        warnings.push(`类目 ${want} 在卡库里没有可用介绍人，这一席空着`)
        continue
      }
      const host = sortByRank(roster, brief, '@host:' + want + ':', seed)[0]
      if (seen.has(host.pid)) continue
      seats.push(seatOf(host.pid, byPid.get(host.pid), want, host.axis))
      seen.add(host.pid)
      continue
    }
    const card = byPid.get(want)
    if (!card) {
      warnings.push(`hosts 里的 ${want} 既不是类目也不是卡库里的 pid，已跳过`)
      continue
    }
    if (seen.has(want)) continue
    const roster = HOST_ROSTER.find(h => h.pid === want)
    seats.push(seatOf(want, card, roster ? roster.cat : 'ad-hoc', roster ? roster.axis : null))
    seen.add(want)
  }
  const order = id => {
    const i = CATEGORY_IDS.indexOf(id)
    return i < 0 ? 99 : i
  }
  seats.sort((a, b) => order(a.categoryId) - order(b.categoryId) || String(a.pid).localeCompare(String(b.pid)))
  return { seats, warnings }
}

const STOP = new Set(['一个', '这个', '那个', '什么', '怎么', '如何', '以及', '但是', '因为', '所以',
  '如果', '就是', '的人', '的事', '一下', '我们', '你们', '他们', '自己', '时候', '问题', '方法'])

function briefTokens(brief) {
  const s = String(brief || '')
  const out = new Set()
  for (const w of s.toLowerCase().match(/[a-z][a-z0-9-]{1,}/g) || []) if (w.length > 2) out.add(w)
  const cjk = s.replace(/[^\u4e00-\u9fff]+/g, ' ')
  for (const seg of cjk.split(/\s+/)) {
    for (let i = 0; i + 2 <= seg.length; i += 1) {
      const g = seg.slice(i, i + 2)
      if (!STOP.has(g)) out.add(g)
    }
  }
  return out
}

export function entryOf(card, brief = '', seed = 0) {
  const entries = (card && card.entries) || []
  if (!entries.length) return null
  const toks = briefTokens(brief)
  const scored = entries.map(e => {
    const hay = [e.trigger || e.fires_when, e.text, e.action || e.act].filter(Boolean).join(' ')
    let hits = 0
    for (const t of toks) if (hay.includes(t)) hits += 1
    return { e, hits }
  })
  scored.sort((a, b) => {
    if (b.hits !== a.hits) return b.hits - a.hits
    const la = LAYER_PICK_ORDER[a.e.layer] ?? 9
    const lb = LAYER_PICK_ORDER[b.e.layer] ?? 9
    if (la !== lb) return la - lb
    return rankKey(brief, '@entry:' + (a.e.eid || a.e.id || ''), seed) < rankKey(brief, '@entry:' + (b.e.eid || b.e.id || ''), seed) ? 1 : -1
  })
  return scored[0].e
}

/**
 * 多火花条目选择：从一张卡的全量条目中选出 2–3 条互补火花（优先 1 条 L2 做法 + 1 条 L4 雷区/失效边界 + 1 条高相关条目）。
 */
export function selectEntries(card, brief = '', seed = 0, maxEntries = 3) {
  const entries = (card && card.entries) || []
  if (!entries.length) return []
  const limit = clampInt(maxEntries, 1, 5, 3)
  const toks = briefTokens(brief)
  const scored = entries.map(e => {
    const hay = [e.trigger || e.fires_when, e.text, e.action || e.act, e.judgment, e.fails_when].filter(Boolean).join(' ')
    let hits = 0
    for (const t of toks) if (hay.includes(t)) hits += 1
    const key = rankKey(brief, '@sel:' + (e.eid || e.id || ''), seed)
    return { e, hits, key }
  })
  const cmp = (a, b) => {
    if (b.hits !== a.hits) return b.hits - a.hits
    // An event with equal relevance can connect a method to its origin.
    const episode = e => e.layer === 'L6' && !!e.act && e.text?.includes(e.act)
    const byEpisode = Number(!!episode(b.e)) - Number(!!episode(a.e))
    if (byEpisode) return byEpisode
    return a.key < b.key ? 1 : a.key > b.key ? -1 : 0
  }
  const picked = []
  const seen = new Set()
  const add = item => {
    if (!item || picked.length >= limit) return
    const id = item.e.eid || item.e.id || String(item.e.text || '').slice(0, 40)
    if (seen.has(id)) return
    seen.add(id)
    picked.push(item.e)
  }

  const l2 = scored.filter(x => x.e.layer === 'L2').sort(cmp)
  const l4 = scored.filter(x => x.e.layer === 'L4' || (x.e.kills && x.e.kills.length) || x.e.fails_when).sort(cmp)
  const all = [...scored].sort(cmp)

  if (l2.length) add(l2[0])
  if (l4.length) add(l4[0])
  for (const x of all) {
    if (picked.length >= limit) break
    add(x)
  }
  return picked
}

export const BUNDLED_LENSES = fileURLToPath(new URL('../lenses', import.meta.url))

// 画像清单只能引用本画像目录中的普通文件，链接也需要检查实际落点。
function readAsset(dir, name, extension, budget) {
  const f = realpathSync(path.resolve(dir, name))
  const rel = path.relative(dir, f)
  if (path.isAbsolute(rel) || rel.startsWith('..' + path.sep) ||
      !f.endsWith(extension)) throw new Error()
  const stat = statSync(f)
  if (!stat.isFile() || stat.size > budget.remaining) throw new Error()
  budget.remaining -= stat.size
  return readFileSync(f, 'utf8')
}

/** 未自带画像的摘要库可以搭配内置画像。自带画像有误时不能悄悄换库。 */
export function loadLensesAsset(baseDir = '', maxBytes = Infinity) {
  const root = cardsRoot(baseDir)
  const candidates = root ? [path.join(root, 'lenses'), path.join(root, '..', 'lenses')] : []
  const selected = candidates.find(c => existsSync(c)) || BUNDLED_LENSES
  try {
    const dir = realpathSync(selected)
    if (dir !== path.join(realpathSync(path.dirname(selected)), 'lenses')) throw new Error()
    const budget = { remaining: maxBytes }
    const manifest = JSON.parse(readAsset(dir, 'manifest.json', '.json', budget))
    if (!Array.isArray(manifest.lenses) || !manifest.lenses.length ||
        (manifest.schema != null && manifest.schema !== 'lenses-manifest/1') ||
        (manifest.count != null && manifest.count !== manifest.lenses.length)) throw new Error()
    const auxBank = existsSync(path.join(dir, 'auxiliary_bank.json'))
      ? JSON.parse(readAsset(dir, 'auxiliary_bank.json', '.json', budget)).banks : {}
    if (!auxBank || typeof auxBank !== 'object' || Array.isArray(auxBank)) throw new Error()
    const texts = Object.create(null)
    for (const item of manifest.lenses) {
      const rel = item.lens_file || item.file
      if (typeof item.pid !== "string" || !item.pid.trim() || Object.hasOwn(texts, item.pid) ||
          (item.hooks != null && !Array.isArray(item.hooks)) ||
          typeof rel !== 'string' || path.isAbsolute(rel)) throw new Error()
      const text = readAsset(dir, path.join('..', rel), '.md', budget)
      if (!text.trim()) throw new Error()
      texts[item.pid] = text
    }
    return { dir, manifest, auxBank, texts }
  } catch {
    throw new SparkDigestError('请检查画像清单、正文文件和辅助材料。', 'invalid_lenses')
  }
}

export const CANONICAL_OPS = new Set([
  'extract_invariant',
  'reduce',
  'check_boundary',
  'reframe',
  'trace_mechanism',
  'test_experiment',
  'scale_analysis',
  'measure_information',
])

export const OP_CANONICAL_MAP = Object.freeze({
  VETO_ROUTE: 'check_boundary',
  BOUNDARY: 'check_boundary',
  LIMIT_CHECK: 'check_boundary',
  TEST_DESIGN: 'test_experiment',
  REPLICATE: 'test_experiment',
  ERROR_AUDIT: 'test_experiment',
  PRECEDENT: 'trace_mechanism',
  CONSTRUCTION: 'trace_mechanism',
  PRIORITY: 'reduce',
  COST_AUDIT: 'reduce',
  COUNT_TERMS: 'measure_information',
  PREMISE_AUDIT: 'extract_invariant',
  DEFINE: 'extract_invariant',
  REFRAME: 'reframe',
  ANALOGY: 'reframe',
  SCALE_ESTIMATE: 'scale_analysis',
})

export function normalizeOp(rawOp) {
  const raw = String(rawOp || '').trim()
  if (!raw) return ''
  const upper = raw.toUpperCase()
  if (OP_CANONICAL_MAP[upper]) return OP_CANONICAL_MAP[upper]
  const lower = raw.toLowerCase()
  return CANONICAL_OPS.has(lower) ? lower : ''
}

function normalizeOpCounts(rawCounts = {}) {
  const out = {}
  for (const [k, v] of Object.entries(rawCounts || {})) {
    const norm = normalizeOp(k)
    const n = Number(v || 0)
    if (norm && Number.isFinite(n) && n > 0) {
      out[norm] = (out[norm] || 0) + n
    }
  }
  return out
}

function tokenizeKillText(raw) {
  return briefTokens(String(raw || ''))
}

function buildOpCountsFromEntries(entries = []) {
  const counts = {}
  for (const e of entries) {
    const norm = normalizeOp(e && e.op)
    if (norm) counts[norm] = (counts[norm] || 0) + 1
  }
  return counts
}

function buildKillsFromEntries(entries = []) {
  const set = new Set()
  for (const e of entries) {
    if (!e) continue
    if (Array.isArray(e.kills)) {
      for (const k of e.kills) {
        for (const t of tokenizeKillText(k)) set.add(t)
      }
    } else if (typeof e.kills === 'string' && e.kills.trim()) {
      for (const t of tokenizeKillText(e.kills)) set.add(t)
    }
    if (typeof e.fails_when === 'string' && e.fails_when.trim()) {
      for (const t of tokenizeKillText(e.fails_when)) set.add(t)
    }
  }
  return [...set]
}

function buildKillsFromAuxAndLens(auxBank, lensText = '') {
  const set = new Set()
  if (auxBank && typeof auxBank === 'object') {
    for (const op of (auxBank.bottleneckOperators || [])) {
      if (op && op.failsWhen) for (const t of tokenizeKillText(op.failsWhen)) set.add(t)
    }
    for (const v of (auxBank.postDraftVetoes || [])) {
      if (v && v.mustNotFire) for (const t of tokenizeKillText(v.mustNotFire)) set.add(t)
    }
  }
  if (set.size === 0 && lensText) {
    const m = String(lensText).match(/##\s*大师的诚实自省与认知盲区[\s\S]*?(?=\n##\s|$)/)
    if (m) for (const t of tokenizeKillText(m[0])) set.add(t)
  }
  return [...set]
}

/**
 * 统一候选池构造：融合符合条件的科学家卡（含可选 index.json 全量条目）与 65 份去标签五维棱镜（41 西方 + 24 东方）。
 */
export function loadPool(digest, opts = {}) {
  const cards = (digest && digest.cards) || []
  const lenses = opts.lenses !== undefined ? opts.lenses : loadLensesAsset(opts.baseDir || '')
  const indexByPid = new Map()
  if (opts.index && Array.isArray(opts.index.entries)) {
    for (const e of opts.index.entries) {
      const pid = e && (e.pid || e.portrait_id)
      if (!pid) continue
      if (!indexByPid.has(pid)) indexByPid.set(pid, [])
      indexByPid.get(pid).push(e)
    }
  }

  const byPid = new Map()
  for (const c of cards) {
    if (!c || !c.pid || c.excluded) continue
    const fam = familyOf(c.pid)
    if (fam !== 'sci' && fam !== 'anc') continue
    const fullEntries = indexByPid.get(c.pid) || c.entries || []
    const region = inferRegion(c)
    const opCounts = buildOpCountsFromEntries(fullEntries)
    const killsTerms = buildKillsFromEntries(fullEntries)
    const domain = String(c.group || fam || 'general')
    const label4 = `${region === 'cn' ? '中国' : '西方'}·${domain}·${c.tier || 'B'}·${Object.keys(opCounts)[0] || '综合视角'}`
    byPid.set(c.pid, {
      pid: c.pid,
      person: c.person || c.pid,
      tier: c.tier || 'B',
      source_layer: 'card',
      region,
      domain,
      label_4part: label4,
      hooks: c.hooks || [],
      op_counts: opCounts,
      kills_terms: killsTerms,
      anchor: c.anchor || '',
      anchor_note: c.anchor_note || '',
      reconstructed: !!c.reconstructed,
      entries: fullEntries,
      lens_text: '',
      aux_bank: null,
      card: c,
    })
  }

  if (lenses && lenses.manifest && Array.isArray(lenses.manifest.lenses)) {
    for (const l of lenses.manifest.lenses) {
      const existing = byPid.get(l.pid)
      const lensText = (lenses.texts && lenses.texts[l.pid]) || ''
      const aux = (lenses.auxBank && lenses.auxBank[l.pid]) || null
      const lensOps = normalizeOpCounts(l.op_counts || {})
      const lensKills = [
        ...(Array.isArray(l.kills_terms) ? l.kills_terms.flatMap(tokenizeKillText) : []),
        // Explicit selection terms keep edits to optional help independent of casting.
        ...(Array.isArray(l.assist_terms) ? l.assist_terms : buildKillsFromAuxAndLens(aux, lensText)),
      ]
      if (existing) {
        existing.source_layer = 'hybrid'
        existing.region = l.region || existing.region
        existing.domain = l.domain || existing.domain
        existing.label_4part = l.label_4part || existing.label_4part
        existing.lens_text = lensText
        existing.aux_bank = aux
        const mergedOps = { ...existing.op_counts }
        for (const [k, v] of Object.entries(lensOps)) {
          mergedOps[k] = (mergedOps[k] || 0) + v
        }
        existing.op_counts = mergedOps
        existing.kills_terms = [...new Set([...existing.kills_terms, ...lensKills])]
      } else {
        byPid.set(l.pid, {
          pid: l.pid,
          person: l.pid,
          tier: 'A',
          source_layer: 'lens_5d',
          region: l.region || 'west',
          domain: l.domain || 'science',
          label_4part: l.label_4part || `${l.region || 'west'}·${l.domain || 'science'}·五维棱镜`,
          hooks: l.hooks || [],
          op_counts: lensOps,
          kills_terms: [...new Set(lensKills)],
          anchor: l.lens_file || l.file || '',
          anchor_note: '五维去标签方法论棱镜',
          reconstructed: false,
          entries: [],
          lens_text: lensText,
          aux_bank: aux,
          card: null,
        })
      }
    }
  }
  return [...byPid.values()]
}

/** 计算两位候选人在算子分布、雷区集合与地域/领域上的正交距离（[0, 1]，越大越正交）。 */
export function orthDistance(a, b) {
  if (!a || !b) return 0
  // 1) 16 类算子余弦距离
  const opsA = a.op_counts || {}
  const opsB = b.op_counts || {}
  const keys = new Set([...Object.keys(opsA), ...Object.keys(opsB)])
  let dot = 0, na = 0, nb = 0
  for (const k of keys) {
    const va = Number(opsA[k] || 0)
    const vb = Number(opsB[k] || 0)
    dot += va * vb
    na += va * va
    nb += vb * vb
  }
  const opDist = (na > 0 && nb > 0) ? (1 - dot / (Math.sqrt(na) * Math.sqrt(nb))) : 0.5

  // 2) kills_terms Jaccard 距离
  const ka = new Set(a.kills_terms || [])
  const kb = new Set(b.kills_terms || [])
  let inter = 0
  for (const x of ka) if (kb.has(x)) inter += 1
  const union = ka.size + kb.size - inter
  const killsDist = union > 0 ? (1 - inter / union) : 0.5

  // 3) 地域与领域差异
  const regionDiff = a.region !== b.region ? 1 : 0
  const domainDiff = a.domain !== b.domain ? 1 : 0

  return 0.45 * opDist + 0.25 * killsDist + 0.15 * regionDiff + 0.15 * domainDiff
}

/**
 * 正交抽样 + 配额（orthogonal_with_quota）：
 * - 确定性（同 brief+seed 同结果）；
 * - count≥2 时保证至少 1 位 cn + 1 位 west；
 * - 池中存在 hybrid/lens_5d 时，保证至少 1 席为完整五维棱镜；
 * - 后续席位贪心最大化与已选席位的平均正交距离。
 */
const DEADLOCK_SIGNALS = [
  { id: 'paradigm', re: /悖论|佯谬|范式|本质|反直觉|公设|统一|前提|坐标系|重构|起源|基底|同时性|paradox|paradigm|axiom|premise|foundation|contradiction/i, ops: ['reframe', 'extract_invariant', 'reduce'] },
  { id: 'anomaly', re: /异常|反常|残差|毛刺|噪声|伪影|假峰|漂移|信号|anomal|residual|outlier|artifact|drift/i, ops: ['trace_mechanism', 'reframe', 'test_experiment'] },
  { id: 'scale', re: /尺度|相变|涌现|临界|有限尺寸|重整化|跨尺度|发散|塌缩|scale|phase transition|critical|emergen|renormaliz|collapse/i, ops: ['scale_analysis', 'extract_invariant', 'reduce'] },
  { id: 'symmetry', re: /对称|不变|守恒|群|拓扑|同构|对偶|规范|流形|同调|谱隙|symmetry|invariant|conser|topolog|manifold|homolog|duality|gauge/i, ops: ['extract_invariant', 'reframe', 'reduce'] },
  { id: 'mechanism', re: /机制|因果|动力学|演化|适应|路径|博弈|均衡|mechanism|causal|dynamic|evolution|equilibrium|game/i, ops: ['trace_mechanism', 'reframe', 'test_experiment'] },
  { id: 'compute', re: /算法|计算|状态机|复杂|收敛|编码|信息|熵|信道|冗余|algorithm|comput|entropy|information|channel|redundan|complexity/i, ops: ['measure_information', 'reduce', 'extract_invariant'] },
  { id: 'falsify', re: /验证|证伪|判据|实验|对照|基线|边界|失效|校准|偏差|falsif|experiment|calibrat|bias|boundary|control/i, ops: ['test_experiment', 'check_boundary', 'trace_mechanism'] },
]

export function matchEpistemicSignals(brief) {
  const s = String(brief || '')
  return DEADLOCK_SIGNALS.filter(sig => sig.re.test(s))
}

function deadlockFitScore(item, brief, signals) {
  const toks = briefTokens(brief)
  const hay = [
    ...(item.hooks || []),
    ...(item.kills_terms || []),
    item.domain || '',
    item.label_4part || '',
  ].join(' ')
  let hitCount = 0
  for (const t of toks) if (hay.includes(t)) hitCount += 1
  const lexScore = Math.min(2.0, hitCount * 0.5)
  const ops = item.op_counts || {}
  let opScore = 0
  for (const sig of signals) {
    for (const op of sig.ops) {
      if (!CANONICAL_OPS.has(op)) continue
      const w = Number(ops[op] || 0)
      if (w > 0) opScore += Math.min(3, w) * 1.8
    }
  }
  opScore = Math.min(8.0, opScore)
  return lexScore + opScore
}

/**
 * 确定性种子加权 Top-K 温度采样：
 * - 同 brief + 同 seed 100% 确定性可复现；
 * - 不同 seed 在高正交 Top-K 邻域内按 Softmax 概率探索，彻底消除离散贪心吸引子塌缩。
 */
function deterministicUnitFloat(brief, salt, seed) {
  const hex = rankKey(brief, salt, seed).slice(0, 8)
  return parseInt(hex, 16) / 0x100000000
}

function pickSeededTopK(scoredList, brief, salt, seed, opts = {}) {
  if (!scoredList.length) return null
  if (scoredList.length === 1) return scoredList[0].item
  const topK = Math.max(1, Math.min(scoredList.length, opts.topK ?? 6))
  const maxDrop = opts.maxDrop ?? 0.14
  const tau = opts.tau ?? 0.06
  const bestScore = scoredList[0].score
  const window = scoredList.slice(0, topK).filter(x => (bestScore - x.score) <= maxDrop)
  if (window.length <= 1) return scoredList[0].item
  // Relative weight inside an existing shortlist. Manually chosen seats bypass it.
  const weights = window.map(x => Math.exp((x.score - bestScore) / tau) *
    (x.item.card?.auto_priority === 'secondary' ? 0.5 : 1))
  const total = weights.reduce((a, b) => a + b, 0)
  let r = deterministicUnitFloat(brief, `@topk:${salt}`, seed) * total
  for (let i = 0; i < window.length; i += 1) {
    r -= weights[i]
    if (r <= 0) return window[i].item
  }
  return window[window.length - 1].item
}

/**
 * Module 2 按需辅助算子（第一幕不向各席注入辅助条目，卡住或复查初稿时可调取）。
 * 增加 fail-loud 参数校验：若误传 options 对象替代候选池条目，或传入非法 phase，显式报错而非静默返空。
 */
export function assistTroupe(item, phase = 'bottleneck', opts = {}) {
  const visibility = opts.visibility || 'hidden'
  if (phase !== undefined && phase !== null && !['bottleneck', 'review'].includes(String(phase))) {
    return {
      schema: 'troupe-assist/1',
      ok: false,
      code: 'invalid_phase',
      available: false,
      pid_hidden: visibility === 'hidden',
      items: [],
      error: `assistTroupe phase 非法：${String(phase)}（仅支持 'bottleneck' 或 'review'）`,
    }
  }
  const ph = phase === 'review' ? 'review' : 'bottleneck'
  if (!item || typeof item !== 'object' || (!item.pid && !item.source_layer && !item.aux_bank && ('phase' in item || 'seatPids' in item || 'baseDir' in item))) {
    return {
      schema: 'troupe-assist/1',
      ok: false,
      code: 'invalid_item_arg',
      phase: ph,
      available: false,
      pid_hidden: visibility === 'hidden',
      items: [],
      error: 'assistTroupe(item, phase, opts) 第一个参数必须是候选池条目对象（含 pid/aux_bank），而非 options 对象。',
    }
  }
  const bank = item.aux_bank && typeof item.aux_bank === 'object' ? item.aux_bank : null
  if (!bank) {
    return {
      schema: 'troupe-assist/1',
      phase: ph,
      available: false,
      pid_hidden: visibility === 'hidden',
      items: [],
      note: '该视角无独立 Module 2 辅助算子库，请沿其既有失效边界继续推进。',
    }
  }
  const rawItems = ph === 'review'
    ? [...(bank.postDraftVetoes || [])]
    : [...(bank.bottleneckOperators || [])]
  const slotTag = opts.slot ? `slot${opts.slot}` : 'slot'
  const items = visibility === 'hidden'
    ? rawItems.map((it, i) => {
        if (it && typeof it === 'object') {
          const clone = { ...it }
          if ('id' in clone) clone.id = `${ph === 'review' ? 'VETO' : 'OP'}.${slotTag}.${i + 1}`
          return clone
        }
        return it
      })
    : rawItems
  const out = {
    schema: 'troupe-assist/1',
    phase: ph,
    available: items.length > 0,
    pid_hidden: visibility === 'hidden',
    count: items.length,
    items,
  }
  if (visibility !== 'hidden') out.pid = item.pid
  return out
}

export function selectOrthogonalEnsemble(pool, brief, seed = 0, opts = {}) {
  const count = clampInt(opts.count ?? opts.hostCount ?? (Number.isFinite(Number(opts.seats)) ? opts.seats : undefined), 1, 8, 3)
  const available = [...(pool || [])]
  if (!available.length) return []
  const signals = matchEpistemicSignals(brief)

  // 分层优先路由：默认 '5d_first'，当 5D 透镜池足以覆盖全部席位时优先在 65 份 5D 池中正交抽样，
  // 保证 100% 席位具备五维方法论深度与 Module 2 辅助算子；传 poolStrategy:'mixed' 可回退全池混抽。
  const lensesPool = available.filter(x => x.source_layer === 'hybrid' || x.source_layer === 'lens_5d')
  const use5dTier = opts.poolStrategy !== 'mixed' && lensesPool.length >= count
  const activePool = use5dTier ? lensesPool : available

  const selected = []
  const used = new Set()
  const pickOne = (candidates, salt) => {
    if (!candidates.length) return null
    const scored = candidates.map(item => {
      if (selected.length === 0) {
        const fit = Math.min(1, deadlockFitScore(item, brief, signals) / 10)
        return { item, score: fit }
      }
      const d = selected.reduce((s, x) => s + orthDistance(item, x), 0) / selected.length
      const fit = Math.min(1, deadlockFitScore(item, brief, signals) / 10)
      return { item, score: 0.78 * d + 0.22 * fit }
    }).sort((a, b) => {
      if (Math.abs(b.score - a.score) > 1e-6) return b.score - a.score
      const ka = rankKey(brief, `@orth:${salt}:` + a.item.pid, seed)
      const kb = rankKey(brief, `@orth:${salt}:` + b.item.pid, seed)
      return ka < kb ? 1 : ka > kb ? -1 : 0
    })
    const best = pickSeededTopK(scored, brief, `orth:${salt}`, seed, {
      topK: selected.length === 0 ? 10 : 8,
      maxDrop: selected.length === 0 ? 0.25 : 0.14,
      tau: selected.length === 0 ? 0.10 : 0.06,
    })
    used.add(best.pid)
    selected.push(best)
    return best
  }

  // 第一席：从完整五维棱镜（hybrid / lens_5d）中按 seed 确定性温度抽样
  pickOne(lensesPool.length ? lensesPool : activePool, '0')

  // 配额补齐：count ≥ 2 时确保中西各至少 1 位
  if (count >= 2 && selected.length < count) {
    const needRegion = selected[0].region === 'cn' ? 'west' : 'cn'
    const regionCands = activePool.filter(x => !used.has(x.pid) && x.region === needRegion)
    if (regionCands.length) pickOne(regionCands, 'quota-' + needRegion)
  }

  // 其余席位：在活动池中做 Top-K 正交温度补齐
  while (selected.length < count) {
    const rem = activePool.filter(x => !used.has(x.pid))
    if (!rem.length) break
    const lensCount = selected.filter(x => x.source_layer === 'hybrid' || x.source_layer === 'lens_5d').length
    const remLenses = rem.filter(x => x.source_layer === 'hybrid' || x.source_layer === 'lens_5d')
    if (!use5dTier && count >= 4 && lensCount < 2 && remLenses.length) {
      pickOne(remLenses, 'lens-' + selected.length)
    } else {
      pickOne(rem, 'step-' + selected.length)
    }
  }
  return selected
}

/**
 * 独立外部审视者（+1）：在剩余 5D 候选中按平均正交距离 + 死结匹配度做确定性 Top-K 温度抽样。
 */
const CRITIC_LAYER_WEIGHT = Object.freeze({
  hybrid: 0.14,
  lens_5d: 0.12,
  card: 0.0,
})

export function selectIndependentCritic(pool, selectedPids = [], brief = '', seed = 0, opts = {}) {
  const chosenSet = new Set(selectedPids)
  const selected = (pool || []).filter(x => chosenSet.has(x.pid))
  const allCands = (pool || []).filter(x => !chosenSet.has(x.pid))
  if (!allCands.length) return null
  const lensCands = allCands.filter(x => x.source_layer === 'hybrid' || x.source_layer === 'lens_5d')
  const cands = (opts.poolStrategy !== 'mixed' && lensCands.length > 0) ? lensCands : allCands
  const signals = matchEpistemicSignals(brief)
  const scoreOf = (x) => {
    const d = selected.length ? selected.reduce((s, y) => s + orthDistance(x, y), 0) / selected.length : 0.5
    const fit = Math.min(1, deadlockFitScore(x, brief, signals) / 10)
    const w = CRITIC_LAYER_WEIGHT[x.source_layer] ?? 0
    const ops = x.op_counts || {}
    const totalOps = Math.max(1, Object.values(ops).reduce((s, v) => s + Number(v || 0), 0))
    const coldPrecision = Math.min(1, (Number(ops.check_boundary || 0) + Number(ops.test_experiment || 0) + Number(ops.extract_invariant || 0)) / totalOps)
    const frontierExpansion = Math.min(1, (Number(ops.reframe || 0) + Number(ops.scale_analysis || 0) + Number(ops.trace_mechanism || 0)) / totalOps)
    return 0.56 * d + 0.20 * fit + 0.08 * coldPrecision + 0.08 * frontierExpansion + w
  }
  const scored = cands.map(item => ({ item, score: scoreOf(item) })).sort((a, b) => {
    if (Math.abs(b.score - a.score) > 1e-6) return b.score - a.score
    const ka = rankKey(brief, '@critic:' + a.item.pid, seed)
    const kb = rankKey(brief, '@critic:' + b.item.pid, seed)
    return ka < kb ? 1 : ka > kb ? -1 : 0
  })
  return pickSeededTopK(scored, brief, 'critic', seed, { topK: 6, maxDrop: 0.10, tau: 0.05 })
}

export const LOSSLESS_EXPRESSION_RULE = '表达遵循无损信噪比原则：保留干实活的精准科学术语（不必强行翻译成别扭大白话，首次出现点明操作或物理对应即可），只消灭删掉不丢信息却分散注意力的装饰性黑话、舞台套词与文言腔（凡古典思路一律译成日常现代汉语），严禁跨领域修辞硬嫁接，不提历史人物姓名。'

export const BASE_LEDGER_LOCK_ACT1 = [
  '【内部底账自检（仅在草稿层快核，不挤占终稿高阶洞见篇幅）】',
  '1. 关键守恒律、微分算符、边界条件、量纲与特征时间/空间数量级须在内部先算平。',
  '2. 鼓励有启发性的跨领域结构类比与高阶机制破缺，但最终主张须落回目标系统的可观测量与可证伪阈值。',
].join('\n')

export const BASE_LEDGER_LOCK_ACT2 = [
  '【内部底账审视】',
  '1. 优先核查前序视角的核心方程是否漏项、量纲是否自洽、关键特征尺度/数量级是否算穿。',
  '2. 若发现基础守恒或量纲未闭合，触发 CLOSURE_SWAP_REQUIRED 换入闭合补验席位算平底账；若存在实质坐标系冲突或新火种，触发 CHALK_RETURN_REQUIRED。',
].join('\n')

/** 画像正文提取：仅剥离文件头与重复使用准则行，完整保留科学家具体经历、原话与执念原型。 */
export function stripLensHeader(lensText = '') {
  return String(lensText || '')
    .trim()
    .replace(/^#\s*去标签五维科学思维透镜\s*\n+/, '')
    .replace(/^使用准则：[^\n]*\n+/, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/** 运行时透镜提纯：剥离残留纪年、演讲/卷章引用子句。 */
export function purifyLens(lensText = '') {
  return String(lensText || '')
    .trim()
    .replace(/^#\s*去标签五维科学思维透镜\s*\n+/, '')
    .replace(/^使用准则：[^\n]*\n+/, '')
    .replace(/(?:1[5-9]\d{2}|20[0-2]\d)年(?:间|前后|初|末|底)?/g, '')
    .replace(/《[^》]{2,28}》/g, '')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function truncateAtSentence(text, maxLen) {
  const s = String(text || '').trim()
  if (s.length <= maxLen) return s
  const slice = s.slice(0, maxLen)
  const lastEnd = Math.max(slice.lastIndexOf('。'), slice.lastIndexOf('！'), slice.lastIndexOf('？'))
  if (lastEnd >= Math.floor(maxLen * 0.55)) return slice.slice(0, lastEnd + 1)
  return slice
}

export function compressLens(lensText, maxPerSection = 300) {
  const clean = purifyLens(lensText)
  const sections = clean.split(/(?=^##\s+)/m).map(s => s.trim()).filter(Boolean)
  if (sections.length <= 1) return truncateAtSentence(clean, 1600)
  return sections.map(sec => {
    const lines = sec.split('\n')
    const head = lines[0]
    const body = lines.slice(1).join('\n').trim()
    if (body.length <= maxPerSection) return `${head}\n${body}`
    let acc = ''
    for (const para of body.split(/\n\n+/)) {
      const p = para.trim()
      if (!p) continue
      if (acc.length + p.length + 2 <= maxPerSection || acc.length < 140) {
        acc += (acc ? '\n\n' : '') + p
      } else {
        break
      }
    }
    return `${head}\n${truncateAtSentence(acc, maxPerSection + 80)}`
  }).join('\n\n')
}

/** 双相门控补验选席：当二幕发现基础守恒/量纲缺口时，定向换入 1 名未出场的高 coldPrecision 席位。 */
export function selectClosureSeat(pool = [], excludePids = [], brief = '', seed = 0, opts = {}) {
  const excluded = new Set((excludePids || []).map(String))
  const candidates = (pool || []).filter(x => x && !excluded.has(String(x.pid)))
  if (!candidates.length) return null
  const preferred = candidates.filter(x => x.source_layer === 'hybrid' || x.source_layer === 'lens_5d')
  const working = preferred.length ? preferred : candidates
  const signals = matchEpistemicSignals(brief)
  const selectedItems = (pool || []).filter(x => x && excluded.has(String(x.pid)))
  const scored = working.map(x => {
    const ops = x.op_counts || {}
    const coldPrecision = Math.min(1, (
      Number(ops.check_boundary || 0) +
      Number(ops.test_experiment || 0) +
      Number(ops.extract_invariant || 0)
    ) / 6)
    const fit = Math.min(1, deadlockFitScore(x, brief, signals) / 10)
    const d = selectedItems.length
      ? selectedItems.reduce((acc, s) => acc + orthDistance(x, s), 0) / selectedItems.length
      : 0.5
    const score = 0.55 * coldPrecision + 0.25 * fit + 0.20 * d
    return { item: x, score }
  }).sort((a, b) => (b.score - a.score) || rankKey(brief, a.item.pid, seed).localeCompare(rankKey(brief, b.item.pid, seed)))
  return pickSeededTopK(scored, brief, 'closure_swap', seed, opts)
}

function renderSeatContext(item, idx, brief, seed, visibility = 'hidden', opts = {}) {
  const isHidden = visibility === 'hidden'
  const roleTitle = isHidden
    ? `思维视角 ${idx}`
    : visibility === 'labeled'
      ? `思维视角 ${idx}｜${item.label_4part}`
      : `思维视角 ${idx}｜${shortName(item.person, item.pid)}（${item.label_4part}）`

  const lines = [`## ${roleTitle}`]
  if (!isHidden) {
    lines.push(`- 层级：${item.source_layer} · 地域：${item.region} · 领域：${item.domain}`)
  }
  if (item.lens_text) {
    const density = opts.lensDensity || 'full'
    if (density !== 'none') {
      const cleanLens = density === 'distilled'
        ? compressLens(item.lens_text, 420)
        : stripLensHeader(item.lens_text)
      lines.push(cleanLens)
    }
  }
  if (opts.includeLedgerLock !== false) {
    lines.push('', BASE_LEDGER_LOCK_ACT1)
  }
  // Module 2（auxiliary_bank）在第一幕不加载，仅通过 action='assist' 按需调用。
  if (!item.lens_text && Array.isArray(item.hooks) && item.hooks.length) {
    lines.push('### 典型切入发问')
    for (const h of item.hooks.slice(0, 4)) lines.push(`- ${String(h).trim()}`)
  }
  // 有完整画像时直接使用画像正文。
  // 其余席位使用卡片中的做法与边界条目。
  if (!item.lens_text) {
    const sparks = selectEntries(item, brief, seed, 4)
    if (sparks.length) {
      lines.push('### 思维抓手与边界提醒')
      for (const e of sparks) {
        lines.push(`- [${LAYER_NAMES[e.layer] || e.layer}] ${String(e.text || e.judgment || e.act || e.action || '').trim()}`)
        if (e.trigger) lines.push(`  - 常见情境：${String(e.trigger).slice(0, 140)}`)
        if (e.fails_when) lines.push(`  - 易翻车边界：${String(e.fails_when).slice(0, 160)}`)
        if (!isHidden && e.quote) lines.push(`  - 资料摘录："${String(e.quote).trim()}"`)
      }
    }
  }
  return { roleTitle, body: lines.join('\n') }
}

/** 渲染第二幕（+1 独立外部审视者）提示词：默认去标签，严禁历史人名泄露。 */
export function renderAct2(rawCritic, act1Outputs = [], brief = '', opts = {}) {
  let critic = rawCritic
  if (critic && !critic.lens_text && critic.pid) {
    const pList = Array.isArray(opts.pool) && opts.pool.length ? opts.pool : loadPool()
    critic = pList.find(x => String(x.pid) === String(critic.pid)) || critic
  }
  const visibility = opts.visibility || 'hidden'
  const criticSlot = opts.slot ?? (act1Outputs.length + 1)
  const label = visibility === 'hidden'
    ? `独立视角 ${criticSlot}`
    : visibility === 'labeled'
      ? `独立视角 ${criticSlot}｜${critic.label_4part}`
      : `独立视角 ${criticSlot}｜${shortName(critic.person, critic.pid)}`
  const ctx = renderSeatContext(critic, criticSlot, brief, opts.seed || 0, visibility, { lensDensity: opts.lensDensity, includeLedgerLock: false })
  const criticBody = ctx.body.replace(/^##\s+[^\n]+/, `## ${label}`)
  const lines = [
    criticBody,
    '',
    `当前问题：${String(brief || '').trim()}`,
    '',
    '### 前面几位的独立视角',
    ...(act1Outputs || []).map((o, i) => `#### 思维视角 ${i + 1}\n${typeof o === 'string' ? o : JSON.stringify(o)}`),
    '',
    BASE_LEDGER_LOCK_ACT2,
    '',
    `现在轮到你以冷峻的外部实证视角与跨界探索视角双轨推进（不写空洞免责清单，也不为了唱反调而唱反调）：一轨直击上面几位共同默认却未经检验的底层隐含前提、测量盲区或尺度错位，把被扫掉的关键反常拉回中央，凝练出更简洁的统一原理与“一击分胜负”的极简判别对照；另一轨捡起前序最有潜力的活火种或副产物，顺势再往前推 2–3 步，给出让人眼前一亮的新图景、大胆猜想或尚未被问出的真问题。若前序分歧已能在同一统一图景下自然收束，请紧接着用约 120–150 字把修正项代回原模型完成闭环回扣；若基础守恒或量纲未闭合，触发 CLOSURE_SWAP_REQUIRED 换入高冷精补验席位；若存在实质坐标系冲突或全新火种值得独立重推，触发 CHALK_RETURN_REQUIRED 交给真隔离第三幕。${LOSSLESS_EXPRESSION_RULE}`,
    '【仅供后端状态机解析的末尾单行标记，展示给用户前由 stripAct2VerdictLine 自动剥离；收束输出 CONVERGED_AT_N_PLUS_1，底账未闭合输出 CLOSURE_SWAP_REQUIRED，实质冲突/新火种输出 CHALK_RETURN_REQUIRED】：',
    '`【粉笔回传判定】: CONVERGED_AT_N_PLUS_1` 或 `CLOSURE_SWAP_REQUIRED | 结构依据: <未闭合守恒/量纲项>` 或 `CHALK_RETURN_REQUIRED | 回传目标: 思维视角 X | 结构依据: <一句话说明为何仍需独立重推>`',
  ]
  const out = { role_label: label, prompt: lines.join('\n'), pid_hidden: visibility === 'hidden', visibility }
  if (visibility !== 'hidden') out.pid = critic.pid
  return out
}

const SESSION_SECRET = randomBytes(32)
const SESSION_STORE = new Map()
const SESSION_MAX_ENTRIES = 512
const SESSION_TOKEN_RE = /^tok1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]{16}$/

/** 签发不透明 session_token（零明文 pid 泄露，进程内 Map 锁死原班席位与审视者）。 */
export function issueSessionToken(state = {}) {
  const frozen = {
    seat_pids: Array.isArray(state.seat_pids) ? state.seat_pids.map(String) : [],
    critic_pid: state.critic_pid ? String(state.critic_pid) : null,
    mode: String(state.mode || 'orthogonal_with_quota'),
    visibility: String(state.visibility || 'hidden'),
    seed: Number.isFinite(Number(state.seed)) ? Math.trunc(Number(state.seed)) : 0,
    count: Number.isFinite(Number(state.count)) ? Math.trunc(Number(state.count)) : 3,
  }
  // 相同题面和名单也可能对应两次独立探索，补验时不可串席。
  const id = randomBytes(12).toString('base64url')
  const mac = createHmac('sha256', SESSION_SECRET).update('tok1:' + id).digest('base64url').slice(0, 16)
  const token = `tok1.${id}.${mac}`
  if (!SESSION_STORE.has(id) && SESSION_STORE.size >= SESSION_MAX_ENTRIES) {
    const oldest = SESSION_STORE.keys().next().value
    if (oldest !== undefined) SESSION_STORE.delete(oldest)
  }
  Object.freeze(frozen.seat_pids)
  SESSION_STORE.set(id, Object.freeze(frozen))
  return token
}

/** 校验并还原 session_token，验签失败或过期立即显式拒止。 */
export function resolveSessionToken(token) {
  const raw = String(token || '').trim()
  if (!SESSION_TOKEN_RE.test(raw)) {
    return { ok: false, code: 'invalid_session_token', error: 'session_token 格式或签名无效' }
  }
  const [, id, mac] = raw.split('.')
  const expected = createHmac('sha256', SESSION_SECRET).update('tok1:' + id).digest('base64url').slice(0, 16)
  const a = Buffer.from(mac, 'utf8')
  const b = Buffer.from(expected, 'utf8')
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false, code: 'invalid_session_token', error: 'session_token 签名校验失败' }
  }
  if (!SESSION_STORE.has(id)) {
    return { ok: false, code: 'expired_session_token', error: 'session_token 已过期或不属于当前进程会话' }
  }
  return { ok: true, state: SESSION_STORE.get(id) }
}

// 解析两行判定。若末行另有换席字段，后者取代原值，不能当成补验依据。
function legacyVerdict(text) {
  if (!/^VERDICT:[ \t]*(?:PASS|REWORK)[ \t]*\r?\n/i.test(text)) return null
  const rows = text.split(/\r?\n/)
  let i = 1
  let swap = false
  for (; i < rows.length; i++) {
    const flag = /^CLOSURE_SWAP_REQUIRED:[ \t]*(YES|NO|TRUE|FALSE|1|0|是|否)[ \t]*$/i.exec(rows[i])
    if (!flag) break
    swap = /^(?:YES|TRUE|1|是)$/i.test(flag[1])
  }
  const tail = (rows[i] || '').trim()
  if (i + 1 < rows.length || (i === 1 && !/^REASON:/i.test(tail))) return null
  if (/^(?:【粉笔回传判定】|ACT2_VERDICT|VERDICT|CONVERGED_AT_N_PLUS_1|CHALK_RETURN_REQUIRED|CLOSURE_SWAP_REQUIRED)/i.test(tail)) return null
  const reason = tail.replace(/^REASON:\s*/i, '')
  return { body: reason, legacy: true, reason, verdict: swap ? 'CLOSURE_SWAP_REQUIRED' : '' }
}

// Markdown 引文段落允许后续行省略 >。从判词向前找到最近的引文或段落边界。
function continuesQuotedParagraph(body) {
  const rows = body.split(/\r\n?|\n/)
  // body 包含判词前的换行，末元素为空。
  for (let i = rows.length - 2; i >= 0; i--) {
    const row = rows[i]
    const quote = /^ {0,3}(?:(?:[-+*]|\d{1,9}[.)])[ \t]+)*(?:>[\t ]*)+/.exec(row)
    const content = quote ? row.slice(quote[0].length) : row
    if (/^[ \t]*$|^ {0,3}(?:#{1,6}(?:[ \t]|$)|\x60{3,}|~{3,}|(?:[-*_][ \t]*){3,}$)/.test(content)) return false
    if (quote) return true
    if (/^ {0,3}(?:[-+*]|1[.)])[ \t]+/.test(row)) return false
  }
  return false
}

// 只认末尾独占一行的机器标记。解析和对外剥离共用此规则，历史引述留在正文中。
function finalVerdictLine(text) {
  const end = text.trimEnd()
  const legacy = legacyVerdict(end)
  if (legacy) return legacy
  const start = Math.max(end.lastIndexOf('\n'), end.lastIndexOf('\r')) + 1
  const raw = end.slice(start)
  if (/^(?: {4}| *\t)/.test(raw)) return null
  let line = raw.trim().replace(/^(\*\*|__)(.+)\1$/, '$2').trim()
  const prefix = /^(?:【粉笔回传判定】|ACT2_VERDICT)\s*[:：]\s*/i.exec(line)
  if (prefix) line = line.slice(prefix[0].length)
  const match = /^(CONVERGED_AT_N_PLUS_1|CHALK_RETURN_REQUIRED|CLOSURE_SWAP_REQUIRED)\b(.*)$/i.exec(line)
  if (!match) return null

  // 围栏可在普通段落或列表项开头。关闭围栏必须同种且不短于起始围栏。
  const body = end.slice(0, start)
  let fence = ''
  for (const mark of body.matchAll(/^[ \t]*((?:(?:[-+*]|\d{1,9}[.)])[ \t]+)*)(\x60{3,}|~{3,})(.*)$/gm)) {
    if (!fence) fence = mark[2]
    else if (!mark[1] && mark[2].startsWith(fence) && !mark[3].trim()) fence = ''
  }
  if (fence || continuesQuotedParagraph(body)) return null

  const verdict = match[1].toUpperCase()
  let tail = match[2].trim()
  if (verdict === 'CLOSURE_SWAP_REQUIRED') tail = tail.replace(/^[:：]\s*(?:YES|TRUE|1|是)(?=\s*[|｜]|$)/i, '').trim()
  // 只在字段边界分段，依据中的 |x|、数值和历史引述均不参与路由。
  const fields = tail.split(/[|｜]\s*(?=结构依据|回传目标|target_slots|思维视角|视角|席位|slots?|seats?|【粉笔回传判定】|ACT2_VERDICT|CONVERGED_AT_N_PLUS_1|CHALK_RETURN_REQUIRED|CLOSURE_SWAP_REQUIRED)/i)
  let targets = ''
  let reason = ''
  for (const rawField of fields) {
    const field = rawField.trim()
    if (!field) continue
    if (/^(?:【粉笔回传判定】|ACT2_VERDICT|CONVERGED_AT_N_PLUS_1|CHALK_RETURN_REQUIRED|CLOSURE_SWAP_REQUIRED)/i.test(field)) return { conflict: true }
    const rationale = /^结构依据\s*[:：]\s*(.+)$/.exec(field)
    if (rationale && !reason) {
      reason = rationale[1].trim()
      continue
    }
    if (!/^(?:回传目标|target_slots|思维视角|视角|席位|slots?|seats?)/i.test(field)) return null
    if (verdict !== 'CHALK_RETURN_REQUIRED' || targets) return { invalidTargets: true }
    targets = field.replace(/^(?:回传目标|target_slots)\s*[:：]\s*/i, '')
      .replace(/(?:思维视角|视角|席位|slots?|seats?)\s*[:：#＃]?/gi, ' ').trim()
    if (!/^(?:全部|所有|all|\d+(?:[\s,，、/和与&]+\d+)*)$/i.test(targets)) return { invalidTargets: true }
  }
  return { body, verdict, targets, reason }
}

// 空列表沿用默认路由。明确指定席次时整组校验，不能把错误目标降级成全员回传。
function checkedSlots(slots, maxSlot) {
  if (!Array.isArray(slots)) return null
  const unique = new Set()
  for (const slot of slots) {
    if (typeof slot !== 'number' && !(typeof slot === 'string' && /^\d+$/.test(slot.trim()))) return null
    const n = Number(slot)
    if (!Number.isInteger(n) || n < 1 || n > maxSlot) return null
    unique.add(n)
  }
  return [...unique].sort((a, b) => a - b)
}

/** 结构化判定优先。正文冲突只作诊断，不替代本轮判定。 */
export function parseAct2Verdict(act2Critique = '', maxSlot = 8, opts = {}) {
  const text = typeof act2Critique === 'string' ? act2Critique : ''
  const field = typeof act2Critique === 'object' && act2Critique?.verdict
    ? act2Critique : opts?.current_verdict
  const structured = field?.verdict ? field : null
  const line = structured ? null : finalVerdictLine(text)
  const meta = {
    verdict_source: structured ? 'field' : 'heuristic',
    ambiguous_verdict: !structured && /CONVERGED_AT_N_PLUS_1/.test(text)
      && /CHALK_RETURN_REQUIRED|CLOSURE_SWAP_REQUIRED/.test(text),
  }
  const verdict = String(structured?.verdict || line?.verdict || '').trim().toUpperCase()
  if (line?.conflict) {
    return { status: 'unspecified', converged: false, target_slots: [], reason: '', needs_closure_swap: false,
      ...meta, ambiguous_verdict: true, conflicting_fields: true }
  }
  const reason = String(structured?.reason || line?.reason || '').trim()
  if (verdict === 'CONVERGED_AT_N_PLUS_1' || verdict === 'CONVERGED') {
    return { status: 'converged', converged: true, target_slots: [], reason, needs_closure_swap: false, ...meta }
  }
  let slots = structured?.target_slots ?? []
  if (line?.targets) {
    slots = /^(?:全部|所有|all)$/i.test(line.targets)
      ? Array.from({ length: maxSlot }, (_, i) => i + 1)
      : line.targets.match(/\d+/g)
  }
  const target_slots = checkedSlots(slots, maxSlot)
  if (line?.invalidTargets || !target_slots) {
    return { status: 'invalid_target_slots', converged: false, target_slots: [], reason, needs_closure_swap: false, ...meta }
  }
  if (verdict === 'CLOSURE_SWAP_REQUIRED' || verdict === 'CHALK_RETURN_REQUIRED') {
    const swap = verdict === 'CLOSURE_SWAP_REQUIRED' || structured?.needs_closure_swap === true
    return { status: verdict.toLowerCase(), converged: false, target_slots, reason, needs_closure_swap: swap, ...meta }
  }
  return { status: 'unspecified', converged: false, target_slots: [], reason: '', needs_closure_swap: false, ...meta }
}

/** 只移除路由标记。两行式判定已将依据作为正文，不重复添加。 */
export function stripAct2VerdictLine(text = '') {
  const source = String(text || '')
  const line = finalVerdictLine(source)
  if (!line || line.invalidTargets || line.conflict) return source.trim()
  const reason = !line.legacy && line.reason ? '结构依据: ' + line.reason : ''
  return (line.body + reason).trim()
}

/** 渲染第三幕（+N 粉笔退回）独立提示词包：支持自主裁决门控与定向回传。 */
export function renderAct3(seats = [], act2Critique = '', brief = '', opts = {}) {
  const visibility = opts.visibility || 'hidden'
  const seed = opts.seed || 0
  const verdict = parseAct2Verdict(act2Critique, seats.length, opts)
  const slots = checkedSlots(opts.targetSlots ?? [], seats.length)
  const conflict = verdict.conflicting_fields && !slots?.length
  if (conflict || !slots || (!slots.length && verdict.status === 'invalid_target_slots')) {
    const code = conflict ? 'ambiguous_verdict' : 'invalid_target_slots'
    const error = conflict ? '末行含多条判定，请指定本轮唯一判定。' : '回传目标须为 1..' + seats.length + ' 内的整数席次。'
    return { ok: false, code, error, text: error,
      schema: 'troupe-act3/1', converged: false, target_slots: [], packets: [], verdict }
  }
  const explicitSlots = slots.length ? slots : null
  // 行内代码也可能只是举例，不替读者执行，更不能悄悄退给全体。
  if (!explicitSlots && verdict.status === 'unspecified' && typeof act2Critique === 'string') {
    const last = act2Critique.trimEnd().split(/[\r\n]/).pop().trim()
    // 也识别仅把判定词包在反引号中的写法。示例与真实判定无法可靠区分，不自动解包。
    if (/^(?:(?:【粉笔回传判定】|ACT2_VERDICT)\s*[:：]\s*)?\x60+\s*(?:【粉笔回传判定】|ACT2_VERDICT|CONVERGED_AT_N_PLUS_1|CHALK_RETURN_REQUIRED|CLOSURE_SWAP_REQUIRED)/i.test(last)) {
      const error = '请让审视者确认本轮唯一判定，保留审视全文并以不带反引号的纯文本判定行结尾，再重试。Confirm the current decision and resubmit the full review ending in one plain-text verdict line without backticks.'
      return { ok: false, code: 'invalid_verdict_format', error, text: error, schema: 'troupe-act3/1', converged: false, target_slots: [], packets: [], verdict }
    }
  }

  if (verdict.converged && !explicitSlots && opts.force !== true) {
    return {
      schema: 'troupe-act3/1',
      converged: true,
      verdict,
      target_slots: [],
      packets: [],
      text: '第二幕独立审视已裁决 CONVERGED_AT_N_PLUS_1，本轮收敛，无需触发第三幕粉笔回传。',
    }
  }

  const resolvedSlots = explicitSlots
    ? explicitSlots
    : (verdict.target_slots.length
        ? verdict.target_slots
        : (verdict.status === 'closure_swap_required' ? [] : seats.map((_, i) => i + 1)))
  const targetSet = new Set(resolvedSlots)

  let hydratedPoolMap = null
  const hydrateSeat = (item) => {
    if (!item || item.lens_text || !item.pid) return item
    if (!hydratedPoolMap) {
      const pList = Array.isArray(opts.pool) && opts.pool.length ? opts.pool : loadPool()
      hydratedPoolMap = new Map(pList.map(x => [String(x.pid), x]))
    }
    return hydratedPoolMap.get(String(item.pid)) || item
  }

  const packets = seats.map((rawItem, i) => {
    const idx = i + 1
    if (!targetSet.has(idx)) return null
    const item = hydrateSeat(rawItem)
    const ctx = renderSeatContext(item, idx, brief, seed, visibility, { lensDensity: opts.lensDensity })
    const prompt = [
      ctx.body,
      '',
      `当前问题：${String(brief || '').trim()}`,
      '',
      '### 外部视角的质疑与推进',
      String(act2Critique || '').trim(),
      '',
      '请用现代大白话直接正面回应与你视角相关的质疑，不必套用固定小标题：先做盲区溯源（痛快承认哪里漏了、坚持哪里没漏、具体怎么改），辨清核心分歧是真矛盾还是同一结构的对偶投影，给出修正后的核心判断与自然边界；不强行凑共识，不夹带文言套词，不提历史人物姓名。',
    ].join('\n')
    return {
      slot: idx,
      role_label: ctx.roleTitle,
      prompt,
      pid_hidden: visibility === 'hidden',
    }
  }).filter(Boolean)

  let closureSwapped = false
  if (verdict.needs_closure_swap) {
    const excludePids = [
      ...seats.map(s => s && s.pid).filter(Boolean),
      ...(opts.criticPid ? [opts.criticPid] : []),
    ]
    const closureSeat = opts.closureSeat || (Array.isArray(opts.pool) ? selectClosureSeat(opts.pool, excludePids, brief, seed, opts) : null)
    if (!closureSeat && Array.isArray(opts.pool)) {
      const error = '没有可用的独立补验者。请补充候选人或另行复核。'
      return { ok: false, code: 'missing_closure_seat', error, text: error, schema: 'troupe-act3/1', converged: false, target_slots: [], packets: [], verdict }
    }
    if (closureSeat) {
      closureSwapped = true
      opts.onClosureSeat?.(closureSeat)
      const swapSlot = seats.length + 1
      const ctx = renderSeatContext(closureSeat, swapSlot, brief, seed, visibility, { lensDensity: opts.lensDensity })
      const swapPrompt = [
        ctx.body,
        '',
        `当前问题：${String(brief || '').trim()}`,
        '',
        '### 第二幕底账闭合缺口裁决',
        String(act2Critique || '').trim(),
        '',
        '你是双相状态门控定向换入的底层闭合补验席位。你的唯一任务是逐项算平守恒律、量纲、正负号、边界条件与极端极限，清理所有未映射的跨领域硬嫁接修辞，用最小具体算例给出经得起对账的闭合方程与定量判据；未算平处直白标出缺口，绝不修辞掩盖。',
      ].join('\n')
      packets.push({
        slot: swapSlot,
        role_label: `${ctx.roleTitle}（底账闭合补验）`,
        prompt: swapPrompt,
        pid_hidden: visibility === 'hidden',
        is_closure_swap: true,
      })
    }
  }

  return {
    schema: 'troupe-act3/1',
    converged: false,
    closure_swap: closureSwapped,
    verdict,
    target_slots: packets.map(p => p.slot),
    packets,
    text: packets.map(p => p.prompt).join('\n\n---\n\n'),
  }
}

// 以实际派发顺序归属修订。无状态调用只能重建预期的路由，不能据此断言是谁写的。
function revisionHeadings(payload, opts, count) {
  const n = opts.seatCount ?? payload.act1Outputs?.length ?? 0
  const v = parseAct2Verdict(payload.act2Critique, n)
  const explicit = checkedSlots(opts.targetSlots ?? [], n)
  if (!explicit) throw new SparkDigestError('请提供 1..N 内的回传席次。', 'invalid_target_slots')
  const requested = explicit.length ? explicit : v.target_slots
  const expected = v.needs_closure_swap ? [...requested, n + 1] : requested
  const sent = opts.dispatchedSlots
  if (sent && explicit.length && sent.join() !== expected.join()) {
    throw new SparkDigestError('指定的席次与本轮实际派发不一致。', 'revision_route_mismatch')
  }
  const slots = sent ?? expected
  if ((sent || explicit.length) && slots.length !== count) {
    throw new SparkDigestError('请按本轮 packets 顺序交齐全部修订，或省略 act3_outputs。', 'revision_count_mismatch')
  }
  if (slots.length !== count) return { routing: 'unknown', headings: Array(count).fill('修订来源未确认') }
  const headings = slots.map(slot => slot === n + 1 ? '独立补验' : '第' + slot + '稿复核')
  return { routing: sent ? 'dispatched' : 'expected', headings }
}

/**
 * N+1 后联合合流总结协议（troupe-synthesis/1）：
 * 将后台 N 席正交探索 + N+1 独立审视/推进（及可选第三幕粉笔回传）
 * 无损译码压缩为前台单声线、零重复、挂边界的最终科学定稿，严禁“和稀泥”或原样倾倒讨论过程。
 */
export function renderSynthesis(brief = '', payload = {}, opts = {}) {
  const act1Outputs = Array.isArray(payload.act1Outputs) ? payload.act1Outputs : []
  const act2Clean = stripAct2VerdictLine(payload.act2Critique)
  const act3Outputs = Array.isArray(payload.act3Outputs) ? payload.act3Outputs : []
  const maxChars = Number(opts.maxChars) > 0 ? Number(opts.maxChars) : null

  const lines = [
    '## 联合合流定稿（N+1 后终稿 · troupe-synthesis/1）',
    '',
    `当前问题：${String(brief || '').trim()}`,
    '',
    '### 后台多视角探索底稿（仅供译码合流，严禁原样分席照搬）',
    ...(act1Outputs.length
      ? act1Outputs.map((o, i) => `#### 后台视角 ${i + 1}
${typeof o === 'string' ? o.trim() : JSON.stringify(o)}`)
      : ['（结合前序各独立视角的推演与火花进行合流）']),
    '',
    '### N+1 独立审视与推进裁决',
    act2Clean || '（结合 N+1 独立冷峻审视与边界推进意见进行译码裁决）',
  ]

  const revisions = act3Outputs.length ? revisionHeadings(payload, opts, act3Outputs.length) : null
  if (revisions) {
    const { headings } = revisions
    lines.push(
      '',
      '### 第三幕粉笔回传修正',
      ...act3Outputs.map((o, i) => `#### ${headings[i]}
${typeof o === 'string' ? o.trim() : JSON.stringify(o)}`)
    )
  }

  lines.push(
    '',
    '### 前台联合定稿铁律（必须 100% 遵守）',
    '1. **去重译码、单声线交付**：彻底剥离“视角一/二/三/独立审视”等讨论标签与共有背景铺垫，译码为一条逻辑咬合、信息密度极高的单一连贯主线（内部自查方程量纲与数量级自洽，但不把核验清单占满正文字数）。',
    '2. **保留锐利洞见与可证伪落点**：把篇幅留给真正决定胜负的物理/数学机制穿透、关键数量级估算与 1–2 个带定量阈值的判别实验；合法的跨领域同构与直觉类比可自然融入以增进穿透力。',
    '3. **反常挂边界、绝不和稀泥**：严禁写“各有道理”；凡未被推翻的尖锐反常或前提裂缝，必须写清“在条件 A 下主线成立，越过反常边界 B 时另一机制接管”，诚实划清已证、推测与未知边界。',
    `4. **无损表达与零泄露**：${LOSSLESS_EXPRESSION_RULE} 严禁提及任何历史科学家姓名或虚构人名。`
  )
  if (maxChars) {
    lines.push(`5. **篇幅约束**：终稿总字数控制在约 ${maxChars} 中文字符以内，句句落肉，删去一切不损失实质信息的过渡废话。`)
  }

  return {
    schema: 'troupe-synthesis/1',
    brief: String(brief || '').trim(),
    has_act3: act3Outputs.length > 0,
    ...(revisions ? {revision_routing: revisions.routing} : {}),
    prompt: lines.join('\n'),
  }
}

/* ==================== address 模式 ==================== */

export function pickGuests(cards, seats, brief, seed, k) {
  const kk = clampInt(k, 1, 4, 1)
  const seatPids = new Set(seats.map(s => s.pid))
  const pool = (cards || []).filter(c => {
    const fam = familyOf(c && c.pid)
    return c && c.pid && !c.excluded && !seatPids.has(c.pid) && (fam === 'sci' || fam === 'anc')
  })
  const used = new Set()
  const picks = new Map()
  for (const seat of seats) {
    const hostEra = eraOf(seat.card)
    const hostFam = familyOf(seat.pid)
    const ranked = [...pool]
      .filter(c => !used.has(c.pid))
      .sort((a, b) => {
        const ka = rankKey(brief, '@guest:' + seat.pid + ':' + a.pid, seed)
        const kb = rankKey(brief, '@guest:' + seat.pid + ':' + b.pid, seed)
        return ka < kb ? 1 : ka > kb ? -1 : 0
      })
    const buckets = [[], [], [], []]
    for (const c of ranked) {
      const sameEra = overlaps(hostEra, eraOf(c))
      const sameFam = familyOf(c.pid) === hostFam
      const idx = sameEra && sameFam ? 0 : sameEra ? 1 : sameFam ? 2 : 3
      buckets[idx].push(c)
    }
    const chosen = []
    buckets.forEach((bucket, idx) => {
      // Preserve the host's era/category preference and seeded order within a priority.
      bucket.sort((a, b) => Number(a.auto_priority === 'secondary') - Number(b.auto_priority === 'secondary'))
      for (const c of bucket) {
        if (chosen.length >= kk) break
        chosen.push({ card: c, bucket: idx })
      }
    })
    const list = []
    for (const { card, bucket } of chosen) {
      if (used.has(card.pid)) continue
      const entry = entryOf(card, brief, seed)
      list.push({
        card,
        kind: 'guest',
        layer: entry ? entry.layer : null,
        entry,
        note: KIND_LABEL[bucket] || '别处',
      })
      used.add(card.pid)
    }
    picks.set(seat.pid, list)
  }
  return picks
}

export function buildTroupe(digest, brief, opts = {}) {
  const cards = (digest && digest.cards) || []
  if (!cards.length) throw new SparkDigestError('卡库为空：personas.json 里没有卡', 'empty_digest')
  const seed = Number.isFinite(Number(opts.seed)) ? Math.trunc(Number(opts.seed)) : 0
  const { seats, warnings } = resolveSeats(cards, brief, seed, { hosts: opts.hosts, hostCount: opts.hostCount })
  const picks = pickGuests(cards, seats, brief, seed, opts.k)
  return { mode: 'troupe', brief, seed, seats, picks, warnings }
}

function quoteLine(entry) {
  const q = String((entry && entry.quote) || '').trim()
  return q ? `  资料摘录："${q}"` : ''
}

function renderSeat(seat, picks, idx, brief = '', seed = 0) {
  const card = seat.card
  const name = shortName(card.person, card.pid)
  const lines = [
    `## 介绍人 ${idx}｜${name} · ${seat.categoryLabel} · tier ${card.tier}${card.reconstructed ? '（还原）' : ''}`,
  ]
  const hooks = card.hooks || []
  if (hooks.length) lines.push(`- 他/她会先问：${hooks.slice(0, 2).join(' / ')}`)
  const own = entryOf(card, brief, seed)
  if (own) {
    lines.push(`- 他看人的方式（${LAYER_NAMES[own.layer] || own.layer}）：${String(own.text || '').trim()}`)
    const trigger = String(own.trigger || '').trim()
    if (trigger) lines.push(`  - 触发条件：${trigger.slice(0, 160)}`)
    const fw = String(own.fails_when || '').trim()
    if (fw) lines.push(`  - 不适用：${fw.slice(0, 160)}`)
    lines.push(`  - 算子：${String(own.op || '').trim() || '缺（这条没有归到 16 类算子）'}`)
    lines.push(`  - 依据：${String(card.anchor || '').trim() || '缺（卡上没有锚点）'}${card.anchor_note ? '（' + String(card.anchor_note).slice(0, 80) + '）' : ''}`)
    const q = quoteLine(own)
    if (q) lines.push(q)
  }
  if (!picks.length) {
    lines.push('- 他这次没有点名（候选池已被前面的介绍人点完）')
    return lines.join('\n')
  }
  lines.push(`- 他点的人（${picks.length} 位）：`)
  picks.forEach((p, i) => {
    const c = p.card
    lines.push(`  ${i + 1}. ${shortName(c.person, c.pid)} · ${p.note} · tier ${c.tier}`)
    if (p.entry) {
      lines.push(`     - ${LAYER_NAMES[p.entry.layer] || p.entry.layer}：${String(p.entry.text || '').trim()}`)
      const fw = String(p.entry.fails_when || '').trim()
      if (fw) lines.push(`     - 不适用：${fw.slice(0, 160)}`)
      lines.push(`     - 算子：${String(p.entry.op || '').trim() || '缺（这条没有归到 16 类算子）'}`)
      lines.push(`     - 依据：${String(c.anchor || '').trim() || '缺（卡上没有锚点）'}`)
      const q = quoteLine(p.entry)
      if (q) lines.push(q.replace(/^ {2}/, '     '))
    }
  })
  return lines.join('\n')
}

export const TROUPE_INSTRUCTION = [
  '## 怎么用（给调用方）',
  '1. 每位视角各用第一人称自由推演，先敢于质疑前提、提出大胆猜想与新图景，不必套用统一小标题或工程排雷清单；不要提前综述、不要合并成一种声音。',
  '2. 优先把 isolated_packets[] 分别交给独立子代理并行思考，避免单窗口互相串味；若只能在单窗口运行，须逐个视角独立作答后再进第二幕。',
  `3. ${LOSSLESS_EXPRESSION_RULE} 对外展示外部视角结论时可用 stripAct2VerdictLine 剥离末尾状态机判定行。`,
  '4. 探索与 N+1 审视/回传结束后，用 renderSynthesis 将多席讨论无损译码为单声线、零重复、挂边界的联合定稿。',
].join('\n')

export function renderTroupe(ensemble, digest) {
  const seats = ensemble.seats || []
  const guestCount = [...(ensemble.picks || new Map()).values()].flat().length
  const brief = String(ensemble.brief || '').trim()
  const lines = [
    `# 群像探索 · ${seats.length} 位介绍人 / ${guestCount} 张画像`,
    `brief：${brief}（seed ${ensemble.seed} / 卡库 ${(digest && digest.cards_version) || '?'}）`,
    seats.length === CATEGORIES.length
      ? '五类介绍人（中国古典 / 中国近代 / 中国现代 / 西方早期 / 西方现代）各按自己时代与脾气点名；介绍人本人也在台上。'
      : `五类介绍人（中国古典 / 中国近代 / 中国现代 / 西方早期 / 西方现代）中入席 ${seats.length} 位，各按自己时代与脾气点名；介绍人本人也在台上。`,
    '介绍人是路由装置，不是他们在历史中真的推荐过这些人。',
  ]
  const warnings = ensemble.warnings || []
  if (warnings.length) lines.push('', warnings.map(w => `⚠️ ${w}`).join('\n'))
  lines.push('')
  seats.forEach((seat, i) => {
    lines.push(renderSeat(seat, (ensemble.picks.get(seat.pid) || []), i + 1, ensemble.brief, ensemble.seed))
    lines.push('')
  })
  lines.push('当前为点名模式，可直接参考上述资料。若要分开起草、审视与复核，请使用 orthogonal_with_quota 模式。')
  return lines.join('\n')
}

function computeJointStats(landingRes) {
  if (!landingRes || !landingRes.ok || !Array.isArray(landingRes.joints)) return null
  const joints = landingRes.joints
  const totalJoints = joints.length
  const quantityCount = joints.filter(j => j.kind === 'quantity' || j.has_number === true || j.kind === 'number' || j.kind === 'equation' || /\d+(?:\.\d+)?\s*(?:%|％|e[-+]?\d+|ms|s|Hz|GHz|K|eV|mol|GB|MB|次|倍|阶|维)/i.test(String(j.quote || j.text || ''))).length
  return {
    totalJoints,
    quantityCount,
    ratio: totalJoints > 0 ? Math.round((quantityCount / totalJoints) * 1000) / 1000 : 0,
  }
}

/**
 * 统一探索入口：
 * - 默认走 `orthogonal_with_quota`（去标签 + 正交抽样 + isolated_packets[] + 独立 critic + 可选 Step 0 land）；
 * - 显式传 `mode: 'address'` 或传非空 `hosts` 数组时，走五类介绍人点名模式。
 */
export function runTroupe(digest, brief, opts = {}) {
  // 支持 runTroupe({ brief, seed, ... }) 单对象调用，防止 brief 静默退化为 undefined
  if (
    digest &&
    typeof digest === 'object' &&
    !Array.isArray(digest) &&
    !digest.personas &&
    !digest.schema &&
    typeof digest.brief === 'string' &&
    brief === undefined
  ) {
    opts = digest
    brief = digest.brief
    digest = opts.digest ?? loadDigest(resolveDigestPath(opts.cardsDir))
  }
  const seed = Number.isFinite(Number(opts.seed)) ? Math.trunc(Number(opts.seed)) : 0
  const useAddress = opts.mode === 'address' || (Array.isArray(opts.hosts) && opts.hosts.length > 0 && opts.mode !== 'orthogonal_with_quota')

  if (useAddress && opts.visibility && opts.visibility !== 'named') {
    throw new SparkDigestError('点名模式会显示姓名，隐名探索请移除 hosts 并使用 orthogonal_with_quota。', 'unsupported_visibility_for_mode')
  }
  if (useAddress && String(opts.material || opts.object || '').trim()) {
    throw new SparkDigestError('点名模式不处理材料，请改用默认群像探索。', 'unsupported_material_for_mode')
  }

  // Step 0：如果提供了具体材料，先用 material.js 切成可回解的关节，并统计量化关节供算力闸使用
  const source = String(opts.material || opts.object || '')
  const material = source.trim() ? source : ''
  const maxVerbatimMaterial = Number.isFinite(Number(opts.material_max_chars ?? opts.maxVerbatimMaterial))
    ? Math.max(1200, Math.trunc(Number(opts.material_max_chars ?? opts.maxVerbatimMaterial)))
    : 16000
  const rejected = !useAddress && material.length > maxVerbatimMaterial && opts.allow_sampling !== true
  const landing = material && !rejected ? land({ object: material, spread: material.length > maxVerbatimMaterial }) : null
  let jointStats = computeJointStats(landing)

  if (useAddress) {
    const ensemble = buildTroupe(digest, brief, opts)
    return {
      mode: 'address',
      ensemble,
      text: renderTroupe(ensemble, digest),
      landing,
      jointStats,
    }
  }

  const visibility = ['hidden', 'labeled', 'named'].includes(String(opts.visibility || ''))
    ? String(opts.visibility)
    : 'hidden'
  const lensAssetInfo = opts.lenses !== undefined ? opts.lenses : loadLensesAsset(opts.baseDir ?? opts.cardsDir)
  const pool = loadPool(digest, { index: opts.index, lenses: lensAssetInfo })
  if (!pool.length) throw new SparkDigestError('探索候选池为空：请检查 personas.json 或 lenses/', 'empty_digest')

  const count = clampInt(opts.count ?? opts.hostCount ?? opts.seats, 1, 8, 3)
  const poolByPid = new Map(pool.map(x => [x.pid, x]))
  const pinnedSeats = Array.isArray(opts.seatPids)
    ? opts.seatPids.map(pid => poolByPid.get(String(pid))) : []
  if (pinnedSeats.length > 8 || pinnedSeats.some(item => !item) || new Set(pinnedSeats).size !== pinnedSeats.length) {
    throw new SparkDigestError('指定席位必须来自当前候选库、互不重复且最多 8 名。', 'invalid_seat_pids')
  }
  const selected = pinnedSeats.length ? pinnedSeats : selectOrthogonalEnsemble(pool, brief, seed, { count, poolStrategy: opts.poolStrategy })
  const pinnedCritic = opts.criticPid ? poolByPid.get(String(opts.criticPid)) : null
  if (opts.criticPid && (!pinnedCritic || selected.includes(pinnedCritic))) {
    throw new SparkDigestError('指定的审视者必须来自当前候选库且独立于初稿席位。', 'invalid_critic_pid')
  }
  const critic = pinnedCritic || selectIndependentCritic(pool, selected.map(s => s.pid), brief, seed, { poolStrategy: opts.poolStrategy })

  const maxJoints = Number.isFinite(Number(opts.maxJoints)) ? Math.max(20, Number(opts.maxJoints)) : 120
  const hasMaterial = Boolean(material && material.length > 0)
  const injection = {
    mode: !hasMaterial ? 'none' : (material.length <= maxVerbatimMaterial ? 'verbatim' : 'sampled'),
    chars_included: 0,
    chars_total: material.length,
    joints_included: 0,
    joints_total: landing && landing.ok && Array.isArray(landing.joints) ? landing.joints.length : 0,
    truncated: false,
    dropped: [],
  }
  let materialNote = ''
  if (hasMaterial) {
    if (material.length <= maxVerbatimMaterial) {
      materialNote = `\n\n### 待审材料原文\n${material}`
      injection.chars_included = material.length
      injection.joints_included = injection.joints_total
      injection.truncated = false
    } else if (rejected) {
      return {
        ok: false,
        kind: 'material_too_large',
        error: 'material_too_large',
        message: `待审材料共 ${material.length} 字符，超过全量注入上限 ${maxVerbatimMaterial} 字符。请精简材料、提高 material_max_chars，或显式传 allow_sampling: true 进入探索性抽样模式。`,
        material_read: false,
        material_chars: material.length,
        max_chars: maxVerbatimMaterial,
        // 顶层保留超出上限的区间。injection 单独表示实际未注入的范围。
        dropped: [[maxVerbatimMaterial, material.length]],
        injection: { ...injection, mode: 'rejected', truncated: true, dropped: [[0, material.length]] },
      }
    } else {
      if (!landing?.ok && opts.material_optional !== true) {
        return {
          ok: false,
          kind: 'material_unlanded',
          error: 'material_unlanded',
          message: `待审材料（${material.length} 字符）超出直传上限且 Step 0 落物失败（${landing?.error || 'unlanded'}），拒绝退化为无材料运行。`,
          material_read: false,
          material_chars: material.length,
          landed: false,
          injection: { ...injection, mode: 'unlanded', truncated: true, dropped: [[0, material.length]] },
        }
      }
      const sample = landing?.ok
        ? sampleForPrompt(material, landing, maxJoints)
        : { text: '', charsIncluded: 0, joints: [], dropped: [[0, material.length]] }
      // 一个不可拆的读数本身就超出直传上限时，不切掉指数，也不借抽样注入整条。
      const oversized = sample.joints.find(j => j.quote.length > maxVerbatimMaterial)
      if (oversized) {
        return {
          ok: false, kind: 'sample_unit_too_large', error: 'sample_unit_too_large',
          message: `材料 ${oversized.where} 单段长 ${oversized.quote.length} 字符，无法在保留完整读数的同时缩短。请检查分隔符或提高 material_max_chars。`,
          material_read: false, material_chars: material.length, max_chars: maxVerbatimMaterial,
          injection: { ...injection, mode: 'rejected', truncated: true, dropped: [[0, material.length]] },
        }
      }
      // 未传给各席的测量值不参与本轮算力档位判断。
      jointStats = computeJointStats({ ok: true, joints: sample.joints })
      injection.chars_included = sample.charsIncluded
      injection.joints_included = sample.joints.length
      injection.dropped = sample.dropped
      injection.truncated = sample.dropped.length > 0
      const samplingBanner = injection.truncated
        ? `\n> 【未读区间声明】原文 ${material.length} 字符，本席读到 ${sample.charsIncluded} 字符，未注入 ${sample.dropped.length} 个区间，共 ${material.length - sample.charsIncluded} 字符。`
        : ''
      materialNote = `\n\n### 待审材料关节（探索性抽样，共 ${injection.joints_total} 处，注入 ${injection.joints_included} 处）${samplingBanner}\n${sample.text}`
    }
  }

  const isolated_packets = selected.map((item, i) => {
    const idx = i + 1
    const ctx = renderSeatContext(item, idx, brief, seed, visibility, { lensDensity: opts.lensDensity, materialLength: material.length })
    const prompt = [
      ctx.body,
      '',
      `当前问题：${String(brief || '').trim()}${materialNote}`,
      '',
      `请完全独立地以第一人称切入这个问题：先被现象本身最迷人或最拧巴的肌理吸引，立住核心概念的操作含义与真实物理/运转图景，听懂提问者字面下的真意图；再顺着问题肌理自由推演——若是暗藏错误前提的死胡同就敢于质疑题目本身的隐含前提并掀翻重构，若是悬而未决的未知现象就敢于提出全新的好问题、大胆猜想、思想实验或极简模型并推到深处。不必套用固定小标题或填空清单，只在行文自然处诚实分清哪步有直接证据支撑、哪步是前瞻外推或尚未排除的可能。${LOSSLESS_EXPRESSION_RULE} 不替其他视角做总结。`,
    ].join('\n')
    return {
      slot: idx,
      role_label: ctx.roleTitle,
      prompt,
      pid_hidden: visibility === 'hidden',
    }
  })

  const health = {
    cards: Array.isArray(digest && digest.cards) ? digest.cards.length : 0,
    lenses: lensAssetInfo && lensAssetInfo.manifest && Array.isArray(lensAssetInfo.manifest.lenses) ? lensAssetInfo.manifest.lenses.length : 0,
    pool: pool.length,
    lenses_source: lensAssetInfo ? lensAssetInfo.dir : null,
  }
  const receipt = {
    schema: 'troupe-receipt/1',
    mode: 'orthogonal_with_quota',
    visibility,
    seed,
    health,
    material_scope: 'act1_only',
    act2_reads_material: false,
    act3_reads_material: false,
    injection,
    seats: selected.map((s, i) => ({
      slot: i + 1,
      pid: s.pid,
      label_4part: s.label_4part,
      source_layer: s.source_layer,
      region: s.region,
      domain: s.domain,
    })),
    critic: critic
      ? {
          slot: selected.length + 1,
          pid: critic.pid,
          label_4part: critic.label_4part,
          source_layer: critic.source_layer,
          region: critic.region,
          domain: critic.domain,
        }
      : null,
  }

  const head = [
    `# 科学品味探索（N+1+N+1）· ${selected.length} 个正交思维视角 + 1 个独立外部审视者`,
    `探索问题：${String(brief || '').trim().slice(0, 120).replace(/\n/g, ' ')}（seed ${seed} / 可见度：${visibility}）`,
    '推荐把 `isolated_packets[]` 分别交给独立子代理并行作答（真隔离）；以下为单窗口降级视图：',
    '',
  ]
  const text = head.join('\n') + isolated_packets.map(p => p.prompt).join('\n\n') + '\n\n' + TROUPE_INSTRUCTION

  return {
    mode: 'orthogonal_with_quota',
    visibility,
    ensemble: {
      mode: 'orthogonal_with_quota',
      brief,
      seed,
      seats: selected.map((s, i) => ({
        pid: s.pid,
        card: s.card || s,
        categoryId: s.region,
        categoryLabel: s.label_4part,
        axis: Object.keys(s.op_counts || {})[0] || null,
        era: s.card ? eraOf(s.card) : null,
        source_layer: s.source_layer,
      })),
      picks: new Map(),
      warnings: [],
    },
    text,
    isolated_packets,
    critic,
    receipt,
    landing,
    jointStats,
    _pool: pool,
  }
}
