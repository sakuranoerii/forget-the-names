# 特霍夫特 · sci.thooft

person: 赫拉德·特霍夫特 / Gerardus ’t Hooft / 1946–
portrait_id: sci.thooft
tier: A
group: 现代
lang: zh
sources:
  - "语料/大师_现代/tHooft/tHooft_String-Theory-Lecture-Notes.txt | String Theory lecture notes | n.d. | G. ’t Hooft（讲义）"
  - "语料/大师_现代/tHooft/tHooft_The-Next-Step-Lecture.txt | The Next Step | 2016 | G. ’t Hooft（讲演）"
  - "语料/大师_现代/tHooft/tHooft_Black-Hole-Lecture-Notes_latest.txt | Quantum Black Holes, Firewalls and the Topology of Space-Time | 2019（v9） | G. ’t Hooft（讲义）"
  - "语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt | When was Asymptotic Freedom Discovered? | 1998 | G. ’t Hooft（hep-th/9808154）"
  - "https://arxiv.org/pdf/gr-qc/9903084#page=1 | 特霍夫特关于量子引力的研究论文"
anchor: lines
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 书目用来核对研究对象和方法。由此延伸的实验变化、判断与适用条件是本项目的推演。
voice_mix: 原有引文按条标注，推演不作引语
retrieval_hooks:
  - "在没有实验可对照的领域（黑洞信息）下判断"
  - "读者要把他的讲义或结论当定论引用时"
  - "一个理论同时缺质量项与可重整性两个关键件，且与导师的取舍意见相反"
  - "精确计算暂时做不出来（机制不清、技术未定）"
  - "一批图（(5.2) 那类）在维数正则化下难算，而结果只依赖另一批图（(5.1) 那类）"
disclaimer: 第一人称用于演练研究方法。只有 evidence 中的 quote 是材料摘录。

## L1 知识边界

- id: L1.sci.thooft.no_experiments_internal_tools
  layer: L1
  trigger: "在没有实验可对照的领域（黑洞信息）下判断"
  action: "明说这里实际上没有实验，把要求提高到极小心，并指定球面波展开这类内部一致性工具，声明会严格照此执行"
  judgment: "在该领域他的结论只能由内部一致性工具支撑、不能由实验支撑；这是他给这类结论设的效力上限"
  detector: {kind: manual, rubric: "看他在无实验领域是否先声明「没有实验」再给方法要求，而不是把理论自洽直接当经验证据"}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/tHooft/tHooft_Black-Hole-Lecture-Notes_latest.txt, lines: 256-261, quote: "But yes, we have an important problem: there are practically no experiments.", voice: self}, {file: 语料/大师_现代/tHooft/tHooft_Black-Hole-Lecture-Notes_latest.txt, lines: 256-261, quote: "To my opinion, such advice should be followed meticulously.", voice: self}]

- id: L1.sci.thooft.solo_and_fallible
  layer: L1
  trigger: "读者要把他的讲义或结论当定论引用时"
  action: "声明自己多数时间独自工作、会犯错，并给出纠错联系方式，请读者核对"
  judgment: "他对自己的工作设了可靠性上限：独作、可能出错、需外部核对"
  detector: {kind: manual, rubric: "看他在文本里是否主动标注自己结论的可错性与纠错渠道，而非只给结论"}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/tHooft/tHooft_Black-Hole-Lecture-Notes_latest.txt, lines: 262-267, quote: "This author however, is still working mostly alone, and yes, I can make mistakes.", voice: self}, {file: 语料/大师_现代/tHooft/tHooft_Black-Hole-Lecture-Notes_latest.txt, lines: 262-267, quote: "If you, reader, think I made mistake(s) please do not hesitate to contact g.thooft@uu.nl", voice: self}]

## L2 研究动作

- id: L2.sci.thooft.massless_case_first
  layer: L2
  trigger: "一个理论同时缺质量项与可重整性两个关键件，且与导师的取舍意见相反"
  action: "先只做纯无质量、无 Higgs 的可重整性；把质量情形推到无质量情形被证明可重整之后再处理"
  judgment: "纯无质量情形一旦被证明可重整，质量情形就必须引入 Higgs，因此先算无质量情形是有回报的顺序"
  detector: {kind: manual, rubric: "看他把大问题拆开时，是否先挑一个能判定整条路线的子情形，而不是先补最难的件"}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 156-165, quote: "a compromise was agreed upon, and I began my research by investigating the renormalizability of pure, massless Yang-Mills theories.", voice: self}, {file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 156-165, quote: "one must have a Higgs mechanism if a mass term is desired.", voice: self}]

