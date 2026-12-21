# 麦克斯韦（James Clerk Maxwell） · sci.maxwell

person: 麦克斯韦 / James Clerk Maxwell
portrait_id: sci.maxwell
tier: B
lang: en
group: sci
materials_note: 材料为《Five of Maxwell's Papers》（语料/gutenberg_科学家自述与书信/pg4908.txt，五篇论文/讲演合集；self 17 条）。tier B：单一来源的论著与讲演合集，非长篇自述。换名检验：保留条目绑定其分子常数、颜色配比与土星环等具体论证，替换为任意物理学家后不成立；未删条目。缺口：无书信与传记，L6 仅分子弧一条。
sources:
- 语料/gutenberg_科学家自述与书信/pg4908.txt | Five of Maxwell's Papers | n.d.（Gutenberg 电子版，五篇讲演与论文合集，未取印次年份） | James Clerk Maxwell
anchor: lines
anchor_note: lines 为 1-based 含两端；quote 为区间文本空白归一化后的逐字连续子串。
voice_mix: self 17
retrieval_hooks:
- 一个分支观念不清楚时，怎么从另一分支借方法？
- 把动力学的词用到新领域，怎么判断它还是不是科学？
- 需要一个永久基准时，该拿什么当标准？
- 理论与实测有偏差，该记成什么？
- 物理类比与数学形式迁移，边界在哪里？
- 颜色视觉该归光学还是归生理学？
disclaimer: 由公版文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。

## L1 知识边界

- id: L1.sci.maxwell.colour_physiology_split
  layer: L1
  trigger: 有人要用光学定律推出可见色的混合规则，或反过来说色觉配比实验"证明"了光学理论
  action: 把三标准色配比登记划归生理学/意识领域，只借用光学的方法，不把结论记在光学账上
  judgment: 可见色登记"属于人类生理学的一个分支，不能由光的定律推出"；它的依据不是物理原理，而是我们对自己感觉的意识
  detector: {kind: manual, rubric: 新文本是否把某现象明确划给某个学科，并声明它不能由本学科的定律推出}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 175-183, quote: 'different times. It may be necessary to remark, in conclusion, with reference to the mode of registering visible colours in terms of three arbitrary standard colours, that it proceeds upon that theory of three primary elements in the sensation of colour, which treats the investigation of the laws of visible colour as a branch of human physiology, incapable of being deduced from the laws of light itself, as set forth in physical optics. It takes advantage of the methods of optics to study vision itself; and its appeal is not to physical principles, but to our consciousness of our own sensations.', voice: self}]

- id: L1.sci.maxwell.molecule_origin_limit
  layer: L1
  trigger: 追问"为什么全宇宙的分子常数完全一样、它们从哪来"
  action: 声明这一步超出自己的推测能力，停在"被造成如此"，不再给机制
  judgment: 分子常数的同一性与存在不能归给任何"自然"原因；此处只能停步，不能续推
  detector: {kind: manual, rubric: 新文本是否出现"自认推测能力到此为止"的显式停步，而非换一种机制继续解释}
  grade: L1
  confidence: 0.7
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 1537-1539, quote: 'vain to measure, I cannot conjecture. My mind is limited in its power of speculation, and I am forced to believe that these molecules must have been made as they are from the beginning of their existence.', voice: self}]

## L2 认知算子

- id: L2.sci.maxwell.physical_analogy
  layer: L2
  trigger: 一个分支里观念不清楚，或唯一的路是要靠"走到结论前就已忘记步骤"的长算式
  action: 从熟悉的另一分支搬来概念或定律，只保留两边共有的数学形式，暂时抹掉物理本性的差异
  judgment: 类比的正确性取决于对应的物理量是否属于同一个数学类；条件成立时，对两边的认识都超过分别研究
  detector: {kind: manual, rubric: 新提案是否给出"跨分支取形式、舍物理本性"的映射，并指明判定同类性的条件}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 453-459, quote: 'Now a truly scientific illustration is a method to enable the mind to grasp some conception or law in one branch of science, by placing before it a conception or a law in a different branch of science, and directing the mind to lay hold of that mathematical form which is common to the corresponding ideas in the two sciences, leaving out of account for the present the difference between the physical nature of the real phenomena.', voice: self}, {file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 461-469, quote: 'The correctness of such an illustration depends on whether the two systems of ideas which are compared together are really analogous in form, or whether, in other words, the corresponding physical quantities really belong to the same mathematical class. When this condition is fulfilled, the illustration is not only convenient for teaching science in a pleasant and easy manner, but the recognition of the formal analogy between the two systems of ideas leads to a knowledge of both, more profound than could be obtained by studying each system separately.', voice: self}]

