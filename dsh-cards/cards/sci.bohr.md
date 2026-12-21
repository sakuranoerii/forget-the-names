# 尼尔斯·玻尔 · sci.bohr
person: 尼尔斯·玻尔 / Niels Bohr
portrait_id: sci.bohr
tier: B
group: 现代
lang: en
sources:
  - 语料/大师_公有领域/Bohr/Bohr_OnTheConstitutionOfAtomsAndMolecules1913_pg72787.txt | On the Constitution of Atoms and Molecules（1913 三部曲）| 1913 Phil. Mag. | Niels Bohr（英文原文，pg72787）
  - 语料/大师_公有领域/Bohr/Bohr_QuantumTheoryOfRadiationAndStructureOfAtom_pg73087.txt | On the Quantum Theory of Radiation and the Structure of the Atom | 1915 Phil. Mag. | Niels Bohr（pg73087）
  - 语料/大师_公有领域/Bohr/Bohr_OnTheQuantumTheoryOfLineSpectra_pg47167.txt | On the Quantum Theory of Line-Spectra, Part I–II | 1918 D. Kgl. Danske Vid. Selsk. Skrifter | Niels Bohr（pg47167）
  - 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt | The Quantum Postulate and the Recent Development of Atomic Theory | 1928 Nature 121 Suppl. | Niels Bohr（pg72800）
materials_note: "只用四篇本人英文论著：1913 三部曲、1915 答复 Nicholson、1918 谱线专著 Part I–II、1928 Nature 补充号讲演。无自传、无书信、无他人回忆；故本卡不含 witness / clinician / record 声音，全部 evidence 为 voice: self。德文旧刊 OCR（ü→6）与未用英文篇目（pg73082、pg47464）均未取。"
anchor: lines
anchor_note: 锚定于 Project Gutenberg 派生文本的 1-based 行号，非原刊页码；文本夹有裸页码与 [Pg n] 类 OCR 残留，本卡引文均取自不含此类残留的连续句。
retrieval_hooks:
  - 新理论宣布旧定律失效，旧定律还能在什么条件下用？
  - 模型内部自相矛盾却算得对，我拿什么挡住批评？
  - 算得准够不够，判据该落在误差还是覆盖面？
  - 定义与观测冲突时，我该按什么次序让步？
  - 经典描述的有效边界，是原理问题还是量级问题？
voice_mix: self 28
disclaimer: 由公版文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开讲演/论著，非完整生平；不得当作传记使用。
## L1 知识边界
- id: L1.sci.bohr.classical_concepts_limit
  layer: L1
  trigger: 被追问「量子理论究竟放弃了什么」、或被要求不用经典概念去描述原子过程
  action: 把量子理论的特征本身定义为「承认经典物理观念用在原子现象上有根本局限」，同时承认对实验材料的解释仍建立在经典概念之上
  judgment: 量子理论没有给出替代的描述语言，它标出的只是经典概念的适用边界；一切实验解释仍依赖经典概念，所以他不能承诺「放弃经典」，只能承诺划界
  detector: {kind: manual, rubric: 遇到放弃或取代经典概念式要求时，他是否把限制改写成适用范围问题而不是新本体问题}
  grade: L1
  confidence: 0.9
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 111-113, quote: "The quantum theory is characterised by the acknowledgment of a fundamental limitation in the classical physical ideas when applied to atomic phenomena.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 113-115, quote: "The situation thus created is of a peculiar nature, since our interpretation of the experimental material rests essentially upon the classical concepts.", voice: self}]

## L2 认知算子

