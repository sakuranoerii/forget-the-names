# 欧内斯特·卢瑟福（Ernest Rutherford） · sci.rutherford

person: 欧内斯特·卢瑟福（Ernest Rutherford，1871–1937），新西兰裔英国物理学家，1908 年诺贝尔化学奖；本卡只覆盖 1904–1911 年放射性文本里可引的判断方式。
portrait_id: sci.rutherford
sources:
  - 语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt | Radio-Activity（第一版 1904，本电子版为第二版 1905）| 1905 | Ernest Rutherford
  - 语料/大师_公有领域/Rutherford/Rutherford_ChemicalNatureOfTheAlphaParticles1908_pg71088.txt | The Chemical Nature of the Alpha Particles（1908 年 12 月 11 日诺贝尔讲演）| 1908 | Ernest Rutherford
  - 语料/大师_公有领域/Rutherford/Rutherford_RadioactivityEncyclopaediaBritannica1911_ws.txt | Radioactivity（Encyclopaedia Britannica 第 11 版第 22 卷条目，署名 Ernest Rutherford）| 1911 | Ernest Rutherford
anchor: lines
tier: B
lang: en
group: sci
materials_note: 三份材料都是本人署名的公开文本（单作者专著、诺奖讲演、百科全书条目），第一人称只集中在专著序言与实验段、以及讲演全篇；没有书信、日记、自传、访谈，私人动机与生活史缺位，所以 L6 只保留一条有连续文本支撑的判据链。换名检验：「复现并排除替代解释」与「绝对量不可测就改用相对标尺」换成任何实验物理学家都成立；属于他的是把衰变常数定成可测量、用阶梯式实验逐层定粒子身份、以「必须能给出决定性判决」要求任何假说、把争议改造成判决实验。
anchor_note: 全部 lines 指本仓库派生 .txt 的行号，不是原刊页码；定位方式为空白归一后逐字子串匹配，每条引文都落在同一自然段内。
voice_mix: self 34
retrieval_hooks: ["一条自然规律只能写成微分方程，还是可以先量出一个比例常数？", "要认定一种新元素，门槛该定在什么证据上？", "某种射线的粒子到底是什么，怎么用阶梯式实验一层层定下来？", "能量看似凭空产生时，该往内部找还是往外部找？", "绝对量测不出来时，能不能改用相对标尺把规律定出来？", "同行复现了实验却给出不同结论，怎么排除替代解释？"]
disclaimer: 本卡材料为公开讲演/论著，非完整生平；不得当作传记使用。卡中判断只由三份文本里本人署名、可逐字引用的句子支撑；"Rutherford and Soddy" 等合作结论所在段落按第三人称对待，不据此推断本人单独立场。
voice_note: 1904 书为单作者，正文的 "the writer/we" 是作者本人的编辑性第一人称，只在结论段由 "I have…/The writer…" 收束处采信；1911 百科全书条目通篇第三人称（"Rutherford (2) made…"），仅用于记载已经收束的判据与未决问题。

## L1 知识边界

- id: L1.sci.rutherford.cause_not_assumed
  layer: L1
  trigger: 要给一个已被精确描述、机制却说不清的现象补"原因"（1904 书 §270 Possible causes of disintegration）
  action: 先把"未对不稳定性原因作任何假设"写成正文一句话，再把"原子自身失能"写成 seems likely / seems probable 这一级，不写成结论
  judgment: 他认为"衰变律成立"推不出"原因是内部的"——同一指数形式对内外两类假说同等成立，定律本身不含因果判据。
  detector: {kind: manual, rubric: 在同一节内能同时找到自限句（未作假设）与被标注 possible/likely 的原因猜测，且两者没有被合并成结论，即命中}
  grade: L1
  confidence: 0.90
  evidence: [{lines: "20428-20432", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "In order to explain the phenomena of radio-activity, it has been supposed that a certain small fraction of the radio-atoms undergoes disintegration per second, but no assumptions have been made as to the cause which produces the instability and consequent disintegration.", voice: self}, {lines: "20438-20442", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "It has been shown that the number of atoms of any radio-active product which break up per second is always proportional to the number present. This law of change does not throw any light on the question, for it would be expected equally on either hypothesis.", voice: self}]

