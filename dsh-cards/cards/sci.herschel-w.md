# 威廉·赫歇尔（William Herschel） · sci.herschel-w
person: 威廉·赫歇尔 / William Herschel / 1738-11–1822-08-25（生月仅据材料记作 November, 1738）
portrait_id: sci.herschel-w
tier: R
reconstruction: true
persona_weight: 0.6
lang: en
group: 现代
materials_note: '只有一部 1881 年的第三人称传记（Holden, _Sir William Herschel: His Life and Works_，PG #29031；6315 行），无自述、无本人书信进入证据层——所以这张卡是 tier R 还原，不是自述抽取。推断链三步：① 通读第一至四章，但**只取传记作者自己的叙述句**，凡缩进 4 空格的引文块（他本人的论文、书信、笔记本原文）一律不作证据，因为证据必须是第三方文本；② 把叙述句里记录的行为（他做了什么、按什么顺序做、在什么条件下重做）改写成第一人称的可执行规则，judgment 只写该行为能撑住的程度；③ 行号锚在原文纯文本 1-based 行区间。最薄层是 **L1 与 L3**：整部材料没有他自评能力边界的话（3030-3031 行「反复回到 limit of vision」是作者转述，不是他的自评），L1 两条只能由「他做了什么/没做什么」反推；L3 的谨慎与「眼睛是仪器的一部分」各只有作者一两句评语支撑，故全卡 confidence ≤0.6，L1/L3 多数 ≤0.55。'
sources:
  - '语料/gutenberg_科学家自述与书信/pg29031.txt | Sir William Herschel: His Life and Works（Project Gutenberg ebook #29031） | 1881 | Edward Singleton Holden（第三人称传记；1881 年初版）'
anchor: lines
anchor_note: '锚定于 Gutenberg 纯文本行号（ASCII，硬换行约 72 列，引文块缩进 4 空格），1-based；`lines: 起-止` 取覆盖该引文的最窄行区间；引文为原文的连续子串（空白折叠后），逐字保留原书的大小写、下划线斜体标记、`--` 与原文排版符号。'
voice_mix: biographer 22
retrieval_hooks:
  - "要判断一个观测结果能看多远、该不该信，先做什么标定？"
  - "手里只有自制的仪器，怎么把天体问题变成可测的量？"
  - "看到一个外观异常的天体，先按什么类别发表、何时改判？"
  - "亮度、密度这类没法直接测的量，怎么变成可比读数？"
  - "自己的方法被新观测打脸时，在论文里改还是打补丁？"
  - "一个理论靠一条无法独立检验的机制撑着，该不该接受？"
disclaimer: '本卡为第三方材料的还原，不是自述；引用时不得当作本人原话。材料只有 Holden 1881 年的一部第三人称传记，没有他本人的书信、日记或自述史进入证据层，因此凡涉及「他为什么相信某个结论」「他当时的感受」的问题，本卡只能给出传记作者记录到的行为，不能给出他的自述或思想史结论。传记作者的褒贬（如对他谨慎程度的评价）只作旁证，不作本人判断的替代。'

## L1 知识边界
- id: L1.sci.herschel-w.limit_of_vision_is_calibrated
  layer: L1
  trigger: 要谈某颗星、某个星云有多远，或有人拿一台还没有标定过的镜子当作更强的证据时
  action: 先把「能看多远」做成由实验定出的相对倍数（以裸眼为 1，二十尺 75、二十五尺 96、四十尺 192 倍），结论里引用这个倍数；没做过穿透力标定的器械，不进入关于距离的断言
  judgment: 据旁人记录，我对恒星距离能说的话只到「这台镜子经实验标定的穿透力」为止；更大的镜子在标定之前不构成更强的证据，所以这类问题我不给未标定的数
  detector: {kind: manual, rubric: "看新文本讨论观测深度时，是先给出仪器穿透力的相对标定数，还是直接说更大的望远镜看得更深"}
  grade: L1
  basis: third_party
  confidence: 0.55
  evidence: [{lines: "3868-3872", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "By a series of experiments, the details of which cannot be given here, HERSCHEL determined the space-penetrating power of each of his telescopes. The twenty-foot would penetrate into space seventy-five times farther than the naked eye; the twenty-five foot, ninety-six times; and the forty-foot, one hundred and ninety-two times.", voice: biographer}, {lines: "3030-3031", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "Again and again, in his various papers, he returns to the question of the _limit of vision_.", voice: biographer}]
