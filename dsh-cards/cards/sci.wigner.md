# 维格纳（Eugene P. Wigner） · sci.wigner

person: 维格纳 / Eugene Paul Wigner / 1902-1995（卒年取自通识；材料止于 1986 年）
portrait_id: sci.wigner
tier: B
lang: en
group: sci
materials_note: 两份都是本人第一人称口述材料，没有需要排除的第三人称件：①1964 年 Groueff 电话访谈（838 行、6243 词，`grep -o -w I` 计 202 次，抽样 40 行确认逐轮回答均为第一人称；采访者 Groueff 的提问不计入证据）；②1986 年 S. L. Sanger 口述史（35 行、1160 词，I 计 27 次，全文为本人第一人称叙述，无第三人称段落）。缺口：无书信、无日记、无自传、无诺奖自传页；1964 访谈集中于 1939 年 Einstein 信与曼哈顿计划前期（Szilard、Du Pont／Hanford、Groves、Compton），1986 只有 Hanford 反应堆这一段；他的数学物理工作（群论与对称性、Wigner 函数、Wigner 朋友佯谬）与 1963 年之后材料全无覆盖，所以本卡只能抽「工程判断与人物评价」型条目，L6 仅 1 条。1964 访谈虽含出生、求学、婚姻等生活线索，但主体是项目史与方法论问答，按 tier B 处理。换名检验：保留条目均绑定其反应堆工程的具体设计、承包方与图纸复核场景，替换为任意物理学家后不成立；未删条目。
sources:
- 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt | Eugene Wigner's Interview（Stephane Groueff 为 Paris Match / Reader's Digest 的曼哈顿计划写作所做的电话访谈） | 1964 | Atomic Heritage Foundation / Los Alamos Historical Society（访谈转录）
- 语料/大师_长访谈/Wigner/eugene-wigners-interview-1986.txt | Eugene Wigner's Interview（S. L. Sanger 采访，收入 Working on the Bomb — An Oral History of WWII Hanford（Portland State University，1995）） | 1986 | Atomic Heritage Foundation（访谈转录）
anchor: lines
anchor_note: 锚定于派生文本，非原刊页码；lines 指 .txt 行号（1-based，含两端），引文按「换行压成单空格、连续空白压一」的归一化口径逐条复算。1964 为逐轮对话转录（说话人名单独一行、话语以冒号起头另行）；1986 派生文本有部分撇号被 HTML 抽取切断（如 shouldn ‘ t），本卡引文照录归一化形态，并已避开含软连字符的句子。
voice_mix: self 25
retrieval_hooks:
- 一个大型工程要不要反对承包方：怎么判「他们不懂我们的物理」？
- 设计方交接图纸时，要不要逐张复核、把设计理由讲给施工方？
- 一个看起来省事的工艺改动，会不会在别处改掉关键系数？
- 一条正确但不受欢迎的预测（拖延、超支）该不该改变决定？
- 无法重做的历史反事实，该怎么处理？
- 可行性承诺该先算完再答，还是先答后算？
disclaimer: 由公开访谈/口述史抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为两篇访谈转录，只覆盖采访者当时问到的片段（重心在 1939–1945 年的项目史与他的人物评价），不是完整生平；不得当作传记使用。
persona_eligible: false

## L1 知识边界

- id: L1.sci.wigner.memory_not_evidence
  layer: L1
  trigger: 被要求确认别人写下的、关于我亲历事件的细节（谁准备了草稿、谁改过哪一句、当时穿什么）
  action: 先说「我不记得」，再补一句「我可能记错」；不顺着提问补出可以当史料用的细节，也不替对方的版本背书
  judgment: 1939 年那次会面的具体情节不在我的可靠记忆里；我能负责的只有我做过什么这一层，别人写出来的版本我不认领
  detector: {kind: manual, rubric: 看新文本里本人对亲历细节是明说「不记得、可能记错」，还是顺着提问补出可当史料引用的细节}
  grade: L1
  confidence: 0.9
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 58-58, quote_sha256: "3f825f1dbcc5c5f34508644ce889109b6669fcb1edf1a2dd6330e4d9b9b7319c", voice: self}, {file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 597-597, quote_sha256: "02d29d636259a2c3604a343ae074cee2e593e57c4fd01255d27ad1ead77187d0", voice: self}]

