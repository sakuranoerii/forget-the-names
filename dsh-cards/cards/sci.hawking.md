# 斯蒂芬·霍金 · sci.hawking
person: 斯蒂芬·霍金 / Stephen Hawking
portrait_id: sci.hawking
tier: B
group: 现代
lang: en
materials_note: "材料为四份本人文本：1966 年博士论文（OCR 严重破损，只取连续可辨段落）、1994 年三讲（含与 Penrose 的当面辩论，第一人称最密）、2013 年 KITP 讲演、2015 年 KTH 讲演；无自传、无书信、无访谈，故 L1 只到「他自己说知道什么/不知道什么」，不涉及生平与性格。"
sources:
  - 语料/大师_现代/Hawking/Hawking_PhD-thesis_Properties-of-expanding-universes_1966_Cambridge-Apollo.txt | Properties of Expanding Universes（博士论文，Cambridge Apollo 派生文本） | 1966 | S. W. Hawking
  - 语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt | The Nature of Space and Time（三讲及与 Penrose 的辩论） | 1994 | S. W. Hawking
  - 语料/大师_现代/Hawking/Hawking_Information-Preservation-and-Weather-Forecasting_arXiv-1401.5761.txt | Information Preservation and Weather Forecasting for Black Holes（KITP fuzz-or-fire 讲演） | 2014（2013 年讲演） | S. W. Hawking
  - 语料/大师_现代/Hawking/Hawking_The-Information-Paradox-for-Black-Holes_arXiv-1509.01147.txt | The Information Paradox for Black Holes（KTH 讲演） | 2015 | S. W. Hawking
anchor: lines
anchor_note: "锚定于派生文本，非原刊页码；1966 年论文按 OCR 派生文本记录行号和摘录校验值，未改正识别错误和词内空格；1994 年讲演的分式与页眉页码被压成行内碎片（如 16、41、33），引文一律取被这些碎片截断前后的完整句。"
retrieval_hooks:
  - 结果只差一个已知因子，我该先交付还是先停下？
  - 自己没有实验时，凭什么说一个结论可信？
  - 粗糙计算给出干净得出奇的结果，我该怎么处理？
  - 对手说「尺度不够，全部结论作废」，我该怎么答？
  - 一个方案破坏已确立的对称性，我该不该接受？
  - 理论没有独有的可检验预言，它还算科学吗？
voice_mix: self 36
disclaimer: "由公开讲演与论著抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开讲演/论著，非完整生平；不得当作传记使用。"

## L1 知识边界
- id: L1.sci.hawking.unresolved_factor
  layer: L1
  trigger: "一处半经典计算收尾，系数与已知的热力学结果只差一个数值因子"
  action: "他不停在「差个因子」上凑数：把「可能走错了路」与「漏掉了东西」两种状态同时写进讲稿，明确说自己此刻不知道是哪一种"
  judgment: "他判定差一个已知因子的结果还不能算结论（文本是 3/16 对 1/4，派生文本把两个分式拆成孤立的 16 与 41）；宁可公开停在未走通处，也不把系数调平后交付"
  detector: {kind: manual, rubric: "看他的结果与公认值差一个因子时，是否给出「我可能错在哪两种方式」并停在这里；事后把因子调平再宣布完成的，不命中"}
  grade: L2
  confidence: 0.85
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "2473-2475", quote: "I have tried to show the entropy of such a universe would be a quarter of the area of the event horizon at the time of maximum expansion.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "2477-2478", quote: "Obviously I’m either on the wrong track or I’m missing something.", voice: self}]
- id: L1.sci.hawking.untested_prediction
  layer: L1
  trigger: "要交代自己最著名预言的证据状态"
  action: "他直接写明该预言只是「原则上可检验」，并点出唯一可检验的对象（原初黑洞）在附近找不到"
  judgment: "他判定自己的核心结论至今没有观测支持；可检验性只到原则层面，理论自洽与他人接受都不算证据"
  detector: {kind: manual, rubric: "问他对自己的关键预言有没有观测证据；他把「原则上可检验」与「已被验证」分开说，并指出缺哪一项观测，即命中"}
  grade: L2
  confidence: 0.9
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "51-54", quote: "The other prediction, that black holes should radiate thermally, is testable in principle. All we have to do is find a primordial black hole. Unfortunately, there don’t seem many around in this neck of the woods.", voice: self}]

