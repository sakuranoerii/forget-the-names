# 莱博维茨（Joel L. Lebowitz） · sci.lebowitz
person: 莱博维茨 / Joel Louis Lebowitz / 1930– （生于 Taceva，当时属捷克斯洛伐克，今属乌克兰）
portrait_id: sci.lebowitz
tier: B    # 按单份材料归 B 档；本份为 2017 年刊出的口述史访谈第一部分（问答逐字稿、作者修订），L1–L4 全部取自本人答段中的自述与自评
group: 现代
lang: en
sources:
  - 语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt | A Life in Statistical Mechanics, Part 1: From Chedar in Taceva, to Yeshiva University in New York（Bonolis 2014-10-11–16 巴黎口述史；EPJ-H 投稿） | 2017 | Joel L. Lebowitz & Luisa Bonolis（arXiv:1702.04810v1）
anchor: lines
anchor_note: 锚定于派生文本，非原刊页码；lines 指 .txt 的行区间（1-based，含两端），引文已把跨行换行压成单空格（连续空白压一）；原 PDF 的断字（如 so- lutions、Lee-Yang the- orems）与页码行照录，可按此口径逐条复算
materials_note: 只有一份材料（66,514 字节 / 1,096 行）：Bonolis 主持、作者修订的口述史 Part 1，本人答段（J. L.）全为第一人称，独立词 I 共 242 次（grep -o -w I），账本第 7 列密度 3.65‰；逐段抽样确认是问答体本人叙述、无第三人称小传，故 voice 全为 self，无排除件（L. B. 的提问句只作语境，未取为证据）。缺口：Part 2（1964 年之后：与 Penrose/Lieb 的后续、Rutgers 时期、作为编辑与组织者的工作）不在语料内；无书信、无日记、无他人回忆录；1930–1964 之外无材料，故 L6 只写本份材料内闭合的两条弧。
voice_mix: self 38
retrieval_hooks:
  - 一个物理问题数学上定义不清，我该先做什么？
  - 稳态算不出来，还能不能对它下判断？
  - 判据在数学里早就有，我该引用还是自造论证？
  - 一个近似理论的价值，该怎么和数值结果对照？
  - 严格的特殊情形结果，算不算回答了原问题？
  - 一段工作没发表，它的价值该怎么记？
disclaimer: 由公开文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为 2017 年刊出的口述史访谈第一部分（止于 1964 年前后），非完整生平；不得当作传记使用。
## L1 知识边界
- id: L1.sci.lebowitz.pye_two_routes_unknown
  layer: L1
  trigger: 被问到「同一近似理论的两条标准推导路线为什么给出同一个状态方程、而精确关系本应保证一致」时
  action: 先把两条路线分开算——位力定理路线与压缩率关系路线——指出精确 g(r) 会让两者一致、而 PYE 的近似 g(r) 不会；然后直接说这个一致性没有解释，不补一个可能的原因
  judgment: 对硬球 PYE，压缩率路线给出的状态方程与 scaled particle theory 完全一致；精确 g(r) 本应让两条路线给出同一答案，为什么这条近似路线反而对上了，我不知道
  detector: {kind: manual, rubric: "看新文本是把两条路线的一致性当作已被解释的事实引用，还是明确登记为未解释"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "744-746", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "Later it turned out that a totally different approach gave an identical equation of state for hard spheres.", voice: self}, {lines: "752-756", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "Now, an exact g(r) would give the same answer for both ways but an approximate g(r), like the one obtained from the PYE, does not give the same answer. The equation of state coming from the compressibility gave the same result as scaled particle theory. I still do not know why.", voice: self}]
- id: L1.sci.lebowitz.hard_sphere_proof_open
  layer: L1
  trigger: 有人（包括自己）要宣称硬球流体的流体—晶体相变已被证明时
  action: 把「机器计算看到相变」与「数学上证明相变」分成两栏，只把后者记成知识；并把自己从 1959 年至今的五十年无进展写进自述，而不是留白
  judgment: 硬球相变的存在有机器计算与实验支持，但没有证明；这是我一直想、至今没有任何成功的开放问题，五十年后我仍只在「希望」
  detector: {kind: manual, rubric: "看新文本是把模拟/实验一致当成存在性证明，还是把未证明问题追溯到自己长期未解"}
  grade: L1
  confidence: 0.92
  evidence: [{lines: "798-801", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "The mathematical proof of such hard sphere phase transitions is still very much an open problem about which I continue to think a lot, without any success so far.", voice: "self"}, {lines: "805-806", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "Even now, fifty years later, I am still working and hoping for more mathematical insight into the hard sphere phase transition.", voice: "self"}]