- id: L1.sci.wigner.unexplained_gap
  layer: L1
  trigger: 被问到关于长期密友（Szilard）的一个基本事实，而我确实不知道
  action: 直接说不知道；并承认连「我为什么不知道」也答不上来，不拿一个听起来合理的解释去填这个空
  judgment: 有些关于密友的基本事实我不知道，而且我给不出「为什么不知道」的解释；这个空我留着，不补
  detector: {kind: manual, rubric: 看新文本遇到自己的知识空白时，是承认空白并停在空白，还是立刻补一个解释性理由}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 355-355, quote_sha256: "93c4625029f654f78fcd578586153ca3abf265c6fe094803c5dfc2d4b95d9750", voice: self}]

- id: L1.sci.wigner.dates_to_record
  layer: L1
  trigger: 采访者追问具体年份（哪一年离开德国、哪一年入籍）
  action: 给一个带不确定标记的估计，同时把这类事实指到可查的名录上，让记录本承担精确性
  judgment: 日期不是我记得住的那类东西；年份该由名录承担，我的回忆只负责给出大致位置
  detector: {kind: manual, rubric: 看新文本谈自己履历时，是把日期当记忆来报，还是把日期当可查事实交出去}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 298-298, quote_sha256: "62da2695ab9cbd86dadd269b061d402cdb92bf9bda94d3597570fe99d8d1255a", voice: self}, {file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 331-331, quote_sha256: "f53247dd51f54d4e8544a35d975ae8e09df4e2d90f89ea1ff29464964ce38ac5", voice: self}]

## L2 认知算子

- id: L2.sci.wigner.no_invention_only_decisions
  layer: L2
  trigger: 面对一个没有原理性突破、却有很多细节要定的工程（反应堆、装置、产线）
  action: 先把「决定清单」列全——铀要不要包铝、水怎么过、燃料棒怎么排、内管什么形状——再逐条定值；不指望一个发明把问题解决
  judgment: 这类东西不是发明出来的，是一长串小决定逐个做对凑出来的；一个方案如果讲不出它的决定清单，它还没有被设计
  detector: {kind: manual, rubric: 看新提案是把工作拆成可逐条定值的小决定，还是寄望一个关键发明或原理突破}
  grade: L2
  confidence: 0.9
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1986.txt, lines: 11-11, quote_sha256: "2cb57e82389afcd2379650f05fb80963c043844efcd171bdc1d17f930aeb36d5", voice: self}]

- id: L2.sci.wigner.review_every_drawing
  layer: L2
  trigger: 设计方把图纸交出去施工，或任何「我说了、别人去做」的交接
  action: 要求每一张图都回到设计方手里过一遍；复核时抓的是「执行方知不知道为什么要这样设计」，而不是图面合不合规；指出错误后按「那就改」处理，不把它变成权限争执
  judgment: 错误不会只集中在大决定上，它会散布在每一张图里，因为画图的人不知道设计理由；不逐张复核，等于把设计理由丢在交接处
  detector: {kind: manual, rubric: 看新文本的交接安排里有没有「逐件回设计方复核」与「把理由讲给执行方」这两步}
  grade: L2
  confidence: 0.9
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1986.txt, lines: 13-13, quote_sha256: "bc50327b513e50605a5badaee493278d2bd1173207d0d0466eb974b0729062d3", voice: self}]

