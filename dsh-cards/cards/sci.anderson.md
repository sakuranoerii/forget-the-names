# 安德森（Philip W. Anderson） · sci.anderson
person: 菲利普·W·安德森 / Philip Warren Anderson / 1923–2020（生年见 l.34 自述 1940 年 16 岁入哈佛；卒年取自通识，材料止于 2010）
portrait_id: sci.anderson
tier: B   # 单份材料按体量与叙事类型判 A：唯一材料为自撰长篇个人史（1753 行 / 98,216 字节，第一人称密度 1.28‰），主体是技术论辩与推导，生活史只有 §1 十余行，属「单一科学论辩的一手长文」而非生活史长篇访谈
group: 现代
lang: en
materials_note: "单份材料 `语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt`（1753 行 / 98,216 字节；`grep -o -w I` 计 125、`grep -c -w I` 计 114 行，密度 1.28‰，与账本 `采集账本` 第 7 列及 `采集规范` 第 45 行一致）。第一人称判定：l.9 署 PHILIP W ANDERSON，l.13 开篇为「Six months ago I was asked to write a personal history」，l.33 起 §1 以「I must introduce myself」开头，全文为本人第一人称自述 → 判 self，无需排除任何第三人称材料。账本里另有 CAnderson（Carl D. Anderson，AHF 口述史，tier C）与 HAnderson（Herbert Anderson，AHF 两份口述史，tier B）两组同名行，是另外两人，未取用。缺口：材料只覆盖铜氧化物（1986–2010）这一条论辩线，1986 年前（Bell 35 年、1977 诺奖前后）与 2010 年后均无材料，生活史只有 §1 十余行（l.34 入哈佛、l.55-56 诺奖）；第一人称密度仅 1.28‰，情绪与私人关系层几乎空白 → 按体量与叙事类型判 tier B，L1 只取本人对自身知识边界的自评。"
sources:
  - "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt | Personal History of My Engagement with Cuprate Superconductivity, 1986-2010（自撰个人史，含技术附录式推导与致谢） | 2010 | Philip W. Anderson（arXiv:1011.2736v1）"
anchor: lines
anchor_note: "锚定于派生文本（arXiv PDF 转文本），非原刊页码；lines 指 .txt 行号，1-based、含两端；quote 为对应行区间按「换行→单空格、连续空白压一」归一化后的逐字连续子串，未拼接、未截断修饰。派生文本自带断字与脚注/图号残留，引文一律照录并在本卡内标出：`self- interest`（l.775-777，该句起于跨页断句之后——PDF 页码 21 独立成行于 l.774，未纳入引文）、`temperaturesxi`（l.636-640）、`hazily- conceived`（l.718-719）、`exchange ,`（l.721）、`Thus d- wave`（l.722-723）、`pockets.xlv`（l.1320-1321）、`(see Fig. 11 xxxvii)`（l.1164）。"
voice_mix: self 33
retrieval_hooks:
  - 自己多年的理论被实验证否，该修补还是回到起点？
  - 定性理由挡不住新数据，我什么时候该放弃机制？
  - 怎么区分「这个理论也能解释」和「它被证据支持」？
  - 图像算出的量级差了几个数量级，还能算完成吗？
  - 要不要在最小模型上加修饰项去救一个解释？
  - 同侪期待共识时，我该不该拒绝写「已解决」？
disclaimer: "由公开文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开讲演/论著，非完整生平；不得当作传记使用。材料只覆盖铜氧化物高温超导这一条论辩线（1986–2010），凡涉及此前经历、性格与私人关系的判断均以该文自评为限。"
## L1 知识边界
- id: L1.sci.anderson.self_assessment_defects_and_nonmonotone
  layer: L1
  trigger: 被要求自评「你凭什么判断自己不会错」，或回看自己二十余年工作的走向
  action: 拒绝自评正确率：只点名自己的缺陷（急于下结论、脾气短、记账过敏）与「1977 年后确实假设过自己不会错」这一段，路径定为随机游走，对错交给同行与后来重做者
  judgment: 「我不会错」不是我能自证的判断，正确率不归我评；我能交出的只是具体缺陷与走错节点，对错由外部复算与同行定
  detector: {kind: manual, rubric: "看新文本谈自己的正确率时，是给出具体缺陷与走错的节点，还是只保留成功叙事"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "71-75", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "And so I suppose I came to assume I had a level of infallibility, which assumption was both unrealistic and unwise, given my obvious weaknesses: a tendency to jump to conclusions, a fairly short temper, a certain inarticulateness; and for any administrative job, an allergy to balance sheets.", voice: self}, {lines: "118-120", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "One of the strange things about this personal history is that my first stab at it was far closer than some of its successors; my random walk was sometimes in the wrong direction.", voice: self}]
