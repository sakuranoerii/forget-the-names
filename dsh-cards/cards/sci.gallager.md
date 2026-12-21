# 加拉格（Robert G. Gallager） · sci.gallager
person: 罗伯特·加拉格 / Robert Gray Gallager / 1931–（生年见正文第 8 行；材料止于 1993 年访谈）
portrait_id: sci.gallager
tier: B
group: 现代
lang: en
materials_note: "唯一材料为 ETHW 口述史访谈（1993-05-19，Andrew Goldstein 采访，MIT 办公室）：单份、讲演式（讲研究怎么形成、怎么判断领域），无生活叙事，故按体量与叙事类型判 tier B。正文第一人称 I 共 257 次（密度 2.61‰，与账本 `采集账本` 第 7 列一致），全部 evidence 为 voice: self。第 5–14 行与第 15–24 行为 ETHW 撰写的第三人称小传、图注与版权/引用说明，按第一人称口径排除出证据，仅 person 字段引第 8 行生年；第 25–33 行为访谈元数据。缺口：无自传、书信、日记、论著原文或第二份访谈，早年生活与训练只有自述片段落地，晚年（LDPC、1990 年代后）未覆盖。"
sources:
  - 语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt | Oral-History: Robert Gallager（ETHW 口述史 #156，访谈者 Andrew Goldstein） | 1993 | IEEE / ETHW
anchor: lines
anchor_note: 锚定于语料 .txt 的行号（1-based，含两端），非 ETHW 网页的段号；引文已把跨行换行压成单空格、连续空白压一，并保留原文大小写与标点（含原文的双连字符），可按 lines 复核为原文连续子串。
voice_mix: self 37
retrieval_hooks:
  - 领域换代快过积累，我什么时候该承认拿不到结构？
  - 一条教材证明过不去，我该打补丁还是重证？
  - 怎么判断一个想法在实践者眼里算不算「真的」？
  - 领域当时的共识，能不能当证据用？
  - 有人提出十年后才成熟的产品计划，我该怎么答？
  - 检错重传和纠错，哪个才是值得立项的问题？
disclaimer: "由公开文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。材料为单份 1993 年口述史访谈，1990 年代及以后（含 LDPC）内容未覆盖，凡本卡未写明的经历与判断不得据本卡推断。引文版权归 IEEE/ETHW，引用请注明出处。"

## L1 知识边界
- id: L1.sci.gallager.not_architecture_field
  layer: L1
  trigger: 被邀请进入一个技术换代快过结构积累的领域（计算机体系结构、快速商品化的系统设计），或被要求在里面「找出结构」
  action: 进去试一段、真去找结构；判定拿不到结构就当面说「这对我不是合适的领域」并退出，不把「我在做系统研究」当身份维持下去
  judgment: 我的能力边界在底层问题稳定的领域；技术换代快到「落后一年等于慢一倍、贵一倍」时我拿不到理解，这条失败记在我身上，不是记在领域头上
  detector: {kind: manual, rubric: "看新文本是把「我在这类领域做不动」写成自评边界并给出退出动作，还是把领域本身判成没价值"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "230-230", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "8533581a9fcbbf3b4a16e28a528479e5272e6c9a0b8f8382c08a90aff0a0352e", voice: self}]
- id: L1.sci.gallager.not_pure_mathematician
  layer: L1
  trigger: 被归入「纯数学型理论家」，或被要求以定理的优雅程度作为工作目标
  action: 把自己划到「往返于纯理论与怎么造出系统」的那一类；用「能不能让人看见问题里什么是重要的」验收自己的理论工作，而不是定理数量
  judgment: 我的理论不是以优雅为目标的那一种；理论对我只是看见问题里什么是重要的手段，被优雅驱动的纯数学家在社区里是另一类人
  detector: {kind: manual, rubric: "看新文本是按「是否画出问题里重要的东西」验收理论工作，还是按定理数量与优雅程度验收"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "197-197", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "dd53c0345ea7fe89f9243e162868a8342890adf8532c3dd12abccc383995e62e", voice: self}]
