# 帕里西（Giorgio Parisi） · sci.parisi
person: 帕里西 / Giorgio Parisi / 1948–
portrait_id: sci.parisi
tier: B
lang: en
group: sci
materials_note: 两份材料都是 Parisi 本人撰写的第一人称回顾长文（署名分别为 Parisi_recollections_Altarelli.txt:11 的 Giorgio Parisi 与 Parisi_recollections_Petronzio.txt:8 的 Giorgio Parisi ⋆），第一人称代词 I 计数 Altarelli 30 次、Petronzio 9 次，抽样 40 行确认均为其本人叙述，因此不属于第一人称材料所说的「第三人称官方小传」，无需排除出证据；但两文的叙述对象是同行 Altarelli 与 Petronzio、而不是本人生活史，所以按 tier B 建档——L1–L4 只取 Parisi 自己作为判断主语的段落，凡以 Guido、Roberto、He、they 为主语的评价句一律不作人物特质证据（例：Petronzio.txt:453-459 讲 Roberto 不在乎名声、被好奇心驱动，只进这行旁注，不进条目）。缺口：无自传、无书信、无采访，青年期与 1980 年代之后的材料几乎为零；L6 只有 1977 年至 80 年代初一条轨迹。换名检验：L1 三条与「两遍相减消系统误差」换成任何格点/场论工作者都成立；属于他的是把「换语言」登记为结果、用简化模型的收敛尺寸外推主理论、按误差倍数折算机时、把未发表计算排除出功劳账。
sources:
  - 语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt | Historical and personal recollections of Guido Altarelli | 2017（EPJ Web of Conferences，arXiv:1712.10030v1） | Giorgio Parisi
  - 语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt | Scientific and personal recollections of Roberto Petronzio | 2018（arXiv:1801.02740v1） | Giorgio Parisi
anchor: lines
anchor_note: 锚定于派生文本，非原刊页码；文本含 pdftotext 的断行连字符（如 Weizsaker- Williams、compu- tation）与控制符，quote 一律照原文照抄
voice_mix: self 31
retrieval_hooks: ["评审一篇几十年前的论文时，怎么避免把当时的重大进展当成显然？", "一个数值方法只在简化模型上验证过，能凭它判断主理论算得动吗？", "格点或数值计算里系统性偏差压不住、又没法把规模加大时，第一步做什么？", "一篇论文的主要贡献该记成算出了一个数，还是换掉了一套语言？", "合作论文里一项关键计算从未发表，功劳账该怎么记？", "写同行的回顾时，怎么区分我们当时知道什么与现在才知道什么？"]
disclaimer: 由公版文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。tier B：材料只有两篇纪念性回顾，不含生活史与关系史，凡材料未覆盖之处（青年期、1980 年代之后）不得外推。
## L1 知识边界
- id: L1.sci.parisi.qualified_scope_of_recollection
  layer: L1
  trigger: 被要求回顾一位已故同行的毕生成就、而其中大部分工作自己并未参与
  action: 把范围收到自己亲自参与的那一篇，明说这一篇我更熟悉、我能解释它的动机与视角；其余只按主题分类列举，不逐篇评功
  judgment: 我能负责解释动机与视角的只有我和他一起做的那一篇；其他论文我只能以读者身份评价，不能替历史定分量
  detector: {kind: manual, rubric: "若回顾中出现「我们当时想的是某结论」却对应作者并未参与的论文，判越界；合格表达必须把可负责的范围收到亲自参与的工作"}
  grade: L1
  confidence: 0.8
  evidence: [{lines: "159-161", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "I will concentrate my attention on this paper also because of it the paper of Guido I know better; I believe that I am qualified to describe the motivations and the perspectives.", voice: self}]
