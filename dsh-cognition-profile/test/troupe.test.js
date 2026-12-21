import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveDigestPath, loadDigest, rankKey } from '../lib/spark.js'
import {
  CATEGORIES, CATEGORY_IDS, HOST_ROSTER, pickCategoryIds, resolveSeats, pickGuests,
  buildTroupe, renderTroupe, shortName, eraOf, familyOf, entryOf,
} from '../lib/troupe.js'

const PATH = resolveDigestPath('')
const digest = PATH ? loadDigest(PATH) : null
const cards = digest ? digest.cards || [] : []
const BRIEF = '利用 boltzmann 的内在物理对称性设计带非线性碰撞项的 LBM 的量子模拟算法理论'

function eraOfPid(pid) {
  return eraOf(cards.find(c => c.pid === pid) || { pid })
}

/** 与 lib/troupe.js 同口径的档位：0 同代同门 / 1 同代 / 2 同门 / 3 别处。 */
function bucketOf(host, card) {
  const sameEra = (() => {
    const a = eraOfPid(host.pid)
    const b = eraOf(card)
    return !!(a && b && Math.abs(a.mid - b.mid) <= 40)
  })()
  const sameFam = familyOf(host.pid) === familyOf(card.pid)
  return sameEra && sameFam ? 0 : sameEra ? 1 : sameFam ? 2 : 3
}

test('五类介绍人：类目齐、花名册的卡都在库里、最多五席', () => {
  assert.deepEqual(CATEGORY_IDS, [
    'cn-classical', 'cn-modern-early', 'cn-modern-late', 'west-early', 'west-modern',
  ])
  assert.equal(CATEGORIES.length, 5)
  const byPid = new Map(cards.map(c => [c.pid, c]))
  assert.ok(cards.length >= 160, `内置卡库应含至少 160 张科学家卡，实际 ${cards.length}`)
  assert.ok(cards.every(c => /^(sci|anc)\./.test(c.pid)), '卡库里不能出现非科学家卡')
  for (const h of HOST_ROSTER) {
    assert.ok(byPid.has(h.pid), `花名册里的 ${h.pid} 必须真实存在于卡库`)
    assert.ok(h.axis === 'L4' || h.axis === 'L2', `介绍人的看人轴只能是 L4/L2，实际 ${h.axis}`)
  }
  for (const id of CATEGORY_IDS) {
    assert.ok(HOST_ROSTER.some(h => h.cat === id), `类目 ${id} 至少要有一位介绍人`)
  }
})

test('席位：默认五类齐；hostCount 可减席且保住中西互补；也接受显式 hosts 与散席', () => {
  const d5 = resolveSeats(cards, BRIEF, 0, {})
  assert.equal(d5.seats.length, 5)
  assert.deepEqual(d5.seats.map(s => s.categoryId), CATEGORY_IDS)
  assert.equal(d5.warnings.length, 0)

  for (const n of [2, 3, 4]) {
    const d = resolveSeats(cards, BRIEF, 0, { hostCount: n })
    assert.equal(d.seats.length, n)
    assert.ok(d.seats.some(s => s.categoryId.startsWith('cn-')), `${n} 席里必须有中国类目`)
    assert.ok(d.seats.some(s => s.categoryId.startsWith('west-')), `${n} 席里必须有西方类目`)
    assert.equal(new Set(d.seats.map(s => s.pid)).size, n, '席位不许重复同一个人')
  }
  assert.equal(resolveSeats(cards, BRIEF, 0, { hostCount: 1 }).seats.length, 1)
  assert.equal(resolveSeats(cards, BRIEF, 0, { hostCount: 99 }).seats.length, 5, 'hostCount 上限 5')

  const explicit = resolveSeats(cards, BRIEF, 0, { hosts: ['cn-classical', 'sci.feynman'] })
  assert.equal(explicit.seats.length, 2)
  assert.equal(explicit.seats[1].pid, 'sci.feynman')
  assert.equal(explicit.seats[1].categoryId, 'west-modern', '花名册内的人保留自己的类目')
  assert.equal(explicit.seats[1].axis, 'L4')

  const stray = resolveSeats(cards, BRIEF, 0, { hosts: ['sci.cerf'] })
  assert.equal(stray.seats.length, 1)
  assert.equal(stray.seats[0].categoryId, 'ad-hoc', '花名册外的卡按指定介绍人处理')

  const bad = resolveSeats(cards, BRIEF, 0, { hosts: ['no-such-category', 'no.such.pid'] })
  assert.equal(bad.seats.length, 0)
  assert.equal(bad.warnings.length, 2, '缺卡整席跳过并给降级说明，不抛错')
})

