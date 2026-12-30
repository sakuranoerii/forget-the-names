# 怎样评估一次科研探索 · Evaluation

[中文首页](../README.md) · [English guide](#evaluation-guide) · [文件索引 JSON](evidence.json) · [智能体资料索引](../docs/agent-index.md)

核对已有记录时，从[六份原始答稿](../examples/tides-record.md)或[五项研究的编码表](../paper/README.md#按研究取表)开始。要了解提示怎样组成，可以[离线重建潮汐案例](../examples/README.md#重建潮汐案例的提示)。下文的[六题盲评](#可选的六题盲评)用于另开研究。

**讨论结束后，你想接着做什么？** 也许一份初稿让你留意到原先当作背景扣掉的信号，也许一个反例让你放弃了本来打算做的实验。回到原题，看看这条线索是怎样出现的，哪些理由经得起检验。

## 从一个想法读起

读[《看不见的卫星》的六份答稿](../examples/tides-record.md)时，可以分别找出谁提出了计时的办法，谁让它在固定背景未知时仍然可用。审视者想到用引潮强度的起伏测量轨道周期。第二稿作者在修订时才发现，原先用来检验圆轨道的那个特征值可以给出强度的变化。[整理稿](../examples/tides.md)还说明了为什么要把观测折算到行星中心。漏掉这个条件，测站随行星自转造成的起伏也可能被当成轨道偏心的证据。

只需记下对研究有用的部分，无须逐项打分。

| 回看讨论 | 可以记下什么 |
|---|---|
| 原来的打算 | 开始前准备做什么？哪条观察或假设当时没有引起注意？ |
| 新的判断 | 哪一稿最先提出了值得追究的问题？另一稿补上了哪一步，或提出了什么反例？ |
| 检验与修正 | 什么结果能区分几种解释？证据改变后，原来的判断还有哪部分成立？ |
| 接下来 | 准备重算、改测或放弃什么？实际做过之后，再记下结果，包括没帮上忙或被带偏的情况。 |

若想追踪一个想法，读终稿前先写下它的关键做法和成立条件，再找它在审视、修订和终稿中的去向。保留了话题却漏掉判据，和明确给出理由将想法搁置，值得分开记录。还可以读读[圆环上的观测问题](../examples/ring.md)，看看换一种采样方式能查明什么。

## 可选的六题盲评

这里提供六道中文题，供你**另行组织对照实验**。[论文配套材料](../paper/README.md)介绍论文中已有研究的设计与结果。运行下面的命令不会调用模型，也不会重现实验答稿或生成论文中的成绩。

### 准备与分组

从仓库根目录运行，使用 Bash 和 Python 3 标准库。

```sh
mkdir -p .ftn-runs/eval
python3 -B eval/run_eval_gate.py --mode release > .ftn-runs/eval/packet.json
```

[生成脚本](run_eval_gate.py)调用[题库与计分器](taste_bench.py)。`packet.json` 仅供组织者使用。默认的匿名次序固定且在源码中公开，重复生成不会重新洗牌。请让评委与答题者都无法检索题包、脚本和文件索引。题包内的 `protocolVersion` 值 1.3.1 是评测协议编号，与软件版本独立。

每题只取 `problems` 中的 `prompt` 作为题面。分组对照表 `blindMapping`、参考思路及脚本均不发给答题者或评委。题目附带的思路只给出可能的切入点。若作答者指出题设不充分、某个要求无法同时满足，或给出了不同的判据，请根据证据评价推理。核查量纲和数量级时，先分清测量的量、采用的近似和参数的定义。

| 组别 | 模型收到的任务 |
|---|---|
| `Direct` | 直接回答题目 |
| `Native_Collab` | 无画像协作，独立起草、交叉审视、按需修订或补验、合稿 |
| `Portrait_Collab` | 沿用相同的协作流程，在对应环节加入去名画像 |

日常研究可以沿用已有讨论。做对照时，用同一模型分组运行，隔离会话、文件、共享记忆与检索范围。直接作答组和无画像协作组都不能接触画像或研究记忆，各组都不能看到其他组的成果。默认[演示脚本](../examples/README.md)会加入画像，公开接口不支持用 `lens_density: "none"` 关闭画像。请为无画像组另备提示，保留相同的任务要求，并核对各组实际收到的消息和附件。

两支协作组内，初稿写完前互不可见，之后审视者才读本组各稿。事先约定修订时是否返回原会话、换会话时是否附本席原稿，两组保持一致。要研究上下文的影响，请单独改变这一项。按题号和组别保存实际提示、各阶段答稿、附件、模型标识与版本、采样设置和总调用成本。无法核实的设置写作未知。若上下文隔离失败，请标明受影响的记录，单独报告。即使终稿等长，生成它们的总预算也可能不同。

### 匿名评阅与计分

1. `wordCountWindow` 为 750 至 950。脚本未指定计数单位，也不检查篇幅。请预先约定中文、公式和标点怎么计数，三组一致。核对篇幅后，再依各题的 `blindMapping` 将三份终稿标为 A、B、C。向四位评委分别提供题面、匿名终稿和 `rubric`。评委独立评阅，不看彼此的判断。
2. `Judge_N1`、`Judge_N2` 不读画像和研究记忆。`Judge_P1`、`Judge_P2` 各自另读 `judgePools` 指定的画像。简称对应 `dsh-cognition-profile/lenses/delabeled/sci.<简称>.md`，只发正文，不发文件名。
3. 每份答稿按 D1 至 D4（基本原理、区分性检验、定量算例、新问题与失效边界）顺序记分，每项 1 至 4 分，步长 0.5。用 `single` 标出最佳方案，另选一份最有价值的补充记作 `second`。收齐评分再揭盲。

若要检查匿名是否有效，可在完成评分后另记 `Guess_Source`，请评委猜测答稿来源。这项观察不参与计分。

将结果存为 `.ftn-runs/eval/scores.json`。下例仅展示一位评委的一题。计分器要求四位评委覆盖全部六题，并校验分值及两项提名。

```json
{
  "Judge_N1": {
    "Q1": {
      "A": [3, 3, 2.5, 3], "B": [3, 4, 3, 4], "C": [4, 3, 3, 3],
      "single": "B", "second": "C"
    }
  }
}
```

```sh
python3 -B - <<'PY'
import json
from pathlib import Path
from eval.taste_bench import score_dual_pool_judgments

root = Path(".ftn-runs/eval")
packet = json.loads((root / "packet.json").read_text(encoding="utf-8"))
scores = json.loads((root / "scores.json").read_text(encoding="utf-8"))
print(json.dumps(score_dual_pool_judgments(packet["blindMapping"], scores), indent=2))
PY
```

先回看分歧最大的答稿，核对推导和证据。每个实验组的六份终稿由两个评委池各评 12 次，合计 24 次。输出中的 `D`、`C`、`P` 分别指直接回答、无画像协作和带画像协作，与完整组名共用同一份统计。匿名答卷 C 的来源要按题查表。

| 输出字段 | 读法 |
| --- | --- |
| `nativePool`、`portraitPool`、`allJudges` | 分别为无画像评委、带画像评委和全部评委。每份总分 4 至 16，`meanTotal` 为均值，提名另计。 |
| `shannonGibsonMetrics.deltaPortraitNetGain` | 只用带画像评委的均分，带画像协作减无画像协作。 |
| `shannonGibsonMetrics.deltaCollabTopologyGain` | 同一评委池中，无画像协作减直接回答。 |
| `shannonGibsonMetrics.perQuestionHaloIndex` | 同一题、同一组的无画像评委均分减带画像评委均分。只能描述评委分歧，无法确定原因。 |

六题分差无法说明画像在其他问题上的作用。

### 检查工具

CI 另需 Node.js 22 或更高版本和插件依赖。它检查题目结构、画像匹配和模拟评分，并运行插件测试及模拟宿主冒烟测试。

```sh
npm --prefix dsh-cognition-profile install --ignore-scripts --no-audit --no-fund
python3 -B eval/run_eval_gate.py --mode ci
```

## Evaluation guide

[Project home](../README.en.md) · [中文首页](../README.md) · [Evidence index (JSON)](evidence.json) · [Agent reference](../docs/agent-index.md)

For existing evidence, start with the [six original replies](../examples/tides-record.md) or the [coded tables from five studies](../paper/README.en.md#find-the-source-tables). To inspect how prompts are assembled, [replay the tide discussion offline](../examples/README.en.md#replay-the-tide-discussion). The [six-question protocol](#optional-blinded-comparison-on-six-questions) below is for a new study.

**What would you do next after reading the discussion?** A draft might draw your attention to a signal you had subtracted as background. A counterexample might persuade you to drop an experiment you were planning. Go back to the original question and trace the suggestion far enough to check the reasoning.

### Follow one idea

In the [six replies behind The unseen moon](../examples/tides-record.md), who proposed a clock, and who showed how to read it against an unknown fixed background? The reviewer proposed timing the orbit from variations in tidal strength. In the revision, the author of Draft 2 showed that the eigenvalue originally used to test for a circular orbit could reveal those variations. The [edited account](../examples/tides.en.md) explains why the measurements must be referred to the planet’s center. Otherwise, motion of the station as the planet rotates can mimic orbital eccentricity.

A short note may be all you need. Use whichever prompts fit your investigation. There is no need to score them.

| Point in the discussion | What to record |
|---|---|
| Starting point | What were you planning to do? Which observation or assumption escaped your attention? |
| New judgment | Which draft first raised a question worth pursuing? Did another contributor supply a missing step or a counterexample? |
| Test and revision | What observation would distinguish the explanations? Which part of the original argument held up when the evidence changed? |
| Next step | What would you recalculate, measure differently or drop? Record what actually happened later, including anything unhelpful or misleading. |

To track a proposal, write down the key operation and the conditions it needs before reading the final answer. Follow it through review, any revision and the final text. Distinguish a discussion that retains the topic but omits the decisive test from one that gives a reason to set the proposal aside. For another example, consider how a change in sampling could help with [motion on a ring](../examples/ring.en.md).

### Optional blinded comparison on six questions

These six Chinese-language questions are for **a new comparison**. The [paper materials](../paper/README.en.md) describe the studies behind the paper. The commands below make no model calls and cannot regenerate those studies’ answers or scores.

#### Prepare the packet and run the three conditions

Run the following from the repository root using Bash and the Python 3 standard library.

```sh
mkdir -p .ftn-runs/eval
python3 -B eval/run_eval_gate.py --mode release > .ftn-runs/eval/packet.json
```

The [generator](run_eval_gate.py) calls the [question and scoring module](taste_bench.py). Keep `packet.json` with the organizer. The default assignment is fixed and visible in the source. Regenerating the packet repeats it. Keep the packet, scripts and evidence index outside the search scope of all judges and participants. The `protocolVersion` value 1.3.1 identifies the evaluation protocol independently of the software version.

Take only the `prompt` field of each entry in `problems` as the question. Withhold the assignment key (`blindMapping`), the question writers’ notes and the scripts from respondents and judges. The notes suggest possible starting points. A response can challenge a premise, show that a requested distinction is impossible or propose a different test. Judge the evidence for the argument. Check which quantity, assumptions and parameter definitions underlie each estimate.

| Condition | Task |
|---|---|
| `Direct` | Answer the question directly |
| `Native_Collab` | Draft separately, review together, revise or check independently if requested, and synthesize without profiles |
| `Portrait_Collab` | Use the same workflow with profiles supplied at the corresponding stages |

For ordinary research you may want to continue an earlier discussion. For a comparison, use the same model across conditions and isolate sessions, files, shared memory and retrieval. Keep profiles and research memories out of the direct and profile-free conditions. No group should see another group’s work. The [demo](../examples/README.en.md) supplies profiles, and the public API does not support `lens_density: "none"` to turn them off. Prepare the profile-free prompts separately, keeping the other instructions as close as possible. Check the messages and attachments each session actually receives.

Within each team, keep drafts separate until the reviewer reads them together. Decide in advance whether a revision reuses the original session and whether a fresh session receives the author’s earlier draft. Apply the same policy to both teams. To study context itself, vary it separately. For each question and condition, save the actual prompts, replies, attachments, model ID and version, sampling settings and total inference cost. Mark unverified settings as unknown. Flag and report any runs with context leakage separately. Matching final lengths can still leave large differences in total budget.

#### Blind review and scoring

1. `wordCountWindow` is 750–950. The scripts leave the unit unspecified and do not check lengths. Agree on how to count Chinese text, formulas and punctuation before starting. Apply the same rule to all three groups and label the answers A, B and C according to each question’s `blindMapping`. Give four independent judges the question, anonymous final answers and `rubric`. Judges should not see one another’s assessments.
2. Keep profiles and research memories out of the contexts of `Judge_N1` and `Judge_N2`. For `Judge_P1` and `Judge_P2`, supply the profiles assigned to each in `judgePools`. Each slug identifies `dsh-cognition-profile/lenses/delabeled/sci.<slug>.md`. Send only the text and withhold the filename.
3. Score each answer in D1–D4 order (first principles, discriminating test, quantitative example, further questions and limits), from 1 to 4 in half-point increments. Choose the strongest proposal as `single` and a different answer with the most useful complementary idea as `second`. Collect all scores before revealing assignments.

To check whether masking worked, you can ask judges to guess the source of each answer after scoring. Record `Guess_Source` separately. The scorer does not use it.

Save the scores in `.ftn-runs/eval/scores.json`. This example shows one judge and one question. The scorer requires all four judges to cover all six questions and validates the scores and nominations.

```json
{
  "Judge_N1": {
    "Q1": {
      "A": [3, 3, 2.5, 3], "B": [3, 4, 3, 4], "C": [4, 3, 3, 3],
      "single": "B", "second": "C"
    }
  }
}
```

```sh
python3 -B - <<'PY'
import json
from pathlib import Path
from eval.taste_bench import score_dual_pool_judgments

root = Path(".ftn-runs/eval")
packet = json.loads((root / "packet.json").read_text(encoding="utf-8"))
scores = json.loads((root / "scores.json").read_text(encoding="utf-8"))
print(json.dumps(score_dual_pool_judgments(packet["blindMapping"], scores), indent=2))
PY
```

Read the answers that divided the judges and check the evidence. Each condition receives 12 readings per judge pool across six questions and 24 overall. The output keys `D`, `C` and `P` refer to direct answers, profile-free collaboration and profiled collaboration respectively. The full condition names repeat these same results. Use the assignment key to decode an anonymous answer labeled C on a given question.

| Output field | Interpretation |
| --- | --- |
| `nativePool`, `portraitPool`, `allJudges` | Judges without profiles, judges with profiles, and all four judges. `meanTotal` averages totals on a 4–16 scale. Nominations are counted separately. |
| `shannonGibsonMetrics.deltaPortraitNetGain` | Using only the profiled judges’ means, profiled collaboration minus profile-free collaboration. |
| `shannonGibsonMetrics.deltaCollabTopologyGain` | In the same pool, profile-free collaboration minus direct answers. |
| `shannonGibsonMetrics.perQuestionHaloIndex` | For each question and condition, the mean from judges without profiles minus the mean from those with profiles. This describes disagreement without identifying its cause. |

Six questions cannot establish how the profiles will perform elsewhere.

#### Check the tools

CI also requires Node.js 22 or later and plugin dependencies. It checks question structure, profile matching and scoring on synthetic data, then runs the plugin tests and a smoke test with a simulated host.

```sh
npm --prefix dsh-cognition-profile install --ignore-scripts --no-audit --no-fund
python3 -B eval/run_eval_gate.py --mode ci
```
