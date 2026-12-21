# 阿哈罗诺夫（Yakir Aharonov） · sci.aharonov
person: 阿哈罗诺夫 / Yakir Aharonov / 1932-
portrait_id: sci.aharonov
tier: A
materials_note: 两份第一人称口述史，均为与 Guy Hetzroni 的问答式长访谈（arXiv:2508.08105v1、arXiv:2610.30998v2）：前者追 AB 效应的发现—接受—测量—解释争议，后者追 1950s–2000s 的学术轨迹与量子基础方法论，覆盖 Technion、Bristol、Brandeis、Yeshiva、South Carolina、Tel Aviv、George Mason、Chapman 全程。逐份第一人称判定：Bohm 口述史（1176 行）`grep -o -w I` = 193、账本密度 2.61‰，抽样通篇为 "Y. A." 起头的连续第一人称叙事；Personal History（1303 行）`I` = 260、密度 3.25‰，同为 "Y. A." 段第一人称 ⇒ 两份均判 tier A 自述材料，无第三人称官方小传混入。两份文件内的 "G. H." 提问段、编者脚注、Box 1 公式块、参考文献与图注都不是本人话语，已全部排除出证据；本卡所有 quote 均取自 "Y. A." 起头的答话段。缺口：材料是"回忆录+访谈"体裁，缺书信、日记与第三方证词，家庭与私人生活叙事几乎没有；L5 未建（无临床/性格评价材料），L1 只能写他对自己三处手艺边界的自评（实验、解析工具、对自身推理过程的记忆），不能写"他不知道某理论"这类客观知识边界。 换名检验：删 2 条（L3.sci.aharonov.teach_how_to_think 教学法、L3.sci.aharonov.credit_follows_idea 署名常识，后者并入 significance_not_priority）、保 2 条（L3.sci.aharonov.significance_not_priority、L3.sci.aharonov.dynamics_over_kinematics）；理由：换成任何一位优秀研究者仍成立的「教怎么想」「署名按想法」属学科共同财产，只有「动力学优先于运动学」与「看出意义才算发现」靠他的具体取舍成立。
sources:
  - 语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt | Theoretical Discovery, Experiment, and Controversy in the Aharonov-Bohm Effect — An Oral History Interview（arXiv:2508.08105v1） | 2025 | Yakir Aharonov & Guy Hetzroni
  - 语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt | A Personal History in Quantum Foundations — an Oral History Interview（arXiv:2610.30998v2） | 2026 | Yakir Aharonov & Guy Hetzroni
anchor: lines
anchor_note: 锚定于派生文本的行号（1-based 含两端），非原刊页码；引文按空白归一后为对应 lines 区间的连续子串，PDF 折行处的连字符按派生文本原样保留（如 time- dependent）；短名 `Bohm-oral-history` = 语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt，`personal-history` = 语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt。引文按空白归一后须为对应 lines 区间的连续子串。
voice_mix: self 44
retrieval_hooks: ["有人报了一个新效应，我该先怀疑它只是规范或测量方案造成的伪影吗？", "一个量被判为不可观测，我还该把它改成两路之差再试一次吗？", "常规算符测不到某差别，我该宣布它不存在，还是换一套算符？", "想弱测一个系统又不扰动它，我该先算清信号与扰动各随耦合怎么跌吗？", "争论卡在「这个量到底能不能测」，我该去写测量方程还是继续辩语义？", "一个悖论解不开时，我该先查它的前提态在物理上有没有意义吗？"]
disclaimer: 由可公开查阅的访谈文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为两篇口述史访谈（两篇访谈的版本与许可分别核对，存档平台所获权限不代表第三方获得同样的权限），非完整生平；不得当作传记使用，也不得据以推断材料未覆盖的私人生活。
lang: en
group: sci

