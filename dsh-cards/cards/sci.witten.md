# 爱德华·威滕 · sci.witten

person: 爱德华·威滕 / Edward Witten / 1951–（生卒年非本材料覆盖，取自通识）
portrait_id: sci.witten
tier: B
lang: en
group: sci
materials_note: 三份单一作者公开讲义/导论：2015 拓扑相三讲（arXiv:1510.07698）、2018 信息论短导论（arXiv:1805.11965）、2024 黑洞热力学讲义（arXiv:2412.16795）；无自传、无访谈、无书信、无青年期材料。2015/2018 文本用第一人称单数「I」给取舍与理由，可直接取用；2024 黑洞讲义全篇无「I」，只有作者性 we 与被动语态（单作者讲义、无共同署名与团队分工表述，故这条 we 按本人视角读，不作团队视角处理）。据此定 tier B：L1 只收他对自己讲义范围与解释程度的两处自评；L6 仅 1 条，且明确是跨文本可见的重心迁移，不是生平轨迹 换名检验：保留条目均绑定其弦论/拓扑场论工作的具体判据（固定哪个量、由哪条定理裁定、简化在哪个极限合法），替换为任意理论物理学家后不成立；未删条目。
sources:
- 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt | Three Lectures on Topological Phases of Matter | 2015 | E. Witten（arXiv:1510.07698，PSSCMP/PiTP 暑期学校讲义）
- 语料/大师_现代/Witten/Witten_A-Mini-Introduction-to-Information-Theory_arXiv-1805.11965.txt | A Mini-Introduction To Information Theory | 2018 | E. Witten（arXiv:1805.11965）
- 语料/大师_现代/Witten/Witten_Introduction-to-Black-Hole-Thermodynamics_arXiv-2412.16795.txt | Introduction to Black Hole Thermodynamics | 2024 | E. Witten（arXiv:2412.16795，讲义）
anchor: lines
anchor_note: 锚定于派生文本，非原刊页码；lines 指 .txt 的行区间，引文已把跨行换行压成单空格（连续空白压一），可按此口径逐条复算
voice_mix: self 23
retrieval_hooks:
- 一个理论该用严格数学还是逐阶微扰来推进？
- 取极限之前，该先固定哪个量？
- 数学严格性与物理洞见冲突时，怎么排序？
- 先猜后证：一个猜想该由哪条定理来裁定？
- 同行结论对但论证不对，该怎么评价？
- 把一个真实系统换成简化模型，什么时候算合法？
disclaimer: 由可公开查阅的文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开讲演/论著，非完整生平；不得当作传记使用。

## L1 知识边界

- id: L1.sci.witten.lectures_are_learning_not_authority
  layer: L1
  trigger: 有人要把这三份讲义当作该领域的权威综述或前沿定论引用
  action: 把他的讲义先定性：新意很少、只是「我所能理解的」那一部分，并把覆盖面限在非相互作用电子的拓扑能带理论，分数量子霍尔只算短介绍
  judgment: 在这份文本的口径里，它是学习性综述而非新结果总结；卡内结论的效力上限是「他当时能理解的部分」，不能外推成他对自己未覆盖方向的立场
  detector: {kind: manual, rubric: 看他是否在开篇先自评新意量与覆盖面、再进入内容；若只读正文不读这段，会系统性高估该文本的权威等级}
  grade: L1
  confidence: 0.9
  evidence: [{file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 73-74, quote: These lectures contained very little novelty; I simply explained what I have been able to understand of a fascinating subject., voice: self}, {file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 77-78, quote: I mostly concentrated on phases of matter that can be understood in terms of noninteracting electrons and topological band theory., voice: self}]

- id: L1.sci.witten.declines_complete_explanation
  layer: L1
  trigger: 讲到他自己承认还没完全处理的题目（分数量子霍尔的量子处理）
  action: 明说本讲不做完整解释、只讲几点基本点，并把「为什么此前能不做量子处理」的理由单独交代出来，而不是用一般论述把缺口填满
  judgment: 他给「未掌握」的题目标了硬上限：可以给若干基本点与几何选择上的理由，但不声称完整解释
  detector: {kind: manual, rubric: 看他遇到自己未完全处理的部分，是否先划出「不解释」的边界并说明前提，而不是提高抽象度把缺口盖过去}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 2117-2118, quote: 'I will not attempt a complete explanation in this lecture, but will explain a few basic points.', voice: self}]

