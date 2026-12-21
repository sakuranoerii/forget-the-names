import { test } from 'node:test'
import assert from 'node:assert/strict'

import {
  land, jointsFromMaterial, resolveWhere, landingIdOf, verifyLanding,
  normalizeObject, LAND_SCHEMA,
} from '../lib/material.js'

const DENSE = [
  '# 结果',
  '## 方法',
  '我们在 8 张 H100 上把吞吐从 1.2k tokens/s 提升到 3.4k tokens/s，因为访存瓶颈被消掉了。',
  '这与第 2 节的结论不一致。',
  '但目前只在 128 长度上验证过，超过 4096 会退化。',
].join('\n')

test('land：每一处 where 都能回解到材料字符区间，quote 必须落在区间内', () => {
  const r = land({ object: DENSE })
  assert.equal(r.ok, true)
  assert.equal(r.schema, LAND_SCHEMA)
  assert.ok(r.joints.length >= 3)
  for (const j of r.joints) {
    const back = resolveWhere(DENSE, j.where)
    assert.ok(back, 'where 回解失败：' + j.where)
    assert.ok(back.text.includes(j.quote), 'quote 不在区间内：' + j.quote)
  }
  assert.equal(r.landing_id, landingIdOf(r.object, r.joints))
  assert.equal(r.landing_id.length, 16)
})

test('land：薄材料给 material_too_thin，空的给 material_required，都不抛异常', () => {
  const thin = land({ object: '我们提出了一种新的方法。' })
  assert.equal(thin.ok, false)
  assert.equal(thin.error, 'material_too_thin')
  assert.ok(Array.isArray(thin.need) && thin.need.length)
  const empty = land({})
  assert.equal(empty.ok, false)
  assert.equal(empty.error, 'material_required')
})

test('land：判薄厚看有没有可指的位置，不看字数', () => {
  // 199 字但有数字/因果/条件 → 有关节
  const dense = '在第 3 次采样里误差从 0.31 降到 0.08，因为把步长改成了原来的一半。'
  const a = land({ object: dense })
  assert.equal(a.ok, true)
  assert.equal(a.chars, dense.length)
  // 长但空：反复「效果很好、值得推广」，没有任何读数、条件、引用
  const hollow = ('我们的方法效果很好，值得推广。').repeat(60)
  const b = land({ object: hollow })
  assert.equal(b.ok, false)
  assert.equal(b.error, 'material_too_thin')
})

test('land：markdown 标题不吞进 quote，标题行自成一节', () => {
  const r = land({ object: DENSE })
  for (const j of r.joints) assert.ok(!j.quote.startsWith('#'), 'quote 带标题符号：' + j.quote)
})

test('land：kind 优先级——引用强于裸数字', () => {
  const j = jointsFromMaterial('这与第 2 节的结论不一致。')
  assert.equal(j.length, 1)
  assert.equal(j[0].kind, 'reference')
  assert.equal(j[0].has_source, true)
})

test('land：中文数量词也算读数，泛指不算', () => {
  const okc = jointsFromMaterial('把计算成本降低了两个数量级。')
  assert.equal(okc.length, 1)
  assert.equal(okc[0].has_number, true)
  assert.equal(jointsFromMaterial('我们提出了一种新的方法。').length, 0)
})

test('land：resolveWhere 是 1-based 闭区间，越界与乱写返回 null', () => {
  const back = resolveWhere(DENSE, 'L3')
  assert.equal(back.start, 3)
  assert.equal(back.end, 3)
  assert.match(back.text, /H100/)
  assert.equal(resolveWhere(DENSE, 'L3-L3').start, 3)
  assert.equal(resolveWhere(DENSE, 'L0'), null)
  assert.equal(resolveWhere(DENSE, 'L99'), null)
  assert.equal(resolveWhere(DENSE, '第 3 节'), null)
  assert.equal(resolveWhere(DENSE, 'L5-L3'), null)
})

test('land：verifyLanding 认材料哈希——伪造 id 或换过材料都拒', () => {
  const l = land({ object: DENSE })
  assert.equal(verifyLanding(l).ok, true)
  assert.equal(verifyLanding(l, DENSE).ok, true)
  const forged = verifyLanding({ ...l, landing_id: 'ffffffffffffffff' })
  assert.equal(forged.ok, false)
  assert.equal(forged.reason, 'id_mismatch')
  const moved = verifyLanding(l, DENSE + '\n另加一句 7% 的提升。')
  assert.equal(moved.ok, false)
  const bad = verifyLanding({ ...l, joints: [{ where: 'L404-L405', quote: 'x' }] })
  assert.equal(bad.ok, false)
  assert.equal(bad.reason, 'where_unresolvable')
})

test('land：normalizeObject 抹平换行差异，但保留行结构（行号才对得上）', () => {
  assert.equal(normalizeObject('a\r\nb\r\n'), 'a\nb')
  assert.equal(normalizeObject('a  \nb'), 'a\nb')
  assert.equal(normalizeObject(null), '')
})