## L1 知识边界
- id: L1.sci.aharonov.not_an_experimentalist
  layer: L1
  trigger: 一个自己提出、自己相信的效应需要在真实装置上实现（细螺线管、路径相干性、干涉条纹）
  action: 把装置可行性整块交出去：我只说这是猜测，判据在实验家与装置那一侧
  judgment: 我对实验可行性的判断不可靠，因此不归我判：我先断言 AB 效应实验上做不出来，被 Sir Charles Frank 的磁须方案和 Chambers 的实验推翻；之后只能以提建议的方式参与，直到被赶回去做理论。我的判据在纸上，不在装置上。若有人拿我的可行性判断当证据，这条就错
  detector: {kind: manual, rubric: "看新文本是把本人的实验可行性判断当作证据使用，还是只把它当作需要实验家复核的猜测"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "438-441", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "In one meeting I told everybody about this idea. I said that I felt it will never be able to be tested experimentally, because if you have a solenoid, such that the electron can go around it either from the one side or from the other, the length difference between the paths will be too many wavelengths.", voice: self}, {lines: "456-457", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "I admit, I was never particularly good at experiments.", voice: self}]
- id: L1.sci.aharonov.analytic_toolbox_outsourced
  layer: L1
  trigger: 手上的计算需要一类自己不掌握的解析工具（分数阶 Bessel 函数级数）
  action: 承认这类解析计算不归我做（查不到现成的分数阶级数），整块交给会这套数学的人，署名也归他
  judgment: 这一步我自己做不下去，不归我判：分数阶 Bessel 级数不是我的工具，是 Bristol 的 Maurice Pryce 找到可解的微分方程才过关，他拒绝署名说贡献不够。数学解析的深度不是我的强项——这类问题我转交，并先把署名让出去。
  detector: {kind: manual, rubric: "看新文本是把「不会算」如实交出去并给对方署名，还是硬撑、或把合作者的贡献吞掉"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "237-241", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "Usually, a wave gets decomposed into a superposition of Bessel functions of integer order. But in our case, the order of the Bessel functions can be fractional, depending on the flux.2 I looked at the encyclopedia of Bessel functions, and the only thing I could find there are superpositions of integer functions, not of series of fractional Bessel functions.", voice: self}, {lines: "245-246", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "I also suggested to him to be a co-author of the article, but he said that he did not contribute enough.", voice: self}]
- id: L1.sci.aharonov.unreliable_self_archaeology
  layer: L1
  trigger: 被追问某个想法"当初是怎么想到的、哪一步触发了它"
  action: 直接说记不得，只交出能确证的部分（公式、结论、当时的对话），不补一段首尾完整的发现故事
  judgment: 「当初怎么想到的」这类问题我只能给到能确证的那一层：保护性测量的起因记不得，被什么触发「单粒子波函数不行」也记不得，与 Fock 的争论只剩一句判词。若我给出带日期的完整因果链，那是编的。
  detector: {kind: manual, rubric: "看新文本在缺具体触发点时是给出带日期的回忆，还是如实留空并只保留可确证部分"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "962-963", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "I don’t remember the origin of this idea, but it is another version of weak measurements.", voice: self}, {lines: "979-982", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "At the beginning I thought that finally I can see that it’s possible to associate a wave function with a single particle. But later I realized that’s wrong because, really, it is effectively an ensemble. I don’t remember what made me realize this.", voice: self}, {lines: "332-333", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "I must say that I have extremely limited recollection of the details of this debate.", voice: self}]
## L2 认知算子
- id: L2.sci.aharonov.make_the_phase_relative
  layer: L2
  trigger: 算出某个新效应只表现为一个乘在波函数上的整体相位，而"相位不可观测"（可观测量都由 ψ*ψ 构造）
  action: 把装置切成两个空间区域各积累不同相位，用两路干涉把相对相位读出来
  judgment: 「相位不可观测」只对整体相位成立；变成两路径之间的相对相位后它立刻可测。若一个所谓不可观测量在改成差分后仍读不出差异，这条判据就作废
  detector: {kind: manual, rubric: "看新文本遇到「这个量不可观测」时是收手，还是去构造一个两路径/两参考的差分把它显形"}
  grade: L2
  confidence: 0.95
  evidence: [{lines: "148-151", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "But a phase is not observable, since the observables are derived from terms such as ψ ∗ ψ , which do not depend on a time- dependent phase. Thus, a potential that was only a factor of time did not lead to anything interesting, and it really annoyed me.", voice: self}, {lines: "153-155", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "I thought of the possibility of having two different regions in space, such that in one region I have one time-dependent potential, and in another region I have a different time-dependent potential.", voice: self}]
