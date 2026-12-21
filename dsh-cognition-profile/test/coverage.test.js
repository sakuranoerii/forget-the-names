import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createSparkTool } from '../lib/exploration.js'
import { land, sampleForPrompt, verifyLanding } from '../lib/material.js'
import { runTroupe } from '../lib/troupe.js'

const tool = createSparkTool()
const brief = '如何区分信号与漂移？'
const options = { brief, material_max_chars: 1200, allow_sampling: true }

// 用原文和未读区间独立重建注入的正文，不依赖分段器的统计结果。
function included(source, injection) {
  assert.equal(injection.chars_total, source.length)
  assert.equal(injection.truncated, injection.dropped.length > 0)
  let offset = 0
  let body = ''
  for (const [from, to] of injection.dropped) {
    assert.ok(offset <= from && from < to && to <= source.length)
    body += source.slice(offset, from)
    offset = to
  }
  body += source.slice(offset)
  assert.equal(injection.chars_included, body.length)
  return body
}

test('关节全部选中也可能漏掉标题，行号和排版不计入已读字符', async () => {
  const parts = Array.from({ length: 40 }, (_, i) => '实验 ' + i + '，实测误差为 1.34，显著异常。')
  const material = parts.map((s, i) => '## 独立实验' + i + '\n' + s).join('\n')
  for (const include_receipt of [false, true]) {
    const args = { ...options, material, include_receipt }
    const r = await tool.execute(args)
    assert.equal(r.ok, true)
    const a = r.injection
    assert.equal(a.joints_included, a.joints_total)
    assert.equal(a.dropped.length, 40)
    assert.equal(a.chars_total, 1299)
    assert.equal(a.chars_included, 870)
    assert.equal(included(material, a), parts.join(''))
    for (const { prompt } of r.isolated_packets) {
      assert.match(prompt, /未读区间声明.*429/)
      for (const part of parts) assert.ok(prompt.includes(part))
    }
    assert.ok(!JSON.stringify(tool.output.render(args, r)).includes('独立实验'))
    if (include_receipt) assert.deepEqual(r.receipt.injection, a)
  }
})

test('零基半开区间对应未经归一化的输入，重复引文只记实际注入的位置', async () => {
  const entry = '温度 4.2 K  \t\r\n并在 3 个时刻采样。'
  const material = '\n\r\n## A。隐藏标题2\r' + entry + '\r\n' + entry + '\r\n' + '无读数。'.repeat(320) + '  \n'
  const r = await tool.execute({ ...options, material })
  assert.equal(included(material, r.injection), entry)
  const start = material.indexOf(entry)
  assert.deepEqual(r.injection.dropped, [[0, start], [start + entry.length, material.length]])
  assert.ok(r.isolated_packets[0].prompt.includes('[L4-L5] ' + entry))
  assert.ok(!JSON.stringify(r).includes('隐藏标题'))
})

test('长引文和含行末空白的引文均不能拆开代理对', () => {
  const text = '1'.repeat(159) + '🪐' + '观测2。'
  const first = land({ object: text })
  assert.equal(first.joints[0].quote, '1'.repeat(159))
  assert.equal(first.joints[1].quote, '🪐观测2。')
  const source = '观测1' + ' '.repeat(234) + '\r\n🪐误差为2。'
  const sample = sampleForPrompt(source, land({ object: source }), 1)
  assert.equal(sample.charsIncluded, source.length - 234)
  assert.deepEqual(sample.dropped, [[3, 237]])
  assert.ok(sample.text.endsWith('观测1\r\n🪐误差为2。'))
})

test('行末填充不挤掉跨行读数或其指数，未读范围只含实际省略的字符', async () => {
  const head = '校准记录（毫秒）'
  const value = '\n测量值为 6.28318e-8。'
  for (const pad of [0, 219, 235, 5000]) {
    const entry = head + ' '.repeat(pad) + value
    const material = entry + '未作记录。'.repeat(3200)
    const r = await tool.execute({ brief, material, allow_sampling: true })
    assert.equal(r.ok, true)
    const body = included(material, r.injection)
    assert.equal(body, entry.length > 240 ? head + value : entry)
    for (const { prompt } of r.isolated_packets) assert.ok(prompt.includes('[L1-L2] ' + body))
  }
})

test('分段边界逐字符扫过数字、小数、指数和单位时，读数始终完整出现一次', () => {
  for (const token of ['7', '42', '-0.078', '1,234.5', '-12,345,678.90E-12 ms', '6.28318e-8 ms', '−.15E+02 μs', '2.12 × 10^{-7} 伏', '6.28(3) × 10⁻⁸ μs', '10⁻¹⁵s']) {
    for (let k = 0; k <= token.length; k++) {
      const source = '样'.repeat(160 - k) + token + '末'.repeat(170)
      const landing = land({ object: source })
      assert.equal(landing.ok, true, token + ' / ' + k)
      const sample = sampleForPrompt(source, landing, 1)
      assert.equal(sample.joints[0].quote.split(token).length, 2, token + ' / ' + k)
      const j = landing.joints[0]
      assert.equal(source.slice(j.from, j.to), sample.joints[0].quote)
    }
  }
  assert.ok(land({ object: '样'.repeat(160) + '7。' }).joints[0].quote.endsWith('7。'))
  const token = '0.' + '12345'.repeat(80) + 'e-98 ms'
  const source = '读数' + token + '。'
  const sample = sampleForPrompt(source, land({ object: source }), 1)
  assert.ok(sample.text.includes(token))
  assert.deepEqual(sample.dropped, [])
})

