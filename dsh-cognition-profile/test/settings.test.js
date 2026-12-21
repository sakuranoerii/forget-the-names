import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { setImmediate as tick } from 'node:timers/promises'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const NS = 'cognition-profile'

// 只替代浏览器与远端存储。实际执行随包发布的设置页、事件处理器与翻译表。
function mount() {
  let client, Section, state, cleanup, ref, languages
  const events = new Map()
  const listen = (type, fn) => { events.set(type, fn); return () => events.delete(type) }
  const react = {
    createElement(type, props, ...children) { return { type, props, children } },
    useState(initial) {
      state ??= initial
      return [state, next => { state = typeof next === 'function' ? next(state) : next }]
    },
    useRef(initial) { return ref ??= { current: initial } },
    useEffect(fn) { cleanup ??= fn() },
  }
  const host = {
    value: { exploreCompute: 'adaptive', cardsDir: '' }, writable: true,
    revision: 0, writes: [], locale: 'zh',
    view() { return { ns: NS, value: { ...host.value }, revision: host.revision } },
    async describe() {
      return { ok: true, value: { writable: host.writable, namespaces: [host.view()] } }
    },
    async mutate(ns, [op], revision) {
      assert.equal(ns, NS)
      assert.equal(op.op, 'set')
      host.writes.push(revision)
      if (revision !== host.revision) return { ok: false, error: { message: 'stale' } }
      host.value[op.path[0]] = op.value
      host.revision++
      return { ok: true, value: host.view() }
    },
  }
  const loader = {
    load({ id, factory }) {
      assert.equal(id, JSON.parse(read('package.json')).name)
      client = factory(name => { assert.equal(name, 'react'); return react })
    },
  }
  runInNewContext(read('client/index.js'), { window: { __ModuleLoader__: loader } })
  client.apply({
    effect: fn => fn(), on: listen, remote: { settings: host, $on: listen,
      ftnLibrary:{ inspect: async path=>({ok:true,value:host.inspect?host.inspect(path):
        {ok:true,source:path?'custom':'builtin',cards:5,lenses:5,pool:5}}) } },
    locale: {
      register(ns, dicts) { assert.equal(ns, NS); languages = structuredClone(dicts) },
      bind: () => key => languages[host.locale][key],
    },
    slots: {
      inject: (_, fn) => fn(),
      register(meta, view) {
        assert.equal(meta.name, 'settings.section')
        assert.equal(meta.id, NS)
        Section = view
      },
    },
  })
  Section()
  function get(type, node = Section()) {
    if (!node || typeof node!=='object') return
    if (node.type===type || (node.type==='button' && languages[host.locale][type] && node.children.includes(languages[host.locale][type]))) return node.props
    for (const child of node?.children || []) {
      const found = get(type, child ?? null)
      if (found) return found
    }
  }
  const open=()=>get('change').onClick()
  const fill=value=>get('input').onChange({target:{value}})
  const preview=async value=>{open();fill(value);await get('check').onClick()}
  const apply=async value=>{await preview(value);await get('use').onClick()}
  return { host, languages, get, events, unmount: cleanup, render: Section, open, fill, preview, apply }
}

test('发布元数据含中英文标题与描述，并暴露 package.json', () => {
  const pkg = JSON.parse(read('package.json'))
  assert.equal(pkg.exports['./package.json'], './package.json')
  for (const lang of ['zh', 'en']) {
    const meta = JSON.parse(read('locale/' + lang + '.json')).meta
    assert.equal(typeof meta.title, 'string')
    assert.ok(meta.title.trim().length > 0)
    assert.equal(typeof meta.description, 'string')
    assert.ok(meta.description.trim().length > 0)
  }
  assert.notEqual(JSON.parse(read('locale/zh.json')).meta.title, JSON.parse(read('locale/en.json')).meta.title)
})

test('设置页中英文字典、入口和发布清单一致', async () => {
  const { languages, get, host } = mount()
  await tick()
  const pkg = JSON.parse(read('package.json'))
  assert.equal(pkg.exports['./client'], './client/index.js')
  for (const dir of ['client/', 'locale/']) assert.ok(pkg.files.includes(dir))
  assert.deepEqual(Object.keys(languages.en).sort(), Object.keys(languages.zh).sort())
  get('change').onClick()
  for (const lang of ['en', 'zh']) {
    host.locale = lang
    const file = 'locale/' + lang + '.json'
    assert.equal(pkg.exports['./' + file], './' + file)
    assert.deepEqual(languages[lang], JSON.parse(read(file)).section)
    assert.equal(get('select')['aria-label'], languages[lang].computeLabel)
    assert.equal(get('input')['aria-label'], languages[lang].cardsDirLabel)
  }
})

test('更换前预览，显式应用，清空恢复。写入不重叠，每次提交当前版本', async () => {
  const { get,host,apply,preview }=mount()
  await tick()
  const action=get('select').onChange
  const first=action({target:{value:'on'}})
  assert.ok(get('select').disabled)
  await action({target:{value:'off'}})
  await first
  assert.equal(get('select').value,'on')
  await preview('   ./cards   ')
  assert.equal(host.value.cardsDir,'')
  await get('use').onClick()
  assert.equal(host.value.cardsDir,'./cards')
  await apply('')
  assert.equal(host.value.cardsDir,'')
  assert.deepEqual(host.writes,[0,1,2])
})

