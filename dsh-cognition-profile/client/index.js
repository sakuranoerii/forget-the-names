// DSH 浏览器模块。翻译与 locale/*.json 由测试核对，设置通过宿主的 Remote 接口保存。
window.__ModuleLoader__.load({
  id: '@local/dsh-cognition-profile',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'cognition-profile'
    const DICT = {
      "zh": {
        "nav": "科学家群像探索",
        "kicker": "FORGET THE NAMES",
        "title": "科学家群像探索",
        "intro": "让 AI 像科学家一样思考。",
        "start": "开始一次探索",
        "guide": "复制指令，粘贴到新会话，再写下你的问题或观察。",
        "showPrompt": "查看指令",
        "hidePrompt": "收起指令",
        "copy": "复制指令",
        "copied": "已复制",
        "manual": "请手动复制下方指令。",
        "prompt": "请用 cognition_spark 开展一次群像探索。让三个视角分别在独立会话中阅读原题并起草，再请第四个视角对照初稿，检查共同假设，接着推演有价值的线索。必要时把原稿和意见交还对应作者复核，最后综合各稿，说明证据、分歧和未解决的问题。如果无法分开会话，请说明实际做法。我的问题是",
        "library": "科研材料",
        "builtin": "内置卡库",
        "mixed": "自定义摘要 · 内置画像",
        "custom": "自定义卡库",
        "check": "检查卡库",
        "refresh": "重新检查",
        "cards": "摘要卡",
        "lenses": "完整画像",
        "pool": "可指定人选",
        "routing": "默认从完整画像中选择三个起草视角和一个独立审视视角。",
        "mixHint": "已找到自定义摘要，未找到配套画像。默认选人将继续使用内置画像。",
        "limited": "完整画像少于四份。默认三席与独立审视可能无法配齐。",
        "change": "更换卡库",
        "cardsDirLabel": "自定义卡库路径",
        "cardsDirHint": "填写宿主上含 build/personas.json 的目录或该文件的完整路径。完整画像放在配套的 lenses/ 中。留空恢复内置卡库。",
        "pathPlaceholder": "留空使用内置卡库",
        "preview": "检查结果 · 尚未应用",
        "use": "应用此卡库",
        "reset": "恢复内置",
        "discard": "取消",
        "computeLabel": "探索算力建议",
        "computeHint": "自适应会根据问题和材料建议纸笔推导或短计算。计算由宿主执行。",
        "computeAdaptive": "自适应（默认）",
        "computeOn": "建议短计算（L1）",
        "computeOff": "仅纸笔推导（L0）",
        "readOnly": "当前配置只读。",
        "loading": "正在读取设置…",
        "checking": "正在检查卡库…",
        "saving": "正在保存…",
        "saved": "已保存",
        "noNamespace": "找不到设置，请检查插件是否已启用。",
        "loadFailed": "无法读取设置。",
        "saveFailed": "保存失败，请核对当前设置。",
        "stale": "设置已在别处更新，请核对后重试。",
        "reload": "重新加载",
        "missing_digest": "未找到 personas.json。请核对宿主路径和读取权限。",
        "invalid_path": "请输入卡库根目录或有效的 personas.json 文件路径。",
        "invalid_digest": "无法读取卡片摘要。请检查格式、大小和访问权限。",
        "invalid_lenses": "无法完整读取画像。请检查清单、正文、文件大小和权限。",
        "unavailable": "此宿主暂不支持在线检查。请在插件目录运行 node scripts/check-library.mjs 核对卡库，再通过宿主配置更换。",
        "unchanged": "当前卡库未改变。"
      },
      "en": {
        "nav": "Forget the Names",
        "kicker": "DSH PLUGIN",
        "title": "Forget the Names",
        "intro": "Let AI think like a scientist.",
        "start": "Start an exploration",
        "guide": "Paste the instruction into a new chat and add your question or observation.",
        "showPrompt": "View instruction",
        "hidePrompt": "Hide instruction",
        "copy": "Copy instruction",
        "copied": "Copied",
        "manual": "Select and copy the instruction below.",
        "prompt": "Use cognition_spark to explore the following question. Have three independent sessions read the original question and draft separately. Ask a fourth to review the drafts, test shared assumptions and pursue promising leads. When revisions are needed, return each original draft and the relevant comments to its author. Synthesize the findings, evidence, disagreements and open questions. If separate sessions are unavailable, explain how you proceeded. Here is my question.",
        "library": "Research library",
        "builtin": "Built-in library",
        "mixed": "Custom summaries · Built-in profiles",
        "custom": "Custom library",
        "check": "Check library",
        "refresh": "Recheck",
        "cards": "Card summaries",
        "lenses": "Full profiles",
        "pool": "Available by ID",
        "routing": "By default, three authors and an independent reviewer are drawn from the full profiles.",
        "mixHint": "Custom summaries found without matching profiles. Automatic selection will still use the built-in profiles.",
        "limited": "Fewer than four full profiles. The default team may be incomplete.",
        "change": "Change library",
        "cardsDirLabel": "Custom card library path",
        "cardsDirHint": "Use the host directory containing build/personas.json or the full path to that file. Store the matching profiles in lenses/. Clear the field to restore the built-in library.",
        "pathPlaceholder": "Leave blank for the built-in library",
        "preview": "Preview · Not applied",
        "use": "Use this library",
        "reset": "Use built-in",
        "discard": "Cancel",
        "computeLabel": "Computation preference",
        "computeHint": "Adaptive suggests reasoning or a short calculation based on your question and materials. The host runs any calculations.",
        "computeAdaptive": "Adaptive (default)",
        "computeOn": "Short calculations (L1)",
        "computeOff": "Reasoning only (L0)",
        "readOnly": "This configuration is read-only.",
        "loading": "Loading settings…",
        "checking": "Checking library…",
        "saving": "Saving…",
        "saved": "Saved",
        "noNamespace": "Check that the plugin is enabled.",
        "loadFailed": "Could not read settings.",
        "saveFailed": "Could not save. Check the current settings.",
        "stale": "Settings changed elsewhere. Review the latest values and try again.",
        "reload": "Reload",
        "missing_digest": "Could not find personas.json. Check the host path and permissions.",
        "invalid_path": "Enter a library root or a valid path to personas.json.",
        "invalid_digest": "Check the summary format, size and permissions.",
        "invalid_lenses": "Check the profile manifest, files, sizes and permissions.",
        "unavailable": "Live inspection unavailable. Run node scripts/check-library.mjs in the plugin directory and use host settings to switch libraries.",
        "unchanged": "The current library is unchanged."
      }
    }
    const css = `
      .ftn {
        --ink:var(--dsw-alias-label-primary, inherit);
        --soft:var(--dsw-alias-label-secondary, color-mix(in srgb,currentColor 74%,transparent));
        --line:var(--dsw-alias-border-l2,color-mix(in srgb,currentColor 16%,transparent));
        --accent:color-mix(in srgb,#3380ec 64%,currentColor);
        --muted:var(--dsw-alias-bg-layer-1,transparent);
        --surface:var(--dsw-alias-bg-layer-2,transparent);
        color:var(--ink);font-size:14px;line-height:1.55;
        width:100%;max-width:820px;min-width:0;margin:10px auto 18px;overflow-wrap:anywhere;container-type:inline-size;
        contain-intrinsic-inline-size:min(720px,calc(100vw - 64px));
      }
      .ftn *{box-sizing:border-box}
      .ftn p,.ftn h2,.ftn h3{margin:0}
      .ftn h2{font-size:20px;line-height:1.35;letter-spacing:-.03em;font-weight:650}
      .ftn h3{font-size:15px;font-weight:600;letter-spacing:-.01em}
      .ftn .ftn-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:space-between}
      .ftn .ftn-title,.ftn .ftn-btn,.ftn .ftn-tag{display:inline-flex;align-items:center;gap:7px}
      .ftn .ftn-title svg{color:var(--accent)}
      .ftn .ftn-desc{font-size:13px;color:var(--soft);line-height:1.65}
      .ftn .ftn-hero{background:linear-gradient(115deg,rgba(52,119,239,.115),rgba(49,183,183,.055));
        border:1px solid color-mix(in srgb,#3684e3 22%,transparent);border-radius:15px;position:relative;padding:20px;overflow:hidden}
      .ftn .ftn-art{position:absolute;right:0;top:0;width:32%;height:100%;max-width:220px;pointer-events:none}
      .ftn .ftn-hero p{margin-top:8px;max-width:72%}
      .ftn .ftn-kicker{font-size:10.5px;font-weight:700;letter-spacing:.13em;color:var(--accent);margin-bottom:5px}
      .ftn .ftn-box{margin-top:12px;border:1px solid var(--line);background:var(--muted);border-radius:14px;padding:17px 19px}
      .ftn .ftn-stack{display:grid;gap:10px}
      .ftn .ftn-tag{font-size:12px;padding:3px 9px;border-radius:6px;color:color-mix(in srgb,#0b9c80 57%,currentColor);background:rgba(16,155,125,.105);font-weight:540}
      .ftn .ftn-tag:before{content:"";width:6px;height:6px;background:currentColor;border-radius:50%}
      .ftn .ftn-data{display:grid;grid-template-columns:1fr 1fr 1fr;margin:6px 0 2px}
      .ftn .ftn-stat{display:flex;flex-direction:column;align-items:center;gap:2px;text-align:center}
      .ftn .ftn-stat+.ftn-stat{border-left:1px solid var(--line)}
      .ftn .ftn-val{font-size:23px;line-height:1.2;font-weight:620;font-variant-numeric:tabular-nums;letter-spacing:-.03em}
      .ftn .ftn-btn,.ftn select,.ftn input{font:inherit;font-size:13px;line-height:1.45;box-shadow:none;border-radius:8px;
        border:1px solid var(--line);padding:7px 11px;min-height:34px;max-width:100%;color:inherit;background:var(--surface)}
      .ftn .ftn-btn,.ftn select{cursor:pointer;white-space:normal;justify-content:center}
      .ftn .ftn-btn:hover:not(:disabled){background:color-mix(in srgb,currentColor 6%,var(--surface))}
      .ftn .ftn-btn.main{background:#205dcc;color:white;border-color:transparent;font-weight:550;padding-inline:14px}
      .ftn .ftn-btn.main:hover:not(:disabled){background:#174aab}
      .ftn .ftn-btn.link{padding:3px 0;min-height:26px;border:0;background:transparent;color:var(--accent)}
      .ftn .ftn-btn:disabled,.ftn input:disabled,.ftn select:disabled{opacity:.62;cursor:default}
      .ftn :focus-visible{outline:2px solid var(--accent);outline-offset:3px}
      .ftn input{width:100%;min-width:0}
      .ftn .ftn-code{display:block;font-size:12px;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;background:var(--surface);padding:10px;border-radius:8px}
      .ftn .ftn-note{font-size:13px;padding:9px 12px;border-radius:9px;background:rgba(189,128,16,.11);margin-top:5px}
      .ftn .ftn-error{color:var(--dsw-alias-state-error-primary,inherit);font-size:13px;padding:8px 0}
      .ftn .ftn-div{border-top:1px solid var(--line);margin-top:3px;padding-top:12px}
      .ftn .ftn-start{display:flex;gap:12px;align-items:center;flex-wrap:wrap;justify-content:space-between}
      .ftn .ftn-start>div{flex:1 1 235px}
      .ftn .ftn-start p{margin-top:4px}
      .ftn .ftn-step{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:flex-start}
      .ftn .ftn-step svg{flex-shrink:0}
      @container(max-width:440px){
        .ftn .ftn-box,.ftn .ftn-hero{padding:14px}
        .ftn .ftn-art{height:68px;width:28%}
        .ftn .ftn-hero p{max-width:100%}
        .ftn .ftn-stat{padding:0 3px}
        .ftn .ftn-stat .ftn-desc{font-size:12px}
      }
    `
    const valid = v => v?.ns === NS && Number.isInteger(v.revision) && v.revision >= 0 && v.value && typeof v.value === 'object' && !Array.isArray(v.value)
    const icons = {
      copy: 'M9 9h11v12H9z M5 16H3V3h11v2',
      done: 'M4 12l5 5L20 6',
      book: 'M12 6c-2-2-5-3-10-3v15q6-1 10 2 4-3 10-2V3q-6 0-10 3v14',
      settings: 'M3 7h4m4 0h10M3 17h9m4 0h5M7 5h4v4H7zM12 15h4v4h-4z',
      refresh: 'M20 10a8.4 8.4 0 1 0 0 5M20 4v6h-6',
      arrow: 'M5 12h14m-6-6 6 6-6 6',
      edit: 'M4 20l4-1L21 6l-3-3L5 16zM15 6l3 3',
    }
    const icon = (name, size=16) => h('svg', { width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true }, h('path',{d:icons[name]}))
    function artwork() {
      // Three independent lines meet, then a new question branches off.
      return h('svg',{className:'ftn-art',viewBox:'0 0 172 136','aria-hidden':true,fill:'none'},
        ...[28,48,69].map(r=>h('circle',{key:r,cx:119,cy:68,r,stroke:'#568de3',opacity:0.19,strokeDasharray:r===69?'3 5':''})),
        ...[[31,30,'#4488ee'],[15,68,'#7780df'],[40,106,'#13a990']].map(([x,y,c])=>h('g',{key:y,stroke:c,strokeWidth:1.6},
          h('path',{d:'M'+x+' '+y+' C78 '+y+' 80 68 119 68',opacity:0.82}),h('circle',{cx:x,cy:y,r:4,fill:c}))),
        h('path',{d:'M119 68 Q145 68 174 29',stroke:'#4488ee',strokeWidth:1.8}),
        h('path',{d:'M119 68 Q149 68 175 92',stroke:'#13a990',strokeDasharray:'4 4',strokeWidth:1.4}),
        h('circle',{cx:119,cy:68,r:12,fill:'#3981f5',opacity:.14}),
        h('circle',{cx:119,cy:68,r:6,fill:'#347be2',stroke:'white',strokeWidth:1.5}))
    }

    return {
      inject: ['slots', 'locale', 'remote', 'remote.settings'],
      apply(ctx) {
        const { locale, remote } = ctx
        ctx.effect(() => locale.register(NS, DICT), 'cognition-profile: dictionaries')
        const t = locale.bind?.(NS) || (key => {
          const language = locale.getLocale?.() || 'zh'
          return DICT[String(language.active || language).startsWith('zh') ? 'zh' : 'en'][key]
        })
        // Optional live inspection through DSH. No new model-facing tools.
        let mounting
        if (typeof remote.$mount === 'function') {
          const pkg = '@local/dsh-cognition-profile'
          const id = pkg + '#ftnLibrary/inspect'
          const parse = path => {
            if (typeof path !== 'string' || path.length > 4096 || path.includes('\0')) throw new Error('Invalid path')
            return path.trim()
          }
          mounting = Promise.resolve().then(() => remote.$mount({
            package: pkg,
            descriptors: [{
              id, service: 'ftnLibrary', namespace: 'ftnLibrary', method: 'inspect', invocation: { kind: 'direct' },
              parameters: [{ name: 'path', wire: 'path', source: 'json', codec: {
                mode: 'strict', typeSymbol: id + ':path', create: () => ({ parse }),
              } }],
              result: { mode: 'src-json' },
            }],
          })).catch(() => null)
          ctx.effect(() => () => mounting.then(off => off?.()), 'cognition-profile: library diagnostics')
        }
        const inspect = async path => {
          try {
            await mounting
            const api = ctx.get?.('remote.ftnLibrary') || remote.ftnLibrary
            const result = await api?.inspect(path)
            if (result?.ok && result.value?.ok === true && ['builtin','mixed','custom'].includes(result.value.source) &&
                ['cards','lenses','pool'].every(k => Number.isSafeInteger(result.value[k]) && result.value[k] >= 0)) return result.value
            const code = result?.value?.code
            if (['invalid_path','invalid_digest','invalid_lenses','missing_digest'].includes(code)) return { ok:false, code }
          } catch { /* An older host may have settings but no inspection service. */ }
          return { ok:false, code:'unavailable' }
        }
        function Section() {
          const [state, set] = React.useState({ loading:true })
          const sync = React.useRef({ seq:0, checking:0, pending:false, writing:false, editing:false }).current
          const { ns, busy, writable, edit, preview, active, draft, checking } = state
          const patch = value => set(old=>({...old,...value}))
          const activePath = ns?.value.cardsDir || ''
          const disabled = !writable || !!busy
          const label = (kind, key) => h('h3',{className:'ftn-title'},icon(kind,18),t(key))
          const desc = text => h('p',{className:'ftn-desc'},text)
          const btn = (key, fn, kind='', opts={}, sym) => h('button',{type:'button',className:'ftn-btn '+kind,onClick:fn,...opts},
            sym && icon(sym),t(key))
          const error = (key, extra) => h('div',{role:'alert',className:'ftn-error'},t(key),extra ? ' '+extra : '')
          const wrap = (...children)=>h('section',{className:'ftn'},h('style',null,css),...children)
          const hero = h('div',{className:'ftn-hero'},artwork(),h('div',{className:'ftn-kicker'},t('kicker')),h('h2',null,t('title')),desc(t('intro')))

          async function check(path, candidate=false) {
            const id = ++sync.checking
            patch({ checking:true, preview:null })
            const result = await inspect(path)
            if (id === sync.checking) patch({ checking:false, [candidate?'preview':'active']:result })
          }
          async function load() {
            const seq=++sync.seq
            try {
              const result=await remote.settings.describe()
              if (seq!==sync.seq) return
              if (sync.editing) { sync.pending=true; return }
              if (!result?.ok) throw result?.error
              const view=result.value.namespaces.find(x=>x?.ns===NS)
              if (!valid(view)) return set({error:'noNamespace'})
              set(old=>({ns:view,writable:result.value.writable===true,
                error:old.ns && old.error, detail:old.ns && old.detail, saved:old.ns && old.saved,
                active:(old.ns?.value.cardsDir||'')===(view.value.cardsDir||'')?old.active:null,
                copied:old.copied, manual:old.manual, show:old.show}))
              await check(view.value.cardsDir||'')
            } catch (e) {
              if (seq===sync.seq && !sync.editing) set({error:'loadFailed',detail:e?.message})
            }
          }
          function refresh() {
            if (sync.editing || sync.writing) sync.pending=true
            else void load()
          }
          React.useEffect(()=>{
            const off=remote.$on?.('settings/document-updated', name=>{ if (!name || name===NS) refresh() })
            const reset=ctx.on?.('connection/reset',()=>{
              sync.pending=false
              sync.editing=false
              sync.writing=false
              sync.writer=null
              ++sync.checking
              set({loading:true})
              void load()
            })
            void load()
            return ()=>{ ++sync.seq; ++sync.checking; off?.(); reset?.() }
          },[])
          function toggleEditor(open) {
            ++sync.checking
            sync.editing=open
            patch({ edit:open, draft:activePath, preview:null, saved:false, checking:false })
            if (!open && sync.pending) { sync.pending=false; refresh() }
            else if (!open && !active) void check(activePath)
          }
          function changeDraft(value) {
            ++sync.checking
            patch({ draft:value, preview:null, checking:false })
          }
          async function write(field,value) {
            if (disabled || sync.writing) return
            const seq=++sync.seq
            ++sync.checking
            sync.writing=true
            sync.writer=seq
            patch({busy:true,saved:false,error:null,checking:false})
            try {
              if (field==='cardsDir') {
                const now=await inspect(value)
                if (seq!==sync.seq) return
                if (!now.ok || !preview?.ok || ['source','cards','lenses','pool'].some(k=>now[k]!==preview[k])) {
                  patch({preview:now, busy:false,error:now.ok?'stale':null})
                  return
                }
              }
              if (sync.pending) throw new Error('stale')
              const result=await remote.settings.mutate(NS,[{op:'set',path:[field],value}],ns.revision)
              if (seq!==sync.seq) return
              if (!result?.ok || !valid(result.value)) throw result?.error
              sync.editing=false
              patch({ns:result.value,busy:false,edit:false,preview:null,saved:true,active:field==='cardsDir'?preview:active})
              if (field!=='cardsDir' && !active) void check(activePath)
            } catch(e) {
              if (seq!==sync.seq) return
              sync.editing=false
              sync.pending=false
              patch({busy:false,edit:false,error:e?.message==='stale'||e?.code==='settings/conflict'?'stale':'saveFailed',detail:e?.message==='stale'||e?.code==='settings/conflict'?'':e?.message})
              await load()
            } finally {
              if (sync.writer!==seq) return
              sync.writing=false
              if (!sync.editing && sync.pending) {sync.pending=false;refresh()}
            }
          }
          async function copy() {
            try {
              await navigator.clipboard.writeText(t('prompt')+'\n')
              patch({copied:true,manual:false})
            } catch {patch({manual:true,copied:false,show:true})}
          }
          if (state.loading) return wrap(hero,desc(t('loading')))
          const notice = state.error && error(state.error,state.detail)
          if (!ns) return wrap(hero,notice,btn('reload',()=>{set({loading:true});void load()}))
          function summary(info,candidate=false) {
            if (!info) return desc(t('checking'))
            if (!info.ok) return error(info.code, candidate?t('unchanged'):'')
            return h('div',{className:'ftn-stack'},
              h('div',{className:'ftn-row'},h('span',{className:'ftn-tag'},t(info.source)),candidate?desc(t('preview')):null),
              h('div',{className:'ftn-data'},...['cards','lenses','pool'].map(key=>
                h('div',{key,className:'ftn-stat'},h('span',{className:'ftn-val'},info[key]),h('span',{className:'ftn-desc'},t(key))))),
              info.source==='mixed' && h('p',{className:'ftn-note'},t('mixHint')),
              info.lenses<4?h('p',{className:'ftn-note'},t('limited')):desc(t('routing')))
          }
          const path = (draft||'').trim()
          const runCheck = ()=>check(path,true)
          const pathForm = edit && h('div',{className:'ftn-div ftn-stack'},
            h('label',{className:'ftn-stack'},t('cardsDirLabel'),
              h('input',{type:'text','aria-label':t('cardsDirLabel'),maxLength:4096,spellCheck:false,
                disabled,value:draft||'',placeholder:t('pathPlaceholder'),onChange:e=>changeDraft(e.target.value),
                onKeyDown:e=>{if(e.key==='Enter'&&!e.nativeEvent?.isComposing){e.preventDefault();void runCheck()}}})),
            desc(t('cardsDirHint')),
            h('div',{className:'ftn-step'},
              btn('check',runCheck,'',{disabled:disabled||checking},'refresh'),
              activePath && btn('reset',()=>{changeDraft('');void check('',true)},'link',{disabled}),
              btn('discard',()=>toggleEditor(false),'link',{disabled})),
            checking && desc(t('checking')),
            preview && summary(preview,true),
            preview?.ok && path!==activePath && h('div',null,btn('use',()=>write('cardsDir',path),'main',{disabled:disabled||checking})))
          return wrap(hero,
            h('div',{className:'ftn-box ftn-start'},
              h('div',null,h('h3',null,t('start')),desc(t('guide')),
                btn(state.show?'hidePrompt':'showPrompt',()=>patch({show:!state.show,manual:false}),'link',{'aria-expanded':!!(state.show||state.manual)})),
              btn(state.copied?'copied':'copy',copy,'main',{},state.copied?'done':'copy'),
              (state.manual || state.show) && h('div',{style:{flexBasis:'100%'}},state.manual && desc(t('manual')),h('code',{className:'ftn-code'},t('prompt')))),
            h('div',{className:'ftn-box ftn-stack'},
              h('div',{className:'ftn-row'},label('book','library'),
                !edit && h('div',{className:'ftn-step'}, btn('refresh',()=>check(activePath),'link',{disabled:checking||busy},'refresh'),
                  writable && btn('change',()=>toggleEditor(true),'link',{disabled:disabled||checking||!active},'edit'))),
              summary(active),
              !edit && activePath && h('code',{className:'ftn-code'},activePath),
              pathForm),
            h('div',{className:'ftn-box ftn-stack'},
              h('div',{className:'ftn-row'},label('settings','computeLabel'),
                h('select',{value:ns.value.exploreCompute||'adaptive','aria-label':t('computeLabel'),disabled:disabled||!!edit,
                  onChange:e=>write('exploreCompute',e.target.value)},
                ...['adaptive','on','off'].map((v,i)=>h('option',{key:v,value:v},t(['computeAdaptive','computeOn','computeOff'][i]))))),
              desc(t('computeHint'))),
            notice,
            h('div',{role:'status','aria-live':'polite',className:'ftn-desc',style:{marginTop:7}},
              !writable?t('readOnly'):busy?t('saving'):state.saved?t('saved'):checking&&!edit?t('checking'):''))
        }
        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section', id: NS, order: 40, label: () => t('nav'), locale: NS,
        }, Section))
      },
    }
  },
})
