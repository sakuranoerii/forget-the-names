// Exercise the DSH entry point and all five actions with fixed research notes.
import assert from 'node:assert/strict'
import { apply, inject } from '../index.js'

const tools = new Map()
const dispose = []
const ctx = {
  effect(fn) { dispose.push(fn()) },
  tools: {
    register(t) {
      assert.ok(!tools.has(t.name))
      tools.set(t.name, t)
      return () => tools.delete(t.name)
    },
  },
}

assert.deepEqual(inject, ['tools'])
apply(ctx, { exploreCompute: { get: () => 'adaptive' } })
assert.deepEqual([...tools.keys()], ['cognition_spark'])
const tool = tools.get('cognition_spark')
assert.deepEqual(tool.parameters.required, ['brief'])
assert.deepEqual(tool.parameters.properties.action.enum, ['render', 'act2', 'act3', 'synthesize', 'assist'])
const brief = '同一光源的两台探测器在短时间尺度上给出相反的相关性，怎样解释？'
const first = await tool.execute({ brief, seed: 42 })
assert.ok(first.ok)
assert.equal(first.receipt, null)
assert.equal(first.isolated_packets.length, 3)
assert.ok(first.isolated_packets.every(packet => packet.prompt.includes(brief)))
const { session_token } = first
assert.ok(session_token)
const run = async (action, data) => {
  const args = { action, brief, session_token, ...data }
  const result = await tool.execute(args)
  assert.ok(result.ok, result.error)
  assert.equal(result.session_token, session_token)
  assert.ok(tool.output.render(args, result).every(block => typeof block.text === 'string'))
  return result
}
const act1_outputs = ['检查计时基准', '考虑探测器死时间', '分开检验两个光路']
const act2 = await run('act2', { act1_outputs })
assert.ok(act1_outputs.every(line => act2.prompt.includes(line)))
const act2_critique = '还没有检查读出电路。\n【粉笔回传判定】: CHALK_RETURN_REQUIRED | 回传目标: 思维视角 2'
const act3 = await run('act3', { act2_critique })
assert.deepEqual(act3.target_slots, [2])
assert.equal(act3.packets.length, 1)
const act3_outputs = ['交换两路读出电路，观察效应跟随哪一侧。']
const final = await run('synthesize', { act1_outputs, act2_critique, act3_outputs })
assert.equal(final.schema, 'troupe-synthesis/1')
assert.ok(final.prompt.includes(act3_outputs[0]))
await run('assist', { slot: 1, phase: 'bottleneck' })
for (const off of dispose.reverse()) off()
assert.equal(tools.size, 0)
console.log('SMOKE PASS · 1 tool · 5 actions · 3 independent prompts · targeted revision · synthesis · unload')