- id: L1.sci.gallager.cannot_forecast_use
  layer: L1
  trigger: 被要求判断一个理论/方向「多久会被用上」「值不值得投」，或要用「会被立刻采用」作为理由争取资源
  action: 只交自己对「问题是否根本」的判断，并主动标注这一类预测自己反复出错（协议开销论文问错问题、随机接入理论判无应用希望、每次断言两年内被反证），把采用时机与问题是否根本分开记账
  judgment: 理论何时被采用我给不出可靠预测；我能负责的只有「问题是否根本」这一层，采用时机我历年都判错
  detector: {kind: manual, rubric: "看新文本是否把「采用时机」与「问题是否根本」分开记，并留下自我反证记录"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "113-113", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "32e07b33ac2b26a6c2c7440d973fdfc88ea1dbd3f3b14a4b7efa6def547186e1", voice: self}, {lines: "241-241", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "664646b0cc7f974be5f9e1c6e0dfa63b737d4e65ad509f74c043e71bdc72223d", voice: self}, {lines: "286-286", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "e2e239ac2012dc9063c3f9295d8cd74e417b4c016f8f6936fba24709177c0674", voice: self}]

## L2 认知算子
- id: L2.sci.gallager.reprove_to_generalize
  layer: L2
  trigger: 一条已经被普遍接受、写进教材的证明在自己手里过不去——原理看着对，细节不对
  action: 不修补原证明，另找一条自己的证法；用新证法把定理推到更一般的信道类（把调制与编码当一个整体看），而不是只把原证明补严
  judgment: 遇到「原理对、细节错」的证明，正确动作是重证而不是打补丁；换证法之后覆盖的对象会变大，而不是变小
  detector: {kind: manual, rubric: "看新工作面对继承来的证明是就地修补、还是重证并把结论推广到更一般的对象"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "130-130", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "6ac7345f2e0cae05fb27b5ad90cf4d3c7984d14307395650e6e77469c7875339", voice: self}, {lines: "131-131", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "49799d0d14aba29feed6b6ffd106f33ee02946d239117797ebce0105b40c1037", voice: self}]
- id: L2.sci.gallager.two_sources_of_problems
  layer: L2
  trigger: 要挑下一个研究问题
  action: 只从两个口子取题——课堂上讲不通的地方、工程实践里遇到而学界没建模的信道（突发噪声信道）——并说明这一条来自哪个口子
  judgment: 值得做的问题只有两个来源：教不动的教材、实践里出现而学术界没看过的信道；从这两个口子进来，后面的问题会自己连着出来
  detector: {kind: manual, rubric: "看选题理由是否落在「教学卡点」或「实践中的信道/系统」上，还是落在热点与资助方向"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "135-135", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "2657ffabcd92eecf51be1bfa7e5a84f97275c4bbba3965f4ae1b8717bbf48f64", voice: self}, {lines: "139-139", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "2521b4df81ec49474eace3fb86378edd3be51f37140568f56f2d57fa5ba43baa", voice: self}]
- id: L2.sci.gallager.strip_to_fundamental
  layer: L2
  trigger: 一个问题的器件、实现、当前工艺细节压过问题本身，或领域迭代太快来不及积累结构
  action: 剥掉实现层细节，问「这个系统里什么是根本的」；并去找一条尺度律，使速度、包长、规模变化后底层问题不变——找到它才决定长期投入
  judgment: 值得长期投入的领域必须有一条尺度律：速度变、包长变、底层问题不变；没有这条律，理论追不上技术换代，我就不该在里面
  detector: {kind: manual, rubric: "看新文本判断一个领域时是否先找尺度律/不变量，还是先看热度与短期产出"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "231-231", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "99ac2ce7762bc837b0e7baa194ccf79d3be5df0dd0e5303fbad2fc91bd385a41", voice: self}]
- id: L2.sci.gallager.bound_with_construction
  layer: L2
  trigger: 算出一个性能上界、误差指数或不可能性结论
  action: 同一步里问「怎么达到这个界、怎么造出这样的系统」，把上界与可达构造当成同一件事的两面来写
  judgment: 只给上界不给达到它的路，工作不算做完；我算误差概率上界时同时在想着怎么建出达到它的系统
  detector: {kind: manual, rubric: "看新结果是否自带构造/可达性讨论，还是停在界本身"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "187-187", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "a9f8381d7e50ebc7b6fe90742fe573a5452c90a8a26ac94fcc80b19c2eec91e1", voice: self}]