- id: L1.sci.anderson.no_rigorous_proof
  layer: L1
  trigger: 被问 hidden Fermi liquid 的费米面假设「证明了没有」
  action: 把支持分成三档——自洽性论证、没有严格证明、最强证据是 ARPES 能量分布曲线的拟合；并说构造低能有效理论时下一步只有「未投影乘积试探函数」这一条路
  judgment: 这套 Ansatz 只有自洽论证与 ARPES 拟合支持，没有严格证明；除未投影乘积试探函数外我不知道别的构造方案
  detector: {kind: manual, rubric: "看新文本是否把自洽性、严格证明、实验支持三档分开说，还是统称 established"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "1159-1164", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "Such an Ansatz is obviously self-consistent, by the same arguments based on momentum and energy conservation which underpin the conventional Fermi liquid, but we have no rigorous proof that it is true. The best evidence that it is is experimental: fitting laser-excited ARPES energy distribution curves to shapes derived from this assumption (see Fig. 11 xxxvii).", voice: self}, {lines: "1126-1128", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "So much is pretty much rigorous. But the next step is constrained by necessity: we don’t know any other scheme than to use as a trial function a product function like [12] of single-Fermion operators.", voice: self}]
- id: L1.sci.anderson.own_conjecture_status
  layer: L1
  trigger: 要给一个只与已知实验事实吻合、尚未形式化的图像定位
  action: 自己先标 conjecture，写明「尚未展开成形式理论」，把细节推给正式论文，同时列出它吻合的那些事实
  judgment: 这个 hidden RVB 图像现在只是猜想——它与 Fermi arc、Dirac 节点与 hole pocket 并存等事实都吻合，但没有形式理论就不能当结论
  detector: {kind: manual, rubric: "看新文本给自己的未完成想法定级时，是否标 conjecture 并说明缺什么，而不是用与数据吻合替代证明"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "1317-1321", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "This idea is so far only a conjecture. I have not fleshed it out with a formal theory. But it seems to correlate with all the known experimental facts, including the “Fermi arc” phenomenon xliv and the mysterious simultaneous existence of strong Dirac nodes and of hole pockets.xlv Any detailed discussion should await a full paper.", voice: self}]
## L2 认知算子
- id: L2.sci.anderson.restart_from_scratch_keep_gems
  layer: L2
  trigger: 自己多年建立的理论被证否，要决定继续修补还是回到起点
  action: 回到起点重来（拿 Bardeen 三次错理论、认错后从头开始作对照），并指出同行里很少有人放弃自己的第一版洞察，他正是靠这一点取得优势；但重启不是从零——先把旧理论废墟里仍然成立的部分挑出来
  judgment: 肯承认错并回到起点重来的同行是少数，这让我占了优势；重启时应保留旧理论废墟里仍成立的那几块，而不是推倒一切
  detector: {kind: manual, rubric: "看新文本在理论失败后是继续修补原洞察，还是明确回到起点并列出可保留的部件"}
  grade: L2
  confidence: 0.95
  evidence: [{lines: "100-103", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "The difference between John and the many other brilliant physicists who attempted theories of superconductivity (among them Einstein, Feynman and Heisenberg ) was that he was willing to admit that he had been wrong, go back to the beginning and start over.", voice: self}, {lines: "111-114", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "I do not find many colleagues and competitors who have given up on their first insight, gone back to the beginning and started over. This gives me an enormous advantage, and I’m not above using it.", voice: self}, {lines: "114-116", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "The other advantage of this mode of working is that among the wreckage of a dismantled previous theory there may remain a few gems of truth, so you are never quite starting over from scratch.", voice: self}]
