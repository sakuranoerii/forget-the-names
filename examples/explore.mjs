// Manual example. Only the host or reader sends a prompt to a model.
// Each run gets its own local folder. Existing work is never overwritten.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { basename, join, resolve } from 'node:path'
import { createSparkTool } from '../dsh-cognition-profile/lib/exploration.js'

const sample = '设想我们生活在一颗终年被厚云笼罩的行星上，从地面看不到任何天体。相隔很远的几处海岸都有潮汐，涨落的周期相近，高潮的时刻却各不相同。潮差也有规律地时大时小。有人据此提出，这颗行星有一颗卫星。单凭潮汐记录，这个猜想能走多远？如果还能在地面做一种观测，你会选什么？'
const root = resolve('.ftn-runs')
const [arg, id, ...extra] = process.argv.slice(2)
const resume = arg === '--resume'
if (extra.length || (resume ? !/^run-[a-zA-Z0-9]{6}$/.test(id ?? '') : id !== undefined) || arg === '--help') {
  console.log('node examples/explore.mjs ["your question"]\nnode examples/explore.mjs --resume run-XXXXXX')
  process.exit(arg === '--help' ? 0 : 2)
}

mkdirSync(root, {recursive: true, mode: 0o700})
const dir = resume ? join(root, id) : mkdtempSync(join(root, 'run-'))
const read = name => readFileSync(join(dir, name), 'utf8')
function keep(name, text) {
  const file = join(dir, name)
  if (!existsSync(file)) writeFileSync(file, text, {flag: 'wx', mode: 0o600})
  if (read(name) !== text) throw new Error('Existing prompt differs. Start a new run. 已有提示与当前输入不一致。请另开一轮。 ' + file)
}
const brief = resume ? read('question.txt') : (arg ?? sample)
if (!brief.trim()) throw new Error('Empty question / 问题不能为空')
keep('question.txt', brief)
console.log(dir)
const tool = createSparkTool()
async function call(action, data = {}) {
  const r = await tool.execute({brief, seed: 42, action, ...data})
  if (!r.ok) throw new Error(r.error || r.code)
  return r
}
function collect(pairs) {
  const responses = []
  for (const [name, text] of pairs) {
    const prompt = name + '.prompt.md'
    const reply = name + '.reply.md'
    keep(prompt, text)
    if (!existsSync(join(dir, reply))) keep(reply, '')
    const answer = read(reply)
    if (!answer.trim()) console.log(prompt + '  →  ' + reply)
    else responses.push(answer)
  }
  if (responses.length < pairs.length) {
    console.log('每份提示单独交给模型，把回答存入同名 reply 文件，再运行下行命令。')
    console.log('Send each prompt separately. Save each response in its matching reply file, then run')
    console.log('node examples/explore.mjs --resume ' + basename(dir))
    process.exit(0)
  }
  return responses
}
const {isolated_packets, session_token} = await call('render')
const act1_outputs = collect(isolated_packets.map(p => ['draft-' + p.slot, p.prompt]))
const review = await call('act2', {session_token, act1_outputs})
const [act2_critique] = collect([['review', review.prompt]])
const revision = await call('act3', {session_token, act2_critique})
if (revision.verdict.status === 'unspecified' ||
    (revision.verdict.status === 'chalk_return_required' && !revision.verdict.target_slots.length)) {
  console.error('请先在 review.reply.md 核对末行判定。回传请写明确的席号或“回传目标: 全部”，再用同一命令续跑。')
  console.error('Check the final decision line in review.reply.md. For revisions, specify the slot numbers or “回传目标: 全部”, then resume.')
  process.exit(1)
}
const act3_outputs = collect(revision.packets.map(p => ['revision-' + p.slot, p.prompt]))
const result = await call('synthesize', {session_token, act1_outputs, act2_critique, act3_outputs})
collect([['synthesis', result.prompt]])
console.log('定稿已保存 / Final answer saved in ' + join(dir, 'synthesis.reply.md'))

