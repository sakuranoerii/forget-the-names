# 怎样评估一次科研探索 · Evaluation

[中文首页](../README.md) · [English guide](#evaluation-guide) · [论文配套材料](../paper/README.md)

**讨论结束后，你想接着做什么？** 也许一份初稿让你留意到原先当作背景扣掉的信号，也许一个反例让你放弃了本来打算做的实验。回到原题，看看这条线索是怎样出现的，哪些理由经得起检验。

## 从一个想法读起

在[《看不见的卫星》](../examples/tides.md)中，一份初稿想用一个接近零的量检验圆轨道的猜想。审视者追问，偏离零的部分能否用来测量轨道周期？修订稿给出了提取引潮强度变化的办法。要把变化归因于轨道，研究者还得排除测站随行星自转带来的影响。这关系到下一次观测该怎样设计。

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
python3 eval/run_eval_gate.py --mode release > .ftn-runs/eval/packet.json
```

`packet.json` 仅供组织者使用。其中 `protocolVersion` 的 1.3.1 是评测协议编号，与软件版本独立。每题只取 `problems` 中的 `prompt` 作为题面。分组对照表 `blindMapping`、参考思路及脚本均不发给答题者或评委。题目附带的思路只给出可能的切入点。若作答者指出题设不充分、某个要求无法同时满足，或给出了不同的判据，请根据证据评价推理。核查量纲和数量级时，先分清测量的量、采用的近似和参数的定义。

| 组别 | 模型收到的任务 |
|---|---|
| `Direct` | 直接回答题目 |
| `Native_Collab` | 无画像协作，独立起草、交叉审视、按需修订或补验、合稿 |
| `Portrait_Collab` | 沿用相同的协作流程，在对应环节加入去名画像 |

日常研究可以沿用已有讨论。做对照时，用同一模型分组运行，隔离会话、文件、共享记忆与检索范围。直接作答组和无画像协作组都不能接触画像或研究记忆，各组都不能看到其他组的成果。默认[演示脚本](../examples/README.md)会加入画像，公开接口不支持用 `lens_density: "none"` 关闭画像。请为无画像组另备提示，保留相同的任务要求，并核对各组实际收到的消息和附件。

两支协作组内，初稿写完前互不可见，之后审视者才读本组各稿。事先约定修订时是否返回原会话、换会话时是否附本席原稿，两组保持一致。要研究上下文的影响，请单独改变这一项。保存实际提示、各阶段答稿、模型设置和总调用成本。即使终稿等长，生成它们的总预算也可能不同。

### 匿名评阅与计分

1. 按 `wordCountWindow` 核对终稿篇幅，再依各题的 `blindMapping` 将三份终稿标为 A、B、C。向四位评委分别提供题面、匿名终稿和 `rubric`。评委独立评阅，不看彼此的判断。
2. `Judge_N1`、`Judge_N2` 不读画像。`Judge_P1`、`Judge_P2` 各自另读 `judgePools` 指定的画像。简称对应 `dsh-cognition-profile/lenses/delabeled/sci.<简称>.md`，只发正文，不发文件名。
3. 每份答稿按 D1 至 D4 顺序记分，每项 1 至 4 分，步长 0.5。用 `single` 标出最佳方案，另选一份最有价值的补充记作 `second`。收齐评分再揭盲。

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
python3 - <<'PY'
import json
from pathlib import Path
from eval.taste_bench import score_dual_pool_judgments

root = Path(".ftn-runs/eval")
packet = json.loads((root / "packet.json").read_text(encoding="utf-8"))
scores = json.loads((root / "scores.json").read_text(encoding="utf-8"))
print(json.dumps(score_dual_pool_judgments(packet["blindMapping"], scores), indent=2))
PY
```

先回看分歧最大的答稿，核对推导和证据。计分器用 `portraitPool` 的均分计算画像差值（带画像协作减无画像协作）和协作差值（无画像协作减直接作答）。请对照 `nativePool` 查看另一组评委的判断。六题分差无法说明画像在其他问题上的作用。

### 检查工具

CI 另需 Node.js 22 或更高版本和插件依赖。它检查题目结构、画像匹配和模拟评分，并运行插件测试及模拟宿主冒烟测试。

```sh
npm --prefix dsh-cognition-profile install --ignore-scripts --no-audit --no-fund
python3 eval/run_eval_gate.py --mode ci
```

## Evaluation guide

[Project home](../README.en.md) · [中文首页](../README.md) · [Paper materials](../paper/README.en.md)

**What would you do next after reading the discussion?** A draft might draw your attention to a signal you had subtracted as background. A counterexample might persuade you to drop an experiment you were planning. Go back to the original question and trace the suggestion far enough to check the reasoning.

### Follow one idea

In [The unseen moon](../examples/tides.en.md), a draft proposed testing a circular orbit by looking for a quantity close to zero. The reviewer wondered whether departures from zero might reveal the orbital period. A revision showed how to recover changes in tidal strength. Before attributing those changes to the orbit, a researcher would still have to account for the station moving as the planet rotates. That condition matters for the design of the next observation.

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
python3 eval/run_eval_gate.py --mode release > .ftn-runs/eval/packet.json
```

Keep `packet.json` with the organizer. The `protocolVersion` value 1.3.1 identifies the evaluation protocol independently of the software version. Take only the `prompt` field of each entry in `problems` as the question. Withhold the assignment key (`blindMapping`), the question writers’ notes and the scripts from respondents and judges. The notes suggest possible starting points. A response can challenge a premise, show that a requested distinction is impossible or propose a different test. Judge the evidence for the argument. Check which quantity, assumptions and parameter definitions underlie each estimate.

| Condition | Task |
|---|---|
| `Direct` | Answer the question directly |
| `Native_Collab` | Draft separately, review together, revise or check independently if requested, and synthesize without profiles |
| `Portrait_Collab` | Use the same workflow with profiles supplied at the corresponding stages |

For ordinary research you may want to continue an earlier discussion. For a comparison, use the same model across conditions and isolate sessions, files, shared memory and retrieval. Keep profiles and research memories out of the direct and profile-free conditions. No group should see another group’s work. The [demo](../examples/README.en.md) supplies profiles, and the public API does not support `lens_density: "none"` to turn them off. Prepare the profile-free prompts separately, keeping the other instructions as close as possible. Check the messages and attachments each session actually receives.

Within each team, keep drafts separate until the reviewer reads them together. Decide in advance whether a revision reuses the original session and whether a fresh session receives the author’s earlier draft. Apply the same policy to both teams. To study context itself, vary it separately. Save the prompts, responses at each stage, model settings and total inference costs. Matching final lengths can still leave large differences in total budget.

#### Blind review and scoring

1. Check final lengths against `wordCountWindow` and label the answers A, B and C according to each question’s `blindMapping`. Give four independent judges the question, anonymous final answers and `rubric`. Judges should not see one another’s assessments.
2. Give no profiles to `Judge_N1` or `Judge_N2`. For `Judge_P1` and `Judge_P2`, supply the profiles assigned to each in `judgePools`. Each slug identifies `dsh-cognition-profile/lenses/delabeled/sci.<slug>.md`. Send only the text and withhold the filename.
3. List the D1–D4 scores in order for each answer, from 1 to 4 in half-point increments. Choose the strongest proposal as `single` and a different answer with the most useful complementary idea as `second`. Collect all scores before revealing assignments.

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
python3 - <<'PY'
import json
from pathlib import Path
from eval.taste_bench import score_dual_pool_judgments

root = Path(".ftn-runs/eval")
packet = json.loads((root / "packet.json").read_text(encoding="utf-8"))
scores = json.loads((root / "scores.json").read_text(encoding="utf-8"))
print(json.dumps(score_dual_pool_judgments(packet["blindMapping"], scores), indent=2))
PY
```

Read the answers that divided the judges and check the arguments and evidence. The scorer uses the `portraitPool` means for both differences. Profile gain compares collaboration with and without profiles. Collaboration gain compares profile-free collaboration with direct answers. Check `nativePool` for disagreement. Six questions cannot establish how the profiles will perform elsewhere.

#### Check the tools

CI also requires Node.js 22 or later and plugin dependencies. It checks question structure, profile matching and scoring on synthetic data, then runs the plugin tests and a smoke test with a simulated host.

```sh
npm --prefix dsh-cognition-profile install --ignore-scripts --no-audit --no-fund
python3 eval/run_eval_gate.py --mode ci
```