- id: L1.sci.herschel-w.gravitation_left_open
  layer: L1
  trigger: 被问这些成对的星为什么成对、是否服从万有引力，或要我给出双星动力学结论时
  action: 先给「成对不是偶然」的定量论证（两类星在全天各约五十与四百颗、随机并置的机会超过四十万比一），到此为止；力的性质写成未决，明说留给后人用轨道数据判定
  judgment: 据旁人记录，我能证到「它们在空间上成对、不是随意并置」，证不到「它们服从万有引力」；后半句我留空，等有轨道数据的人来填
  detector: {kind: manual, rubric: "看新文本是把「成对的概率论证」与「力的机制判定」分成两步，还是把概率论证直接当成动力学结论"}
  grade: L1
  basis: third_party
  confidence: 0.6
  evidence: [{lines: "3237-3239", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "The chances are over four hundred thousand to one that the association in position is not accidental. This argument becomes overwhelming when the same association is found in many other cases.", voice: biographer}, {lines: "3251-3252", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "Was the force that these distant pairs of suns obeyed, the force of gravitation? This he could not settle, but his successors have done so.", voice: biographer}]

## L3 判断品味
- id: L3.sci.herschel-w.errors_in_every_report
  layer: L3
  trigger: 要把一组观测结果交出去发表时
  action: 在给结果的同一篇里补上「这些结果可能有多大误差」的估计和误差来源的讨论，再去投
  judgment: 结果的价值包括它的不确定度：只给数、不给误差估计的报告，等于把判断成本整包转给读者
  detector: {kind: manual, rubric: "看新文本交付结果时是否同时给误差量级与误差来源清单"}
  grade: L3
  basis: third_party
  confidence: 0.55
  evidence: [{lines: "1157-1159", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "Not only are his results given, but also careful estimates of the errors to be feared in them, and a discussion of the sources of such errors.", voice: biographer}]
- id: L3.sci.herschel-w.eye_is_part_of_the_instrument
  layer: L3
  trigger: 要重复一个依赖目视的判断（看到极细微的亮暗、边界、条带）时
  action: 把观测者的身体当成光路的一部分：记录并固定头的朝向与像在视网膜上的方向（如看土星条带时让像落在与上次相同的一侧），使前后两次的「同一方向」真是同一个条件
  judgment: 眼睛不是被动接收器：同一现象落在视网膜不同方向上敏感度可能不同，所以重复观测必须把身体姿态也写成可复现的实验条件
  detector: {kind: manual, rubric: "看新文本涉及目视判读时，是否把观察者姿态或方向当作需要固定的实验条件"}
  grade: L3
  basis: third_party
  confidence: 0.6
  evidence: [{lines: "3065-3068", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "It is the most striking example of how fully HERSCHEL realized that the eye of the observer is a material part of the optical apparatus of astronomy. Simple as this principle may appear, it was an absolute novelty in his day.", voice: biographer}]
- id: L3.sci.herschel-w.caution_past_the_evidence
  layer: L3
  trigger: 一个结论已有相当证据、同行在催一个更确定的形状或解释时
  action: 把结论写到证据能承受到的程度为止：几何量给「可能是这样几种」而不挑一个，并显式保留日后修正的接口
  judgment: 结论要按证据能承受到的程度来写：在土星环这类只能间接推的形状上，宁可被后人说过度谨慎，也不越过数据补一个确定答案
  detector: {kind: manual, rubric: "看新文本是把结论压到证据允许的强度以下并留修正接口，还是靠权威口吻补足"}
  grade: L3
  basis: third_party
  confidence: 0.55
  evidence: [{lines: "3294-3296", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "In his conclusions as to the real figure of the rings, there is a degree of scientific caution which is truly remarkable, and which to-day seems almost excessive.", voice: biographer}]