- id: L2.sci.aharonov.epsilon_vs_epsilon_squared
  layer: L2
  trigger: 想用一个极弱的耦合测系统，同时不能扰动它已确定的量（σx、σy 同时为 1 的中段时刻）
  action: 估信息与扰动各自的耦合标度（∝ε 与 ∝ε²），按这条缝隙改用 1/ε 个粒子的系综取平均
  judgment: 弱耦合不是"看不清"的同义词：扰动比信号掉得快一阶，所以在系综上取平均就能得到精确读数。弱测量与弱值的整条路线就建在 ε 与 ε² 之间的这条缝隙上
  detector: {kind: manual, rubric: "看新测量方案是只盯单次信噪比，还是把扰动随耦合的高阶标度算出来并改用系综"}
  grade: L2
  confidence: 0.95
  evidence: [{lines: "876-877", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "what will happen if I make a measurement that interacts so weakly with the particle that it will not change σx and σy", voice: self}, {lines: "880-881", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "Therefore, in an ensemble of 1/ϵ particles I will be able to see the effect of the measurement, and I will indeed find the value two.", voice: self}]
- id: L2.sci.aharonov.change_the_observable_algebra
  layer: L2
  trigger: 两个波包空间上完全分离（中间波函数严格为零），要问"这两支的差别在哪、怎么观测"
  action: 先检查常用算符（p、q 的多项式）是否对差别全盲——确认全盲——然后换到共轭变量的周期函数（modular momentum，cos(pL/ℏ)）上，把非定域相对相位装进算符代数
  judgment: 若所有常规观测量对某差别取零，正确反应不是宣布差别不存在，而是承认"当前算符集不够用"，再去找对它敏感的周期算符；相对相位搬进 modular momentum 之后，波函数本身就可以被丢掉
  detector: {kind: manual, rubric: "看新文本在「常规算符测不到」时是宣布不可观测，还是去扩算符代数"}
  grade: L2
  confidence: 0.95
  evidence: [{lines: "746-748", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "if the wavefunction completely vanishes between the two packets, then none of the usual observables, those constructed from powers of momentum and position, can capture the difference.", voice: self}, {lines: "748-750", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "To fully describe the situation, the relevant observables must include periodic functions of momentum. The Hermitian modular momentum operator cos(pL/ℏ) is such an observable.", voice: self}, {lines: "756-757", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "I replaced the whole idea of the wavefunction with the averages of this new modular momentum and its non-local equation.", voice: self}]
- id: L2.sci.aharonov.write_the_measurement_as_hamiltonian
  layer: L2
  trigger: 一场关于"某个量在量子力学里能不能被测"的争论（Bohr–Rosenfeld 的电场测量、Landau–Peierls 与 Fock 的时间–能量）
  action: 不参与语言层面的解释之争，直接把测量过程写成一个显式哈密顿量（系统坐标耦合到指针动量），把指针读数与被测量的关联算到底，再检查扰动是否在测量结束后恢复
  judgment: 争论"能不能测"之前先把测量方案写下来算：这样做，Bohr 与 Rosenfeld 花两三年才找到的电场测量方案几分钟就出来；时间–能量不确定性的"定义算子"也是这么定下来的——时间只能由系统自身的演化来定义
  detector: {kind: manual, rubric: "看新文本在争论可测性时是给出显式测量哈密顿量与指针读数，还是停留在语义层面"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "436-438", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "we found that if you just follow carefully von Neumann’s scheme of measurement, you get the right result immediately and clearly, the one that took them two years to find.", voice: self}, {lines: "294-297", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "I told Bohm that the time at which you measure something has to do with the clock in the laboratory, it has nothing to do with the system itself. I said that the only meaningful time–energy uncertainty for a system is related to how the system itself defines time through its own evolution.", voice: self}]
