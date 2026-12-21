import test from 'node:test'
import assert from 'node:assert/strict'
import { loadDigest, resolveDigestPath } from '../lib/spark.js'
import { runTroupe, entryOf, selectEntries, loadPool, selectIndependentCritic, pickGuests, loadLensesAsset } from '../lib/troupe.js'
const digest = loadDigest(resolveDigestPath())
const pool = loadPool(digest)
const pinned = (pid, brief) => runTroupe(digest, brief, {
  seatPids: [pid, 'sci.dirac','sci.turing'], criticPid: 'sci.noether', seed: 42,
}).isolated_packets[0].prompt

test('a retained observation, its interpretation and a relevant operation reach a card-only seat', () => {
  const pid = 'sci.yuan-longping'
  const card = digest.cards.find(c => c.pid === pid)
  const event = card.entries.find(x => x.layer === 'L6')
  const method = card.entries.find(x => x.trigger.startsWith('不结实'))
  for (const e of [event, method]) {
    const p = pinned(pid, e.trigger)
    assert.ok(e.act && e.judgment && p.includes(e.act) && p.includes(e.judgment))
    assert.ok(!e.quote && !e.voice && !p.includes(pid) && !p.includes('袁隆平'))
  }
  assert.equal(event.text.split(event.act).length, 2)
})

test('selection handles both schemas and respects real topic matches', () => {
  for (const field of ['act','action']) {
    const relevant={eid:'sample',layer:'L3',text:'判断', [field]:'测量场强'}
    const different={eid:'event',layer:'L6',text:'制备样品后换了线路',act:'制备样品'}
    const c={entries:[different, relevant]}
    assert.equal(entryOf(c,'测量场强'),relevant)
    assert.equal(selectEntries(c,'测量场强',0,1)[0],relevant)
  }
})
test('the optional help and the saved terms are separate', () => {
  const a = loadLensesAsset()
  for (const m of a.manifest.lenses.filter(x => x.assist_terms)) {
    assert.ok(m.assist_terms.every(t => typeof t === 'string' && t.length))
    const terms = b => loadPool(digest,{lenses:b}).find(v=>v.pid===m.pid).kills_terms.filter(t=>typeof t==='string')
    const old = terms(a)
    a.auxBank[m.pid].postDraftVetoes[0].mustNotFire='异文测试'
    assert.deepEqual(terms(a), old)
  }
})
test('a secondary card is still eligible manually and has lower automatic weight', () => {
  const b = pool.find(x=>x.pid==='sci.bloembergen')
  assert.equal(b.card.auto_priority,'secondary')
  assert.equal(b.source_layer,'card')
  assert.ok(pinned(b.pid,'吸收介质如何给出增益？').includes('布居'))
  const pair=[b, {...b,pid:'sci.other',card:{...b.card,pid:'sci.other',auto_priority:'normal'}}]
  const count = arr => Array.from({length:256},(_,s) => selectIndependentCritic(arr,[],'compare',s).pid===b.pid).filter(Boolean).length
  const normal = count([{...b,card:{...b.card,auto_priority:'normal'}},pair[1]])
  const reduced = count(pair)
  assert.ok(reduced>0 && reduced<normal)
  const host = {pid:'sci.host', card:{...b.card,pid:'sci.host'}}
  const guest = pickGuests(pair.map(t=>t.card), [host],'compare',0,1).get(host.pid)
  assert.equal(guest[0].card.pid,'sci.other')
})
test('a full portrait is not followed by duplicate card reminders', () => {
  const p = pinned('sci.ramsey','测量时长怎样分配？')
  assert.ok(p.includes('两颗星') && !p.includes('思维抓手与边界提醒') && !p.includes('物理学家拉姆齐'))
})
