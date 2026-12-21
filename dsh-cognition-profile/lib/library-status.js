import { realpathSync, statSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { cardsRoot, loadDigest, resolveDigestPath } from './spark.js'
import { BUNDLED_LENSES, loadLensesAsset, loadPool } from './troupe.js'

// Web 设置只检查本地卡库。限制单次同步读取总量，远端只返回统计，不返回路径、错误详情或人物信息。
const CHECK_BYTES = 16 * 1024 * 1024
function failure(code) {
  return { ok: false, code, cards: 0, lenses: 0, pool: 0, source: null }
}

export function inspectLibrary(cardsDir = '') {
  if (typeof cardsDir !== 'string' || cardsDir.includes('\0') || cardsDir.length > 4096) return failure('invalid_path')
  const target = cardsDir.trim()
  try {
    const file = resolveDigestPath(target)
    if (!file) return failure('missing_digest')
    if (basename(file) !== 'personas.json') return failure('invalid_path')
    const dir = dirname(file)
    const root = cardsRoot(target)
    const allowed = root && root !== dir ? join(realpathSync(root), 'build') : realpathSync(dir)
    if (realpathSync(file) !== join(allowed, 'personas.json')) return failure('invalid_path')
    const stat = statSync(file)
    if (!stat.isFile() || stat.size > CHECK_BYTES) return failure('invalid_digest')
    const digest = loadDigest(file)
    if (!digest.cards.length) return failure('invalid_digest')
    const lenses = loadLensesAsset(target, CHECK_BYTES - stat.size)
    const pool = loadPool(digest, { lenses })
    const source = lenses.dir !== BUNDLED_LENSES ? 'custom'
      : file === resolveDigestPath('') ? 'builtin' : 'mixed'
    return { ok: true, cards: digest.cards.length, lenses: lenses.manifest.lenses.length, pool: pool.length, source }
  } catch (err) {
    return failure(err?.code === 'invalid_lenses' ? 'invalid_lenses' : 'invalid_digest')
  }
}
