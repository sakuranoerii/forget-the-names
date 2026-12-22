# Forget the Names · 独立探索核心 · 1.0.1

需要 Node.js 22 或更新版本。核心只使用 Node 内置模块和包内数据，支持命令行与 JavaScript 调用。它准备各阶段的研究材料，由使用者选择模型来阅读、推演和写作。核心不调用模型、不联网、不代为执行研究中的计算。

## Standalone core · Quick start

Use Node.js 22 or newer. Install the local archive and run the example below. The command returns JSON. Send each `isolated_packets[i].prompt` to a separate model context. The profiles and instructions are in Chinese. The core runs locally and makes no model calls. Choose one route from the first round. For the CLI, repeat the question, seed and selection parameters on each call and omit `session_token`. The JavaScript example starts a separate run with its own seed. In that run, return one nonblank draft per slot in the original order, using the same tool instance, question and session token. Check `ok` and any `host_warnings` before dispatching the next round.

## 安装与试用

将本地压缩包放入工作目录，运行以下命令。安装后包名为 `forget-the-names-core`。

```sh
npm install --offline --ignore-scripts --no-audit ./forget-the-names-core-1.0.1.tgz
npx --offline ftn-explore "怎样区分测量漂移与真实信号？"
```

也可以直接解压并进入 `package` 目录，运行 `node scripts/explore.mjs "研究问题"`，或把 UTF-8 请求作为标准输入。命令行每次启动新进程，输出 JSON 不含 `session_token`，传入非空 `session_token` 会以退出码 2 失败。跨进程请重复原题、种子和选人参数，标点变化也可能改变人选。补验后如需在另一个进程调用 `assist`，还须传入同一份 `act2_critique`。

## 接入模型

以下 JavaScript 示例从第一轮重新选人，种子与上面的命令行示例不同。请用本次返回的席位重新起草。示例只调用工具，不执行推理。请将每份 `prompt` 分别交给一个独立上下文，再把得到的初稿按席次交回工具。

```js
import { createSparkTool } from 'forget-the-names-core'

const tool = createSparkTool()
const brief = '怎样区分测量漂移与真实信号？'
const first = await tool.execute({ brief, seed: 42 })
if (!first.ok) throw new Error(first.error)
const { isolated_packets, session_token } = first
console.log(isolated_packets.map(packet => packet.prompt))

// 在同一进程内调用。drafts 是模型实际生成的初稿字符串数组。
async function critique(drafts) {
  return tool.execute({ action: 'act2', brief, session_token, act1_outputs: drafts })
}
```

`createSparkTool` 返回 `{ name, description, parameters, output, execute }`。用 `await tool.execute(args)` 取得结果。每个动作都需要原始 `brief`，同一进程内续接请同时传入首轮的 `session_token`。`parameters` 是 27 项输入参数的 JSON Schema，静态定义只要求 `brief`。各动作还会检查下面列出的稿件。

| 动作 | 必需 / 主要输入 | 返回 |
| --- | --- | --- |
| `render`（默认） | `brief`。可选 `material`、`seed`、`hostCount` | `isolated_packets[]`、`text`、`hosts`、`guests`、`cards`、`meta`、`landing`、`compute`、`receipt`、`session_token` |
| `act2` | `act1_outputs`（按席次顺序的全部初稿） | `prompt`、`verdict_format`、`role_label`、`pid_hidden`、`visibility`、`session_token`、`compute`、`receipt` |
| `act3` | `act2_critique`（审视全文，末行判定）。可选 `target_slots` | `schema:"troupe-act3/1"`、`converged`、`verdict`、`closure_swap`（收敛时省略）、`target_slots`、`packets[]`、`text`、`session_token`、可选 `host_warnings` |
| `synthesize` | `act1_outputs`、`act2_critique`。可选 `act3_outputs`、`target_slots`、`max_chars` | `schema:"troupe-synthesis/1"`、`brief`、`has_act3`、`prompt`、`text`、`session_token`、可选 `host_warnings` |
| `assist` | `slot`（1 起）、`phase`（`bottleneck`/`review`） | `schema:"troupe-assist/1"`、`available`、`count`（可能省略）、`items`、`slot`、`role`、`session_token` |

`render.isolated_packets` 内每项含 `slot`、`role_label`、`prompt`、`pid_hidden`。`act3.packets` 中的补验包另含 `is_closure_swap:true`。`compute` 是建议档位（L0 纸笔 0 次调用，L1 ≤2 次、≤30 秒、≤4 GB、≤4 核，L2 ≤20 次、≤7200 秒、≤8 GB、≤8 核且需批准）。`compute:"off"` 强制 L0。`tier` 只是请求，可能因关闭、假设不足或未批准而降档。`approved:true` 记为 `caller_claimed_unverified`，宿主须确认。需要集群时请使用宿主已获授权的资源，未配置时先询问用户。`cluster_hint` 只作提示。`escalation_request.to="L1"` 的 `hypothesis` 去标点空白后须 ≥8 字符。

