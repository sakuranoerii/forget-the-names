import test from 'node:test'
import assert from 'node:assert/strict'
import { parseAct2Verdict, renderAct3, renderSynthesis, stripAct2VerdictLine } from '../lib/troupe.js'

const done = '【粉笔回传判定】: CONVERGED_AT_N_PLUS_1'
const swap = 'CLOSURE_SWAP_REQUIRED | 结构依据: 量纲不闭合'
const revise = 'CHALK_RETURN_REQUIRED | 回传目标: 思维视角 2 | 结构依据: 不闭合'
const seats = [{}, {}, {}]

test('正文引述旧收敛判定不会跳过本轮重推', () => {
  const text = '上轮写过' + done + '\n本轮需独立重推，暂不收敛。'
  const act = renderAct3(seats, text, '原理是什么')
  assert.equal(act.verdict.status, 'unspecified')
  assert.equal(act.converged, false)
  assert.deepEqual(act.target_slots, [1, 2, 3])
  assert.equal(stripAct2VerdictLine(text), text)
})

test('正文、引号、代码及无效的末行既不触发裁决也不抹掉正文', () => {
  for (const text of [
    '此前说过' + done,
    done + '\n暂时无法确认。',
    '上轮建议 ' + swap,
    '“' + done + '”',
    '> ' + swap,
    '引用：\n> ' + revise,
    '例子\n    ' + done,
    '例子\n\t' + swap,
    '示例\n`' + done + '`',
    '示例\n```md\n' + done + '\n```',
    '示例\n```json\n' + swap,
    '示例\n~~~~\n~~~\n' + done,
    done + '_OLD',
    done + ' 已失效',
    done + ' | CHALK_RETURN_REQUIRED',
    'CLOSURE_SWAP_REQUIRED: 否',
    'CLOSURE_SWAP_REQUIRED: NO',
    'CLOSURE_SWAP_REQUIRED: FALSE',
    'CLOSURE_SWAP_REQUIRED: 0',
    'CLOSURE_SWAP_REQUIRED | 结构依据:',
  ]) {
    const v = parseAct2Verdict(text, 3)
    assert.equal(v.status, 'unspecified', text)
    assert.equal(v.needs_closure_swap, false, text)
    assert.deepEqual(v.target_slots, [], text)
    assert.equal(stripAct2VerdictLine(text), text)
  }
})

test('最后独立判定优先，正文历史判定及代码样例保留', () => {
  const old = '前次记录\r\n' + swap + '\r\n```\r\n' + revise + '\r\n```'
  const text = old + '\r\n**' + done + '**  \r\n\r\n'
  const v = parseAct2Verdict(text)
  assert.equal(v.converged, true)
  assert.equal(v.needs_closure_swap, false)
  assert.equal(stripAct2VerdictLine(text), old)
  const quoted = done + '\n> 【粉笔回传判定】: ' + swap
  const active = 'ACT2_VERDICT：' + revise + '，引用 CLOSURE_SWAP_REQUIRED 仅为历史记录'
  const decision = parseAct2Verdict(quoted + '\n\n' + active)
  assert.equal(decision.status, 'chalk_return_required')
  assert.equal(decision.needs_closure_swap, false)
  assert.deepEqual(decision.target_slots, [2])
  assert.equal(stripAct2VerdictLine(quoted + '\n\n' + active), quoted + '\n\n结构依据: 不闭合，引用 CLOSURE_SWAP_REQUIRED 仅为历史记录')
})

test('三类判定在明写、省略和多行引用中均留作原文，空行退出后才执行', () => {
  const body = '本轮证据有疑问，旧记录如下。\n\n> 上轮结论'
  for (const [marker, status, expected] of [
    [done, 'converged', []],
    [revise, 'chalk_return_required', [2]],
    [swap, 'closure_swap_required', [4]],
  ]) {
    for (const sep of ['\n> ', '\n', '\r\n继续引用上轮\r\n', '\n> > 嵌套记录\n']) {
      const source = body + sep + marker
      const act = renderAct3(seats, source, '', { closureSeat: {} })
      assert.equal(act.verdict.status, 'unspecified')
      assert.deepEqual(act.packets.map(x => x.slot), [1, 2, 3])
      assert.equal(stripAct2VerdictLine(source), source)
    }
    for (const sep of ['\n\n', '\r\n \t\r\n', '\n>\n', '\n## 本轮结论\n']) {
      const source = body + sep + marker
      const act = renderAct3(seats, source, '', { closureSeat: {} })
      assert.equal(act.verdict.status, status)
      assert.deepEqual(act.packets.map(x => x.slot), expected)
      assert.ok(stripAct2VerdictLine(source).startsWith(body))
      assert.ok(!stripAct2VerdictLine(source).includes(marker))
    }
  }
})

test('定向回传只取末行目标字段中的席次', () => {
  const line = '【粉笔回传判定】：CHALK_RETURN_REQUIRED | 回传目标：思维视角 3、1、3 | 结构依据: 视角 2 中有 |x|'
  const verdict = parseAct2Verdict(revise + '\n' + line, 3)
  assert.deepEqual(verdict.target_slots, [1, 3])
  assert.equal(verdict.reason, '视角 2 中有 |x|')
  assert.deepEqual(parseAct2Verdict('CHALK_RETURN_REQUIRED | 回传目标: 全部', 3).target_slots, [1, 2, 3])
  assert.deepEqual(parseAct2Verdict('CHALK_RETURN_REQUIRED | slots: 1, 2', 3).target_slots, [1, 2])
  assert.equal(parseAct2Verdict(swap).needs_closure_swap, true)
  assert.equal(parseAct2Verdict(done, 3, {current_verdict: {verdict:'CHALK_RETURN_REQUIRED', target_slots:[3]}}).status, 'chalk_return_required')
})

