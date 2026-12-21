import test from 'node:test'
import assert from 'node:assert/strict'
import { createSparkTool } from '../lib/exploration.js'
import { loadLensesAsset, stripLensHeader, runTroupe, issueSessionToken } from '../lib/troupe.js'

const tool = createSparkTool()
const run = args => tool.execute({ brief: '原理是什么', ...args })
const swap = { action: 'act3', act2_critique: 'CLOSURE_SWAP_REQUIRED | 结构依据: 量纲不闭合' }
const act1_outputs = ['计时器单位', '温度漂移', '读出增益']
const assist = (session_token, slot = 4, phase = 'review') => run({ action:'assist', session_token, slot, phase })

test('回执和辅助资料跟随补验人，新一轮审视恢复原席', async () => {
  const start = await run({ visibility:'named' })
  const session_token = start.session_token
  const original = start.receipt.critic.pid
  const r = await run({ session_token, ...swap })
  assert.equal(r.receipt.original_critic.pid, original)
  assert.equal(r.receipt.critic.slot, 4)
  assert.notEqual(r.receipt.critic.pid, original)
  assert.equal(r.packets[0].is_closure_swap, true)
  const help = await assist(session_token)
  assert.equal(help.role, 'closure')
  assert.equal(help.pid, r.receipt.critic.pid)
  assert.equal((await assist(session_token, 1)).pid, start.receipt.seats[0].pid)
  const syn = await run({ session_token, action:'synthesize', act1_outputs, act2_critique:swap.act2_critique })
  assert.equal(syn.receipt.critic.pid, help.pid)
  const incomplete = await run({ session_token, action:'act2', act1_outputs:['先到一份稿件'] })
  assert.equal(incomplete.code, 'draft_count_mismatch')
  assert.equal((await assist(session_token)).pid, help.pid)
  const review = await run({ session_token, action:'act2', act1_outputs })
  assert.match(review.role_label, /^独立视角 4/)
  assert.equal(review.pid, original)
  assert.equal((await assist(session_token)).pid, original)
})

test('两次同题、同种子、同名单的会话，各自保存当前补验状态', async () => {
  const start = () => run({ visibility:'named', seed:7 })
  const [a, b] = await Promise.all([start(), start()])
  assert.deepEqual(a.receipt, b.receipt)
  assert.notEqual(a.session_token, b.session_token)
  const swapped = await run({ session_token:a.session_token, ...swap })
  assert.equal((await assist(b.session_token)).pid, b.receipt.critic.pid)
  assert.equal((await assist(a.session_token)).pid, swapped.receipt.critic.pid)
  await run({ session_token:a.session_token, action:'act3', act2_critique:'【粉笔回传判定】: CONVERGED_AT_N_PLUS_1' })
  assert.equal((await assist(a.session_token)).pid, a.receipt.critic.pid)
})

test('隐名模式下按完整经历和两类算子内容核对补验席，覆盖 1、3、8 席', async () => {
  const { texts, auxBank } = loadLensesAsset()
  const content = items => items.map(({id,...body}) => body)
  for (const n of [1, 3, 8]) {
    const {session_token} = await run({ hostCount:n, seed:42 })
    const swapped = await run({ session_token, ...swap })
    assert.equal(swapped.receipt, null)
    const audited = await run({ session_token, ...swap, include_receipt:true })
    const expected = audited.receipt.critic.pid
    assert.deepEqual(swapped.packets, audited.packets)
    assert.equal(swapped.packets[0].slot, n + 1)
    assert.ok(swapped.packets[0].prompt.includes(stripLensHeader(texts[expected])))
    for (const phase of ['review', 'bottleneck']) {
      const r = await assist(session_token, n + 1, phase)
      assert.equal(r.role, 'closure')
      assert.equal(r.pid, undefined)
      assert.equal(r.receipt, undefined)
      const bank = auxBank[expected]
      assert.deepEqual(content(r.items), content(phase === 'review' ? bank.postDraftVetoes : bank.bottleneckOperators))
      assert.ok(!JSON.stringify(r).includes(expected))
    }
  }
})

