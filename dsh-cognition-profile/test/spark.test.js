import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { loadDigest, resolveDigestPath, rankKey, SparkDigestError, LAYER_NAMES } from '../lib/spark.js'

test('resolveDigestPath：默认定位到插件内置的 dsh-cards/build/personas.json', () => {
  const p = resolveDigestPath('')
  assert.ok(p && p.endsWith(join('dsh-cards', 'build', 'personas.json')), `实际 ${p}`)
})

test('resolveDigestPath：显式路径优先，且支持相对 cwd 的文件', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-cards-'))
  const file = join(dir, 'personas.json')
  writeFileSync(file, JSON.stringify({ schema_version: 'spark/1', cards: [] }), 'utf8')
  assert.equal(resolveDigestPath(file), file)
  const prev = process.cwd()
  process.chdir(dir)
  try {
    assert.equal(resolveDigestPath('personas.json'), file)
  } finally {
    process.chdir(prev)
  }
})

test('resolveDigestPath：默认只读内置卡库，覆盖路径必须由配置指定', () => {
  const root = mkdtempSync(join(tmpdir(), 'dsh-cards-root-'))
  mkdirSync(join(root, 'build'))
  const file = join(root, 'build', 'personas.json')
  writeFileSync(file, JSON.stringify({ schema_version: 'spark/2', cards: [] }), 'utf8')
  assert.notEqual(resolveDigestPath(''), file)
  assert.equal(resolveDigestPath(root), file)
  assert.equal(resolveDigestPath(join(root, 'missing')), null)
})

test('loadDigest：检查摘要格式，区分格式错误与路径错误', () => {
  const dir = mkdtempSync(join(tmpdir(), 'dsh-digest-'))
  const good = join(dir, 'good.json')
  writeFileSync(good, JSON.stringify({ schema_version: 'spark/1', cards_version: '1.0.0', cards: [] }), 'utf8')
  assert.equal(loadDigest(good).cards_version, '1.0.0')
  assert.equal(loadDigest(good), loadDigest(good), '同文件第二次读走缓存')
  const bad = join(dir, 'bad.json')
  writeFileSync(bad, JSON.stringify({ schema_version: 'recall2/1', cards: [] }), 'utf8')
  assert.throws(() => loadDigest(bad), (err) => err instanceof SparkDigestError && /spark\/1/.test(err.message))
  assert.throws(() => loadDigest(join(dir, 'nope.json')), (err) => err instanceof SparkDigestError)
  assert.throws(() => loadDigest(null), (err) => err instanceof SparkDigestError && /cardsDir/.test(err.message))
})

test('rankKey：同输入同键，seed/pid 不同则不同', () => {
  const a = rankKey('brief', 'sci.feynman', 0)
  assert.equal(a, rankKey('brief', 'sci.feynman', 0))
  assert.notEqual(a, rankKey('brief', 'sci.feynman', 1))
  assert.notEqual(a, rankKey('brief', 'sci.curie', 0))
  assert.notEqual(a, rankKey('brief2', 'sci.feynman', 0))
})

test('内置卡库：165 张科学家卡，只含 sci/anc 两类，无死字段 risky', () => {
  const digest = loadDigest(resolveDigestPath(''))
  const cards = digest.cards || []
  assert.equal(cards.length, 165, '内置卡库应正好 165 张（sci 137 + anc 28）')
  for (const c of cards) {
    assert.match(c.pid, /^(sci|anc)\./, `不允许的 pid：${c.pid}`)
    assert.ok(c.group === 'sci' || c.group === 'anc', `group 必须归一为 sci/anc，${c.pid} = ${c.group}`)
    assert.ok(!Object.prototype.hasOwnProperty.call(c, 'risky'), `${c.pid} 仍带死字段 risky`)
    assert.ok(Array.isArray(c.entries) && c.entries.length >= 1, `${c.pid} 没有发言摘要`)
    assert.ok(Array.isArray(c.hooks), `${c.pid} 缺 hooks`)
    for (const e of c.entries) {
      assert.ok(e.layer in LAYER_NAMES, `${c.pid} 的条目层 ${e.layer} 不在五层内`)
      assert.ok(String(e.text || '').trim(), `${c.pid}/${e.eid} 条目没有 text`)
    }
  }
  const sci = cards.filter(c => c.group === 'sci').length
  const anc = cards.filter(c => c.group === 'anc').length
  assert.equal(sci, 137)
  assert.equal(anc, 28)
  const excluded = cards.filter(c => c.excluded).map(c => c.pid)
  assert.ok(excluded.length === 1, `被排除的卡应只有 persona_eligible=false 的那张，实际 ${excluded.join(',')}`)
  assert.ok(!excluded.includes('sci.feynman'))
})

test('五层名齐全：L1/L2/L3/L4/L6', () => {
  assert.deepEqual(Object.keys(LAYER_NAMES).sort(), ['L1', 'L2', 'L3', 'L4', 'L6'])
  assert.equal(LAYER_NAMES.L4, '不肯做')
})