test('类目轮换：默认每次五类齐，介绍人随 brief+seed 换人', () => {
  const seenByCat = new Map(CATEGORY_IDS.map(id => [id, new Set()]))
  for (let seed = 0; seed < 24; seed += 1) {
    const { seats } = resolveSeats(cards, BRIEF, seed, {})
    assert.equal(seats.length, 5)
    assert.deepEqual(seats.map(s => s.categoryId), CATEGORY_IDS)
    for (const s of seats) seenByCat.get(s.categoryId).add(s.pid)
  }
  for (const id of CATEGORY_IDS) {
    const pool = HOST_ROSTER.filter(h => h.cat === id).length
    if (pool > 1) {
      assert.ok(seenByCat.get(id).size >= 2, `类目 ${id} 有 ${pool} 位介绍人，24 个 seed 内应轮到不止一位`)
    }
  }
})

test('点名：确定性、k 夹紧、不点本人、不点 excluded、跨介绍人不重复', () => {
  const { seats } = resolveSeats(cards, BRIEF, 0, {})
  const p1 = pickGuests(cards, seats, BRIEF, 0, 1)
  const p2 = pickGuests(cards, seats, BRIEF, 0, 1)
  assert.deepEqual([...p1.entries()].map(([k, v]) => [k, v.map(x => x.card.pid)]),
    [...p2.entries()].map(([k, v]) => [k, v.map(x => x.card.pid)]), '同 brief+seed 同结果')

  const ks = pickGuests(cards, seats, BRIEF, 0, 99)
  for (const [, list] of ks) assert.ok(list.length <= 4, 'k 上限 4')
  const k0 = pickGuests(cards, seats, BRIEF, 0, 0)
  for (const [, list] of k0) assert.equal(list.length, 1, 'k 下限 1')

  const k2 = pickGuests(cards, seats, BRIEF, 0, 2)
  const seen = new Set()
  for (const [seatPid, list] of k2) {
    assert.ok(list.length >= 1 && list.length <= 2)
    for (const p of list) {
      assert.notEqual(p.card.pid, seatPid, '介绍人不能点自己')
      assert.ok(!p.card.excluded, 'persona_eligible=false 的卡不进点名池')
      assert.ok(/^(sci|anc)\./.test(p.card.pid), '点名池只含科学家卡')
      assert.ok(!seen.has(p.card.pid), '同一位不能被两位介绍人重复点')
      seen.add(p.card.pid)
    }
  }

  const allSeats = new Set(seats.map(s => s.pid))
  const wide = pickGuests(cards, seats, BRIEF, 0, 2)
  for (const [, list] of wide) for (const p of list) assert.ok(!allSeats.has(p.card.pid), '在台上的介绍人不重复当被点名者')
})