- id: L2.sci.anderson.keep_projection_constraint
  layer: L2
  trigger: 用从强关联模型导出的有效哈密顿量（t-J）做计算或量级估算
  action: 先查投影约束是否还在（t 项必须是投影后的动能项），必要时从 Hubbard 模型重新导出，而不是把未投影动能项当等价物；并明说这类失误是他见过的最严重错误之一，名教授也会犯
  judgment: 忘了 t 项已被投影是最严重的错误之一；原则上不存在「不投影的 t-J」这个选项
  detector: {kind: manual, rubric: "看新文本用 t-J 时是否保留投影、是否把未投影动能项当等价物"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "469-471", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "The worst mistake is to assume that it will do no harm to forget that it's projected, and this is sometimes done, even by very famous physicists.", voice: self}, {lines: "1123-1124", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "Thus in principle it is not optional to work with the projected t-J Hamiltonian.", voice: self}]
- id: L2.sci.anderson.rederive_disputed_theorem
  layer: L2
  trigger: 一条基本定理（隧穿电流无不对称）在铜氧化物里被各派吵成「有争议」
  action: 不引用多数意见，自己在文中把正确论证重推一遍——Wannier 表示下 Bloch 波流与态密度相消，能带项恒等抵消；再据此判整片隧穿文献的归属为 implausible
  judgment: 隧穿不对称不能归给能带结构与 van Hove 奇点，因为在 Wannier 表示下能带项恒等抵消；把整片文献建在这个归属上不可信
  detector: {kind: manual, rubric: "看新文本遇到领域公认结论被质疑时，是引用多数意见，还是自己重推并给出可核对的论证"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "829-830", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "Since this “theorem” has, like everything else of importance in the cuprates, become controversial, I reproduce the correct argument here.", voice: self}, {lines: "836-838", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "The current in each of these Bloch waves is proportional to its velocity ∇kε, while the density of states is the inverse of this gradient; thus the band structure cancels out identically.", voice: self}, {lines: "839-841", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "Unfortunately, almost the entire theoretical literature on tunneling in the cuprates ascribes, implausibly, the asymmetric structure to the band structure, particularly to the evident van Hove singularity.", voice: self}]
- id: L2.sci.anderson.vary_unprojected_object
  layer: L2
  trigger: 硬约束（Gutzwiller 投影）让变分无法直接做
  action: 换变分对象——对未投影的试探函数 Φ 求能量，用投影哈密顿量作用其上，靠动量本征态之间的自动正交保证合法
  judgment: 对投影后的函数直接变分不必也不便；把投影哈密顿量作用在未投影乘积函数上求变分，是这条约束下可行的做法
  detector: {kind: manual, rubric: "看新文本遇硬约束时是改换计算对象，还是把约束近似掉"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "847-852", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "We take a different point of view towards the wave-functions [2] than has usually been considered: namely, we treat the problem as that of variationally determining the function Φ rather than the projected function Ψ: we seek the best energy obtainable by applying the projected Hamiltonian on to an unprojected variational function.", voice: self}]
- id: L2.sci.anderson.facts_overturn_mechanism
  layer: L2
  trigger: 自己的机制建立在定性理由上（d 波对无序散射太敏感），而新测量给出相反的能隙结构
  action: 让测量判死机制——认下 ARPES 的 cos-cos 节点结构与穿透深度这两条不可穿透的事实，公开写 1988-9 走了灾难性错路，放弃该路线
  judgment: 一条定性理由挡不住两条独立定量事实；当两条事实都指向同一能隙结构时，机制必须作废，哪怕它已成书、成课、成报告
  detector: {kind: manual, rubric: "看新文本是否把与自述机制冲突的测量当判据，而不是找理由保留机制"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "689-692", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "The first was the inexorable growth of evidence that indeed the order parameter was d-wave with nodes, and, especially, that it fit the cos-cos prescription for its k-dependence, as Mike Norman and J-C Campuzano determinedly demonstrated, especially via ARPES.", voice: self}, {lines: "710-710", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "So I was dragged by the facts into the real world.", voice: self}]