test('超过 20 万字符的末节仍可被采样和定位，长标题的后半段不泄漏', async () => {
  const tail = '记录末节 1733.01，实测偏差为 0.02。'
  const material = '误差在 0.1 以内。'.repeat(20000) + '\n## ' + '长'.repeat(180) + '标题尾9876\n' + tail
  const r = await tool.execute({ ...options, material })
  assert.equal(r.landing_summary.chars, material.length)
  assert.ok(included(material, r.injection).endsWith(tail))
  assert.ok(r.isolated_packets[0].prompt.includes(tail))
  assert.ok(!JSON.stringify(r).includes('标题尾9876'))
})

test('拒载、稀薄材料未读和原样注入分别按真实范围记账', async () => {
  const material = ' \r\n' + '没有测量数据。'.repeat(300) + '\t\n'
  const rejected = await tool.execute({ ...options, material, allow_sampling: false })
  assert.equal(rejected.kind, 'material_too_large')
  assert.equal(included(material, rejected.injection), '')
  const thin = await tool.execute({ ...options, material })
  assert.equal(thin.kind, 'material_unlanded')
  assert.equal(included(material, thin.injection), '')
  const optional = runTroupe({ ...options, material, material_optional: true })
  assert.equal(included(material, optional.receipt.injection), '')
  assert.match(optional.isolated_packets[0].prompt, /未读区间声明.*读到 0 字符/)
  const full = await tool.execute({ ...options, material, material_max_chars: material.length })
  assert.equal(included(material, full.injection), material)
  assert.ok(full.isolated_packets[0].prompt.includes(material))
})

test('显式抽样按实际发送预算分配章节，保留末节和原文顺序', async () => {
  const material = Array.from({ length: 40 }, (_, i) =>
    '# 分组 ' + (i + 1) + '\r\n' +
    Array.from({ length: 6 }, (_, j) => `样本${i + 1}-${j + 1} 的误差为 17 ms，` + '观测'.repeat(28) + '。').join('\r\n')
  ).join('\r\n')
  const r = await tool.execute({ brief, material, allow_sampling: true, include_receipt: true })
  assert.equal(r.injection.mode, 'sampled')
  assert.equal(r.injection.joints_total, 240)
  assert.equal(r.injection.joints_included, 120)
  assert.deepEqual(r.injection, r.receipt.injection)
  const body = included(material, r.injection)
  const rows = [...body.matchAll(/样本(\d+)-\d+[^。]+。/g)]
  assert.equal(rows.map(m => m[0]).join(''), body)
  assert.deepEqual(rows.map(m => Number(m[1])), Array.from({ length: 120 }, (_, i) => 1 + Math.floor(i / 3)))
  for (const { prompt } of r.isolated_packets) {
    assert.deepEqual(prompt.match(/样本\d+-\d+[^。]+。/g), rows.map(m => m[0]))
  }
})

test('有效章节超过两层预算时，解析和注入都跨全文选节，未注入区间可还原', async () => {
  const material = Array.from({ length: 317 }, (_, i) => `# 记录\n实验${i}，偏差为 42 ms。`).join('\n')
  const parsed = land({ object: material, spread: true })
  assert.ok(verifyLanding(parsed).ok)
  const r = await tool.execute({ ...options, material })
  assert.equal(r.landing_summary.landing_id, parsed.landing_id)
  assert.equal(r.landing_summary.coverage.sections_total, 317)
  assert.equal(r.landing_summary.coverage.sections_with_joints, 240)
  const body = included(material, r.injection)
  const ids = [...body.matchAll(/实验(\d+)，/g)].map(m => Number(m[1]))
  assert.equal(ids.length, 120)
  assert.equal(ids[0], 0)
  assert.equal(ids.at(-1), 316)
  assert.ok(ids.slice(1).every((n, i) => n > ids[i] && n - ids[i] <= 4))
  assert.equal(parsed.joints.filter(j => body.includes(j.quote)).map(j => j.quote).join(''), body)

  // 末节新选入的不可拆长读数同样受单条上限约束。
  const oversized = material + '\n# 末节校准\n' + '9'.repeat(18000) + ' eV。'
  const rejected = await tool.execute({ ...options, material: oversized })
  assert.equal(rejected.kind, 'sample_unit_too_large')
  assert.equal(included(oversized, rejected.injection), '')
})

