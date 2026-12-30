# 群像探索接入指南

[项目首页](README.md) · [英文主持示例](docs/hosting.en.md) · [独立核心](CORE.md) · [DSH 插件](dsh-cognition-profile/README.md) · [工具定义 JSON](docs/cognition_spark.schema.json)

**Forget the Names 1.1.0** 的 `cognition_spark` 在本地选取研究经历并生成提示。宿主负责调用模型、隔离会话、提供材料、保存各席回复和核验结果。只需主持一次探索时，可先看[操作说明](SKILL.md)。本文按接入任务列出请求、返回值和出错后的处理办法。

| 你想做什么 | 阅读位置 | 准备什么 |
| --- | --- | --- |
| 离线跑通一轮 | [可运行示例](examples/host-check.mjs) · [动作顺序](#0-一轮研究怎样进行) | 源码与 Node.js 22+，使用模拟回复 |
| 查看一份真实的输入和输出 | [命令行](#23-命令行) | 源码与 Node.js 22+ |
| 在 DSH 内注册工具 | [插件](#21-dsh-插件) | DSH 宿主与[项目索引](docs/dsh.md)，或 `dsh-cognition-profile-1.1.0.tgz` |
| 在 Node 程序里调用 | [进程内 API](#22-node-api) | `forget-the-names-core-1.1.0.tgz` 或源码 |
| 在 Python 等框架里调用 | [子进程](#92-python) | 能启动 Node 的运行环境 |
| 联调五个动作 | [参数表](#32-参数表) · [请求示例](#94-五份-json-请求) · [验证清单](#10-快速验证清单) | 同一轮的原题、选人参数及各席输出 |
| 确认谁能读到原稿和附件 | [会话隔离](#41-谁在什么阶段能看到哪些材料) · [材料上限和抽样](#71-附加材料-material) | 各席实际收到的上下文、`injection.dropped` |
| 解析审视末行、决定回传或补验 | [审视](#act2) · [派发](#act3) · [合稿](#synthesize) | 审视全文、`host_warnings` 和实际 `packets` |
| 跨进程续跑或恢复令牌 | [会话与重放](#5-会话与重放) · [复现参数](#62-完整复现需要固定) | 原题、种子、选人参数、卡库和分席记录 |
| 处理失败或降档 | [错误码表](#82-错误码表) · [算力建议](#72-算力建议-compute) | `ok`、`code` 或 `kind`、`compute.tier` |
| 核对工具定义与实际加载的材料 | [定义校验](#check-schema) · [自定义卡库](#64-cardsdir-解析与自定义数据) | 运行库、工具定义和卡库路径 |

**第一次试用**　进入包含 `dsh-cognition-profile/` 的源码根目录，运行以下命令。无需安装插件依赖，也无需模型密钥。

```sh
node dsh-cognition-profile/scripts/explore.mjs "怎样区分测量漂移与真实信号？"
```

检查返回值中 `ok` 为 `true`、`isolated_packets` 有 3 项、`receipt` 为 `null`。每次只把其中一项的 `prompt` 发给独立上下文。这里得到的是供模型阅读的研究材料，真正的初稿需要宿主调用模型后才会出现。

要检查从起草到合稿的参数传递，运行 `node examples/host-check.mjs`。这项检查用预先写好的文本代替模型回复。要让模型实际作答，可接入 [Node](#91-node) 或 [Python](#92-python)，也可用[手动示例](examples/README.md)逐席保存回复。

后文的命令从源码根目录运行，安装 TGZ 的命令另注工作目录。文中简写的 `lib/`、`scripts/`、`test/`、`index.js` 和 `package.json` 均位于 `dsh-cognition-profile/`。若自行打包，请以 `npm pack` 输出的实际文件名为准。

## 0. 一轮研究怎样进行

每次调用都传原题 `brief`。同一进程和模块实例内，后续动作再传首轮的 `session_token`。跨进程或使用 CLI 时，省略令牌，逐次重传同一组选人参数。核心和 CLI 默认 `seed:0`，[手动示例](examples/explore.mjs)使用 `42`。选人种子不控制模型采样。

**题面与附件怎样分？** 自动选人依据 `brief`。把同一句“请基于这份材料开展一次群像探索。”作为题面，只替换 `material`，在相同的库和选人参数下会选到同一组人。起草者仍会看到实际注入的附件内容。用户已经提出的疑问可以原样放在 `brief`，相关论文或数据另放在 `material`。如果用户想让研究者自己找问题，可以保留宽泛的题面，无需替用户先定下一个猜想。

**想回头研究某份初稿怎么办？** 在宿主侧按实际派发记录保留原文，区分起草、审视、修订与定稿。能否找回原话取决于[答稿记录](examples/README.md#保留记录)。`session_token` 不能恢复对话，重新生成提示也不会找回当时的回答。

每次先检查 `ok`。若为 `false`，按[错误码表](#82-错误码表)处理。成功也要检查 `host_warnings`，遇到 `confirm_targets` 先暂停派发，遇到 `missing_critique` 说明本次没有独立审视。

一次默认调用会得到三份独立提示。完成一轮无修订的研究，宿主需要调用模型五次，分别起草三份、审视一次、定稿一次。每多派一份修订或补验，就多一次模型调用。`assist` 只调取辅助材料。

| 次序 | 工具动作 | 宿主交给谁 | 将结果放在哪里 |
| --- | --- | --- | --- |
| 1 | [`render`](#render) | 每份 `isolated_packets[i].prompt` 分别发给独立作者 | 按初始席次保存为 `act1_outputs` |
| 2 | [`act2`](#act2) | 将 `prompt` 发给另一个独立审视者 | 完整保存 `act2_critique`，包含末行判定 |
| 3 | [`act3`](#act3) | 只派发返回的 `packets`，可能有新补验席。已收敛时跳过修订 | 按返回顺序保存 `act3_outputs` |
| 4 | [`synthesize`](#synthesize) | 把 `prompt` 发给主持模型 | 核对答复和证据后再展示给用户，首轮附件不会自动随稿传入 |
| 按需 | [`assist`](#assist) | 指定席位的辅助条目只给对应上下文 | 保存该席采纳后的完整回复 |

**宿主负责将每份回复与原席次对应。** 并行起草时，请用 `slot` 记录结果，集齐后按原席次排列。第三幕不会自动附上作者的第一幕全文。若要核查原稿，由宿主保留各席的草稿和原材料，只向该席提供自己的原稿。

## 1. 定位与边界

FTN 接受 JSON 请求，返回提示和结果元数据。执行过程中只读取本地材料，不访问网络，也不接管宿主的会话、检索或计算。宿主把提示交给远程模型时，题面和材料可能随之离开本机。

你可以只运行 `render`，再让自己的工作流接手。设置 `hostCount: 1` 即可得到一份提示。如果要开展多轮讨论，请先读 [上下文安排](#4-上下文安排与并发派发) 和 [会话重放](#5-会话与重放)，再接入模型。

### 术语

| 术语 | 含义 |
| --- | --- |
| 视角 / 席位 | 一个去标签的科研切入角度，提示中称为"思维视角 k"，席位编号从 1 开始 |
| 独立审视者 | 主流程的 N+1 席，读取原题与全部初稿，给出裁决与推进 |
| 补验席 | 若审视发现守恒、量纲等基础问题尚未解决，可换入一个独立视角逐项复核。它占用第 N+1 席，标记 `is_closure_swap:true` |
| 幕 | 一轮研究的阶段。第一幕为 `render`，第二幕为 `act2`，第三幕为 `act3`，随后用 `synthesize` 合稿 |
| 回传 | 审视指出某（些）席位需要独立重推，`act3` 生成定向修订包 |
| 关节 | 材料解析出的可定位片段（条件、读数、边界等），抽样按关节进行 |
| 注入 | 第一幕提示中实际放入的材料量，见 `injection` |
| 可见度 | `hidden` / `labeled` / `named` 三档 |
| 令牌 | `render` 签发的同进程不透明会话标识 |
| 重放参数 | 跨进程地复现同一组席位的 `brief` + `seed` + 选人参数（见 §5、§6） |

## 2. 三条接入路径

| 对比项 | DSH 工具 | Node API | CLI 子进程 |
| --- | --- | --- | --- |
| 前置环境 | DSH 工具服务、满足宿主要求的 Node、schemastery | Node.js 22+ | Node.js 22+ + 任意语言可起子进程 |
| 调用者 | DSH 模型或插件运行时 | JS/TS 代码 | Python/Go/Java 等编排器 |
| 令牌复用 | 同进程可复用 | 同进程可复用 | **禁止**（传入非空值即报错） |
| `cardsDir`/`exploreCompute` 配置 | 经 DSH 插件配置 | 经 `readConfig` | 无（使用默认值） |
| 结果取得方式 | 工具返回值，DSH 中以文本 + JSON 代码块呈现 | 直接在 JS 中拿到对象 | stdout JSON（不含令牌） |
| 主要适合 | DSH Agent 原生协作 | 自研框架的同进程嵌入 | 跨语言/跨进程接入、批处理 |

> 三条路径执行的是**同一套** `lib/exploration.js` 逻辑，输出字段一致。区别只在配置入口、令牌与结果封装。

### 2.1 DSH 插件

| 项目 | 要求 |
| --- | --- |
| Node.js | 插件需要 22 或更新版本，同时满足所选 DSH 版本自身的要求 |
| DSH | 插件声明 `>=0.2.3-alpha.4 <0.4.0-0`，宿主须提供工具注册服务。请在实际使用的版本上按 §10 复验 |
| 运行依赖 | `@deepseek-ai/schemastery ^3.20.0-alpha.4` |
| 本地包 | `@local/dsh-cognition-profile`，版本 `1.1.0` |

**接入已有 DSH 宿主**

在宿主工作区安装已核验的插件包。下例假定已将该 TGZ 复制到工作区当前目录。离线环境需预备 `@deepseek-ai/schemastery` 及其依赖的镜像或缓存。宿主若已自动加入实例，跳过手动添加配置。

```sh
npm install --ignore-scripts --no-audit --no-fund ./dsh-cognition-profile-1.1.0.tgz
```

若通过 DSH 的“安装第三方插件”添加本地目录，先进入解压后的 `dsh-cognition-profile/` 运行 `npm install --ignore-scripts --no-audit --no-fund` 和 `npm run smoke`，再选择这个目录并启用插件。使用 `link:` 时宿主直接从该目录加载代码，需保留目录和依赖。请在组件详情确认状态为“运行中”。

随后把实例加入 DSH 插件配置（Cordis）

```yaml
- id: cognition-profile
  name: '@local/dsh-cognition-profile'
  config:
    exploreCompute: adaptive     # off | on | adaptive，默认 adaptive
    # cardsDir: ''               # 可选，留空用内置数据
```

- 本包自带 `dsh-cognition-profile/cordis.patch.yml`（`insert:` 一条 `id: cognition-profile` 的实例），若宿主的包管理会自动应用该补丁，则无需手工重复添加。
- 只启用一个插件实例。重启宿主并打开新会话，确认工具已加载。
- 启动后确认工具列表中存在 `cognition_spark`，工具通过 `ctx.effect(() => ctx.tools.register(tool), 'cognition-profile: spark tool')` 注册，卸载时随 effect 自动注销（`index.js`）。
- 若宿主提供设置服务，插件会以独立设置页形式挂载配置（`configure({ auto: false }, ctx.fiber)`，`index.js`），设置页注册失败只记录警告，不影响工具注册。没有专用设置页时，直接改宿主配置的 `cardsDir` / `exploreCompute` 即可。

在支持可视化配置的 DSH Web 中打开“设置 → 科学家群像探索”，也可从插件详情进入组件配置。算力建议在选定后自动保存。更换卡库时先输入宿主路径，按回车或点“检查卡库”查看摘要和完整画像的来源及数量，确认后再点“应用此卡库”。检查本身不会改动当前配置。在线检查不可用时，可在插件目录按 §6.4 运行只读检查，再通过宿主配置写入路径。

**配置项**（`index.js`，`lib/exploration.js`）

| 字段 | 取值 | 默认 | 说明 |
| --- | --- | --- | --- |
| `cardsDir` | string | `''` | 科学家卡片数据目录或 `personas.json` 路径，留空用包内摘要。解析顺序见 §6.4 |
| `exploreCompute` | `'off'` / `'on'` / `'adaptive'` | `'adaptive'` | 默认算力档位建议，单次调用可用工具参数 `compute` 覆盖 |

**工具发现**　`createSparkTool()` 返回 `name`、`description`、`parameters`、`output` 和 `execute`。如果框架通过静态文件导入工具定义，读取 [cognition_spark.schema.json](docs/cognition_spark.schema.json) 的 `parameters` 作为输入 Schema。`output.schema` 只声明开放对象，各动作的返回字段详见 §3。

工具名称为 `cognition_spark`。静态输入定义只要求 `brief`。进入审视、回传和合稿时，运行库还会核对相应稿件，详见 §3。

**DSH 调用参数示例**

```json
{
  "action": "render",
  "brief": "两只相距很远的钟只能通过光信号相互校准。同步究竟是测量结果，还是约定？",
  "seed": 42,
  "hostCount": 3,
  "visibility": "hidden"
}
```

**结果形态**　DSH 的渲染函数将 `execute()` 的返回对象转换为文本块。

1. 首个文本块显示 `text`，若为空则显示 `error`。两者均为空时省略这一块。
2. 最后一个文本块提供 JSON 代码块，包含除 `text` 外的全部结构化字段。

如果框架通过 DSH 工具链取结果，请解析最后一个文本块中的 JSON。若在 Node 进程内直接调用，请读取 `execute()` 的返回值。**派发视角时使用 `isolated_packets[].prompt`**。`text` 包含全部提示，只适合在单窗口中查看。

**进程与令牌**　`session_token` 只在签发它的进程及模块实例内有效。同一插件实例的后续调用可复用令牌。重启宿主、换进程或更换模块实例后，请重新执行 `render` 或按 §5 重放。

**单上下文宿主**　优先为每个 `isolated_packets[i].prompt` 建立不共享历史的独立上下文。若只能依次使用同一窗口，分开起草并记录这一限制，不宣称视角之间已经隔离（`SKILL.md`）。

### 2.2 Node API

**安装独立核心**　从保存 TGZ 的目录运行以下命令。若已在项目中安装 DSH 插件，可直接从插件的 `/core` 子路径导入。

```sh
mkdir try-core
cd try-core
npm init -y
npm install --offline --ignore-scripts --no-audit --no-fund ../forget-the-names-core-1.1.0.tgz
node --input-type=module -e "import {createSparkTool} from 'forget-the-names-core';const r=await createSparkTool().execute({brief:'两只钟如何对钟？'});console.log(r.ok,r.isolated_packets.length)"
```

终端应打印 `true 3`。后面的 Node 示例默认使用独立核心。独立核心公开导出 `createSparkTool`。不需要从内部模块另行导入选人、判定解析或提示生成函数。

**三种导入方式**　按实际安装方式选其中一行。

```js
// 独立核心
import { createSparkTool } from 'forget-the-names-core'

// 从源码根目录导入
// import { createSparkTool } from './dsh-cognition-profile/lib/exploration.js'

// 已安装 DSH 插件
// import { createSparkTool } from '@local/dsh-cognition-profile/core'
```

**函数签名**（`lib/exploration.js`）

`createSparkTool(readConfig = () => ({}), warn = () => {})`

- `readConfig` 返回 `{ cardsDir, exploreCompute }`。已有配置对象 `cfg` 时可传入 `() => cfg`。`cardsDir` 默认为空，`exploreCompute` 默认为 `'adaptive'`。通过动作、题面与令牌检查后读取当前配置。请在一轮内保持卡库不变。
- `warn` 是可选的失败告警回调。传入宿主的日志函数时请检查是否需要绑定接收对象。
- 工厂返回 `{ name, description, parameters, output, execute }`。
- `execute(args)` 是异步函数，成功返回 `{ ok: true, ... }`，业务失败返回 `{ ok: false, ... }`。请另行捕获宿主配置或日志回调自身抛出的异常。

**最小示例**

```js
import { createSparkTool } from 'forget-the-names-core'

const spark = createSparkTool(() => ({ cardsDir: '', exploreCompute: 'adaptive' }))

const first = await spark.execute({
  action: 'render',
  brief: '怎样区分测量漂移与真实信号？',
  seed: 42,
  hostCount: 3,
  visibility: 'hidden',
})

if (!first.ok) {
  throw new Error(`${first.code || first.kind}: ${first.message || first.error}`)
}

// 先不做模型调用，仅查看将要分派给各独立上下文的提示
console.log(first.isolated_packets.map(p => ({ slot: p.slot, label: p.role_label, chars: p.prompt.length })))
const token = first.session_token   // 同进程后续步骤复用，不写入提示词或普通日志
```

核心包没有第三方运行依赖。安装后，在安装目录运行 `npx --offline ftn-explore "怎样区分测量漂移与真实信号？"` 即可使用命令行入口。若已解压 TGZ，也可以进入 `package/` 目录运行 `node scripts/explore.mjs` 或 `node --test`。

### 2.3 命令行

在源码根目录选择一种调用方式。把 JSON 请求作为标准输入传入时，请先保存请求文件，可直接复制下方的示例。

```sh
# 1) 位置参数给题面（其余走默认）
node dsh-cognition-profile/scripts/explore.mjs "怎样区分测量漂移与真实信号？"

# 2) 标准输入给完整 UTF-8 JSON 请求（可带 BOM，会自动去掉）
node dsh-cognition-profile/scripts/explore.mjs < request.json

# 3) 帮助（仅在第一个参数是 --help，或无参数且 stdin 是 TTY 时打印）
node dsh-cognition-profile/scripts/explore.mjs --help
```

**行为**（`scripts/explore.mjs`）

| 项 | 行为 |
| --- | --- |
| 入参 | 只取第一个位置参数。它是字符串时作为 `{ brief }`，为空时从 stdin 读完整 UTF-8 JSON（剥掉 `\uFEFF` BOM） |
| `--help` | 打印两行用法后退出 0，若是无参数且 stdin 是 TTY，也打印用法 |
| 请求带非空 `session_token` | 命令行拒绝复用进程内令牌（**退出码 2**），在 stderr 中提示使用相同的 `brief`、`seed` 和选人参数 |
| 输出 | 成功或业务失败都向 stdout 打印结果 JSON（`JSON.stringify(output, null, 2)`），但**剥掉 `session_token`** |
| 退出码 0 | `ok: true` |
| 退出码 1 | `ok:false`，常见原因有空题面、材料超限、非法动作 |
| 退出码 2 | JSON 解析失败、请求带非空令牌或入口异常。此时 stdout 无 JSON，错误写入 stderr |
| 配置 | CLI 使用内置卡库和 `adaptive` 档位。单次请求可传 `compute`，如需配置 `cardsDir` 或 `exploreCompute`，请改用 Node API 或 DSH |
| 跨进程复现 | 每次调用都是新进程。用相同的 `brief`、`seed` 与选人参数重放同一组席位，见 §5.3 |
| 补验后的跨进程辅助 | 若上一幕触发了补验席，跨进程调用 `assist`/`synthesize` 时还要传同一份 `act2_critique`（`CORE.md`，`dsh-cognition-profile/README.md`，`lib/exploration.js`） |

**最小 JSON 请求**

```json
{
  "action": "render",
  "brief": "怎样区分测量漂移与真实信号？",
  "seed": 42,
  "hostCount": 3,
  "visibility": "hidden"
}
```

**CLI 输出节选**（上面的 JSON 请求使用 `seed:42`，与只传位置参数的默认种子不同。下文省去提示正文、路径及较长说明。）

```json
{
  "ok": true,
  "mode": "orthogonal_with_quota",
  "visibility": "hidden",
  "text": "……（单窗口降级视图：全部提示 + 使用说明 + 算力档说明）……",
  "isolated_packets": [
    { "slot": 1, "role_label": "思维视角 1", "prompt": "……", "pid_hidden": true },
    { "slot": 2, "role_label": "思维视角 2", "prompt": "……", "pid_hidden": true },
    { "slot": 3, "role_label": "思维视角 3", "prompt": "……", "pid_hidden": true }
  ],
  "receipt": null,
  "landing": null,
  "compute": {
    "schema": "troupe-compute/1",
    "mode": "adaptive",
    "tier": "L0",
    "caps": { "id": "L0", "name": "纸笔", "tool_calls": 0, "wall_s": 0, "mem_gb": 0, "cores": 0, "background": "forbidden", "cluster": false },
    "why": "……",
    "budget_note": "",
    "cluster_hint": "……",
    "escalation": null
  },
  "compute_warnings": [],
  "hosts": [
    { "slot": 1, "role_label": "思维视角 1", "region": "cn", "source_layer": "hybrid" },
    { "slot": 2, "role_label": "思维视角 2", "region": "west", "source_layer": "hybrid" },
    { "slot": 3, "role_label": "思维视角 3", "region": "west", "source_layer": "lens_5d" }
  ],
  "guests": [],
  "cards": [],
  "meta": {
    "cards_version": "1.0.0",
    "digest": "……/personas.json",
    "seed": 42,
    "hosts": 3,
    "guests": 0,
    "k": 0,
    "warnings": [],
    "count_excerpts": 10
  }
}
```

`meta.cards_version` 是卡库版本。核验软件构建时请另外记录安装包版本和 SHA-256。

## 3. 五个动作的接口

### 3.1 总表

| 动作 | 宿主传什么 | 插件返回什么 | 宿主随后做什么 |
| --- | --- | --- | --- |
| `render`（默认） | `brief`，可选 `seed`/`hostCount`/`visibility`/`material`/`compute` 等 | `isolated_packets`（N 份提示）、`session_token`、`hosts`/`meta`、可选 `receipt`/`injection`/`landing`、`compute`、`text` | 把每份 `prompt` 交给独立上下文，收集 N 份初稿（按 `slot` 顺序） |
| `act2` | `brief`、`act1_outputs`，同进程带 `session_token` 或重放选人参数 | `prompt`（独立审视提示，含末行判定协议）、`role_label`、`pid_hidden`、`visibility`、`verdict_format` | 交给一个独立上下文，收集完整审视稿（**保留末行**） |
| `act3`（可选） | `brief`、`act2_critique`，可选 `target_slots`，令牌或重放参数 | `converged`、`verdict`、`packets`、`target_slots`、`closure_swap`、`text` | 核对判定和目标后按 `slot` 分派。补验另开会话，已收束可跳过 |
| `synthesize` | `brief`、`act1_outputs`、`act2_critique`，可选 `act3_outputs`、`target_slots`、`max_chars`，令牌或重放参数 | `prompt`（联合定稿提示）、`brief`、`has_act3`、可选的 `revision_routing`、`schema` | 交给主持模型，得到最终回答 |
| `assist`（按需） | `brief`、`slot`（从 1 开始）、`phase`（`bottleneck` 默认 / `review`），令牌或重放参数 | `available`、`count`、`items`（辅助条目）、`role`（`seat`/`critic`/`closure`） | 把条目作为继续深挖/成稿复核的补充材料，不替代独立视角 |

**通用响应元数据**

| 字段 | 说明 |
| --- | --- |
| `ok` | 布尔，失败时见 §8 |
| `text` | 供单窗口阅读。`render` 及 `act3` 的 `text` 汇总多个席位的提示，`assist` 的 `text` 是包含 `items` 等字段的 JSON 字符串。独立派发请读取各席的 `prompt` |
| `compute` | 算力档建议对象（`troupe-compute/1`），`compute_warnings` 为字符串数组 |
| `host_warnings` | 仅在需要主持端处理时出现。`act3` 的 `confirm_targets` 提醒先核对回传对象，`synthesize` 的 `missing_critique` 提醒披露本次缺少独立审视。两者均不写入科研提示 |
| `session_token` | 正交模式返回同进程令牌，点名模式为 `null`，CLI 输出不含 |
| `receipt` | 正交模式默认隐名时为 `null`。`include_receipt:true` 或非隐藏可见度时可读回执。`assist` 仅在有补验映射且回执可见时带此字段，点名模式不提供回执 |
| `mode` / `schema` | 动作标识，`act3` 为 `troupe-act3/1`，`synthesize` 为 `troupe-synthesis/1`，`assist` 为 `troupe-assist/1` |

> `receipt` 属于编排/审计层。默认不要开启，也不要把回执、身份字段传给模型。

### 3.2 参数表

`brief` 是 27 个参数中唯一在输入 schema 中必填的字段。`parameters.properties` 的 6 项静态 `default` 为 `k`、`seed`、`approved`、`action`、`phase` 和 `include_receipt`。下表的默认栏还列出未传参数时的运行行为。先检查返回的 `ok`，再按动作读取相应字段。

**旧参数与无画像对照。** 公开接口没有调节画像长度或关闭画像的开关。传入 `lens_density: "none"`、`lensDensity: "none"` 或 `poolStrategy` 不会改变 `execute()` 的选人和画像注入。工具不会把这些字段转交给内部函数。请按 [`parameters.properties`](docs/cognition_spark.schema.json) 核对字段，未知键可能被忽略。隐名仍会注入研究经历。进行[无画像对照](eval/README.md)时请单独准备提示，隔离各组的会话、文件、检索和记忆，空白组不注入画像、研究记忆或其他组的成果。

**保留四个字段的省略状态。** 模式和可见度取决于其他输入。只给非空 `hosts` 时进入点名，自动补入普通模式会改变选人，补入隐名会使点名被拒绝。显式点名可传 `mode:"address"` 与 `visibility:"named"`。首轮省略材料选项时按 16,000 码元直传且不自动抽样。显式传入 `material_max_chars` 或 `allow_sampling` 会请求额外的材料注入明细，即使给的是 16,000 或 `false`。因此四项均未声明静态 `default`。

| 参数 | 类型 / 取值 | 默认 | 说明 |
| --- | --- | --- | --- |
| `brief` | string，**必填** | — | 研究问题原文，去首尾空白后不能为空 |
| `action` | `render`/`act2`/`act3`/`synthesize`/`assist` | `render` | 阶段动作 |
| `seed` | integer | `0` | 确定性盐值，数据与其他选人参数固定时，同 `brief`+`seed` 复现同一组席位（`lib/spark.js`） |
| `hostCount` | integer | 正交 `3`，点名 `5` | 正交选取 1–8 席，自动点名选取 1–5 类，越界按最近的边界值处理。指定席位时以明确名单为准，使用令牌时以锁定名单为准 |
| `mode` | `orthogonal_with_quota`/`address` | 非空 `hosts` 时为 `address`，其他情况为 `orthogonal_with_quota` | 主流程用默认模式，`address` 是点名介绍人模式 |
| `hosts` | string[]（点名模式） | — | 五类介绍人 ID（`cn-classical`、`cn-modern-early`、`cn-modern-late`、`west-early`、`west-modern`）或具体卡片 `pid`。显式点名时按非空 `hosts` 选人，忽略 `hostCount`，未知条目会写入 `meta.warnings` |
| `k` | integer（点名模式） | `1` | 每位介绍人提名的对象数（1–4） |
| `visibility` | `hidden`/`labeled`/`named` | 正交 `hidden`，点名 `named` | 提示中身份的展示级别，点名模式只能 `named` |
| `include_receipt` | boolean | `false` | 隐名模式下仍返回带身份的溯源回执（`troupe-receipt/1`） |
| `seat_pids` | string[] | — | 用回执中的席位 `pid` 精确锁定初稿席位，必须来自候选池、互不重复、至多 8 个 |
| `critic_pid` | string | — | 用回执中的审视者 `pid` 锁定审视者，必须来自候选池且不在初稿席位中 |
| `material` | string | — | 原稿、数据或笔记，只在 `render` 且正交模式下注入 |
| `material_max_chars` | integer | `16000`（低于 1200 按 1200） | 首轮原文直传上限，单位 JS UTF-16 码元，与 `synthesize.max_chars` 无关 |
| `allow_sampling` | boolean | `false` | 仅显式为 `true` 时才允许对超限材料做探索性抽样 |
| `act1_outputs` | string[] | — | 正交模式下 `act2` 和 `synthesize` 均要求恰好 N 份非空白初稿。N 取实际起草席位数，`act1_outputs[0]` 对应第 1 席 |
| `act2_critique` | string | — | `act3` 必须收到非空白审视全文。完整合稿也应提交同一份审视稿，缺审视降级见 §3.6。跨进程重放补验时，`assist` 也需要该字段 |
| `act3_outputs` | string[] | — | `synthesize` 可读取的第三幕修订稿，按 `act3.packets` 顺序排列 |
| `max_chars` | integer | — | `synthesize` 的终稿篇幅建议。大于零时才写入提示，按中文字符估计 |
| `target_slots` | integer[] | — | 指定 `act3` 回传的原作者席次（1 到 N）。跨进程合稿时重传同一设置 |
| `slot` | integer | `1` | 指定 `assist` 席次，按 1 到 N+1 编号。`N+1` 为审视或补验席 |
| `phase` | `bottleneck`/`review` | `bottleneck` | `assist` 按需取用突破瓶颈的建议或成稿复核项 |
| `session_token` | string | — | `render` 签发，同进程后续动作复用，锁定的字段见 §5 |
| `compute` | `off`/`on`/`adaptive` | 配置值/`adaptive` | 本轮算力档模式 |
| `tier` | `L0`/`L1`/`L2` | — | 请求的算力档位，生效值见 `compute.tier` |
| `approved` | boolean | `false` | 仅当用户明确批准 L2 深算时才传 `true` |
| `budget` | string | — | 算力备注（如 `"≤2 次调用"`），见 `compute.budget_note` 和起草、审视、修订的合并 `text`。不会自动写进分席 `prompt`，由宿主执行限制 |
| `escalation_request` | object | — | 升档请求 `{to:"L1", hypothesis:"..."}`，也可指定 `to:"L2"`，L0→L1 需可检验假设（去标点空白后 ≥8 字符） |

> `parameters.required` 只含 `brief`。宿主仍需按 §3.1 准备每个动作的输入。正交模式的 `act2` 和 `synthesize` 会核对初稿数量，再逐份检查类型和非空性。即使检查通过，仍须核对顺序、作者和轮次。

<a id="render" name="render"></a>

### 3.3 `render`　第一幕

**请求**　只需 `brief`，建议显式给 `seed`（复现）。`render` 是唯一消费 `material` 的动作（`lib/exploration.js`）。

**响应**（正交模式）

| 字段 | 说明 |
| --- | --- |
| `ok` | `true` |
| `mode` / `visibility` | 实际模式与可见度 |
| `text` | 单窗口视图：标题 + 全部视角提示 + 使用说明 + 算力档说明 |
| `isolated_packets` | 数组，每项 `{ slot, role_label, prompt, pid_hidden }`，`slot` 从 1 递增，提示彼此独立，含原题（以及首轮可选材料）与该视角的科研经历 |
| `session_token` | 同进程令牌（正交模式，CLI 剥掉） |
| `receipt` | 隐名默认 `null`，开了 `include_receipt` 或非隐藏时返回 `troupe-receipt/1` |
| `injection` | 仅当显式给出 `material_max_chars` 或 `allow_sampling` 时顶层返回，否则在 `receipt.injection` 中（若回执存在） |
| `landing` | 未抽样时的材料解析结果（`troupe-material/1`），无材料或抽样时为 `null` |
| `landing_summary` | 仅在抽样时返回：`landing_id`、`scope:'parsed'`、`chars`、`lines`、`chars_included`、`joints_included`、`truncated`、`counts`、`coverage`、`warnings` |
| `compute` / `compute_warnings` | 算力档建议（§7.2） |
| `hosts` | 隐藏模式：`{ slot, role_label, region, source_layer }`（`region` 为地域代码，实测为 `cn`/`west` 这类值，`source_layer` 为 `card`/`lens_5d`/`hybrid` 之一）。非隐藏：含 `pid`、`person`、`category`、`category_label`、`axis`、`era`、`tier`、`reconstructed` |
| `guests` | 隐藏模式为 `[]`，非隐藏时按点名模式返回被介绍条目（正交模式通常为空） |
| `cards` | 隐藏模式为 `[]`，非隐藏时返回卡片条目 `{pid, person, tier, lang, group, reconstructed, hooks, entries}` |
| `meta` | `{cards_version, digest, seed, hosts, guests, k, warnings, count_excerpts}`，`digest` 是摘要文件路径，`k` 为首席的点名数（正交模式为 0） |

**派发要求**

- 把每个 `isolated_packets[i].prompt` 分给独立上下文，只提供该视角的提示。
- 不要用 `text` 去派发，也不要把 `receipt`/`hosts`/`cards` 身份字段拼进上下文，`hidden` 下提示中只有"思维视角 k"和其经历内容。
- 按 `slot` 顺序收集初稿，保存为 `act1_outputs` 字符串数组。失败时重试对应席位，避免出现空缺（§4、§8）。

**可见度**（`lib/troupe.js`）

| `visibility` | 提示中显示 | 响应中的身份 | `receipt` |
| --- | --- | --- | --- |
| `hidden`（默认） | 使用 `思维视角 N` 和 `独立视角 N+1`，省去直接身份标签 | 仍有席次、标签、地域与来源层 | 默认 `null`，`include_receipt:true` 时可见 |
| `labeled` | `思维视角 N｜<视角标签>` | `hosts`/`cards` 身份字段、`pid_hidden:false` | 自动返回 |
| `named` | `思维视角 N｜<姓名简称>（<视角标签>）` | 同上，含姓名 | 自动返回 |

> 题面、材料和研究经历可能透露人物身份。`hidden` 无法保证匿名。

**点名模式 `address`**

显式传 `mode:"address"` 或在省略 `mode` 时提供非空 `hosts`，可查看具名介绍人和被提名人。此时 `text` 给出点名汇总，`hosts` 与 `guests` 分别记录两类人，`isolated_packets` 为空。未指定名单时默认选取五类介绍人。

点名模式只接受 `visibility:"named"`。传入其他可见度或非空材料会分别触发 `unsupported_visibility_for_mode`、`unsupported_material_for_mode`。`act2`、`act3` 和 `assist` 均不支持点名模式。1.1.0 的 `synthesize` 仍可在点名模式下生成通用合稿提示，但不执行正交模式的初稿校验，也没有独立审视记录。需要独立起草和交叉审视时，使用默认的 `orthogonal_with_quota`。

<a id="act2" name="act2"></a>

### 3.4 `act2`　第二幕（独立审视）

**请求**　`action:'act2'`、`brief`、`act1_outputs: string[]`（按席次顺序）、`session_token`（同进程）或重放选人参数。`material` 不会在 `act2` 再次注入。

**响应**

| 字段 | 说明 |
| --- | --- |
| `ok` | `true` |
| `mode` | `'act2'` |
| `role_label` | 隐藏：`独立视角 N+1`，`labeled`：`独立视角 N+1｜<视角标签>`，`named`：`独立视角 N+1｜<姓名简称>` |
| `verdict_format` | 主持端读取的末行格式提醒，独立于 `prompt` 和 `text` |
| `prompt` | 独立审视提示：审视者自身经历 + 原题 + 之前各席初稿（按 `act1_outputs` 顺序标为 `思维视角 1..N`）+ 审视任务 + 末尾判定协议 |
| `pid_hidden` | 隐藏模式 `true`，非隐藏 `false`（且响应多一个 `pid`） |
| `visibility` | 实际可见度 |
| `session_token` | 同进程令牌（锁定不变） |
| `text` | `prompt` + 算力档说明（以及可能的降档说明） |
| `receipt` | 隐藏默认 `null` |
| `compute` / `compute_warnings` | 同 `render` |

**末行判定协议**（`lib/troupe.js` 中的 `parseAct2Verdict`）

审视稿的**最后一行**只写一条纯文本判定，不加反引号、缩进或引用标记。以下三行分别举例，回传目标和理由以本轮审视为准。

```
【粉笔回传判定】: CONVERGED_AT_N_PLUS_1
【粉笔回传判定】: CLOSURE_SWAP_REQUIRED | 结构依据: 时间单位不一致，需重算。
【粉笔回传判定】: CHALK_RETURN_REQUIRED | 回传目标: 思维视角 2 | 结构依据: 需核对两组读数是否使用同一参考点。
```

- 判定前缀可以省略，也可以写为 `ACT2_VERDICT:`。提示里的反引号用于展示格式。可将返回的 `verdict_format` 另附在审视提示末尾，提醒模型用纯文本作答。`CHALK_RETURN_REQUIRED` 的目标可写 `思维视角 2`，也可写 `全部`、`所有` 或 `all`（映射到全部 N 席）。
- 若末行同时出现互相冲突的判定字段，`act3` 会以 `ambiguous_verdict` 拒绝（除非显式给出合法 `target_slots`）。审视稿正文里同时出现"收敛"与"回传"关键词是正常的讨论内容，不能替代末行判定。
- 保留含判定的完整审视稿，再传给 `act3` 和 `synthesize`。定稿提示会移除有效判定的控制标记，保留其中的科学依据。若另行展示审视稿，只在展示副本中隐藏标记。源码里的 `stripAct2VerdictLine` 位于 `lib/troupe.js`，未通过已安装核心包的入口导出。
- 若 `verdict.status` 为 `unspecified`，或为 `chalk_return_required` 却没有指明目标，请暂停派发，检查末行是否被截断或误加了格式。确需全员重推时写明 `回传目标: 全部`。

**宿主执行**　把 `prompt` 交给一个未参与起草的独立上下文，保存完整审视稿。`critic_pid` 不得与任何初稿席重复。

**错误**　按本轮实际起草席位提交初稿。缺稿、多稿或未传数组会返回 `draft_count_mismatch`，空白或非字符串稿件会返回 `invalid_draft`。无独立审视者时返回 `unsupported_action_for_mode`。

<a id="act3" name="act3"></a>

### 3.5 `act3`　第三幕（定向修订，可选）

**请求**　`action:'act3'`、`brief`、`act2_critique`（含末行判定的完整审视稿）、可选 `target_slots`、`session_token` 或重放参数。

**先看返回值。** 只有 `ok:true` 且已处理 `host_warnings` 时才考虑派发。顶层 `converged` 和 `packets` 表示实际安排。`verdict.converged` 和 `verdict.target_slots` 仅表示从审视稿解析出的决定。显式请求可以改变安排。

**路由**（`lib/troupe.js`）

| 审视判定 | 默认行为 |
| --- | --- |
| `CONVERGED_AT_N_PLUS_1`（且未显式传 `target_slots`） | 返回 `converged:true`、`packets:[]`、`target_slots:[]`，`text` 说明无需第三幕。**可直接进入 `synthesize`**。若显式传非空合法 `target_slots`，仍按目标出包 |
| `CHALK_RETURN_REQUIRED` 且末行有目标 | 只给这些目标席次出包 |
| 审视稿非空，但 `CHALK_RETURN_REQUIRED` 无目标或无判定（`unspecified`） | 未显式指定席次时仍生成全部 N 席的候选包，`host_warnings` 含 `confirm_targets`。先核对回传对象，再决定是否派发 |
| `CLOSURE_SWAP_REQUIRED` | 默认只在 `slot = N+1` 生成补验包，标记 `is_closure_swap:true`。若还需原作者重推，请在请求对象中单独传 `target_slots`。默认路由下在这条判定末行写“回传目标”会导致 `invalid_target_slots` |
| 显式 `target_slots` | 非空且合法时覆盖原作者目标，去重后升序出包。空数组沿用默认路由。有效的补验判定仍会另出 N+1 席 |
| 未指定合法非空席次，且末行含互相冲突的判定或非法席次 | `ambiguous_verdict` / `invalid_target_slots`，`ok:false` |

在默认三席的情况下，审视稿以 `【粉笔回传判定】: CLOSURE_SWAP_REQUIRED` 结尾，另传 `target_slots:[2]`，就会收到第 2 席和第 4 席两个包。其中第 4 席是新补验者。返回的 `target_slots` 是 `[2,4]`，而跨进程合稿的请求仍用 `[2]`。

**响应**

| 字段 | 说明 |
| --- | --- |
| `ok` | `true` |
| `mode` | `'act3'` |
| `schema` | `'troupe-act3/1'` |
| `converged` | 是否已收敛，收敛时 `packets:[]` |
| `closure_swap` | 是否发生了补验席换入（收敛响应中省略该字段） |
| `verdict` | 解析出的判定对象：`status`（`converged` / `chalk_return_required` / `closure_swap_required` / `invalid_target_slots` / `unspecified`）、`converged`、`target_slots`、`reason`、`needs_closure_swap`、`verdict_source`（公开接口接收审视字符串，值为 `heuristic`）、`ambiguous_verdict` 等。正文讨论过多种判定也可能使该标志为真，是否报错以顶层 `ok` 和 `code` 为准 |
| `target_slots` | 本幕实际出包的席次数组（升序） |
| `packets` | 每项 `{ slot, role_label, prompt, pid_hidden }`，补验包额外含 `is_closure_swap: true` |
| `text` | 各包 `prompt` 以 `\n\n---\n\n` 拼接成的单窗口视图，另附算力说明 |
| `session_token` / `receipt` / `compute` / `compute_warnings` | 同前 |
| `host_warnings` | 可选。收到 `confirm_targets` 时先核对审视末行和原作者席号 |
| `closure_swap` 后的回执 | 若开启回执，`receipt.critic` 替换为补验席（`role:'closure'`），并保留 `original_critic` |

**错误**

- 若审视全文缺失、为空白或类型不对，返回 `missing_critique`，不出包。显式填写 `target_slots` 也需要审视稿。
- 未指定合法非空回传席次且末行判定冲突 → `{ ok:false, code:'ambiguous_verdict', error:'末行含多条判定，请指定本轮唯一判定。', ... }`。
- `target_slots` 显式非法 → `{ ok:false, code:'invalid_target_slots', error:'回传目标须为 1..N 内的整数席次。', ... }`。
- 找不到独立补验席时返回 `ok:false, code:'missing_closure_seat'`。请检查候选池是否还有未参与起草和审视的人选。
- 未显式指定席次时，末行整条判定或判定词本身包在反引号中可能触发 `invalid_verdict_format`。请先确认这确是审视者的最终判定，保留审视全文并将末行改为唯一的纯文本判定，再重试。
- 这些错误响应均含 `schema`、`converged:false`、`target_slots:[]`、`packets:[]`、`verdict`、`text`。

**宿主执行**　普通修订按 `slot` 交给原会话或另开会话重推，详见[上下文安排](#4-上下文安排与并发派发)。`is_closure_swap: true` 表示另请一位补验者。虽然它也用 `N+1`，请为它新开会话，避免复用审视者的历史。所有回稿（包括补验）按 `packets` 返回顺序作为 `act3_outputs` 传给 `synthesize`。

**补验会话语义**（`lib/exploration.js`，`CORE.md`）

- 成功换入补验者后，`assist` 对 N+1 席的请求会交给补验者。请检查 `closure_swap` 和实际返回的 `packets`。
- 同一令牌再次成功执行 `render` 或 `act2` 会清除补验映射和派发记录。再次成功执行 `act3` 会替换上次派发，未触发补验时恢复原审视者。
- 映射只存在于签发令牌的进程内（WeakMap `closureBySession`），跨进程时通过重放参数重新判定。

<a id="synthesize" name="synthesize"></a>

### 3.6 `synthesize`　联合定稿

**请求**　`action:'synthesize'`、`brief`、`act1_outputs`、`act2_critique`，可选 `act3_outputs`、`target_slots`、`max_chars`，`session_token` 或重放参数。

**修订来源**　按 `act3.packets` 顺序提交回稿。复用令牌且有本轮派发记录时，提交修订稿会触发核对。工具按最近一次 `act3` 检查题面、审视全文和回稿数量，在定稿提示中标明原稿席号或独立补验身份。请按席号保存稿件，数量相同的错排无法自动识别。

用 CLI 或跨进程合稿时，如果 `act3` 请求显式指定过 `target_slots`，请在 `synthesize` 重复同一设置。比如第二席修订并另请一人补验，传 `target_slots:[2]`，再按顺序提交两份回稿。补验由审视判定追加，不要把返回列表里的 `N+1` 填进请求。无派发记录时，工具只能重建预期来源，主持端应检查返回值中的 `revision_routing`。显式指定过回传目标的，合稿时会检查稿件数量。未指定且根据判定推断的席数与回稿数不符时，响应可能仍为 `ok:true`，但 `revision_routing:"unknown"`。这时先核对派发记录，再将提示交给主持模型。

**响应**

| 字段 | 说明 |
| --- | --- |
| `ok` | `true` |
| `mode` / `schema` | `'synthesize'` / `'troupe-synthesis/1'` |
| `brief` | 题面（去首尾空白） |
| `has_act3` | `act3_outputs.length > 0` |
| `revision_routing` | 有修订时返回。若按本轮派发标注为 `dispatched`，按无状态重放推断为 `expected`，无法确定时为 `unknown`。标题说明复核哪份稿件，不能认证实际执笔人。 |
| `prompt` | 联合定稿提示含各席底稿、审视正文和依据、可选第三幕修订及定稿要求。审视稿缺失时使用占位句，`max_chars` 为正数时追加篇幅约束 |
| `text` | 等于 `prompt`（该动作不追加算力档说明） |
| `session_token` / `receipt` / `compute` / `compute_warnings` | 同前 |
| `host_warnings` | 可选。收到 `missing_critique` 时请说明本轮未经过独立审视 |

**宿主执行**　把 `prompt` 交给主持模型/最终写作 Agent，得到面向用户的科学回答。提示要求去重、单声线、保留推导、事实与适用条件，不编造历史人物姓名，宿主仍应对最终科学内容负责（`SKILL.md`）。

**降级处理**　正交模式下合稿也要提交全部 N 份非空白初稿。若独立审视未完成，可省略 `act2_critique` 和修订稿，仅用初稿合稿。未提供审视或只提供空白时，返回的 `host_warnings` 含 `missing_critique`，提示中审视段落只含占位文字。请向读者说明缺少独立审视。把对象、数组等当作审视正文提交会得到 `ok:false` 和 `missing_critique`。

<a id="assist" name="assist"></a>

### 3.7 `assist`　按需辅助

**请求**　`action:'assist'`、`brief`、`slot`（从 1 开始，默认 1）、`phase`（`bottleneck` 默认 / `review`）、`session_token` 或重放参数。

**合法性**（`lib/exploration.js`，`lib/troupe.js`）

- `slot` 必须在 `1..(N+1)` 内，`N+1` 是独立审视者（发生补验时为补验席），越界或非法返回 `{ ok:false, code:'invalid_slot', error, text }`。
- `phase` 非法返回 `ok:false, code:'invalid_phase'`（响应含 `schema:'troupe-assist/1'`、`available:false`、`items:[]`、`pid_hidden`、`error`、`text`）。
- 如果这个席位没有辅助库，工具仍可返回 `ok:true`。此时 `available:false`、`items:[]`，可能只有 `note` 而无 `count`。请先检查 `available`。

**响应**

| 字段 | 说明 |
| --- | --- |
| `ok` | `true` |
| `mode` | `'assist'` |
| `schema` | `'troupe-assist/1'` |
| `slot` | 请求席次 |
| `role` | `seat` / `critic` / `closure`（审视席被补验换入后为 `closure`） |
| `phase` | `bottleneck` / `review` |
| `available` | 该项是否有可用条目 |
| `pid_hidden` | 隐藏模式为 `true`。可见模式且有辅助库时另含 `pid` |
| `count` | 条目数。若缺省，可用 `items.length` |
| `items` | 条目数组。隐藏模式重写 `id`：瓶颈类 `OP.slot<slot>.<i>`、成稿复核类 `VETO.slot<slot>.<i>`，非隐藏保留原始 `id`。实测瓶颈条目字段：`id`、`category`、`whenStuck`、`problemDirectedAction`、`failsWhen`，复核条目字段：`id`、`mustFire`、`mustNotFire`（具体条目随席位/数据不同而不同） |
| `session_token` / `receipt` / `compute` / `compute_warnings` | 同前（`receipt` 仅补验且回执可用时出现） |
| `text` | 包含 `schema`、`phase`、`items` 等字段的辅助结果 JSON 字符串 |

第一幕不会自动加载辅助条目。当某一席遇到瓶颈或需要复核草稿时，可将 `assist` 返回的条目发回该席。

## 4. 上下文安排与并发派发

### 4.1 谁在什么阶段能看到哪些材料

`isolated_packets` 把各席提示分开返回。FTN 不创建模型会话，也不控制宿主的记忆。`session_token` 帮助工具沿用选人结果等设置，无法恢复聊天历史或原稿。每轮实际交给模型的内容取决于宿主。

1. **起草。** 让各席看到原题和必要的共同背景。想先得到独立判断时，将每份 `isolated_packets[i].prompt` 分开发送，暂不共享其他视角的画像或草稿。可以并行，也可以串行。
2. **审视。** 等初稿收齐后，将 `act2.prompt` 交给未参与起草的会话。此时它已包含全部初稿。
3. **修订。** `act3.packets[i].prompt` 包含审视意见，未自动附上原稿和首轮 `material`。要接续推导或核实原稿中的说法，可以回到对应作者的会话。若使用无状态接口或历史已截断，请按 `slot` 补送该作者的初稿和必要材料。要让同一视角重新推演，也可以另开会话，只发修订提示。这种做法无法直接核实初稿写过什么。补验则另开会话。
4. 按返回顺序收齐修订稿，再用 `synthesize.prompt` 让主持模型综合原题、初稿、审视与修订。

日常探索可以保留有用的历史。如果只有一个窗口，请说明这些视角共享了上下文。做[对照评测](eval/README.md)时，预先固定两支协作组的修订方式，隔离不同实验组的会话、文件、记忆和检索范围，并检查模型实际收到的消息。

### 4.2 单窗口展示与分席派发

`text` 供单窗口查看。`render` 的 `text` 包含全部视角提示与说明，`act3` 的 `text` 拼接所有修订包。分席时只交付各自的 `prompt`。即使分开调用，同一历史中的后续席位仍可能看见前面的草稿。

### 4.3 身份隔离

- `hidden` 使用“思维视角 N”和“独立视角 N+1”。默认示例中的提示未出现内部编号。编排端仍会收到如 `hosts[].source_layer` 等元数据。题面、外部材料和经历本身可能包含可识别线索。
- 宿主不要把 `receipt`、`cards`、`hosts` 的身份字段（`pid`/`person` 等）放进任何视角上下文，也不要在自己的系统提示里"补充"身份信息。
- `include_receipt` 只应在审计/对账时开启，且结果留在编排层，`session_token` 虽不透明，也不必放进模型提示。
- 读者或模型仍可能从经历中认出原型，`hidden` 只省去明确的身份标签。

### 4.4 顺序与缺稿

- `material` 只自动进入第一幕。审视者读原题和各席初稿，第三幕的作者读原题、相应经历与审视稿，程序不会自动附上本席初稿。若后续仍须核对原始数据，请在获准分享的范围内另附所需材料，记录各席实际所见。新补验席没有第一幕原稿。

- `act1_outputs` 是纯字符串数组，席位顺序由**下标**决定：`[0]` 对应思维视角 1，以此类推。收集时按 `slot` 排序，不按并发完成顺序。
- 某席未交稿时先重试该席，无法补齐时中止本轮。工具会检查初稿数量和非空性，但无法识别同样数量的错排。请勿用占位文字补稿。
- `act3_outputs` 同样按 `act3.packets` 顺序，包括补验稿。无法补齐时可省略整个 `act3_outputs`，并说明此次合稿仅用了初稿和审视。
- `act3` 缺少审视全文会报错。已有审视正文但末行判定缺失时，请检查 `host_warnings` 并核对原意，避免把本应定向修订的任务派给所有人。

### 4.5 上下文长度

- 每份起草提示包含该席经历与原题，首轮还可能附有材料。用实际 `prompt` 长度检查上下文预算，尤其在启用抽样时。详见 §7.1。
- 不要把 `text` 再发给模型，它重复包含所有提示。
- 如果宿主平台有输出长度限制，注意"末行判定"位于审视稿末尾，截断会导致第三幕路由失效。

## 5. 会话与重放

### 5.1 令牌是什么

- **签发**：正交模式下未带令牌的动作成功后会签发令牌。通常从 `render` 开始并在后续动作中复用同一令牌。点名模式无令牌，CLI 也不会返回进程内令牌。
- **格式**：`tok1.<16 位 base64url>.<16 位 HMAC-SHA256 截断>`，匹配 `^tok1\.[A-Za-z0-9_-]{16}\.[A-Za-z0-9_-]{16}$`。
- `session_token` 由当前模块实例签发并保存在内存中。其他进程、工作线程或独立安装的另一份模块无法复用它。
- **存储**：进程内 `Map`，最多 512 条，超出时淘汰最旧一条。
- **锁定字段**：`seat_pids`、`critic_pid`、`mode`、`visibility`、`seed`、`count`（席位数）。带令牌调用时，这些字段以令牌内为准，调用方在后续步骤再传不会改变名单（`lib/exploration.js`），`hosts` 在有令牌时被忽略（`lib/exploration.js`）。
- **不锁定**：`brief`、`material`、`material_max_chars`、`allow_sampling`、`target_slots`、`include_receipt`、`k`。签发令牌时不绑定题面。宿主仍需把原题与令牌一起保存，算力配置、审批和 `cardsDir` 也不会随令牌保存。合稿时对修订稿的核对范围见 §3.6。
- **进程内状态**：除名单和补验映射外，工具还按令牌保存最近一次 `act3` 的派发席位与题面、审视稿的校验值，供 `synthesize` 核对。工具不保存稿件正文。再次成功调用 `render` 或 `act2` 会清除派发记录和补验映射，恢复原审视者。
- 令牌失效后，可按 §5.3 保存的选人参数重放。

| 错误码 | 触发 | 处理 |
| --- | --- | --- |
| `invalid_session_token` | 格式或签名错误（例如令牌来自其他进程） | 同进程重新 `render`，跨进程改用重放参数，不要重试同一令牌 |
| `expired_session_token` | 签名合法但不在当前进程 `Map`（例如被淘汰） | 重新 `render`，或用重放参数 |
| CLI 请求带非空 `session_token` | 命令入口直接拒绝 | 不要向 CLI 传令牌，改用重放参数 |

### 5.2 同进程使用方式

1. `render` 成功后保存 `{ brief, session_token, roster }`，`roster` 为所有选人参数（`seed`、`hostCount`、`mode`、`visibility`、`seat_pids`、`critic_pid`）。
2. `act2`/`act3`/`synthesize`/`assist` 都传**同一个 `brief`** 与 `session_token`，可以省略已锁定字段（传了也不会改变名单）。
3. 每轮单独保存令牌。并行调用各席模型时按席号收稿。同一令牌的编排动作按顺序执行，以免覆盖派发记录。若宿主重启，按下一节重放。

### 5.3 无状态重放（跨进程、CLI、重启后）

跨进程时，将每次调用都视为一次独立请求。请在宿主端保存以下数据。

- 第一次调用使用的 `brief`、`seed`、`hostCount`、`mode`、`visibility`、`seat_pids` 和 `critic_pid`。如果使用点名模式，另存 `hosts` 与 `k`。
- 固定版本的数据资产和 `meta.cards_version`。若使用自建库，另存 `cardsDir` 和文件校验值。
- 首轮 `material` 原文、直传上限、抽样许可、各席实际收到的附件，以及模型生成的初稿、审视稿和修订稿。各动作按需读取 `act1_outputs`、`act2_critique`、`act3_outputs`。
- 若 `act3` 请求指定了 `target_slots`，请保存该请求值并在合稿时重传，详见 §3.6。
- 若触发过补验，请向跨进程的 `assist` 和 `synthesize` 传入完整的 `act2_critique`，让工具重新选择同一补验席。

**精确锁定席位。** 在正交模式下开启 `include_receipt: true`，从首轮 `render` 的回执中保存 `receipt.seats[].pid` 与 `receipt.critic.pid`，重放时分别作为 `seat_pids` 和 `critic_pid` 传入。如果只保存了补验后的回执，`receipt.critic` 指向补验者，原审视者要从 `receipt.original_critic.pid` 读取。此法只能固定人选。要复现提示原文，仍须固定资产、原题、种子、材料与其他相关参数。

> `seat_pids` 必须都来自候选池、互不重复、最多 8 个，`critic_pid` 必须来自候选池且不在初稿席位中。否则调用失败（`invalid_seat_pids` / `invalid_critic_pid`）。

在命令行重放的完整流程见 [Python 示例](#92-python)。

### 5.4 令牌丢失/失败后的恢复

- 同进程内令牌失效时，用原题和原先的选人参数重新执行 `render`。新令牌不会继承旧的补验映射或派发记录，若仍需补验席，按 §5.3 重放。
- 如果改了 `seed`/`hostCount`/`visibility` 后重新 `render`，可能得到**不同的席位或提示**，之前的初稿与审视稿不能再与新名单混用（`act2` 能检查稿件数量和非空性，无法核实作者身份）。要么全流程重来，要么用 `seat_pids`/`critic_pid` 锁定原名单。
- CLI 请始终假设"新进程、无令牌"。

---

## 6. 确定性参数

### 6.1 复现范围

选人会考虑 `brief`、候选视角之间的差异及排序键。`material` 可影响第一轮推演和算力建议，不参与选人。`lib/spark.js` 中的 `rankKey` 使用题面、候选标识与种子生成确定性排序键，具体选择逻辑见 `lib/troupe.js`。这里的“正交”指选席策略，不保证不同席位一定会给出彼此独立的思路。

重现提示需要固定版本、卡库、题面、参数和传入的各稿正文。合稿时，同一安排在两种入口生成相同的稿号标题，安排的依据另见 `revision_routing`。模型生成的内容受宿主、上下文和采样设置影响。新签发的令牌也会不同。

### 6.2 完整复现需要固定

| 必须固定 | 说明 |
| --- | --- |
| `brief` | 原文措辞与标点，工具会去掉首尾空白，正文内标点也可能改变人选 |
| `seed` | 传整数，默认 0，带令牌时锁定。排序键对种子执行 JS 的 `seed \| 0`，相差 2³² 的整数可能对应同一排序键 |
| `hostCount` | 正交 1–8（默认 3），越界夹到边界 |
| `mode` | 非空 `hosts` 隐式点名，否则默认 `orthogonal_with_quota`。点名模式还要固定 `hosts`/`k` |
| `visibility` | `hidden`/`labeled`/`named`，影响提示中的标签与响应字段 |
| `seat_pids` / `critic_pid` | 如使用，必须来自同一份资产，给出后直接锁定具体席位/审视者 |
| 数据资产 | `cardsDir`（或内置数据）与 `meta.cards_version`，复现时请使用相同的数据文件 |
| 包版本 | 记录软件版本 `1.1.0` 与实际安装包的 SHA-256。内置卡库单独计版，`meta.cards_version` 仍为 `1.0.0` |
| 原文和派发记录 | 复现提示时也要保存 `material`、`material_max_chars`、`allow_sampling`、稿件全文、`target_slots` 及 `max_chars` 等实际使用的参数。复现算力建议时还需记录配置及本次算力请求 |

> 改变 `hostCount` 可能改变名单。在默认正交模式下，`visibility` 影响提示和响应所显示的信息，不参与选人。只保存 `roster` 无法还原稿件内容或模型上下文。

### 6.3 可观测的复现信息

- `meta.cards_version`（实测默认 `"1.0.0"`）、`meta.seed`、`meta.hosts`、`meta.digest`（摘要文件路径）。
- 开启回执时：`receipt.health`（实测默认 `cards:165`、`lenses:65`、`pool:182`）、`receipt.seats`、`receipt.critic`。
- 建议在宿主结果或审计日志中记录：`package version`、`cards_version`、`seed`、`hostCount`、`mode`、`visibility`、`include_receipt`、`material_max_chars`/`allow_sampling`（若用材料）、`compute.tier`。

### 6.4 `cardsDir` 解析与自定义数据

- 内置 165 张卡，运行库含 854 条摘要。正交候选池包括 164 张卡与 65 份完整画像，两者有 47 人重合，共 182 位可指定候选。使用内置资料时，默认自动起草、审视与独立补验均从 65 份完整画像中选人。另有 195 条辅助内容。`meta.cards_version` 是卡库字段，不能代替软件版本或源码校验值。
- 运行摘要中的 `quote` 可以为空。需要核查引文时按 `eid` 在[源卡](dsh-cards/cards/00_索引.md)中查找同名 `id`。判断、摘录与证据定位的区别见[卡库说明](dsh-cards/README.md)。

**选择卡库**　省略或留空 `cardsDir` 使用包内材料。自定义库可以填写目录 `R` 或文件 `R/build/personas.json`，两种写法都以 `R` 为起点。相对路径按宿主进程的工作目录解析，建议填写绝对路径。

1. 先读取 `R/build/personas.json`。摘要的 `schema_version` 须为 `spark/1` 或 `spark/2`，`cards` 中每张卡的 `pid` 必须非空且互不重复。指定路径找不到摘要时返回 `missing_digest`。
2. 依次查找 `R/lenses/` 和 `R/../lenses/`，使用第一个存在的目录。若其中的画像清单、正文或辅助库损坏，返回 `invalid_lenses`，不会自动换库。
3. 两处都没有画像目录时，可以搭配内置画像。若希望默认起草和审视采用自定义画像，需提供配套的 `lenses/`，并核对实际来源。

**只读检查**　在插件目录运行 `node scripts/check-library.mjs` 检查内置库，也可在命令后附上要检查的目录或 `personas.json` 路径。脚本不读取 DSH 的已保存配置。检查成功后，`cards`、`lenses` 和 `pool` 分别是摘要卡数、完整画像数、合并去重后的可指定人数。路径检查不验证研究内容的质量。

| `source` | 摘要 | 完整画像 |
| --- | --- | --- |
| `builtin` | 内置 | 内置 |
| `custom` | 指定摘要 | 配套自定义画像 |
| `mixed` | 指定摘要 | 内置 |

设置页预检和上述脚本的单次读取总量上限为 16 MiB。预检失败时检查路径（`invalid_path`、`missing_digest`）、摘要（`invalid_digest`）或画像（`invalid_lenses`）的格式、体积和读取权限。核心的常规探索调用不受这项预检上限约束。

- 实际调用时可由主持端用 `include_receipt:true` 核对 `receipt.health.lenses_source`。回执和文件路径请勿转发给隐名席位。复现时记录 `cardsDir`、`meta.cards_version` 及材料校验值。
- CLI 没有 `cardsDir` 入口，要自定义数据请走 DSH 配置或 Node 核心的 `readConfig`。

## 7. 材料与算力

### 7.1 附加材料 `material`

`material` 仅在默认模式的 `render` 中注入。`act2`、`act3`、`synthesize` 与 `assist` 均忽略该参数。点名模式的 `render` 拒绝非空材料。在 `render` 时保存 `injection` 或 `receipt.injection`。后续动作即使沿用令牌，也不会恢复首轮的材料注入记录。回执中可检查 `material_scope:"act1_only"`、`act2_reads_material:false` 和 `act3_reads_material:false`。

| 项 | 行为 |
| --- | --- |
| 原文直传上限 | `material_max_chars` 默认 `16000`，小于 `1200` 按 `1200`，按 JS 字符串长度（UTF-16 码元）计 |
| 不超限 | 原文整体注入各视角提示，`injection.mode: 'verbatim'`，`chars_included = chars_total` |
| 超限且未显式 `allow_sampling:true` | `ok:false`、`kind/error:"material_too_large"`、`material_read:false`。顶层 `dropped` 只给出超限区间，`injection.dropped` 覆盖整份材料，因为没有生成起草提示 |
| 超限且 `allow_sampling:true` | 走本地关节抽取（最多 120 个关节），`injection.mode: 'sampled'`，`landing:null`，返回 `landing_summary`，提示中标明探索性抽样。有遗漏时提示给出未读区间数量和总长度，具体范围见 `injection.dropped` |
| 超限抽样但找不到可追溯的原文片段 | `ok:false`、`kind/error:"material_unlanded"`、`landed:false`、`injection.mode:"unlanded"`。不会静默丢弃材料继续运行 |
| 抽样时单个不可拆片段超过直传上限 | `ok:false`、`kind/error: 'sample_unit_too_large'`，提示检查分隔符或提高 `material_max_chars` |

**怎样读懂注入量**

`injection.mode` 可能为 `none`、`verbatim`、`sampled`、`rejected` 或 `unlanded`。在成功的 `render` 响应中，显式传入 `material_max_chars` 或 `allow_sampling` 时才会在顶层附上 `injection`。如果开启回执，也可读取 `receipt.injection`。材料被拒时请检查顶层的 `injection`。

- `chars_included` 和 `chars_total` 分别表示进入提示的原文长度与全文长度。`joints_included` 和 `joints_total` 分别表示选入的片段数和解析出的片段数。
- `truncated` 表示是否存在未读部分。`dropped` 以从零开始的半开区间 `[start,end)` 列出未读范围。比如 18,000 码元材料因超过默认上限被拒时，顶层 `dropped` 为 `[[16000,18000]]`，而 `injection.dropped` 为 `[[0,18000]]`。
- `counts` 和 `coverage` 描述解析结果。请对照 `injection.dropped` 和实际提示，尤其留意附录、异常记录及例外条件。抽样可能遗漏决定结论的条件，也可能使注入总长超过直传上限。按各席实际提示预留空间。
- 只有调用方明确允许时才开启抽样，向使用者说明未读范围。不要在日志里重复传播未注入或被拒的原文。
- 检查材料是否适合发送给目标模型。若后续席位需要查阅附件，宿主可以在获得授权的范围内另行提供，并记录各席实际看到的内容。

### 7.2 算力建议 `compute`

FTN 会给出 `troupe-compute/1` 档位建议。工具调用、资源限制、批准流程和费用均由宿主控制。

| 档位 | 建议上限（`caps`） | 含义 |
| --- | --- | --- |
| `L0` 纸笔 | `tool_calls: 0` | 只用经验与常识，不发起工具调用/计算/检索 |
| `L1` 沙盒 | 2 次调用、30 秒、4 GB、4 核、禁后台、不上集群 | 短调用验证一个数/读一个文件 |
| `L2` 深算 | 20 次调用、7200 秒、8 GB、8 核、禁后台、允许集群 | 需显式批准，实际调度服从宿主策略 |

**`compute` 对象字段**：`schema`、`mode`、`tier`、`caps`（`id`、`name`、`tool_calls`、`wall_s`、`mem_gb`、`cores`、`background`、`cluster`）、`why`、`budget_note`、`cluster_hint`、`escalation`（或 `null`），可能还有 `requested_tier`、`downgraded`。

**选择规则**

每次调用都重新计算建议。单次请求中有效的 `compute` 优先于配置项 `exploreCompute`，两者都未指定时默认使用 `adaptive`。首轮材料中的量化片段只参与首轮判断，后续建议可能改变。

- `off` 或显式 `tier:"L0"` 会采用 `L0`。
- `on` 采用 `L1`，除非显式降到 `L0` 或请求并获准进入 `L2`。
- `adaptive` 结合题面中的计算线索和首轮材料中的量化片段，选取 `L0` 或 `L1`。从 `L0` 申请 `L1` 时需要将 `escalation_request.to` 设为 `"L1"`，并在 `escalation_request.hypothesis` 中说明要检验的假设。去掉标点、符号和空白后至少要有 8 个 UTF-16 码元。
- 请求 `tier:"L2"` 或 `escalation_request.to:"L2"` 时还需 `approved:true`。单传 `approved:true` 不会自动升档。`caller_claimed_unverified` 表示调用方声称已批准，宿主仍需核对授权。

降档时仍可返回 `ok:true`。每次都检查 `compute.tier`、`compute.caps`、`compute.downgraded` 和 `compute_warnings`。`budget` 与 `cluster_hint` 都是给宿主的说明。需要集群时请使用已获授权的计算资源，未配置时暂停并询问用户。不要把提示文本直接转成调度命令。

## 8. 错误处理与降级

### 8.1 响应的三种失败形态

1. **早期参数/令牌错误**：`{ ok:false, code, error, text? }`（`lib/exploration.js`）。例如 `unsupported_action`、`empty_brief`、`invalid_session_token`、`expired_session_token`、`invalid_slot`。
2. **材料类业务拒止**：`{ ok:false, kind, error, message, material_read?, material_chars?, max_chars?, landed?, dropped?, injection, text }`，`kind` 与 `error` 同值（`lib/troupe.js`，`lib/exploration.js` 补 `text = message`）。例如 `material_too_large`、`material_unlanded`、`sample_unit_too_large`。
3. **探索阶段抛错**：`{ ok:false, kind:'assets_missing'|'spark_failed', error, code, text:'群像探索失败：'+msg }`（`lib/exploration.js`）。`missing_digest`/`empty_digest` 归为 `assets_missing`，其余（如 `invalid_seat_pids`、`invalid_critic_pid`、点名模式不支持项）归为 `spark_failed`。

`act3` 缺少审视稿或判定出错时，返回 `{ok:false, code, error, text, schema:'troupe-act3/1', converged:false, target_slots:[], packets:[], verdict}`。
`assist` 的 `invalid_phase` 是 `assistTroupe` 的错误对象展开：`{schema:'troupe-assist/1', ok:false, code:'invalid_phase', available:false, pid_hidden, items:[], error, text}`。

### 8.2 错误码表

| 错误码 / `kind` | 触发 | 宿主处理 |
| --- | --- | --- |
| `unsupported_action` | `action` 不在五个取值内 | 修正参数，`action` 默认 `render` |
| `empty_brief` | `brief` 为空或全空白 | 传原问题 |
| `invalid_session_token` | 令牌格式/签名错误（乱填，或来自其他进程） | 同进程重新 `render`，跨进程用重放参数，不要重试同一值 |
| `expired_session_token` | 令牌不在当前进程（例如因 512 上限被淘汰） | 重新 `render`，或重放 |
| `unsupported_action_for_mode` | 点名模式下调用 `act2`/`act3`/`assist`，或没有独立审视者却调 `act2` | 改用默认正交模式 |
| `unsupported_visibility_for_mode` | 点名模式配非 `named` 可见度 | 去掉 `visibility` 或改默认模式 |
| `unsupported_material_for_mode` | 点名模式同时给 `material` | 去掉材料或改默认模式 |
| `invalid_seat_pids` | 席位非法、重复、超过 8 个或不在候选池 | 从 `receipt.seats` 取 `pid`，并确保同一资产 |
| `invalid_critic_pid` | 审视者非法或与初稿席重复 | 从 `receipt.critic` 取 `pid`，确保独立 |
| `material_too_large` | 材料超上限且未允许抽样 | 用户精简/提高上限/显式同意抽样，不要静默重试 |
| `material_unlanded` | 超限抽样但切不出可回解关节 | 让用户补具体读数、条件或引文，或提高上限直传 |
| `sample_unit_too_large` | 单个不可拆片段超过 `material_max_chars` | 检查分隔符或提高上限 |
| `invalid_slot` | `assist` 的 `slot` 越界/非法 | 用 1..N+1 |
| `invalid_phase` | `assist` 的 `phase` 非 `bottleneck`/`review` | 修正 `phase` |
| `invalid_target_slots` | 显式 `target_slots` 非法或判定中的目标无效 | 核对原作者席号，使用 1..N 的整数数组 |
| `draft_count_mismatch` | 正交模式的审视或合稿缺初稿数组，或其长度与实际起草席数不符 | 按初始席次提交恰好 N 份初稿 |
| `invalid_draft` | 某席初稿缺失、仅有空白或类型不对 | 按错误消息中的席号重试对应作者，保留数组顺序 |
| `missing_critique` | 回传缺少有效审视全文，或合稿传入了类型错误的审视稿 | 提交完整审视稿。若仅合稿缺审视，允许按 §3.6 降级，成功时从 `host_warnings` 读取同名提示 |
| `invalid_verdict_format` | 默认路由下末行整条判定或判定词被反引号包裹 | 核对原意后保留全文，改用纯文本判定行重试 |
| `revision_count_mismatch` | 回稿不是非空文本、数组格式有误或与派发数量不符 | 按 `act3.packets` 核对，补齐后重试 |
| `revision_route_mismatch` | 合稿时的题面、审视稿或显式目标与派发记录冲突 | 用本轮 `act3` 的原始题面和审视全文，核对派发席位 |
| `ambiguous_verdict` | 审视稿末行含互相冲突的判定 | 让审视者只保留一条末行判定，或显式给 `target_slots` |
| `missing_digest`（`kind` 为 `assets_missing`） | `cardsDir` 找不到 `personas.json` | 修正路径或留空用内置数据 |
| `invalid_digest` | 摘要卡片结构有误或编号重复 | 检查 `cards`、`pid`、`entries` 和 `hooks` |
| `invalid_lenses` | 找到的画像目录或其中的清单、正文、辅助库无效 | 修复该目录后再重试 |
| `empty_digest`（`kind` 为 `assets_missing`） | 点名模式卡片为空 / 正交模式候选池为空 | 检查随包资产或 `cardsDir` |
| `missing_closure_seat` | 无可用的新补验者，或原补验席在当前数据中找不到 | 重新 `render`/重放，检查 `cardsDir` 是否改变 |
| `spark_digest` | 自定义摘要版本不支持，或文件不可读、JSON 解析失败 | 核对文件、版本与格式 |
| `spark_failed` | 未归类的执行错误，看 `error`/`text` | 修参数与资产后重试，重试前先判断是否幂等 |

### 8.3 重试与降级策略

1. **先检查 `ok`。** 请求失败时优先读取 `code`，材料类错误可读取 `kind`。用 `message` 或 `error` 向用户解释具体原因。重试前先保存本轮初稿和判定，使用同一令牌重跑审视会清除旧补验映射。
2. **模型调用失败。** 由宿主重试失败的席位，仍缺初稿时中止本轮。审视失败时可重试审视，或按 §3.6 披露缺失后降级处理。
3. **修订失败。** 遇到 `ambiguous_verdict` 时请审视者澄清唯一判定。遇到 `invalid_target_slots` 时检查末行与显式目标数组。修订稿无法补齐时可以终止，也可以明确记录缺失后，仅用初稿和审视稿合稿。
4. **令牌失效。** 请按 §5.4 恢复。
5. **材料无法注入。** 请检查材料长度、分段方式与抽样许可。避免在无提示的情况下截断或丢弃材料。
6. **无法使用本地工具。** 宿主可以沿用自己的研究流程，并说明哪些步骤实际完成，哪些未运行。

CLI 提交研究请求并以退出码 0 或 1 结束时，请从 stdout 读取 JSON，先检查 `ok`。退出码 2 表示入口处理失败，请读取 stderr。

## 9. 接入示例

下面的 Node 和 Python 示例展示宿主如何编排整轮研究。请替换示例中的模型调用函数，让它接收单份 `prompt` 并返回非空正文。只想离线试接口时，可以跳到 [五份 JSON 请求](#94-五份-json-请求)。

Node 示例在同一进程复用工具令牌，Python 示例通过命令行重放选人参数。两者都让模型每次另开会话，普通修订也只交付修订提示，适合从头重推。如果需要让作者对照原稿修订，可按第 4 节补送本席原文，或参考[复用原会话的 JavaScript 示例](docs/hosting.en.md)。这些选择由宿主实现。

### 9.1 Node

以下示例可保存为 `adapter.mjs`，从安装了独立核心的项目运行。其他安装方式请调整导入路径，见 §2.2。

```js
// adapter.mjs —— 宿主模型调用函数由接入方实现
import { createSparkTool } from 'forget-the-names-core'

const spark = createSparkTool(
  () => ({ cardsDir: '', exploreCompute: 'adaptive' }),
  (...a) => console.warn('[spark]', ...a),     // 可选告警回调
)

const brief = '两只相距很远的钟只能通过光信号相互校准。同步究竟是测量结果，还是约定？'
const roster = { brief, seed: 42, hostCount: 3, mode: 'orthogonal_with_quota', visibility: 'hidden' }

/** 每个 prompt 必须在一个独立上下文中执行，这里只做占位。 */
async function runPerspective(prompt) {
  throw new Error('请接入宿主自己的模型调用')
}
async function runCritic(prompt) { return runPerspective(prompt) }
async function runHost(prompt) { return runPerspective(prompt) }

function assertOk(step, res) {
  if (!res || res.ok !== true) {
    throw new Error(`[${step}] ${res?.code || res?.kind || 'error'}: ${res?.message || res?.error || 'unknown'}`)
  }
  return res
}

// 1) render
const first = assertOk('render', await spark.execute({ ...roster, action: 'render' }))
const token = first.session_token
const packets = [...first.isolated_packets].sort((a, b) => a.slot - b.slot)
if (!packets.length) throw new Error('未取得起草提示')

// 2) 分派 N 个独立上下文（此处串行仅为示意，可 Promise.all）
const drafts = []
for (const p of packets) {
  drafts.push(await runPerspective(p.prompt))       // 失败时重试该席位，保持席次不变
}

// 3) act2
const a2 = assertOk('act2', await spark.execute({
  ...roster, action: 'act2', session_token: token, act1_outputs: drafts,
}))
const critique = await runCritic(a2.prompt + '\n\n' + a2.verdict_format)           // 完整保留末行判定

// 4) act3（可选）
const a3res = assertOk('act3', await spark.execute({
  ...roster, action: 'act3', session_token: token, act2_critique: critique,
}))
if (a3res.host_warnings?.includes('confirm_targets')) {
  throw new Error('请核对审视末行的判定和目标席次')
}
const revised = []
for (const p of a3res.packets) revised.push(await runPerspective(p.prompt))

// 5) synthesize
const syn = assertOk('synthesize', await spark.execute({
  ...roster, action: 'synthesize', session_token: token,
  act1_outputs: drafts, act2_critique: critique,
  ...(revised.length ? { act3_outputs: revised } : {}),
  max_chars: 1200,
}))
if (syn.host_warnings?.length || (revised.length && syn.revision_routing !== 'dispatched')) {
  throw new Error('请核对审视稿和实际派发记录')
}
const answer = await runHost(syn.prompt)

console.log(answer)
```

**注意事项**

- 本例中 `runPerspective` 和 `runCritic` 每次使用新的上下文。若要核对原稿，请按 §4.1 另附本席初稿。
- 初稿按 `packets` 顺序收集，`act3.packets` 的顺序与 `revised` 一一对应。
- `max_chars` 只影响 `synthesize.prompt` 中的篇幅约束，不影响 `material_max_chars`。
- 如果宿主无令牌（例如通过 CLI），去掉 `session_token`，每次都带完整 `roster` 重放。

### 9.2 Python

这里用 Python 启动 Node 子进程。每次调用 CLI 都用同一组参数重新确定席次。示例从源码根目录运行。

```python
import json
import subprocess
from concurrent.futures import ThreadPoolExecutor

EXPLORE = ["node", "dsh-cognition-profile/scripts/explore.mjs"]

BRIEF = "两只相距很远的钟只能通过光信号相互校准。同步究竟是测量结果，还是约定？"
ROSTER = {"brief": BRIEF, "seed": 42, "hostCount": 3,
          "mode": "orthogonal_with_quota", "visibility": "hidden"}

def call_spark(request: dict) -> dict:
    """返回 JSON 结果，退出码 1 也带 JSON，退出码 2 表示参数/进程错误。"""
    p = subprocess.run(EXPLORE, input=json.dumps(request, ensure_ascii=False),
                       text=True, capture_output=True, encoding="utf-8")
    if p.returncode not in (0, 1):
        raise RuntimeError(f"spark CLI error: {p.stderr.strip()}")
    try:
        out = json.loads(p.stdout)
    except json.JSONDecodeError as e:
        raise RuntimeError(f"non-JSON output (exit {p.returncode}): {p.stdout[:500]}") from e
    if not out.get("ok"):
        raise RuntimeError(f"spark failed: {out.get('code') or out.get('kind')}: "
                           f"{out.get('message') or out.get('error')}")
    return out

def run_independent(prompt: str) -> str:
    """宿主为每次调用创建独立上下文，并返回正文。"""
    raise NotImplementedError("replace with host model call in an isolated context")

# 1) render
first = call_spark({**ROSTER, "action": "render"})
packets = sorted(first["isolated_packets"], key=lambda pkt: pkt["slot"])
if not packets:
    raise RuntimeError("未取得起草提示")

# 2) 独立派发（可并行）
with ThreadPoolExecutor(max_workers=len(packets)) as pool:
    drafts = list(pool.map(lambda pkt: run_independent(pkt["prompt"]), packets))
# pool.map 保留输入顺序。失败时重试该席，不跳号。

# 3) act2（同一 roster 重放，CLI 不能带 session_token）
a2 = call_spark({**ROSTER, "action": "act2", "act1_outputs": drafts})
critique = run_independent(a2["prompt"] + "\n\n" + a2["verdict_format"])     # 保留完整末行判定

# 4) act3（可选）
a3 = call_spark({**ROSTER, "action": "act3", "act2_critique": critique})
if "confirm_targets" in a3.get("host_warnings", []):
    raise RuntimeError("请核对审视末行的判定和目标席次")
revised = []
if not a3.get("converged") and a3.get("packets"):
    with ThreadPoolExecutor(max_workers=len(a3["packets"])) as pool:
        revised = list(pool.map(lambda pkt: run_independent(pkt["prompt"]), a3["packets"]))

# 5) synthesize
req = {**ROSTER, "action": "synthesize",
       "act1_outputs": drafts, "act2_critique": critique, "max_chars": 1200}
if revised:
    req["act3_outputs"] = revised
syn = call_spark(req)
if syn.get("host_warnings") or (revised and syn.get("revision_routing") != "expected"):
    raise RuntimeError("请核对审视稿和重放参数")
answer = run_independent(syn["prompt"])
print(answer)

# 6) 按需辅助（示例）
# 若曾发生补验（a3.get("closure_swap")），跨进程 assist N+1 还需带 "act2_critique": critique
assist = call_spark({**ROSTER, "action": "assist", "slot": 1, "phase": "bottleneck",
                     "act2_critique": critique})
print(assist["available"], len(assist["items"]), assist["items"][:1])
```

**注意事项**

- `subprocess.run` 的 `returncode` 为 1 时 `call_spark` 仍会拿到 JSON，并因 `ok:false` 抛出带 `kind/code` 的错误。
- 若向 CLI 请求里放 `session_token`，会得到退出码 2 与 stderr 提示，不要传。
- 如果宿主框架要求带状态的子进程会话，可在同一进程里改用 Node 核心（§2.2），复用 `session_token`，但跨进程重放始终可用。
- 本例中 `run_independent` 每次使用新的上下文。并行可以减少等待时间，实际可见的历史由宿主控制。
- 如果某个 `packet` 的 prompt 很长，注意模型上下文限制，不要把 `text` 字段发给模型。

### 9.3 DSH 工具调用示例

```json
{
  "action": "render",
  "brief": "怎样区分测量漂移与真实信号？",
  "seed": 7,
  "hostCount": 3,
  "include_receipt": false
}
```

调用后从工具结果的最后一个文本块（`json` 代码块）解析 `isolated_packets`，把每份 `prompt` 作为独立子任务派发，后续步骤在同进程内传 `session_token`（或改用重放参数）。

### 9.4 五份 JSON 请求

以下五个请求共用同一题面。任选一段单独保存为 UTF-8 文件 `request.json`，在源码根目录中执行下列命令。示例里的初稿、审视稿和修订稿是测试占位文本。正式运行时请替换为同一轮模型输出。

```sh
node dsh-cognition-profile/scripts/explore.mjs < request.json
```

在 Windows PowerShell 中可用 `cmd.exe /d /c "node dsh-cognition-profile/scripts/explore.mjs < request.json"`。首个示例开启了回执，只把 `isolated_packets` 中对应席位的 `prompt` 交给作者。

**1. render**

```json
{
  "action": "render",
  "brief": "两只相距很远的钟只能通过光信号相互校准。同步究竟是测量结果，还是约定？",
  "seed": 42,
  "hostCount": 3,
  "visibility": "hidden",
  "material": "实验记录：第3次采样出现2.4ms时钟漂移，第8次采样无漂移。",
  "material_max_chars": 16000,
  "include_receipt": true
}
```

**2. act2**（联调用占位稿。实际接入时请换为按席次排列的三份初稿）

```json
{
  "action": "act2",
  "brief": "两只相距很远的钟只能通过光信号相互校准。同步究竟是测量结果，还是约定？",
  "seed": 42,
  "hostCount": 3,
  "visibility": "hidden",
  "act1_outputs": ["先约定如何定义同时。", "比较往返传播时间。", "把钟自身的漂移与信号延迟分开。"]
}
```

**3. act3**（审视末行要求向思维视角 2 回传）

```json
{
  "action": "act3",
  "brief": "两只相距很远的钟只能通过光信号相互校准。同步究竟是测量结果，还是约定？",
  "seed": 42,
  "hostCount": 3,
  "visibility": "hidden",
  "act2_critique": "请第二席区分往返测量与单程推断。\nCHALK_RETURN_REQUIRED | 回传目标: 思维视角 2 | 结构依据: 单程用时是否另有假设？"
}
```

**4. synthesize**

```json
{
  "action": "synthesize",
  "brief": "两只相距很远的钟只能通过光信号相互校准。同步究竟是测量结果，还是约定？",
  "seed": 42,
  "hostCount": 3,
  "visibility": "hidden",
  "act1_outputs": ["先约定如何定义同时。", "比较往返传播时间。", "把钟自身的漂移与信号延迟分开。"],
  "act2_critique": "请第二席区分往返测量与单程推断。\nCHALK_RETURN_REQUIRED | 回传目标: 思维视角 2 | 结构依据: 单程用时是否另有假设？",
  "act3_outputs": ["若把往返时间均分，就已采用去程与回程等时的约定。"],
  "max_chars": 1200
}
```

**5. assist**（按需）

```json
{
  "action": "assist",
  "brief": "两只相距很远的钟只能通过光信号相互校准。同步究竟是测量结果，还是约定？",
  "seed": 42,
  "hostCount": 3,
  "visibility": "hidden",
  "slot": 1,
  "phase": "bottleneck"
}
```

> 在同一进程的 Node 或 DSH 环境中，步骤 2–5 可以传入步骤 1 的 `session_token` 并省略已锁定的字段。CLI 调用不传令牌。如果步骤 3 返回 `converged:true`，跳过修订，步骤 4 省去 `act3_outputs` 并照常定稿。

### 9.5 五种响应的关键字段速读

| 动作 | 关键字段 |
| --- | --- |
| render | `isolated_packets[{slot,role_label,prompt,pid_hidden}]`、`session_token`、`hosts`、`meta`、可选 `receipt`/`injection`/`landing`/`landing_summary` |
| act2 | `prompt`、`verdict_format`、`role_label`、`pid_hidden`、`visibility`、`session_token` |
| act3 | `host_warnings?`、`converged`、`closure_swap`、`verdict`、`target_slots`、`packets[{slot,role_label,prompt,pid_hidden,is_closure_swap?}]`、`text` |
| synthesize | `host_warnings?`、`prompt`、`brief`、`has_act3`、可选的 `revision_routing`、`schema` |
| assist | `available`、`count`、`items`、`slot`、`role`、`phase`、`schema` |

---

## 10. 快速验证清单

以下清单用于核对本地编排逻辑，不调用模型。第 1–23 项可从源码根目录按表检查。第 24、25 项在插件目录执行，需要预先安装其运行依赖。只使用独立核心时，可在其解包目录运行 `node --test`。

```sh
cd dsh-cognition-profile
npm install --ignore-scripts --no-audit --no-fund
npm run smoke
npm test
```

执行完再回到源码根目录，或在新的终端中从根目录开始。

| # | 检查 | 命令 / 请求 | 期望 | 复验入口 |
| --- | --- | --- | --- | --- |
| 1 | Node 版本 | `node --version` | ≥ v22 | 本地环境 |
| 2 | CLI 帮助 | `node dsh-cognition-profile/scripts/explore.mjs --help` | 打印两行用法，退出码 0 | CLI |
| 3 | 最小 render | `node dsh-cognition-profile/scripts/explore.mjs "怎样区分测量漂移与真实信号？"` | 退出码 0，`ok:true`，`isolated_packets` 长度 3，`receipt:null`，无 `session_token`，`meta.cards_version:"1.0.0"`，`compute.tier:"L0"`（默认题面） | CLI |
| 4 | 确定性 | 同一命令跑两次，比较 `isolated_packets` | 两次相同，换 `seed` 可能改变选人（`seed` 参与排序键） | CLI |
| 5 | 本题的隐名字段 | 检查上一步 `isolated_packets[].prompt` 与 `hosts` | 提示中无 `sci.`/`anc.` 编号，`pid_hidden:true`，`hosts` 不含 `pid`/`person` | CLI |
| 6 | act2 | `node -e 'console.log(JSON.stringify({action:"act2",brief:"两只钟如何对钟？",seed:42,act1_outputs:["初稿一","初稿二","初稿三"]}))' \| node dsh-cognition-profile/scripts/explore.mjs` | `mode:"act2"`，`role_label:"独立视角 4"`，`prompt` 含三份初稿与末行判定说明，`pid_hidden:true` | CLI |
| 7 | act3 收敛 | 请求 `act2_critique:"审视正文。\n【粉笔回传判定】: CONVERGED_AT_N_PLUS_1"` | `ok:true`，`converged:true`，`packets:[]`，`target_slots:[]` | CLI |
| 8 | act3 定向 | 末行改为 `CHALK_RETURN_REQUIRED \| 回传目标: 思维视角 2` | `converged:false`，`target_slots:[2]`，`packets` 长度 1 且 `slot:2` | 核心 API |
| 9 | 补验 | 末行为 `CLOSURE_SWAP_REQUIRED \| 结构依据: …` | `closure_swap:true`，`packets` 至少含 `slot:4` 的 `is_closure_swap:true` 包 | CLI |
| 10 | synthesize | 用 §9.4 的三份初稿、审视全文和对应修订稿，设置 `max_chars:1200` | `schema:"troupe-synthesis/1"`，`has_act3:true`，`prompt` 含 1200 约束且不含末行判定标记 | CLI |
| 11 | assist | `slot:1, phase:"bottleneck"` | `ok:true`、`mode:"assist"`、`schema:"troupe-assist/1"`。`items` 可为空，应读取 `available` | CLI |
| 12 | 非法动作 | `{"action":"nope","brief":"x"}` | 退出码 1，`{"ok":false,"code":"unsupported_action","error":"Unknown exploration action: nope"}` | CLI |
| 13 | 空题面 | `{"action":"render","brief":"   "}` | 退出码 1，`code:"empty_brief"`，`error:"brief 不能为空"` | CLI |
| 14 | 非法 slot / phase | `assist` 传 `slot:99` / `phase:"zzz"` | `invalid_slot` / `invalid_phase`，退出码 1 | CLI |
| 15 | CLI 禁止令牌 | `{"action":"act2","brief":"x","session_token":"tok1.abc.def","act1_outputs":[]}` | 退出码 2，stderr 含"单次命令不能复用其他进程的令牌。请使用相同的 brief、seed 和选人参数。" | CLI |
| 16 | 材料超限 | 18,000 字符材料、未抽样、`render` | 退出码 1，`kind/error:"material_too_large"`，`dropped:[[16000,18000]]`，`injection.mode:"rejected"` | CLI |
| 17 | 抽样 | 使用含分段读数的长材料，设置 `material_max_chars:1200` 和 `allow_sampling:true` | `ok:true`、`injection.mode:"sampled"`、`landing:null`。检查 `landing_summary` 与 `injection.dropped` | CLI |
| 18 | 无有效片段 | 20,000 字符无有效关节材料 + `allow_sampling:true` | 退出码 1，`kind:"material_unlanded"`，`landed:false`，`injection.mode:"unlanded"` | CLI |
| 19 | 回执 | `{"action":"render","brief":"两只钟如何对钟？","seed":42,"include_receipt":true}` | `receipt.schema:"troupe-receipt/1"`，`health` 默认 `{cards:165, lenses:65, pool:182}`，`seats`/`critic` 含 `pid`，`isolated_packets` 与关回执时一致 | CLI |
| 20 | 点名模式 | `{"action":"render","brief":"两只钟如何对钟？","mode":"address","seed":42}` | `mode:"address"`，`visibility:"named"`，`hosts` 长度 5，`receipt:null`，`isolated_packets:[]` | CLI |
| 21 | 核心 API 同进程令牌 | 连续调用 `render`、`act2`、`act3`。按席次提交全套初稿，再传入审视全文，后两次均带第一步令牌 | 返回相同 `session_token`。后续改 `seed` 或 `hostCount` 不改变锁定名单 | 核心 API |
| 22 | CLI/核心一致性 | 用 `test/tool.test.mjs` 的方式对比同一 `{brief, seed}` | `isolated_packets` 一致，CLI 输出不含 `session_token` | 单元测试 |
| 23 | 自定义 `cardsDir` 缺失 | 核心 `createSparkTool(() => ({cardsDir:'/不存在的目录'}))` 调 `render` | `ok:false`，`kind:"assets_missing"`，`code:"missing_digest"` | 核心 API |
| 24 | 模拟宿主冒烟 | 在插件目录安装依赖后运行 `npm run smoke` | 成功注册工具，完成五动作、定向修订、合稿与卸载，打印 `SMOKE PASS` | 模拟宿主 |
| 25 | 离线测试 | `npm test`（`node --test`） | 所有测试通过，包括设置页元数据与参数默认值 | 单元测试 |

**在实际 DSH 上复验**

1. 在独立配置目录安装指定版本的宿主，先核对该版 Node.js 要求，再按 §2.1 只配置一个插件实例。记录宿主及插件安装包版本与校验值。
2. 启动宿主，确认插件名称、描述、图标和中英文元数据可读，检查 `cognition_spark` 注册、参数声明和 `render` 的三个独立提示。
3. 在浅色和深色主题下检查字段可读性，切换算力建议后重启复核。对同一库分别检查目录和摘要文件，两种写法的来源和数量应一致。确认错误路径未覆盖原配置，恢复原设置，再检查卸载时工具是否注销。
4. 如需验证模型侧隔离，检查各次派发实际送入的上下文。单元测试、模拟注册以及真实宿主成功加载工具，都不能替代这一步。

## 附录 A　字段速查

下面的 YAML 列出两种模式的默认值，以及正交模式进程内调用的主要字段。CLI 始终去掉 `session_token`。`requires` 表示完整工作流需要的输入，`?` 表示可能省略。接入时请优先使用 [工具定义 JSON](docs/cognition_spark.schema.json) 中的 `parameters` 或直接读取 `createSparkTool().parameters`。

```yaml
tool: cognition_spark
actions: [render, act2, act3, synthesize, assist]
required: [brief]
defaults:
  action: render
  seed: 0
  k: 1
  approved: false
  include_receipt: false
  phase: bottleneck
material_when_omitted: {material_max_chars: 16000, allow_sampling: false}
mode_defaults:
  orthogonal_with_quota: {hostCount: 3, visibility: hidden}
  address: {hostCount: 5, visibility: named}
assist_defaults: {slot: 1}
render:
  returns: [ok, mode, visibility, text, isolated_packets, session_token, receipt, 'injection?', landing, 'landing_summary?', compute, compute_warnings, hosts, guests, cards, meta]
  packet: [slot, role_label, prompt, pid_hidden]
act2:
  requires: [act1_outputs]
  mode: act2
  returns: [ok, mode, role_label, prompt, verdict_format, pid_hidden, visibility, session_token, text, compute, compute_warnings, receipt]
act3:
  requires: [act2_critique]
  optional: [target_slots]
  mode: act3
  schema: troupe-act3/1
  returns: [ok, mode, schema, converged, 'closure_swap?', verdict, target_slots, packets, text, session_token, compute, compute_warnings, receipt, 'host_warnings?']
  packet: [slot, role_label, prompt, pid_hidden, 'is_closure_swap?']
synthesize:
  requires: [act1_outputs, act2_critique]
  optional: [act3_outputs, target_slots, max_chars]
  mode: synthesize
  schema: troupe-synthesis/1
  returns: [ok, mode, schema, brief, has_act3, 'revision_routing?', prompt, session_token, text, compute, compute_warnings, receipt, 'host_warnings?']
assist:
  optional: [slot, phase, act2_critique]
  mode: assist
  schema: troupe-assist/1
  returns: [ok, mode, schema, slot, role, phase, available, pid_hidden, 'count?', items, session_token, compute, compute_warnings, text, 'receipt?']
errors: [unsupported_action, empty_brief, invalid_session_token, expired_session_token, missing_digest, invalid_digest, invalid_lenses, empty_digest, unsupported_action_for_mode, unsupported_visibility_for_mode, unsupported_material_for_mode, invalid_seat_pids, invalid_critic_pid, material_too_large, material_unlanded, sample_unit_too_large, invalid_slot, invalid_phase, invalid_target_slots, draft_count_mismatch, invalid_draft, missing_critique, invalid_verdict_format, ambiguous_verdict, revision_route_mismatch, revision_count_mismatch, missing_closure_seat, spark_digest, spark_failed]
material_modes: [none, verbatim, sampled, rejected, unlanded]
verdict_statuses: [converged, chalk_return_required, closure_swap_required, invalid_target_slots, unspecified]
cli:
  exit_0: ok true
  exit_1: ok false
  exit_2: exception / nonempty session_token
  strips: session_token
token:
  format: 'tok1.<16>.<16>'
  scope: 同进程同模块实例
  max_entries: 512
  locks: [seat_pids, critic_pid, mode, visibility, seed, count]
  does_not_lock: [brief, material, material_max_chars, allow_sampling, target_slots, include_receipt, k, compute, tier, approved, budget, escalation_request]
visibility:
  hidden: 正交默认。省去身份标签，receipt 默认 null。不会清洗用户输入
  labeled: 视角标签，身份字段与 receipt 自动返回
  named: 正交模式显示姓名和回执。点名模式默认无回执
```

<a id="check-schema" name="check-schema"></a>

## 附录 B　检查工具定义

从源码根目录执行以下脚本，可核对静态工具定义与本地运行库。脚本只验证接口一致性。它无法判断宿主有没有预填字段、模型之间是否共享上下文，或研究结论能否成立。

```sh
node --input-type=module -e "
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createSparkTool} from './dsh-cognition-profile/lib/exploration.js'
const schema = JSON.parse(readFileSync('docs/cognition_spark.schema.json', 'utf8'))
const tool = createSparkTool()
assert.equal(schema.name, tool.name)
assert.equal(schema.description, tool.description)
assert.deepEqual(schema.parameters, tool.parameters)
assert.deepEqual(schema.output.schema, tool.output.schema)
console.log('Tool definition verified')
"
```