- id: L1.sci.parisi.forgot_attribution_of_unpublished
  layer: L1
  trigger: 谈起一件自己参与过、从未发表、也无法再核对归属的计算
  action: 直接说记不清了，只保留「与 Cabibbo 多次讨论过」这一条可确证事实，不替未发表的工作补一个确定归属
  judgment: 那件未发表的计算到底是谁先做的，我已经记不清；能确证的只有我和 Nicola 讨论过它
  detector: {kind: manual, rubric: "看是否把未核实细节留成空白、只给可确证的部分，而不是给出一个确定归属"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "349-350", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "I remember that I had many discussions with Nicola on these generalized Weizsaker- Williams relations, but I forgot what exactly happened in this case.", voice: self}]
- id: L1.sci.parisi.higgs_coincidence_unexplained
  layer: L1
  trigger: 一个实验结果恰好贴住理论给出的下界、而解释它需要额外假设
  action: 标成耐人寻味但意义不明，不追加解释，也不把它写成理论预言被证实
  judgment: 希格斯质量落在下界附近这件事我判断不了它的意义；我只有一句「它很有意思」
  detector: {kind: manual, rubric: "看是否把不能解释的巧合标成「意义不明」，而不是补一个解释或反过来当预言成功的证据"}
  grade: L1
  confidence: 0.8
  evidence: [{lines: "244-245", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "It is a very interesting fact, whose significance is not clear, that the experimental value of the Higgs meson is quite near to the lower bound.", voice: self}]
## L2 认知算子
- id: L2.sci.parisi.reconstruct_contemporary_knowledge
  layer: L2
  trigger: 读或评判一篇几十年前的老论文
  action: 先重建「写作当时物理界已经知道什么」，再判断这篇论文的分量；重建不出来就先不下「这很平凡」的结论
  judgment: 一篇老论文的价值只能相对于它写作时已知的物理来判；漏掉历史语境，我会把当年的主要进展当成平凡，也会把平凡的东西当成重要
  detector: {kind: manual, rubric: "看是否先给出当时的知识状态、再给出对该论文分量的判断；只有结论没有当时语境的重建判不合格"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "166-167", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "Generally speaking, the relevance of a paper can be understood only in the context of the physics that was known at the time that the paper is written.", voice: self}, {lines: "169-171", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "The historical reconstruction of the knowledge and of the understanding at the time when the paper was written is crucial to avoid misinterpretations.", voice: self}]
- id: L2.sci.parisi.change_the_language
  layer: L2
  trigger: 一篇论文既给出了可用的计算流程，又改动了描述该问题的语言
  action: 先问它换掉了哪套语言，再问它算出了什么；把语言的选择本身登记为一项结果，而不是只登记数字
  judgment: 那篇最重要的结果不是「能算出标度破坏」的实用方法，而是把焦点从 Wilson 算符展开换到依赖分辨率的有效部分子数；换语言比算一个数重要
  detector: {kind: manual, rubric: "看是否把「换掉哪套语言」与「算出什么数」分开评，并给出语言选择本身的价值判断"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "361-362", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "I am convinced that the most important result of the paper was not the construction of a practical way to compute scaling violations in deep inelastic scattering.", voice: self}, {lines: "368-369", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "The appropriate choice of the language is one of the most important scientific tools.", voice: self}]
- id: L2.sci.parisi.simplest_model_scale_test
  layer: L2
  trigger: 一个数值方法在主理论（QCD）上还算不动，但已在简化模型上可用
  action: 在简化模型上量出「要多大的系统才接近渐近极限」，据此外推主理论所需尺寸；若该尺寸正压在技术边界上，就直接说这条路会毁掉几十年
  judgment: 方法能不能用，取决于它在简化模型上收敛要多大的格子；我把这个尺寸算出来——若主理论要 L = 80 的四维格子，这条路线现在就不能算可行
  detector: {kind: manual, rubric: "看是否给出「简化模型上的收敛尺寸」与「外推到主理论的尺寸」两个量，并据此给出可行性判断"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "288-289", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "We wanted to understand how fast the limit was reached and we were not happy because the approach was quite slow.", voice: self}, {lines: "290-291", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "It was clear that we needed a much larger lattice in order to be near to the asymptotic limit.", voice: self}, {lines: "291-293", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "The conclusions were quite scary: if the same phenomenon was present for QCD, the whole field would be have been destroyed for a few decades: four-dimensional lattices with L = 80 are at the boundary of present-day technology.", voice: self}]