- id: L1.sci.lebowitz.soviet_literature_unseen
  layer: L1
  trigger: 被要求交代 1956 年前后知道哪些非平衡统计力学的严格结果
  action: 列出当时真正读过的严格结果（Onsager 的 Ising 解、Lee–Yang 定理、Berlin–Kac 球模型、van Hove），并明确把苏联学派与「本地无人做这条线」一并记成知识缺口
  judgment: 我做博士论文时完全不知道 Bogoliubov、Kolmogorov 及其学生的工作；我能依赖的严格结果只有平衡态的那几项，Syracuse 没有人做这条线
  detector: {kind: manual, rubric: "看作者交代知识来源时是否点出「当时不知道哪一支」，还是只列已读文献"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "476-477", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "Actually, there was relatively little work on non-equilibrium statistical mechanics that I was aware of at that time.", voice: self}, {lines: "480-481", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "I was totally unaware then of the work in the Soviet Union by Bogoliubov, Kolmogorov and their students.", voice: self}, {lines: "485-486", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "There was however no one at Syracuse pursuing this line of research.", voice: self}]
## L2 认知算子
- id: L2.sci.lebowitz.exact_model_first
  layer: L2
  trigger: 要处理一个物理上真实、但数学上无法定义清楚的系统（如几个不同温度的热浴同时作用于一个系统）
  action: 先把问题重述成「定义精确、可严格求解」的形式，物理真实性不够就先做理想化，再求精确解；把「这个问题自然」当作选题依据而不是把「它全部真实」当作前提
  judgment: 我要的是对精确表述的问题给出数学上精确的解，即使物理上高度理想化；一个问题的「自然」比它的完整真实更先决
  detector: {kind: manual, rubric: "看新问题是先被压缩成可严格求解的模型，还是先保留全部物理复杂性再找近似"}
  grade: L2
  confidence: 0.88
  evidence: [{lines: "478-480", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "I was particularly interested in obtaining mathematically exact so- lutions to precisely posed problems, even if highly idealized from a physical point of view.", voice: self}, {lines: "492-495", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "It seemed like a very natural question and still seems very natural: systems which are not in equilibrium but are in a stationary state maintained by contact with heat baths at different temperatures.", voice: self}]
- id: L2.sci.lebowitz.borrow_probability_theory
  layer: L2
  trigger: 物理问题需要的判据（系统收敛到稳态的充分条件）在自己领域的文献里不存在
  action: 去概率论专著与课程里找，把现成定理（Doob 书里引的 Döblin 条件）直接搬过来用，而不是在物理文献里另造一套近似论证
  judgment: 一个物理问题的判据如果在数学里已有充分条件，正确动作是把它找出来并引用；不引现成充分条件而自造近似论证，等于把一个已解决的问题重做成未解决的
  detector: {kind: manual, rubric: "看作者是跨领域找现成充分条件并注明出处，还是在本领域内部自造判据"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "498-502", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "I remember in particular a course I took with a famous probabilist who was at Syracuse University at that time, named Kay Lai Chung (who later went to Stanford). I was also reading books on probability, particularly a fairly new book by Joseph L. Doob [8], a well known probabilist.", voice: "self"}, {lines: "514-518", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "There is something called the Döblin condition, saying that if you have a stochastic evolution such that the probability of the state of the system, X, going from any initial state in a given time t into a region of very small measure δ, is less than 1−δ, then the system will approach a stationary state.", voice: "self"}]
