# Forget the Names · 科学家群像探索

**让 AI 像科学家一样思考。**

打开 **设置 → 科学家群像探索**，点击 **复制指令**，在新会话中粘贴，再写下你的问题。你可以先点 **查看指令**。插件默认使用内置材料，不需要下载额外卡库。

**Let AI think like a scientist.**

## Quick start

If your DSH version supports **Custom plugin indexes**, enable it under **Plugins → Experimental plugins**. In **Discover**, choose **Add index source** and paste the FTN index URL below. Check that the source is `sakuranoerii/forget-the-names` and install **Forget the Names**. Choose just one installation method.

```text
https://raw.githubusercontent.com/sakuranoerii/forget-the-names/dsh-index/index.json
```

For a local installation, open the directory containing this README and run `npm install --ignore-scripts`, then `npm run smoke`. In the DSH plugin manager, install the local directory and enable **Forget the Names**. Keep the directory in place. For a tarball install, run `npm install --ignore-scripts ./dsh-cognition-profile-1.1.0.tgz` in the host’s plugin workspace, then load the bundle or apply the Cordis configuration below once.

In **Settings → Forget the Names**, choose **Copy instruction**. Paste into a new chat and add your question. The host needs a configured model. FTN prepares prompts in Chinese. Ask the host to use separate sessions for the first drafts and to report any limitations. The computation menu saves automatically. To switch libraries, check the proposed path and confirm the preview. A custom summary without matching profiles still uses the built-in profiles for automatic selection.

## 安装与启用

插件包名为 `@local/dsh-cognition-profile`，版本为 **1.1.0**。需要 Node.js 22 以上（含 22），同时满足宿主自身要求。插件声明的 DSH 范围为 `>=0.2.3-alpha.4 <0.4.0-0`。本页操作曾用 FTN 1.0.1 在 DSH Web 0.3.0-rc.4 和 Node.js 24.24.0 下验证。离线安装前请准备 `@deepseek-ai/schemastery` 及其依赖的镜像或缓存。

### 从项目索引安装

安装方式任选一种。打开 **插件 → 实验性插件 → 自定义插件索引**，在 **发现 → 添加索引源** 中粘贴以下地址。选择 **Forget the Names · 科学家群像探索**，确认来源为 `sakuranoerii/forget-the-names` 后安装并启用。此索引由 FTN 项目维护。若没有这个菜单，可按下文从本地安装。

```text
https://raw.githubusercontent.com/sakuranoerii/forget-the-names/dsh-index/index.json
```

### 在网页中添加本地插件

1. 解压源码，进入含本文件、`package.json` 和 `index.js` 的 `dsh-cognition-profile/`。在此目录先运行 `npm install --ignore-scripts`，再运行 `npm run smoke`。后者用样稿检查工具注册、五个动作与卸载，不调用模型。
2. 在 DSH 的“插件”页打开“添加插件”旁的菜单，选择“安装第三方插件”，输入上一步目录的绝对路径并启用。保留该目录。仅添加本地链接不会替你安装目录中的依赖。
3. 打开 **Forget the Names · 科学家群像探索**，确认组件显示“运行中”，在新会话中检查 `cognition_spark` 是否可用。若显示“已安装”却提示缺少依赖，请回到插件目录执行第一步，再重启宿主。

### 在宿主工作区使用 TGZ

已有可管理的插件工作区时也可选这条路径。核对发布文件的 `SHA256SUMS.txt`，在该工作区执行 `npm install --ignore-scripts ./dsh-cognition-profile-1.1.0.tgz`。确保宿主能从该处解析插件包。

本包自带 [Cordis 补丁](cordis.patch.yml)。使用支持 bundle 的宿主时，将包名加入配置的 `dsh.profile.bundles` 列表，保留原有项目。已通过网页启用或自动加载补丁时无需再次添加。手动配置 Cordis 的宿主可在插件列表中加入以下实例。

```yaml
- id: cognition-profile
  name: '@local/dsh-cognition-profile'
  config:
    exploreCompute: adaptive
```

只启用一个实例。重启宿主并打开新会话，确认工具列表中出现 `cognition_spark`，且加载路径与安装目录相符。

## 第一次调用

插件只在被调用时组织材料，不监听聊天消息，不向所有会话追加提示，也不会自动启动其他模型。实际推演、分开会话、收稿与计算由主持端负责。检查一轮讨论时，先看各视角有没有机会在读到其他初稿前独立研究，再看审视者怎样核查分歧、接过尚未完成的思路。

已有模型调用代码的开发者可用以下请求开始。

```json
{
  "brief": "两只相距很远的钟只能通过光信号相互校准。同步究竟是测量结果，还是约定？",
  "action": "render",
  "seed": 42
}
```

从 `isolated_packets` 读取各视角提示。在具备独立上下文的宿主中分别调用模型。若只在单一上下文中依次生成，后写的视角可能读到前稿。

| 操作 | 除原题外的主要输入 | 返回内容 |
| --- | --- | --- |
| `render` | 可选 `material`、`seed`、`hostCount` | 独立视角的 `isolated_packets` 和本进程的 `session_token` |
| `act2` | `act1_outputs` 为按顺序排列的初稿字符串数组 | 独立审视提示 `prompt` |
| `act3` | `act2_critique` 为审视稿全文，可选 `target_slots` | 定向修订的 `packets` 及席位编号 |
| `synthesize` | 初稿、审视稿、可选修订稿数组 `act3_outputs` | 联合定稿提示 `prompt`，可用 `max_chars` 指定目标篇幅 |
| `assist` | `slot` 从 1 开始，`phase` 选 `bottleneck` 或 `review` | 该视角的辅助条目，见 `items` |

