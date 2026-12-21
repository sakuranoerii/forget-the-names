import assert from 'node:assert/strict'
import { loadDigest, resolveDigestPath } from '../lib/spark.js'
import {
  loadPool,
  runTroupe,
  renderAct2,
  renderAct3,
  renderSynthesis,
  assistTroupe,
  issueSessionToken,
  resolveSessionToken,
  stripAct2VerdictLine,
} from '../lib/troupe.js'
import { resolveGear } from '../lib/compute.js'

const digestPath = resolveDigestPath()
const digest = loadDigest(digestPath)

console.log('=== Scientific exploration ===')

// T1: Pool merges 165 canonical cards + 65 de-labeled 5D lenses
const pool = loadPool(digest)
const lenses5d = pool.filter(x => x.source_layer === 'lens_5d' || x.source_layer === 'hybrid')
assert.ok(digest.cards.length >= 165, `Expected >=165 canonical cards, got ${digest.cards.length}`)
assert.equal(lenses5d.length, 65, `Expected 65 5D lenses, got ${lenses5d.length}`)
console.log(`  [PASS] T1. loadPool merges ${digest.cards.length} canonical cards + ${lenses5d.length} de-labeled 5D lenses (pool=${pool.length})`)

// T2: Default orthogonal_with_quota hidden mode has zero name/pid leakage
const brief = '低温微腔中出现反常退相干抑制，传统热浴模型失效，请从第一性原理与守恒约束重审。'
const tRes = runTroupe(digest, brief, { seed: 42 })
assert.equal(tRes.mode, 'orthogonal_with_quota')
assert.equal(tRes.visibility, 'hidden')
assert.equal(tRes.ensemble.seats.length, 3)
assert.ok(tRes.critic && tRes.critic.pid)
assert.equal(tRes.isolated_packets.length, 3)
for (const pkt of tRes.isolated_packets) {
  assert.ok(!pkt.prompt.includes('sci.'), 'isolated_packet must not leak pid')
  assert.ok(!pkt.prompt.includes('anc.'), 'isolated_packet must not leak anc pid')
  assert.ok(!pkt.prompt.includes('第一幕'), 'isolated_packet must be stage-play free')
}
console.log('  [PASS] T2. Default 3+1 orthogonal hidden routing: zero pid/name/stage-play leaks')

// T3: Session token round-trip
const tok = issueSessionToken({
  seat_pids: tRes.ensemble.seats.map(s => s.pid),
  critic_pid: tRes.critic.pid,
  mode: tRes.mode,
  visibility: tRes.visibility,
  seed: 42,
  count: 3,
})
const dec = resolveSessionToken(tok)
assert.equal(dec.ok, true)
assert.deepEqual(dec.state.seat_pids, tRes.ensemble.seats.map(s => s.pid))
assert.equal(dec.state.critic_pid, tRes.critic.pid)
console.log('  [PASS] T3. session_token cross-turn lock round-trip')

// T4: Cold critic (Act 2) + verdict strip + Act 3 shell-free substitution
const act2 = renderAct2(tRes.critic, ['视角1分析...', '视角2分析...', '视角3分析...'], brief, { seed: 42, visibility: 'hidden' })
assert.ok(act2.prompt && !act2.prompt.includes('sci.'))
const stripped1 = stripAct2VerdictLine('正文内容\n【粉笔回传判定】: CONVERGED_AT_N_PLUS_1')
const stripped2 = stripAct2VerdictLine('正文内容\nACT2_VERDICT: CHALK_RETURN_REQUIRED | 回传目标: 思维视角 1')
assert.ok(!stripped1.includes('CONVERGED_AT_N_PLUS_1'))
assert.ok(!stripped2.includes('ACT2_VERDICT'))
const act3 = renderAct3(tRes.ensemble.seats.map(s => s.card), '独立审视指出隐含热平衡假设', brief, { seed: 42, visibility: 'hidden', targetSlots: [1] })
assert.ok(act3.text && act3.text.length > 50)
console.log('  [PASS] T4. Act 2 cold critic, verdict stripping & Act 3 shell-free substitution')

// T5: renderSynthesis lossless single-voice decoding contract
const syn = renderSynthesis(brief, {
  act1Outputs: ['视角1：指出非马尔可夫记忆核', '视角2：指出守恒流边界', '视角3：指出测量反作用'],
  act2Critique: '独立审视：三者共同忽略了有限温度浴带宽截断\nACT2_VERDICT: CONVERGED_AT_N_PLUS_1',
  act3Outputs: [],
}, { maxChars: 1200 })
assert.equal(syn.schema, 'troupe-synthesis/1')
assert.ok(syn.prompt.includes('1200'))
assert.ok(!syn.prompt.includes('ACT2_VERDICT'))
console.log('  [PASS] T5. renderSynthesis (troupe-synthesis/1) lossless single-voice contract')

// T6: Module 2 on-demand assistTroupe
const seatItem = pool.find(x => x.pid === 'sci.shannon')
const assist = assistTroupe(seatItem, 'bottleneck', { visibility: 'hidden', slot: 1 })
assert.ok(assist && Array.isArray(assist.items) && assist.items.length > 0)
console.log('  [PASS] T6. On-demand Module 2 assistTroupe returns bottleneck operators')

// T7: Compute monotonic state machine
const g0 = resolveGear({ brief: '概念讨论一下守恒律' }, { exploreCompute: 'adaptive' })
assert.equal(g0.ok, true)
assert.equal(g0.gear.tier, 'L0')
const gL2Deny = resolveGear({ brief: '大规模蒙特卡洛模拟', tier: 'L2', approved: false }, { exploreCompute: 'adaptive' })
assert.equal(gL2Deny.gear.tier, 'L1')
