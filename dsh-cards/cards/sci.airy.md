# 艾里（George Biddell Airy） · sci.airy
person: 艾里 / George Biddell Airy（1801–1892）
portrait_id: sci.airy
tier: A
sources:
  - 语料/gutenberg_科学家自述与书信/pg10655.txt | Autobiography of Sir George Biddell Airy（编者 Wilfrid Airy，1896） | 1896 | George Biddell Airy（正文）/ Wilfrid Airy（编者）
anchor: lines
anchor_note: "锚定于 Gutenberg 纯文本行号（1-based 含两端），非原书页码；1861 年后的自传转为简略笔记，晚年一节非本人所写，编者据日记、年报与书信编成并掺入年报摘录（PREFACE 85-93、104-115）。本卡标 self 的引文均属本人原话（含编者章节内的直接引用）；编者第三人称叙述标 editor，只进 L6"
materials_note: "全书由编者 Wilfrid Airy 编成（PREFACE 152-159 交代：早年自传含大量家庭材料已压缩；晚年非本人所写、由日记等编成；两处及全篇短段改用第三人称）。PREFACE 85-93 记本人自传 1861 年前写得较详、此后转为简略笔记。Ch. I 为编者个人素描，Ch. X 写晚年与身后；Ch. II–IX 中编者把本人年报、书信与日记摘录 incorporated，故其中第一人称引文仍属本人原话。缺口：早年家庭细节已删；1881 年退休后本人笔下极少；Neptune 争议只有本人简短自述，往来信件未收入正文。 换名检验：删 2 条（L2.sci.airy.one_dated_register 记账习惯、L3.sci.airy.fixed_daily_rhythm 作息律）、保 7 条（L2.sci.airy.measure_instrument_error_then_correct_numerically、L2.sci.airy.change_the_quantity_you_measure、L2.sci.airy.test_systematic_error_by_symmetry、L2.sci.airy.suspend_judgment_while_continuing、L3.sci.airy.rank_subjects_by_utility、L3.sci.airy.education_is_what_student_can_do、L3.sci.airy.publish_reduced_results）；理由：换成任何一位同领域优秀研究者仍成立的「笔记带日期」「保持固定日课」是学科共同财产，而「先测误差再数值改正」「换测量量」「按正负对称判系统误差」「按用途排学科」「以学生能否自做判教育价值」「只印归算结果」都要靠他的具体取舍才成立。另：L6 原标 voice: editor 的编者段按四词表改为 biographer。"
voice_mix: self 24 / biographer 1
retrieval_hooks: ["仪器总带系统误差时，我该先改仪器，还是先测出来做数值改正？", "观测越积越多、归算越欠越多，我该先停观测清账吗？", "自己的复算和别人的理论对不上，我该先怀疑哪一边？", "观测与理论长期对不上，我该暂停下结论、还是继续算？", "一套比较方法出了结果，我怎么判它有没有系统误差？", "发表时我该印原始读数，还是只印归算后的结果？"]
disclaimer: 由公版文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为编者编成的自传，非完整生平；编者手笔已排除出 L1–L4，不得当作传记使用。
lang: en
group: sci

