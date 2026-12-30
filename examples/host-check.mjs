// Run from a source checkout with Node.js >= 22. Synthetic text only.
// This checks host wiring. It does not call a model or rate scientific work.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createSparkTool } from '../dsh-cognition-profile/lib/exploration.js'

const tool = createSparkTool()
const spec = JSON.parse(readFileSync(new URL('../docs/cognition_spark.schema.json', import.meta.url)))
for (const k of ['name', 'description', 'parameters']) assert.deepEqual(tool[k], spec[k])
assert.deepEqual(tool.output.schema, spec.output.schema)

const brief = '怎样判断两个仪器的读数差异来自哪里？'
const material = 'FTN_FIXTURE_SOURCE_83'
const actions = new Set()
async function call(action, input) {
  const r = await tool.execute({ brief, action, ...input })
  assert.equal(r.ok, true, r.code || r.error)
  assert.deepEqual(r.host_warnings ?? [], [])
  if (input.session_token) assert.equal(r.session_token, input.session_token)
  actions.add(action)
  return r
}

async function run(verdict, expectedSlots, target_slots) {
  const first = await call('render', { seed: 42, material, allow_sampling: false })
  const { isolated_packets: packets, session_token } = first
  assert.ok(session_token)
  assert.equal(first.receipt, null)
  assert.equal(first.injection.mode, 'verbatim')
  assert.deepEqual(packets.map(p => p.slot), [1, 2, 3])

  // Model replies can finish out of order. Map the host's job ID to its slot
  // at dispatch time. Never ask a generated reply to identify its own author.
  const replies = new Map()
  for (const { slot, prompt } of [...packets].reverse()) {
    assert.ok(prompt.includes(material))
    replies.set(slot, 'FTN_FIXTURE_DRAFT_' + slot)
  }
  const act1_outputs = packets.map(p => replies.get(p.slot))
  const review = await call('act2', { session_token, act1_outputs })
  assert.ok(act1_outputs.every(t => review.prompt.includes(t)))
  assert.ok(!review.prompt.includes(material))

  const act2_critique = 'FTN_FIXTURE_REVIEW\n' + verdict
  const next = await call('act3', { session_token, act2_critique, target_slots })
  assert.deepEqual(next.packets.map(p => p.slot), expectedSlots)
  assert.equal(next.converged, expectedSlots.length === 0)

  const act3_outputs = []
  for (const p of next.packets) {
    assert.ok(p.prompt.includes('FTN_FIXTURE_REVIEW'))
    assert.ok(!p.prompt.includes(material))
    assert.ok(act1_outputs.every(t => !p.prompt.includes(t)))

    // If the author needs their old text in a fresh context, supply that
    // slot's exact reply separately. A new verifier receives no other draft here.
    const authorText = p.is_closure_swap ? null : replies.get(p.slot)
    if (p.is_closure_swap) {
      const help = await call('assist', { session_token, slot: p.slot, phase: 'review' })
      assert.equal(help.role, 'closure')
    } else {
      assert.equal(authorText, act1_outputs[p.slot - 1])
    }
    act3_outputs.push('FTN_FIXTURE_FOLLOWUP_' + p.slot)
  }
  const final = await call('synthesize', { session_token, act1_outputs, act2_critique, act3_outputs })
  for (const t of [...act1_outputs, 'FTN_FIXTURE_REVIEW', ...act3_outputs]) assert.ok(final.prompt.includes(t))
  assert.ok(!final.prompt.includes(material))
  assert.equal(final.has_act3, expectedSlots.length > 0)
  if (final.has_act3) assert.equal(final.revision_routing, 'dispatched')
  return { decision: next.verdict.status, followup_slots: expectedSlots, synthesis_ready: true }
}

const cases = [
  await run('CONVERGED_AT_N_PLUS_1', []),
  await run('CHALK_RETURN_REQUIRED | 回传目标: 思维视角 2 | 结构依据: 核对第二稿', [2]),
  await run('CLOSURE_SWAP_REQUIRED | 结构依据: 核对单位', [4]),
  // An explicit request for authors is separate from the extra verifier.
  await run('CLOSURE_SWAP_REQUIRED | 结构依据: 核对单位', [1, 3, 4], [3, 1])
]
assert.equal(actions.size, 5)
console.log(JSON.stringify({ fixture: true, model_calls: 0, schema_matches: true, cases }, null, 2))
