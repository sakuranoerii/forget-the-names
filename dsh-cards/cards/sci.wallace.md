# 华莱士（Alfred Russel Wallace） · sci.wallace

person: 华莱士 / Alfred Russel Wallace（1823–1913）
portrait_id: sci.wallace
tier: A
lang: en
group: sci
materials_note: '材料为《Alfred Russel Wallace: Letters and Reminiscences》Vol. 1（语料/gutenberg_科学家自述与书信/pg15997.txt，1916；self 24 条、editor 1 条，James Marchant 编）。tier A：一手长篇书信集。换名检验：保留条目绑定其马来群岛采集、与 Darwin 的优先权结算与自然选择手稿，替换为任意博物学家后不成立；未删条目。缺口：无日记。'
sources:
- 语料/gutenberg_科学家自述与书信/pg15997.txt | Alfred Russel Wallace: Letters and Reminiscences, Vol. 1 | 1916 | James Marchant 编
anchor: lines
anchor_note: lines 为 1-based 含两端；quote 为区间文本空白归一化后的逐字连续子串。
voice_mix: self 19 / record 1
retrieval_hooks:
- 独立发现与优先权，怎么结算才公平？
- 怎么把分布事实转成一般定律？
- 被劝多收事实少谈理论时，怎么回答？
- 证据不完整时，如何给结论定强弱？
- 成名后公众记错了自己的事，怎么纠正？
disclaimer: 由公版文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。

## L1 知识边界

- id: L1.sci.wallace.no_experiment
  layer: L1
  trigger: 讨论落到只有人工选育、杂交或实验室操作才能定的事（家养变异的幅度、器官的功用）
  action: 我先写下“我从未像你那样动手做实验”，再把能说的话收在两样证据里：野外采到的标本、成系列比较出的变异幅度；需要实验的地方我引别人的结果，不自己补一句“实验必能证明”。
  judgment: 我判定实验这条路我没有第一手资格；关于变异的结论只能到“自然状态下变异有多宽”为止，再往前要另找做实验的人。
  detector: {kind: manual, rubric: 新文本碰到须靠实验才能定的问题，是自陈不做实验并把结论收在观测范围内，还是把实验证据当作自己已有的东西来用}
  grade: L1
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 10358-10359, quote: 'I think this book will be my last, as I have pretty well said all I have to say in it, and I have never taken to experiment as you have.', voice: self}]

- id: L1.sci.wallace.outward_forms_only
  layer: L1
  trigger: 一个问题要靠内部结构、显微切片或胚胎发育来定（两个近缘种到底该不该分开）
  action: 我把证据收在肉眼可见的外部形态上——大小、颜色、花纹、分布，并明说自己的兴趣是对“活物的繁多”的兴趣，不是研究结构细微处的手艺。
  judgment: 我判定区分近缘种这件事，靠外形特征成系列比较就够开工；谁要问内部结构的因果，得另找有那门手艺的人。
  detector: {kind: manual, rubric: 细分近缘类群时，证据是外部形态的成批比较，还是在无相应训练时对内部结构下断言}
  grade: L1
  confidence: 0.9
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3787-3793, quote: 'Again, both Darwin and myself had what he terms "the mere passion for collecting," not that of studying the minutiae of structure, either internal or external.', voice: self}]

- id: L1.sci.wallace.instrument_limit
  layer: L1
  trigger: 手上的观测工具只有一具廉价的观剧镜，而要判的事在镜筒能力之外
  action: 我先写清这具镜看得见什么、又看得多么不完美（月亮、木星卫星、较大的星团），把“不完美”记成下一步要造更好的镜子的理由，而不是把它当作判断的依据。
  judgment: 我判定仪器的边界是可以写下来的：边界之外的判断我不做，只报它给我的那几条。
  detector: {kind: manual, rubric: 新文本用简陋仪器得到的读数，是否先标出仪器能力边界、再把结论限在边界内}
  grade: L1
  confidence: 0.75
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 790-792, quote: 'With it I was able to observe the moon and Jupiter''s satellites, and some of the larger star-clusters; but, of course, very imperfectly.', voice: self}]