- id: L1.sci.rutherford.decisive_proof_missing
  layer: L1
  trigger: 一个假说已有成堆旁证、同行开始当结论引用时（1908 年讲演回溯 α 粒子＝氦原子）
  action: 先写下"缺决定性证明"，再替反对者把最强的一种替代解释写出来（氦来自镭的衰变、与 α 粒子无直接关系）
  judgment: 他把"旁证几乎无疑义"与"证明已完成"分成两级，并认定未完成前不能落结论。
  detector: {kind: manual, rubric: 在结论句之前能找到"仍缺决定性证明"的自限句，且紧跟一条针对自己结论的替代解释，即命中}
  grade: L1
  confidence: 0.88
  evidence: [{lines: "419-422", file: "语料/大师_公有领域/Rutherford/Rutherford_ChemicalNatureOfTheAlphaParticles1908_pg71088.txt", quote: "While the whole train of evidence we have considered indicates with little room for doubt that the α-particle is a projected helium atom, there was still wanting a decisive and incontrovertible proof of the relationship.", voice: self}, {lines: "422-425", file: "语料/大师_公有领域/Rutherford/Rutherford_ChemicalNatureOfTheAlphaParticles1908_pg71088.txt", quote: "It might be argued, for example, that the helium atom appeared as a result of the disintegration of the radium atom in the same way as the atom of the emanation and had no direct connection with the α-particle.", voice: self}]

## L2 认知算子

- id: L2.sci.rutherford.lambda_as_measurable_constant
  layer: L2
  trigger: 面对一组只会"自行变弱"的现象，要在不同样品、不同实验室之间比大小
  action: 把变化率定义成"每秒变化的比例 λ"，声明它对同类物质固定、对不同类型的取值不同，并据此把它命名为该产物的放射性常数
  judgment: 说不清机制时，先把速率做成可测、可传递、可当标签的量，再谈身份与原因。
  detector: {kind: manual, rubric: 定义处同时给出数值语义（每秒比例）、对同类物质不变、以及作为标识用途三层，即命中}
  grade: L2
  confidence: 0.90
  evidence: [{lines: "10270-10274", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "λ has thus a distinct physical meaning, and may be defined as the proportion of the total number of systems present which change per second. It has different values for different types of active matter, but is invariable for any particular type of matter. For this reason, λ will be termed the “_radio-active constant_” of the product.", voice: self}]

- id: L2.sci.rutherford.decay_law_form_as_test
  layer: L2
  trigger: 两个机制（单一体系自身变化 / 两个体系相互作用）都能"解释"衰变，需要挑一个能判别的观测量
  action: 不用拟合好坏，改用函数形式去判——若是两体作用，速率应随反应物相对浓度变；再去查有没有一例速率随活性物质量改变
  judgment: 判别力来自律的形式与两类机制的预言差异；"一例也没有"本身就是支持单一体系的证据。
  detector: {kind: manual, rubric: 能把"指数形式＝单一体系"与"两体作用会给出别的形式"配对，并引"无一例受物质量影响"作实测支持，即命中}
  grade: L2
  confidence: 0.90
  evidence: [{lines: "10242-10246", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "This is the same as the law of monomolecular change in chemistry, and expresses the fact that there is only one changing system. If the change depended on the mutual action of two systems, the law of decay would be different, since the rate of decay in that case would depend on the relative concentration of the two reacting substances.", voice: self}, {lines: "10246-10248", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "This is not so, for not a single case has yet been observed in which the law of decay was affected by the amount of active matter present.", voice: self}]

- id: L2.sci.rutherford.identity_by_decay_rate
  layer: L2
  trigger: 两份来源不同、化学行为相近的活性物质，要判是否同一物质（钍里的活性成分是不是锕）
  action: 先比衰变率/半衰期，把化学行为排到后面，理由是活性物质在样品里可能只有微量、化学检验看不出来
  judgment: 身份判据的排序由"能不能测到"决定，不由学科惯例决定；微量条件下衰变率比化学行为可靠。
  detector: {kind: manual, rubric: 能指出他明确给两种判据排了序，并给出排序理由（微量导致化学检验失效），即命中}
  grade: L2
  confidence: 0.92
  evidence: [{lines: "1417-1420", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "This difference in the rate of decay of the active products is of far more weight in deciding the question whether two bodies contain the same radio-active constituent than differences in chemical behaviour", voice: self}, {lines: "1410-1412", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "If the activity of thorium were due to actinium, the two emanations, as well as the other products obtained from these substances, should have identical rates of decay.", voice: self}]