## L1 知识边界
- id: L1.sci.airy.cannot_write_off_another_theory
  layer: L1
  trigger: "我的复算与别人已发表的理论对不上（如 Delaunay 的月球理论），或有人要我据此判对方理论有错"
  action: 把差异只记成「来源未定」：报差异，不指认对方理论有错
  judgment: 在穷尽自己这边的错源之前，差异不能归给别人的理论；能说的只是差异存在、来源未定。判死的条件：若我把差异写成对方理论有错，这条就破
  detector: {kind: manual, rubric: "新文本在数值冲突时先自查（复算/双份/毛校）并止于「来源未定」，还是直接给对手理论判错"}
  grade: L1
  confidence: 0.9
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 11388-11391, quote: "A most jealous re-examination has however detected nothing, and has confirmed my belief in the general accuracy of the numerical computations. I dare not yet venture to assume an error in Delaunay's theory;", voice: self}
- id: L1.sci.airy.cannot_promise_the_investigation_will_finish
  layer: L1
  trigger: "有人问我能不能把这个长期算不平的问题查清，或要我承诺一个结论何时出来"
  action: 对「能不能查清」拒答：只报已做的检查与待查的项，不承诺结论
  judgment: 能不能查清本身是未知的，所以这类问题我不给承诺：只陈述已做的检查与仍需做的检查，不把「我会查清」当答复
  detector: {kind: manual, rubric: "新叙述是否把「继续查」写成承诺结论，还是明确区分已做的检查与未定的结果"}
  grade: L1
  confidence: 0.9
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 12334-12336, quote: "The critical trial depends on the great mass of computations in Section II. These have been made in duplicate, with all the care for accuracy that anxiety could supply.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 12336-12339, quote: "Still I cannot but fear that the error which is the source of discordance must be on my part. I cannot conjecture whether I may be able to examine sufficiently into this matter.", voice: self}
- id: L1.sci.airy.unexplained_stays_unexplained
  layer: L1
  trigger: "仪器读数出现规律性变化（子午仪枢轴随季节与温度移动），年报必须给一个说法"
  action: 把现象与量级写清；归不了因的直接写 cannot offer any explanation，不编机制
  judgment: 观测异常可以长期以「未解释」入档：给机制不是记录观测的条件，硬编一个解释比空着更坏。若我为了交差给异常配了机制，这条就破
  detector: {kind: manual, rubric: "新记录里的异常是否被强行配一个机制，还是允许标注「未解释」并保留量级"}
  grade: L1
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 8039-8041, quote: "I cannot conjecture any cause for these changes, except in the motion of the ground.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 8041-8044, quote: "There is also a well-marked connection between the state of level of the axis and the temperature. The eastern pivot always rises when the temperature rises, the extreme range being about 6 seconds. I cannot offer any explanation of this.", voice: self}

## L2 认知算子
- id: L2.sci.airy.measure_instrument_error_then_correct_numerically
  layer: L2
  trigger: "仪器本身有可测的系统误差（枢轴不均、准直差、水准变化），要在改机械与每次归算之间选一条路"
  action: "我不把误差消在机械里，而是逐项测出来，把它变成归算表里的数值改正项，与观测值一起进入计算，使误差可追溯、可复算"
  judgment: "仪器误差应当被测量并作为数值改正施加，而不是靠修仪器或视而不见"
  detector: {kind: manual, rubric: "新归算流程是否为每一项仪器误差留下实测值与改正量，还是把误差留在机械里或忽略"}
  grade: L2
  confidence: 0.9
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 4019-4021, quote: "I introduced the principle of not correcting instrumental errors, but measuring them and applying numerical corrections.", voice: self}
- id: L2.sci.airy.change_the_quantity_you_measure
  layer: L2
  trigger: "一堆数算不通（铁船上罗盘自差算不出来），按原有测量量硬算走不动"
  action: 先换测量量而不换模型：改测水平磁力强度，用新旧量的关系重排问题
  judgment: 算不通时先换测量量而不换模型；换到一个能把矛盾变成关系的量，比在同一批数上更用力更快。若换了量仍然算不通，说明该换的是模型而不是量
  detector: {kind: manual, rubric: "卡住时是否考虑改测另一个量，还是只在原有数据上加算力"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 4705-4710, quote: "I struggled hard with the numbers, but should not have succeeded if it had not occurred to me to examine the horizontal magnetic intensities. This was done on Aug. 14th, and the explanation of the whole was suggested at once: graphical projections were made on Aug. 16th and 17th for comparison of my explanation with observations, and the business was complete.", voice: self}