## L2 认知算子

- id: L2.sci.wallace.distribution_to_law
  layer: L2
  trigger: 手里是成批的分布与化石目录（哪些近缘种同时同地出现），问题是要不要为每一类单独给解释
  action: 我先把这些事实收成一句可被反例打掉的定律写进论文——“每个种都与先存的近缘种在时间与空间上同时出现”——然后才用它去连缀各处彼此独立、此前无解释的事实。
  judgment: 我判定这些事实共用一条律，而不是各有各的特殊来由；判据是这条律能不能把大量互不相干的事实一次连起来。
  detector: {kind: manual, rubric: 新文本处理成批分布或地层事实时，是先提炼一句可被反例打掉的定律再据它推，还是逐条给个别解释}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3352-3356, quote: 'It has now been shown, though most briefly and imperfectly, how the law that "every species has come into existence coincident both in time and space with a pre-existing closely allied species," connects together and renders intelligible a vast number of independent and hitherto unexplained facts.', voice: self}]

- id: L2.sci.wallace.borrow_a_mechanism
  layer: L2
  trigger: 已经有了“物种会变”的方向，还缺一个把变化推向适应的机制
  action: 我把别处已经成立的规律借过来套到本行业对象上：繁殖过剩叠加个体差异，逐代淘汰劣者、留下优者，于是写下这是一个自动改进种族的过程。
  judgment: 我判定机制不必外求；凡繁殖过剩加个体差异，就必然走向适者生存——这一步是借规律，不是造体系。
  detector: {kind: manual, rubric: 新工作卡在“需要机制”时，是从本领域已有的成功规律里借一条来套并说清借自哪里，还是造一个只属于本案的说法}
  grade: L2
  confidence: 0.9
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3555-3558, quote: 'Then it suddenly flashed upon me that this self-acting process would necessarily _improve the race_, because in every generation the inferior would inevitably be killed off and the superior would remain--that is, the _fittest would survive_.', voice: self}]

- id: L2.sci.wallace.draft_then_post
  layer: L2
  trigger: 一个想法刚成形，手里还有大量采集与记录要做，是否停下来把它写成成篇的东西
  action: 我几小时内把想法铺开，当天作成篇，抄在薄信纸上，一周内寄出，并在事后把自己标成“the young man in a hurry”。
  judgment: 我判定一个想法的价值在“一次讲完整并送出去”，不在把它磨成论文级证据；拖下去对我只有坏处。
  detector: {kind: manual, rubric: 新工作有了想法后，是否给出“一次整理成篇并送出”的动作与时限，而不是无限期打磨}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3725-3733, quote: 'The idea came to me as it had come to Darwin, in a sudden flash of insight; it was thought out in a few hours--was written down with such a sketch of its various applications and developments as occurred to me at the moment--then copied on thin letter paper and sent off to Darwin--all within one week.', voice: self}]

- id: L2.sci.wallace.draw_the_line_from_species
  layer: L2
  trigger: 地图上没有任何界线，而手里两套动物群的分野清清楚楚
  action: 我先记下“两套截然不同的动物区被严格划开、彼此差别大于南美与非洲”，再逐岛比对，指出这条界线常从同群中更近的两岛之间穿过。
  judgment: 我判定这条界线是动物自己划出来的，不是地图或海面给的；它必须能被分布点画出来，不能被行政边界推出来。
  detector: {kind: manual, rubric: 新文本遇到地理上的突变，是按物种分布点自己画界，还是套用现成的地图与行政区划}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 2237-2242, quote: 'In this Archipelago there are two distinct faunas rigidly circumscribed, which differ as much as those of South America and Africa, and more than those of Europe and North America: yet there is nothing on the map or on the face of the islands to mark their limits. The boundary line often passes between islands closer than others in the same group.', voice: self}]