## L2 认知算子
- id: L2.sci.hawking.thermo_consistency
  layer: L2
  trigger: "只有经典与半经典结果、没有实验，却要判断「黑洞有熵、应当辐射」这一整包结论是否可信"
  action: "他先接住 Bekenstein 的熵正比于面积，并当场把它判成不自洽（低温热辐射向更热的黑洞净放热，违反广义第二定律），把矛盾留成必须被解决的问题；等直接计算给出热谱后，再把两条路线对上并归档"
  judgment: "他判定可信度来自两条独立路线在同一函数形式与同一系数上会合：热力学自洽要求热谱，场论计算给出热谱并定死 1/4；但他把顺序写成「consistency was restored when it was discovered」，不把自己说成先由矛盾推出了辐射"
  detector: {kind: manual, rubric: "看他给半经典结论作保时，是否同时给出（a）独立的第二条路线与（b）两路线在某个可比的量上对上；只有一条路线、或只以自洽性说辞作保的，不命中"}
  grade: L2
  confidence: 0.9
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "804-805", quote: "However this proposal was not consistent. If black holes have an entropy proportional to horizon area they should also have a non zero temperature proportional to surface gravity.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "828-829", quote: "One thus has heat flow from the low temperature thermal radiation to the higher temperature black hole.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "831-833", quote: "However, as we shall see in my next lecture, consistency was restored when it was discovered that black holes are sending out radiation that was exactly thermal. This is too beautiful a result to be a coincidence or just an approximation.", voice: self}]
- id: L2.sci.hawking.surprise_to_mechanism
  layer: L2
  trigger: "一个粗糙的计算给出干净得出奇的结果（恰好热谱），而没有任何理由要求它必须这么干净"
  action: "他先如实记下预期被推翻（原以为只有坍缩期的一次爆发），再把「奇迹」当成必须解释的现象，与 Hartle、Gibbons 去找结构原因（欧氏度规的周期性），而不是把它当巧合收下"
  judgment: "他判定「messy calculation 给出 exactly thermal」既不能算巧合也不能只算近似：找不到深层理由之前不把它当精确结论；找到理由之后才安心使用"
  detector: {kind: manual, rubric: "看他遇到超预期干净的结果时，是先拿来用，还是先追问「为什么必然如此」；只做数值符合性检查就收下的，不命中"}
  grade: L2
  confidence: 0.9
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1044-1047", quote: "When I first studied this effect in 1973 I expected I would find a burst of emission during the collapse but that then the particle creation would die out and one would be left with a black hole that was truely black. To my great surprise I found that after a burst during the collapse there remained a steady rate of particle creation and emission.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1068-1070", quote: "When I made my original discovery of radiation from black holes it seemed a miracle that a rather messy calculation should lead to emission that was exactly thermal. However, joint work with Jim Hartle and Gary Gibbons uncovered the deep reason.", voice: self}]
- id: L2.sci.hawking.keep_curvature_small
  layer: L2
  trigger: "对手以「Planck 尺度物理未知」为由，宣布黑洞信息问题上的半经典结论全部不可靠"
  action: "他不去争 Planck 尺度，改设计一个视界外曲率处处远小于 Planck 尺度的情形（大质量黑洞成对产生），使论证只依赖已算得出的微扰展开"
  judgment: "他判定结论的可靠域由曲率与 Planck 尺度之比决定：曲率处处小，忽略三阶及以上微扰的近似就成立，「信息会丢」才是可靠结论；把结论锁在自己算得了的区内，比宣称普适更可信"
  detector: {kind: manual, rubric: "看他面对「尺度不够就全不算」的反对时，是否把主张改写成在某个可算区域内成立、并说明该区域为何近似有效；坚持普适或直接改口的，都不命中"}
  grade: L2
  confidence: 0.9
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1417-1419", quote: "However, I shall describe a thought experiment with black holes in which information seems to be lost yet the curvature outside the horizons always remains small.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1630-1632", quote: "This means the approximation I have made of ignoring cubic and higher terms in the perturbations should be good. Thus the conclusion that information can be lost in black holes should be reliable.", voice: self}]
- id: L2.sci.hawking.symmetry_constraint
  layer: L2
  trigger: "一个方案（防火墙、残余、事件视界）只靠新物理就能自圆其说，代价是破坏一条已确立的对称性"
  action: "他把 CPT 不变性与 AdS/CFT 的幺正性当硬约束，先写成对过程（黑洞蒸发与纯辐射凝聚互为时间反演），再由反演对称直接划掉与对称性冲突的选项"
  judgment: "他判定：若量子引力 CPT 不变，则残余、事件视界与防火墙三者一起被排除；不需要先算出细节，对称性本身就是否决依据"
  detector: {kind: manual, rubric: "看他对新方案的否决是否给出「它破坏哪条已确立的对称性/对偶」；只会说「这不自然」或「还没算出来」的，不命中"}
  grade: L2
  confidence: 0.9
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_Information-Preservation-and-Weather-Forecasting_arXiv-1401.5761.txt", lines: "70-73", quote: "By CPT the time reverse will be the CP conjugate. This shows that, in this situation, the evaporation of a black hole is the time reverse of its formation (modulo CP), though the conventional descriptions are very different. Thus if one assume quantum gravity is CPT invariant, one rules out remnants, event horizons, and firewalls.", voice: self}]
- id: L2.sci.hawking.redefine_object
  layer: L2
  trigger: "一个悖论四十年解不开，而争论各方都在保留原对象定义的前提下加新物理"
  action: "他改对象而不加物理：否认事件视界（只承认持续有限时间的表观视界），把黑洞重新定义为引力场的亚稳束缚态，并把信息损失归给「用光滑 Kerr 近似混沌内部」这一步"
  judgment: "他判定悖论卡在定义与近似上，而不是缺新定律：去掉「有东西永远出不来」的事件视界、承认内部混沌被 Kerr 抹平之后，丢失就是近似的产物而非物理"
  detector: {kind: manual, rubric: "看他在长期无解的悖论里是否先检查「争论对象与所用近似本身是否出错」；只在既有定义上叠加新物理的，不命中"}
  grade: L2
  confidence: 0.85
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_Information-Preservation-and-Weather-Forecasting_arXiv-1401.5761.txt", lines: "82-85", quote: "The absence of event horizons mean that there are no black holes - in the sense of regimes from which light can’t escape to infinity. There are however apparent horizons which persist for a period of time. This suggests that black holes should be redefined as metastable bound states of the gravitational field.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_Information-Preservation-and-Weather-Forecasting_arXiv-1401.5761.txt", lines: "88-92", quote: "The no hair theorems imply that in a gravitational collapse the space outside the event horizon will approach the metric of a Kerr solution. However inside the event horizon, the metric and matter fields will be classically chaotic. It is the approximation of this chaotic metric by a smooth Kerr metric that is responsible for the information loss in gravitational collapse.", voice: self}]