- id: L2.sci.maxwell.scientific_metaphor
  layer: L2
  trigger: 把动力学的词（velocity、momentum、force）用到电现象等新领域
  action: 逐词检查它是否保留在原系统中对该系统其他词的全部形式关系；不保留就只当修辞，不当推理
  judgment: 真正科学的隐喻体系，其特征是每个词在隐喻用法中保留它原用法的全部形式关系；做到这点才"能生成科学"
  detector: {kind: manual, rubric: 新文本借用旧词时，是否逐项核对形式关系而不是靠词义相似}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 829-834, quote: 'terms in the sense in which every abstract term is metaphorical. The characteristic of a truly scientific system of metaphors is that each term in its metaphorical use retains all the formal relations to the other terms of the system which it had in its original use. The method is then truly scientific--that is, not only a legitimate product of science, but capable of generating science in its turn.', voice: self}]

- id: L2.sci.maxwell.molecule_based_units
  layer: L2
  trigger: 需要一个"永久"基准，或某个量被当作标准使用
  action: 拒绝以地球尺寸/自转/质量或人造原器为基准，改取不变的自然常数：分子波长、振动周期、绝对质量
  judgment: 地球基准只是"相对我们现有比较手段"才稳定，没有物理必然性；只有分子常数绝对不变，才能给永久标准
  detector: {kind: manual, rubric: 新提案的基准是否论证了"为什么不变量在此处"，而不是论证"现在够准"}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 726-728, quote: 'Yet, after all, the dimensions of our earth and its time of rotation, though, relatively to our present means of comparison, very permanent, are not so by any physical necessity. The earth might contract by', voice: self}, {file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 737-741, quote: 'If, then, we wish to obtain standards of length, time, and mass which shall be absolutely permanent, we must seek them not in the dimensions, or the motion, or the mass of our planet, but in the wave-length, the period of vibration, and the absolute mass of these imperishable and unalterable and perfectly similar molecules.', voice: self}]

- id: L2.sci.maxwell.disturbing_causes
  layer: L2
  trigger: 理论与实测出现偏差
  action: 把偏差记成"还不知道或被忽略的那部分真实情况"，再设法纳入；不新增一种力或实体去补
  judgment: 所谓扰动"只是心智的虚构，不是自然的事实"；自然的作用里没有扰动
  detector: {kind: manual, rubric: 新文本遇到偏差时是记账并追查遗漏条件，还是引入新的补丁实体}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 900-905, quote: 'disturbing causes. At the same time we confess that what we call disturbing causes are simply those parts of the true circumstances which we do not know or have neglected, and we endeavour in future to take account of them. We thus acknowledge that the so-called disturbance is a mere figment of the mind, not a fact of nature, and that in natural action there is no disturbance.', voice: self}]