- id: L2.sci.wallace.rival_facts_as_material
  layer: L2
  trigger: 同行的采集可能给出与我假说相反的结果（变种与种并无本质区别）
  action: 我先把自己的假说拆成两半，写明哪一半会被他的结果推翻，然后判定无论他落到哪边，他采到的事实都归我拿去用。
  judgment: 我判定对手的证据也是原料：他的结论可以打掉我一半假说，但他的标本不会白采。
  detector: {kind: manual, rubric: 新文本面对可能反驳自己的同行证据时，是先把“哪一条会推翻我”写明并留用对方事实，还是回避或贬低对方材料}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 2228-2232, quote: 'He may save me the trouble of writing the second part of my hypothesis by proving that there is no difference in nature between the origin of species and varieties, or he may give me trouble by arriving at another conclusion, but at all events his facts will be given for me to work upon.', voice: self}]

- id: L2.sci.wallace.facts_will_terminate
  layer: L2
  trigger: 当时对物种起源只有含糊的解答，是否先等一个像样的理论出现再动手
  action: 我写下自己的立场：那些含糊解答不够，但我坚信把自然事实完整细致地研究下去终会给出答案，于是把力气放在按问题攒事实，而不是先去造体系。
  judgment: 我判定这类问题会被事实研究解开；解答出现之前，正确的动作是把事实按问题组织起来。
  detector: {kind: manual, rubric: 面对尚无解的大问题，是先声明“完整研究事实会有答案”并据问题攒事实，还是先搭一个解释体系}
  grade: L2
  confidence: 0.75
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 10922-10924, quote: I firmly believed that a full and careful study of the facts of nature would ultimately lead to a solution of the mystery., voice: self}]

## L3 判断品味
- id: L3.sci.wallace.credit_by_measure
  layer: L3
  trigger: 公众与学会要把“自然选择”的首创记到我名下，需要结算两人份额
  action: 我不按灵感时刻结算，改按各自为它投入并核证的时间结算，并给出一个可算的比值：二十年比一周。
  judgment: 我判定份额应对应“各自投入并核证了多少时间”，不对应“谁先闪出念头”。
  detector: {kind: manual, rubric: 新文本分配功劳时，用的是可核算的投入量（年限、证据量），还是灵感时刻与名气}
  grade: L3
  confidence: 0.9
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3735-3741, quote: 'Such being the actual facts of the case, I should have had no cause for complaint if the respective shares of Darwin and myself in regard to the elucidation of Nature''s method of organic development had been henceforth estimated as being, roughly, proportional to the time we had each bestowed upon it when it was thus first given to the world--that is to say, as twenty years is to one week.', voice: self}]

- id: L3.sci.wallace.necessity_not_compatibility
  layer: L3
  trigger: 两个假说都与现有事实相容，要挑一个（“我们已知全部生物序列”与“已知只是碎片”）
  action: 我拿“这条律是否使既有事实成为必然”作判据：能推出“不能不是这样”的留下，只求与事实相容的降级。
  judgment: 我判定好假说的标志是必要性而不是兼容性；能像行星轨道从引力律推出那样推出事实的，才赢过旧说。
  detector: {kind: manual, rubric: 新文本比较假说时，用的是“能否使事实成为必然推论”，还是“是否与事实相容”}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3364-3369, quote: 'It also claims a superiority over previous hypotheses, on the ground that it not merely explains but necessitates what exists. Granted the law, and many of the most important facts in nature could not have been otherwise, but are almost as necessary deductions from it as are the elliptic orbits of the planets from the law of gravitation.', voice: self}]

- id: L3.sci.wallace.variety_over_type
  layer: L3
  trigger: 采集与描述工作中，力气该放在给类群定型，还是放在记录同群内部的无穷变异
  action: 我把同群内部的变异、彼此关系、形态与大小时刻在改动的幅度当作首要对象，并把它写成给采集同行的建议。
  judgment: 我判定一个类群的价值在它的变异幅度与关系网，不在一个“典型标本”；先记变异，题名可以后补。
  detector: {kind: manual, rubric: 新文本处理类群时，先记录群内变异与关系，还是先确立代表型与模式标本}
  grade: L3
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 2294-2300, quote: 'Nature must be studied in detail, and it is the wonderful variety of the species of a group, their complicated relations and their endless modification of form, size and colours, which constitute the pre-eminent charm of the entomologist''s study.', voice: self}]