## L2 认知算子

- id: L2.sci.witten.invariant_on_simplest_case_first
  layer: L2
  trigger: 遇到一条整体定理（Nielsen-Ninomiya：各坏点上 winding number 之和为 0），需要决定从哪儿算起
  action: 先不建一般理论，直接在相对论 Dirac 哈密顿量上把 winding number 显式算出来；算完再问「这条定理怎么证」，并挑一个 down-to-earth 的积分公式证法
  judgment: 他的顺序是「先在能算的最简情形上把不变量算出来 → 再问定理怎么证 → 优先用初等可算的证法」，不是先搭一般形式体系再补例子
  detector: {kind: manual, rubric: 看新文本里遇到不变量或整体定理时，第一步给的是显式例子与数值，还是定义与一般框架}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 343-345, quote: 'Before developing any general theory, let us see what the winding number is in the case of the relativistic Dirac Hamiltonian H = ±~σ · p~, where the sign is the fermion chirality.', voice: self}, {file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 367-369, quote: 'How does one prove that the sum of the winding numbers is 0? One rather down-to-earth method is as follows.', voice: self}]

- id: L2.sci.witten.pick_the_held_fixed_before_limit
  layer: L2
  trigger: 要用 G→0 这种极限去为一条推导（霍金辐射的平衡论证）作辩护，而极限下 rS 与 M 不能同时固定
  action: 先写清该固定谁再取极限：由 rS = 2GM 指出二者无法同固定，选定固定 rS，并把霍金温度改写成 rS 的函数、说明质量按 rS/2G 发散
  judgment: 极限有没有意义取决于有没有先声明固定量；固定 rS 才与「在确定的、存在 G→0 极限的时空里工作、不计量子引力圈图」那条推导自洽
  detector: {kind: manual, rubric: 看他用极限为结论辩护时，是否先明确固定量、并给出为什么不能同时固定的关系式，而不是只说「在某某极限下」}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/大师_现代/Witten/Witten_Introduction-to-Black-Hole-Thermodynamics_arXiv-2412.16795.txt, lines: 1085-1088, quote: 'To see this most clearly, we have to decide what we want to keep fixed as G → 0. There is a factor of G in the relation rS = 2GM between the Schwarzschild radius rS and the mass M , so we cannot keep them both fixed as G → 0. In studying black holes, it is more natural to keep rS fixed as G → 0.', voice: self}]

- id: L2.sci.witten.pick_regime_where_difficulty_vanishes
  layer: L2
  trigger: 要处理一个原则上必须做全量子处理的问题（分数量子霍尔），而完整量子化做不动
  action: 先选无限或半无限圆柱这个几何，使许多问题不必量子处理；把变量 a 当作常数而非量子变量使用，并明确只有紧凑样品才必须量子化 a
  judgment: 先算哪个极限/几何，判据是「在这个选择下哪些困难消失、又丢掉了什么」；不是先解最一般情形
  detector: {kind: manual, rubric: 看他进入硬计算前是否先选一个使困难消失的几何或极限，并明说该选择丢掉了什么、在什么情形下必须放弃它}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 2124-2126, quote: 'This is possible on an infinite or semi-infinite cylinder, but in the case of a compact sample we do need to treat a quantum mechanically.', voice: self}]

- id: L2.sci.witten.semirealistic_model_legitimizes_idealization
  layer: L2
  trigger: 前文推导用了一个明显过简的假设（信号从视界自由传播到远处、无反射）
  action: 先举一个 3+1 维的半现实模型使该简化精确成立（磁荷黑洞 + 无质量带电费米子场，最低分波等价于 1+1 维无质量费米子，其出射手征分量正好具备第 3 节假设的性质），再回头处理一般情形的势垒与反射
  judgment: 简化不是靠「大致如此」被接受，而是先找出让它在现实模型里恰好成立的机制；随后必须承认一般情形更复杂
  detector: {kind: manual, rubric: 看他为一条简化辩护时，给的是一个使简化精确成立的现实模型，还是只给量级/直觉论证}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/大师_现代/Witten/Witten_Introduction-to-Black-Hole-Thermodynamics_arXiv-2412.16795.txt, lines: 742-744, quote: 'First of all, it is possible in 3+1 dimensions to have a semirealistic model that leads precisely to the analysis in section 3.', voice: self}]