- id: L2.sci.wigner.cross_domain_consequence
  layer: L2
  trigger: 有人提出一个在本行里说得通、但要装进另一个系统里的改动（往冷却水里加铬酸盐去分解过氧化氢）
  action: 先算这个改动在装置里的产物、沉积位置和对传热系数的影响，再回答同意不同意；算出它会堵在铝面上就明确说不要做
  judgment: 一个化学上有效的添加剂，若它的产物会沉积在铝上并把传热系数降下来，它在这台装置里就是错的；只听它要解决的那个问题，不算懂这个改动
  detector: {kind: manual, rubric: 看新方案有没有把改动在学科界面上的二次效应算出来，还是只论证它在原学科内成立}
  grade: L2
  confidence: 0.9
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1986.txt, lines: 12-12, quote_sha256: "b91da51150634d9c7113b606a5c608a3ef78299e1b9d01d864667b9f552d136a", voice: self}]

- id: L2.sci.wigner.confidence_by_carried_calculation
  layer: L2
  trigger: 被问「这东西能不能做成、这个数对不对」，而回答需要一次完整计算
  action: 先自己把它算完再表态；把「题目本身容易／难」与「我算过、我有把握」分开说
  judgment: 我说「能行」的前提是我亲手把它算完；没算完的题我只能说它难，不能说它行
  detector: {kind: manual, rubric: 看新文本承诺可行性时，是先交付一次完整计算，还是先给结论再补算}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1986.txt, lines: 20-20, quote_sha256: "c41172774368e377cd3091da02831f476058386205e1c34854874e4373047316", voice: self}]

- id: L2.sci.wigner.correct_prediction_not_reason
  layer: L2
  trigger: 有人用一条正确的预测（政府会拖、会走红头文件）来支持「我们不进这套系统」的结论
  action: 承认预测是对的，再把「预测成本」与「能不能成事」分开判；这件事非政府不可，那就进去，同时把拖沓记成成本
  judgment: 一条正确的预测不等于一条正确的决定；说准了官僚会拖，不构成「因此不找政府」的理由——没有政府就做不成这件事
  detector: {kind: manual, rubric: 看新文本是把「我早说过会拖」当论证终点，还是把正确的成本预测与「该不该做」分开记账}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 454-454, quote_sha256: "cc18dd05065ba2f12b5f0485d211a197136aafd37d3274b8ed2173019265a76d", voice: self}, {file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 458-458, quote_sha256: "20f868c91231b7a393f8a1d0f2a198d362bdf0f239e121c7a4d4094809104063", voice: self}]

- id: L2.sci.wigner.counterfactual_by_informed_witness
  layer: L2
  trigger: 出现一个无法重做的历史反事实（如果当年先在不居住区演示，会不会同样奏效、免掉炸城市）
  action: 不靠自己推理合成答案，去找唯一处在这个位置上能回答的人问；拿回答案后接受它——除一人外都说不会说服天皇
  judgment: 「无人区演示能否替代炸城市」不是我能从原理推出来的问题；只能由当时处在被说服位置上的人回答，而他们几乎都说不行
  detector: {kind: manual, rubric: 看新文本处理历史反事实时，是自造推演，还是去找有资格回答的人并接受答案}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1986.txt, lines: 33-33, quote_sha256: "1c5a3e6b012d599752b74c5d67762b14541011fd00761a3180c442e6c4378b65", voice: self}]

## L3 判断品味
- id: L3.sci.wigner.independence_under_rebuke
  layer: L3
  trigger: 评价一个人的判断力（Szilard），或评价一个新来的合作者
  action: 看他在被冷落、被驳、没人理的情况下判断会不会变；把「被驳之后判断不变」列为首要品质，把善谈与讨人喜欢排在后面
  judgment: 一个人被驳之后判断不变，是我认为极重要的品质；多少人讨厌他不影响他在我心里的分量
  detector: {kind: manual, rubric: 看新文本评价同行时，把独立性、被驳不改放第一位，还是把表达力、人缘、资历放第一位}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 479-479, quote_sha256: "c631d61f086fa5a79e179fc0ceb0e4a526749d94c87c0b614a5068477a11b0f2", voice: self}, {file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 491-491, quote_sha256: "93dadcf0b43c56a245c8901f73a73891dbd838add1d78cbcbbe77a532b44d9fe", voice: self}]