test('未注入的读数不影响抽样时的自适应算力', async () => {
  const rows = Array.from({ length: 122 }, (_, i) => '问题记录' + String.fromCharCode(0x6000 + i) + '。')
  const source = rows.map(row => '## 记录\r\n' + row).join('\r\n')
  const control = await tool.execute({ ...options, brief: '原理是什么', material: source })
  const body = included(source, control.injection)
  const omitted = rows.filter(row => !body.includes(row))
  assert.equal(omitted.length, 2)
  const material = source.replace(omitted[0], '校准偏差1。').replace(omitted[1], '校准偏差2。')
  const args = { ...options, brief: '原理是什么', material }
  const sampled = await tool.execute(args)
  assert.deepEqual(sampled.isolated_packets, control.isolated_packets)
  assert.equal(sampled.compute.tier, 'L0')
  assert.equal(sampled.compute.tier, control.compute.tier)
  assert.equal(sampled.injection.joints_total, 122)
  assert.equal(sampled.injection.joints_included, 120)
  assert.equal(sampled.landing_summary.scope, 'parsed')
  assert.equal(sampled.landing_summary.chars, material.length)
  assert.equal(sampled.landing_summary.chars_included, sampled.injection.chars_included)
  assert.equal(sampled.landing_summary.counts.joints, 122)
  assert.equal(sampled.landing_summary.joints_included, 120)
  assert.equal(sampled.landing_summary.truncated, true)
  assert.ok(!JSON.stringify(tool.output.render(args, sampled)).includes('校准偏差1。'))
  const full = await tool.execute({ ...args, material_max_chars: 5000 })
  assert.equal(full.compute.tier, 'L1')
})

test('元数据独立切分，起首空行和换行符不改变引文的实际位置', () => {
  const meta = '> **给：** 组长留 17 份。'
  for (const lines of [['误差记录', meta], [meta, '误差记录']]) {
    const source = '\n\n## 仪表\r\n' + lines.join('  \u2028')
    const result = land({ object: source })
    assert.equal(result.joints.length, 1)
    assert.equal(result.joints[0].quote, '误差记录')
    const line = lines.indexOf('误差记录') + 4
    assert.equal(result.joints[0].where, 'L' + line + '-L' + line)
    assert.ok(verifyLanding(result, source).ok)
    assert.equal(sampleForPrompt(source, result, 1).joints[0].quote, '误差记录')
  }
})

test('回验按调用时的分段额度重算，不能把单节覆盖夸成全部覆盖', () => {
  const object = '## 记录\n测量值 1。\n## 复查\n测量值 2。'
  const r = land({ object, max_joints: 1 })
  assert.equal(r.coverage.ratio_sections, 0.5)
  const verified = verifyLanding({ ...r, coverage: { ratio_sections: 1 } }, object)
  assert.equal(verified.ok, true)
  assert.deepEqual(verified.landing.coverage, r.coverage)
  assert.equal(verifyLanding({ ...r, max_joints: 2 }, object).ok, false)
})

test('长 CSV 按列间逗号切分，连续三位数也不能整行注入', async () => {
  for (const format of [i => i, i => 100 + i % 899, i => i + '.009e-7']) {
    const material = Array.from({ length: 10000 }, (_, i) => format(i)).join(',')
    const r = await tool.execute({ brief, material, allow_sampling: true })
    assert.ok(r.ok)
    assert.equal(r.injection.mode, 'sampled')
    assert.equal(r.injection.joints_included, 6)
    assert.ok(r.injection.chars_included < 1200)
    assert.equal(r.injection.truncated, true)
    assert.ok(!r.text.includes(material))
    const body = included(material, r.injection)
    const joints = land({ object: material }).joints
    assert.equal(body, joints.map(j => j.quote).join(''))
    for (const j of joints) {
      assert.ok(j.from === 0 || material[j.from - 1] === ',')
      assert.ok(j.to === material.length || material[j.to - 1] === ',' || material[j.to] === ',')
    }
  }
})

test('回验核对引文起止位置，即使行号和引文未变也不能缩掉指数', () => {
  const material = '## 测量记录\n6.28318e-8。'
  const original = land({ object: material })
  const [j] = original.joints
  assert.ok(verifyLanding(original, material).ok)
  for (const bad of [{ from: j.from + 1 }, { to: j.to - 4 }]) {
    const forged = { ...original, joints: [{ ...j, ...bad }] }
    const result = verifyLanding(forged, material)
    assert.equal(result.ok, false)
    assert.equal(result.reason, 'sample_mismatch')
  }
})

test('单个不可拆的超长读数须明确提高上限，不截断也不悄悄注入全篇', async () => {
  const material = '仪表 ' + '3'.repeat(16500) + 'e-81 V。'
  const result = await tool.execute({ brief, material, allow_sampling: true })
  assert.equal(result.ok, false)
  assert.equal(result.error, 'sample_unit_too_large')
  assert.equal(result.injection.chars_included, 0)
  assert.deepEqual(result.injection.dropped, [[0,material.length]])
  assert.ok(!JSON.stringify(result).includes('3'.repeat(100)))
  const full = await tool.execute({ brief, material, material_max_chars: material.length })
  assert.ok(full.isolated_packets.every(x => x.prompt.includes(material)))
})
