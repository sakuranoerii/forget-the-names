import test from 'node:test'
import assert from 'node:assert/strict'
import { createSparkTool } from '../lib/exploration.js'
import { renderAct3 } from '../lib/troupe.js'

const brief = '漂移是否可分辨？'
const act1_outputs = ['甲', '乙', '丙']
const reason = '只有第七组用了毫秒。'
const revise = '请查单位。\n【粉笔回传判定】: CHALK_RETURN_REQUIRED | 回传目标: 思维视角 2 | 结构依据: ' + reason
const swap = 'CLOSURE_SWAP_REQUIRED | 结构依据: ' + reason
const tool = createSparkTool()
const run = args => tool.execute({brief, ...args})

test('修订只带实际派发的稿号或补验身份，保留理由，正文不含姓名或机器判定', async () => {
  const prompts = new Set()
  for (const slot of [1, 2, 3, 4]) {
    const act2_critique = slot === 4 ? swap : revise.replace('视角 2','视角 ' + slot)
    const step = await run({action:'act3', act2_critique})
    assert.deepEqual(step.target_slots, [slot])
    const result = await run({action:'synthesize', session_token:step.session_token,
      act1_outputs, act2_critique, act3_outputs:['撤回，须复测。']})
    assert.ok(result.ok)
    assert.ok(result.prompt.includes(slot === 4 ? '独立补验' : '第' + slot + '稿'))
    assert.ok(result.prompt.includes(reason))
    assert.doesNotMatch(result.prompt, /粉笔回传判定|CHALK_RETURN_REQUIRED|CLOSURE_SWAP_REQUIRED|(?:sci|anc)\./)
    prompts.add(result.prompt)
  }
  assert.equal(prompts.size, 4)
})

test('同题并行派发互不串席，显式目标覆盖判定，派发冲突或缺稿要显式报错', async () => {
  const step = target_slots => run({action:'act3',act2_critique:revise,target_slots})
  const [a,b] = await Promise.all([step([3,1]),step([2])])
  const syn = (s,more={}) => run({action:'synthesize',session_token:s.session_token,
    act2_critique:revise,act1_outputs,act3_outputs:['来自一','来自三'],...more})
  assert.deepEqual(a.target_slots,[1,3])
  // 调用端修改回执不能改动保存的派发表。
  a.packets[0].slot = 2
  a.target_slots.pop()
  assert.equal((await syn(a,{act3_outputs:['只有一份']})).code,'revision_count_mismatch')
  assert.equal((await syn(a,{target_slots:[1,2]})).code,'revision_route_mismatch')
  assert.equal((await syn(a,{brief:'另一题'})).code,'revision_route_mismatch')
  assert.equal((await syn(a,{act2_critique:swap})).code,'revision_route_mismatch')
  assert.equal((await syn(b)).code,'revision_count_mismatch')
  assert.match((await syn(b,{act3_outputs:['来自二']})).prompt,/第2稿复核\n来自二/)
  assert.match((await syn(a)).prompt,/第1稿复核\n来自一[\s\S]+第3稿复核\n来自三/)
  assert.equal((await syn(a,{act3_outputs:[]})).has_act3,false)
})

test('补验与原稿复核同时派发，跨进程重放只标注预期路由', async () => {
  const args={act2_critique:swap,target_slots:[2]}
  const {session_token,packets}=await run({action:'act3',...args})
  assert.deepEqual(packets.map(x=>x.slot),[2,4])
  const data={...args,action:'synthesize',act1_outputs,act3_outputs:['修订甲','核查乙']}
  for(const token of [session_token,undefined]){
    const r=await run({...data,session_token:token})
    assert.match(r.prompt,/第2稿复核\n修订甲[\s\S]+独立补验\n核查乙/)
    assert.equal(r.revision_routing,token ? 'dispatched' : 'expected')
  }
  assert.equal((await run(data)).prompt,(await run({...data,session_token})).prompt)
  assert.equal((await run({...data,target_slots:[4]})).code,'invalid_target_slots')
  assert.match((await run({...data,target_slots:undefined})).prompt,/来源未确认/)
})