- id: L2.sci.witten.derive_from_deeper_quantity
  layer: L2
  trigger: 手上有一个已被「解释」说服、但尚未证明的性质（互信息非负）
  action: 不直接证它；先把相对熵这个更基本的量引进来、建立它的性质，再由它推出互信息非负
  judgment: 一个命题值不值得证，取决于能不能从更深的量推出来；能推就不单独证——这是他分配证明工作量的方式
  detector: {kind: manual, rubric: 看他是否把「可直接证」的命题改写成「从更基本的量推出」，并写出改换的理由}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/Witten/Witten_A-Mini-Introduction-to-Information-Theory_arXiv-1805.11965.txt, lines: 255-256, quote: 'One can prove this directly but instead I want to deduce it from the properties of one more quantity, the relative entropy.', voice: self}]

- id: L2.sci.witten.intuition_waits_for_theorem
  layer: L2
  trigger: 量子情形下经典直觉（观测 B 与 C 至少不亚于只看 B）与形式定义 I(A; B) = SA − SAB + SB 是否一致，事前不明
  action: 先明说 a priori 不清楚形式定义会与直觉一致，再引相对熵单调性这条 subtle result 作为裁定；并在另一处把该单调性称作 something of a miracle，标注它没有被直觉解释
  judgment: 直觉不是证据：先猜（hope）再等定理裁定；而「miracle」这个措辞说明他连裁定成立后仍不认为直觉解释了它
  detector: {kind: manual, rubric: 看他遇到直觉与形式定义冲突时，是否先声明不清楚、再点名哪条定理裁定，而不是直接写「显然成立」}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/Witten/Witten_A-Mini-Introduction-to-Information-Theory_arXiv-1805.11965.txt, lines: 1022-1024, quote: 'Quantum mechanically, it is just not clear a priori that the formal definition I(A; B) = SA − SAB + SB will lead to something consistent with that intuition. The rather subtle result of monotonicity of relative entropy [10] shows that it does.', voice: self}, {file: 语料/大师_现代/Witten/Witten_A-Mini-Introduction-to-Information-Theory_arXiv-1805.11965.txt, lines: 961-963, quote: 'Monotonicity of quantum relative entropy is something of a miracle, because, as there is no such thing as a joint probability distribution for general quantum observables, the intuition behind the classical statement is not applicable in any obvious way.', voice: self}]

## L3 判断品味
- id: L3.sci.witten.formalism_investment_by_genericity
  layer: L3
  trigger: 决定要不要投入拓扑量子场论这种不依赖度规的形式体系去描述一个系统，而不是继续做能带/微扰计算
  action: 先用「没有度规出现」把该形式体系识别出来，再给投入理由：长距离上「大多数 gapped 系统变平凡」只是通常情形，更一般地 gapped 系统可以给出非平凡 TQFT，分数量子霍尔就是这种情形
  judgment: 一个形式体系值得投入的判据不是它漂亮或强大，而是它覆盖的是 generic 情形而非特例；能带语言覆盖不到的那类系统，才值得换 TQFT
  detector: {kind: manual, rubric: 看他为一个形式体系站台时，给的理由是「它更一般、不可替代」还是「它更漂亮、更强大」}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 2132-2135, quote: 'A noteworthy fact is that there is no metric tensor in sight, and therefore what we are trying to describe is a “topological quantum field theory.”', voice: self}]