- id: L2.sci.aharonov.time_symmetric_bookkeeping
  layer: L2
  trigger: 局域化测量带来"塌缩灾难"（位置一确定，动量就无限不确定，似乎要一个瞬时的物理过程来解释）
  action: 改记账方式：让一次测量也携带「来自过去测量」的信息（两态矢量/ABL），拆掉「测量只给未来信息」的默认设定
  judgment: 所谓灾难有一部分来自记账的不对称：承认测量也携带关于过去的信息，塌缩就不必被解释成一个瞬时物理过程。这条思路后来长成两态矢量形式与弱值
  detector: {kind: manual, rubric: "看新文本是给塌缩补一个瞬时机制，还是改掉「测量只提供未来信息」这条记账约定"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "509-514", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "It occurred to me that if the measurement tells you not only information about the future, but also information about what was there before— maybe even before the measurement—the particle was already there when you found it.", voice: self}, {lines: "512-514", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "a particle at a given time has two kinds of information: one coming from the past measurement, and one coming back from the future.", voice: self}, {lines: "518-520", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "The idea was that the way to avoid the catastrophe that happens when you localize a particle—the only way to solve it—is by saying that the information is also relevant for the past", voice: self}]
- id: L2.sci.aharonov.veto_ontology_through_another_channel
  layer: L2
  trigger: 要给"波函数到底是什么"选一种本体论（弥散的物质波 vs 确定位置）
  action: 不靠哲学偏好，把候选本体论塞进另一条已知物理通道里检验：若电子电荷也随波函数弥散，那么波函数塌缩到确定位置时就该发出电磁辐射；这一步给不出，方案即被判死
  judgment: 塌缩不产生辐射是硬事实，所以电荷不能跟着 |ψ|² 弥散；"位置必须确定"这个结论是被电磁辐射这条通道逼出来的，不是解释上的选择
  detector: {kind: manual, rubric: "看新文本的本体论取舍是否经过另一条已知物理通道（守恒、辐射、热力学）的检验，还是只做语言比较"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "782-783", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "If the electron is a wave smeared over different locations, is its charge also smeared?", voice: self}, {lines: "783-786", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "If so, the collapse of the wave function to a definite position would have resulted in electromagnetic radiation, so it makes no sense. This the important reason in my opinion to prefer a well defined location.", voice: self}]
## L3 判断品味
- id: L3.sci.aharonov.dynamics_over_kinematics
  layer: L3
  trigger: 在两个都很"量子"的效应之间排优先级（EPR 纠缠的相关性 vs AB 相位的动力学改变）
  action: 用「改的是概率分布本身（动力学）还是只是两体概率不可分解（运动学）」给效应排序，把动力学排在前面
  judgment: 一个效应的分量看它是否真的改变动力学量；纠缠有意思，但它不是展示量子力学最重要新面向的那个效应。这个排序在当时与多数人相反，他仍然这么排
  detector: {kind: manual, rubric: "看新文本给量子新奇性排序时用的是动力学标准，还是反直觉/知名度标准"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "534-536", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "I did not find this very exciting. For me it was much more important to pay attention to the Aharonov-Bohm kind of nonlocality. In my view there are two types of nonlocality, EPR type, which is kinematical, and the AB type.", voice: self}, {lines: "541-542", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "I still believe that entanglement is interesting, but it’s not the one effect that demonstrates the most important new aspects of quantum mechanics.", voice: self}]