- id: L2.sci.bohr.conditional_licence_periodic_orbits
  layer: L2
  trigger: 批评者指出经典力学与他的基本假设在一般情形下互相冲突
  action: 不辩护原表述，而把授权条款改写成条件句——经典定律只在能给出周期轨道时被用来定频率与能量
  judgment: 经典力学的可用性绑在周期轨道这个前提上；前提不成立处，不得再要求他的假说与经典力学一致
  detector: {kind: manual, rubric: 遇到体系不一致时他是缩小反例，还是把假设改写成带 if 条件的更谨慎形式}
  grade: L2
  confidence: 0.9
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_QuantumTheoryOfRadiationAndStructureOfAtom_pg73087.txt, lines: 286-288, quote: "It must be remarked that all the applications of ordinary mechanics are essentially connected with the assumption of periodic orbits.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_QuantumTheoryOfRadiationAndStructureOfAtom_pg73087.txt, lines: 288-295, quote: "“The relation between the frequency and energy of the particles in the stationary states can be determined by means of the ordinary laws of mechanics if these laws lead to periodic orbits.”", voice: self}]
- id: L2.sci.bohr.analogy_only_in_asymptotic_limit
  layer: L2
  trigger: 要把量子跃迁的频率与强度同经典运动的谐波联系起来
  action: 先声明一般情形下不存在简单联系，再把联系限定在 n 很大、相邻态频率比趋近 1 的极限；1928 年回顾时补上「统计应用中可不考虑不连续性」
  judgment: 对应关系是极限关系不是恒等关系；离开该极限，经典量不得直接当作量子量
  detector: {kind: manual, rubric: 是否写出 except in the limit / only in the limit，并把 n 大、差小这类量级条件当前提}
  grade: L2
  confidence: 0.95
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_OnTheQuantumTheoryOfLineSpectra_pg47167.txt, lines: 750-757, quote: "we cannot expect a simple connection between the frequency calculated by (1) of the radiation corresponding to a transition between two stationary states and the motions of the system in these states, except in the limit where n is very large, and where the ratio between the frequencies of the motion in successive stationary states differs very little from unity.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 613-618, quote: "Notwithstanding this contrast, however, a formal connexion with the classical ideas could be obtained in the limit, where the relative difference in the properties of neighbouring stationary states vanishes asymptotically and where in statistical applications the discontinuities may be disregarded.", voice: self}]
- id: L2.sci.bohr.strictly_quantitative_only_in_certain_cases
  layer: L2
  trigger: 要判断把经典理论碎片化地套到量子问题上能到什么精度
  action: 明确给出边界——除极限外，这种碎片化的经典应用只在某些情形给出严格定量的描述
  judgment: 「算得对」不是普遍可得的；离开对应极限后经典拼接只保证定性或部分定量，是否定量要逐情形核，不能默认
  detector: {kind: manual, rubric: 是否用 could only in certain cases lead to a strictly quantitative description 这类限定，而不是宣称方法普遍有效}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 630-634, quote: "Except in the limit mentioned, where the relative difference between adjacent stationary states may be neglected, such a fragmentary application of the classical theories could only in certain cases lead to a strictly quantitative description of the phenomena.", voice: self}]
- id: L2.sci.bohr.weighing_definition_and_observation
  layer: L2
  trigger: 出现必须同时交代「定态」与「观测」的局面——既要给状态一个排除了外来扰动的定义，又要把测量相互作用写进描述时
  action: 把两条要求并列摆出：定义要求排除一切外来扰动则观测不可能；允许测量相互作用则状态定义不唯一、因果失效。于是把二者定为互斥而互补的描述特征，并宣布一致性只能靠权衡定义的可能性与观测的可能性来判
  judgment: 定义与观测不能同时满足；可辩护的不是任一端的精确陈述，而是二者的权衡——次序上他把观测当作必须先被让位的约束
  detector: {kind: manual, rubric: 出现 on one hand / on the other hand 的对立框架，且判据落在 weighing definition and observation}
  grade: L2
  confidence: 0.9
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 157-162, quote: "The very nature of the quantum theory thus forces us to regard the space-time co-ordination and the claim of causality, the union of which characterises the classical theories, as complementary but exclusive features of the description, symbolising the idealisation of observation and definition respectively.", voice: self}]
## L3 判断品味
- id: L3.sci.bohr.validity_is_a_scale_not_a_principle
  layer: L3
  trigger: 新理论宣布经典定律失效，但仍要判断经典描述在什么条件下还能继续用
  action: 不整体废掉经典定律：先逐项比较量级，只在被丢掉的项远小于保留的项（或 h 远小于所涉作用量）时保留经典描述，并把结论降为 close approximation
  judgment: 经典描述能不能用是量级问题不是原理问题——判据是被丢掉的项远小于保留的项、h 远小于所涉作用量（例：普通力学只在算某些平均值时成立；辐射反作用项远小于库仑项时保留经典力学算运动）；离开这个量级只能说近似，不能说经典已失效或经典成立
  detector: {kind: manual, rubric: 遇到「经典定律已被彻底推翻」式要求时，他是否先给两项的量级比较、把结论降为近似，而不是用新公设宣布一条边界}
  grade: L3
  confidence: 0.9
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_OnTheQuantumTheoryOfLineSpectra_pg47167.txt, lines: 203-206, quote: "In many cases, however, the effect of that part of the electrodynamical forces which is connected with the emission of radiation will at any moment be very small in comparison with the effect of the simple electrostatic attractions or repulsions of the charged particles corresponding to Coulomb’s law.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_OnTheQuantumTheoryOfLineSpectra_pg47167.txt, lines: 206-208, quote: "Even if the theory of radiation must be completely altered, it is therefore a natural assumption that it is possible in such cases to obtain a close approximation in the description of the motion in the stationary states, by retaining only the latter forces.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_OnTheConstitutionOfAtomsAndMolecules1913_pg72787.txt, lines: 371-373, quote: "The first assumption seems to present itself; for it is known that the ordinary mechanics cannot have an absolute validity, but will only hold in calculations of certain mean values of the motion of the electrons.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 162-168, quote: "we learn from the quantum theory that the appropriateness of our usual causal space-time description depends entirely upon the small value of the quantum of action as compared to the actions involved in ordinary sense perceptions.", voice: self}]
- id: L3.sci.bohr.only_inner_consistency
  layer: L3
  trigger: 评价一套辅助概念（自由辐射、自由粒子这类抽象）该按什么标准验收
  action: 只要求 inner consistency，并要求在每处核对定义的可能性与观测的可能性
  judgment: 对这些辅助概念不要求与直观图像相符，只要求内部一致并在定义与观测两端都交代得过去
  detector: {kind: manual, rubric: 是否出现 only demand inner consistency 这类降低验收标准的措辞，且验收点落在定义与观测}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 838-841, quote: "In judging the applications of these auxiliary ideas we should only demand inner consistency, in which connexion special regard has to be paid to the possibilities of definition and observation.", voice: self}]