test('并发编辑后重新读取，不覆盖其他页面，下一次写入成功',async()=>{
  const {get,host,render,open}=mount()
  await tick()
  host.value.cardsDir='/other'
  host.revision++
  await get('select').onChange({target:{value:'off'}})
  assert.match(JSON.stringify(render()),/设置已在别处更新/)
  assert.equal(get('select').value,'adaptive')
  await get('select').onChange({target:{value:'off'}})
  assert.deepEqual(host.value,{exploreCompute:'off',cardsDir:'/other'})
  assert.deepEqual(host.writes,[0,1])
  assert.doesNotMatch(JSON.stringify(render()),/设置已在别处更新/)
  open()
  assert.equal(get('input').value,'/other')
})

test('读取异常可重试，拒绝只读写入，支持通知刷新及卸载清理',async()=>{
  const {get,host,events,unmount}=mount()
  await tick()
  const describe=host.describe
  host.describe=async()=>{throw new Error('offline')}
  events.get('connection/reset')()
  await tick()
  assert.equal(get('select'),undefined)
  host.describe=describe
  host.writable=false
  get('reload').onClick()
  await tick()
  assert.equal(get('change'),undefined)
  assert.ok(get('select').disabled)
  await get('select').onChange({target:{value:'off'}})
  assert.equal(host.writes.length,0)
  host.writable=true
  events.get('settings/document-updated')(NS,host.revision)
  await tick()
  assert.equal(get('select').disabled,false)
  unmount()
  assert.equal(events.size,0)
})

test('保存异常保留提示，语言切换时重新翻译，编辑期间无声刷新不会覆盖输入',async()=>{
  const {get,host,render,events,open,fill,apply}=mount()
  await tick()
  host.mutate=async()=>{throw new Error('interrupted')}
  await apply('/bad')
  const notify=events.get('settings/document-updated')
  notify(NS)
  await tick()
  assert.match(JSON.stringify(render()),/interrupted/)
  host.locale='en'
  assert.match(JSON.stringify(render()),/Could not save/)
  assert.equal(get('select').disabled,false)
  const describe=host.describe
  let resolveRead
  host.describe=()=>new Promise(resolve=>{resolveRead=resolve})
  notify(NS)
  host.describe=describe
  open();fill('/unsaved')
  host.value.cardsDir='/new';host.revision++
  notify(NS)
  resolveRead(await host.describe())
  await tick()
  assert.equal(get('input').value,'/unsaved')
  get('discard').onClick()
  await tick()
  open()
  assert.equal(get('input').value,'/new')
})

test('检查失败不可应用，检查后改动重新确认，确认仅替换摘要后方可应用',async()=>{
  const {get,host,preview,fill,render}=mount()
  await tick()
  host.inspect=()=>({ok:false,code:'missing_digest'})
  await preview('bad')
  assert.equal(get('use'),undefined)
  assert.match(JSON.stringify(render()),/未找到 personas.json/)
  fill('ok')
  host.inspect=()=>({ok:true,source:'custom',cards:4,lenses:4,pool:4})
  await get('check').onClick()
  host.inspect=()=>({ok:true,source:'mixed',cards:4,lenses:65,pool:69})
  await get('use').onClick()
  assert.equal(host.writes.length,0)
  assert.match(JSON.stringify(render()),/默认选人将继续使用内置画像/)
  await get('use').onClick()
  assert.equal(host.value.cardsDir,'ok')
})

test('重连丢弃旧草稿，过期检查不能在新页面提交，缺少诊断服务时仍可调整算力',async()=>{
  const {host,events,get,preview,open,render}=mount()
  await tick()
  await preview('/draft')
  host.value.cardsDir='/new'
  events.get('connection/reset')()
  await tick()
  open()
  assert.equal(get('input').value,'/new')
  assert.equal(get('use'),undefined)
  get('discard').onClick()
  host.inspect=()=>{throw new Error('unavailable')}
  await get('refresh').onClick()
  assert.match(JSON.stringify(render()),/此宿主暂不支持/)
  await get('select').onChange({target:{value:'on'}})
  assert.equal(host.value.exploreCompute,'on')
})

test('Web 端只挂载卡库检查，读写权限分开，路径有界，返回值不含正文', async () => {
  const { mountLibraryCheck } = await import('../library-service.js')
  let svc, spec
  const ctx = {
    settings: { writable:false },
    provide(key, service) { assert.equal(key,'ftnLibrary'); svc=service },
    typert: { register(value) { spec=value } },
  }
  mountLibraryCheck(ctx)
  assert.equal(spec.invocations.length,1)
  const descriptor=spec.invocations[0]
  assert.equal(descriptor.method,'inspect')
  const codec=descriptor.parameters[0].codec.create()
  for(const bad of [[], {}, 1, null, 'x'.repeat(4097), 'xx\0']) assert.throws(()=>codec.parse(bad))
  assert.equal(codec.parse('  a  '),'a')
  assert.equal(svc.inspect('custom').code,'unavailable')
  assert.deepEqual(svc.inspect(''),{ok:true,source:'builtin',cards:165,lenses:65,pool:182})
  ctx.settings.writable=true
  const failure=svc.inspect('nonexistent/library')
  assert.equal(failure.code,'missing_digest')
  assert.ok(!JSON.stringify(failure).includes('nonexistent'))
})
