import test from 'node:test'
import assert from 'node:assert/strict'
import { createSparkTool } from '../lib/exploration.js'

const tool = createSparkTool()
const brief = '为什么两只钟只在交换位置后才出现偏差？'
const drafts = ['钟的温漂', '参考位置', '光路延迟']
const review = '请先交换两路读出系统，比较误差的方向。'
const run = (action, data = {}) => tool.execute({ brief, action, ...data })

test('审视和合稿均按实际席数拒绝缺稿、空白、错型及多稿，不移动席号或修改输入', async () => {
  const {session_token} = await run('render')
  const sparse = [...drafts]
  delete sparse[1]
  for (const action of ['act2', 'synthesize']) {
    for (const [code, values] of [
      ['draft_count_mismatch', [undefined, [], '一二三', drafts.slice(1), [...drafts, '多出来的稿']]],
      ['invalid_draft', [sparse, ...['', ' \n\t', null, {}, 0].map(v => [drafts[0], v, drafts[2]])]],
    ]) {
      for (const act1_outputs of values) {
        const r = await run(action, { session_token, hostCount:1, act1_outputs, act2_critique:review })
        assert.equal(r.ok, false)
        assert.equal(r.code, code)
        if (code === 'invalid_draft') assert.match(r.error, /act1_outputs\[1\]/)
        assert.equal(r.session_token, undefined)
        assert.equal(r.prompt, undefined)
        assert.ok(!r.text.includes(drafts[2]))
      }
    }
    const valid = await run(action, { session_token, act1_outputs:drafts, act2_critique:review })
    assert.equal(valid.ok, true)
    assert.ok(drafts.every(draft => valid.prompt.includes(draft)))
  }
})

test('单步审视可用一席，判定格式提示留在主持端，缺审视的合稿明确标注降级', async () => {
  const args = {hostCount:1, act1_outputs:['  待核：参考位置  ']}
  const r = await run('act2', args)
  assert.ok(r.ok)
  assert.ok(r.prompt.includes(args.act1_outputs[0]))
  assert.match(r.verdict_format, /plain-text/)
  assert.ok(!r.prompt.includes(r.verdict_format))
  assert.ok(!r.text.includes(r.verdict_format))
  for (const act2_critique of ['', '   ', undefined]) {
    const syn = await run('synthesize', {...args, act2_critique})
    assert.equal(syn.ok, true)
    assert.deepEqual(syn.host_warnings, ['missing_critique'])
    assert.doesNotMatch(syn.prompt, /missing_critique/)
  }
})

test('缺少审视全文不派发，未写目标时提示主持者确认，显式目标保持原意', async () => {
  for (const act2_critique of [undefined, '', '\n', null, 42, {verdict:'CONVERGED'}]) {
    const bad = await run('act3', {act2_critique})
    assert.equal(bad.code, 'missing_critique')
    assert.equal(bad.ok, false)
    assert.equal(bad.session_token, undefined)
    assert.deepEqual(bad.packets, [])
    assert.deepEqual(bad.target_slots, [])
    assert.equal(bad.converged, false)
  }
  for (const act2_critique of [review, review + '\nCHALK_RETURN_REQUIRED']) {
    const automatic = await run('act3', {act2_critique})
    assert.deepEqual(automatic.host_warnings, ['confirm_targets'])
    const manual = await run('act3', {act2_critique, target_slots:[2]})
    assert.equal(manual.host_warnings, undefined)
    assert.deepEqual(manual.packets, [automatic.packets[1]])
  }
})

test('行内判词即使只有判定词被引号包裹，也须先确认再重试，不能覆盖已有派发', async () => {
  const req = {act2_critique:review, target_slots:[2]}
  const {session_token} = await run('act3', req)
  for (const marker of ['CONVERGED_AT_N_PLUS_1', 'CHALK_RETURN_REQUIRED', 'CLOSURE_SWAP_REQUIRED']) {
    const act2_critique = review + '\nACT2_VERDICT: `' + marker + '`'
    const bad = await run('act3', {session_token, act2_critique})
    assert.equal(bad.code, 'invalid_verdict_format')
    assert.deepEqual(bad.packets, [])
  }
  const syn = await run('synthesize', {...req, session_token, act1_outputs:drafts, act3_outputs:['光路延迟已排除']})
  assert.equal(syn.revision_routing, 'dispatched')
  const retry = await run('act3', {session_token, act2_critique:review + '\nACT2_VERDICT: CONVERGED_AT_N_PLUS_1'})
  assert.equal(retry.converged, true)
  assert.equal(retry.host_warnings, undefined)
})