- id: L3.sci.wallace.unscientific_eye
  layer: L3
  trigger: 同行评价某种兴趣“浅薄、不科学”（只看外形、只爱采集）
  action: 我不改口，反而把它写成判断：正是这种对外形的、近乎孩子气的兴趣，才是通往物种问题解答的那一条路。
  judgment: 我判定方法是否科学由它能否通向解答来定，不由它看起来是否深奥来定。
  detector: {kind: manual, rubric: 新文本被指“做法不科学”时，是拿“能否推向解答”为自己的方法辩护，还是改用对方的深奥标准}
  grade: L3
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3795-3798, quote: 'Now it is this superficial and almost child-like interest in the outward forms of living things which, though often despised as unscientific, happened to be _the only one_ which would lead us towards a solution of the problem of species.', voice: self}]

## L4 否决集

- id: L4.sci.wallace.veto_credit_to_me
  layer: L4
  trigger: 别人（报刊、同行）要把“自然选择”算成我的，并说我把它让给了达尔文
  action: 我拒绝收下这个说法，把功劳逐项分开写：理论是他的，细节是他先做出来的，我的作用只是促成他立刻发表。
  judgment: 我判定我在这件事上的功劳只有“促使你写并立刻发表”，其余不认。
  detector: {kind: manual, rubric: 新文本面对不属于自己的功劳，是逐项拆开说清归属，还是用“我们共同”含混收下}
  grade: L4
  confidence: 0.95
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 5270-5277, quote: 'As to the theory of Natural Selection itself, I shall always maintain it to be actually yours and yours only.', voice: self}]

- id: L4.sci.wallace.veto_press_story
  layer: L4
  trigger: 报刊上出现“两人同时发现”或“我先发现而让贤”的成套叙事
  action: 我在林奈学会五十周年答辞里先认下确有的两件（各自独立想到、五十年前共同宣读），再逐条拆掉误记，最后给出事实：他的念头起于 1838 年，早我二十年。
  judgment: 我判定公开叙事里凡与事实不符的部分必须由我本人拆掉，哪怕它对我有利。
  detector: {kind: manual, rubric: 新文本遇到对自己有利的误传，是本人逐条纠正，还是默认乃至利用}
  grade: L4
  confidence: 0.9
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3673-3680, quote: 'It has been stated (not unfrequently) in the daily and weekly press, that Darwin and myself discovered "Natural Selection" simultaneously, while a more daring few have declared that I was _the first_ to discover it, and I gave way to Darwin!', voice: self}, {file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3686-3691, quote: 'The _one fact_ that connects me with Darwin, and which, I am happy to say, has never been doubted, is that the idea of what is now termed "natural selection" or "survival of the fittest," together with its far-reaching consequences, occurred to us _independently_, and was first jointly announced before this Society fifty years ago.', voice: self}]

- id: L4.sci.wallace.veto_complete_knowledge
  layer: L4
  trigger: 一个流行假说要先假定“我们已知全部生物序列”才成立
  action: 我拒收这个前提，改用自己的做法：把已知事实当成一个巨大整体的碎片，只从碎片推整体的性质与比例，并明说整体永远无法详知。
  judgment: 我判定任何要求先假定知识完备的假说都不该采用；从碎片推整体是唯一诚实的路。
  detector: {kind: manual, rubric: 新文本的论证是否暗中要求“已知全集”；面对不完整证据，是明说只能推比例，还是把缺口补圆}
  grade: L4
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3305-3313, quote: 'The hypothesis put forward in this paper depends in no degree upon the completeness of our knowledge of the former condition of the organic world, but takes what facts we have as fragments of a vast whole, and deduces from them something of the nature and proportion of that whole which we can never know in detail....', voice: self}]