- id: L3.sci.aharonov.significance_not_priority
  layer: L3
  trigger: 要评一件工作的价值与归属（谁先说了一句 vs 谁看出它是基本问题、念头是谁的）
  action: 只按「谁看出它是基本问题、念头是谁的」记账，把时间先后与工作量降为细节
  judgment: 看见现象而不识其意义不构成发现；贡献要拆成想法与计算两笔，署名该反映想法归属——按此 Ehrenberg–Siday 只是顺手记下一个 curious 现象，效应该叫 AB；EPR 那篇想法是 Bohm 的，他排前。判死的条件：若有人先看见并把它展开、我的规则却仍判他无贡献，这条就错
  detector: {kind: manual, rubric: "看新文本争归属时是按时间先后/工作量，还是按是否看出意义与念头归属"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "418-419", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "The important thing was the significance that we saw in the effect, as a fundamental issue.", voice: self}, {lines: "423-427", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "I believe it was obvious that they did not see the significance of the effect as a kind of fundamental problem of interaction. It was a small part of their article, and nobody paid attention to it. It’s interesting, now, that there are many examples where people see something without realizing its significance.", voice: self}, {lines: "179-181", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "By the way, this article and the later comment about it (Bohm and Aharonov, 1960) are the only articles we wrote where Bohm’s name appears first, because it was his idea. The other articles we wrote together were my idea.", voice: self}]

## L4 否决集
- id: L4.sci.aharonov.reject_meaningless_premise
  layer: L4
  trigger: 一个被同行当成真悖论的装置（超导体里整数通量与半整数通量的叠加，外部测量"隔着"超导体影响它）
  action: 不修补机制，先判前提：这个叠加态在超导体里根本不存在、没有意义，它是混合态；据此宣布悖论消失，而不是给它造一个机制
  judgment: 悖论的解法可以是"前提不成立"；把无意义的前提当真问题去解释，会把人引到造机制的死路上
  detector: {kind: manual, rubric: "看新文本是给悖论补一个机制，还是先判前提态是否有物理意义"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "625-626", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "Now suppose we have a situation where inside the superconductor you start with a superposition of two fluxes.", voice: self}, {lines: "635-637", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "It turns out that the solution to the paradox was that there is no way to have a superposition of integer and a half integer inside the superconductor. There is no meaning to it, it’s a mixed state.", voice: self}]
- id: L4.sci.aharonov.reject_dont_understand_accept
  layer: L4
  trigger: 有人说量子力学的正确态度是"不要试图理解它、接受它"，并由此推出不确定性是公理、没有量子实在、没有逻辑
  action: 直接否掉这套「常见说法」：拿 von Neumann 的测量方案把 Bohr–Rosenfeld 的电场测量重算一遍，表明「不可理解」不是物理必然
  judgment: 「别试图理解、接受它」这条态度本身生产了混乱：它把技术困难（怎样把测量写成数学）说成本体论上的禁令。他还补一句，在不确定性问题上爱因斯坦比 Bohr 更对
  detector: {kind: manual, rubric: "看新文本是否把「不可理解」当结论，还是当待解决的技术问题"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "418-419", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "I think that many common things people say about quantum mechanics are wrong: that indeterminism is a fundamental axiom.", voice: self}, {lines: "432-433", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "Bohr, more or less, said that there is no way to understand quantum mechanics. Don’t attempt to understand it, accept it.", voice: self}, {lines: "438-440", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "So it exactly shows how the refusal of Bohr to think about the mathematics of quantum theory as a story hindered him from finding a solution you can get in five minutes.", voice: self}]
- id: L4.sci.aharonov.reject_evasion_of_nonlocality
  layer: L4
  trigger: 有人提出把非定域性解释掉的替代说明（波函数解析尾巴伸进场区、Madelung 流体力学改写、隐变量的一部分变体）
  action: 把这类改写式说明统一判为回避非定域这个真问题
  judgment: 若一个说明的全部作用是让非定域性从叙述里消失、却不给出新的可测结论，它不是解释而是回避。后来与 Shushi 的工作把这类改写换成"方程不稳定"，等于承认原问题还在
  detector: {kind: manual, rubric: "看新文本对非定域性异议的处理是给出新的可测量差异，还是只做表述层面的消除"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "334-336", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "I think it’s like saying you can tell what someone is thinking just by looking at their fingernail; it’s an absurd way to approach physics.", voice: self}, {lines: "347", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "All these approaches are just ways to avoid the real issue of non-locality.", voice: self}]