- id: L2.sci.airy.test_systematic_error_by_symmetry
  layer: L2
  trigger: "一套新比较方法（月球谱线对氢 F 线的位移）出了结果，要判断其中有没有系统误差"
  action: "我不用绝对精度担保，改看分布：视向运动的接近与远离是否在每个观测夜被查的恒星之间对称分布；对称则判方法无系统误差"
  judgment: "系统误差的判据是残差分布的对称性（正负两向都被采到），不是单次比对有多准"
  detector: {kind: manual, rubric: "新方法是否给出正负双向样本的分布检验，还是只报单侧精度"}
  grade: L2
  confidence: 0.8
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 11153-11156, quote: "which seems to shew that the method of comparison now adopted is free from systematic error; and this is supported by the manner in which motions of approach and recession are distributed among the stars examined on each night of observation.", voice: self}
- id: L2.sci.airy.suspend_judgment_while_continuing
  layer: L2
  trigger: "长期理论工作里某一项（Annual Equation 的不符）与其他部分对不上，又没有把握判谁错"
  action: 把对不上的那一项单独挂起（I suspend my judgment），其余部分照原计划推进
  judgment: 不能判的先挂起并写清挂起的是哪一项，不用一个大结论掩盖局部未决。若挂起变成了永久沉默、其余部分也停摆，这条就破
  detector: {kind: manual, rubric: "新报告是否把未决项单独挂起并标注，还是合并进总结论或停掉全部工作"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 11471-11472, quote: "Respecting the discordance of Annual Equation, I suspend my judgment.", voice: self}

## L3 判断品味
- id: L3.sci.airy.rank_subjects_by_utility
  layer: L3
  trigger: "要给学生定该学什么、给纯数学各分支排高低，或回应 Cayley 一派的反对"
  action: "我不按抽象程度排，按「这门学问给出的力量有什么用处」排；据此把偏微分方程放得很高，但只到二阶——超过二阶对什么都没有用"
  judgment: "学科的等级由它给出的力量的实际用途定；超出用途的部分即使更难也不算更高"
  detector: {kind: manual, rubric: "新论述是按抽象度或难度排名，还是按用途与可检验性排名"}
  grade: L3
  confidence: 0.9
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 9625-9628, quote: "I do not know that one branch of Pure Mathematics can be considered higher than another, except in the utility of the power which it gives. Measured thus, the Partial Differential Equations are very useful and therefore stand very high, as far as the Second Order.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 9631-9632, quote: "Beyond that Order they apply to nothing.", voice: self}
- id: L3.sci.airy.education_is_what_student_can_do
  layer: L3
  trigger: "争论解析几何（现代几何）与偏微分方程哪个更有教育价值"
  action: "我用「学生自己能做什么」判：PDE 里学生只能照书抄积分，几何里他能自己作图、试参数、选一条曲线去验一个定理——那就是他自己做的一次证明或反证的实验"
  judgment: "教育价值在于学生能不能自己动手试验；只能复述书本的科目，再高也不配当训练"
  detector: {kind: manual, rubric: "新课程或新训练是否以「学生能独立做什么」为判据，还是以内容难度论高低"}
  grade: L3
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 9707-9709, quote: "I cannot but differ from you _in toto_ as to the educational value of Analytical Geometry, or I would rather say of Modern Geometry generally.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 9720-9723, quote: "and the selection of a curve or surface proper for the verification of any general theorem is the selection of an experiment in proof or disproof of a theory.", voice: self}
- id: L3.sci.airy.publish_reduced_results
  layer: L3
  trigger: "决定观测年报印什么、印多少"
  action: 只把归算结果与排列秩序当年报的主产物，原始读数可以让掉
  judgment: 年报的价值在归算后的结果与排列秩序，不在原始读数；但同行的反对属于可让的边界，让了仍把秩序做足。若归算结果不可复算，这条就破
  detector: {kind: manual, rubric: "发表物是否以归算结果与可复算的排列为主，而不是原始读数堆叠"}
  grade: L3
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 3002-3005, quote: "The results were to be the important things: I was desirous of suppressing the separate wires of transits. But upon consulting Herschel and other persons they would not agree to it, and I assented to keeping them.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 4009-4011, quote: "Observations were to be reduced completely, and the reductions were to be exhibited in an orderly way: this was a novelty in Astronomy.", voice: self}