test('无令牌时重放审视稿，接续首个返回的令牌仍是同一人', async () => {
  const args = { visibility:'named', seed:42, act2_critique:swap.act2_critique }
  const ref = await run({ ...args, action:'act3' })
  for (const action of ['assist', 'synthesize']) {
    const r = await run({ ...args, action, slot:4, act1_outputs })
    assert.equal(r.receipt.critic.pid, ref.receipt.critic.pid)
    assert.equal((await assist(r.session_token)).pid, ref.receipt.critic.pid)
  }
})

test('明确指定的名单不能因为找不到、重复或自审而被静默替换', async () => {
  const id = 'sci.shannon'
  for (const seat_pids of [[id,id], ['unknown'], [id, 'absent']]) {
    assert.equal((await run({ seat_pids })).code, 'invalid_seat_pids')
  }
  for (const critic_pid of [id, 'absent']) {
    assert.equal((await run({ seat_pids:[id], critic_pid })).code, 'invalid_critic_pid')
  }
})

test('点名模式对隐名和材料请求给出明确错误，不回传姓名或材料', async () => {
  const material = '不应出现在任何返回块中的材料'.repeat(2000)
  for (const address of [{ mode:'address' }, { hosts:['west-modern'] }]) {
    const conflict = await run({ ...address, visibility:'hidden' })
    assert.equal(conflict.code, 'unsupported_visibility_for_mode')
    assert.ok(!conflict.hosts)
    const r = await run({ ...address, material, allow_sampling:true })
    assert.equal(r.code, 'unsupported_material_for_mode')
    assert.ok(!JSON.stringify(tool.output.render({},r)).includes(material.slice(0,12)))
  }
})

test('原材料只在第一轮处理，不影响审视与合稿', async () => {
  const {session_token} = await run({})
  for (const action of ['act2','synthesize']) {
    const args = {session_token, action, act1_outputs:['一','二','三']}
    const r = await run({...args, material:'未读材料'.repeat(5000)})
    assert.equal(r.ok,true)
    assert.deepEqual(r,await run(args))
  }
})

test('传入换人判词但请求本身失败，下一次查询不改变角色或算子', async () => {
  const {session_token} = await run({})
  const original = await assist(session_token)
  for (const bad of [{slot:5}, {slot:4, phase:'absent'}]) {
    const r = await run({session_token, action:'assist', act2_critique:swap.act2_critique, ...bad})
    assert.equal(r.ok, false)
    assert.deepEqual(await assist(session_token), original)
  }
})

test('单对象调用使用内置卡库，指定席数与工具一致', async () => {
  const opts = { brief:'原理是什么', seed:42 }
  const two = runTroupe({...opts, seats:2})
  assert.equal(two.receipt.health.pool, 182)
  assert.equal(two.ensemble.seats.length, 2)
  assert.deepEqual(two.isolated_packets, (await run({...opts,hostCount:2})).isolated_packets)
})

test('失败的无令牌请求不占用存储，也不挤掉最老的有效补验会话', async () => {
  const { session_token } = await run({hostCount:1})
  await run({session_token, ...swap})
  const previous = await assist(session_token, 2)
  assert.equal(previous.role, 'closure')
  for (let i=0; i<511; i++) issueSessionToken()
  for (const bad of [
    {action:'assist', slot:5},
    {action:'assist', slot:1, phase:'unknown'},
    {action:'act3', act2_critique:'CHALK_RETURN_REQUIRED | 回传目标: 思维视角 8'},
  ]) {
    const r = await run(bad)
    assert.equal(r.ok,false)
    assert.equal(r.session_token,undefined)
    assert.deepEqual(await assist(session_token, 2),previous)
  }
  issueSessionToken()
  assert.equal((await assist(session_token, 2)).code,'expired_session_token')
})