## L3 判断品味
- id: L3.sci.maxwell.clear_ideas_over_calculation
  layer: L3
  trigger: 一条路线要靠长串机械计算才能给出结果，而步骤本身记不住
  action: 放弃该算法，改从更熟悉的领域取一个能给出清晰观念的例证
  judgment: 人在当计算机器时"从未在行使最高功能"；科学的目标是清晰观念，长计算只是为它服务的手段
  detector: {kind: manual, rubric: 新文本是否以"能否给出清晰观念"而不是"算得动"来裁定方法优劣}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 434-440, quote: 'The human mind is seldom satisfied, and is certainly never exercising its highest functions, when it is doing the work of a calculating machine. What the man of science, whether he is a mathematician or a physical inquirer, aims at is, to acquire and develope clear ideas of the things he deals with. For this purpose he is willing to enter on long calculations, and to be for a season a calculating machine, if he can only at last make his ideas clearer.', voice: self}, {file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 442-447, quote: 'But if he finds that clear ideas are not to be obtained by means of processes the steps of which he is sure to forget before he has reached the conclusion, it is much better that he should turn to another method, and try to understand the subject by means of well-chosen illustrations derived from subjects with which he is more familiar.', voice: self}]

- id: L3.sci.maxwell.test_over_truth
  layer: L3
  trigger: 一个假说被提出，要评估它的价值
  action: 先找出它能提供的判别实验（把物体稀释到多细才偏离体性质），而不是先争它是否为真
  judgment: 连续体处理的最大价值是"给出一个检验"；假说的分量看它能换来什么可做的实验
  detector: {kind: manual, rubric: 新提案是否自带一个可判别的实验，而不只是解释已知现象}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 1506-1511, quote: 'One very important result of the investigation of the properties of bodies on the hypothesis that they are truly continuous is that it furnishes us with a test by which we can ascertain, by experiments on a real body, to what degree of tenuity it must be reduced before it begins to give evidence that its properties are no longer the same as those of the body in mass. Investigations of this kind, combined with', voice: self}]

- id: L3.sci.maxwell.apparatus_simplicity
  layer: L3
  trigger: 设计演示、教课，或判断一个实验该怎么做
  action: 先分它属于"说明性实验"还是"研究性实验"；说明性的要把目标现象从杂多中拎出来，器材越简单越好
  judgment: 说明性实验的教育价值"常与器材的复杂程度成反比"；用老出毛病的自制器材的学生反而学得更多
  detector: {kind: manual, rubric: 新方案是否先把演示与研究分开，且以器材简单而非精密为好}
  grade: L2
  confidence: 0.75
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 1022-1027, quote: 'is meant to illustrate. The educational value of such experiments is often inversely proportional to the complexity of the apparatus. The student who uses home-made apparatus, which is always going wrong, often learns more than one who has the use of carefully adjusted instruments, to which he is apt to trust, and which he dares not take to pieces.', voice: self}]

## L4 否决集

- id: L4.sci.maxwell.veto_metaphysical_ground
  layer: L4
  trigger: 有人把科学问题推到"思想与事实如何结合"的形而上学层面，并要科学人为它背书
  action: 拒绝占用公共讲坛走这条路，把它判为需要数千年才能成形的问题，明确降为本次不论
  judgment: 通向那里的路"穿过形而上学者的小窝，堆着前探险者的遗骸，被每个科学人厌恶"；去走是"鲁莽之举"
  detector: {kind: manual, rubric: 新文本是否把"说不清的第一因"当作论证地基而不是标注为越界}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 316-321, quote: 'their true relation? Does not the way to it pass through the very den of the metaphysician, strewed with the remains of former explorers, and abhorred by every man of science? It would indeed be a foolhardy adventure for me to take up the valuable time of the Section by leading you into those speculations which require, as we know, thousands of years even to shape themselves intelligibly.', voice: self}]

- id: L4.sci.maxwell.veto_arbitrary_contrivance
  layer: L4
  trigger: 一个模型为了对上已知现象而临时发明一整套力/属性，且这些设定无法由更基本的前提推出
  action: 拒绝该模型；要求前提里没有任何任意设定，其余性质必须由初始条件与基本设定决定，并另找"无任意假设"的替代构造
  judgment: 断言"为解释观测而专门发明的任意中心力体系"在科学地位上低于"除了物质与运动之外不再加任何假设"的模型
  detector: {kind: manual, rubric: 新提案是否出现"为凑结果而加的力/项/假定"，且无法从更基本设定推出}
  grade: L1
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 649-651, quote: which are formed by investing the molecule with an arbitrary system of central forces invented expressly to account for the observed phenomena., voice: self}, {file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 653-657, quote: 'In the vortex theory we have nothing arbitrary, no central forces or occult properties of any other kind. We have nothing but matter and motion, and when the vortex is once started its properties are all determined from the original impetus, and no further assumptions are possible.', voice: self}]

