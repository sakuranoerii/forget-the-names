# 复查一轮讨论，或用自己的问题开始

[项目首页](../README.md) · [English](README.en.md) · [智能体资料索引](../docs/agent-index.md) · [文件索引 JSON](../eval/evidence.json)

| 想做什么 | 从哪里开始 |
| --- | --- |
| 查某句话最早出现在哪一稿 | [潮汐原题和六份中文答稿](tides-record.md)按顺序收录三份初稿、独立审视、第二稿的修订和综合稿。 |
| 核对每个阶段会发出什么提示 | [在本地重建提示](#重建潮汐案例的提示)。只用现有答稿，不调用模型。 |
| 读整理后的推导 | [潮汐](tides.md)明确了如何理解行星中心的引潮场。[圆环](ring.md)还介绍了另一次综合提出的密拍方案，未附逐轮原稿。 |
| 接入宿主或开始一次新讨论 | [宿主自检](host-check.mjs)使用模拟答稿。[手动示例](#1-选择一个问题)由你提供模型回答。 |

## 重建潮汐案例的提示

在源码根目录使用 Bash 和 Node.js 22 或更高版本。下面的命令按[文件索引](../eval/evidence.json)从原文中提取六份答稿，用[示例脚本](explore.mjs)内置的原题和选人种子 `42` 逐轮重建提示，最后打印本次新建的目录。

```sh
node --input-type=module <<'JS'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'

const read = path => readFileSync(path, 'utf8')
const { tides } = JSON.parse(read('eval/evidence.json'))
const record = read(tides.path).replaceAll('\r\n', '\n')
const replies = [...record.matchAll(/<summary>(.*?)<\/summary>\n([\s\S]*?)<\/details>/g)]
assert.deepEqual(replies.map(r => r[1]), tides.replies.map(r => r.summary))
const run = (...args) => execFileSync(process.execPath, ['examples/explore.mjs', ...args], { encoding: 'utf8' })
const dir = run().split(/\r?\n/)[0]
assert.equal(read(join(dir, 'question.txt')), record.match(/^> (.+)$/m)[1])
for (const [i, { name }] of tides.replies.entries()) {
  const path = join(dir, name + '.reply.md')
  assert.equal(read(path), '')
  writeFileSync(path, replies[i][2].trim())
  if (i >= 2) run('--resume', basename(dir))
}
console.log(dir)
JS
```

目录中应有 `question.txt` 和六对文件。**`.reply.md` 来自公开原文，`.prompt.md` 由当前版本生成。** 公开记录没有保存当时发出的全部提示、模型标识、采样参数和完整会话历史。原作者在原会话中修订第二稿，重建出的 `revision-2.prompt.md` 本身没有那段历史。索引中的画像编号仅用于核查本次重建，请勿一并发给各席。

可以先对读 `draft-2.reply.md` 和 `review.reply.md` 的末行，看看为什么只生成了 `revision-2.prompt.md`。再比较 `revision-2.reply.md` 与 `synthesis.reply.md`，找找推导还依赖哪些条件。[算例核查](../paper/README.md)解释了单站读数可能怎样误导这项判断。

## 用聊天窗口开始新讨论

准备好 **Node.js 22 或更高版本**、一个能读中文的 AI 模型和一个文本编辑器。可以全程使用同一模型。

脚本只在本地读写文件。你把 `.prompt.md` 的全文交给模型，把完整回答存入同名的 `.reply.md`。通常需要五次模型回复，分别是三份初稿、一次审视和一次定稿。每多一份修订或独立核查，就多一次回复。

本例让三份初稿分别写成，修订时回到各自的原会话。你可以把已有的观测、推导和失败的尝试写进题面。若想先听到几种独立的判断，请留意共享记忆、历史引用或工作区会不会让后写的人提前读到其他初稿。只有一个窗口也可以分开写，但后面的回答可能受前文影响。做[对照评测](../eval/README.md)时，请按实验方案隔离各组。

## 1. 选择一个问题

在源码根目录打开终端。下面两种方式任选一种，每次启动都会新建一个工作目录。

**使用内置的《看不见的卫星》**

```sh
node examples/explore.mjs
```

**试试圆环问题或自己的问题**

要试圆环案例，可以只复制[开头的题面](ring.md)到 `question.txt`，按下文的多行方式运行。若想看看模型自己会注意到什么，先不要把后面的推导一并发给它。

一句话的问题可以直接传给脚本。

```sh
node examples/explore.mjs "把这段话换成你的问题，保留两边的引号"
```

如果题目有多行或带有 `$`、引号等符号，可以先写入根目录的 UTF-8 文件 `question.txt`，再用下面的 Bash 命令代替上面的启动命令。题面仍作为一个参数传入，终端会去掉末尾的换行。

```sh
node examples/explore.mjs "$(cat question.txt)"
```

终端会打印本轮目录的完整路径，例如 `.ftn-runs/run-Ab12Cd/`。它可能是隐藏目录。打开后，`question.txt` 里是这次的原题。

示例脚本固定使用选人种子 `42`。想重建相同的起草提示，请原样复用本轮的 `question.txt`，因为改动标点也可能改变人选。直接调用核心接口时，`seed` 默认为 `0`。如果想用同一组视角比较两种问法，可以按[接入指南](../INTEGRATION.md)用 `seat_pids` 和 `critic_pid` 指定起草者和审视者。固定人选并不能固定模型的回答。

## 2. 收齐三份初稿

1. 打开 `draft-1.prompt.md`。把全文发给一个新会话，将完整回答以 UTF-8 纯文本存入 `draft-1.reply.md`。
2. 分别另开两个会话，依次处理 `draft-2` 和 `draft-3` 的文件。每个会话只看自己的提示。记下会话编号，后面可能还要回来。
3. 保存三份答稿后，复制终端给出的续跑命令。以下目录名仅作示意，请使用你的实际目录名。

```sh
node examples/explore.mjs --resume run-Ab12Cd
```

**以后每收齐一轮答稿，就在源码根目录重跑同一条续跑命令。** 如果终端仍然列出上一步的文件，请检查对应的 `.reply.md` 是否已保存且含有正文。

## 3. 审视、修订和定稿

将 `review.prompt.md` 发给一个新会话。里面已经包含三份初稿。把完整回答存入 `review.reply.md`，续跑前核对末尾的判定。比如审视者只希望第二稿的作者复核一步推导，最后一行可以这样写。

```text
CHALK_RETURN_REQUIRED | 回传目标: 思维视角 2 | 结构依据: 需要核对固定背景在作差后是否真的抵消。
```

若直接合稿，判定为 `CONVERGED_AT_N_PLUS_1`，若需独立补验，判定为 `CLOSURE_SWAP_REQUIRED`。请按本轮审视意见保留实际判定、目标和理由。判定单独占最后一行，用纯文本，不加反引号。要求原作者修订时请写明编号，三份都要修订可写 `回传目标: 全部`。续跑后按终端列出的文件处理。

| 看到的文件 | 交给哪个会话 |
| --- | --- |
| `revision-1.prompt.md` 至 `revision-3.prompt.md` 中的一份或几份 | 回到相应编号的初稿会话。只处理实际生成的文件。 |
| `revision-4.prompt.md` | 另开会话独立核查某一步推理或计算。 |
| `synthesis.prompt.md` | 另开会话完成综合回答。审视后也可能直接到这一步。 |

如果脚本读不出判定，或要求原作者修订却没有指定目标，续跑会暂停。请让审视者按原意补正最后一行，保存后再次续跑。若已经生成了与审视意见不符的后续文件，请保留原目录，用同一题面另开一轮，逐份核对提示后再放回对应的初稿和修正过的审视稿。

**修订时保留什么？** 续跑命令只读取本地文件，无法恢复模型的对话历史。修订提示包含审视意见，未附上初稿。要核对原先某一步推导，如果原会话已不可用或历史被截断，请另开会话并附上该席原稿及必要材料。若想看同一视角能否从头重推，也可以只发修订提示。这样得到的回答无法核实原稿究竟写了什么。

定稿提示会保留审视者给出的理由，并注明每份修订来自哪一稿的作者或独立核查者。将最后的回答存入 `synthesis.reply.md` 并再续跑一次。看到“定稿已保存”即完成。你可以从定稿里挑出最值得跟进的一步，回到初稿和审视意见中核对它的依据。

## 保留记录

每一轮的题面、提示和答稿都保存在本机。若要留下可复查的研究记录，请另记软件版本、模型与设置、工具权限、附件、是否沿用会话，以及发出前对消息做的改动。无法核实的项目标为未知。对已有提示或已经进入下一步的答稿做改动，可能使后面的文件失去对应关系。遇到“已有提示与当前输入不一致”时，请保留原目录，重新开始一轮。

Git 默认忽略 `.ftn-runs/`。手动打包时请单独排除它，使用外部模型前也请确认可以分享的内容。要自动组织这些步骤，可以查看[主持说明](../SKILL.md)或[接入指南](../INTEGRATION.md)。