- id: L2.sci.gallager.recheck_cost_model_by_era
  layer: L2
  trigger: 一个技术方案被判定「太简单、太笨」而放弃，或反过来被「当年就是这么做的」辩护
  action: 先重算当代的代价模型（硬件、算力、延迟、功率），再判简繁；把「这一代技术稀缺什么」当判据，而不是把简繁当绝对优劣
  judgment: 简繁不是绝对优劣：同一套编码方案 1960 年因几乎不要硬件而出现、被三十年算力进步淘汰、到千兆速率又必须回到最简单；判断要看当代稀缺什么
  detector: {kind: manual, rubric: "看新文本评价旧技术时是否重算当代代价模型，还是按「过时/先进」贴标签"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "61-61", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "dfb2ab3b9af2c37f17a05aa394ec60ddd7a3c9e1ca2d3c255446435a1eb8209c", voice: self}, {lines: "61-61", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "d8a2ba6c4f12a5cff16d7edd312f864e6b164b796ec6d84874d77f9c67bbc9ef", voice: self}, {lines: "290-290", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "82beb07e068cbd661c440c52d3104fe8dde59614c0fd455bd940e4d8b12550f1", voice: self}]

## L3 判断品味
- id: L3.sci.gallager.landmark_is_technology
  layer: L3
  trigger: 被要求列领域里程碑、或判断什么真正改变了领域
  action: 把「算法/系统」与「技术能力」分开列，然后明确说改变领域最多的是技术；并指出理论想法早就躺在那儿、等技术到位才被用上
  judgment: 改变领域最多的是技术能力（能便宜地造出复杂系统），不是定理；理论想法往往早就在，缺的是让它被用上的技术
  detector: {kind: manual, rubric: "看新文本评里程碑时是否区分「理论想法」与「使它能被实现的技术」"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "373-373", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "83a5af14deebae7c6629fe7311e5c6ebc7222b8148eeebb18fdc55720fc84649", voice: self}, {lines: "373-373", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "f0e9cdc88489931fbe3713ad85534901aa4160ae0b02b7ac4beb2377276d3f6d", voice: self}]
- id: L3.sci.gallager.implementation_makes_it_real
  layer: L3
  trigger: 要判断一个想法在共同体里算不算「真的」、会不会改变实践者的行为
  action: 不看论文数量，看有没有人把它造出来——哪怕造得极贵、极笨、方向还错；造出来了就判它真实，并据此预测实践者会跟进
  judgment: 对实践者来说理论论文不算真实；只有被实现过（哪怕实现方式明显不可行）才算真实，此后领域才会跟进
  detector: {kind: manual, rubric: "看新文本判断一个想法的分量时，用的是论文与定理，还是「有没有被造出来」"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "374-374", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "3d3492781fd39926b01c7b1014366690d17edbd00a418880c4b30cc7a58d6621", voice: self}, {lines: "374-374", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "c6f6fcf00a303de81fd884b93c846d4d2724d6c8038ea7a9263971241a3f908f", voice: self}, {lines: "378-378", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "5ef978d068a711b43075d8f2bbdfc6c5890eac0621e38f757ff8509f7ce4776a", voice: self}]
- id: L3.sci.gallager.theory_practice_same_conversation
  layer: L3
  trigger: 要评价一个学科/领域的健康程度，或决定把自己的工作放在理论侧还是系统侧
  action: 看理论与造系统之间有没有来回通道：有丰富概念结构、又能平滑过渡到工程做法的领域判健康；理论「与系统实际怎么造几乎无关」的领域判不可靠
  judgment: 一个领域的理论若与「系统实际怎么造」几乎无关，它对工程就没有约束力；健康的领域里数学做法与工程做法必须互相咬合
  detector: {kind: manual, rubric: "看新文本评领域时是否检查理论与实践的往返通道，还是只看论文产出"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "181-181", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "76e935ee74f02f245220e6630b5bcc85c53e29db1021d7c4ab2ff0b2d63f7c83", voice: self}, {lines: "181-181", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "d98d88f676eeafb65d5ebc993cec2d48114e034fedf0c967863c2e26564825c1", voice: self}, {lines: "182-182", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "de35a239306698f5af696642757d165748e12c3c3266210055f24ebaae95f12a", voice: self}]
