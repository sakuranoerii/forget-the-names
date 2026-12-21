/** 根据题面与批准状态建议算力档位。实际授权和执行由宿主控制。 */

export const GEAR_SCHEMA = 'troupe-compute/1'

export const GEAR_TIERS = {
  L0: {
    id: 'L0',
    name: '纸笔',
    tool_calls: 0,
    wall_s: 0,
    mem_gb: 0,
    cores: 0,
    background: 'forbidden',
    cluster: false,
    note: '只用卡库与常识，不发起任何计算或检索。想不出来就先写下来，不要拿算力遮住思路的洞。',
  },
  L1: {
    id: 'L1',
    name: '沙盒',
    tool_calls: 2,
    wall_s: 30,
    mem_gb: 4,
    cores: 4,
    background: 'forbidden',
    cluster: false,
    note: '至多两次短调用（读一个文件、算一个数），单次 ≤30 秒、≤4 GB、≤4 核，不许后台、不许 sleep 等。',
  },
  L2: {
    id: 'L2',
    name: '深算',
    tool_calls: 20,
    wall_s: 7200,
    mem_gb: 8,
    cores: 8,
    background: 'forbidden',
    cluster: true,
    note: '需宿主/用户显式批准。≥1 分钟或 >8 核或 >8 GB 一律提交集群；本机只做 ≤8 核 / ≤1 分钟 / ≤8 GB。',
  },
}

const HYPOTHESIS_STRIP_RE = /[\s\p{P}\p{S}]+/gu

export function isValidHypothesis(raw) {
  return String(raw || '').replace(HYPOTHESIS_STRIP_RE, '').length >= 8
}

const COMPUTE_EXCLUDE_RE = /思想实验|思维实验|用\s*\d+(?:\.\d+)?\s*分钟(?:讲|说|读|看|介绍|概括|总结)|\b[3456]G\b/gi

const COMPUTE_HINTS = [
  /实验|仿真|数值模拟|仿真模拟|分子模拟|蒙特卡洛模拟|数值|拟合|矩阵|积分|微分方程|蒙特卡洛|跑一下|跑一遍|算一下|计算一下/,
  /\b(ODE|PDE|MC|FEM|SVD|SDP|LP|MCMC)\b/i,
  /\d+(?:\.\d+)?\s*(?:核|cores?|GB|TB|GiB|MiB)\b|\d+(?:\.\d+)?\s*(?:小时|分钟)(?=\s*(?:跑|算|计算|仿真|训练|扫描|迭代|运行|壁钟|预算))/i,
]

export function looksComputational(brief) {
  const s = String(brief || '').replace(COMPUTE_EXCLUDE_RE, ' ')
  return COMPUTE_HINTS.some(re => re.test(s))
}

function hasQuantitativeJoints(jointStats) {
  if (!jointStats || typeof jointStats !== 'object') return false
  const qCount = Number(jointStats.quantityCount || 0)
  const ratio = Number(jointStats.ratio || 0)
  return (Number.isFinite(qCount) && qCount >= 2) || (Number.isFinite(ratio) && ratio >= 0.25)
}

function makeClusterHint(caps) {
  return caps.cluster
    ? '若要 ≥1 分钟 / >8 核 / >8 GB：请使用宿主已获授权的计算集群。未配置集群时暂停并询问用户。'
    : '本档不需要集群；超纲就停下升档，不要偷偷加核。'
}

/**
 * @param {object} args {brief, compute, tier, approved, budget, jointStats, escalationRequest}
 * @param {object} cfg  {exploreCompute}
 * @returns {{ok:boolean, gear?:object, downgraded?:string, warnings?:string[], message?:string, hint?:string}}
 */