各幕沿用原始 `brief`。在同一进程内重复传入第一步的 `session_token` 固定席位。重启后需重新运行第一步。默认隐藏姓名，`include_receipt: true` 会额外返回带身份的溯源记录。点名方式（`mode: "address"` 或单独提供 `hosts`）输出姓名，不能同时指定隐名或提交材料，也不支持 `act2`、`act3`、`assist`。点名模式不签发 `session_token`。

在默认模式中，初稿席位从 1 到 N，独立审视者位于 N+1。第三步若有 `is_closure_swap`，本轮 N+1 席的 `assist` 转给补验者。显式回执中的 `critic` 对应当前席位，`original_critic` 记录原审视者。再次开始初稿或审视即恢复原名单。指定 `seat_pids` 时应使用互异的有效编号，`critic_pid` 须独立于初稿席。

`act3` 不会自动附上本席第一幕初稿。主持端保留原件，按席次收集初稿，按 `packets` 的顺序收集修订稿。需要核查原稿时请确认交给对应席位。

`parameters` 仅为 `k`、`seed`、`approved`、`action`、`phase`、`include_receipt` 声明静态默认值。省略 `mode` 时，非空 `hosts` 触发点名。省略 `visibility` 时，点名显示姓名，正交模式隐名。显式提供 `material_max_chars` 或 `allow_sampling` 会请求材料注入明细。框架请保留这四个参数的省略状态。

完整探索时，审视和合稿要按席位交齐非空初稿，回传要附上完整审视稿。请按 `verdict_format` 让判定单独占末行并使用纯文本。收到 `invalid_verdict_format` 时先核对原意，再去除用于排版的反引号重试。若出现 `host_warnings`，请核对回传目标或明确说明本次缺少独立审视。

## 材料与配置

在 **设置 → 科学家群像探索** 中查看当前材料。内置库包含 165 张摘要卡和 65 份完整画像。去除不可指定卡片、合并重叠身份后，共有 182 位可指定人选。默认从完整画像中选择三个起草视角与一个独立审视视角。

- **算力建议** 选择后自动保存。实际资源安排由宿主决定。
- **更换卡库** 填写宿主上的目录或文件路径，按回车或点击“检查卡库”预览实际来源与数量。核对后点“应用此卡库”。“恢复内置”也需确认。遇到其他页面同时编辑时，先核对重新读取的配置。
- **仅提供摘要** 时，页面会指明仍使用内置完整画像。自带画像时将 `lenses/` 与 `build/` 并列，或放在卡库目录的上一级。请只使用可信来源的材料。若切换了卡库，请在新会话重新发起探索。
- **无在线检查的宿主** 可在插件目录运行 `node scripts/check-library.mjs "/path/to/library"` 进行只读检查，省略路径检查内置库。页面与此脚本最多核读 16 MiB 卡库文件。使用宿主配置时可设置 `cardsDir` 和 `exploreCompute`。

`material` 及抽样选项属于单次请求。

- `material` 只在默认探索方式的第一轮注入。默认原文上限为 16,000 个 JavaScript 字符单元。超过上限时返回 `material_too_large`。可提高 `material_max_chars`，例如 40,000，或显式设置 `allow_sampling: true`。抽样时最多选用 120 段。直传上限控制是否切到抽样，不是抽样输出的字数限额。单个不可拆分的片段超过直传上限时返回 `sample_unit_too_large`，可检查分隔符或提高上限。原文超过上限、允许抽样但 Step 0 无法切出可定位片段时返回 `material_unlanded`。未超过上限的原文直接注入，不因找不到片段而拒载。
- 指定上述任一材料选项后，查看 `injection` 可核对选取方式和注入量。抽样只返回已选片段与摘要。原文范围按 JavaScript UTF-16 单元计算，`injection.dropped` 是未注入的零基半开区间列表。行号与分隔符不占原文字符数。`landing_summary.counts` 和 `coverage` 描述分段结果，实际注入量见 `chars_included`、`joints_included`。原文模式可返回完整材料，使用前请核对宿主模型的上下文容量。
- `cardsDir` 留空时使用内置摘要。需要自定义时指定 `personas.json` 文件或包含 `build/personas.json` 的目录。指定的路径无效会返回错误。
- `exploreCompute` 默认 `adaptive`，也可选 `off` 或 `on`。返回的 `compute` 是给宿主的计算预算建议。深算档 L2 需要用户明确批准，执行环境和实际资源限制由宿主管理。

## 无宿主试用

下列命令只需要 Node.js。从本目录执行即可。

```sh
node scripts/explore.mjs "怎样判断一个实验异常来自仪器还是被测对象？"
node scripts/explore.mjs < request.json
```

第二条命令接收上面的 JSON 示例。命令输出不含 `session_token`。输入里带非空 `session_token` 会以退出码 2 失败。每次启动是新进程，沿用相同选人参数即可复现席位。跨进程查询补验席时还需传原审视稿 `act2_critique`。查看 [scripts/smoke.mjs](scripts/smoke.mjs) 可了解完整串联示例。

完整仓库中的 `SKILL.md` 和 `INTEGRATION.md` 另列主持步骤和接入契约，两份文档不在插件安装包内。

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