- id: L4.sci.aharonov.reject_authority_verdict
  layer: L4
  trigger: 权威（博士答辩委员、Fock、Bohr 一派）在指不出具体错误的情况下判定你错了
  action: 不因对方地位改判：要求他指出错误在哪，指不出就继续，最后用自己的显式构造说服他
  judgment: 「我们仍然确信你错，但找不到错在哪」不是有效判决；判据只能是能不能指出错误或给出反例。Peierls 数周后被说服，Fock 一辈子没被说服而他判定对方完全错了
  detector: {kind: manual, rubric: "看新文本面对无具体错误的权威否定时是收回结论，还是要求指错/给反例"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "341-343", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "But we sat all morning’— it was Saturday afternoon—‘to find the mistake in what you wrote, and we could not find it. We are still sure it’s wrong but we couldn’t find the mistake.", voice: self}, {lines: "347-350", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "He still thought that you can’t measure the energy in a short time, and I showed him an example where you could do that, something from my thesis, and we discussed it for quite a while. Finally he said that he agreed with me.", voice: self}, {lines: "333", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "He was persistent, but he was completely wrong.", voice: self}]
- id: L4.sci.aharonov.no_trade_of_freedom
  layer: L4
  trigger: 面前摆着更好的资源、地位或更被认可的方向（工业界高薪理论组、行政职务、"做点实在的物理"的题目建议）
  action: 用同一条判据筛掉一切选项：它会不会占掉我自己的研究时间与自由，会就拒绝
  judgment: 研究自由比资源与地位重要，判据是可判的：四倍薪水的工业界职位因为「可能不再自由做研究」而拒绝，行政工作直接宣称不会做，导师建议的「实在方向」也不换。若某机会只增加资源而不减少自主时间，我的规则不排除它
  detector: {kind: manual, rubric: "看新文本在选择机会时用的是资源/地位判据，还是「是否保住自主研究时间」判据"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "606-608", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "They offered me four times what I had earned in Yeshiva University, but I did not take it because I was worried that I might not be free to work on my research.", voice: self}, {lines: "719-720", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "No. I never did any kind of administrative work. I convinced people that I can’t do it. I did my research, I taught, and I had PhD students.", voice: self}, {lines: "99-100", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "I told him: ‘Professor Rosen, I’m studying physics only because these questions interest me’.", voice: self}]
## L6 轨迹
- id: L6.sci.aharonov.phase_to_modular
  layer: L6
  trigger: 从"时变势只给一个不可观测的相位"到"每个基本相互作用都有定域场与周期两个面向"
  action: '按节点推进——{at: Bohm-oral-history:151, move: 承认时变势只乘一个相位、不可观测，并为此恼火, why: 死胡同本身就暴露了问题的形状} → {at: Bohm-oral-history:153, move: 清晨想到两区取不同相位、再用干涉读出, why: 把不可观测量变成差分可测量} → {at: Bohm-oral-history:746, move: 两波包分离时常规算符全盲，改用动量的周期函数, why: 算符集不够用就换算符，而不是宣布差别不存在} → {at: Bohm-oral-history:749, move: 认定 cos(pL/ℏ) 是敏感算符（modular momentum）, why: 非定域相位被装进算符代数} → {at: Bohm-oral-history:940, move: 把结论抬成"每个基本相互作用都有两个面向", why: 单个效应升级成对相互作用的一般判据}'
  judgment: 这条弧的终点不是"我发现了 AB 效应"，而是"非定域性可以被写进算符代数，于是每个相互作用都分成定域场与周期两个面向，且后者在 ℏ→0 时消失"
  detector: {kind: manual, rubric: "看新文本是否给出从死胡同到换算符、再到抬成一般判据的完整节点链"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "916-917", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "The effect teaches us that every fundamental interaction between two quantum systems always has two aspects. The first aspect is that of the local fields.", voice: self}, {lines: "940-942", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "The sharper the interactions are—as a function of space and time—the quantum nonlocal aspect, becomes more significant, and the classical effect becomes more rare.", voice: self}]