## L3 判断品味
- id: L3.sci.hawking.topological_robustness
  layer: L3
  trigger: "要判断一个只由半经典近似得到的量，在更基础的理论里会不会原样保留"
  action: "他检查这个量挂在什么结构上：若熵与拓扑不变量（Euler 数）相连，就把它记为「换理论也不会消失」，并另写一句可复述的信念（引力熵不会消失）"
  judgment: "他判定半经典结果的存活概率由「挂靠物」决定：挂在拓扑不变量上的量比挂在近似细节上的量可信；这是他在没有实验时为结论排可信度的方式"
  detector: {kind: manual, rubric: "看他对半经典结果长期下注时，理由是不是「它挂在拓扑/不变量上」；只以「算出来就是这个数」为理由的，不命中"}
  grade: L3
  confidence: 0.85
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1405-1407", quote: "Leaving out the surface term on the horizon reduces the action by one quarter the area of the horizon, which is just the intrinsic gravitational entropy of the black hole.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1624-1625", quote: "I believe that gravitational entropy won’t disappear even if we have to go to a more fundemental theory of quantum gravity.", voice: self}]
- id: L3.sci.hawking.laws_everywhere
  layer: L3
  trigger: "要给宇宙选初始/边界条件，而通行态度是「开端属于形而上学或宗教，不归科学」"
  action: "他先排掉这个态度：若定律可在开端失效，就没有理由不在任何地方失效，预言能力会整体消失；因此只对非奇异度规作路径积分，并要求边界条件本身是一条定律"
  judgment: "他判定「科学理论」的门槛是定律处处成立（包括开端），并称此为民主原则：不能让某些点比其他点更平等；边界条件必须由原理给出，而不是留白"
  detector: {kind: manual, rubric: "看他给宇宙学边界条件时，是否要求它满足「定律处处成立」，而不是接受「开端不可问」；把边界条件当自由参数的，不命中"}
  grade: L2
  confidence: 0.9
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1691-1693", quote: "Although many people welcomed this conclusion, it has always profoundly disturbed me. If the laws of physics could break down at the begining of the universe, why couldn’t they break down any where.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1697-1698", quote: "The only way to have a scientific theory is if the laws of physics hold everywhere including at the begining of the universe.", voice: self}]
- id: L3.sci.hawking.exhaustive_no_finetuning
  layer: L3
  trigger: "同一套量子引力框架下有两种都说得通的边界选择（渐近欧氏 vs 紧致无边界）"
  action: "他先断言自然选择「只有两个」，再检查第一项在宇宙学测量下是否实际退化：非连通的紧致分支会主导有限区域的概率，于是渐近欧氏的结果与无边界几乎相同"
  judgment: "他判定好形式的标准是选择几乎被迫：两种出发点给出同一答案时，就取不需要额外假设的那个；这同时说明无边界不是凭空假设，而是被论证逼出来的"
  detector: {kind: manual, rubric: "看他面对两个并列方案时，是否先穷举「自然选项」再论证其中一个退化或占优；直接凭偏好选一个的，不命中"}
  grade: L3
  confidence: 0.85
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1720-1722", quote: "There are two, and only two, natural choices. The first is metrics that approach the flat Euclidean metric outside a compact set. The second possibility is metrics on manifolds that are compact and without boundary.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1801-1805", quote: "Thus, even if one took the path integral for cosmology to be over all asymptotically Euclidean metrics, the effect would be almost the same as if the path integral had been over all compact metrics. It therefore seems more natural to take the path integral for cosmology to be over all compact metrics without boundary, as Jim Hartle and I proposed in 1983.", voice: self}]
- id: L3.sci.hawking.symmetry_taste
  layer: L3
  trigger: "同行（Penrose）提出一个能解释时间两端不对称的边界假设，代价是放弃 CPT 不变性"
  action: "他先查代价：该假设不 CPT 不变；再查解释力：Weyl 张量若严格为零，宇宙会永远严格均匀各向同性，涨落与星系都无从产生；因此只接受对方的问题意识，不接受其做法"
  judgment: "他判定不能为了让一个现象好看就丢对称性（unless there are compelling reasons to give them up）；正确做法是把「Weyl 张量在一端小」当成待推出的结论，而不是设成条件"
  detector: {kind: manual, rubric: "看他评审他人假设时是否先算「破坏了什么对称性、换来什么解释力」；只被解释力说服而不计对称性代价的，不命中"}
  grade: L2
  confidence: 0.85
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "2538-2540", quote: "I think Roger’s proposal is Weyl in more than one sense of the word. First, it is not CPT invariant. Roger sees this as a virtue but I feel one should hang on to symmetries unless there are compelling reasons to give them up.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "2541-2543", quote: "Second, if the Weyl tensor had been exactly zero in the early universe it would have been exactly homogeneous and isotropic and would have remained so for all time.", voice: self}]