- id: L2.sci.rutherford.new_entity_threshold
  layer: L2
  trigger: 出现一种新的辐射或射气，要决定"算不算新元素、新实体"
  action: 用三条门槛——有独有的辐射或射气、该射气的衰变率不同于已知者、活性持久；第一阶段明确不把化学与光谱检验列入
  judgment: 承认新实体靠"独有且可测的性状"，不靠化学纯度或光谱新线；化学分离是认定之后的活。
  detector: {kind: manual, rubric: 能列出三条判据（辐射/射气存在、衰变率不同、持久）并指出化学检验被排除在第一阶段之外，即命中}
  grade: L2
  confidence: 0.90
  evidence: [{lines: "1480-1485", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "In the first stage of the search, a purely chemical examination is of little value, for it is not probable that the new element should exist in sufficient quantity to be detected by chemical or spectroscopic analysis. The main criteria of importance are the existence or absence of distinctive radiations or emanations, and the permanence of the radio-activity.", voice: self}, {lines: "1485-1487", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "The discovery of a radio-active emanation with a rate of decay different from those already known would afford strong evidence that a new radio-active body was present.", voice: self}]

- id: L2.sci.rutherford.comparative_scale_when_absolute_unknown
  layer: L2
  trigger: 要比较不同钍化合物的射气本领，而射气的绝对量无法测定
  action: 承认"绝对量不可得"，改用相对标尺——固定重量、条件尽量恒定、与标准样品比饱和电流之比
  judgment: 不可测的量就用可比量替代，替代的前提是把条件压到尽量恒定，否则比值无意义。
  detector: {kind: manual, rubric: 能找到"绝对量不可测→测量必然是比较的"这一转换句，且给出固定重量/恒定条件/标准样三项操作，即命中}
  grade: L2
  confidence: 0.86
  evidence: [{lines: "11215-11217", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "Since, however, we have no means of determining absolutely the amount of emanation present, all measurements of emanating power are of necessity comparative.", voice: self}, {lines: "11217-11220", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "In most cases, it is convenient to take a given weight of a thorium compound, kept under conditions as nearly as possible constant, and to compare the amount of emanation of the compound to be examined with this standard.", voice: self}]

- id: L2.sci.rutherford.replicate_then_exclude_rival
  layer: L2
  trigger: 同行（Curie 与 Danne）报出一个反常结果——活性沉积物 C 的衰变率随加热温度改变，与"λ 不变"冲突
  action: 先照做复现拿到相似结果，再自己设想一个替代解释（加热永久提高了 C 的挥发度），然后用"闭管与开管吹气两种测法速率相同"把它排掉
  judgment: 接受同行的反常结果之前先复现，复现之后仍要排除"仪器/挥发损失"这类替代解释，才把它记成对常数的新反例。
  detector: {kind: manual, rubric: 能给出"复现→自设替代解释→用一个具体对照排掉"三段的完整链条，即命中}
  grade: L2
  confidence: 0.88
  evidence: [{lines: "16687-16688", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "I have repeated the experiments of Curie and Danne and obtained very similar results.", voice: self}, {lines: "16688-16690", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "It was thought possible that the measured rate of decay observed after heating might be due to a permanent increase in the rate of volatilization of C at ordinary temperatures.", voice: self}, {lines: "16690-16693", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "This explanation, however, is not tenable, for it was found that the activity decreased at the same rate whether the activity of the wire was tested in a closed tube or in the open with a current of air passed over it.", voice: self}]

## L3 判断品味

- id: L3.sci.rutherford.theory_must_correlate_and_suggest
  layer: L3
  trigger: 要在"不带理论只列事实"与"用一个终将被否的假说"之间选
  action: 先写下工作假说的两条验收线——能串起多少实验事实、能否指出新的实验路线——再据此启用它，并使用 even if it may ultimately be proved incorrect 这类限定
  judgment: 工作假说的价值先于它的真值；能生实验的理论就该先用，前提是把"可能被否"写在明面上。
  detector: {kind: manual, rubric: 能引出两条验收线且同时承认该理论可能被否，即命中}
  grade: L3
  confidence: 0.86
  evidence: [{lines: "465-469", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "The value of any working theory depends upon the number of experimental facts it serves to correlate, and upon its power of suggesting new lines of work. In these respects the disintegration theory, whether or not it may ultimately be proved to be correct, has already been justified by its results.", voice: self}, {lines: "109-112", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "The phenomena exhibited by the radio-active bodies are extremely complicated, and some form of theory is essential in order to connect in an intelligible manner the mass of experimental facts that have now been accumulated.", voice: self}]