材料上限默认 16,000 个 UTF-16 码元（最低 1200）。超限且未显式 `allow_sampling:true` 返回 `kind/error:"material_too_large"` 和 `dropped:[[上限,总长]]`。允许抽样时，单段超过直传上限返回 `sample_unit_too_large`，无法定位有效片段时返回 `material_unlanded`，未注入区间见 `injection.dropped`（零基半开）。抽样时顶层 `landing` 为 `null`，另给 `landing_summary`。抽样最多选取 120 段，总量可能超过直传上限，且可能漏掉关键条件。`counts` 和 `coverage` 描述解析情况，实际注入量请看 `chars_included` 和 `joints_included`。

`material` 只在 `render` 时进入原稿提示，第三幕也不会自动附上本席第一幕初稿。核对初稿时请回到原会话，或按 `slot` 补送本席原稿。独立补验另开会话。若判断依赖附件，请在获准分享的范围内补送原件，并检查 `injection.dropped` 是否遗漏关键条件。

按席次收集初稿，按 `act3.packets` 的返回顺序收集修订和补验。使用同一令牌、题面和审视全文时，定稿提示会按最近一次派发标明每份修订的来源并保留审视理由。有修订时，`revision_routing` 说明稿号来自本轮派发（`dispatched`）、预期安排（`expected`）或无法确定来源（`unknown`）。请核对顺序，工具无法识别同样数量的错排。跨进程时，如曾在 `act3` 显式指定 `target_slots`，请在 `synthesize` 重复相同的原作者席号（1 到 N），补验席由判定另行追加。

## 自定义卡库

从 Node API 接入时，使用 `createSparkTool(() => ({ cardsDir: path }))` 指定卡库。留空使用内置库。独立命令 `ftn-explore` 固定使用内置库。

填写目录 `R` 或文件 `R/build/personas.json` 会加载相同的摘要，并按顺序查找 `R/lenses/` 和 `R/../lenses/`。若两处都无画像目录，默认选人仍使用内置完整画像。若第一个找到的目录有损坏的清单或正文，工具返回 `invalid_lenses`。请由主持端在 `render` 中设置 `include_receipt:true`，核对 `receipt.health.lenses_source` 和卡库数量，避免把含身份的回执交给起草者。

## 会话、回执与错误

默认模式下，核心直接返回 `session_token`，同一进程内复用可锁定席位、审视者、模式、可见度、种子与人数。进程最多保留 512 个记录，重启失效。签发时不锁定 `brief`、`material`、`compute`、`tier`、`k`、`target_slots`、`include_receipt`。合稿时若有派发记录并提交了修订稿，工具会核对派发时的题面和审视全文。`include_receipt:true` 返回带身份的溯源记录。默认隐名时 `receipt` 为空。

点名模式（`mode:"address"` 或单独传非空 `hosts`）必须 `visibility:"named"`、不能带 `material`、不签发 `session_token`，只支持 `render` 与 `synthesize`。`act2`/`act3`/`assist` 返回 `unsupported_action_for_mode`。

失败对象含 `ok:false` 与 `code`（材料类为 `kind`/`error`）。常见码：`empty_brief`、`unsupported_action`、`invalid_session_token`、`expired_session_token`、`unsupported_action_for_mode`、`unsupported_visibility_for_mode`、`unsupported_material_for_mode`、`invalid_seat_pids`、`invalid_critic_pid`、`material_too_large`、`material_unlanded`、`sample_unit_too_large`、`invalid_slot`、`invalid_phase`、`invalid_target_slots`、`ambiguous_verdict`、`draft_count_mismatch`、`invalid_draft`、`missing_critique`、`invalid_verdict_format`、`revision_count_mismatch`、`revision_route_mismatch`、`missing_closure_seat`、`empty_digest`、`missing_digest`、`invalid_digest`、`invalid_lenses`、`spark_failed`、`spark_digest`。辅助调用层另有 `invalid_item_arg`。

正交模式下，`act2` 和 `synthesize` 都要求 `act1_outputs` 恰好包含每位起草者的一份非空白初稿。数组缺失、类型或数量不对时返回 `draft_count_mismatch`，某席为空白或非字符串时返回 `invalid_draft`。请重试对应席位，无法补齐时中止本轮。

`act3` 缺少有效的独立审视全文时返回 `ok:false` 和 `missing_critique`，不会派发。若独立审视未完成，可仅用全套初稿调用 `synthesize`，省略审视稿和修订稿。此时 `ok:true`，`host_warnings` 含 `missing_critique`。请向读者说明本次合稿未经过独立审视。