- id: L6.sci.aharonov.foundations_pariah_to_mainstream
  layer: L6
  trigger: 从"基础问题被认为没前途、导师劝年轻人别碰"到"基础问题成为量子计算与量子引力的必需品"
  action: '按节点推进——{at: Bohm-oral-history:97, move: Rosen 说基础问题该由老人去想、年轻人该做"实在的物理"，他拒绝改题, why: 选方向时把兴趣当唯一判据} → {at: personal-history:811, move: 当上教授后反而尽力劝学生别进这个冷门方向, why: 知道自己选的是就业上吃亏的路，不能替别人隐瞒} → {at: personal-history:816, move: 只收"没有基础问题就不做物理"的学生, why: 把承诺而不是能力当准入条件} → {at: personal-history:1055, move: 判定"现在人们知道基础研究很重要", why: 领域价值由后来的用途兑现，不由当时的共识}'
  judgment: 这条弧的终点不是"我赢了"，而是"这个领域的价值被后来的用途（量子计算、量子引力）兑现"；中间他做过当年劝阻他的人做过的事——劝退学生，只留下已经认命的人
  detector: {kind: manual, rubric: "看新文本是否把「冷门方向变热」写成一个带自我反转（从被劝退到劝退别人）的弧"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "97-99", file: "语料/大师_长访谈/Aharonov/Aharonov_Bohm_oral_history.txt", quote: "These are things that old people like me need to think about. You’re young, do something real in physics... solid state physics... .", voice: self}, {lines: "810-813", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "I always tried my best to convince them that they should not work in this field, because at that time quantum foundations was not a popular field. It came into fashion later, when people started to worry about quantum gravity and about quantum computers.", voice: self}, {lines: "1055-1057", file: "语料/大师_长访谈/Aharonov/Aharonov_personal_history_quantum_foundations.txt", quote: "Nowadays, people know that work in foundations is very important, for quantum computers and also for understanding how to combine quantum mechanics and general relativity.", voice: self}]
## 流行印象与文本不符处
- **「AB 效应是"矢量势比场更基本、势才是实在"的证明」**：文本相反——他今天的立场是不再把它当成矢量势的效应（`Bohm-oral-history:259-260`，「today I don’t think about it as an effect of the vector potential any more. I think about it as a non-local effect of the electromagnetic field.」），理由是他后来给出的"相互作用两个面向"框架：定域场那一面是经典的、周期那一面才是纯量子的（`Bohm-oral-history:916-942`）。把"势是实在"当他的结论，是把 1959 年的论证方式当成他 2025 年的立场。
- **「AB 效应是他一个人的发现，Bohm 只是挂名」**：文本相反且分两层——他把 EPR 那篇的关键想法明确归给 Bohm、自己只认下"计算"这一份（`personal-history:165-167`），又说 1959 年那篇是 Bohm 把双法拉第笼改成两长腔、才更接近真能做的实验（`Bohm-oral-history:173-180`）；同一篇里他还纠正 Yang 把效应叫成 Bohm–Aharonov 的说法，并让 Bohm 写信作证才改口（`Bohm-oral-history:854-859`）。归属在他这里是按"谁的想法"逐篇算的账，不是按情谊也不是按名气。
- **「他是被 Bell 定理与纠缠点燃的那一代人」**：文本相反——1964 年那篇文章他读到后的第一反应是「I did not find this very exciting.」（`personal-history:534`），并把 AB 型非定域（动力学）明确排在 EPR 型非定域（运动学）之前，说纠缠"不是展示量子力学最重要新面向的那个效应"（`personal-history:534-542`）。他在 Clauser 的赌局里站在"量子力学一定对"一侧（`personal-history:549-553`），不是站在"测出偏离"那一侧。
- **「他不关心实验，实验都是别人替他做的」**：半相反——他自认实验不行（`Bohm-oral-history:456-457`），但先是当众断言"这实验永远做不成"（`Bohm-oral-history:438-443`），被 Frank 的磁须方案和 Chambers 的当场请缨推翻；之后他长期跑 Chambers 的实验室提建议，直到被要求"回去做你的理论"（`Bohm-oral-history:453-456`）。不是不关心，是手上不行；而他也确实因为这次被推翻，从此把"实验可行性"排在自己的判断之外。