- id: L3.sci.rutherford.minimum_demands_on_any_hypothesis
  layer: L3
  trigger: 有人拿现成类比（荧光、化合物、吸收外界能量）来解释放射性
  action: 先写死"任何假说都必须解释"的清单——一系列化学物理性质各异的新产物、具有特殊性质的射线、持续辐射的大能量——再拿清单逐条比对
  judgment: 否决靠"清单上哪一条解释不了"，不靠类比难看不难看；清单要在被否决的假说出来之前就定好。
  detector: {kind: manual, rubric: 能找到三要素清单，且各条否决理由都能映射到清单上的具体一条，即命中}
  grade: L3
  confidence: 0.88
  evidence: [{lines: "18754-18758", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "Whatever hypothesis is put forward to explain radio-activity must account not only for the production of a series of active products, which differ in chemical and physical properties from each other and from the parent element, but also for the emission of rays of a special character.", voice: self}, {lines: "18758-18759", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "Besides this, it is necessary to account for the large amount of energy continuously radiated from the radio-elements.", voice: self}]

- id: L3.sci.rutherford.experimental_number_over_spectroscopic_deduction
  layer: L3
  trigger: 两种独立来源给出不同的原子量（居里的实验值 vs Runge 与 Precht 由光谱推算的值）
  action: 取与周期系相容的实验值，把光谱推算记为"现阶段不宜采用"
  judgment: 冲突时先看是否与更广的约束（周期系）相容，再看哪一方是直接测量。
  detector: {kind: manual, rubric: 能指出冲突双方与取舍依据（与周期系相符＋实验值优先），即命中}
  grade: L3
  confidence: 0.80
  evidence: [{lines: "1010-1013", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "Considering that the number found by Mme Curie agrees with that required by the periodic system, it is advisable in the present state of our knowledge to accept the experimental number rather than the one deduced by Runge and Precht from spectroscopic evidence.", voice: self}]

- id: L3.sci.rutherford.convert_dispute_into_decisive_experiment
  layer: L3
  trigger: 一个归属问题久拖不决——铅到底是不是镭系的终产物
  action: 不换口径争辩，而是写出"什么实验才能定案"（把镭变成铅，或更省事的：把钋变成氦加铅），并说明为什么后者在实践上更简单
  judgment: 争议的出口是可执行的判决实验，不是更多同类证据；能定案的那条路要同时给出更便宜的替代路径。
  detector: {kind: manual, rubric: 能找到 until it can be experimentally shown 句式，且给出被判定为更省事的替代路径，即命中}
  grade: L3
  confidence: 0.82
  evidence: [{lines: "1296-1299", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioactivityEncyclopaediaBritannica1911_ws.txt", quote: "It is difficult to settle definitely this very important problem until it can be experimentally shown that radium is transformed into lead, or, what should prove simpler in practice, that polonium changes into helium and lead.", voice: self}]

## L4 否决集

- id: L4.sci.rutherford.veto_external_energy
  layer: L4
  trigger: 有人解释放射性的能量来自外部、放射性物质只是把借来的能量转形
  action: 用三条拒——至今没有任何实验证据、厚铅屏蔽下镭的活性不变、该说无法解释"放射性总伴随化学性质不同的新产物出现"
  judgment: 拒的理由必须落成两条可检验的：屏蔽实验与伴随产物；"不知能量从哪来"本身不构成接受外因的资格。
  detector: {kind: manual, rubric: 能同时给出屏蔽实验与"忽略伴随产物"两条理由，而不是只诉诸"没有证据"，即命中}
  grade: L4
  confidence: 0.90
  evidence: [{lines: "18649-18653", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "Of these two sets of hypotheses the first appears to be the more probable, and to be best supported by the experimental evidence. Up to the present not the slightest experimental evidence has been adduced to show that the energy of radium is derived from external sources.", voice: self}, {lines: "18672-18674", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "The writer has recently found that the activity of radium is not altered by surrounding it with a large mass of lead. A cylinder of lead was cast 10 cms. in diameter and 10 cms. high.", voice: self}, {lines: "18729-18733", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "The strongest evidence against the hypothesis of absorption of external energy is that such a theory ignores the fact, that, whenever radio-activity is observed, it is always accompanied by some change which can be detected by the appearance of new products having chemical properties distinct from those of the original substances.", voice: self}]

- id: L4.sci.rutherford.veto_activation_of_inactive_body
  layer: L4
  trigger: 观察到某个原本不活跃的物质"变成"了放射性的（钋、放射碲这类样品）
  action: 拒绝"非活性物质自身被改变"这一读法，改判为"掺入了极少量强放射性物质"，并据此预言其光谱不会出现新线
  judgment: 活性更可能来自微量杂质而不是主体物质变性；判据是所需杂质量极小、光谱检不出，所以"没有新线"是预期而非反证。
  detector: {kind: manual, rubric: 能找到"无证据表明主体被改变→改判掺入"的转句，并且把"光谱无新线"处理成预期，即命中}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "1258-1261", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "The evidence points rather to the conclusion that the activity is due, not to an alteration of the inactive body itself, but to an admixture with it of a very small quantity of intensely active matter.", voice: self}, {lines: "1277-1279", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "The absence of any new lines in the spectrum of radio-active bismuth is to be expected, for, even in the most active bismuth prepared, the active matter exists in a very small proportion.", voice: self}]