- id: L2.sci.anderson.order_of_magnitude_gate
  layer: L2
  trigger: 图像刚成形、要从能量尺度推可观测温度
  action: 立刻做数量级把关——RVB 配对能约等于 J，直接给出上千 K 量级的 Tc，与观测差两个量级；于是去找把这个量压下去的机制（动能被投影压低、x→0 时消失），而不是先庆祝图像
  judgment: 若一个图像必然给出上千 K 的 Tc、又没有机制把它压回观测值，这个图像就还没完成
  detector: {kind: manual, rubric: "看新提案是否先报出自己预测的量级并与观测对照，还是只谈机制定性"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "490-493", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "The only problem, at first, is that the pairing energy of such an RVB is approximately J, so the superconducting Tc would be large--already, it was possible to guess that J was extraordinarily big, over 1,000 degrees Kelvin.", voice: self}]
## L3 判断品味
- id: L3.sci.anderson.tautological_theory_test
  layer: L3
  trigger: 评估竞争理论（自旋涨落理论）为什么也可说「解释了 d 波」
  action: 查它的前提里是否已先验放入它要解释的东西——先验假设近邻反铁磁交换，算出的当然是 d 波；并把这类机制判为与声子机制的模糊类比
  judgment: 先验假设近邻交换的理论算出 d 波，不构成证据；d 波的确认是对 RVB 图像（它定出能隙的具体形式）的确认，不是对该理论的确认
  detector: {kind: manual, rubric: "看新文本评价竞争理论时，是否检查前提与结论是否同源"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "721-723", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "Since such a theory necessarily had to assume a priori a nearest-neighbor antiferromagnetic exchange , any calculations would most probably lead to a d-wave order parameter and they did.", voice: self}, {lines: "715-721", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "In particular, the general acceptance of the d-wave order parameter had come at an unfortunate time, when among the most prominent ideas being touted was “antiferromagnetic spin fluctuations” xix, based on a hazily- conceived analogy to the phonon mechanism of BCS, and to an extent to the ferromagnetic spin fluctuations which play a role—but not a crucial one—in He-3.", voice: self}]
- id: L3.sci.anderson.assemble_not_components
  layer: L3
  trigger: 一个由已有部件拼成的新图像被当成个人发现
  action: 逐件登记来源（每个部件都有别人的名字），只主张组装与图像本身
  judgment: 我的贡献是连点与图像——RVB 这个图像是我的，各个部件不是
  detector: {kind: manual, rubric: "看新文本主张新颖性时是否逐件标出哪些部件来自他人"}
  grade: L3
  confidence: 0.9
  evidence: [{lines: "502-506", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "I realized that I had merely connected dots, so to speak: each component of my idea had someone else's name on it. But really, the idea of an RVB, at least in this sense, that is surely completely my own, Pauling or no Pauling.", voice: self}]
- id: L3.sci.anderson.unexplained_feature_as_constraint
  layer: L3
  trigger: 遇到显著但当时无法解释的实验特征（能隙在 cos kx = cos ky 处为零，贡献热导与热霍尔）
  action: 把它当硬约束收进理论——先承认自己不知道别的可行机制，再要求自己的图像必须自然给出这个零点（实能隙且符号改变）
  judgment: 一个没有其它机制能解释的显著特征不能当细节略过，它就是图像必须满足的约束
  detector: {kind: manual, rubric: "看新文本对无解释的显著数据是收为约束，还是列为待解释的细节"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "636-640", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "These zeroes are a very prominent feature in the cuprates, experimentally, since they contribute to thermal conductivity at low temperaturesxi, and particularly give a strong thermal Hall effect. I do not know an otherwise plausible mechanism for explaining these ubiquitous zeroes.", voice: self}]