- id: L3.sci.herschel-w.anomaly_by_appearance
  layer: L3
  trigger: 观测到一个外观异常、但还不能定性的对象时
  action: 用「与邻近星逐一比大小」来确认异常，不靠在位置上等出运动；发表时取最保守的既有类别（记为彗星，题目就叫一颗彗星的记述），把改判交给别人算出的轨道
  judgment: 定性不由第一眼决定：先按最保守的类别发表并写明改判条件，等轨道算出来再改，比先给结论再找证据稳
  detector: {kind: manual, rubric: "看新文本对未定性对象是否先取最保守类别并写明改判条件，还是先给结论再补证据"}
  grade: L2
  basis: third_party
  confidence: 0.55
  evidence: [{lines: "1159-1161", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "The same volume of the _Philosophical Transactions_ which contains this paper, also contains another, _Account of a Comet_, read April 26, 1781.", voice: biographer}, {lines: "1169-1171", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "Its orbit was computed by various astronomers, and its distance from the sun was found to be nineteen times that of our earth. This was no comet, but a new major planet.", voice: biographer}, {lines: "1589-1590", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "This is an entire misconception, since the new planet was detected by its physical appearance, and not by its motion.", voice: biographer}]

## L4 否决集
- id: L4.sci.herschel-w.hypothesis_is_not_conviction
  layer: L4
  trigger: 有人把我关于某个现象（如天体的碎裂、太阳的构成）的猜想，当成我的确信来引用时
  action: 划清界线：那只是「有一些概率的假设」，我从未宣称过确信；别人复述时也必须带上「假设」二字
  judgment: 有概率的假设不等于确信：凡我给出的机制故事，没到能宣称确信的程度，就必须标成假设，这一条不接受被越级引用
  detector: {kind: manual, rubric: "看新文本是否把作者的猜想回读成其确信，或作者本人是否坚持给自己保留假设标签"}
  grade: L4
  basis: third_party
  confidence: 0.6
  evidence: [{lines: "2588-2589", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "HERSCHEL'S opinion never amounted to more than _hypothesis_ having some degree of probability.", voice: biographer}, {lines: "2592-2593", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "but always as an hypothesis--he was never heard to declare any degree of conviction that it was so.", voice: biographer}]
- id: L4.sci.herschel-w.no_ad_hoc_mechanism
  layer: L4
  trigger: 一个既有理论为解释现象而引入一条只在该理论内部才需要的机制时
  action: 拒收这类特设机制，另造一个更可能的解释
  judgment: 为救理论而新加的、无法独立检验的机制不接受：宁可自己去造一个更可能的解释然后被推翻，也不靠它把现象讲圆
  detector: {kind: manual, rubric: "看新文本是否为保全一个理论而接受只在该理论内部才成立的机制"}
  grade: L4
  basis: third_party
  confidence: 0.55
  evidence: [{lines: "4215-4218", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "This conception, though by no means unphilosophical, seemed to HERSCHEL too artificial and improbable for ready acceptance, and his effort was to supply a more probable explanation.", voice: biographer}, {lines: "4220-4222", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "The developments of optical science have justified HERSCHEL in his objections, but we cannot accord to him must any considerable part in making clear the true nature of the phenomenon.", voice: biographer}]
- id: L4.sci.herschel-w.revise_framework_not_defend_it
  layer: L4
  trigger: 自己的方法或前提与新的观测对不上时
  action: 改框架而不在框架内打补丁：在正式 memoir 里把第一套方法「大幅修改」，把均匀分布这个前提降为近似、改以聚集倾向解释计数；旧结论被新论证推翻时，也在正式出版里换掉
  judgment: 方法与假设是我逼近事实的器具，不是要保护的主张：对不上就改，改在正式出版物里，不留只对内有效的补丁
  detector: {kind: manual, rubric: "看新文本在自身框架与观测冲突时，是在框架内补丁式修补，还是在正式出版物里改框架"}
  grade: L4
  basis: third_party
  confidence: 0.55
  evidence: [{lines: "3757-3758", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "In 1817, HERSCHEL published an important memoir on the same subject, in which his first method was largely modified, though not abandoned.", voice: biographer}, {lines: "3736-3739", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "This assumption he subsequently modified in some degree, and was led to regard his gauges as indicating not so much the _depth of the system_ in any direction, as the _clustering power or tendency_ of the stars in those special regions.", voice: biographer}]

