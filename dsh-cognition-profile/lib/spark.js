/**
 * 卡库摘要（personas.json）的解析与确定性排序键。
 *
 * 卡库摘要由提供方用与卡片同源的构建器生成：schema `spark/1` 或 `spark/2`，每张卡带按来源选出的条目与 hooks。
 * 本模块只做本地读取与排序键计算，不调模型、不联网、不按题检索。
 *
 * 排序键 sha1(brief \0 pid \0 seed)：同 brief+seed 得到同一组卡，跨进程、跨语言同构。
 */
import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const BUNDLED_DIGEST = resolve(HERE, '..', 'dsh-cards', 'build', 'personas.json')

/** 正文五层的中文名（渲染与测试共用）。 */
export const LAYER_NAMES = { L1: '边界', L2: '做法', L3: '判断', L4: '不肯做', L6: '轨迹' }

export class SparkDigestError extends Error {
  /** @param {string} message @param {string} [code] 机器可判的原因，别让调用方去猜 message 文本 */
  constructor(message, code) {
    super(message)
    this.name = 'SparkDigestError'
    this.code = code || 'spark_digest'
  }
}

/** 默认只读包内摘要。显式指定目录时只查该路径。 */
export function resolveDigestPath(configured) {
  const p = String(configured ?? '').trim()
  const abs = resolve(p)
  const cands = p ? [join(abs, 'build', 'personas.json'), abs] : [BUNDLED_DIGEST]
  for (const c of cands) {
    try {
      if (statSync(c).isFile()) return c
    } catch { /* 继续找 */ }
  }
  return null
}

/** R 和 R/build/personas.json 都以 R 为查找画像的起点。 */
export function cardsRoot(configured) {
  const p = String(configured ?? '').trim()
  if (!p) return ''
  const abs = resolve(p)
  if (resolveDigestPath(p) !== abs) return abs
  const folder = dirname(abs)
  return basename(folder) === 'build' ? dirname(folder) : folder
}

let _cache = { path: null, stamp: '', digest: null }

/** 替换文件可能保留旧 mtime，所以也要核对文件身份和状态变更时间。 */
export function loadDigest(path) {
  if (!path) {
    throw new SparkDigestError(
      '找不到卡库摘要 personas.json：把 cardsDir 指向卡库目录（其中应有 build/personas.json）或摘要文件。', 'missing_digest',
    )
  }
  let st
  try {
    st = statSync(path)
  } catch {
    throw new SparkDigestError('卡库摘要读不到：' + path)
  }
  const stamp = [st.dev, st.ino, st.size, st.mtimeMs, st.ctimeMs].join(':')
  if (_cache.path === path && _cache.stamp === stamp) return _cache.digest
  let d
  try {
    d = JSON.parse(readFileSync(path, 'utf8'))
  } catch (err) {
    throw new SparkDigestError('卡库摘要解析失败：' + path + '（' + (err && err.message) + '）')
  }
  if (!d || (d.schema_version !== 'spark/1' && d.schema_version !== 'spark/2')) {
    throw new SparkDigestError('卡库摘要版本不对（需要 spark/1 或 spark/2）：' + path)
  }
  if (!Array.isArray(d.cards) || d.cards.some(c => !c || typeof c.pid !== 'string' || !c.pid.trim() ||
      (c.entries != null && !Array.isArray(c.entries)) || (c.hooks != null && !Array.isArray(c.hooks))) ||
      new Set(d.cards.map(c => c.pid)).size !== d.cards.length) {
    throw new SparkDigestError('请检查卡库摘要中的卡片、条目和编号。', 'invalid_digest')
  }
  _cache = { path, stamp, digest: d }
  return d
}

function sha1(s) {
  return createHash('sha1').update(s, 'utf8').digest('hex')
}

/** 确定性排序键：同 brief + pid + seed ⇒ 同键。注意不要在任何地方改成「按题打分」。 */
export function rankKey(brief, pid, seed) {
  return sha1(String(brief) + '\u0000' + String(pid) + '\u0000' + String(seed | 0))
}