test('点名顺序：同代同门 → 同代 → 同门 → 别处，档内不越过更优档', () => {
  const { seats } = resolveSeats(cards, BRIEF, 0, {})
  const picks = pickGuests(cards, seats, BRIEF, 0, 1)
  for (const seat of seats) {
    const picked = picks.get(seat.pid)[0]
    const pickedBucket = bucketOf(seat, picked.card)
    const hostEra = eraOfPid(seat.pid)
    const candidates = cards.filter(c => c.pid !== seat.pid && !c.excluded && !picks.get(seat.pid).some(p => p.card.pid === c.pid))
    const better = candidates.filter(c => {
      const b = bucketOf(seat, c)
      if (b >= pickedBucket) return false
      // 同档内排序键更高的候选才算出局；这里只查档位更优者是否被人为漏掉
      return true
    })
    // 跨介绍人去重会让别的介绍人先点走人，所以只断言「更优档里若有卡，必是被别人先点走」。
    for (const c of better) {
      const claimedElsewhere = [...picks.entries()].some(([pid, list]) => pid !== seat.pid && list.some(p => p.card.pid === c.pid))
      if (!claimedElsewhere) {
        assert.fail(`${seat.pid} 越过了更优档：${picked.card.pid}(档${pickedBucket}) 先于 ${c.pid}(档${bucketOf(seat, c)})`)
      }
    }
    assert.ok(hostEra === null || Number.isFinite(hostEra.mid))
  }
})

test('渲染：检查五类标题、介绍人编号、点名段和路由说明', () => {
  const ensemble = buildTroupe(digest, BRIEF, { seed: 0, k: 2 })
  const text = renderTroupe(ensemble, digest)
  assert.match(text, /^# 群像探索 · 5 位介绍人/m)
  assert.match(text, /五类介绍人/)
  assert.match(text, /介绍人是路由装置/)
  assert.match(text, /## 介绍人 1｜/)
  assert.match(text, /他点的人/)
  assert.match(text, /tier [ABC]/, '每张卡都要标 tier')
  assert.ok(!/## 介绍人 6｜/.test(text), '最多五席')
  assert.ok(text.includes('seed 0'))

  const three = renderTroupe(buildTroupe(digest, BRIEF, { seed: 0, k: 1, hostCount: 3 }), digest)
  assert.match(three, /^# 群像探索 · 3 位介绍人/m)
  assert.match(three, /中入席 3 位/, '减席时不能再说「五类各点名」')
  assert.ok(!/五类介绍人（中国古典 \/ 中国近代 \/ 中国现代 \/ 西方早期 \/ 西方现代）各按/.test(three))
})

test('短名与年代：中文去括注、西文取姓；没有年份就不猜', () => {
  assert.equal(shortName('苏颂（1020—1101）', 'anc.su-song'), '苏颂')
  assert.equal(shortName('Richard Feynman', 'sci.feynman'), 'Feynman')
  assert.equal(shortName('伍连德/WuLien-Teh/1879–1960', 'sci.wu-liande'), '伍连德')
  assert.equal(shortName('王选/WangXuan/1937-02-05生', 'sci.wang-xuan'), '王选')
  assert.equal(shortName('徐光启/徐光啓/1562–1633', 'anc.xu-guangqi'), '徐光启')
  assert.equal(shortName('', 'sci.airy'), 'airy')
  const era = eraOf(cards.find(c => c.pid === 'anc.shen-kuo'))
  assert.ok(era && era.mid > 1000 && era.mid < 1200)
  assert.equal(eraOf({ person: '无年份的人', pid: 'x.y' }), null)
})

test('条目选择：优先 L2 做法，其次 L4/L6/L3/L1；空卡返回 null', () => {
  const card = { entries: [{ layer: 'L1', text: 'a' }, { layer: 'L4', text: 'b' }, { layer: 'L2', text: 'c' }] }
  assert.equal(entryOf(card).text, 'c')
  assert.equal(entryOf({ entries: [] }), null)
})

test('空卡库：抛可判错误，不静默出空群像', () => {
  assert.throws(() => buildTroupe({ cards: [] }, 'x', {}), (err) => {
    assert.equal(err.code, 'empty_digest')
    return true
  })
})

test('排序键：同 brief+seed+pid 同键，与调用顺序无关', () => {
  assert.equal(rankKey(BRIEF, 'sci.feynman', 3), rankKey(BRIEF, 'sci.feynman', 3))
  assert.notEqual(rankKey(BRIEF, 'sci.feynman', 3), rankKey(BRIEF, 'sci.feynman', 4))
})