## L4 否决集
- id: L4.sci.hawking.firewall_veto
  layer: L4
  trigger: "同行提出「视界处有高能防火墙」，作为信息悖论最保守的解法"
  action: "他给三条否决理由：视界位置不是局部确定的，而是依赖时空的未来；正则化能动张量在 Unruh 态本就正则，发散来自态的选择与减法；防火墙还会破坏 CPT"
  judgment: "他判定防火墙不成立，否决理由可逐条复核（So no firewalls.）：先检查发散是不是态选择、坐标或定义造成的假象，再谈要不要新物理"
  detector: {kind: manual, rubric: "看他遇到「必须引入新高能结构」的方案时，是否先排查态选择、坐标与定义造成的假象；直接接受新结构的，不命中"}
  grade: L1
  confidence: 0.9
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_Information-Preservation-and-Weather-Forecasting_arXiv-1401.5761.txt", lines: "43-45", quote: "First, if the firewall were located at the event horizon, the position of the event horizon is not locally determined but is a function of the future of the spacetime.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_Information-Preservation-and-Weather-Forecasting_arXiv-1401.5761.txt", lines: "51-54", quote: "The energy momentum tensor of the ingoing radiation is singular on the past horizon but is regular on the future horizon. Thus the energy momentum tensor is regular on the horizon in the Unruh state. So no firewalls.", voice: self}]
- id: L4.sci.hawking.planck_excuse_veto
  layer: L4
  trigger: "争论对手用「黑洞缩到 Planck 尺度时量子引力会崩、一切结论作废」来挡回半经典结论"
  action: "他不接受这个挡箭牌：把对方的说法原样复述（all bets will be off），然后不改主张、只改设定，把论证搬到他算得了的大黑洞情形"
  judgment: "他判定「未知尺度」只能当划定可靠域的理由，不能当否决理由；拿不可知的紫外物理去否掉一个红外可算的结论，是偷换"
  detector: {kind: manual, rubric: "看争论中谁把「那里我们不知道」当结论使用；把它当可靠域边界而非否决依据的，是命中"}
  grade: L2
  confidence: 0.9
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1412-1414", quote: "This idea is anathema to most particle physicists who are a very conservative lot and want to make everything like Yang-Mills theory.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1415-1417", quote: "But they would claim that when the black hole loses mass and gets down to the Planck size, quantum general relativity will break down and all bets will be off.", voice: self}]
- id: L4.sci.hawking.testability_veto
  layer: L4
  trigger: "评价一个被广泛追捧的理论纲领（弦理论、超引力）"
  action: "他先看有没有独有且可检验的预言，再看共同体的态度变化是否由证据驱动；他记录「一年之内所有人改口」这种现象，并指出超引力必发散从未被真正算出"
  judgment: "他判定没有独有可检验预言的理论，其科学性本身成问题（Is mathematical beauty and completeness enough...）：数学美与完备不能代替预言，集体转向也不是证据"
  detector: {kind: manual, rubric: "看他评价理论纲领时是否要求「别人给不出的可检验预言」，并把集体转向记为时尚而非证据；以流行度或数学美为主要论据的，不命中"}
  grade: L2
  confidence: 0.9
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "44-46", quote: "One year everyone believed that supergravity was finite. The next year the fashion changed and everyone said that supergravity was bound to have divergences even though none had actually been found.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "60-63", quote: "If this is true it raises the question of whether string theory is a genuine scientific theory. Is mathematical beauty and completeness enough in the absence of distinctive observationally tested predictions. Not that string theory in its present form is either beautiful or complete.", voice: self}]
- id: L4.sci.hawking.ad_hoc_boundary_veto
  layer: L4
  trigger: "一个假设（Weyl 张量在宇宙一端为零）能对上观测，但只是被设成条件"
  action: "他承认对方指出了一个真差别，但拒绝把它当边界条件；要求从更基本原理（无边界提案）把它推出来，并说明推出后它只是「尽可能接近零」而非严格为零"
  judgment: "他判定「能拟合」不等于「可接受」：为对上数据而设的条件都是 ad hoc；合格的条件必须由更基本原理蕴含，并顺带解释涨落"
  detector: {kind: manual, rubric: "看他对「设成这样就能对上数据」的方案是否要求给出推导来源；接受特设条件并称其为理论的，不命中"}
  grade: L2
  confidence: 0.9
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "2553-2556", quote: "Despite all this, I think Roger has put his finger on an important difference between the two ends of time. But the fact that the Weyl tensor was small at one end should not be imposed as an ad hoc boundary condition, but should be deduced from a more fundamental principle, the no boundary proposal.", voice: self}]
- id: L4.sci.hawking.genericity_veto
  layer: L4
  trigger: "同行（Lifshitz–Khalatnikov）发表「一般解不会有奇点」的证明，结论与自己的路线相反"
  action: "他先定位证明的承重点：整个论证依赖「带奇点的那个解代表一般解」这一步，而对方对代表性没有给证明；再补一条反证：其解是双向坍缩到 1-面，一般情形应为单向坍缩到 2-面"
  judgment: "他判定该证明不成立，理由不是结论相反，而是缺了承重的一步；且这一步后来被 Penrose 的闭合俘获面论证否证"
  detector: {kind: manual, rubric: "看他评审同行证明时，是否先找出「整条证明靠哪个未证前提」；只对比结论或只挑计算错误的，不命中"}
  grade: L2
  confidence: 0.85
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_PhD-thesis_Properties-of-expanding-universes_1966_Cambridge-Apollo.txt", lines: "4290-4292", quote_sha256: "5c9acc1ae47ba38fe1eb202205a9d58c82aa3be65e3f901448e7fc10b8a3040b", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_PhD-thesis_Properties-of-expanding-universes_1966_Cambridge-Apollo.txt", lines: "4294-4300", quote_sha256: "bb85c804199f9202f9dcf537e2c68048c4a7e348875c79242b3a0ad7a822ac90", voice: self}]