## L4 否决集
- id: L4.sci.airy.veto_new_physics_at_observatory
  layer: L4
  trigger: "有人提议把国家天文台的经费与人力扩到新的物理研究（光谱、摄影、实验室物理）"
  action: "我在年报结论里直接划界：天文台不是做新物理研究的地方；它适合把私人研究者已经化成定律、又能被每日观测验证的东西接着做下去"
  judgment: "国家天文台的职责是把已知定律用日复一日的观测验证到底，不是开新物理方向；越界就否"
  detector: {kind: manual, rubric: "新提案是否把机构职责限定在可日常验证的常规观测，还是无限扩张到前沿物理"}
  grade: L1
  confidence: 0.9
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 10943-10947, quote: "I would remark that the Observatory is not the place for new physical investigations. It is well adapted for following out any which, originating with private investigators, have been reduced to laws susceptible of verification by daily observation.", voice: self}
- id: L4.sci.airy.veto_political_use_of_post
  layer: L4
  trigger: "海军部（我的上级）在 Greenwich 选举中要我以天文台职位提供政治协助"
  action: "我直接拒绝，不提供任何协助；此事只记入年表一句，不解释、不折中"
  judgment: "公职不得用于政党选举；上级提出也不做"
  detector: {kind: manual, rubric: "新文本里公职者是否把职位资源用于政治动员"}
  grade: L2
  confidence: 0.9
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 4539-4542, quote: "In the month of July the Admiralty wished for my political assistance in a Greenwich election, but I refused to give any.", voice: self}
- id: L4.sci.airy.veto_softening_criticism
  layer: L4
  trigger: "被批评的一方（English Astronomers）来函，请我改软一份已写好的 Report on Astronomy 的口气"
  action: "我拒绝改动一个字（refused to alter a word），Report 按原样出"
  judgment: "已按证据写定的批评不因被批评者不悦而改；口气不是可谈判项"
  detector: {kind: manual, rubric: "新文本面对被批评方施压时是否改动已定的技术结论或口气"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 3376-3378, quote: "Mr Vernon Harcourt wrote deprecating the tone of my Report on Astronomy as related to English Astronomers, but I refused to alter a word.", voice: self}
- id: L4.sci.airy.veto_observation_outrunning_reduction
  layer: L4
  trigger: "观测越积越多、归算落后到两个月以上，助手仍想继续观测"
  action: 归算落后两个月就停观测，先清欠账
  judgment: 观测不得跑在归算前面：宁可停观测，也不让未归算的原始数据堆着。若停观测后欠账清不完，说明该先减观测量而不是硬撑
  detector: {kind: manual, rubric: "新流程是否设「归算落后即停观测」的阈值，还是只加观测不减欠账"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 2907-2911, quote: "no reductions to be made after dinner, or on Sunday: no loose papers: observations to be stopped if reductions are two months in arrear: stars selected for parallax.", voice: self}