`act2` 的 `verdict_format` 供主持端核对格式。审视稿末行只保留一条纯文本判定，不加反引号或引用标记。下面三种写法分别对应收束、请第二席修订、另请一位补验者核查。

```text
CONVERGED_AT_N_PLUS_1
CHALK_RETURN_REQUIRED | 回传目标: 思维视角 2 | 结构依据: 需核实两次观测的背景是否相同。
CLOSURE_SWAP_REQUIRED | 结构依据: 公式两端的量纲不一致。
```

若收到 `invalid_verdict_format`，请先核对审视者的原意，再移除末行判定或判定词两端的反引号，保留审视全文重试。已有审视稿但判定不明，或要求回传却没有指明对象时，若未显式指定席次，默认会生成所有作者的候选包，`host_warnings` 含 `confirm_targets`。先核对末行再派发。确需全员修订时写明 `回传目标: 全部`。同时要求补验和原席修订时，末行只写补验判定，原席通过 `target_slots` 指定。

若修订数量与本轮派发数不符（`revision_count_mismatch`），或题面、审视稿、显式目标与本轮派发记录冲突（`revision_route_mismatch`），请重新核对派发记录与稿件。若决定仅用初稿和审视稿合稿，请省略 `act3_outputs` 并向读者说明。

`parameters` 仅为 `k`、`seed`、`approved`、`action`、`phase`、`include_receipt` 声明静态默认值。省略 `mode` 时，非空 `hosts` 触发点名。省略 `visibility` 时，点名显示姓名，正交模式隐名。显式提供 `material_max_chars` 或 `allow_sampling` 会请求材料注入明细。框架请保留这四个参数的省略状态。

## 明确边界

核心准备提示与材料，不评判模型最终科学结论，也不负责任务编排、模型选择、上下文隔离或工具执行。真实隔离需要调用方把各 `prompt` 分给独立上下文。单窗口顺序生成可能互相污染。`dsh-cognition-profile/` 内是同一源码的 DSH 适配层。完整仓库另有 `SKILL.md`（主持说明）、`INTEGRATION.md`（外部框架接入指南）、`dsh-cards/`（卡库）和 `examples/`（探索示例）。只安装本核心或只安装 DSH 插件时，不包含 `SKILL.md`。

解压后可用 `node --test` 离线复核运行库（`settings.test.js` 属 DSH 适配层，不在核心包内）。

## 资料与署名

代码采用 MIT 许可，详见包内的 `LICENSE`。第一人称画像和实验变式由项目整理，用于科研探索。查验引文时，请按条目标识 `eid` 找到源码中 `dsh-cards/cards/` 下的人物卡，按卡头 `sources` 回查原文。摘要中的 `quote` 可能为空，不能把 `judgment` 或 `text` 当作逐字引文。第三方引文的权利由相应权利人保留，代码许可不覆盖这些材料。

以下作品的相关文本采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。项目节选了其中的文字，调整了部分排版，运行摘要还可能截短引文。中文方法说明和检索摘要由项目另行撰写。各作品另有标注的第三方材料以原标注为准。引用不代表原作者为本项目背书。

- Luciano Maiani & Luisa Bonolis, [The LHC timeline: a personal recollection (1980–2012)](https://doi.org/10.1140/epjh/e2017-80052-8). © The Author(s) 2017.
- Andrzej Trautman & Donald Salisbury, [Memories of my early career in relativity physics](https://doi.org/10.1140/epjh/e2019-100044-5). © The Author(s) 2019.
- Joel L. Lebowitz & Luisa Bonolis, [A life in statistical mechanics](https://doi.org/10.1140/epjh/e2017-80006-9). © The Author(s) 2017.
- Yakir Aharonov & Guy Hetzroni, [Theoretical discovery, experiment, and controversy in the Aharonov-Bohm effect: an oral history interview](https://doi.org/10.1140/epjh/s13129-025-00107-9). © The Author(s) 2025, modified publication 2026.
- Giorgio Parisi, [Scientific and personal recollections of Roberto Petronzio](https://doi.org/10.1051/epjconf/201817501001). © The Authors, published by EDP Sciences, 2018.
- Giorgio Parisi, [Historical and personal recollections of Guido Altarelli](https://doi.org/10.1051/epjconf/201716402001). © The Authors, published by EDP Sciences, 2017.
- N. David Mermin, [Autobiographical Notes of a Physicist](https://arxiv.org/abs/2401.04711v1), 2024.
- Patrick Popescu-Pampu, [An interview with Bernard Teissier](https://arxiv.org/abs/2603.14280v1), 2026.