- id: L3.sci.witten.principle_clarity_ranks_above_power
  layer: L3
  trigger: 两条推导/两种解释都在手：一条底层原则清楚但不够强，另一条更强却基础不清（洛伦兹号差 vs 欧几里得号差；技术性反常分析 vs 物理机制）
  action: 把原则清楚的那条排在前面并写出理由；同时明说强大方法的缺陷（基础不那么清楚），并把技术分析替换成「几个可能更物理的解释」、分到两讲去讲
  judgment: 排序是：物理原则/机制清楚者优先，技术或形式上的强大者其次；给替代解释时用 possibly 留余量，不把更物理的说法说成定论
  detector: {kind: manual, rubric: 看他安排讲解顺序或解释方式时，给的排序依据是「原则是否清楚」，并是否主动标出强大方法的未明之处}
  grade: L3
  confidence: 0.9
  evidence: [{file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 1756-1758, quote: 'Instead of giving a technical analysis of field theory anomalies to explain how this works, I will give a couple of possibly more physical explanations – one today and one in Lecture Three.', voice: self}]

- id: L3.sci.witten.two_routes_agree_but_explanation_open
  layer: L3
  trigger: 一条基础不清的路线（欧几里得路径积分）算出了与另一条路线一致的结果
  action: 先承认它没有态计数解释（拓扑是 R2 × S2 而非 W × S1）、并承认洛伦兹号差也没解释简并度，仍把「两条独立路线一致」列为相信它正确的最强理由；随后指出两条路线都未解释 e^{A/4G} 这一巨大简并
  judgment: 承认一条方法的标准是独立路线一致；但一致只买到「结果可信」，买不到「解释成立」——算对了不等于解释了态计数
  detector: {kind: manual, rubric: 看他是否在「两法一致」之后仍保留对该方法的解释性保留，还是一致即全盘接受}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/Witten/Witten_Introduction-to-Black-Hole-Thermodynamics_arXiv-2412.16795.txt, lines: 2167-2169, quote: The fact that the results deduced in Lorentz signature agree with what is found in the Euclidean derivation is one of the strongest reasons to believe that the Euclidean approach is correct., voice: self}]

- id: L3.sci.witten.credit_result_but_not_argument
  layer: L3
  trigger: 评价同行的一条经典提案（Bekenstein 的 S ∝ A/4G）
  action: 先指出从该角度看任意单调函数（如 (A/G)^2）都同样可行，再用爱因斯坦作用量的 1/G 标度把线性定死；落一句「这是 Bekenstein 的原提案，但肯定不是原来的逻辑」
  judgment: 评价同行时把「结论正确」与「原论证成立」分开记账：结论被保留，原逻辑不被替它背书；certainly 一词表明他把这件事当作确定的事实来写
  detector: {kind: manual, rubric: 看他引用前人结果时，是否区分「结论被接受」与「原论证被接受」，还是用结论的正确性顺带承认其论证}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/Witten/Witten_Introduction-to-Black-Hole-Thermodynamics_arXiv-2412.16795.txt, lines: 1834-1835, quote: 'This was Bekenstein’s original proposal, though certainly not the original logic.', voice: self}]

## L4 否决集

- id: L4.sci.witten.reject_nongeneric_mechanism
  layer: L4
  trigger: 一条从相对论角度看很自然的相变路径（狄拉克费米子质量穿过 0 连接普通绝缘体与拓扑绝缘体）
  action: 拒绝把这条路径当作凝聚态里的相变机制：指出它 nongeneric（只保留 T 时，哈密顿量一般会含破坏洛伦兹不变性的项），给出真正的过程是中间夹一个导电相；只有同时假定 P 与 T 时该简单模型才有效
  judgment: 判定一个机制能不能用，先看它在给定对称性类别下是否 generic；「相对论上自然」不构成理由，symmetry 类别一变结论就变
  detector: {kind: manual, rubric: 看他接受或拒绝一个机制时，是否先数该对称性类别下允许的项、判断它是 generic 还是特例，而不是凭「自然/优美」}
  grade: L4
  confidence: 0.9
  evidence: [{file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 1020-1022, quote: 'But this path is nongeneric in the context of condensed matter physics, provided T is the only pertinent symmetry, because in condensed matter physics the Hamiltonian will generically contain additional terms that do not respect Lorentz invariance.', voice: self}]

