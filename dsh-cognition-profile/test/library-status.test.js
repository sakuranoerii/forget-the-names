import test from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, rmSync, writeFileSync, symlinkSync, truncateSync, realpathSync, utimesSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { inspectLibrary } from '../lib/library-status.js'
import { createSparkTool } from '../lib/exploration.js'
import { runTroupe } from '../lib/troupe.js'

const brief = '怎样区分测量漂移与真实信号？'
const ids = ['a','b','c','d','e'].map(id => 'sci.local-' + id)
const cards = ids.map(pid => ({ pid, group: 'sci', hooks: [], entries: [] }))

function fixture(t, layout = 'flat') {
  const tmp = mkdtempSync(join(tmpdir(), 'ftn-local-'))
  t.after(() => rmSync(tmp, { recursive: true, force: true }))
  const root = join(tmp, 'library')
  const folder = layout === 'sibling' ? join(root, 'dsh-cards') : root
  const file = join(folder, 'build', 'personas.json')
  const dir = join(root, 'lenses')
  mkdirSync(join(folder, 'build'), { recursive: true })
  writeFileSync(file, JSON.stringify({ schema_version: 'spark/2', cards }))
  const lenses = ids.map(pid => ({ pid, lens_file: 'lenses/' + pid + '.md' }))
  const manifest = join(dir, 'manifest.json')
  if (layout !== 'digest') {
    mkdirSync(dir)
    for (const {pid} of lenses) writeFileSync(join(dir, pid + '.md'), '独立研究经历 ' + pid)
    writeFileSync(manifest, JSON.stringify({ schema: 'lenses-manifest/1', count: lenses.length, lenses }))
  }
  return { root, folder, file, dir, lenses, manifest }
}

test('settings report only aggregate counts for the built-in library', () => {
  assert.deepEqual(inspectLibrary(' '), { ok:true, source:'builtin', cards:165, lenses:65, pool:182 })
})

for (const layout of ['flat', 'sibling']) {
  test('directory and digest file load the same custom authors and critic (' + layout + ')', async t => {
    const { folder, file, dir } = fixture(t, layout)
    const results = []
    for (const cardsDir of [folder, '  ' + file + '  ']) {
      assert.deepEqual(inspectLibrary(cardsDir), { ok:true, source:'custom', cards:5, lenses:5, pool:5 })
      const tool = createSparkTool(() => ({ cardsDir }))
      const out = await tool.execute({ brief, seed:42, include_receipt:true })
      assert.equal(out.ok, true, out.error)
      assert.equal(out.receipt.health.lenses_source, realpathSync(dir))
      assert.equal(out.isolated_packets.length, 3)
      for (const seat of [...out.receipt.seats, out.receipt.critic]) assert.ok(ids.includes(seat.pid))
      assert.ok(out.isolated_packets.every(p => p.prompt.includes('独立研究经历')))
      results.push(out)
      const lowLevel = runTroupe({ brief, seed:42, cardsDir })
      assert.deepEqual(lowLevel.isolated_packets, out.isolated_packets)
    }
    assert.deepEqual(results[0].isolated_packets, results[1].isolated_packets)
    assert.deepEqual(results[0].receipt, results[1].receipt)
  })
}

test('an extra digest can deliberately reuse bundled lenses, with an explicit mixed status', async t => {
  const { folder, file } = fixture(t, 'digest')
  const status = inspectLibrary(folder)
  assert.equal(status.source, 'mixed')
  assert.equal(status.cards, 5)
  assert.equal(status.lenses, 65)
  assert.deepEqual(inspectLibrary(file), status)
  const result = await createSparkTool(() => ({ cardsDir:file })).execute({ brief, include_receipt:true })
  assert.equal(result.ok, true, result.error)
  assert.equal(result.receipt.health.pool, status.pool)
  assert.equal(result.receipt.health.lenses, status.lenses)
  const stamp = new Date('2000-01-01T00:00:00Z')
  utimesSync(file, stamp, stamp)
  assert.equal(inspectLibrary(file).cards, 5)
  writeFileSync(file, JSON.stringify({ schema_version: 'spark/2', cards: cards.slice(1) }))
  utimesSync(file, stamp, stamp)
  assert.equal(inspectLibrary(file).cards, 4)
})

test('a broken custom library fails before selection, without falling back to default authors', async t => {
  const { folder, dir, manifest } = fixture(t)
  const tool = createSparkTool(() => ({ cardsDir:folder }))
  const bad = async () => {
    assert.equal(inspectLibrary(folder).code, 'invalid_lenses')
    assert.equal((await tool.execute({ brief })).code, 'invalid_lenses')
  }
  const first = join(dir, ids[0] + '.md')
  writeFileSync(first, '  ')
  await bad()
  rmSync(first)
  await bad()
  writeFileSync(first, '已修复')
  assert.equal(inspectLibrary(folder).ok, true)
  writeFileSync(manifest, '{')
  await bad()
  rmSync(manifest)
  await bad()
})

test('settings reject non-digests, invalid data and oversized files without returning paths or content', t => {
  const { folder, file } = fixture(t, 'digest')
  const other = join(folder, 'other.json')
  writeFileSync(other, 'PRIVATE')
  assert.equal(inspectLibrary(other).code, 'invalid_path')
  assert.equal(inspectLibrary({}).code, 'invalid_path')
  assert.equal(inspectLibrary(join(folder, 'absent')).code, 'missing_digest')
  for (const value of ['PRIVATE', JSON.stringify({schema_version:'spark/2',cards:[{}]})]) {
    writeFileSync(file, value)
    assert.deepEqual(inspectLibrary(folder), { ok:false, source:null, code:'invalid_digest', cards:0, lenses:0, pool:0 })
  }
  truncateSync(file, 17 * 1024 * 1024)
  assert.equal(inspectLibrary(file).code, 'invalid_digest')
})

test('manifest references cannot read files outside lenses, including through symlinks', async t => {
  const { manifest, root, folder, dir } = fixture(t)
  const outside = join(root,'outside.md')
  writeFileSync(outside, 'PRIVATE')
  const manifestFor = lens_file => writeFileSync(manifest, JSON.stringify({ lenses:[{pid:ids[0], lens_file}] }))
  const bad = async () => {
    assert.equal(inspectLibrary(folder).code, 'invalid_lenses')
    const result = await createSparkTool(() => ({ cardsDir:folder })).execute({ brief })
    assert.equal(result.code, 'invalid_lenses')
    assert.ok(!JSON.stringify(result).includes('PRIVATE'))
  }
  manifestFor('lenses/../outside.md')
  await bad()
  manifestFor(outside)
  await bad()
  if (process.platform !== 'win32') {
    symlinkSync(outside, join(dir,'link.md'))
    manifestFor('lenses/link.md')
    await bad()
  }
})

test('preview and actual selection reject a malformed profile hook list', async t => {
  const {folder, manifest, lenses} = fixture(t)
  lenses[0].hooks = {}
  writeFileSync(manifest, JSON.stringify({lenses}))
  assert.equal(inspectLibrary(folder).code, 'invalid_lenses')
  assert.equal((await createSparkTool(() => ({ cardsDir:folder })).execute({brief})).code, 'invalid_lenses')
})
