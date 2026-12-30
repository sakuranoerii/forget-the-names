# 科研画像与源卡

[项目首页](../README.md) · [English](README.en.md) · [65 份画像](PROFILES.md) · [165 张源卡](SOURCES.md) · [按标识查卡](cards/00_索引.md) · [接入指南](../INTEGRATION.md)

要复核 FTN 1.1.0 为某席准备的初稿材料，先看这次调用的 `isolated_packets[i].prompt`。要追查一段话的出处，再用人物标识 `pid` 查画像和源卡。两份目录有 47 人重合，源卡可能只覆盖画像中的一段经历。

| 要查什么 | 从哪里读 | 用什么定位 |
| --- | --- | --- |
| 研究者怎样看问题 | [画像清单](../dsh-cognition-profile/lenses/manifest.json) → [五维画像](PROFILES.md#一份画像的五个方面) | `lenses[].pid` 对应 `lens_file`，路径相对 `dsh-cognition-profile/` |
| 史料、摘录与推演 | [源卡](SOURCES.md) · [全量索引](build/index.json) | `cards/<pid>.md` 的 `portrait_id` 标识人物，`id` 标识条目 |
| 运行时能选到哪些条目 | [运行摘要](../dsh-cognition-profile/dsh-cards/build/personas.json) | 按 `cards[].pid` 找卡，再用 `entries[].eid` 回查源卡的 `id` |
| 卡住或复核时还能试什么 | [辅助库](../dsh-cognition-profile/lenses/auxiliary_bank.json) | `banks[pid]`，由 `assist` 按席位调取 |

[史料与画像](#从一段史料到一份画像) · [证据字段](#怎样读一张卡) · [离线编译](#离线编译) · [选人和选条目](#运行时选人和选条目) · [复现实例](#核对实际提示)

## 从一段史料到一份画像

[拉姆齐源卡](cards/sci.ramsey.md#l6-研究经过)的 `L6.sci.ramsey.separated_fields` 记录了一次设计转折。可沿着三个问题检查一份画像的依据。

1. **当时难在哪里？** `basis` 指向克莱普纳的回忆。按卡中 `action` 的重述，拉姆齐想让原子在长磁场里多飞一会儿，却很难使整段磁场都均匀。他想起双星观测中遮住镜面中央的办法。光少了，镜面两端的间距却还在。
2. **怎样理解这次取舍？** `judgment` 记下项目的理解。只在两头激励，原子在中间飞行时仍会积累相位。于是可以把想保留的飞行时间和需要施加激励的时间分开考虑。
3. **换个问题会怎样试？** [画像](../dsh-cognition-profile/lenses/delabeled/sci.ramsey.md)最后一节提出，关掉第一段激励，第二段功率和探测器设置照旧，原来的细条纹还在吗？这是项目设想的检查。仅凭这段文字，不能说拉姆齐本人做过这个实验。

撰写画像时，项目把经历、判断和由此想到的检验写成[五节第一人称叙述](PROFILES.md#一份画像的五个方面)。引用本人原话须回查原著。要看模型怎样把画像用到新问题上，可对照[《看不见的卫星》里的第二稿](../examples/tides.md)。

## 怎样读一张卡

先看卡头的 `sources`、`materials_note` 和 `voice_mix`，了解材料来自谁、覆盖哪些时期、有哪些缺口。再看条目的 `trigger`、`action`、`judgment`，分清情境、做法和判断。源卡的 `layer` 用于组织条目，和画像的五节没有一一对应关系。

| 证据形式 | 条目数 | 复核方法 |
| --- | ---: | --- |
| 至少一段 `evidence[].quote` | 1,556 | 按 `file`、`lines` 和 `voice` 核对文本位置及叙述者，例见[沈括](cards/anc.shen-kuo.md) |
| 所有摘录只保留定位和 `quote_sha256` | 446 | 用原摘录字段的 UTF-8 字节核对校验值，无法从摘要还原引文 |
| 只有书目 `basis` | 132 | 103 条方法推演、29 条研究经过重述，按链接回查 `sources`，例见[香农](cards/sci.shannon.md) |

2,134 条记录共含 3,921 处证据，其中 2,902 处附摘录，1,019 处保留校验值。同一条可有多处证据。行号对应项目所据文本，书籍、访谈和档案全文未随包附送。源卡的 `tier` 描述资料情况。转载条件见[资料署名与许可](ATTRIBUTION.md)及原作。

## 离线编译

[解析器](../tools/cardparse.py)从源卡读取条目。[全量索引构建器](../tools/build_index.py)保存全部 2,134 条的索引。[摘要构建器](../tools/maint.py)的 `digest` 另从源卡生成 854 条运行摘要。两条流程都不生成五维画像。另有 [sculpt.py](../tools/sculpt.py) 可从已有档案抽句生成待核的卡片草稿。

- `_digest_card` 对有证据的条目按层依次选取，L4 最多 1 条、L2 最多 2 条、L3、L6、L1 各最多 1 条，总计最多 5 条。层内按 `_entry_score` 排序，得分为取舍词命中数 × 0.6 + 置信度 × 0.4，有引证再加 0.2。摘录与有效的摘录定位得到相同的引证加分。
- 有 `basis` 且无 `evidence` 的条目全部另加。因此拉姆齐的 7 条都在运行摘要里。摘要的 `text` 通常取判断，缺判断时取行动，`with_action: yes` 可将两者合写。
- 摘要会缩短长字段。若首份证据只有定位，`quote` 留空，即使后续证据有引文也不替补。核对引语时请看源卡的全部证据。

在源码根目录运行 `python3 -B tools/verify_assets.py` 可复核索引、摘要和画像文件的对应关系。它不检验历史解释是否成立。

## 运行时选人和选条目

[工具入口](../dsh-cognition-profile/lib/exploration.js)读取运行摘要和画像资产。[选取与渲染代码](../dsh-cognition-profile/lib/troupe.js)中的 `loadPool` 按 `pid` 合并 164 张可选卡和 65 份画像。内置库共 182 名正交候选人。

| `source_layer` | 人数 | 默认自动选取 | 该席提示中的研究材料 |
| --- | ---: | --- | --- |
| `hybrid` | 47 | 是 | 画像正文。选人时可用卡片特征，提示里不再追加卡片条目 |
| `lens_5d` | 18 | 是 | 画像正文。库内没有同名源卡 |
| `card` | 117 | 可手动指定 | 最多 4 个切入问题和 4 条所选摘要 |

**自动选人。** 默认 `orthogonal_with_quota` 选 3 席。第一席按题面 `brief` 与候选特征的匹配程度选取。后续席以和已选席位的平均距离为主（78%），兼顾题面匹配（22%）。距离考虑研究动作分布、失效条件词、地域和领域。至少两席且人选足够时，兼顾 `cn` 和 `west`。程序结合 `seed` 在高分候选中抽取。审视者另选，必要时补验再选未出场者。内置库默认均从 65 份画像中选。选取依据是题面，附加的 `material` 不参与这些打分。

**指定人选。** 非空 `seat_pids` 给出整组起草席及顺序，允许 1 至 8 个不同标识。`critic_pid` 必须与起草席不同。若只想点名介绍，`mode: "address"` 可在 `hosts` 传源卡标识，使用姓名和摘要。维格纳（`sci.wigner`）仅可这样指定为介绍人，已排除在正交池外。点名模式不支持独立审视、修订或辅助调用。

**选条目。** 有完整画像时，`renderSeatContext` 去掉文件标题和使用准则，保留语调与五节正文。仅有源卡时，`selectEntries` 在该卡的运行摘要中优先取一条 L2 做法，再从 L4 或带有 `kills`、`fails_when` 的记录中取一条，然后去重补足。排序先看题面词命中数，同分时优先保留正文含行动的 L6 经历，再用种子排序。默认 `hidden` 不附资料摘录，`labeled` 或 `named` 可附非空摘录。隐去姓名仍可能通过经历识别人选。

**按需辅助。** 每份内置画像另有两条探索建议和一条复查建议，共 130 + 65 条。按 `slot` 调用 `assist`，`phase` 分别为 `bottleneck`、`review`。这些建议不自动写入初稿提示。仅有源卡的席位返回 `available: false`。

## 核对实际提示

从源码根目录用 Node.js 22+ 把以下 JSON 传给 `node dsh-cognition-profile/scripts/explore.mjs` 的标准输入。只生成提示，无需模型密钥。

```json
{
  "action": "render",
  "brief": "如何区分信号和仪器误差？",
  "seat_pids": ["sci.ramsey", "sci.bell-burnell", "sci.bohr"],
  "include_receipt": true
}
```

核对 `receipt.seats[].source_layer` 依次为 `hybrid`、`lens_5d`、`card`。前两份提示含画像，第三份含卡片条目。去掉 `seat_pids` 可试自动选人。回执包含身份信息，只留给主持端。每位作者只接收自己的 `isolated_packets[i].prompt`。实际调用和会话隔离见[主持说明](../SKILL.md)。