- id: L4.sci.rutherford.veto_helium_compound
  layer: L4
  trigger: 为了保住"元素不能变"而把镭说成氦的化合物
  action: 指出这条路要求一种前所未有的分子——把衰变理论归给原子的一切性质都赋给分子——并对照镭已通过元素所需的每一项检验
  judgment: 为一个结论续命而引入"性质上独一无二的新实体"时，该假说的成本高于它想救的结论。
  detector: {kind: manual, rubric: 能找到 unique kind of molecule 那句与"镭已通过元素的一切检验"那句并存，即命中}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "20274-20277", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "Thus in order to explain the production of helium and radio-activity on this view, a unique kind of molecule must be postulated—a molecule, in fact, which is endowed with every single property which on the disintegration theory is ascribed to the atom of the radio-elements.", voice: self}, {lines: "20277-20279", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "On the other hand, radium as far as it has been examined, has fulfilled every test required for an element.", voice: self}]

- id: L4.sci.rutherford.veto_phosphorescence_analogy
  layer: L4
  trigger: 有人用已知的慢发光现象（Armstrong 与 Lowry 提出的极慢荧光/磷光）类比放射性
  action: 否决——没有任何已知荧光或磷光被证明伴随这类射线
  judgment: 类比要成立必须在"关键伴随特征"上相符，只在"都会持续发光"上相符不算。
  detector: {kind: manual, rubric: 能找到 no form of phosphorescence has yet been shown 这一否定句，且否决点落在"伴随射线"这一特征上，即命中}
  grade: L4
  confidence: 0.80
  evidence: [{lines: "18749-18753", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "It has been suggested by Armstrong and Lowry[350] that radio-activity may be an exaggerated form of fluorescence or phosphorescence with a very slow rate of decay. But no form of phosphorescence has yet been shown to be accompanied by radiations of the character of those emitted by the radio-elements.", voice: self}]

- id: L4.sci.rutherford.veto_peer_negative_on_precision
  layer: L4
  trigger: 同行（Marckwald）报告自己的活性物质六个月不见减弱，据此主张与钋同一
  action: 先质疑其测量精度是否足够、基线是否够长，再用自己买的样品做长基线复测（约 150 天掉一半），判为确会随时间减弱
  judgment: 同行的否定结果先查方法与基线，再决定接不接受；接受与否决都要落到"能测出多大变化"上。
  detector: {kind: manual, rubric: 能找到"测量精度是否足够"的质疑句与自己的长基线复测结果，即命中}
  grade: L4
  confidence: 0.88
  evidence: [{lines: "1327-1330", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "Marckwald stated that his active substance did not sensibly diminish in activity in the course of six months, but it is doubtful whether the method of measurement used was sufficiently precise.", voice: self}, {lines: "1332-1334", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "The writer has found that radio-tellurium of moderate activity, prepared after Marckwald’s method and sold by Dr Sthamer of Hamburg, undoubtedly loses its activity with time.", voice: self}]

## L6 轨迹

