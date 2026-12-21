---
name: forget-the-names
description: Use scientific research experiences to explore open questions, develop competing explanations, revisit assumptions and synthesize independent lines of reasoning. 适用于科研群像探索、寻找新问题、理论推演和实验构想。
---

# Forget the Names, Keep the Mind · v1.0.0

用户明确要求群像探索时使用完整流程。一般事实或一步可解的计算直接回答。局部科研取舍可以只展开最有价值的切入点。

## 进入问题

使用 `cognition_spark`。将原问题直接放入 `brief`，保持用户措辞。另有原稿、数据或笔记时，通过 `material` 提供给第一轮。后续若需查证，另附获准使用的原件。默认使用 `orthogonal_with_quota` 和 `visibility: "hidden"`。

没有注册工具但可执行本地命令时，在本文件所在目录将同样的参数写入 UTF-8 JSON 文件，运行 `node dsh-cognition-profile/scripts/explore.mjs < request.json`。每次调用保持题面、种子和选人参数一致。若无法调用工具或本地代码，应说明本次实际使用了哪些材料。

## 主持探索

1. 用 `action: "render"` 取得 `isolated_packets`。优先将每份 `prompt` 分给独立上下文，只提供该视角自己的材料。若只有一个上下文，分开起草各稿并注明实际运行条件。让经历影响切入问题的方式，保留每一稿独有的判断。
2. 用 `action: "act2"`，按席位顺序把初稿放入 `act1_outputs`。让独立视角根据返回的提示审视原题与各份初稿，保留它给出的判定。
3. 若需要修正，用 `action: "act3"`，将审视全文放入 `act2_critique`。判定或回传对象不明时先核对末行。按 `packets` 派发，核对旧稿时回原会话或附上本席初稿，独立补验另开会话。显式指定原作者时，`target_slots` 从 1 开始。已经收束时可跳过此步。
4. 用 `action: "synthesize"` 提供 `act1_outputs`、`act2_critique` 及按 `packets` 顺序收齐的 `act3_outputs`（如有）。通过命令行指定过 `target_slots` 时一并传回。按返回的 `prompt` 完成科学回答，保留影响判断的推导、事实和适用条件。

在同一个 DSH 插件进程中，后续各步沿用原始 `brief` 和第一步返回的 `session_token`。需要另一个突破口或回看初稿时，可用 `action: "assist"`，指定 `slot` 和 `phase: "bottleneck"` 或 `"review"`。溯源信息可在探索完成后用相同题面和参数另取 `include_receipt: true`，与各席独立上下文分开。