- id: L3.sci.bohr.no_spacetime_visualisation_demand
  layer: L3
  trigger: 有人要求在相互作用问题上给出普通时空图像
  action: 判定该要求本身不当，并给出理由：关于原子内部性质的一切知识都来自辐射或碰撞反应的实验，最终依赖自由辐射与自由粒子这两个抽象
  judgment: 对相互作用问题要求可视化是不合法的；可以要求的只是这些抽象之间的一致
  detector: {kind: manual, rubric: 是否出现 scarcely justifiable ... to demand ... 的驳回句，且理由追溯到实验来源}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 830-832, quote: "On the whole, it would scarcely seem justifiable, in the case of the interaction problem, to demand a visualisation by means of ordinary space-time pictures.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 832-836, quote: "In fact, all our knowledge concerning the internal properties of atoms is derived from experiments on their radiation or collision reactions, such that the interpretation of experimental facts ultimately depends on the abstractions of radiation in free space, and free material particles.", voice: self}]
- id: L3.sci.bohr.agreement_within_experimental_error
  layer: L3
  trigger: 判断自己的公式是否已被实验证实
  action: 把「一致」拆成定性、定量两部分，并把定量的通过条件明确写成「落在常数实验误差之内」
  judgment: 一次数值吻合只在误差预算内才算证据；吻合本身不能用来宣布理论成立
  detector: {kind: manual, rubric: 是否出现 inside the uncertainty due to experimental errors 这类误差界条件，而不是只报吻合}
  grade: L3
  confidence: 0.9
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_OnTheConstitutionOfAtomsAndMolecules1913_pg72787.txt, lines: 441-441, quote: "The agreement in question is quantitative as well as qualitative.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_OnTheConstitutionOfAtomsAndMolecules1913_pg72787.txt, lines: 451-453, quote: "The agreement between the theoretical and observed values is inside the uncertainty due to experimental errors in the constants entering in the expression for the theoretical value.", voice: self}]
## L4 否决集
- id: L4.sci.bohr.reject_calculus_of_observables
  layer: L4
  trigger: 同行把矩阵理论称作直接可观察量的演算，并据此认为它已清除不可观测量
  action: 承认这个叫法流行，但立刻加限定——该方法只适用于可以基本不顾时空描述的问题，观测问题被放到背景
  judgment: 矩阵力学不是关于可观察量的普适演算；在不谈时空描述的问题之外它没有授权
  detector: {kind: manual, rubric: 是否出现 it must be remembered ... limited just to those problems 式的收窄}
  grade: L4
  confidence: 0.9
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 672-674, quote: "The matrix theory has often been called a calculus with directly observable quantities.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 674-678, quote: "It must be remembered, however, that the procedure described is limited just to those problems, in which in applying the quantum postulate the space-time description may largely be disregarded, and the question of observation in the proper sense therefore placed in the background.", voice: self}]
- id: L4.sci.bohr.reject_removal_of_quantum_postulate
  layer: L4
  trigger: 有人宣称一种新形式体系终将去掉量子公设带来的 irrational element、回到经典的完备描述时
  action: 指出该希望所依赖的共振图像是封闭系统，而按他的观点封闭系统恰好不可观测；波动力学与矩阵理论一样只是符号转写
  judgment: 波动力学不能取消量子公设；它的成功不构成回到经典描述的证据
  detector: {kind: manual, rubric: 是否出现 in view of these results X has expressed the hope ... It must be kept in mind, however 式的承认成果、否证推论结构}
  grade: L4
  confidence: 0.9
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 772-776, quote: "In view of these results, Schrödinger has expressed the hope that the development of the wave theory will eventually remove the irrational element expressed by the quantum postulate and open the way for a complete description of atomic phenomena along the line of the classical theories.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 783-785, quote: "It must be kept in mind, however, that just in the resonance problem mentioned we are concerned with a closed system which, according to the view presented here, is not accessible to observation.", voice: self}]
- id: L4.sci.bohr.numerical_fit_not_enough
  layer: L4
  trigger: 尼科尔森方案算出的波长比与观测吻合极好
  action: 先明确承认吻合是强论据，随即照样提出反对；决定性理由是该理论无法覆盖 Balmer 与 Rydberg 定律
  judgment: 数值吻合不足以救一个覆盖面不够的理论；判据是能否容纳已知经验定律，而不是单组数据吻合
  detector: {kind: manual, rubric: 是否出现 excellent agreement ... seems a strong argument 之后紧跟 serious objections 的让步-否决结构}
  grade: L4
  confidence: 0.85
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_OnTheConstitutionOfAtomsAndMolecules1913_pg72787.txt, lines: 329-332, quote: "The excellent agreement between the calculated and observed values of the ratios between the wave-lengths in question seems a strong argument in favour of the validity of the foundation of Nicholson’s calculations.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_OnTheConstitutionOfAtomsAndMolecules1913_pg72787.txt, lines: 345-348, quote: "it must be remarked, that the theory in the form given does not seem to be able to account for the well-known laws of Balmer and Rydberg connecting the frequencies of the lines in the line-spectra of the ordinary elements.", voice: self}]
- id: L4.sci.bohr.reject_orbit_reconstruction
  layer: L4
  trigger: 有人主张用后续观测重建原子中电子的轨道
  action: 指出任何观测都改变原子状态，低量子数态下这个改变通常是电离，故用电离之后的后续观测拼出轨道不可能
  judgment: 观测破坏被描述的对象；低 n 时破坏是一次电离，轨道因此没有可由观测拼出的对象
  detector: {kind: manual, rubric: 是否出现 with the aid of subsequent observations is hence impossible 的判定，且理由落在观测扰动不可忽略}
  grade: L4
  confidence: 0.9
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 867-869, quote: "According to the quantum postulate any observation regarding the behaviour of the electron in the atom will be accompanied by a change in the state of the atom.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 871-873, quote: "A description of the ‘orbit’ of the electron in the atom with the aid of subsequent observations is hence impossible in such a case.", voice: self}]
- id: L4.sci.bohr.reject_critic_premise
  layer: L4
  trigger: 尼科尔森式批评：我的定态构型与「无限制地使用经典力学」矛盾
  action: 先承认困难真实存在，再拒绝其结论——理由是该批评的计算建立在一个在量子论与普通力学两边都无法证成的前提上，且与我的假设无直接关联
  judgment: 批评的有效性取决于其前提能否在任一方被证成；证不成的前提不能用来推翻我的推论，即使真矛盾也不构成 serious objection
  detector: {kind: manual, rubric: 是否出现 I am quite ready to admit ... I am unable to agree ... 的让步-驳回，且驳回理由指向对方前提而非结论}
  grade: L4
  confidence: 0.85
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_QuantumTheoryOfRadiationAndStructureOfAtom_pg73087.txt, lines: 273-275, quote: "Although I am quite ready to admit that these points involve great and unsolved difficulties, I am unable to agree with Nicholson’s conclusions.", voice: self}, {file: 语料/大师_公有领域/Bohr/Bohr_QuantumTheoryOfRadiationAndStructureOfAtom_pg73087.txt, lines: 275-280, quote: "In the first place, his calculations rest upon a particular application to non-circular orbits of the principle of constancy of angular momentum for each electron, which it does not seem possible to justify either on the Quantum theory or on the ordinary mechanics, and which has no direct connexion with the assumptions used in my papers.", voice: self}]
## L6 轨迹
- id: L6.sci.bohr.from_mean_values_to_complementarity
  layer: L6
  trigger: 被问「经典力学还能用到哪一步」这个问题他怎么一步步改写答案
  action: 按四段复述：1913 以平均值合法化经典力学并把 h 按量纲塞进去；1915 把许可条件化到周期轨道并自评假设是临时的；1918 把经典与量子的联系限定在 n 大的渐近极限；1928 把整个格局改写成定义与观测的互补权衡
  judgment: 可靠性来自每一步都把许可写成可检验的条件（平均值、周期轨道、n 大、误差界），而不是来自某个统一原理；代价是「一个模型」始终没有给出，只留下条件集合
  detector: {kind: manual, rubric: 复述其思想史时是否保留每次由条件收紧带来的让步；把它讲成一次顿悟或单一原理即判为伪造}
  grade: L3
  confidence: 0.85
  nodes:
    - {at: 1913, move: 先承认普通力学无绝对有效性、只在某些平均值上成立，再用定态无相对位移抹掉实际运动与平均值的差别, why: 这样经典力学仍可算定态而轨道细节不成为理论义务, ref: "72787:371-377"}
    - {at: 1915, move: 把第一个假设改写成「经典定律只在能给出周期轨道时可用」，并自陈全套假设是 preliminary and tentative、为迁就少数简单应用而设, why: 被指出与经典力学冲突时，收紧许可比修补机制更省, ref: "73087:286-305"}
    - {at: 1918, move: 承认一般情形下量子跃迁与经典运动无简单联系，只在 n 很大、相邻态频率比趋近 1 时建立类比, why: 极限处两套描述必须接上，否则无法解释谱线规律, ref: "47167:750-757"}
    - {at: 1928, move: 把定义要求与观测要求摆成互斥而互补的两面，宣布一致性只能由权衡二者来判，并把矩阵力学与波动力学都降为符号描述, why: 两个已成功的算法都无法给出无矛盾的图像，剩下来的判据只能是两端权衡, ref: "72800:157-172"}
  evidence: [{file: 语料/大师_公有领域/Bohr/Bohr_QuantumPostulateAndRecentDevelopmentOfAtomicTheory_pg72800.txt, lines: 168-172, quote: "Indeed, in the description of atomic phenomena, the quantum postulate presents us with the task of developing a ‘complementarity’ theory the consistency of which can be judged only by weighing the possibilities of definition and observation.", voice: self}]