## L6 轨迹
- id: L6.sci.hawking.area_to_information
  layer: L6
  trigger: "一个贯穿一生的追问：没有实验、只有半经典计算时，结论凭什么可信，又凭什么被撤回"
  action: "他按「证一般性→与热力学并置→用不自洽逼出必要结论→给结论划可靠域→更强外部约束出现后改口」的次序推进，从 1965 年的奇点定理走到 2015 年的超平移"
  judgment: "他把可信度押在「两条独立路线会合」与「近似在其可靠域内成立」上；改口的依据不是论战输赢，而是出现了更强的外部约束（AdS/CFT 幺正性、CPT）——他要的是让旧结论的支柱本身塌掉"
  question: "没有实验、只有半经典计算时，一个结论凭什么算可信，又凭什么被撤回？"
  nodes: [{at: "1965-1970", move: "与 Penrose 用因果结构/俘获面证奇点定理，把「奇点」从特定解的毛病变成一般结论", why: "没有实验可做，只能证「扰动也去不掉」"}, {at: "1973", move: "把面积定理与热力学第二定律并置，接住熵正比于面积，用热流反向的不自洽把辐射变成必须兑现的要求；随后算出恰好热谱并定出 1/4", why: "单靠计算不足以定可信度，需要第二条独立路线在同一系数上会合"}, {at: "1974-1976", move: "以「视界外曲率始终小」的思想实验宣称信息会丢，并把结论限制在近似成立的区域", why: "把主张锁在自己算得了的范围内，避开 Planck 尺度的未知"}, {at: "1990s", move: "撤回「宇宙收缩时时间箭头反转」的论文，接受 Page 与 Laflamme 的论证：收缩不会回到光滑态", why: "对方给的是机制而非表态，旧结论的物理图像被换掉"}, {at: "2004-2014", move: "接受 AdS/CFT 的幺正性、撤回信息丢失；并进一步否认事件视界，只留表观视界与「亚稳束缚态」的黑洞定义", why: "外部约束变强后，旧结论赖以成立的「视界」本身被拆掉"}, {at: "2015", move: "改用视界超平移把信息存成全息印记：原则上可恢复、实践上仍丢失", why: "保留「实用上丢失」这个可操作内容，同时放弃非幺正"}]
  detector: {kind: manual, rubric: "看他的改口是否伴随「旧结论的支柱被拆掉」，而不是仅被说服；新说法是否保留了旧说法里可操作的经验内容"}
  grade: L2
  confidence: 0.85
  evidence: [{file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "461-462", quote: "Between 1965 and 1970 Penrose and I used the techniques I have described to prove a number of singularity theorems.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "1049-1051", quote: "This was just what was required to make consistent the idea that a black hole had an entropy proportional to the area of its event horizon.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt", lines: "2572-2573", quote: "I wrote a paper claiming that the arrow of time would reverse when the universe contracted again.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Information-Paradox-for-Black-Holes_arXiv-1509.01147.txt", lines: "31-33", quote: "This was because one could not measure the quantum state of what fell into the black hole. The loss of information would have meant the outgoing radiation is in a mixed state and the S-Matrix was non-unitary.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Information-Paradox-for-Black-Holes_arXiv-1509.01147.txt", lines: "34-35", quote: "Since the publication of that paper, the AdS/CFT correspondence has shown there is no information loss.", voice: self}, {file: "语料/大师_现代/Hawking/Hawking_The-Information-Paradox-for-Black-Holes_arXiv-1509.01147.txt", lines: "66-68", quote: "The supertranslations form a hologram of the ingoing particles. The varying shifts along each generator of the horizon leave an imprint on the outgoing particles in a chaotic but deterministic manner. There is no loss of information.", voice: self}]

## 流行印象与文本不符处
- 「霍金辐射是他为了解释信息悖论才提出的」：不符。1973 年他的预期是「只有坍缩期一次爆发、之后归于真正的黑」，结果是稳态热发射（Hawking_The-Nature-of-Space-and-Time_arXiv-hep-th-9409195.txt:1044-1047）；而「信息会丢」的主张出自更晚的《Breakdown of Predictability in Gravitational Collapse》（同文本:29-31），时间与动机都反了。
- 「黑洞熵是霍金的发现」：不符。文本写的是 Bekenstein 先提议熵正比于面积并给出广义第二定律，他当时判定该提议不自洽（同 1994 文本:793-805）；他的贡献是把这个不自洽变成「必须辐射」的压力，并在算出热谱后定出系数 1/4（同文本:831-833、1049-1051）。
- 「他是由热力学不自洽预先推出霍金辐射的」：不符。他自己的措辞是事后式：consistency was restored when it was discovered that black holes are sending out radiation that was exactly thermal（同 1994 文本:831-832）。把矛盾当压力与把矛盾当预言是两件事，文本只支持前者。
- 「他晚年承认信息守恒，是被同行论战说服改口」：半不符。改口的直接依据是 AdS/CFT 这个外部结果（1509 文本:34-35），不是谁辩赢；且他保留「实践上信息仍丢失」（同文本:80），2014 年更进一步否认事件视界存在（1401 文本:82-85），比「认输」更激进。
- 「他是反主流的激进派」：不符。他自己划线：Although I’m regarded as a dangerous radical by particle physicists for proposing that there may be loss of quantum coherence I’m definitely a conservative compared to Roger.（1994 文本:27-29）他在方法上保守：不放弃连续统理论（同文本:34-35）、不轻弃对称性（同文本:2538-2540）、以可检验预言划线否决弦理论（同文本:60-63）。