import test from 'node:test'
import assert from 'node:assert/strict'
import { createSparkTool } from '../lib/exploration.js'
import { resolveSessionToken } from '../lib/troupe.js'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const tool = createSparkTool()
const brief = '怎样判断时钟漂移和被测光源的漂移？'
const marker = 'END_MARKER_9cdfb'
const material = Array.from({ length: 1600 }, (_, i) =>
  (i % 10 === 0 ? '## 第' + i + '节\n' : '') + '实验中第' + i + '次采样出现2.4ms时钟漂移。'
).join('\n').slice(0, 30383 - marker.length) + marker

test('只接受已定义的探索操作和非空问题', async () => {
  for (const args of [null, {}, {brief: '  '}]) assert.equal((await tool.execute(args)).code, 'empty_brief')
  assert.equal((await tool.execute({ brief, action: 'unknown' })).code, 'unsupported_action')
  assert.equal(tool.parameters.properties.allow_sampling.type, 'boolean')
  assert.equal(tool.parameters.properties.material_max_chars.type, 'integer')
})

test('默认提示不暴露席位标识，显式回执可核对资料库', async () => {
  const base = await tool.execute({ brief })
  assert.equal(base.receipt, null)
  assert.deepEqual(base.cards, [])
  assert.ok(base.isolated_packets.every(x => !/\b(?:sci|anc)\./.test(x.prompt)))
  const ref = await tool.execute({ brief, include_receipt: true })
  assert.deepEqual(base.isolated_packets, ref.isolated_packets)
  const { cards, lenses, pool } = ref.receipt.health
  assert.deepEqual([cards, lenses, pool], [165, 65, 182])
})

test('超限有明确错误，调高上限后原样读取', async () => {
  const denied = await tool.execute({ brief, material })
  assert.equal(denied.kind, 'material_too_large')
  assert.ok(!JSON.stringify(tool.output.render({}, denied)).includes(marker))
  const full = await tool.execute({ brief, material, material_max_chars: 40000 })
  assert.equal(full.injection.mode, 'verbatim')
  assert.ok(full.isolated_packets.every(x => x.prompt.includes(material)))
})

test('显式抽样仅传选中片段，包括工具的结构化返回值', async () => {
  for (const include_receipt of [false, true]) {
    const args = { brief, material, allow_sampling: true, include_receipt }
    const r = await tool.execute(args)
    assert.ok(r.ok)
    assert.equal(r.injection.mode, 'sampled')
    assert.equal(r.injection.joints_included, 120)
    assert.equal(r.landing, null)
    assert.equal(r.landing_summary.chars, material.length)
    assert.ok(!JSON.stringify(tool.output.render(args, r)).includes(marker))
  }
  const sparse = await tool.execute({ brief, material: '无关的背景填充段落。'.repeat(2000), allow_sampling: true })
  assert.equal(sparse.kind, 'material_unlanded')
})

test('交错运行可用各自令牌复原席位，错误令牌不能换人继续', async () => {
  const a = await tool.execute({ brief, seed: 42, include_receipt: true })
  const b = await tool.execute({ brief: '解释超导转变', seed: 4, include_receipt: true })
  assert.notEqual(a.session_token, b.session_token)
  for (const r of [a,b,a]) {
    const again = await tool.execute({ brief, session_token: r.session_token, seed: 0, include_receipt: true })
    const state = resolveSessionToken(again.session_token).state
    assert.deepEqual(state.seat_pids, r.receipt.seats.map(s => s.pid))
    assert.equal(state.critic_pid, r.receipt.critic.pid)
  }
  assert.equal((await tool.execute({ brief, session_token: 'invalid' })).ok, false)
})

test('五类介绍人可点名，辅助选项按席位与阶段读取', async () => {
  assert.equal((await tool.execute({ brief, mode: 'address' })).hosts.length, 5)
  const sample = await tool.execute({brief, seat_pids:['sci.shannon'], include_receipt: true})
  const run = opts => tool.execute({ brief, session_token:sample.session_token, action:'assist', slot:1, ...opts })
  assert.equal((await run({phase:'bottleneck'})).items.length, 2)
  assert.equal((await run({phase:'review'})).items.length, 1)
  assert.equal((await run({slot:5})).code, 'invalid_slot')
})

test('单次命令和工具使用相同的群像与题面', async () => {
  const cli = fileURLToPath(new URL('../scripts/explore.mjs', import.meta.url))
  const req = {brief, seed:137}
  const output = JSON.parse(execFileSync(process.execPath, [cli], {input:JSON.stringify(req), encoding:'utf8'}))
  assert.deepEqual(output.isolated_packets, (await tool.execute(req)).isolated_packets)
  assert.ok(!('session_token' in output))
})