test('原生裸判定不会进入联合定稿，保留裸判定中的依据', () => {
  for (const line of [revise, swap]) {
    const payload = {act2Critique: '请核实。\n' + line}
    const text = renderSynthesis('测试问题', payload).prompt
    assert.doesNotMatch(text, /CHALK_RETURN_REQUIRED|CLOSURE_SWAP_REQUIRED/)
    assert.ok(text.includes('请核实。'))
    assert.ok(text.includes('不闭合'))
  }
  assert.equal(stripAct2VerdictLine('结论\n' + done), '结论')
  assert.equal(stripAct2VerdictLine('结论\n【粉笔回传判定】: ' + revise), '结论\n结构依据: 不闭合')
})

test('越界或误写席次整组报错，不静默扩大至全体或只保留部分席次', () => {
  for (const target of ['0', '4', '1、4', '1、-2', '2.5', 'X', '', '2e0']) {
    const text = 'CHALK_RETURN_REQUIRED | 回传目标: 思维视角 ' + target
    const act = renderAct3(seats, text)
    assert.equal(act.ok, false, text)
    assert.equal(act.code, 'invalid_target_slots', text)
    assert.deepEqual(act.packets, [])
  }
  for (const slots of [[4], [1, 4], [-1], [true], [2.5], ['错'], '2']) {
    const field = { verdict: 'CHALK_RETURN_REQUIRED', target_slots: slots }
    assert.equal(renderAct3(seats, '', '', { current_verdict: field }).code, 'invalid_target_slots')
    assert.equal(renderAct3(seats, '', '', { targetSlots: slots }).code, 'invalid_target_slots')
  }
  const bad = 'CHALK_RETURN_REQUIRED | 回传目标: 思维视角 5'
  assert.deepEqual(renderAct3(seats, bad, '', { targetSlots: [2] }).target_slots, [2])
  assert.deepEqual(renderAct3(seats, 'CHALK_RETURN_REQUIRED').target_slots, [1, 2, 3])
  assert.deepEqual(renderAct3(seats, done, '', { targetSlots: [2, '1', 2] }).target_slots, [1, 2])
})

test('列表内代码与普通代码均不控制路由，围栏关闭后再接受判定', () => {
  for (const item of ['- ', '+ ', '* ', '1. ', '2) ', '  2. - ']) {
    for (const fence of ['```', '~~~~']) {
      const sample = item + fence + 'text\n  ' + done
      assert.equal(parseAct2Verdict(sample).status, 'unspecified')
      assert.equal(stripAct2VerdictLine(sample), sample.trim())
      const closed = sample + '\n  ' + fence
      assert.equal(parseAct2Verdict(closed + '\n' + done).status, 'converged')
      assert.equal(stripAct2VerdictLine(closed + '\n' + done), closed.trim())
    }
  }
})

test('依据在前时也按指定席位路由，越界、重复或缺失目标值均不扩大到全体', () => {
  const prefix = 'CHALK_RETURN_REQUIRED | 结构依据: 先测 |x| | 回传目标: 思维视角 '
  const act = renderAct3(seats, prefix + '2')
  assert.deepEqual(act.target_slots, [2])
  assert.equal(act.verdict.reason, '先测 |x|')
  assert.equal(stripAct2VerdictLine(prefix + '2'), '结构依据: 先测 |x|')
  for (const tail of ['4', '2 | 回传目标: 1', '2 | slots: 3', '']) {
    const bad = renderAct3(seats, prefix + tail)
    assert.equal(bad.code, 'invalid_target_slots')
    assert.deepEqual(bad.packets, [])
  }
})

test('同一行的多条独立判词必须消解，不直接收敛、换席或退回所有席位', () => {
  for (const line of [
    done + ' | 结构依据: 另有争议 | ' + revise,
    revise + ' | ' + swap,
    swap + ' ｜ ' + done,
    swap + ' | ACT2_VERDICT: CLOSURE_SWAP_REQUIRED',
  ]) {
    const act = renderAct3(seats, line)
    assert.equal(act.code, 'ambiguous_verdict')
    assert.equal(act.converged, false)
    assert.equal(act.verdict.needs_closure_swap, false)
    assert.deepEqual(act.packets, [])
    assert.equal(stripAct2VerdictLine(line), line)
  }
})

test('两行判定的末行可否决补验，定稿只保留复核依据', () => {
  const first = 'VERDICT: REWORK\nCLOSURE_SWAP_REQUIRED: YES'
  const old = first + '\nREASON: 方向待核'
  const override = first + '\nCLOSURE_SWAP_REQUIRED: NO'
  assert.equal(parseAct2Verdict(old).needs_closure_swap, true)
  assert.equal(parseAct2Verdict(override).needs_closure_swap, false)
  assert.equal(stripAct2VerdictLine(override), '')
  const prompt = renderSynthesis('问题', { act2Critique: old }).prompt
  assert.doesNotMatch(prompt, /CLOSURE_SWAP_REQUIRED|VERDICT: REWORK|REASON:/)
  assert.ok(prompt.includes('方向待核'))
  assert.equal(stripAct2VerdictLine(first + '\n第三行漏掉了一个算符'), '第三行漏掉了一个算符')
  assert.equal(parseAct2Verdict(first + '\n' + done).status, 'converged')
})
