import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import {
  BASE_LEDGER_LOCK_ACT1,
  BASE_LEDGER_LOCK_ACT2,
  purifyLens,
  compressLens,
  selectClosureSeat,
  renderAct2,
  parseAct2Verdict,
  renderAct3,
  renderSynthesis,
  runTroupe,
  loadPool,
} from '../lib/troupe.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LENS_DIR = path.resolve(__dirname, '../lenses/delabeled');

test('purifyLens & compressLens retain 5-dim headers and trim cleanly', () => {
  const sample = fs.readFileSync(path.join(LENS_DIR, 'sci.feynman.md'), 'utf8');
  const purified = purifyLens(sample);
  assert.ok(purified.length > 200, 'purifyLens returns substantive content');
  const compressed = compressLens(sample, 240);
  assert.ok(compressed.includes('## '), 'compressed lens preserves markdown headings');
  assert.ok(compressed.length <= sample.length, 'compressLens does not expand text');
});

test('runTroupe supports single-object call, embeds lightweight BASE_LEDGER_LOCK_ACT1, and routes diverse seats', () => {
  const r1 = runTroupe({
    brief: '三维海洋碳通量质量守恒方程校验与垂向输运分解',
    seed: 42,
    seats: 3,
  });
  const r2 = runTroupe({
    brief: '单分子荧光散粒噪声信噪比极限与统计功效检验',
    seed: 137,
    seats: 3,
  });
  assert.ok(Array.isArray(r1.ensemble?.seats) && r1.ensemble.seats.length === 3, 'runTroupe returns 3 ensemble seats');
  const s1 = r1.ensemble.seats.map((s) => s.pid).join(',');
  const s2 = r2.ensemble.seats.map((s) => s.pid).join(',');
  assert.notEqual(s1, s2, `expected diverse seat routing across distinct problems, got identical ${s1}`);
  const rendered = r1.text + JSON.stringify(r1.isolated_packets || []);
  assert.ok(
    rendered.includes('内部底账自检') || rendered.includes(BASE_LEDGER_LOCK_ACT1.slice(0, 10)),
    'Act 1 output must embed BASE_LEDGER_LOCK_ACT1'
  );
});

test('renderAct2 embeds BASE_LEDGER_LOCK_ACT2 & CLOSURE_SWAP_REQUIRED; parseAct2Verdict handles YES/NO and two-line decisions', () => {
  const pool = loadPool();
  const critic = pool.find((p) => p.pid === 'sci.pauli') || pool[0];
  const act2 = renderAct2(critic, [{ seat: '思维视角 1', text: '测试输出' }], '测试守恒方程');
  const act2Text = typeof act2 === 'string' ? act2 : (act2.prompt || JSON.stringify(act2));
  assert.ok(act2Text.includes('CLOSURE_SWAP_REQUIRED'), 'Act 2 must instruct CLOSURE_SWAP_REQUIRED line');
  assert.ok(
    act2Text.includes('内部底账审视') || act2Text.includes(BASE_LEDGER_LOCK_ACT2.slice(0, 10)),
    'Act 2 must embed BASE_LEDGER_LOCK_ACT2'
  );

  const vYes = parseAct2Verdict('VERDICT: REWORK\nCLOSURE_SWAP_REQUIRED: YES\nREASON: 量纲不平漏掉垂向偏导');
  assert.equal(vYes.needs_closure_swap, true);
  assert.equal(vYes.status, 'closure_swap_required');

  const vNo = parseAct2Verdict('VERDICT: PASS\nCLOSURE_SWAP_REQUIRED: NO\nREASON: 账本已算平');
  assert.equal(vNo.needs_closure_swap, false);
  assert.notEqual(vNo.status, 'closure_swap_required');

  const vLegacy = parseAct2Verdict('VERDICT: PASS\nREASON: legacy format without swap line');
  assert.equal(vLegacy.needs_closure_swap, false);
});

test('selectClosureSeat & renderAct3 dynamic closure swap', () => {
  const pool = loadPool();
  const seats = pool.slice(0, 3);
  const criticPid = pool[3].pid;
  const exclude = [...seats.map((s) => s.pid), criticPid];
  const picked = selectClosureSeat(pool, exclude, '三维质量守恒与量纲校验', 7);
  assert.ok(picked && !exclude.includes(picked.pid), 'selectClosureSeat picks a valid non-excluded seat');

  const act3Swap = renderAct3(
    seats,
    'VERDICT: REWORK\nCLOSURE_SWAP_REQUIRED: YES\n第3行漏掉了垂向偏导算符导致量纲不平',
    '三维质量守恒与量纲校验',
    { pool, criticPid, seed: 7 }
  );
  const swapPackets = act3Swap.packets;
  assert.ok(
    swapPackets.some((s) => s.is_closure_swap === true),
    'renderAct3 with CLOSURE_SWAP_REQUIRED: YES must append closure swap seat'
  );

  const act3NoSwap = renderAct3(
    seats,
    'VERDICT: PASS\nCLOSURE_SWAP_REQUIRED: NO\n基础账本已算平',
    '三维质量守恒与量纲校验',
    { pool, criticPid, seed: 7 }
  );
  const noSwapPackets = act3NoSwap.packets;
  assert.ok(
    !noSwapPackets.some((s) => s.is_closure_swap === true),
    'renderAct3 with CLOSURE_SWAP_REQUIRED: NO must not append closure swap seat'
  );
});