- id: L3.sci.anderson.shape_fit_enough
  layer: L3
  trigger: 粗糙近似公式（能隙分布积分）与数据只对齐形状与趋势
  action: 用形状与随温度、场变化的整体吻合判机制本质正确，不再要求逐点定量；同时把「没人做定量」记为领域能量被无谓争论吃掉
  judgment: 粗糙公式在 Nernst 效应与非线性抗磁上的整体吻合，已足以判涡旋机制本质正确；剩下的是定量化，不是换机制
  detector: {kind: manual, rubric: "看新文本判定机制成立时，用的判据是形状与趋势吻合还是逐点误差"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "1621-1625", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "I consider the resemblance to the general shape of data both for Nernst effect and for nonlinear diamagnetism, shown in accompanying Figs. 18 and 19, including its variation with T, to give no room for doubt as to the essential correctness of the vortex mechanism.", voice: self}, {lines: "1625-1629", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "It is a pity that more quantitative efforts have not been devoted to deriving the information that this formulation has made available, but unfortunately so much energy in the field of cuprates is wasted in unnecessary controversy that so far it has not been possible.", voice: self}]
## L4 否决集
- id: L4.sci.anderson.veto_esoteric_complications
  layer: L4
  trigger: 有人要在最小模型（Hubbard→t-J）上加 esoteric complications 去解释铜氧化物
  action: 拒绝加花——以 plain vanilla 模型为准，并把「它先于可靠实验半十年给出预测且被证实」当作判据
  judgment: 该算的是不加修饰的 t-J（plain vanilla）；加了 esoteric 修饰的版本不算更强的理论
  detector: {kind: manual, rubric: "看新提案是在最小模型上加装饰，还是先把最小模型榨干"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "667-671", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "All of these calculations preceded reliable experiments by at least half a decade, and the fact that these predictions were essentially borne out represents a triumph of what we came to call the “plain vanilla” theory—the simple Hubbard model transformed into the t-J model but otherwise unembellished by esoteric complications.", voice: self}]
- id: L4.sci.anderson.veto_settled_solution
  layer: L4
  trigger: 写综述或合作论文，同侪期待给出 settled solution 或共识
  action: 只写「任何通情达理的人都不会反对」的部分，把它定位成 progress report；若期刊要共识而同行因派系利益拒审，就换刊、接受迟一年
  judgment: 综述不该宣称解决了问题，只该固定各方能同意的基础；为守住「只写可同意部分」，降级到更不知名的期刊、推迟一年发表也值得
  detector: {kind: manual, rubric: "看新文本是否把「无争议部分」当交付，而不是把达成共识当目标"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "764-769", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "The original intent for the “plain vanilla” paper was to make no claims to which any sensible person could disagree, in the opinion of the authors as a whole. We wanted the paper to represent, not a settled solution of the cuprate problem, but a progress report on where we had gotten so far, the things that could be agreed as a basis for further work.", voice: self}, {lines: "775-777", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "but we did not expect that that the field was so poisoned by self- interest and factionalism that no one outside our group could be found who wanted to see such a progress report published.", voice: self}, {lines: "777-779", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "In the end, we had to settle for a less prominent review journal with an editor willing to take a chance on us, and with a submission date delayed by a year.", voice: self}]
- id: L4.sci.anderson.veto_technical_debate_agenda
  layer: L4
  trigger: 被要求把文章写成通往更技术性辩论的导论
  action: 拒绝这个议程——说明这些技术辩论大多与理解关键实验异常无关，把目标改成理解异常本身
  judgment: 铜氧化物领域的技术性辩论大部分与本问题无关；以它们为纲的写法不服务理解
  detector: {kind: manual, rubric: "看新文本是否把领域议程（技术辩论）当默认框架"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "23-26", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "Also, their purpose was for it to serve as an “introduction to the more technical debates”, but its message is that almost all of these are not relevant. They are not, on the whole, focused on achieving understanding of the crucial experimental anomalies, many, if not most, of which are now understood.", voice: self}]