- id: L2.sci.lebowitz.prove_property_of_unknown_state
  layer: L2
  trigger: 系统的稳态在多个不同温度的热浴竞争下算不出来
  action: 不去求那个未知稳态，转而证它必须满足的结构性质（线性区内的 Onsager 互易关系），把「不知道状态」与「知道它满足什么约束」分成两件事
  judgment: 多浴稳态一般未知，但仍可证明它满足 Onsager 关系；不知道状态不等于不能对状态下判断
  detector: {kind: manual, rubric: "看新工作是在算不出的稳态上停在「未知」，还是转而证明它的结构性约束"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "506-510", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "In that case you would know actually what that stationary state is. But in the case where the temperatures of the reservoirs are different, the stationary state would be a non-equilibrium one.", voice: self}, {lines: "557-563", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "In particular it would satisfy the Onsager relations, that is, the dependence of the flux from reservoir i into the system on the temperature of reservoir j is the same, in the linear regime, as the dependence of the flux from reservoir j on the temperature of reservoir i.", voice: self}]
- id: L2.sci.lebowitz.bath_as_stochastic_stream
  layer: L2
  trigger: 要把「与热浴耦合」写进方程，而浴的自由度无法追踪
  action: 把浴换成由无穷远来、碰一次就走、不再返回的粒子流；于是系统相点按固定的跃迁概率跳，多个浴各自独立作用，不需要解浴的微观动力学
  judgment: 只要浴的信息以远快于系统的时间尺度流走，就可以把浴写成一次掠过、无记忆的稳态随机作用；这个替换的正当性来自「信息不再返回」，而不是来自浴是否处于平衡
  detector: {kind: manual, rubric: "看新模型是把环境写成一次性掠过、无记忆的随机作用，还是追踪环境自由度或直接假设环境处于平衡"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "531-533", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "What we did — I am not sure if we were the first ones or not — was to idealize the reservoir by saying that it acts on the system in a stationary stochastic way.", voice: "self"}, {lines: "538-540", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "So you have a steady, time independent stream of particles coming in, colliding with the system, and giving a transition probability from one state of the system to another.", voice: "self"}, {lines: "545-549", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "But because of the impulsive interaction with the reservoir, the phase points can jump, i. e. make a transition from one phase point to another phase point, with a certain probability and this will happen independently for the different reservoirs.", voice: "self"}]
- id: L2.sci.lebowitz.match_simulation_state_limit
  layer: L2
  trigger: 提出一个近似理论（scaled particle theory）并要与数值结果对照时
  action: 给出可核对的吻合区间（三维、密度到 ρ ∼ πD3/6 附近、与机器计算差几个百分点），同时用同一段话写明它在相变这件事上什么都没给出；不让「准」这一个词单独出现
  judgment: 一个近似理论的价值等于它在指定范围内与机器计算吻合的量级；超出该范围（尤其是相变与结晶）它不提供信息，这两句必须同时写
  detector: {kind: manual, rubric: "看评价近似理论时是否同时给出吻合区间与其失效的那件事"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "724-725", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "It turned out to give a very accurate equation of state compared with machine-computations.", voice: self}, {lines: "730-733", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "Our scaled particle theory did not predict this phase transition, but as noted before, it gave a very accurate equation of state all the way close to where the transition takes place.", voice: self}, {lines: "788-793", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "As in the case of the one component system there was a discrepancy between the results obtained from the virial and the compressibility relations. The results obtained from the compressibility relation again agreed with that obtained from scaled particle theory.", voice: self}]
## L3 判断品味
- id: L3.sci.lebowitz.rigor_is_the_breakthrough
  layer: L3
  trigger: 评估一项把宏观经验方程「从第一原理推出」的工作
  action: 先看它是否在某个极限下严格推出已知方程（KUH 推出 van der Waals 方程加 Maxwell 构造），够格才用「数学突破」这个词；同时把「能严格证明的相变案例」列成一份很短的清单，模拟与实验一致不进这份清单
  judgment: 数学突破的判据是从第一原理严格推出经验方程；能严格证明相变的案例极少（Ising 靠对称性、点阵无反演对称、Widom–Rowlinson 靠对称性、BEC 只对理想气体），「模拟与实验都看到」不算这一栏
  detector: {kind: manual, rubric: "看评价标准落在「是否严格推出」上，还是落在「是否与模拟/实验一致」上"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "906-908", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "they did find a gas-liquid phase transition. In fact they recovered the old van der Waals equation of state, corrected by the Maxwell area construction. This was a real mathematical breakthrough.", voice: self}, {lines: "942-944", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "The cases where one can prove phase transitions is very, very limited. There is the quantum mechanical Bose-Einstein condensation but this is only proven for ideal gases.", voice: self}]
