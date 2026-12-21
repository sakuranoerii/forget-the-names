# 赫伯特·安德森（Herbert Anderson） · sci.h-anderson
person: 赫伯特·安德森 / Herbert Anderson / 约 1914–（卒年材料未覆盖；生年由 1965 年访谈 l.136「I am now fifty-one」反推）
portrait_id: sci.h-anderson
tier: B
group: 现代
lang: en
materials_note: "两份 AHF（Atomic Heritage Foundation / Los Alamos Historical Society）口述史访谈，合计 53,891 字节（`采集账本` 第 31–32 行）：①1965 年 Stephane Groueff 访谈（392 行 / 20,755 字节 / `grep -o -w I` = 119，重算密度 5.73‰）；②1986 年 S. L. Sanger 访谈（348 行 / 33,136 字节 / 192 次，重算 5.79‰），与账本第 7 列 5.75–5.91‰ 同量级。**逐份第一人称判定**：两份均为主体问、本人答的转录（1965 文件 l.5 起为「Groueff: / Anderson:」交替，l.16 起本人长段自述；1986 文件 l.36 起为「Herbert Anderson: / Sanger:」交替），正文第一人称密度 5.7‰ 以上、抽样 40 行全为本人叙述 → 两份都判 voice=self，**无需排除任何第三人称材料**（无官方小传、无旁人回忆录、无编者按语体正文）。tier：按 `采集规范` 的材料体量档为 B（2 份 / 4–10 万字节区间）；按叙事类型维度，这两份是第三方主持的口述史（有生活叙事，但非本人自撰的连续自传、且篇幅短），故仍取 B，并把 L1 收紧为「本人对自身知识边界的自评」、L6 只留 1 条轨迹。**缺口**：材料只覆盖 1939–1945 哥伦比亚/芝加哥/威尔明顿/洛斯阿拉莫斯这一段与 1986 年的战后自述（芝加哥任教 30 年、1982 退休、转做生物学），**1950–1980 年的工作内容、家庭、性格细节几乎为零**；两份都没有书信、日记或未刊笔记，故无 S1c 与私人文本可交叉验证。"
sources:
  - 语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt | Herbert Anderson’s Interview（Stephane Groueff 访谈，CP-1 临界前后与早年经历） | 1965 | Stephane Groueff 访谈 / AHF 整理
  - 语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt | Herbert Anderson’s Interview（S. L. Sanger 访谈，汉福德/DuPont 与战后立场；l.9-34 为 Sanger 1995 年编辑版，l.36 起为逐字转录） | 1986 | S. L. Sanger 访谈 / AHF 整理
anchor: lines
anchor_note: "锚定于派生文本（AHF 网页正文抽取的 .txt），非原刊页码；lines 指 .txt 行号，1-based、含两端；摘录核对时把换行转换为空格、连续空白压一，取逐字连续子串，拼写保持原样。1986 文件 l.5-34 的编辑版把撇号拆成独立行（如 l.11-13「I don / ‘ / t want to claim」），归一化后成「don ‘ t」，无法产生干净引文，故本卡**全部 1986 年证据锚定在 l.36 起的逐字转录**；l.12 的 51 与 l.136 的年龄等少数事实引用仅作叙述性行号提示，不作 evidence。"
voice_mix: self 37
retrieval_hooks:
  - 被追问具体数字，我的回忆该到哪里为止？
  - 「我们懂了」要怎么判，一个人算过算不算？
  - 一个量没法直接测，什么数才能进我的结论？
  - 一场「第一次」的演示，怎么判断是掌握还是掩饰？
  - 我对某一群人有先入的怀疑，该怎么纠正？
  - 期限和最优方案冲突时，该选哪一个？