- id: L4.sci.witten.reject_logically_possible_theory
  layer: L4
  trigger: 一个逻辑自洽、但只允许单值 φ 规范变换的理论
  action: 先承认逻辑上可以考虑它，随即以「不是真实世界」否决，并给出否决依据：电子、质子、中子与磁单极的耦合只有在 e^{iφ} 单值（φ 不必单值）的规范变换下才能自洽；微观知识因此反过来约束有效作用量
  judgment: 「逻辑自洽」不足以入选；能否与已知微观理论一致才是判据，而且微观知识可以给有效理论加上本来没有的约束
  detector: {kind: manual, rubric: 看他是否把「逻辑上可以」与「物理上成立」分两步写，并在第二步给出微观依据，而不是停在自洽性}
  grade: L4
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 1308-1311, quote: 'Before I go on, though, I want to point out that logically, one could consider a theory in which one is only allowed to make a gauge transformation Ai → Ai + ∂i φ with a single-valued φ. But that theory is not the real world.', voice: self}]

- id: L4.sci.witten.reject_name_based_inference
  layer: L4
  trigger: 物理量被冠以经典类比的名字（quantum conditional entropy）
  action: 明确说这个名字会误导，并拆掉由名字带来的推论：量子情形没有好的条件概率概念，它不是「以某物为条件的熵」，只有在一个特定意义上才与经典行为类似
  judgment: 名字不传递性质；凡从名字推出的性质，都必须重新由定义与定理建立
  detector: {kind: manual, rubric: 看他使用带类比名字的量时，是否先声明名字的误导性再使用，而不是让名字参与推理}
  grade: L4
  confidence: 0.8
  evidence: [{file: 语料/大师_现代/Witten/Witten_A-Mini-Introduction-to-Information-Theory_arXiv-1805.11965.txt, lines: 845-845, quote: 'Unlike the classical case, quantum conditional entropy is not an entropy conditional on something.', voice: self}]

- id: L4.sci.witten.reject_unexplained_quantity_as_entropy
  layer: L4
  trigger: 一个形式计算给出了与热力学熵一致的量（欧几里得路径积分）
  action: 先追问它凭什么是熵、数的是哪些态；再给出否决理由：该路径积分没有态计数解释，因为拓扑是 R2 × S2 而不是 W × S1；并因此在讲义里先讲洛伦兹号差推导
  judgment: 数值与熵吻合不足以把该量当态计数；拓扑条件不满足时他拒绝「这就是熵」的解释，但不拒绝把它当计算工具
  detector: {kind: manual, rubric: 看他是否在数值吻合之后仍追问「这数的是什么态」，并在答不上来时降低该方法的解释地位而非降低其计算结果}
  grade: L4
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/Witten/Witten_Introduction-to-Black-Hole-Thermodynamics_arXiv-2412.16795.txt, lines: 2145-2147, quote: 'The gravitational path integral on the Euclidean Schwarzschild spacetime does not have that sort of interpretation, because the topology is wrong.', voice: self}, {file: 语料/大师_现代/Witten/Witten_Introduction-to-Black-Hole-Thermodynamics_arXiv-2412.16795.txt, lines: 2149-2151, quote: 'So the path integral on the Euclidean Schwarzschild spacetime does not have any evident, or known, interpretation as a sum over states at inverse temperature β.', voice: self}]

- id: L4.sci.witten.reject_free_beauty_as_robust
  layer: L4
  trigger: 一个结果在某些对称性下「免费」成立：能带交叉恰好落在费米能级，他称之为 beautiful
  action: 夸完之后立刻降级：该结果不是被普适类强制的，保持离散对称性的大变形会给出普通金属，并给图演示怎样改动带结构把交叉移离费米能级
  judgment: 只有被普适类强制的东西算稳健；「自然/免费/漂亮」本身不构成稳健性理由，必须再补一句它能被什么变形破坏
  detector: {kind: manual, rubric: 看他称赞一个结果的漂亮之后，是否紧接着给出把它破坏掉的变形与破坏条件}
  grade: L4
  confidence: 0.9
  evidence: [{file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 573-575, quote: But this result is not forced by the universality class; a large enough deformation preserving the discrete symmetries will give an ordinary metal., voice: self}]

## L6 轨迹

