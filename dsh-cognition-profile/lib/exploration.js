import { createHash } from 'node:crypto'
import { loadDigest, resolveDigestPath, SparkDigestError } from './spark.js'
import { runTroupe, renderAct2, renderAct3, renderSynthesis, loadPool, assistTroupe, issueSessionToken, resolveSessionToken, parseAct2Verdict, selectClosureSeat } from './troupe.js'
import { resolveGear, gearBlock } from './compute.js'
import { compileParameters } from './tool-schema.js'

// 补验只替换当前一轮的 N+1 席。会话过期后这条映射随之释放。
const closureBySession = new WeakMap()
// 只记最近一次派发的席次和输入摘要，不保留问题、审视原文或作者稿件。
const dispatchBySession = new WeakMap()
function dispatchKey(brief, critique) {
  return createHash('sha256').update(JSON.stringify([brief, critique || ''])).digest('hex')
}

function currentReceipt(receipt, closure) {
  if (!receipt || !closure) return receipt
  const { pid, label_4part, source_layer, region, domain } = closure
  return {
    ...receipt,
    original_critic: receipt.critic,
    critic: { slot: receipt.seats.length + 1, role: 'closure', pid, label_4part, source_layer, region, domain },
  }
}

const ACTIONS = ['render', 'act2', 'act3', 'synthesize', 'assist']

// 席位由本轮实际名单决定。保留原文和下标，不能通过过滤空稿让后续席位前移。
function requireDrafts(drafts, count) {
  if (!Array.isArray(drafts) || drafts.length !== count) {
    throw new SparkDigestError(
      `请按席次提交 ${count} 份初稿。Expected ${count} drafts in act1_outputs, ordered by slot.`,
      'draft_count_mismatch')
  }
  // findIndex 也会检查稀疏数组的空位。
  const i = drafts.findIndex(draft => typeof draft !== 'string' || !draft.trim())
  if (i >= 0) {
    throw new SparkDigestError(
      `第 ${i + 1} 席缺少有效初稿，请补齐后重试。Provide nonempty text in act1_outputs[${i}].`,
      'invalid_draft')
  }
}