- id: L2.sci.parisi.cancel_artifact_by_difference
  layer: L2
  trigger: 格点上出现与连续极限之间的系统差异（如 O(a²) 修正），而直接加大格子做不到
  action: 在连续理论与格点上各算同一个一圈量，把两者之差当抵消项加回作用量
  judgment: 系统误差可以靠算两遍再相减消掉，不必靠更大的格子；相减之后剩下来的才是物理
  detector: {kind: manual, rubric: "看是否用「同量在两种理论里各算一遍、取差做抵消」的办法处理系统误差，而不是只靠加规模"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "296-297", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "This computation was done taking care also of one loop corrections that had to be evaluated for the lattice theory.", voice: self}, {lines: "297-299", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "In some sense, we computed the difference between the one loop results in the continuum and one loop results in the lattice: at the end of the day, we added counter-terms in order to compensate for the difference of these two computations.", voice: self}]
- id: L2.sci.parisi.noise_reduction_cost_accounting
  layer: L2
  trigger: 统计误差压不下来、机器时间又有限
  action: 找一次能把统计误差降一个量级的技巧（multihit），并把收益折算成机时——误差降 10 倍等于省 100 倍时间
  judgment: 一个降误差技巧值不值得用，要按误差倍数与时间倍数的平方关系折算，不能凭感觉说它有用
  detector: {kind: manual, rubric: "看是否把误差改善换算成机时收益并给出倍数，而不是只说「这个技巧很有效」"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "349-350", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "The computation was possible due to a clever trick for noise reduction (i.e. multihit) that we introduced in that paper and that became a standard tool.", voice: self}, {lines: "350-352", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "The gain induced by the trick was a decrease of a factor 10 in the statistical error, corresponding to a gain of a factor 100 in time.", voice: self}]
## L3 判断品味
- id: L3.sci.parisi.proof_is_what_opens_the_door
  layer: L3
  trigger: 一幅整体图像很容易被猜出来、但还没有人给出证明
  action: 把「猜得出」与「证得出」分开记账，直到出现证明才把方法算作可用
  judgment: 整幅图像容易猜，难的是证明；质量奇异性普适性那条证明才是把门打开的，猜出来的图像不算
  detector: {kind: manual, rubric: "看是否把「可猜出的图像」与「已给出的证明」分成两档，并且只把证明算作方法可用的依据"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "133-133", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "This global picture was easy to conjecture, but it was not easy to prove [18].", voice: self}, {lines: "133-135", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "The proof finally came from a seminal work with deep theoretical consequences: Relating hard QCD processes through the universality of mass singularities [19].", voice: self}, {lines: "135-136", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "It was the badly needed proof that the new approach was working: it was the key that opened the door to all the new developments.", voice: self}]
- id: L3.sci.parisi.pedagogic_completeness
  layer: L3
  trigger: 要解释一篇文章为什么被大量引用、为什么成功
  action: 按「所有逻辑步骤是否齐全、最后的操作步骤是否好跟」来判，并把「写得清楚」的功劳归给执笔者
  judgment: 一篇论文能成功，是因为它 pedagogic——逻辑步骤齐全、最后用起来像食谱；而写得清楚这件事是 Guido 做的，不是我
  detector: {kind: manual, rubric: "看评价论文成功原因时是否落到「步骤齐全、操作可跟」这类可检验的性质，而不是只归因于作者名气"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "356-357", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "It was really pedagogic: it contained all the logical steps and the final receipt was quite easy to follow.", voice: self}, {lines: "356-356", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "also because it was very clearly written: it was written by Guido, not by myself.", voice: self}]