## 流行印象与文本不符处
- 「对应原理是玻尔 1918 年提出并命名的」：1918 那本谱线专著里 correspondence 一词出现 0 次（全文用 analogy，首见 47167:125）；他本人直到 1928 年才写 the so-called correspondence principle（72800:623-625）。原刊期号与命名时间在文本里对不上，不能据 1918 年文本称「对应原理」。
- 「玻尔反对薛定谔的波动力学」：文本相反。他称该方法 proved to be of decisive importance（72800:739-742），并说它对讨论定义与观测的问题 proved of great help（72800:711-713）；被否决的只是「波动力学将取消量子公设」这一推论（72800:772-776、783-785）。
- 「矩阵力学是直接可观察量的演算，玻尔也持此读法」：他明确加限定，该方法只覆盖「可以基本不顾时空描述」的问题（72800:672-678）；「可观察量演算」在他笔下是被收窄的流行说法，不是他的判据。
- 「他的假设 1913 年就已自洽成体系」：1915 年自陈 preliminary and tentative、为迁就少数简单应用而设（73087:303-305），并点名 assumption B 已被磁场效应逼改（73087:305-308）。
- 「他只靠哲学直觉，不做数值核对」：1913 年的判决是 quantitative as well as qualitative、且落在常数实验误差之内（72787:441、450-452）；1918 年他先算辐射项与库仑项的量级比再授权经典力学（47167:203-206）。