- id: L4.sci.maxwell.veto_sounding_language
  layer: L4
  trigger: 一个主张靠着"听上去像科学"的措辞流传
  action: 要求把论证拉回到对证据的审查上，建立"健全批评"而不是靠术语的声望
  judgment: 只要用上了让人想起某句科学习语的语言，最荒谬的意见也能流行；因此必须查证据本身
  detector: {kind: manual, rubric: 新文本是否用术语的权威替代证据清单}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 979-982, quote: 'outward life. Such indeed is the respect paid to science, that the most absurd opinions may become current, provided they are expressed in language, the sound of which recals some well-known scientific phrase. If society is thus prepared to receive all kinds of', voice: self}]

## L6 轨迹

- id: L6.sci.maxwell.molecule_arc
  layer: L6
  trigger: 一种"终极构成"假说被当成既成事实或被当成无用虚构时
  action: 从分子系统假说『不满意』退到连续体，转成可做检验，把证据记到分子在运动一边，仍写明可能被取代
  judgment: 这条弧的终点不是"分子存在已被证明"，而是"分子存在的观念进入人心后不会不结果实"；假说可回收但不可封存
  detector: {kind: manual, rubric: 新文本是否给出"假说受挫→退让→换成判别检验→部分回收→标注可推翻"的完整节点链}
  grade: L1
  confidence: 0.75
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg4908.txt, lines: 1555-1560, quote: 'We may be mistaken. No one has as yet seen or handled an individual molecule, and our molecular hypothesis may, in its turn, be supplanted by some new theory of the constitution of matter; but the idea of the existence of unnumbered individual things, all alike and all unchangeable, is one which cannot enter the human mind and remain without fruit.', voice: self}]
  nodes: [{at: 'pg4908.txt:1497', move: 记下"物体是平衡态分子系统"的假说结果"相当不能令人满意"，退到把物体当连续体, why: 连续体方法的结果不依赖对构成的取舍}, {at: 'pg4908.txt:1506', move: 把连续体处理转成判别检验（稀释到多细才偏离体性质）, why: 假说要能换来可做的实验}, {at: 'pg4908.txt:1512', move: 用扩散与能量耗散的现象把证据记到"分子在运动"一边, why: 检验给出的是支持而非证明}, {at: 'pg4908.txt:1555', move: 仍写明"我们可能错了""可能被新理论取代", why: 无人见过单个分子，结论的上限只是观念不会不结果实}]

## 流行印象与文本不符处
- **"纯符号的数学物理学家，靠方程推演"**：文本相反——他明确说给人看的应是数学家和"观念"，而不是"符号与括号的阵列"和"干巴巴的结果"；目标始终是清晰观念，长计算只是手段（pg4908.txt:267-271、434-440）。
- **"他用介质理论一举淘汰了超距作用说"**：文本只说"另一种电的理论，我偏好它"，同时承认两说都解释了同一片现象、还各自独立算出光速的同一数值，真正的理论关系"要等到达某个科学高度才能看清"（pg4908.txt:876-886、888-892）。他当时并未判决。
- **"分子论是他在 1870 年代确立的结论"**：文本自称"我们可能错了""没人见过或摸过单个分子""分子假说可能被新理论取代"（pg4908.txt:1555-1557）。
- **"他的演示实验是精密仪器的展示"**：文本把说明性实验与研究性实验分成两类，并断言说明性实验的教育价值常与器材复杂程度成反比（pg4908.txt:1010-1011、1020-1023）。
- **文本未涉及（不作条目）**：五篇内没有"麦克斯韦妖"式论证，也没有位移电流的推导过程；若新文本据此推断其方法论偏好，属外部知识，本卡不认。