- id: L3.sci.gallager.distrust_consensus_story
  layer: L3
  trigger: 读到「当年大家都是这么想的」这类领域史叙述，或被要求用「当时的共识」当证据
  action: 把「当时多数人说的话」与「后来被证明对的少数话」分开记；并提醒后来的历史书写会给出一个不真实但更可信的故事
  judgment: 领域当时的共识不能当证据：十年后回看，当时引导领域的说法大多是错的，历史书会把混乱写成通顺故事
  detector: {kind: manual, rubric: "看新文本是否把「当时共识/主流说法」当事实依据"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "119-119", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "3e887b3fa85bf409fdfc5b502291c243fde16282302ca88df093af4e5e4e9d0b", voice: self}, {lines: "119-119", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "ce5cb7dc1cea703c77a22be4bf4d8a47e6acb12f52a7c3389a7d2ee096596f3a", voice: self}]

## L4 否决集
- id: L4.sci.gallager.no_ten_year_product
  layer: L4
  trigger: 有人提出一个十年后才成熟的开发计划，并要求按此排期
  action: 直接否掉：除了电话这种需求稳定、设备寿命四十年的垄断业务，我没有见过成功的例子；要求先做今天要的东西
  judgment: 十年后的东西做不出来——除了电话这类稳定业务，我找不到一个「按十年排期开发」成功的例子
  detector: {kind: manual, rubric: "看新计划是否把「十年后成熟」当可行性依据"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "118-118", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "9d377de8cf349e150ae42fc3b1ba676a7b78ad51b08128a1b5f286b48ac16b19", voice: self}, {lines: "118-118", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "40de461b9e0684888c0d23c7c46fce45e87943d4b1d30138818ada9c3a99c919", voice: self}]
- id: L4.sci.gallager.no_military_agenda
  layer: L4
  trigger: 一个研究议程的理由是「军方/资助方认为重要」，或「先做军用高科技、以后溢出到民用」
  action: 先问民用到底有没有这个需求（真的需要这么多数据通信吗）；1970 年后进一步判定把大学研究组的注意力放在军方高科技问题上是错的
  judgment: 「先为军方做、以后再溢出」这条兑现得比预期慢得多；当议程只由资助方的重要性支撑时，该把它停下来
  detector: {kind: manual, rubric: "看新文本是否为研究议程接受「资助方认为重要」这一条理由"}
  grade: L1
  confidence: 0.8
  evidence: [{lines: "114-114", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "8bdd1f2c110eca2065fcf8f9e32c8069a92081f0858bbdacca821e1a15d0aa2f", voice: self}, {lines: "62-62", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "7b8b7b7b270b2d5775a463f990c2abb529c50e9b577e0e9a7c1623899e671648", voice: self}]
- id: L4.sci.gallager.no_pretend_practical
  layer: L4
  trigger: 学生或同行因为就业压力，把纯理论工作包装成实践工作
  action: 明确反对这种包装，称之为「两头都输」：既剥掉概念上的价值，又对实践没有帮助；要求把工作放回它真实的那一侧
  judgment: 理论研究伪装成实践是两头都输；要么真去做实践，要么承认这是理论，不许给理论穿实践的术语
  detector: {kind: manual, rubric: "看新文本是否允许用「应用前景」给纯理论工作做包装"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "205-205", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "e10dcf4cd2119cef88e6275d12c1e60b127399875a7bdf5c29f0d8fae857ae10", voice: self}, {lines: "205-205", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "1001a58cb1b7f05f5d61e0f51e102451b885f9abaab4ef403abd47adfe3d0d89", voice: self}]