test('renderSynthesis keeps clean single-voice synthesis without explicit anti-metaphor ban or 5-slot crowding', () => {
  const syn = renderSynthesis(
    '三维海洋颗粒通量问题',
    {
      act1: [{ seat: '思维视角 1', text: '视角1内容' }],
      act2: '冷峻审视结论',
      act3: [{ seat: '思维视角 1', text: '修订后内容' }],
    },
    { maxChars: 1800 }
  );
  const synText = typeof syn === 'string' ? syn : (syn.prompt || JSON.stringify(syn));
  assert.ok(!synText.includes('去隐喻结构化中转核验'), 'renderSynthesis should not include heavy 5-slot crowding block');
  assert.ok(synText.includes('保留锐利洞见与可证伪落点'), 'renderSynthesis preserves sharp insight & falsifiable grounding');
});

test('all 65 purified lenses pass structural, size, and zero-name-leak checks', () => {
  const files = fs.readdirSync(LENS_DIR).filter((f) => f.endsWith('.md')).sort();
  assert.equal(files.length, 65, `expected 65 lenses, got ${files.length}`);
  const banned = ['牛顿', '爱因斯坦', '费曼', '麦克斯韦', '达尔文', '香农', '图灵', '狄拉克', '玻尔', '泡利', '朗道', '贝叶斯'];
  for (const fn of files) {
    const p = path.join(LENS_DIR, fn);
    const stat = fs.statSync(p);
    assert.ok(stat.size >= 7500 && stat.size <= 15000, `${fn} rich lens size ${stat.size} out of 7500..15000 B`);
    const txt = fs.readFileSync(p, 'utf8');
    assert.ok(txt.startsWith('# 去标签五维科学思维透镜'), `${fn} missing H1 header`);
    assert.ok(txt.includes('使用准则'), `${fn} missing 使用准则`);
    const h2s = txt.split('\n').filter((l) => l.startsWith('## '));
    assert.equal(h2s.length, 5, `${fn} should have exactly 5 H2 sections, got ${h2s.length}`);
    const selfPid = fn.replace(/^[^.]+\./, '').replace(/\.md$/, '');
    assert.ok(!txt.toLowerCase().includes(selfPid.replace(/-/g, ' ')), `${fn} leaked own pid`);
  }
});

test('default lensDensity is full (~3000+ chars), lensDensity=none strips only lens body, and Act 3 propagates lensDensity', () => {
  const rFull = runTroupe({
    brief: '双星径向速度观测在三次样条插值后出现 3-sigma 周期残差漂移，如何排查？',
    seed: 19,
    seats: 3,
  });
  const rNone = runTroupe({
    brief: '双星径向速度观测在三次样条插值后出现 3-sigma 周期残差漂移，如何排查？',
    seed: 19,
    seats: 3,
    lensDensity: 'none',
  });
  assert.deepEqual(
    rFull.ensemble.seats.map((s) => s.pid),
    rNone.ensemble.seats.map((s) => s.pid),
    'lensDensity=none must select identical seats for clean ablation'
  );
  for (let i = 0; i < 3; i++) {
    assert.ok(
      rFull.isolated_packets[i].prompt.length >= 2500,
      `seat ${i + 1} full prompt too short: ${rFull.isolated_packets[i].prompt.length}`
    );
    assert.ok(
      rFull.isolated_packets[i].prompt.length - rNone.isolated_packets[i].prompt.length >= 2000,
      `seat ${i + 1} lens body delta too small`
    );
    assert.ok(
      rNone.isolated_packets[i].prompt.includes('内部底账自检'),
      'lensDensity=none must keep BASE_LEDGER_LOCK_ACT1 intact'
    );
  }
  const act3Full = renderAct3(rFull.ensemble.seats, 'CHALK_RETURN_REQUIRED | 回传目标: 思维视角 1 | 结构依据: 测试', '测试题', { seed: 19 });
  const act3None = renderAct3(rFull.ensemble.seats, 'CHALK_RETURN_REQUIRED | 回传目标: 思维视角 1 | 结构依据: 测试', '测试题', { seed: 19, lensDensity: 'none' });
  assert.ok(act3Full.packets[0].prompt.length - act3None.packets[0].prompt.length >= 2000, 'Act 3 must propagate full lens vs none');
});

test('material up to 8000 chars is passed verbatim without 1200-char or 20-joint silent truncation', () => {
  const longMat = Array.from({ length: 45 }, (_, i) => `第${i + 1}条观测记录：样条插值前原始时间戳 t_${i + 1} 残差 ${(i * 0.13).toFixed(2)} m/s。`).join('\n');
  assert.ok(longMat.length > 1200 && longMat.length < 8000);
  const r = runTroupe({
    brief: '排查双星观测残差漂移',
    material: longMat,
    seed: 7,
    seats: 2,
  });
  assert.ok(r.isolated_packets[0].prompt.includes('第45条观测记录'), 'line 30 of material must not be truncated');
});