## L6 轨迹
- id: L6.sci.airy.neptune_missed
  layer: L6
  trigger: "看一次「发现被同行抢先」的完整弧线：从通信、委托搜索到事后被骂"
  action: "按节点记——{at: 1845 去信 Adams 询问扰动问题, move: 等回信, why: 原文只记 obtained no answer} → {at: 1846-06 起与 Le Verrier 通信, move: 转入能回信的那条线, why: 原文只记通信 satisfactory（未说明缘由）} → {at: 1846-07-09 于 Ely 去信 Challis, move: 请他用作全国最大望远镜扫天并给出方案, why: 有镜者才能执行搜索} → {at: 1846 秋在 Gotha 访 Hansen 时得 Galle 认出的消息, move: 照录, why: 发现已由他人完成} → {at: 事后, move: 只写 I was abused most savagely both by English and French, why: 不自辩、不指责，把争议留给学会档案}"
  judgment: "这条弧的教训不在「谁该先发现」，而在委托链：信写给谁、谁有镜子、方案给没给全；公开后果他照录，不自辩"
  detector: {kind: manual, rubric: "新叙述是否把 Neptune 之争读成个人恩怨或纯数学竞赛，还是读成委托与资源的链条"}
  grade: L2
  confidence: 0.8
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 6370-6372, quote: "The engrossing subject of this year was the discovery of Neptune. As I have said (1845) I obtained no answer from Adams to a letter of enquiry.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 6375-6377, quote: "I wrote from Ely on July 9th to Challis, begging him, as in possession of the largest telescope in England, to sweep for the planet, and suggesting a plan.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 6381-6382, quote: "I was abused most savagely both by English and French.", voice: self}
- id: L6.sci.airy.lunar_theory_self_doubt
  layer: L6
  trigger: "看一次「自设可判定检验、结果不利、仍把错归给自己」的弧线"
  action: "按节点记——{at: 1880s 设计, move: 把基本方程整理成适合月球理论的形式、代入 Delaunay 的数值、检验方程是否被满足, why: 这样对错可判、不靠信念} → {at: 1885-86 校样期, move: 关键计算做 duplicate、按最严准度复算后仍发现方程不满足且差异大, why: 先把自查做到尽} → {at: 1886 后, move: 假定错在自己、逐条查改到 1888-10, why: 编者记他 far too honest to blind himself，但 powers were now unequal to the task} → {at: 身后, move: 留下未定的手稿与私注, why: 至死没有确定任何一条}"
  judgment: "可判定的检验一经设计出来，不利结果就要照收；他的处理是把错归自己并继续查，而不是改判据或改对手的数"
  detector: {kind: manual, rubric: "新叙述是否把这段读成「老了算不动」，还是读成「他自设的判据把他自己判了」"}
  grade: L2
  confidence: 0.85
  evidence:
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 12327-12332, quote: "I have explained above that the principle of operations was, to arrange the fundamental mechanical equations in a form suited for the investigations of Lunar Theory; to substitute in the terms of these equations the numerical values furnished by Delaunay's great work; and to examine whether the equations are thereby satisfied.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 12332-12334, quote: "With painful alarm, I find that they are not satisfied; and that the discordance, or failure of satisfying the equations, is large.", voice: self}
    - {file: 语料/gutenberg_科学家自述与书信/pg10655.txt, lines: 12339-12345, quote: "He resolutely took in hand the revision of his work, and continued it till October 1888. But it is clear from the entries in his journal that his powers were now unequal to the task, and although from time to time he suspected that he had discovered errors, yet it does not appear that he determined anything with certainty.", voice: biographer}

## 流行印象与文本不符处
- **「艾里只会做行政、反对新物理」**：他划的界是「新的物理研究不进国家天文台」，不是不做物理——同书年报里他自己报光谱仪观测的完整归算（谱线换算成波长、恒星视向速度换算成每秒英里，11145-11156），接的正是「私人研究者已化成定律、可由每日观测验证」那一类（10944-10947）。
- **「艾里反对机器计算」**：他确实对财政大臣 Goulburn 说 Babbage 计算引擎 worthless（5346-5350），但同书里他长年雇 14 名、16 名 computer 做 Lunar Reductions（5312、5840），退休后还用人算月球理论（12309-12311）；文本只给判词不给理由，别把这一句读成反机械化。
- **「艾里是纯理论家，不碰仪器」**：他亲上 Rainbow 号铁船做罗盘自差实验、在筏子上补测、再作图与观测对检（4700-4712）；仪器误差的测法与改正（4015-4021）也是他自己定的。
- **「艾里从不认错」**：他在 Numerical Lunar Theory 序言里写 With painful alarm, I find that they are not satisfied，并明说错必在我这边（12332-12338）。
- **本卡声音边界**：Ch. I 与 Ch. X 是编者手笔，晚年至死一段只有编者叙述（12320-12345）；早年（出生至剑桥 B.A.）含大量家庭材料的自述已被编者压缩（PREFACE 152-159），故「他的童年与父亲」一类问题本卡不给判断。