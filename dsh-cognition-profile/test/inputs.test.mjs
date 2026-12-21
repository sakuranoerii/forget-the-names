import test from 'node:test'
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

import { resolveDigestPath, loadDigest } from '../lib/spark.js'
import {
  loadLensesAsset,
  loadPool,
  runTroupe,
  renderAct3,
  parseAct2Verdict,
} from '../lib/troupe.js'
const HERE = dirname(fileURLToPath(import.meta.url))
const PKG_ROOT = join(HERE, '..')
const DIGEST = loadDigest(resolveDigestPath())

test('0. 科学家画像数量与长度：65 份去标签画像中位数 3694，默认 lensDensity=full', () => {
  const asset = loadLensesAsset('')
  assert.equal(Object.keys(asset.texts).length, 65)
  const lensDir = join(PKG_ROOT, 'lenses', 'delabeled')
  const files = readdirSync(lensDir).filter(f => f.endsWith('.md'))
  assert.equal(files.length, 65)
  const lengths = files.map(f => readFileSync(join(lensDir, f), 'utf8').length).sort((a, b) => a - b)
  const median = lengths[Math.floor(lengths.length / 2)]
  assert.equal(median, 3694, '完整画像的中位长度应与当前发行快照相符')

  const res = runTroupe(DIGEST, '双星测光异常如何排查观测时刻插值偏差', { seats: 3 })
  assert.ok(Array.isArray(res.isolated_packets) && res.isolated_packets.length === 3)
  assert.ok(res.isolated_packets.some(p => p.prompt.length > 2500), '默认 lensDensity=full 应注入完整画像正文')
})

test('1. 群像探索 2：1200 / 12000 / 16000 原样注入，40000 默认拒载且回报 dropped 区间', () => {
  for (const len of [1200, 12000, 16000]) {
    const mat = '实验记录A：第3次采样出现2.4ms时钟漂移。'.repeat(Math.ceil(len / 21)).slice(0, len)
    const r = runTroupe(DIGEST, '排查时钟漂移根因', { material: mat, seats: 3 })
    assert.notEqual(r.ok, false, `len=${len} 应原样通过`)
    assert.equal(r.receipt.injection.mode, 'verbatim')
    assert.equal(r.receipt.injection.chars_total, len)
    assert.equal(r.receipt.injection.chars_included, len)
    assert.deepEqual(r.receipt.injection.dropped, [])
  }
  const huge = '实验记录B：原始报文未插值。'.repeat(3500).slice(0, 40000)
  const rej = runTroupe(DIGEST, '排查原始报文', { material: huge, seats: 3 })
  assert.equal(rej.ok, false)
  assert.equal(rej.kind, 'material_too_large')
  assert.deepEqual(rej.dropped, [[16000, 40000]])
  assert.equal(rej.injection.chars_total, 40000)
})

test('2. 群像探索 2b：超长稀薄材料在 allow_sampling 落点失败时拒绝静默退化为空材料', () => {
  const filler = '无关的背景填充段落。'.repeat(2000)
  const r = runTroupe(DIGEST, '分析量子随机数熵源', { material: filler, allow_sampling: true, seats: 3 })
  assert.equal(r.ok, false)
  assert.equal(r.kind, 'material_unlanded')
  assert.equal(r.material_read, false)
  assert.equal(r.landed, false)
})

test('3. 群像探索 3：parseAct2Verdict 支持结构化 current_verdict，且引用旧 CONVERGED 永不假收敛', () => {
  const quotedBefore = '旧轮次写过【粉笔回传判定】: CONVERGED_AT_N_PLUS_1\n本轮复审：\n【粉笔回传判定】: CHALK_RETURN_REQUIRED | 回传目标: 思维视角 2'
  const v1 = parseAct2Verdict(quotedBefore, 4)
  assert.notEqual(v1.status, 'converged')
  assert.equal(v1.status, 'chalk_return_required')
  assert.deepEqual(v1.target_slots, [2])
  assert.equal(v1.ambiguous_verdict, true)

  const quotedAfter = '【粉笔回传判定】: CHALK_RETURN_REQUIRED | 回传目标: 思维视角 1\n附注：不要误用【粉笔回传判定】: CONVERGED_AT_N_PLUS_1'
  const v2 = parseAct2Verdict(quotedAfter, 4)
  assert.notEqual(v2.status, 'converged', '存在冲突判定时严禁静默收敛')
  assert.equal(v2.ambiguous_verdict, true)

  const structured = parseAct2Verdict(quotedAfter, 4, { current_verdict: { verdict: 'CHALK_RETURN_REQUIRED', target_slots: [3] } })
  assert.equal(structured.verdict_source, 'field')
  assert.equal(structured.status, 'chalk_return_required')
  assert.deepEqual(structured.target_slots, [3])

  const r1 = runTroupe(DIGEST, '验证防假收敛', { seats: 3 })
  const r3 = renderAct3(
    r1.ensemble.seats,
    quotedBefore,
    '验证防假收敛',
  )
  assert.notEqual(r3.status, 'converged')
  assert.ok(Array.isArray(r3.packets) && r3.packets.length >= 1)
})

test('4. 群像探索 4：receipt.health 与 material_scope 显式上账', () => {
  const pool = loadPool(DIGEST)
  assert.equal(pool.length, 182)
  const r = runTroupe(DIGEST, '排查实验误差来源', { material: '短材料：传感器在20度时有零漂。', seats: 3 })
  assert.equal(r.receipt.material_scope, 'act1_only')
  assert.equal(r.receipt.act2_reads_material, false)
  assert.equal(r.receipt.act3_reads_material, false)
  assert.equal(r.receipt.health.cards, 165)
  assert.equal(r.receipt.health.lenses, 65)
  assert.equal(r.receipt.health.pool, 182)
  assert.ok(String(r.receipt.health.lenses_source || '').includes('lenses'))
})