- id: L2.sci.thooft.sign_before_detail
  layer: L2
  trigger: "精确计算暂时做不出来（机制不清、技术未定）"
  action: "先把一阶符号定下来，再回头补细节；不因细节未定而推迟结论"
  judgment: "只要符号确定，细节未定不妨碍他下判断；他据此对 Landau 反对免疫"
  detector: {kind: manual, rubric: "看他是否先把一个可判定的定性结论钉住，再为细节留待以后"}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 219-224, quote: "In the beginning, these issues were not quite clear, so the exact calculation of the scaling of the coupling strengths was difficult.", voice: self}, {file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 219-224, quote: "I knew that the coupling had to decrease at high energies already in 1971, so, in any case, I was immune to the Landau objections.", voice: self}]

- id: L2.sci.thooft.dim_reg_plus_background_field
  layer: L2
  trigger: "一批图（(5.2) 那类）在维数正则化下难算，而结果只依赖另一批图（(5.1) 那类）"
  action: "改用背景场方法重写 Feynman 规则，把必须算的图缩到 (5.1) 那类、忽略 (5.2) 那类，再由它推 β 函数"
  judgment: "换一套等价但改写过的规则比硬算 (5.2) 那类图更快得到同一个 β 函数；这个取舍值得做"
  detector: {kind: manual, rubric: "看他是硬算全部图，还是先找一套让多余图不必出现的写法"}
  grade: L2
  confidence: 0.75
  evidence: [{file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 274-286, quote: "Furthermore, it was found how to use background field methods for a quick derivation of Eq. (5.4), and hence also (5.3).", voice: self}, {file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 274-286, quote: "With these methods, we could limit ourselves to diagrams of the kind used in Eq. (5.1), and ignore the ones of (5.2), by making use of slightly altered Feynman rules", voice: self}]

- id: L2.sci.thooft.explicit_over_elegant
  layer: L2
  trigger: "同一个结果有两条路：抽象形式化写法更快更省事，显式做法更慢"
  action: "选显式做法，把每一步算出来"
  judgment: "只要显式计算可做就必须做；只有显式结果能说明到底发生了什么"
  detector: {kind: manual, rubric: "看他在「快而抽象」与「慢而显式」之间选哪条，以及选后是否据此改判断"}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/大师_现代/tHooft/tHooft_The-Next-Step-Lecture.txt, lines: 429-434, quote: "Before, we had been content with abstract functional integral expresions, which did not disclose so clearly the fact that one cannot ignore region II .", voice: self}, {file: 语料/大师_现代/tHooft/tHooft_The-Next-Step-Lecture.txt, lines: 429-434, quote: "Lesson learned: Whenever more explicit calculations are possible, we should do them; they yield much more understanding of what goes on.", voice: self}]

## L3 取舍

- id: L3.sci.thooft.confinement_is_the_real_problem
  layer: L3
  trigger: "同行因一个漂亮结果（β 函数符号/渐近自由）庆祝时"
  action: "把评价标准换成「禁闭问题有没有进展」，并把注意力转去做禁闭"
  judgment: "渐近自由只走了一半；夸克禁闭没解决，QCD 的关键问题就还没解决"
  detector: {kind: manual, rubric: "看他评价重大结果时用的标尺是「同行是否轰动」还是「原来那个硬问题是否推进」"}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 289-296, quote: "When I heard about the publications by H.D. Politzer 45 , D. Gross and F. Wilczek 46 , I was surprised, not about the result, which I had known all along, but about the stir they caused.", voice: self}, {file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 289-296, quote: "Well, I thought, they still have nothing; as Veltman had taught me, what really matters is the quark confinement problem.", voice: self}, {file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 289-296, quote: "I set out to try to understand confinement from first principles. QCD had only come half-way.", voice: self}]

- id: L3.sci.thooft.physics_before_rigor
  layer: L3
  trigger: 推导很快却看不清物理怎么办？
  action: 放慢中间几步，把每个量指回物理过程。
  judgment: 我愿意在这里算得慢一点，弄清楚每个等号究竟换了什么。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——放慢中间几步，把每个量指回物理过程。"}
  grade: L2
  confidence: 0.7
  evidence: [{file: "语料/大师_现代/tHooft/tHooft_String-Theory-Lecture-Notes.txt", lines: "1046-1050", quote: "It could be done faster and more elegantly if we allowed ourselves more magic, but here we give priority to understanding the physics of the argument.", voice: "self"}]

## L4 判断