export function resolveGear(args = {}, cfg = {}) {
  const mode = ['off', 'on', 'adaptive'].includes(String(args.compute || ''))
    ? String(args.compute)
    : (['off', 'on', 'adaptive'].includes(String(cfg.exploreCompute || '')) ? String(cfg.exploreCompute) : 'adaptive')

  const requested = String(args.tier || '').toUpperCase()
  const esc = args.escalationRequest && typeof args.escalationRequest === 'object' ? args.escalationRequest : null
  const escTo = esc ? String(esc.to || '').toUpperCase() : ''
  const escHyp = esc ? String(esc.hypothesis || '').trim() : ''
  const validHyp = isValidHypothesis(escHyp)
  const budgetNote = String(args.budget || '').trim()
  const warnings = []

  // 优先级 1：compute === 'off'
  if (mode === 'off') {
    const caps = GEAR_TIERS.L0
    return {
      ok: true,
      warnings,
      gear: {
        schema: GEAR_SCHEMA,
        mode,
        tier: 'L0',
        caps,
        why: '探索模式算力已关闭：这一轮只许用卡库与常识。',
        budget_note: budgetNote,
        cluster_hint: makeClusterHint(caps),
        escalation: null,
      },
    }
  }

  // 优先级 2：显式降档至 L0
  if (requested === 'L0') {
    const caps = GEAR_TIERS.L0
    return {
      ok: true,
      warnings,
      gear: {
        schema: GEAR_SCHEMA,
        mode,
        tier: 'L0',
        caps,
        why: mode === 'on' ? '算力已开，按调用方显式降档至 L0 纸笔档。' : '按调用方显式指定的 L0 纸笔档。',
        budget_note: budgetNote,
        cluster_hint: makeClusterHint(caps),
        escalation: null,
      },
    }
  }

  const isCompBrief = looksComputational(args.brief)
  const isQuantJoints = hasQuantitativeJoints(args.jointStats)
  const baseline = (isCompBrief || isQuantJoints) ? 'L1' : 'L0'

  // 优先级 3：请求 L2 但未获批准 → 回落至基线（绝不反向提权 L0 -> L1）
  if ((requested === 'L2' || escTo === 'L2') && args.approved !== true) {
    const fallbackTier = mode === 'on' ? 'L1' : baseline
    const caps = GEAR_TIERS[fallbackTier]
    const msg = fallbackTier === 'L1'
      ? 'L2 深算需要用户显式批准（approved:true）；本轮已压回 L1 沙盒档。'
      : 'L2 深算需要用户显式批准（approved:true）；当前问题基线为纸笔讨论，本轮维持 L0 纸笔档（不反向提权）。'
    return {
      ok: true,
      downgraded: 'approval_required',
      warnings,
      message: msg,
      hint: fallbackTier === 'L1'
        ? '先用 L1 跑一轮，把「必须算的那一个数」写清楚，再来申请 L2。'
        : '如需算力，请先提供明确的可检验假设（>=8 个有效字符）申请 L0→L1 沙盒验证，或由宿主批准 L2。',
      gear: {
        schema: GEAR_SCHEMA,
        mode,
        tier: fallbackTier,
        caps,
        why: fallbackTier === 'L1'
          ? 'L2 未获批准，回落到基线 L1（≤2 次调用、≤30 秒、≤4 GB、≤4 核）。'
          : 'L2 未获批准，回落到基线 L0（0 次调用，禁止借未批 L2 反向升档）。',
        cluster_hint: makeClusterHint(caps),
        budget_note: budgetNote,
        requested_tier: 'L2',
        downgraded: 'approval_required',
        escalation: null,
      },
    }
  }

  // 优先级 4：请求 L2 且 approved === true → 要求宿主核实批准状态
  if ((requested === 'L2' || escTo === 'L2') && args.approved === true) {
    const caps = GEAR_TIERS.L2
    return {
      ok: true,
      warnings,
      gear: {
        schema: GEAR_SCHEMA,
        mode,
        tier: 'L2',
        caps,
        why: escTo === 'L2' ? '调用方申请升档至 L2 深算（已声明批准，需宿主确认）。' : '调用方显式要 L2（已声明批准，需宿主确认）。',
        budget_note: budgetNote,
        cluster_hint: makeClusterHint(caps),
        escalation: {
          approved: true,
          approval_status: 'caller_claimed_unverified',
          requires_host_confirmation: true,
          ...(validHyp ? { hypothesis: escHyp } : {}),
        },
      },
    }
  }

  // 优先级 5：mode === 'on'
  if (mode === 'on') {
    const caps = GEAR_TIERS.L1
    return {
      ok: true,
      warnings,
      gear: {
        schema: GEAR_SCHEMA,
        mode,
        tier: 'L1',
        caps,
        why: requested === 'L1' ? '算力已开，按调用方指定的 L1。' : '算力已开，默认沙盒档。',
        budget_note: budgetNote,
        cluster_hint: makeClusterHint(caps),
        escalation: null,
      },
    }
  }

  // 优先级 6：adaptive 且基线已为 L1
  if (baseline === 'L1') {
    const caps = GEAR_TIERS.L1
    return {
      ok: true,
      warnings,
      gear: {
        schema: GEAR_SCHEMA,
        mode,
        tier: 'L1',
        caps,
        why: isCompBrief
          ? '自适应：brief 里有明确计算/实验需求，给沙盒档（≤2 次调用、≤30 秒）。'
          : '自适应：材料包含多个量化关节，给沙盒档（≤2 次调用、≤30 秒）。',
        budget_note: budgetNote,
        cluster_hint: makeClusterHint(caps),
        escalation: null,
      },
    }
  }

  // 优先级 7：adaptive 且基线为 L0，携带有效可检验假设申请 L0→L1
  if (escTo === 'L1' && validHyp) {
    const caps = GEAR_TIERS.L1
    return {
      ok: true,
      warnings,
      gear: {
        schema: GEAR_SCHEMA,
        mode,
        tier: 'L1',
        caps,
        why: '带明确可检验假设的 L0→L1 自动升档（沙盒档：≤2 次调用、≤30 秒）。',
        budget_note: budgetNote,
        cluster_hint: makeClusterHint(caps),
        escalation: {
          approved: true,
          approval_status: 'auto_hypothesis',
          requires_host_confirmation: false,
          hypothesis: escHyp,
        },
      },
    }
  }

  // 优先级 8：adaptive 且基线为 L0，直传 tier:'L1' 或假设不合格 → 拒止并压回 L0
  if (requested === 'L1' || escTo === 'L1') {
    const caps = GEAR_TIERS.L0
    warnings.push('L0→L1 升档需要填写有效可检验假设（escalationRequest.hypothesis 去标点空白后至少 8 个字符），当前维持 L0。')
    return {
      ok: true,
      downgraded: 'hypothesis_required',
      warnings,
      gear: {
        schema: GEAR_SCHEMA,
        mode,
        tier: 'L0',
        caps,
        why: '申请 L1 升档但缺少有效可检验假设（>=8 个有效字符），维持纸笔档（L0）。',
        budget_note: budgetNote,
        cluster_hint: makeClusterHint(caps),
        requested_tier: 'L1',
        downgraded: 'hypothesis_required',
        escalation: null,
      },
    }
  }

  // 优先级 9：adaptive 默认 L0
  const caps = GEAR_TIERS.L0
  return {
    ok: true,
    warnings,
    gear: {
      schema: GEAR_SCHEMA,
      mode,
      tier: 'L0',
      caps,
      why: '自适应：brief 看起来是纯推断/讨论，给纸笔档（0 次调用）。需要算时携带可检验假设再升档。',
      budget_note: budgetNote,
      cluster_hint: makeClusterHint(caps),
      escalation: null,
    },
  }
}

/** 给 spark 渲染的说明行（零 LLM，纯文本） */
export function gearBlock(gear) {
  if (!gear) return ''
  const c = gear.caps || {}
  const limits = c.tool_calls === 0
    ? '0 次工具调用'
    : c.tool_calls + ' 次调用 / ≤' + c.wall_s + ' 秒 / ≤' + c.mem_gb + ' GB / ≤' + c.cores + ' 核' + (c.background === 'forbidden' ? ' / 禁后台' : '')
  return [
    '## 本轮算力档：' + gear.tier + ' ' + (c.name || ''),
    '- 上限：' + limits,
    '- 理由：' + gear.why,
    '- 集群：' + (gear.cluster_hint || '本档不需要集群。'),
    ...(gear.budget_note ? ['- 预算备注：' + gear.budget_note] : []),
    '- 越档怎么办：停下，写清「必须算的是哪一个数」，再向用户申请升档；不要偷偷加核或改小规模。',
  ].join('\n')
}