test('末行反引号不执行也不全退，引用和正常结论仍能共存', async () => {
  for(const marker of ['CONVERGED_AT_N_PLUS_1',revise.split('\n')[1],swap]){
    const quoted='请看下面。\n`'+marker+'`'
    const r=await run({action:'act3',act2_critique:quoted})
    assert.equal(r.code,'invalid_verdict_format')
    assert.deepEqual(r.packets,[])
    const good=await run({action:'act3',act2_critique:quoted+'\nCONVERGED_AT_N_PLUS_1'})
    assert.ok(good.converged)
  }
})

test('自建库没有独立补验人时报告缺席，不返回空的成功结果', () => {
  const r=renderAct3([{pid:'one'}],swap,brief,{pool:[{pid:'one'}]})
  assert.equal(r.ok,false)
  assert.equal(r.code,'missing_closure_seat')
})

test('点名模式交付完整题面，不指示进入不存在的审视阶段',async()=>{
  const q='请逐项核对。'.repeat(16)+'读数为 2.1。'
  const r=await run({brief:q,hosts:['sci.zhou-peiyuan']})
  assert.equal(r.mode,'address')
  assert.ok(r.text.includes(q))
  assert.doesNotMatch(r.text,/isolated_packets|原话：/)
})

test('无修订的合稿或辅助请求不替换本轮已经派发的审视者', async () => {
  const {session_token}=await run({action:'act3',act2_critique:revise})
  const args={session_token,include_receipt:true}
  for(const action of ['assist','synthesize']){
    const r=await run({...args,action,slot:4,act1_outputs,act2_critique:swap})
    assert.ok(r.ok)
    if (action === 'assist') assert.equal(r.role,'critic')
    else assert.notEqual(r.receipt.critic.role,'closure')
  }
  const data={...args,action:'synthesize',act1_outputs,act2_critique:revise}
  for(const act3_outputs of [[' '],[null],[''], '单稿']){
    assert.equal((await run({...data,act3_outputs})).code,'revision_count_mismatch')
  }
  const r=await run({...data,act3_outputs:['待复测']})
  assert.match(r.prompt,/第2稿复核/)
  assert.notEqual(r.receipt.critic.role,'closure')
})

test('自建卡库中同名审视者只读自建内容，重放也须有可用的补验者', async t => {
  const {mkdtempSync,mkdirSync,writeFileSync,rmSync} = await import('node:fs')
  const {tmpdir}=await import('node:os')
  const {join}=await import('node:path')
  const cardsDir=mkdtempSync(join(tmpdir(),'ftn-card-test-'))
  t.after(()=>rmSync(cardsDir,{recursive:true,force:true}))
  for (const d of ['build','lenses']) mkdirSync(join(cardsDir,d))
  const seat='sci.test_author', critic_pid='sci.lorenz'
  const cards=[seat,critic_pid].map(pid=>({pid,person:pid,group:'test',hooks:['LOCAL_ONLY_'+pid],entries:[]}))
  const write=(file,data)=>writeFileSync(join(cardsDir,file),JSON.stringify(data))
  write('build/personas.json',{schema_version:'spark/2',cards_version:'X',cards})
  write('lenses/manifest.json',{schema:'lenses-manifest/1',version:'X',count:1,lenses:[{pid:seat,lens_file:'lenses/test.md',source_layer:'lens_5d',region:'cn',domain:'test'}]})
  writeFileSync(join(cardsDir,'lenses/test.md'),'自建作者')
  const local=createSparkTool(()=>({cardsDir}))
  const req={brief,seat_pids:[seat],critic_pid}
  const a=await local.execute({...req,action:'act2',act1_outputs:['初稿']})
  assert.ok(a.ok)
  assert.ok(a.prompt.includes('LOCAL_ONLY_'+critic_pid))
  for (const action of ['act3','assist','synthesize']) {
    const r=await local.execute({...req,action,slot:2,act1_outputs:['初稿'],act2_critique:swap,act3_outputs:['补验']})
    assert.equal(r.code,'missing_closure_seat')
  }
})