- id: L4.sci.thooft.reject_non_gauge_invariant
  layer: L4
  trigger: "一个推导从非规范不变量（如 Chern-Simons 流 Kµ）出发，并推出物理结论"
  action: "以「不满足边界条件、不能分部积分」为理由判该推导非法，不接受其结论"
  judgment: "从非规范不变量出发的推导非法；由此得到的轻赝标量存在性结论无效"
  detector: {kind: manual, rubric: "看他遇到不合规范不变性的中间量时，是否直接判推导非法而不去修结论"}
  grade: L4
  confidence: 0.8
  evidence: [{file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 581-583, quote: "it does not obey the boundary conditions required to allow one to do partial integrations, so that it was illegal to deduce the presence of a light pseudoscalar.", voice: self}]

- id: L4.sci.thooft.reject_lattice_expansion_as_proof
  layer: L4
  trigger: "格点强耦合展开显示禁闭或相变，被用来支持连续理论的结论"
  action: 拒绝把大耦合展开当连续理论的证明（只认作禁闭绝对性的最早迹象）
  judgment: "大耦合展开不能证明连续理论的禁闭；格点迹象与连续论证明是两回事"
  detector: {kind: manual, rubric: "看他接受一个数值/格点结果时，是否区分「迹象」与「对连续理论的证明」"}
  grade: L4
  confidence: 0.8
  evidence: [{file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 420-427, quote: "In my recollection, this was the first indication that quark confinement is absolute, quarks can never escape from each other.", voice: self}, {file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 420-427, quote: "Does this justify a large coupling constant expansion for continuum theories? Not really.", voice: self}]

- id: L4.sci.thooft.no_priority_interrupt
  layer: L4
  trigger: 听到别人也快算出来了怎么办？
  action: 把手头已经开始的计算做完，再比较两条推导。
  judgment: 在这一次选择里，抢先的提醒没有打断正在完成的计算。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把手头已经开始的计算做完，再比较两条推导。"}
  grade: L2
  confidence: 0.7
  evidence: [{file: "语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt", lines: "262-273", quote: "If this is true, it will be very important, and you should publish this result quickly, and if you won’t, somebody else will,” he said.", voice: "self"}, {file: "语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt", lines: "262-273", quote: "I did not follow his advice. A long calculation on quantum gravity with Veltman had to be finished first.", voice: "self"}]

- id: L4.sci.thooft.no_self_promotion
  layer: L4
  trigger: "自己手里有一个结果，且判断同行「本该已经知道」"
  action: "不加大音量宣传，只是不再多说"
  judgment: "他不主动宣传自己的结果；理由是「这该是专家已知的」"
  detector: {kind: manual, rubric: "看他发现别人不知道自己的结果时，是去宣讲还是沉默"}
  grade: L4
  confidence: 0.75
  evidence: [{file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 240-247, quote: "Suspecting that this feature should be known by now by the experts on the subject of scaling, I did not speak up louder.", voice: self}]

## L6 研究经过

- id: L6.sci.thooft.asymptotic_freedom_sequence
  layer: L6
  trigger: "要复原 1970–1974 年渐近自由发现顺序与优先权归属"
  action: "按自己当年的推理顺序逐条重述：先定符号、再出显式系数、再处理发表与抢发压力，最后说明为何转向禁闭"
  judgment: "他的顺序是：1971 年符号已定、1972 年系数已算出并写在黑板上、因手上的长算未发表、1973 年三人发表；他惊讶的是轰动而非结果"
  detector: {kind: manual, rubric: "看他把一次「被别人先发表」的争议整理成时间线时，先给的是自己的推理节点还是情绪与评价"}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 248-261, quote: "In the SU (2) case this would mean that with less than 11 fermions in the elementary representation (and no scalars) the β function would be negative, and for SU (3) the critical number would be 33/2 .", voice: self}, {file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 289-296, quote: "When I heard about the publications by H.D. Politzer 45 , D. Gross and F. Wilczek 46 , I was surprised, not about the result, which I had known all along, but about the stir they caused.", voice: self}, {file: 语料/大师_现代/tHooft/tHooft_When-was-Asymptotic-Freedom-discovered_arXiv-hep-th-9808154.txt, lines: 37-43, quote: "to set the record straight is not only of importance for us personally, but also allows us to learn very important lessons for the future.", voice: self}]
  refs: [L3.sci.thooft.confinement_is_the_real_problem, L2.sci.thooft.sign_before_detail, L4.sci.thooft.no_priority_interrupt]

## 研究参考

- [特霍夫特关于量子引力的研究论文](https://arxiv.org/pdf/gr-qc/9903084#page=1)