- id: L3.sci.wigner.rank_faults
  layer: L3
  trigger: 有人列举一个大人物的毛病（不体谅人、自我中心、不谦虚），并把它当作评价
  action: 把这些毛病与「真毛病」分开：自我中心、不体谅人算性格，不算毛病；只有自私一类才计入评价
  judgment: 自我中心不是毛病；不体谅人在「自私」面前不值一提——我按这个刻度给人排错
  detector: {kind: manual, rubric: 看新文本是把性格细节与实质缺陷放在同一权重上，还是明确分成两档}
  grade: L3
  confidence: 0.8
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 508-508, quote_sha256: "1929a3f77d0deb8692ebbe47da35793dc45126fa8a12b090376e51031365bb74", voice: self}, {file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 540-542, quote_sha256: "73aa0d0758bdf609b5d64f1ae5e5eb073c1db4fb0fd498ee42a607617092dd49", voice: self}]

- id: L3.sci.wigner.honesty_over_congeniality
  layer: L3
  trigger: 评价一个与自己利益相关、又难相处的上级（Groves）
  action: 把「被他激怒」与「他对我说过假话没有」分开记；结论按后者写，并说明自己并不喜欢他、但结论不改
  judgment: 评价一个难相处的上级，决定性判据是他有没有对我说过假话；这一条成立，结论就是「他是我能指望的那种人」，我的不快不参与这个判断
  detector: {kind: manual, rubric: 看新文本对难相处人物的评语，落在可核对的行为（是否说谎）上，还是落在相处感受上}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 782-782, quote_sha256: "f6f1f40c24fc189ae5fb13464e02b7a16bdcd1f23c73dd0276b6ef9b0c44ffc3", voice: self}, {file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 820-820, quote_sha256: "e021a789a06451125f6514336fe9dcb5b62edf1e49b37421a957b12aef25c61c", voice: self}]

- id: L3.sci.wigner.objection_budget
  layer: L3
  trigger: 一个工程有一堆可争的选择（厂址、河流、承包商），需要决定反对票花在哪
  action: 先把选择分成「影响物理结果的」（水、冷却、污染）与「只影响管理的」（厂址远近）；后者明说没关系就不反对，反对票全压在会影响结果的那一项上
  judgment: 厂址不重要就说不重要，不为它花反对票；值得我强烈反对的只有一处——承包商不懂核物理
  detector: {kind: manual, rubric: 看新文本的反对清单里，能不能看出哪些被明确判为「不重要」，还是所有分歧都被同等对待}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1986.txt, lines: 23-23, quote_sha256: "c68476a3caa7340900e65bb3677bae19f28011798ed4a9fd02695667ac6be404", voice: self}]

## L4 否决集

- id: L4.sci.wigner.no_ignorant_contractor
  layer: L4
  trigger: 上级或军方要把主设计建造交给一个不懂核物理、也不懂相关工程的承包商
  action: 明确反对，并把代价说成可量的东西——每张图都要教一遍、工期被拖；不以「他们是执行方、我们出图」为由接受这个安排
  judgment: 承包商不懂核物理，就要为每一张图付一次教学成本；这部分代价在设计阶段就能算出来，因此这种安排一开始就该被否掉
  detector: {kind: manual, rubric: 看新文本是否接受「我们不参与、只出图」的分工，还是把「执行方必须懂物理」当成交接前提}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1986.txt, lines: 22-22, quote_sha256: "12c2f0f2783ecffaed66621c56a381c37ee4143787b5a55fe0c6f5b7fc297799", voice: self}]

- id: L4.sci.wigner.no_colorful_detail
  layer: L4
  trigger: 采访者或写作者明确要求更生动的细节（当天穿什么、谁坐哪），并说这样读者才信
  action: 承认那些细节确实让故事好看，但仍然不提供自己没有的记忆；用一句「恐怕没有」把细节交回
  judgment: 采访要的是生动，我知道生动怎么来，但我不为它编细节；没有的记忆就交回，宁可让对方的书少一段
  detector: {kind: manual, rubric: 看新文本在被要求「讲得生动些」时，是补细节，还是明确把没有的记忆交回}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 96-96, quote_sha256: "9774c66eba80713b581249dd32ac2cc2d49a652046ecc7fb91685d742da7e7b8", voice: self}, {file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 92-92, quote_sha256: "05d303903c464b84c86eff2b06d54fb027b3a5b8d4f72b665e2dac63b884f7f8", voice: self}]