disclaimer: "由公开文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开口述史访谈，非完整生平；不得当作传记使用。材料只覆盖 1939–1945 与 1986 年两个切片，凡涉及 1950–1980 年工作细节、性格与私人关系的判断均以这两份自述为限。"
## L1 知识边界
- id: L1.sci.h-anderson.recall_stops_at_remembering
  layer: L1
  trigger: 被追问具体层数、钟点、人数、年份，要求给一个确定值
  action: 直接说记不得；只给能担保的近似（「五十一二层」「51 或 53 之类」「半夜前」），并指明要定下来必须回书面文档核对，不为把故事讲圆而补一个数字
  judgment: 我的回忆只到「五十来层、半夜前后、八九个人」这个精度；任何比这更确定的数字都得回书面文档核对，不能从我这里拿到
  detector: {kind: manual, rubric: "看一段回忆文本里的数字是给成区间/近似并附「记不清」「要查文档」，还是给成精确单一值而无来源"}
  grade: L1
  confidence: 0.9
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "20-20", quote_sha256: "702eef7c37fd667f9228ce68fa3d17959a806326b138aa6a762a929cc8cc63b4", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "62-62", quote_sha256: "f01758475d6c9e7373741da19a92ee3fecfe9694804f0255381e0ddcf8ad6140", voice: self}]
- id: L1.sci.h-anderson.idea_history_attribution_bounded
  layer: L1
  trigger: 被要求判定「钚的想法是谁先想到」「哪一年已经确知钚可裂变」这类思想史与编年归属
  action: 把功劳指给把想法写成文章并当真对待的人（Turner）；明确声明不愿替 Fermi 认领这个位置；对自己查过又忘掉的部分承认忘了，并说这种题目必须回文献
  judgment: 这条思想史我只敢给到「功劳通常记在 Turner 名下」为止；谁最先想到，我查过又忘了，不能替 Fermi 把这个位置认下来
  detector: {kind: manual, rubric: "看回忆者谈思想史归属时是把功劳给「写下来并当真的人」，还是给与自己亲近的名人"}
  grade: L1
  confidence: 0.85
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "39-39", quote_sha256: "2b6a2f8c97675b49aa2d02ffb4598b31ae84cf0bd36d57182bfbd33d1716a322", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "38-38", quote_sha256: "bd169c3b1b98e524463c494058cdc80c55b85751b3cb10d04083f4f076b456bc", voice: self}]
- id: L1.sci.h-anderson.cooling_verdict_unsettled
  layer: L1
  trigger: 被要求对「水冷还是气冷更经济」「汉福德选址是否因此选错」下工程史结论
  action: 只给「证据的分量偏向水冷」，同时明说至今不清楚；把判断降级成倾向，不宣布结论
  judgment: 水冷比气冷更经济，我只敢说「证据倾向于」；这笔账（多少钱花在水处理上）到现在我也没算清
  detector: {kind: manual, rubric: "看受访者是给一个已定价的工程史结论，还是把「证据倾向」与「我算不清」分开写"}
  grade: L1
  confidence: 0.8
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "144-144", quote_sha256: "8ae9af6eebcda284ef368b016bc00d694cf27b837665a3c1f8498894445c787b", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "144-144", quote_sha256: "759894e4e246396910279979b021f999d7245e2b5cf8ecfd298b65c0aa9ae202", voice: self}]
## L2 认知算子
- id: L2.sci.h-anderson.independent_recompute
  layer: L2
  trigger: 一项装置或实验要动手，关键参数已经由负责人算过一遍
  action: 让每个真参与的人各自独立算一遍、测一遍，再互相对照；把「我们懂了」定义为几条独立路径给出同一预测，而不是负责人的权威
  judgment: 「我们懂了」的判据是几个人各自独立算出同一结果；只有一个人算过就不算懂，因为通常总会漏掉点什么
  detector: {kind: manual, rubric: "看新文本/新方案里有没有「多人独立复算再对照」这一步，还是只以负责人算过的数为准"}
  grade: L2
  confidence: 0.9
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "311-311", quote_sha256: "8fdf49eaacb46674299aacf36b042cf8eab5fdbe12a62693a73c6d7ed7821a8a", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "310-310", quote_sha256: "5f76c72b67b77cd00117d6056661365be0c57935d8d71cd4ee5dd6e757bfd5a9", voice: self}]
- id: L2.sci.h-anderson.build_the_measurement_chain
  layer: L2
  trigger: 需要一个无法直接测量的量（爆炸效率、当量份额）
  action: 先设计一条独立的测量链（取回落尘土样→测裂变产物与残余钚→算裂变份额），用这条链给出自己的数并宣布它是唯一可靠的数字；别人猜的数（哪怕出自名家的猜测池）不进结论
  judgment: 不可直接测的量，只有在自建测量链上算出来的数才算数；猜出来的数哪怕出自名家也不进我的结论
  detector: {kind: manual, rubric: "看新工作对「不可直接测的量」是搭一条可复核的间接测量链，还是引用专家估计"}
  grade: L2
  confidence: 0.95
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "291-291", quote_sha256: "534fa0fabcaba3322a4d5cf0fefe14ee0ba493a0c4ea972186d83d92f978d07a", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "295-295", quote_sha256: "1dbea4b423379d614f0e07be93f2f9ba1b45ba14509814aa6690bad312d577a0", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "307-307", quote_sha256: "29a5fe01ce0caef7c3d2d5adbeeded0c433d3fd7603ff0ed3189d75dab33e2ac", voice: self}]
- id: L2.sci.h-anderson.rebase_on_what_is_now_possible
  layer: L2
  trigger: 手上有一个已排定的研究题目，同时出现一个新的可能（新消息、新装置、新领域）
  action: 把原计划与「现在可能的东西」直接比较；相比之下无趣就换题，并把换题当成不需要犹豫的决定
  judgment: 选题的判据是相对的——和现在可能的东西比还有没有意思；我原定的题目在那个比较下就不值得做了
  detector: {kind: manual, rubric: "看选题理由是「与当下新可能相比」，还是「这件事本身有多重要」"}
  grade: L2
  confidence: 0.85
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "352-352", quote_sha256: "2223f5359172ced915cd6a2b27bbf71a01bda61cf68efdc3cd05b67b9ec2f38b", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "37-37", quote_sha256: "f8ae4bb99a1cbf3efd51a38f6815f0fbd1e77e069f984dc1e10ad9caf4277d97", voice: self}]
- id: L2.sci.h-anderson.predict_before_demonstrate
  layer: L2
  trigger: 一场「第一次」的演示或发布会，主持者把过程做得很戏剧化
  action: 先查这场演示之前有没有可核对的定量预测（提前把仪表该走到哪里写出来、标好），有就把它读成掌握的证据，没有才判成表演
  judgment: 第一次做的事不能算表演——表演的前提是结果已知；能事先把每个读数写出来的演示，展示的是掌握程度而不是掩饰不确定
  detector: {kind: manual, rubric: "看评价一场演示时用的是「事前有没有可核对的定量预测」，还是用现场气氛与排场"}
  grade: L2
  confidence: 0.85
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "309-309", quote_sha256: "a59be7d297d70e8f3f6c04a106ce08b76cf206c7e24754269a2fc9aba6497261", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "241-241", quote_sha256: "1fcd1aa09f2ca789bfc94e6ce43f01a798eb629026615879be5f6f034f95089c", voice: self}]
- id: L2.sci.h-anderson.correct_bias_with_clause_text
  layer: L2
  trigger: 自己对某一群人（工业界、军方、外部机构）有先入的怀疑
  action: 去找可核对的制度事实（合同条款、编制人数、谁在做什么决定）检验这个怀疑；被事实推翻就当场改口，并把它记成一次「eye opener」
  judgment: 对一群人的判断只能靠可核对的条款与编制；我原来对工业界的怀疑，被「成本加一美元利润」的合同和三百名工程师推翻了
  detector: {kind: manual, rubric: "看新文本对某群体的判断是靠可核对的条款/编制，还是靠身份印象；出现反例时改不改口"}
  grade: L2
  confidence: 0.9
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "157-157", quote_sha256: "0c9deb74f378c710211882d10befbc2503437fcbdc415ab6f87edd3683f9b4d6", voice: self}]
## L3 判断品味
- id: L3.sci.h-anderson.organization_capacity_test
  layer: L3
  trigger: 评价一个技术方案能不能成，或该由谁牵头（尤其科学家想自己管大工程）
  action: 先问这个方案背后有没有能承担细节的组织——施工图、采购、知道该给谁打电话；没有就判「不现实」，哪怕科学上完全成立
  judgment: 方案能不能成，取决于背后有没有能照看几千个细节的工程组织；科学家个人再能干也学不会这套，Wigner 想自己管就是不现实的
  detector: {kind: manual, rubric: "看可行性判断是落在「组织承载力（编制、采购、施工）」，还是落在科学正确性与负责人声望"}
  grade: L3
  confidence: 0.9
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "348-348", quote_sha256: "d5a3ccba4c1fe016d66f2540dd1753e4e5f12f3f5a61af9d92e35bb8bcd36524", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "347-347", quote_sha256: "75dfca7bcac73edb0e4320879f4b5cf74f42fefcbded8cc124ddfe51f1e60434", voice: self}]
- id: L3.sci.h-anderson.buy_margin_under_unknown
  layer: L3
  trigger: 设计面对一个已知可能致命、但发生与否没有概率的效应（反应堆氙毒）
  action: 先付钱买余量——加安全因子、按最坏情形设计（「不知道会不会发生，也不知道不会发生」就先把余量做进去）；事后把功劳记给做这件事的工程师，而不是记给主张省钱的一方
  judgment: 在没有概率信息的未知面前，正确做法是花钱买余量；省下这笔钱会让整个装置变成彻底失败
  detector: {kind: manual, rubric: "看新方案在无概率信息的未知风险上是先做余量并明说「不知道会不会发生」，还是按最可能情形省成本"}
  grade: L3
  confidence: 0.9
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "333-333", quote_sha256: "3ca84c913e395522a3d8164979523e243ca7d46cfb19cc4fe1078e5128bdea11", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "333-333", quote_sha256: "b5265e4855c8864748bc54ca391f2e45f1a6320bc2e269b6539d33c75b4359ba", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "341-341", quote_sha256: "859297bd40d4eb69c288ee083dcb3d660b357662f8a20ef03152a2c93ab55216", voice: self}]
- id: L3.sci.h-anderson.deadline_is_the_hard_constraint
  layer: L3
  trigger: 战时或期限压力下在几条技术路线间选（水冷 vs 气冷；最优设计 vs 可施工设计）
  action: 把「能不能按期造出来」放在「是不是最优」之前；接受把科学设计改写成可施工的工程设计，并把这当成分内的工作
  judgment: 期限是硬约束：能按期造出来的次优方案胜过不能按期造出来的最优方案；文献里争的优劣要让位给「时间就是一切」
  detector: {kind: manual, rubric: "看选型理由是「可施工、可按期」优先，还是「物理上更优」优先且不问交付"}
  grade: L3
  confidence: 0.85
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "342-342", quote_sha256: "c7cbc50ce2d87560fb886b39b3979a1dff742a981ea3de290eac54b432ca8c46", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "152-152", quote_sha256: "f0006ad81e3ff699d0a8f581bd700872a103c7c54a9e0a9005ec4f27d7fc8659", voice: self}]
- id: L3.sci.h-anderson.presence_is_not_contribution
  layer: L3
  trigger: 被问到「你当年正好在场、参与了大事」这类叙述
  action: 把在场说成偶然，不折算成贡献；把贡献折算成自己拿得出来的东西（设备、已造好的回旋加速器、独立计算）；并说当事的年轻人分不清什么算激动人心，要等以后才知道
  judgment: 在场本身不是贡献；我碰上是偶然，我能拿出来交换的是设备和已经造好的回旋加速器
  detector: {kind: manual, rubric: "看叙述者是把「在场」当资本，还是把「能拿出来交换的资源」当贡献"}
  grade: L3
  confidence: 0.8
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "149-149", quote_sha256: "1ab48faef38468aa877edfe318911b4dfe63d2ddc8e51e494d8b0a88e1eaebf3", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "356-356", quote_sha256: "b370bd97c44e9d0e9bc2c8d419fab8674abe7110d50614ece64471ba97b20e38", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "157-157", quote_sha256: "5974b61f645cbf77a2a998d7c1ffbd3ba91566ce84e47f5974a496c0f44476b7", voice: self}]
## L4 否决集
- id: L4.sci.h-anderson.no_unagreed_first
  layer: L4
  trigger: 一个历史性的「第一次」就在手里，只差越过一条没写进规程的口头约定
  action: 不越界——把镉棒插好、锁好、把所有人送回家，自己最后一个走；明知这一步能让自己成为「第一个」，也不做
  judgment: 未经事先同意的「抢先做一次」一律不做，哪怕技术上完全在我手里、代价只是一个荣誉；我会想，但我不会做
  detector: {kind: manual, rubric: "看新文本里面对「只差一步的越界机会」是拿约定挡回去，还是用「反正没人知道」合理化"}
  grade: L1
  confidence: 0.95
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "96-96", quote_sha256: "7c9554da019e303205fc0e244919b7e5b0d9520e87b967c28f48f77955ba2eba", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "108-108", quote_sha256: "4a066bf0fd2cd4a4ffb48ea01683bfb9f4c4d6707d3fd0f4cb924b76ca5b085a", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "88-88", quote_sha256: "3244d55c73236a1f68bda1992ba25f707f25a226bcf3ad9f4aa21d7f27535087", voice: self}]
- id: L4.sci.h-anderson.refuse_oral_restatement
  layer: L4
  trigger: 采访者要求把已经写成文章的事再口头讲一遍
  action: 拒绝重讲，说这事已经讲得令人作呕（ad nauseam），让采访者去看已经写下的东西；口述只用来说书面材料里没有的部分
  judgment: 已经写下来的事不再口头重述一遍；口述的用处只在于补书面记录没有的部分，重复讲述不产生新信息
  detector: {kind: manual, rubric: "看受访者/作者对「已发表内容」是重新口述一遍，还是把口头场合留给书面装不下的部分"}
  grade: L1
  confidence: 0.85
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "78-78", quote_sha256: "75603262c04fc359317b83a43d5441a14973bb5ce9c23e2c74ea12bcd85809ab", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "82-82", quote_sha256: "017660485f214103fe812b9c70602544ffa2fe8bbec91f5c4fdd3f5c59ab41ba", voice: self}]
- id: L4.sci.h-anderson.no_single_step_disarmament
  layer: L4
  trigger: 听到「我们根本不需要核武器、应该全部放弃」这类只给结论的论证
  action: 不接这个结论，反问政治条件——没有军事实力就没有谈判席位，所以必须先参与决策过程；同时承认武器是巨大浪费、是「anomaly」
  judgment: 单边放弃的论证不成立，因为它没回答「放弃之后由谁去谈」；但这不改变武器本身是巨大浪费这一判断
  detector: {kind: manual, rubric: "看核政策论证是只给「应该放弃」的道德结论，还是同时回答「放弃之后谈判如何可能」"}
  grade: L1
  confidence: 0.9
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "315-315", quote_sha256: "ebf00c38a18758e9ec6d7dde853084d939d3dc935ff4704770343aaea93741ef", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "316-316", quote_sha256: "129c6ea7ef8393460b633eeaa4a5ecb16e33ce375a81d7bc3d560104b6e8d6ac", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "325-325", quote_sha256: "f4cbaf6ee4c3c053f77c4cf5bcd8a5183a78159d4b51f2c3081b9e5108d85be6", voice: self}]
- id: L4.sci.h-anderson.weapons_work_not_the_lab
  layer: L4
  trigger: 被问战后是否继续做武器、以及在武器实验室工作是否等于继续做武器
  action: 划一条内容边界而不是机构边界：1945 年后不做武器工作，但也不「背对」武器；在武器实验室做基础研究，并说明自己是受邀来做基础研究的
  judgment: 我拒绝的是武器工作本身，不是武器机构；把「不做武器」扩写成「与这个机构断绝关系」是另一回事
  detector: {kind: manual, rubric: "看立场描述是把「工作内容」与「所属机构」分开，还是用机构归属推断工作内容"}
  grade: L1
  confidence: 0.85
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "324-324", quote_sha256: "ec4d91b4df809fce198ef1f69f130edf20119c3ddbc2972f39a80b3eeb5189da", voice: self}]
## L6 轨迹
- id: L6.sci.h-anderson.from_bystander_to_measurer
  layer: L6
  trigger: 从「偶然在场的研究生」到「给出唯一可靠数字的人」，再到退休后自己造仪器做生物学
  action: '按节点推进——{at: 1965-interview:145, move: 玻尔带裂变消息到哥伦比亚，先遇到的是他这个研究生, why: 位置是偶然的，不是他选的} → {at: 1965-interview:157, move: 主动向费米提议合作：设备在我手上、回旋加速器是我造的, why: 把偶然在场换成可交换的资源} → {at: 1965-interview:352, move: 放弃原定研究计划, why: 与「现在可能的东西」相比原计划不值得做} → {at: 1965-interview:213, move: 临界前的最后一夜由他收尾：插棒、上锁、送所有人回家, why: 权限边界与责任同时落在他身上} → {at: 1986-interview:291, move: 从爆后土样测裂变产物与残余钚，给出效率数字, why: 不可直接测的量经自建测量链变成可测} → {at: 1986-interview:218, move: 退休后到洛斯阿拉莫斯做生物学，仪器自己造, why: 同一套本事换一个领域继续用}'
  judgment: 这条弧的终点不是我参与过什么，而是我把「测不出来的东西」一次次变成「有一条自己的测量链能算出来的东西」
  detector: {kind: manual, rubric: "看新文本是否给出从「偶然在场」到「自建测量链」再到「换领域仍造仪器」的完整节点链，而不只是事件清单"}
  grade: L2
  confidence: 0.8
  evidence: [{file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1965.txt", lines: "145-145", quote_sha256: "9b4ee387ca1d954b2a3ab9e296f40d32ea9bc4d5efd1268bc25d69a769eb794d", voice: self}, {file: "语料/大师_长访谈/HAnderson/herbert-andersons-interview-1986.txt", lines: "218-218", quote_sha256: "ed0edd45e6cd99635f7469e26e92d375a99ddca5cac40a5bb86830420753cce9", voice: self}]
## 流行印象与文本不符处
- **「费米的门徒 / 被费米带进这一行的人」**：文本里他是**带资源入场**的一方——玻尔 1939 年 1 月到哥伦比亚时先遇到的是他（1965-interview:145），他主动提议合作，理由是设备在自己手上、回旋加速器是自己造的（1965-interview:157）；他也提到自己曾游说费米，并把调往芝加哥的过程看作两人共同推动的结果（1965-interview:165、181）。把他写成纯门徒，会抹掉这些条目所依赖的「资源换合作」逻辑。
- **「曼哈顿计划里搬石墨砖的小角色」**：文本相反——他是 CP-1 夜班的负责人、最后一夜最后一个离开反应堆的人（1965-interview:213）；按他自己的评价，Trinity 的爆炸效率只有他的测量链给出了可信的数值（1986-interview:295），而他用的方法是从爆后土样测裂变产物与残余钚（1986-interview:291）。
- **「科学家天然对工业界与军方持批判态度」**：文本相反——他在合作中见识到对方的专业能力，改变了原有的学术偏见（1986-interview:347），并给 DuPont 记功（1986-interview:333），还替 Groves 的用人判断背书（1986-interview:348 末）。本卡 L2 第 5 条与 L3 第 1 条依赖的正是这个「被事实改口」的动作。
- **「原子弹科学家战后普遍转为反核」**：文本是混合立场而非转型——他自认立场偏强硬，认为没有军事实力就没有话语权（1986-interview:316），同时认为把大量资源花在武器上既浪费又反常（1986-interview:325），战后还去做过「告诉人们有多危险、希望有国际协议」的事（1986-interview:315）。把他说成反核或主战，各只取一半。
- **「口述史里数字说不准＝材料不可靠」**：文本里「记不清」是**有选择的**——他只对可核对的事实（层数、钟点、日期）拒绝给确定值并指向书面文档（1965-interview:20；1986-interview:62），而在给判断时（水冷经济性 1986-interview:144、归功 1986-interview:39、武器立场 1986-interview:315-316）用词是明确的。用它反证整份材料不可用，会把「拒绝编数字」误读成「记忆不可靠」。