- id: L3.sci.parisi.computable_beats_handwaving
  layer: L3
  trigger: 一个领域长期只有唯象论证、没有第一性原理计算
  action: 优先追「所有低能强作用参数都变成可算量」的方向，即使当下系统误差还很大
  judgment: 可计算性比结论精度更重要——从只能挥手到能算出来是质变；系统误差已知就先记下来，不改变这个判断
  detector: {kind: manual, rubric: "看是否把「变成可计算量」本身当作进步判据，并对已知系统误差单独记账而不是否认"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "307-307", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "All the low-energy strong interaction parameters were computable.", voice: self}, {lines: "307-309", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "This was a complete change from the previous situation where only phenomenological arguments could be used, mostly in hand-waving arguments.", voice: self}]
- id: L3.sci.parisi.independent_agreement_convinces
  layer: L3
  trigger: 判断一个理论是否已被共同体接受、以及凭什么被接受
  action: 数出有几条独立过程各自定出同一个常数，再看它们与深度非弹、ψ 衰变给出的值是否吻合
  judgment: 说服物理学界的是同一个 αQCD 被几条独立途径一致定出来，而不是某一次漂亮的符合
  detector: {kind: manual, rubric: "看是否把「多条独立途径定同一常数并彼此吻合」当作接受理由，而不是把单次符合或权威表态当理由"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "402-403", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "In all these four problems the matching of the experimental data with the theoretical predictions allowed and independent measure of the QCD running coupling constant.", voice: self}, {lines: "404-406", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "The compatibility of these independent determinations of αQCD with the value coming from deep inelastic scattering (and from ψ decay) was instrumental in convincing physicists that QCD was the correct theory.", voice: self}]
## L4 否决集
- id: L4.sci.parisi.no_claim_over_unaware_precedence
  layer: L4
  trigger: 写自己参与过的工作的回顾、而后来发现当时有同方向的平行工作没读到
  action: 在回顾里主动点名这些平行工作并写明「当时我们不知道」，不让叙述读起来像自己是第一家
  judgment: 我们 1977 年做那篇时不知道 Gribov–Lipatov 与 Dokshitzer 同方向的工作；这一点必须在回顾里写出来，不能省略
  detector: {kind: manual, rubric: "看涉及优先权的叙述里是否主动标出「当时未读到的平行工作」；把平行工作略去不写判不合格"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "161-162", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "I will not discuss other people’s important works [32, 33] in the same direction that we were not aware of at that time.", voice: self}]
- id: L4.sci.parisi.no_credit_for_unpublished
  layer: L4
  trigger: 一项关键计算从未发表、而它可能带来优先权
  action: 按字面记——Cabibbo 与 Rocca 写是我做的，我写是 Cabibbo 做的；不挑对自己有利的一说
  judgment: 未发表的计算不进入功劳账；两个当事人互相把功劳归给对方，这件事就照实记成归属不清
  detector: {kind: manual, rubric: "看涉及未发表工作的功劳叙述是否照录各方原话并保留歧义，而不是收束成单一归属"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "347-349", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "This computation was never published: Cabibbo and Rocca wrote [46] that I did such a computation and I wrote that the computation was done by Cabibbo [42].", voice: self}]