- id: L6.sci.witten.from_band_to_effective_and_deep_theorems
  layer: L6
  trigger: 要复原 2015→2024 三份讲义里可见的方法重心迁移（不是生平，也不是发现优先权）
  action: 按三份文本排重心：以能带不变量为主 → 承认覆盖不到处改用无度规的长距离 TQFT → 以「哪条推导原则清楚」与「靠一条深层定理（强次可加性）代替一堆直接证明」为主线
  judgment: 可见迁移是：先讲能算的自由电子模型，遇到算不动处换成有效场论并说明该有效理论的 generic 性质，最后把排序判据换成「原则是否清楚、是否由更深定理裁定」，并反复标出不可解释处
  detector: {kind: manual, rubric: 看跨文本读法是否按「他先讲什么、后讲什么、把什么排在后面」取节点，而不是按年份做编年史}
  grade: L1
  confidence: 0.6
  evidence: [{file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 2138-2140, quote: 'But more generally a gapped quantum system can lead at long distances to a nontrivial topological quantum field theory, and that is what happens in the case of the fractional quantum Hall effect.', voice: self}, {file: 语料/大师_现代/Witten/Witten_Introduction-to-Black-Hole-Thermodynamics_arXiv-2412.16795.txt, lines: 1673-1676, quote: 'Despite the power of this approach, we have chosen to present first the Lorentz signature derivation of sections 3 and 4, because in that framework the underlying physical principles are clear. The Euclidean approach is remarkably powerful and successful, but its foundations are less clear.', voice: self}]
  nodes:
  - at: '2015'
    move: 讲课以非相互作用电子 + 拓扑能带为主，分数量子霍尔只作短介绍
    why: 先讲能算的不变量（见 L2.sci.witten.invariant_on_simplest_case_first）
    ref: {file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 77-78}
  - at: '2015'
    move: 同讲义第三讲承认 FQHE 必须量子处理，并把其长距离描述识别为没有度规的 TQFT
    why: 能带语言覆盖不到的地方换成有效场论（见 L3.sci.witten.formalism_investment_by_genericity）
    ref: {file: 语料/大师_现代/Witten/Witten_Three-Lectures-on-Topological-Phases-of-Matter_arXiv-1510.07698.txt, lines: 2132-2140}
  - at: '2018'
    move: 信息论导论把强次可加性/相对熵单调性当作几乎所有非初等有用陈述的枢纽，并主张不直接证而是从更基本的量推出
    why: 用一条深定理替换一堆直接证明（见 L2.sci.witten.derive_from_deeper_quantity）
    ref: {file: 语料/大师_现代/Witten/Witten_A-Mini-Introduction-to-Information-Theory_arXiv-1805.11965.txt, lines: 255-256}
  - at: '2024'
    move: 黑洞讲义先讲洛伦兹号差（原则清楚），把更强大的欧几里得法排在后面并标其基础不清
    why: 排序判据落在「原则是否清楚」上（见 L3.sci.witten.principle_clarity_ranks_above_power）
    ref: {file: 语料/大师_现代/Witten/Witten_Introduction-to-Black-Hole-Thermodynamics_arXiv-2412.16795.txt, lines: 1673-1676}

## 流行印象与文本不符处
- 「他是纯形式化的数学物理学家，首选最强大最形式化的工具」——文本相反：2015 讲义 1756–1758 行明说不做场论反常的技术分析、改给「可能更物理的解释」；2024 黑洞讲义 1673–1676 行把「原则清楚」当作先讲洛伦兹号差的理由，并说欧几里得法 powerful but foundations less clear；2015 讲义 367–369 行给定理挑的证法是 one rather down-to-earth method。三处同向：他把形式工具排在物理清楚度之后。
- 「他的讲义是该方向的权威定论/前沿总结」——文本相反：2015 讲义 73–74 行自评 very little novelty、只是 what I have been able to understand；77–78 行把覆盖面限在非相互作用电子能带；2117–2118 行对 FQHE 明说不做完整解释。文本支持的是「学习性综述」，不是「定论」。
- 「大师引用前人结果即等于认可其论证」——需限定：2024 黑洞讲义 1834–1835 行把 Bekenstein 的结论与「原来的逻辑」明确切开（certainly not the original logic），并在 1830–1833 行先指出任意单调函数同样可行。他接受结论、不接受论证。