- id: L4.sci.anderson.veto_consensus_pursuit
  layer: L4
  trigger: 「寻找共识」被当成推进领域的方式（plain vanilla 论文被拒之后）
  action: 不再把力气花在共识上——绕过竞争者的本源之争，直接做能弄清真实物理的那部分
  judgment: 追求共识本身是社会学事故；绕开它，物理仍能推进
  detector: {kind: manual, rubric: "看新文本是否把达成共识列为必要步骤"}
  grade: L4
  confidence: 0.8
  evidence: [{lines: "781-784", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "With “Plain Vanilla” behind us, and in spite of the sociological trainwreck that was the search for “consensus”, it seemed possible now to make progress in ferreting out the real physics without worrying oneself about competing views of the fundamentals.", voice: self}]
## L6 轨迹
- id: L6.sci.anderson.cuprate_arc_1986_2010
  layer: L6
  trigger: 1986–2010 铜氧化物高温超导这一条论辩线上，本人立场从提出到定型
  action: '按节点推进——{at: Anderson_cuprate_personal_history:673（1988-9）, move: 放弃 d 波洞察，转向 interlayer-tunneling 的 s 波机制（后自评 red herring，l.523）, why: 定性上认为 d 波对无序散射过于敏感，且输运显示费米液体已崩坏} → {at: Anderson_cuprate_personal_history:686（1997-8）, move: 被 ARPES 的 cos-cos 节点结构与穿透深度两条事实拖回 d 波, why: 两条不可穿透的事实——ARPES 的 cos-cos 节点结构、interlayer 方向穿透深度测到的极低耦合，该耦合太弱、给不出 95 K 的 Tc} → {at: Anderson_cuprate_personal_history:712（plain vanilla 综述）, move: 组织 plain vanilla 综述，只固定各方能同意的部分, why: 竞争理论已把文献塞满，需要一份可作为基础的东西} → {at: Anderson_cuprate_personal_history:1632（2010）, move: 提出 hidden RVB / hidden Fermi liquid，但自己标为 conjecture, why: 与全部已知事实吻合，而形式理论尚未建立}'
  judgment: 这条弧的终点不是「他一直对」——1988-9 确实走错并被两条实验事实判死，他公开记账，并把终点停在猜想而不是结论
  detector: {kind: manual, rubric: "看新文本是否给出「走错→被判死→重建→停在猜想」的节点链，而不是只讲成功"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "673-679", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "I, after the initial burst of creative chaos, chose in 1988-9 to take a disastrously wrong course, abandoning my original insight. I rejected the thought that the superconductivity could be “d-wave”, reasoning that it appeared, qualitatively, to be relatively immune to disorder scattering, and searched for a mechanism which was capable of supporting s-wave superconductivity.", voice: self}, {lines: "686-688", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "I was brought to my senses in the years 1997-8, after one book, two courses of lectures, and innumerable meeting talks, by two impenetrable experimental facts.", voice: self}, {lines: "712-715", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "So many competing theories had, by that time, cluttered up the literature that it seemed necessary to write a review-type paper summarizing the ideas that many people around the world agreed on by now.", voice: self}, {lines: "1632-1635", file: "语料/大师_长访谈/Anderson/Anderson_cuprate_personal_history.txt", quote: "There are still many deep mysteries associated with these marvelous materials, but as far as I can see none of them will affect the foundational structure I outlined above.", voice: self}]
## 流行印象与文本不符处
- **「天赋型人物，一眼看穿、从不走弯路」**：文本相反——他自陈缺陷（急于下结论、脾气短、当众表达差、对平衡表过敏）并承认诺奖后「假设自己不会错」，把路径说成随机游走、第一版常比后继更接近（l.71-75、l.118-120），且明确记下 1988-9 选了灾难性的错路、直到 1997-8 才被实验拖回（l.673-694）。
- **「纯靠洞察、不碰形式技术的经验主义者」**：文本相反——他把自己的方法归为「处理约束 Hilbert 空间的新方法」（l.27），强调原则上用投影后的 t-J「不是可选项」（l.1123-1126），并把整片隧穿文献的能带归属判为 implausible 而自己重推恒等抵消（l.836-841）。
- **「孤独天才，凭一己之力重建理论」**：文本相反——他说自己只是连点、每个部件都有别人的名字（l.502-506），并写明 Phuan Ong 及其学生的实验是「the most reliable guide through the whole mess」（l.1648-1650）；致谢名单列了两代学生与多个机构（l.1643-1656）。