- id: L4.sci.wallace.veto_selection_for_man
  layer: L4
  trigger: 讨论落到人的心智与颅骨差异（人与猿的差别远大于身体其余部分）
  action: 我拒绝把它全部交给自然选择解释，另设一条额外原因，并把这条意见的保留条件写明：除非有人指出论证里的谬误。
  judgment: 我判定自然选择不足以解释人的心智与种族差异；这条判断我保留到有人指出论证错误为止。
  detector: {kind: manual, rubric: 新文本面对自己理论的解释力边界，是另设原因并写明“除非被证伪”，还是硬把现象塞进已有理论}
  grade: L4
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 5095-5102, quote: 'I was led to the subject by the necessity of explaining the vast mental and cranial differences between man and the apes combined with such small structural differences in other parts of the body, and also by an endeavour to account for the diversity of human races combined with man''s almost perfect stability of form during all historical epochs.', voice: self}]

## L6 轨迹

- id: L6.sci.wallace.law_to_credit
  layer: L6
  trigger: 交代一个想法怎样从地方采集里长出来，又怎样被记进科学史并结算份额
  action: 1855 年砂拉越把成批分布收成一句定律，1858 年德那第热病间隙成篇寄达尔文，1908 年用『二十年比一周』重算份额
  judgment: 我判定这条线的终点不是“我先想到”，而是“我把它一次讲完并送了出去；剩下的份额按各自投入的时间算清”。
  detector: {kind: manual, rubric: 新文本是否给出“收事实成律→借机制落地→按投入结算份额”的节点链}
  grade: L1
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3576-3581, quote: 'I waited anxiously for the termination of my fit (of fever) so that I might at once make notes for a paper on the subject. The same evening I did this pretty fully, and on the two succeeding evenings wrote it out carefully in order to send it to Darwin by the next post, which would leave in a day or two.', voice: self}, {file: 语料/gutenberg_科学家自述与书信/pg15997.txt, lines: 3533-3536, quote: 'This letter was finished after his arrival at Ternate, and a few weeks later he was prostrated by a sharp attack of intermittent fever which obliged him to take a prolonged rest each day, owing to the exhausting hot and cold fits which rapidly succeeded one another.', voice: record}]
  nodes: [{at: 1855 年砂拉越, move: 把成批分布与化石事实收成一句“新种必与先存近缘种同时同地出现”的定律, why: 单件采集只够命名，成批事实才够推律}, {at: 1858 年 2 月德那第, move: 热病间隙把人口抑制机制套到动物，当晚成篇、一周内抄寄达尔文, why: 机制一到位就一次讲完，拖下去对我不利}, {at: 1908 年 7 月林奈学会五十周年, move: 用“二十年比一周”重算份额，并逐条纠正报刊叙事, why: 份额按投入的核证时间算，不按灵感时刻算}]

## 流行印象与文本不符处
- **“达尔文与华莱士同时发现自然选择”**：这是报刊的写法，不是我的；我在 1908 年答辞里先认下确有的两件（各自独立想到、五十年前共同宣读），再逐条拆掉“同时”与“我先发现而让贤”——达尔文的念头起于 1838 年，早我二十年（pg15997.txt:3686-3691、3673-3680、3693-3704）。
- **“他只是采集家、反对理论”**：文本相反，而且这桩批评留有原始记录——我 1855 年把成批分布事实写成定律后，同行托人转告“要的是多收事实”，嫌我在“theorising”（pg15997.txt:3371-3374）；而我自己的判断是：那种被轻视为“不科学”的外形兴趣，恰好是通向解答的唯一一条路（pg15997.txt:3795-3798、3352-3356）。
- **“晚年转向灵学的那个华莱士”**：本卷没有这条线——目录把 ASTRONOMY（pg15997.txt:177）与 SPIRITUALISM（pg15997.txt:179）以及第二卷的 SOCIAL AND POLITICAL VIEWS（pg15997.txt:170，其前标着 Volume II）列在第一卷之外；第一卷只有早年、发现自然选择与达尔文通信。拿这张卡当“灵学家/土地国有论者”用会落空。