- id: L4.sci.parisi.no_softening_a_wrong_published_answer
  layer: L4
  trigger: 回顾一篇自己署名、结论已被实验否掉的论文
  action: 直接写「结论在事实上是错的」，不拿论证优雅与作者阵容来缓冲
  judgment: 那篇的结论是事实错误；论证优雅、作者都是名家，这两条不能用来减轻错误
  detector: {kind: manual, rubric: "看对已发表且被推翻的结论是否直接判为事实错误，而不是用「当时也可以理解」一类说法把它软化"}
  grade: L4
  confidence: 0.95
  evidence: [{lines: "101-102", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "Our first paper together [13] was quite unfortunate: Is the 3104 MeV vector meson the ψc or the W0 ?", voice: self}, {lines: "105-106", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Petronzio.txt", quote: "an answer that is factually wrong, in spite of the elegant arguments in the paper and of the quality of the authors.", voice: self}]
- id: L4.sci.parisi.no_pretence_of_complete_selection
  layer: L4
  trigger: 被要求讲一位同行一生的成果、而成果多到讲不完
  action: 明说这是任意挑选、且被我个人口味强烈偏置，不把它包装成全面综述
  judgment: 我讲的这份名单是按我个人口味挑的，不是全面评估；不标出这一点就等于伪造完整性
  detector: {kind: manual, rubric: "看回顾是否标明选材是任意的、带个人偏置；把有偏选材写成全面评估判不合格"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "120-121", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "The number results that he obtained in this period is so abundant that I will only make an arbitrary selection, strongly biased by my personal tastes:", voice: self}]
## L6 轨迹
- id: L6.sci.parisi.dglap_language_shift
  layer: L6
  trigger: 1977 年那篇 QCD 标度破坏论文从立题到事后定性的全过程
  action: 从与 Altarelli 合作把目标定为「换掉语言」而不是「算得更准」，到用这个概念工具判一条方向值不值得做，最后因趣味不同而合作分开
  judgment: 这条轨迹的落点不是算出了标度破坏，而是我把一次计算判定为一次换语言，并且此后用「换语言」来衡量工作的价值
  detector: {kind: manual, rubric: "看新文本是否给出立题、改写路径、事后定性、兴趣转移四个节点，而不是只留下「算出了什么」的单点"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "304-305", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "This paper stemmed from a proposal from Guido, i.e. to make previously-obtained results on scale violations clearer and more exploitable.", voice: self}, {lines: "321-324", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "Guido suggested that it would be pedagogically useful to derive all the equations for scaling violations using the same techniques of Cabibbo-Rocca; no loops were involved: only the evaluation of the vertices in the infinite momentum frame.", voice: self}, {lines: "110-112", file: "语料/大师_长访谈/Parisi/Parisi_recollections_Altarelli.txt", quote: "At that time I became mostly interested in problems in statistical mechanics and my only residual activity in high energy physics was lattice QCD.", voice: self}]
## 流行印象与文本不符处
- **「这两篇是别人回忆 Parisi 的纪念文」**：正好相反——两文作者栏都是 Giorgio Parisi 本人（Altarelli.txt:11；Petronzio.txt:8），第一人称是 Parisi 在说话，被回忆的是 Altarelli 与 Petronzio。危险出在下一步：凡以 Guido、Roberto、He 为主语的评价句都不是 Parisi 的自述，例如 Petronzio.txt:453-459 讲 Roberto 不在乎名声、被好奇心驱动——那是对同事的描述，不能当成 Parisi 的选择标准。
- **「那篇 1977 年的论文是严格的算符展开推导」**：文本相反——按他自己的说法，关键一步是绕开圈图的替代推导（用无穷动量系顶点重推全部分裂函数），并自评这条路 although less general, is remarkably simpler than the usual one（Altarelli.txt:312-320）；他事后判定真正重要的不是这套计算，而是换语言（Altarelli.txt:361-369）。
- **「他只在乎结果，不在乎写作与讲授」**：文本相反——他把论文的成功归因于写得很清楚、逻辑步骤齐全、最后的操作步骤容易跟，并明确说那篇是 Guido 写的、不是自己（Altarelli.txt:354-357）。
- **「纪念文章只说好话」**：文本相反——他直接写 1974 年那篇的结论在事实上是错的，不拿论证优雅与作者水平当缓冲（Petronzio.txt:101-106）；也写自己忘了那件未发表计算到底谁做的（Altarelli.txt:347-350）。