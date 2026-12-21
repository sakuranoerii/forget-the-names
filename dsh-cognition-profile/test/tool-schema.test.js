/**
 * 工具参数编译器单测（纯函数，不加载宿主）。
 *
 * 为什么单独测：`ToolsService.register` 不会编译属性表，模型侧拿到的就是这里
 * 生成的对象；编译器一旦把 required/enum 丢掉，工具在对话里就变成「参数全可选」。
 */
import test from 'node:test'
import assert from 'node:assert/strict'

import { createSparkTool } from '../lib/exploration.js'
import { compileParameters, compileValue } from '../lib/tool-schema.js'

test('compileParameters：required 提升到根，属性里不残留 required', () => {
  const schema = compileParameters({
    text: { type: 'string', required: true, description: 'draft' },
    maxItems: { type: 'integer' },
  })
  assert.equal(schema.type, 'object')
  assert.deepEqual(schema.required, ['text'])
  assert.equal(schema.properties.text.type, 'string')
  assert.equal(schema.properties.text.required, undefined)
  assert.equal(schema.properties.text.description, 'draft')
  assert.equal(schema.properties.maxItems.type, 'integer')
})

test('compileParameters：enum、const、array items 透传', () => {
  const schema = compileParameters({
    mode: { type: 'string', enum: ['a', 'b'], required: true },
    rules: { type: 'array', items: { type: 'string' } },
  })
  assert.deepEqual(schema.properties.mode.enum, ['a', 'b'])
  assert.equal(schema.properties.rules.type, 'array')
  assert.equal(schema.properties.rules.items.type, 'string')
})

test('compileParameters：oneOf 不挂 type，嵌套 object 必须显式 additionalProperties', () => {
  const schema = compileParameters({
    reports: {
      oneOf: [
        { type: 'string' },
        {
          type: 'array',
          items: {
            oneOf: [
              { type: 'object', properties: { role: { type: 'string' } }, additionalProperties: false },
              { type: 'string' },
            ],
          },
        },
      ],
    },
  })
  const reports = schema.properties.reports
  assert.equal(reports.type, undefined)
  assert.equal(reports.oneOf.length, 2)
  assert.equal(reports.oneOf[1].items.oneOf[0].additionalProperties, false)
})

test('compileValue：未知类型与缺失 additionalProperties 直接抛错（编译期失败优于线上）', () => {
  assert.throws(() => compileValue({ type: 'date' }, 'x'), /not supported/)
  assert.throws(() => compileValue({ type: 'object', properties: {} }, 'x'), /additionalProperties/)
  assert.throws(() => compileValue({ oneOf: [{ type: 'string' }] }, 'x'), /at least two branches/)
})

test('compileParameters：default 注解透传', () => {
  const schema = compileParameters({
    seed: { type: 'integer', default: 0 },
    visibility: { type: 'string', enum: ['hidden', 'named'], default: 'hidden' },
  })
  assert.equal(schema.properties.seed.default, 0)
  assert.equal(schema.properties.visibility.default, 'hidden')
})

test('compileParameters：空属性表生成合法空对象', () => {
  const schema = compileParameters({})
  assert.equal(schema.type, 'object')
  assert.deepEqual(schema.properties, {})
  assert.equal(schema.required, undefined)
})

// Exercise the public contract as a client that copies only declared defaults.
function prefillingClient() {
  const tool = createSparkTool()
  const defaults = Object.fromEntries(Object.entries(tool.parameters.properties)
    .filter(([, p]) => Object.hasOwn(p, 'default')).map(([k, p]) => [k, p.default]))
  assert.deepEqual(defaults, {
    k: 1, seed: 0, approved: false, action: 'render', phase: 'bottleneck', include_receipt: false,
  })
  return args => tool.execute({ brief: '两只钟如何对钟？', ...defaults, ...args })
}

test('框架补齐静态默认值后，隐式点名、显式点名和普通三席保持各自路径', async () => {
  const call = prefillingClient()
  const hosts = ['cn-classical']
  for (const args of [{ hosts }, { mode: 'address' }]) {
    const r = await call(args)
    assert.equal(r.ok, true)
    assert.equal(r.mode, 'address')
    assert.equal(r.visibility, 'named')
    assert.deepEqual(r.isolated_packets, [])
  }
  const ordinary = await call({})
  assert.equal(ordinary.mode, 'orthogonal_with_quota')
  assert.equal(ordinary.visibility, 'hidden')
  assert.equal(ordinary.isolated_packets.length, 3)
  assert.equal((await call({ hosts, mode: 'orthogonal_with_quota' })).mode, ordinary.mode)
  assert.equal((await call({ hosts, visibility: 'hidden' })).code, 'unsupported_visibility_for_mode')
  assert.equal((await call({ hosts, material: '记录' })).code, 'unsupported_material_for_mode')
})

test('框架补齐静态默认值不会额外请求材料明细，显式请求仍然生效', async () => {
  const call = prefillingClient()
  const material = '第 3 次采样出现 2.4 ms 漂移。'
  const plain = await call({ material })
  assert.equal(plain.ok, true)
  assert.equal(Object.hasOwn(plain, 'injection'), false)
  for (const opt of [{ material_max_chars: 16000 }, { allow_sampling: false }]) {
    const explicit = await call({ material, ...opt })
    assert.equal(explicit.injection.mode, 'verbatim')
    assert.deepEqual(explicit.isolated_packets, plain.isolated_packets)
  }
})