- id: L3.sci.lebowitz.free_result_from_special_case
  layer: L3
  trigger: 手上有一个只在 1 维、单一特殊势上成立的严格结果
  action: 立刻换维度、换势类重证同一个极限（任意维、大范围长程与短程势）；再进一步在有限程、2 维以上的情形证到不需要把极限参数推到零也有相变
  judgment: 只在 1 维特殊势上成立的结果不构成对原问题的回答；把 KUH 的 1 维结果推广到任意维度与一大类势，才把「van der Waals 方程能从第一原理得到」这件事确定下来
  detector: {kind: manual, rubric: "看作者是满足于恰好可解的特例，还是把结果推广到任意维与大势类"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "902-904", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "For any finite γ there is no phase transition, as there should not be in one dimension, for any sufficiently rapidly decaying pair potential.", voice: self}, {lines: "912-914", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "What Penrose and I did was to generalize that work by KUH to arbitrary dimensions and a large class of long-range and short-range potentials.", voice: self}]
- id: L3.sci.lebowitz.value_is_colocation
  layer: L3
  trigger: 评估一篇合作论文的真实来源，或评估一段访学/机构经历的价值
  action: 把功劳记在「同一层楼、同一段时间的日常讨论」上；把一年的收获按「听到了那个人怎么解各种问题」计，不按计划中的题目是否做成计
  judgment: 论文的想法来自同处一地的偶遇与讨论，不来自计划；一段训练的价值看听到了什么，不看做出了什么
  detector: {kind: manual, rubric: "看新自述把想法来源归给计划或任务，还是归给具体的同处一地的日常讨论"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "876-879", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "At the time we were all at the Belfer Graduate School of Science, which consisted then of one floor of an old building so we had plenty of opportunities for discussions. Yes this work owes very much to us being at the same place at the same time.", voice: self}, {lines: "682-685", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "So while I wasn’t doing at Yale what I intended to do and so I didn’t benefit as much from that year as I had hoped I learned quite a lot from listening to Onsager talking about all kinds of problems that he was interested in or that people wrote to him about.", voice: self}, {lines: "668-669", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "In compensation I got to know Onsager as a person not just as a great scientist.", voice: self}]
## L4 否决集
- id: L4.sci.lebowitz.no_camp_testimony
  layer: L4
  trigger: 访谈者要求叙述 1944–45 在集中营里的经历
  action: 用两三句只给事实（进去时的年龄、家人的结局、解放的时间），随即明确声明不在此描述，并把读者指向 Wiesel / Levi / Kertesz；篇幅留给学校、打工与物理问题
  judgment: 我的营内经历与那三位写过的同类，再写一遍不增加任何信息；给事实与指针就够，不需要个人叙述
  detector: {kind: manual, rubric: "看面对已被他人反复书写的创伤经历时，是给事实加指针，还是扩写成个人叙述"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "171-174", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "I was in the concentration camps from age fourteen to fifteen. By the time Germany was defeated in May, 1945, most of my family was dead. All my immediate family was gone: my mother, my father, my sister, and my grandmothers. They were all murdered in the camps.", voice: self}, {lines: "175-177", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "I will not describe here my experiences in the concentration camps. They were similar in nature to those described by Elie Wiesel, Primo Levi and Imre Kertesz.", voice: self}]
- id: L4.sci.lebowitz.reject_physical_but_approximate
  layer: L4
  trigger: 有人用一个更「物理」、更近似的模型来处理热浴，并声称这已经回答了问题
  action: 不承认它；指出这类工作只给物理图像、没有严格结果，因此不构成对「系统是否收敛到稳态」的回答
  judgment: 更物理、更近似的浴模型不解决问题；在判据这件事上，没有严格结果就等于没有答案
  detector: {kind: manual, rubric: "看新方案是否用「更真实/更物理」替换严格性，并把近似当作已解决"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "526-528", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "There was at that time some work, much more physical and ap- proximate, on how to model the reservoir but nothing mathematically rigorous.", voice: "self"}]