/** DSH 与本地命令共用同一个工具定义和执行路径。 */
export function createSparkTool(readConfig = () => ({}), warn = () => {}) {
  return {
    name: 'cognition_spark',
    description: 'Scientific exploration with de-labeled research experiences (科学家群像探索). '
      + 'Pass the original question as brief. Render independent perspectives, then use their drafts for an independent critique, '
      + 'optional targeted revision and synthesis. The tool prepares prompts for the host model. '
      + 'Reuse the same brief and session_token between stages. Optional address mode uses five introducer categories.',
    parameters: compileParameters({
      brief: { type: 'string', required: true, description: 'The research question or provocation to explore.' },
      hosts: {
        type: 'array', items: { type: 'string' },
        description: 'Address mode seat list. Each entry is a category id (cn-classical, cn-modern-early, cn-modern-late, '
          + 'west-early, west-modern) or a card pid. Omit to seat all five categories; the individual host within '
          + 'each category rotates with brief+seed.',
      },
      hostCount: { type: 'integer', description: 'Perspectives (1–8, default 3). In address mode: 1–5 introducers, default 5.' },
      k: { type: 'integer', default: 1, description: 'Address mode nominees per introducer (1–4, default 1).' },
      seed: { type: 'integer', default: 0, description: 'Deterministic salt; same brief+seed ⇒ same ensemble (default 0).' },
      compute: {
        type: 'string',
        enum: ['off', 'on', 'adaptive'],
        description: 'Compute gear for this exploration round: off = pen-and-paper (no tool calls), on = sandbox (<=2 calls, '
          + '<=30 s, <=4 GB, <=4 cores), adaptive = pick from best-effort brief cues and material quantitative joints (default, '
          + 'from config exploreCompute).',
      },
      tier: { type: 'string', enum: ['L0', 'L1', 'L2'], description: 'Request a gear tier. The effective tier can be lower: compute off forces L0; an L0->L1 request '
        + 'needs a valid escalation hypothesis; an unapproved L2 falls back to the baseline or L1. L2 requires approved:true.' },
      approved: { type: 'boolean', default: false, description: 'Declare that the user explicitly approved L2 deep compute. The tool records this as '
        + 'caller_claimed_unverified; the host must confirm the approval.' },
      budget: { type: 'string', description: 'Optional human note on the compute budget, e.g. "≤2 次调用" or "L1 就够".' },
      action: { type: 'string', enum: ACTIONS, default: 'render', description: 'render (default), act2 (critique), act3 (revision), synthesize (final prompt), assist (on-demand ideas).' },
      phase: { type: 'string', enum: ['bottleneck', 'review'], default: 'bottleneck', description: 'assist: load bottleneckOperators or postDraftVetoes on demand.' },
      slot: { type: 'integer', description: 'assist: 1-based slot index to fetch on-demand Module 2 operators for.' },
      target_slots: { type: 'array', items: { type: 'integer' }, description: 'act3: optional 1-based author slots. For stateless synthesis repeat any explicit override. A closure check is added separately.' },
      seat_pids: { type: 'array', items: { type: 'string' }, description: 'Optional seat pids from Act I receipt to lock exact seats across acts.' },
      critic_pid: { type: 'string', description: 'Optional critic pid from Act I receipt to lock exact critic in act2.' },
      include_receipt: { type: 'boolean', default: false, description: 'If true, include provenance receipt even in hidden mode (default false in hidden mode to prevent name/pid leakage).' },
      mode: { type: 'string', enum: ['orthogonal_with_quota', 'address'], description: 'Omit for automatic routing: nonempty hosts select address, otherwise orthogonal_with_quota. An explicit mode takes precedence.' },
      visibility: { type: 'string', enum: ['hidden', 'labeled', 'named'], description: 'Omit for hidden in orthogonal mode or named in address mode. Address accepts named only.' },
      material: { type: 'string', description: 'Source material for the independent perspectives in render (orthogonal mode).' },
      material_max_chars: { type: 'integer', description: 'Act I verbatim material limit in characters (default 16000, minimum 1200). Independent of synthesis max_chars. Supplying this option requests injection details.' },
      allow_sampling: { type: 'boolean', description: 'Only when explicitly true, allow Act I to sample oversized material. Otherwise return material_too_large. Supplying this option requests injection details, even when false.' },
      act1_outputs: { type: 'array', items: { type: 'string' }, description: 'act2: Act I outputs from the N perspectives.' },
      act2_critique: { type: 'string', description: 'act3/synthesize: independent critique. Replay for stateless assist after a closure swap.' },
      act3_outputs: { type: 'array', items: { type: 'string' }, description: 'synthesize: optional revisions in act3.packets order, including any independent check.' },
      max_chars: { type: 'integer', description: 'synthesize: optional approximate CJK character limit for the final answer.' },
      escalation_request: { type: 'object', additionalProperties: true, description: 'Optional escalation request {to:"L1"|"L2", hypothesis:"..."}; '
        + 'L1 needs a hypothesis with at least 8 non-punctuation characters; L2 requires approved:true.' },
      session_token: { type: 'string', description: 'Opaque token from render to lock exact seats/critic across later actions without exposing pids.' },
    }),
    output: {
      schema: { type: 'object', additionalProperties: true },
      render: (_args, value) => {
        if (!value || typeof value !== 'object') {
          return [{ type: 'text', text: String(value || '') }]
        }
        const blocks = []
        const humanText = String(value.text || value.error || '')
        if (humanText) blocks.push({ type: 'text', text: humanText })
        const { text: _omitText, ...structured } = value
        blocks.push({
          type: 'text',
          text: '```json\n' + JSON.stringify(structured, null, 2) + '\n```',
        })
        return blocks
      },
    },
    async execute(args) {
      const sparkAction = String((args && args.action) || 'render')
      if (!ACTIONS.includes(sparkAction)) {
        return { ok: false, code: 'unsupported_action', error: 'Unknown exploration action: ' + sparkAction }
      }
      const brief = String((args && args.brief) || '').trim()
      if (!brief) return { ok: false, code: 'empty_brief', error: 'brief 不能为空', text: 'brief 不能为空' }

      let lockedState = null
      if (args && args.session_token !== undefined && args.session_token !== null && String(args.session_token).trim() !== '') {
        const tokRes = resolveSessionToken(args.session_token)
        if (!tokRes.ok) {
          return { ok: false, code: tokRes.code, error: tokRes.error, text: tokRes.error }
        }
        lockedState = tokRes.state
      }

      const cfg = readConfig()
      const path = resolveDigestPath(cfg.cardsDir)
      try {
        const digest = loadDigest(path)
        const seed = lockedState
          ? lockedState.seed
          : (Number.isFinite(Number(args && args.seed)) ? Math.trunc(Number(args.seed)) : 0)
        const effectiveMode = lockedState ? lockedState.mode : (args && args.mode)
        const effectiveVisibility = lockedState ? lockedState.visibility : (args && args.visibility)
        const effectiveSeatPids = lockedState ? lockedState.seat_pids : (args && args.seat_pids)
        const effectiveCriticPid = lockedState ? lockedState.critic_pid : (args && args.critic_pid)
        const effectiveHostCount = lockedState ? lockedState.count : (args && args.hostCount)

        const troupeRes = runTroupe(digest, brief, {
          seed,
          k: args && args.k,
          hostCount: effectiveHostCount,
          hosts: lockedState ? undefined : (args && args.hosts),
          mode: effectiveMode,
          visibility: effectiveVisibility,
          material: sparkAction === 'render' ? args.material : undefined,
          material_max_chars: args?.material_max_chars,
          allow_sampling: args?.allow_sampling,
          seatPids: effectiveSeatPids,
          criticPid: effectiveCriticPid,
          baseDir: cfg.cardsDir,
        })
        if (troupeRes?.ok === false) {
          return { ...troupeRes, text: String(troupeRes.message || troupeRes.error || '群像探索未执行') }
        }
        const { ensemble, text, isolated_packets, critic, receipt, landing, jointStats } = troupeRes

        if (troupeRes.mode === 'address' && ['act2', 'act3', 'assist'].includes(sparkAction)) {
          const msg = `mode:'address' 不支持 action:'${sparkAction}'（仅 orthogonal_with_quota 模式支持多幕与按需辅助）`
          return { ok: false, code: 'unsupported_action_for_mode', error: msg, text: msg }
        }

        // 在签发令牌、修改派发记录之前校验。点名介绍不产生独立初稿。
        const hostWarnings = []
        if (troupeRes.mode === 'orthogonal_with_quota') {
          if (sparkAction === 'act2' || sparkAction === 'synthesize') {
            requireDrafts(args.act1_outputs, ensemble.seats.length)
          }
          if (sparkAction === 'act3' || sparkAction === 'synthesize') {
            const review = args.act2_critique ?? ''
            if (typeof review !== 'string' || (sparkAction === 'act3' && !review.trim())) {
              const error = '请提交独立审视全文。Provide the complete review in act2_critique.'
              const failure = { ok: false, code: 'missing_critique', error, text: error }
              if (sparkAction === 'act3') return { ...failure, schema: 'troupe-act3/1',
                converged: false, target_slots: [], packets: [], verdict: parseAct2Verdict('') }
              return failure
            }
            // 合稿允许仅使用完整初稿；用结构化提示向主持端披露未审视。
            if (!review.trim()) hostWarnings.push('missing_critique')
          }
        }

        const gearRes = resolveGear({
          brief,
          compute: args && args.compute,
          tier: args && args.tier,
          approved: args && args.approved,
          budget: args && args.budget,
          jointStats,
          escalationRequest: args && args.escalation_request,
        }, { exploreCompute: cfg.exploreCompute })
        if (!gearRes.ok) return { ok: false, error: gearRes.message, code: gearRes.error, hint: gearRes.hint, compute: gearRes.gear, text: gearRes.message }
        const gear = gearRes.gear
        const isHidden = troupeRes.mode === 'orthogonal_with_quota' ? (troupeRes.visibility || 'hidden') === 'hidden' : (troupeRes.visibility || 'named') === 'hidden'
        const safeReceipt = (!isHidden || (args && args.include_receipt === true)) ? (receipt || null) : null
        // 成功后才签发令牌和写入席位。无令牌的失败请求也不能挤出别人的会话。
        const commitSession = (closure = null) => {
          if (troupeRes.mode !== 'orthogonal_with_quota') return null
          const token = lockedState ? String(args.session_token).trim() : issueSessionToken({
            seat_pids: ensemble.seats.map(s => s.pid),
            critic_pid: critic ? critic.pid : null,
            mode: troupeRes.mode,
            visibility: troupeRes.visibility || 'hidden',
            seed,
            count: ensemble.seats.length,
          })
          if (lockedState && (sparkAction === 'act2' || sparkAction === 'render')) dispatchBySession.delete(lockedState)
          if (closure) closureBySession.set(lockedState || resolveSessionToken(token).state, closure.pid)
          else if (lockedState) closureBySession.delete(lockedState)
          return token
        }
        const downgradeNote = gearRes.downgraded
          ? ('\n> 本轮算力降档：' + (gearRes.message || gearRes.downgraded))
          : ''
        const computeWarnings = Array.isArray(gearRes.warnings) ? gearRes.warnings : []

        if (sparkAction === 'act2') {
          if (!critic) {
            const msg = '当前模式未生成独立外部审视者（critic），无法执行 act2'
            return { ok: false, code: 'unsupported_action_for_mode', error: msg, text: msg }
          }
          const act2 = renderAct2(critic, args.act1_outputs, brief, {
            seed, visibility: troupeRes.visibility, slot: ensemble.seats.length + 1, pool: troupeRes._pool,
          })
          return { ok: true, mode: 'act2', ...act2, session_token: commitSession(),
            verdict_format: '末行只写一条纯文本判定，不带反引号。End with one plain-text verdict line, without backticks.',
            text: act2.prompt + '\n\n' + gearBlock(gear) + downgradeNote, compute: gear, compute_warnings: computeWarnings, receipt: safeReceipt }
        }
        if (sparkAction === 'act3') {
          const seatsPool = troupeRes._pool || loadPool(digest, { baseDir: cfg.cardsDir })
          const seatMap = new Map(seatsPool.map(x => [x.pid, x]))
          const seatItems = ensemble.seats.map(s => seatMap.get(s.pid) || s.card)
          let closure = null
          const act3 = renderAct3(seatItems, (args && args.act2_critique) || '', brief, {
            seed, visibility: troupeRes.visibility, targetSlots: args && args.target_slots,
            pool: seatsPool, criticPid: critic?.pid, onClosureSeat: item => { closure = item },
          })
          if (act3.ok === false) return act3
          if (!args.target_slots?.length && (act3.verdict.status === 'unspecified' ||
              (act3.verdict.status === 'chalk_return_required' && !act3.verdict.target_slots.length))) {
            hostWarnings.push('confirm_targets')
          }
          const token = commitSession(closure)
          dispatchBySession.set(lockedState || resolveSessionToken(token).state, {
            key: dispatchKey(brief, args.act2_critique), slots: act3.packets.map(p => p.slot),
          })
          return { ok: true, mode: 'act3', ...act3, session_token: token,
            ...(hostWarnings.length ? { host_warnings: hostWarnings } : {}),
            text: act3.text + '\n\n' + gearBlock(gear) + downgradeNote, compute: gear, compute_warnings: computeWarnings, receipt: currentReceipt(safeReceipt, closure) }
        }
        // 进程内沿用原令牌。命令行可用相同题面、选人参数和审视稿重演补验。
        let closure = null
        const dispatch = lockedState && dispatchBySession.get(lockedState)
        if (sparkAction === 'assist' || sparkAction === 'synthesize') {
          const activePid = lockedState && closureBySession.get(lockedState)
          if (activePid) {
            closure = troupeRes._pool.find(x => x.pid === activePid)
            if (!closure) {
              return { ok: false, code: 'missing_closure_seat', error: '当前卡库找不到这次补验的席位。' }
            }
          } else if (!dispatch && critic && args.act2_critique && parseAct2Verdict(args.act2_critique, ensemble.seats.length).needs_closure_swap) {
            closure = selectClosureSeat(troupeRes._pool, [...ensemble.seats.map(x => x.pid), critic.pid], brief, seed)
            if (!closure && (sparkAction === 'assist' || args.act3_outputs?.length)) {
              throw new SparkDigestError('没有可用的独立补验者，请核对卡库与回传安排。', 'missing_closure_seat')
            }
          }
        }
        if (sparkAction === 'synthesize') {
          if (args.act3_outputs != null && (!Array.isArray(args.act3_outputs) ||
              Array.from(args.act3_outputs).some(t => typeof t !== 'string' || !t.trim()))) {
            throw new SparkDigestError('请提供非空修订稿的数组，或省略 act3_outputs。', 'revision_count_mismatch')
          }
          if (args.act3_outputs?.length && dispatch && dispatch.key !== dispatchKey(brief, args.act2_critique)) {
            throw new SparkDigestError('题面或审视稿与本轮派发不一致，请核对原文。', 'revision_route_mismatch')
          }
          const syn = renderSynthesis(brief, {
            act1Outputs: (args && args.act1_outputs) || [],
            act2Critique: (args && args.act2_critique) || '',
            act3Outputs: (args && args.act3_outputs) || [],
          }, {
            maxChars: args && args.max_chars,
            seatCount: ensemble.seats.length, dispatchedSlots: dispatch?.slots, targetSlots: args.target_slots,
          })
          return { ok: true, mode: 'synthesize', ...syn, session_token: commitSession(closure),
            ...(hostWarnings.length ? { host_warnings: hostWarnings } : {}),
            text: syn.prompt, compute: gear, compute_warnings: computeWarnings, receipt: currentReceipt(safeReceipt, closure) }
        }
        if (sparkAction === 'assist') {
          const rawSlot = args && args.slot !== undefined ? Number(args.slot) : 1
          const maxSlot = ensemble.seats.length + (critic ? 1 : 0)
          if (!Number.isInteger(rawSlot) || rawSlot <= 0 || rawSlot > maxSlot) {
            const msg = `slot=${args && args.slot} 越界或非法（合法范围 1..${maxSlot}，其中 ${ensemble.seats.length + 1} 为独立外部审视者）`
            return { ok: false, code: 'invalid_slot', error: msg, text: msg }
          }
          const seatsPool = troupeRes._pool || loadPool(digest, { baseDir: cfg.cardsDir })
          const seatMap = new Map(seatsPool.map(x => [x.pid, x]))
          const isCriticSlot = Boolean(critic && rawSlot === ensemble.seats.length + 1)
          const item = isCriticSlot
            ? (closure || seatMap.get(critic.pid) || critic)
            : (seatMap.get(ensemble.seats[rawSlot - 1].pid) || ensemble.seats[rawSlot - 1].card)
          const assist = assistTroupe(item, (args && args.phase) || 'bottleneck', { visibility: troupeRes.visibility, slot: rawSlot })
          if (assist.ok === false) return { ...assist, text: assist.error }
          return {
            ok: true,
            mode: 'assist',
            slot: rawSlot,
            role: isCriticSlot ? (closure ? 'closure' : 'critic') : 'seat',
            ...(closure && safeReceipt ? { receipt: currentReceipt(safeReceipt, closure) } : {}),
            session_token: commitSession(closure),
            ...assist,
            compute: gear,
            compute_warnings: computeWarnings,
            text: JSON.stringify(assist, null, 2),
          }
        }
        const cardView = c => ({
          pid: c.pid, person: c.person, tier: c.tier, lang: c.lang, group: c.group,
          reconstructed: !!c.reconstructed, hooks: c.hooks || [], entries: c.entries || [],
        })
        const hosts = isHidden
          ? ensemble.seats.map((s, i) => ({
              slot: i + 1, role_label: `思维视角 ${i + 1}`, region: s.categoryId, source_layer: s.source_layer || 'card',
            }))
          : ensemble.seats.map(s => ({
              pid: s.pid, person: s.card.person, category: s.categoryId, category_label: s.categoryLabel,
              axis: s.axis, era: s.era, tier: s.card.tier, reconstructed: !!s.card.reconstructed,
            }))
        const guests = []
        for (const s of ensemble.seats) {
          for (const p of ensemble.picks.get(s.pid) || []) {
            guests.push({
              pid: p.card.pid, person: p.card.person, tier: p.card.tier, lang: p.card.lang,
              group: p.card.group, kind: p.kind, note: p.note || '', host: s.pid,
              layer: p.layer, seen: p.entry ? { layer: p.entry.layer, text: p.entry.text, quote: p.entry.quote || '' } : null,
            })
          }
        }
        const allCards = [...ensemble.seats.map(s => s.card), ...[...ensemble.picks.values()].flat().map(p => p.card)]
        const gearText = gearBlock(gear)

        // 抽样时不能让 output.render 的 JSON 块重新带入原文或未读关节。
        // 使用新参数时单独报告注入量，隐藏身份的调用方也能核对。
        const injection = receipt?.injection
        const sampled = injection?.mode === 'sampled'
        const reportInjection = injection && (args.material_max_chars !== undefined || args.allow_sampling !== undefined)
        return {
          ok: true,
          mode: troupeRes.mode || 'troupe',
          visibility: troupeRes.visibility || 'named',
          session_token: commitSession(),
          text: text + '\n\n' + gearText + downgradeNote,
          isolated_packets: isolated_packets || [],
          receipt: safeReceipt,
          ...(reportInjection ? { injection } : {}),
          landing: sampled ? null : (landing || null),
          ...(sampled && landing ? { landing_summary: {
            landing_id: landing.landing_id, scope: 'parsed', chars: injection.chars_total, lines: landing.lines,
            chars_included: injection.chars_included, joints_included: injection.joints_included,
            truncated: injection.truncated,
            counts: landing.counts, coverage: landing.coverage, warnings: landing.warnings,
          } } : {}),
          compute: gear,
          compute_warnings: computeWarnings,
          hosts,
          guests: isHidden ? [] : guests,
          cards: isHidden ? [] : allCards.map(cardView),
          meta: {
            cards_version: digest.cards_version || '', digest: path, seed,
            hosts: ensemble.seats.length, guests: guests.length,
            k: (() => {
              const first = ensemble.seats[0]
              return first ? (ensemble.picks.get(first.pid) || []).length : 0
            })(),
            warnings: ensemble.warnings || [],
            count_excerpts: allCards.reduce((n, c) => n + ((c && c.entries) || []).length, 0),
          },
        }
      } catch (err) {
        const msg = err instanceof SparkDigestError ? err.message : (err && err.message) || String(err)
        warn('[cognition-profile] spark 失败：%s', msg)
        const errCode = err instanceof SparkDigestError ? err.code : 'spark_failed'
        const kind = (errCode === 'missing_digest' || errCode === 'empty_digest') ? 'assets_missing' : 'spark_failed'
        return { ok: false, kind, error: msg, code: errCode, text: '群像探索失败：' + msg }
      }
    },
  }
}