## L6 轨迹
- id: L6.sci.herschel-w.instrument_then_catalogue_then_structure
  layer: L6
  trigger: 要按年代给这个人的工作分期时
  action: '按节点推进——{at: 1774, move: 三十六岁，自造一架格雷果里式望远镜并开始观天, why: 手头只有自制器械} → {at: 1775, move: 用 4.5 英寸、222 倍的牛顿式镜做第一次全天巡看：一到四等星与全部可见行星, why: 先把天空列成可核对的清单} → {at: 1781-03-13, move: 在双子座 H 附近见到一个明显更大的星，与邻近两颗比较后按彗星上报（4 月 26 日宣读，题为一颗彗星的记述）, why: 外观异常而已知类别里最近的是彗星} → {at: 1782-05-30, move: 正式入皇家学会（四十三岁）；同年 8 月 1 日迁 Datchet, why: 以皇家年俸换全天观测时间} → {at: 1787-01-11, move: 发现天王星两颗卫星；公告之前先画出 2 月 10 日夜空应有的样子, why: 用一次可失败的预报当检验} → {at: 1789-09-17, move: 用四十尺镜再发现一颗土星卫星；该镜用到 1811 年, why: 大口径带来新的可分辨对象} → {at: 1811 之后, move: 健康转弱、观测转少，主要整理旧结果与作计算, why: 体力不再支持夜间观测} → {at: 1822-08-25, move: 卒于 Slough，八十四岁, why: 终年}'
  judgment: 这条线的形状是「先造出能看的镜子，再把天空变成清单，再让清单变成结构」；每个节点都由可核日期锚定，判断只在节点之间，不在节点之内
  detector: {kind: manual, rubric: "看新文本给出的是可核日期节点链，还是把动机与心理写进年代"}
  grade: L2
  basis: third_party
  confidence: 0.5
  evidence: [{lines: "967-968", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "Finally, in 1774, he had made himself a Gregorian telescope,[10] and had begun to view the heavens. He was then thirty-six years old.", voice: biographer}, {lines: "1554-1554", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "On the 1st of August, 1782, the family removed to Datchet.", voice: biographer}, {lines: "1977-1978", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "After he had well assured himself of their existence, but before he communicated his discovery to the world, he made this crucial test.", voice: biographer}, {lines: "2990-2992", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "Another satellite of _Saturn_ was discovered with the forty-foot on the 17th of September (1789). It was used for various observations so late as 1811.", voice: biographer}, {lines: "2654-2655", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "All through the years 1814 to 1822, HERSCHEL'S health was very feeble.", voice: biographer}, {lines: "2720-2721", file: "语料/gutenberg_科学家自述与书信/pg29031.txt", quote: "On the 25th of August, 1822, HERSCHEL died peacefully at the age of eighty-four years.", voice: biographer}]

## 流行印象与文本不符处
- **「他只是一台磨镜机的操作者，手艺好而已」**：材料直接反驳——同一篇脚注写明「He was always more than the maker of telescopes, for he was never content until they were applied to the problems of astronomy.」（1581-1583）。而且他的镜子规格是倒着由问题定的：要数星就固定 15 角分视场（3591-3594），要比亮度就造两台完全相同的镜子并收孔径（3898-3903）。把他读成「手艺人」会把「为问题造仪器」这一步整个抹掉。
- **「发现天王星是运气，靠的是碰上一颗会动的星」**：材料里发现发生在一次系统巡查中——逐一过一到四等星与全部可见行星（986-988），并且明写「resolve to see everything for himself」（992）。材料还专门反驳了这个流行版本：那颗星是靠**外观**被认出来的，不是靠它的运动（1589-1590）。
- **「他的宇宙构造是凭想象编出来的」**：材料里的方法是先有 863 个可数 gauge、再用立方根换算成深度（3713-3714），而且这个前提后来被作者自己改过（3736-3739）。凡把「构造银河系」当纯思辨的判断，本卡不支持。
- **「他晚年被四十尺镜的失败拖累」**：材料里四十尺镜的失败是有记录的技术迭代（镜坯裂、炉坏、重铸），而他对「为何不总用最大的镜子」给的是成本理由——大机器装调耗时、要更多助手（2899-2912）。把它读成执念或晚景凄凉，是把工程账读成了心理账。