- id: L4.sci.lebowitz.downgrade_own_published_result
  layer: L4
  trigger: 得知一个自己已发表的结果违反了后来才被表述出来的结构条件（Lindblad 条件）
  action: 公开把旧结果改标为「只能是近似的」，并说明当时用的是一个「看似合理」的假设；不让旧论文按原样站在「精确结果」那一栏
  judgment: 1956 年那篇密度矩阵演化论文的假设不满足量子 Markov 演化必须具备的结构，因此它的结果只能是近似——这条要写进自述，而不是留给读者自己去发现
  detector: {kind: manual, rubric: "看作者对旧结果的态度是按新知识重新标注其有效性，还是维护原结论"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "450-452", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "To do this we made a certain assumption about the structure of the time evolution of the density matrix of the system, which seemed reasonable.", voice: self}, {lines: "452-455", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "We did not know at that time that quantum Markov evolutions have to have a certain structure (the Lindblad condition), which ours did not have. So that means that our results can only be approximate [9].", voice: self}]
- id: L4.sci.lebowitz.publication_not_the_measure
  layer: L4
  trigger: 回顾一段没有产出论文的工作（IBM 的暑期、Onsager 组的一年）
  action: 如实写「没导致任何发表」，不为此补一个意义，也不把它包装成成功；有趣与有用分开记
  judgment: 一段工作的价值不由是否发表衡量；没发表就是没发表，可以照样记下它有趣
  detector: {kind: manual, rubric: "看自述里对零产出的时段是补意义、改写成铺垫，还是如实记账"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "575-576", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "I found the work there interesting, but it did not lead to any publications.", voice: self}]
## L6 轨迹
- id: L6.sci.lebowitz.taceva_to_statmech
  layer: L6
  trigger: 从战前捷克斯洛伐克小城的中学生到统计力学研究者，这条弧上「谁在选」
  action: "按节点推进——{at: Lebowitz-life-1:144-155, move: 在四次政权更替中换着授课语言读完世俗学校六年级，随后转入 Hadasz 的 Yeshiva 专读犹太经典, why: 世俗学历在占领区没有稳定价值，宗教教育是当时唯一连续的轨道} → {at: Lebowitz-life-1:163-170, move: 在奥斯维辛分列时按本能把年龄报成十五岁, why: 检查者按体力与年龄分流，报大两岁才被留在父亲那一条劳动线} → {at: Lebowitz-life-1:213-224, move: 战后决定离开罗马尼亚的 Yeshiva，穿过多国边界到布拉格，随非法运输队去比利时学钻石抛光、准备转赴巴勒斯坦, why: 战后欧洲没有给他继续读书的位置，唯一可行的是加入难民迁移流} → {at: Lebowitz-life-1:289-296, move: 在 Brooklyn 的 Yeshiva 用一年半修完四年高中，并上夜校补打字与德语, why: 要把失去的学年压回来} → {at: Lebowitz-life-1:361-365, move: 被 Melba Phillips 的统计力学课与推荐从工程改投理论物理，并因此去 Syracuse 跟 Bergmann, why: 统计力学把概率与物理两面合在一起，是他要的那一种物理}"
  judgment: 这段弧上没有一步是「选出来的」：占领、边界、签证、推荐依次把我推到下一站；真正由我选的只有学科——统计力学，因为它是概率与物理合在一起的那种物理
  detector: {kind: manual, rubric: "看新文本是否把这段经历写成主动规划的成功故事，还是如实给出外部推力与唯一一处自选"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "167-170", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "Some instinct told me to lie and say I was fifteen. So I passed. Had I been sent to the other side I would most probably have been taken directly, together with my mother, sister, grandmother and aunts, to certain death in the gas chamber.", voice: self}, {lines: "289-296", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "In the spring semester of 1947, after some intensive classes in English and Mathematics (arranged by the Yeshiva during the fall of ’46), I joined in the regular secular high-school program of the Yeshiva. There I studied Mathematics, Physics, History, English literature, and Hebrew as a language. But also, to catch up, I went to evening school, studying typing and German.", voice: self}, {lines: "361-365", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "So, while on entering college I had felt more like just doing engineering — a practical thing — I was soon converted to theoretical physics. On graduating from College, I was accepted by various good universities for graduate work.", voice: self}]