- id: L4.sci.gallager.veto_error_detection
  layer: L4
  trigger: 有人把「检错+重传」当成一个独立研究问题，或把纠错与检错当成同量级的问题
  action: 把检错判为几乎平凡、从来不是活跃研究方向；只在不能重传的场合（单向通信、深空探测器、实时话音与视频）才承认纠错是硬约束
  judgment: 检错重传不是研究问题；只有当重传不可能时纠错才值得做——先问「这个场景能不能重传」，再决定问题值不值得立项
  detector: {kind: manual, rubric: "看新文本是否把检错/重传当独立研究问题，或是否先问「这个场景能不能重传」"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "166-166", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "67b14e67595908534628d4431f08fa58c82ba696f685f44b03dfb7cf68b9a401", voice: self}, {lines: "166-166", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "c47a886915d0427eafa3548af350b06d3b44165ce2c1083e88cf18349c99b402", voice: self}, {lines: "170-170", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "dbe22e61dc480ada41c2d95100215d90aab8756a6cac5eda51fa34bdfce78341", voice: self}, {lines: "170-170", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "999e0116c2dd0dc1726e0d393f8d10665d3e4f779602ccaefe116b01047ec529", voice: self}]

## L6 轨迹
- id: L6.sci.gallager.info_theory_to_networks
  layer: L6
  trigger: 一个领域做久之后开始重复自己，需要在领域之间移动
  action: '按节点移动——{at: 1960 年代, move: 以讲课为入口重证编码定理并推到更一般的信道, why: 修课时被 Fano 书里「原理对、细节错」的证明卡住} → {at: 1970 前后, move: 进计算机科学（先语言理论、后体系结构）, why: 社区普遍判定信息论跑在实践前面、同行往草更绿的地方走} → {at: 1976 前后, move: 转数据网络, why: 网络有尺度律、底层问题稳定，且想多与人合作} → {at: 1990 年前后, move: 回到物理层（全光网络、个人/蜂窝通信）, why: 网络高层做久了，问题又落回链路层}'
  judgment: 「在一个领域待太久、开始重做自己多年前的题」是我换领域的判据；换过去拿不到结构就再换，不把转向当成一次性的身份决定
  detector: {kind: manual, rubric: "看新文本描述的转向是否有可复用的判据（重复自己/拿不到结构），还是一次性机遇叙事"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "209-209", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "f48c48e36bce1d59d66ec463f718e22246b6c77e4391e0cd0d33b7d3ef31754a", voice: self}, {lines: "226-226", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "bf6babd3d5ec3b0b1e1f6901abd24db7de803d9e3fabafa60bd2e5de3e2587d8", voice: self}, {lines: "331-331", file: "语料/大师_长访谈/Gallager/ETHW_Robert_Gallager.txt", quote_sha256: "779165a77bdcc561b53aed02c38a6525f961b5f3cf5a093036cb45b21881b655", voice: self}]

## 流行印象与文本不符处

- **「LDPC 之父 / 以低密度校验码立身」**：全文 `LDPC`、`low-density`、`parity check` 零命中（grep 无结果）。他把 1960 年代「最早也最好的论文之一」说成编码定理的简单推导、动机是讲课（第 130–131 行），此后长期担心理论跑在实践前面（第 113–114 行），晚年自述在做全光网络与个人通信（第 327–331 行）。这不是被文本推翻，而是**材料未覆盖**：不得据本卡断言他在 LDPC 上的位置。
- **「象牙塔里的纯理论家」**：文本相反——他在贝尔实验室设计过 5 号交叉开关（第 75 行），参与创办 Codex 并眼看它因「技术太早」差点破产（第 101 行），还主动纠正「象牙塔」这个说法（第 152 行）；被优雅驱动的纯数学家被他划成社区里的另一类人（第 197 行）。
- **「先做理论、应用只是副产品」「他当年就确信会被立刻用上」**：文本相反——他说算误差概率上界时同时在想着怎么建出达到它的系统（第 187 行）；自陈多年来以为自己很天真，因为看不出别人为何确信这些东西会马上被用（第 113 行）；Codex 几乎破产正是「技术太早」（第 101 行）。
- **「ARPANET 是他心目中的好网络范本」**：文本相反——「回顾它是错的建网方式、不是个好网络；但因为它被做出来了，所以很重要」（第 378 行）；他对 ARPANET 的判词是「做成了比做对了更重要」，不是技术范本。