- id: L6.sci.rutherford.alpha_particle_identity_ladder
  layer: L6
  trigger: 一个身份判定（α 射线究竟是什么）在六年里从"易吸收的射线"升到"氦原子"，每一级都能看到判据被重新标定
  action: 逐级只升一格——承认前人优先并以间接证据独立到达、交代装置门槛、承认仍缺决定性证明、设计独立收集并加反证对照、最后才落结论
  judgment: 结论被压在链条最后一级；此前每一级都写明"当前判据还差什么"，所以整条链可以被逐级复核而不是整体相信。
  detector: {kind: manual, rubric: 抽查任一节点，能指出该节点明确写下的判据缺口（前人优先/装置门槛/缺决定性证明/对照缺失），即命中}
  grade: L3
  confidence: 0.85
  move: '先从大量间接证据独立到达"α 是高速投射的带正电物体"，并把 Strutt 1901、Crookes 1902、居里 1900 的优先权写在前面 {at: Rutherford_RadioActivity1904_pg64693.txt:6331, move: 记前人优先 + 自陈独立到达, why: 身份未定时先分清"谁先提出"与"我凭什么信"} → 交代装置门槛：活性 1000 的镭测不出磁偏转，狭缝收窄则电离弱到测不准，直到活性 19000 才测出 {at: Rutherford_RadioActivity1904_pg64693.txt:6333, move: 把"测不出"写成可复述的定量门槛, why: 让后来者知道该结论依赖多大的样品} → 旁证几无疑义，但仍写"缺决定性且不可反驳的证明" {at: Rutherford_ChemicalNatureOfTheAlphaParticles1908_pg71088.txt:419, move: 把证据强度与证明完成度分开, why: 防止强旁证被当结论引用} → 设计独立收集 α 粒子，并加"氦是否从薄玻璃渗入"的对照（用更大体积的氦替换射气，观察不到氦） {at: Rutherford_ChemicalNatureOfTheAlphaParticles1908_pg71088.txt:428, move: 为每个替代解释配一个对照, why: 只在"α 粒子本身产氦"这一支成立时结果才出现} → 才写下 We may thus confidently conclude {at: Rutherford_ChemicalNatureOfTheAlphaParticles1908_pg71088.txt:443, move: 判据补齐后才升级结论, why: 此前的每一级缺口都已被堵上}'
  evidence: [{lines: "6331-6333", file: "语料/大师_公有领域/Rutherford/Rutherford_RadioActivity1904_pg64693.txt", quote: "The writer was led independently to the same view by a mass of indirect evidence which received an explanation only on the hypothesis that the rays consisted of matter projected with great velocity.", voice: self}, {lines: "443-444", file: "语料/大师_公有领域/Rutherford/Rutherford_ChemicalNatureOfTheAlphaParticles1908_pg71088.txt", quote: "We may thus confidently conclude that the α-particles themselves give rise to helium, and are atoms of helium.", voice: self}]

## 流行印象与文本不符处

- **"卢瑟福只信数据、不讲理论"**：文本里他先给理论定位——没有某种理论就无法把成堆事实串起来，并给出工作假说的两条验收线；1904 书还专设 §270 讨论衰变原因的几种机制，只是把结论一律标成 seems likely / seems probable（Rutherford_RadioActivity1904_pg64693.txt:109-112、465-469、20438-20450）。
- **"1908 年诺奖讲演宣告 α＝氦 已获证明"**：讲演在落结论之前明写"仍缺决定性且不可反驳的证明"，还给出一条反驳自己的路子；改用 confidently conclude 是在补做了"独立收集 α 粒子＋排除氦从玻璃渗入"的对照之后（Rutherford_ChemicalNatureOfTheAlphaParticles1908_pg71088.txt:419-423、428-443、443-444）。
- **"衰变常数与温度无关，这是卢瑟福确立的定论"**：同一本书里他先写 λ 是 fixed and unalterable，随后又复现 Curie–Danne 的实验，报出产物 C 的衰变率随加热温度改变，并称这是第一次发现温度对放射性产物变化率有可观影响——他没有藏起这个反例（Rutherford_RadioActivity1904_pg64693.txt:16687-16699；对照前文 11040-11043）。
- **"一见到新的活性就宣布发现新元素"**：对钍他明确不认定主体，只写"活性成分绝不是已知的那几种"，并注明后文"为简便起见"才假设钍本身有放射性；对 Baskerville 分出的所谓新元素也只作 seems probable 处理（Rutherford_RadioActivity1904_pg64693.txt:1450-1462）。