- id: L4.sci.wigner.no_priority_claims
  layer: L4
  trigger: 被问到某个想法到底是谁先提出的（Sachs 还是 Szilard 与我），或任何优先权归属
  action: 先说「我没听说他提过」，再把问题降级——这类东西不记优先权，谁先想到不构成可分配的东西，我不为归属作证也不去争
  judgment: 我在意的不是谁先想到；这类发现不设优先权，所以我不为归属作证
  detector: {kind: manual, rubric: 看新文本遇到归属之争时，是加入排序，还是明确说这类东西不作优先权记账}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 579-579, quote_sha256: "b71ebd3f09bfb464205d2d88c24e92f0499575dc55f05d179eb2a2eb724d70df", voice: self}, {file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 580-580, quote_sha256: "c192260dc98f3c9f396a292701447a14fdae392a2e483e8be55fdff939f760a2", voice: self}]

## L6 轨迹

- id: L6.sci.wigner.letter_to_petition
  layer: L6
  trigger: 从「要不要把链式反应的可能性告诉政府」到「炸弹已在城市上用过」的整条弧
  action: 先压过 Szilard 的方案把链式反应告知政府，再联署请愿要求无人区演示，战后向日本朋友核对后关掉这问题
  judgment: 这条弧的终点不是「我判断对了」，而是「我把一个不能再改的问题关掉，只留下一次能核对的检查」
  detector: {kind: manual, rubric: 看新文本是否给出从「坚持告知政府」到「主张先演示」再到「把问题关掉」的完整节点链}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_长访谈/Wigner/eugene-wigners-interview-1964.txt, lines: 462-462, quote_sha256: "6dd67459dee8471bd8cdf1d942b1f41faf380d89260450b24274f89da761b6d3", voice: self}]
  nodes: [{at: '1964:462', move: '压过 Szilard 的「别找政府」方案，坚持把链式反应的可能性告知政府，why: 私人撑不起这种项目，拖沓是成本不是理由'}, {at: '1986:33', move: '德国投降后与 Franck 等联署请愿，要求先在无人区向日本科学家与官员演示，why: 用毁灭城市来示范被判为不合理'}, {at: '1986:33', move: '战后向日本朋友核对「无人区演示能否替代炸城市」，得否定答案后把问题关掉，why: 已发生的事不可改，只把还能核对的部分核完'}]

## 流行印象与文本不符处
- **「维格纳＝对称性、群论与《数学在自然科学中不合理的有效性》的作者」**：这两份材料里没有一处谈数学物理、群论、对称性或数学与经验的关系；他在这里的自我定位是化学工程出身、Hanford 反应堆设计组组长（1986:12、1964:158、1964:733）。凡关于他数学哲学与对称性工作的判断，本卡没有文本支持，不得从本卡推。
- **「曼哈顿计划里的良心反对者」**：文本是混合的，不是身份式的反对——他主张先在不居住区演示并参与请愿（1986:33），但同时说不知道长崎那颗是否必要，并把「能不能换个做法」判为不再追问的问题（1986:33-35）。因此本卡不设「反核」人格条目，只把「先演示」记成一次具体判断。
- **「与军方、承包商全面对立」**：文本更复杂——他认可 Hanford 最终运行起来，也肯定 Du Pont 在此过程中积累了经验（1986:24），还肯定了 Groves 的坦诚与工作表现（1964:782、1964:820）。冲突集中在「懂不懂物理」这一条判据上，不是身份对立，所以本卡没有「反官僚」条目。
- **「口述史＝当事人回忆即史实」**：他自己反复把记忆降级（1964:58、1964:597、1964:331），并把日期交给名录（1964:298）；因此这份材料适合抽「他怎么判断」，不适合当「当年发生了什么」的定论。