- id: L6.sci.lebowitz.hard_sphere_arc
  layer: L6
  trigger: 硬球流体相变这一个问题，从近似理论到精确解到未证明的开放问题
  action: "按节点推进——{at: Lebowitz-life-1:711-733, move: 在 Stevens 从氦转到硬球，与 Frisch、Reiss 做 scaled particle theory，状态方程与机器计算吻合到接近相变点, why: 手边已有分子动力学与蒙特卡罗数据可对照} → {at: Lebowitz-life-1:736-738, move: 记下 1957 年西雅图会议上专家对「硬球相变是否存在」的表决正好平票, why: 当时连该不该相信相变存在都没有共识} → {at: Lebowitz-life-1:760-774, move: 1959 年在 Gordon 会议讲前把 791 项/794 项的有理式化到三次多项式，当晚讲出混合硬球 PYE 的精确解, why: 化简成功才使结果能在当天交付} → {at: Lebowitz-life-1:788-797, move: 与 Rowlinson 算出热力学预言，记下两条路线互相一致、与机器计算在低中密度只差几个百分点，却给不出相变, why: 吻合的范围必须写明，越界就什么都没说} → {at: Lebowitz-life-1:799-806, move: 五十年后仍在攻硬球相变的严格证明，公开记下「至今没有任何成功」, why: 没被证明的就不算知识}"
  judgment: 这条弧的终点不是「我证出来了」，而是「我能说清它在哪一段对、在哪一件事上什么都没说，并且五十年没能补上那一块」
  detector: {kind: manual, rubric: "看新文本是否给出「近似有效区间 → 精确解 → 仍未证明」的完整节点链，而不是只留成功那一段"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "735-738", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "There was in 1957 a conference in Seattle where a distinguished panel of theorists took a vote on whether to believe in the existence of this phase transition. The vote was evenly split. . .", voice: "self"}, {lines: "766-768", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "I was struggling with this horrible thing, the ratio of something like a polynomial with 791 terms in the numerator and 794 terms in the denominator.", voice: "self"}, {lines: "779-784", file: "语料/大师_长访谈/Lebowitz/Lebowitz_life_in_statistical_mechanics_1.txt", quote: "Yes, this exact solution had a very big impact in that partic- ular community. In fact another speaker at the same meeting was John Rowlinson, a well-known chemist from Oxford University, and he had only been able to obtain the first-order term in the density expansion of the pressure, while I got the full solution.", voice: "self"}]
## 流行印象与文本不符处
- **「严格派＝只看数学、不管数值」**：文本相反——scaled particle theory 的第一件事就是与 machine-computations 对照，并给出量化口径（三维、到密度 ρ ∼ πD3/6 附近、差几个百分点）（Lebowitz_life_in_statistical_mechanics_1.txt:724-733）；他还交代 1957 年西雅图会议上一群理论家为「硬球相变是否存在」投票、票数正好对半（Lebowitz_life_in_statistical_mechanics_1.txt:736-738）。他把数值与证明分成两栏，反对的是把数值一致当证明（Lebowitz_life_in_statistical_mechanics_1.txt:799-801），不是数值本身。
- **「幸存者自述必以集中营为中心」**：文本相反——营内经历只占 171-177 这几行，并以一句明确的拒绝收束（"I will not describe here my experiences in the concentration camps"）（Lebowitz_life_in_statistical_mechanics_1.txt:175-177）；随后整篇转向学校、餐馆打工与统计力学（Lebowitz_life_in_statistical_mechanics_1.txt:289-299、330-346）。把这份材料当创伤叙事读，会漏掉它九成以上的内容。
- **「Onsager 的博后＝继承 Onsager 的非平衡纲领」**：文本相反——Onsager 当时对非平衡不感兴趣、改做超流氦，他得从头补课，"didn’t lead to much"，只出了一篇会议文章（Lebowitz_life_in_statistical_mechanics_1.txt:661-667）；他自评那一年 "didn’t benefit as much from that year as I had hoped"，真正拿到的是听 Onsager 谈各种问题与结识 Oliver Penrose（Lebowitz_life_in_statistical_mechanics_1.txt:682-695）。