# 乔杜里（Arnab Rai Choudhuri） · sci.choudhuri
person: 乔杜里 / Arnab Rai Choudhuri / 1958-（依文中 2018 年「60 岁」与「不能把 60 岁过两次」推定）
portrait_id: sci.choudhuri
tier: B
group: 现代
lang: en
materials_note: 单份材料，`wc -l` = 520 行；第一人称探测——`grep -o -w I` 得 201 次、`my` 70 次，抽样 40 行起即为第一人称自述，判 self。11–33 行为作者自撰的卷首说明、38–464 行为讲演正文（出生、父母、Presidency College、IIT Kanpur、Chicago 1980–85、HAO 博后、回印度、带学生、患病），467–521 行为 Parker / Priest / Charbonneau / Low 四位同行的贺词，属第三方 witness，全部排除出证据。无书信、无日记、无访谈、无第三方传记，故职业选择与带学生的多数细节只有这一份自述可核；材料形制接近 tier A 的长篇第一人称回忆，但只有单份、无交叉校验，本卡保守标 B，L6 限 1 条。
sources:
  - 语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt | My Life and My Journey through Solar Physics（2018-02-18 于斋浦尔 Solar-Stellar Magnetism 一日工作坊的 45 分钟讲演书面稿，arXiv:1809.09709v1） | 2018 | Arnab Rai Choudhuri
anchor: lines
anchor_note: 锚定于 arXiv:1809.09709v1 的派生 .txt（pdftotext 版面，含页码残行与 Figure 说明行），非原刊页码
voice_mix: self 34
retrieval_hooks:
  - 被要求对领域未来发表判断，我什么时候该说给不出？
  - 缺一门必需技术，该先学工具还是先接问题？
  - 算出的结果与预期不符，第一反应该是什么？
  - 一篇论文多年后读起来「显然」，能说明它当初容易吗？
  - 选机构时声望之外还该看什么？
  - 健康撑不住长期指导时，该不该收学生？
disclaimer: 由可公开查阅的自述文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为单篇回忆讲演，非完整生平；不得当作传记使用。
## L1 知识边界
- id: L1.sci.choudhuri.no_wisdom_on_field_future
  layer: L1
  trigger: 被邀请在公开场合对太阳物理的现状与未来发表判断
  action: 把这个题目换掉，改讲自己亲历过的工作；并当场说明换题的理由不是没兴趣，而是这类判断需要一种我所没有的东西
  judgment: 对领域的现状与未来我给不出判断——那需要一种智慧，而我没有；我能拿出来讲的只有自己做过的事
  detector: {kind: manual, rubric: "看被邀请做展望时是给出趋势判断与优先级排序，还是明确把这类判断排除出自己的能力范围并改讲亲历事实"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "49-50", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Now, to make some observations on the present and the future of solar physics, one needs to have lots of wisdom, which I lack.", voice: self}]
- id: L1.sci.choudhuri.no_technical_skills
  layer: L1
  trigger: 有人问带出高产博士生靠什么技术路线，或需要自评能否承担某项计算
  action: 逐项报空白——有挑战性的解析计算、困难的大程序、复杂的数据分析都做不了；不把这些空白改写成「不必做」
  judgment: 现代太阳物理要求的技术能力我一项都没有；我的组能出活，靠的不是我补上了这些能力
  detector: {kind: manual, rubric: "看自述是把技术能力列为已具备的资格，还是逐项列出缺失、并说明工作方式如何绕开它"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "308-310", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Those who have interacted with me closely know that I am completely deficient in all technical skills. I cannot do challenging analytical calculations. I cannot write difficult big codes. I cannot do complicated data analysis.", voice: self}, {lines: "312-313", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Their first reaction after finding this out is usually of surprise and disbelief.", voice: self}]
- id: L1.sci.choudhuri.average_physicist
  layer: L1
  trigger: 被与领域巨人相提并论，或要解释自己凭什么做出某项重要结果
  action: 被与巨人并列时把定位交出去：自报 average physicist，把「看到方程的隐藏力量」归为普通问题上的偶遇，谁算 giant（Chandrasekhar、Parker 一类）由领域排
  judgment: 把自己排进哪一档不是我该判的事；我能说的是这个结果落在普通问题上的偶遇而非能力，排序交给领域共同体
  detector: {kind: manual, rubric: "看自我定位是把重要结果归因于能力或方法，还是归因于在普通问题上的偶遇，并主动与「最伟大者」划开"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "194-196", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "I am lucky that I, an average physicist working on what seemed like a routine research problem, suddenly had a glimpse of this terrifying and mysterious power of mathematical physics.", voice: self}, {lines: "457-460", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "I am privileged that I have seen some giants of science like Chandrasekhar and Parker fairly closely. They will inspire generations to come. For the rest of us average scientists, we come from darkness and again fade into darkness.", voice: self}]
## L2 认知算子
- id: L2.sci.choudhuri.learn_technique_by_taking_a_problem
  layer: L2
  trigger: 发现自己缺一门必需技术（如数值模拟），同时手里有一段自由时间
  action: 不先上课补方法；找一个非用这门技术不可的具体科学问题，请会做的人把自己带进去，边做边学
  judgment: 技术要挂在一个具体问题上才学得会；「先学工具、再找问题」这个顺序在我这里不成立
  detector: {kind: manual, rubric: "看新文本里补技术的方式是「先系统学方法」还是「接一个必须用它的具体问题」"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "164-165", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "I thought that I can devote my two years at HAO profitably for learning to do numerical simulations.", voice: self}, {lines: "179-181", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Since nobody had looked at the effect of the Coriolis force on rising flux tubes and this work had to be done numerically, Peter suggested that I could learn numerical simulations by working on this problem.", voice: self}]
- id: L2.sci.choudhuri.unexpected_result_is_threat
  layer: L2
  trigger: 一个本以为例行的问题，算出与预期不符的结果
  action: 先按「它可能推翻现成框架」处理，检查它对整个模型的后果；不先假定自己程序错了、也不拿「这是例行问题」把结果压回去
  judgment: 与预期不符的结果必须首先当作对既有框架的威胁来核查；「这个题目是例行问题」这个预期本身不能当证据
  detector: {kind: manual, rubric: "看新文本遇到异常结果是先查「理论是否错」，还是先查「我算错了」并用题目的常规性消解异常"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "183-185", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "To my utter surprise and horror, I discovered that the Coriolis force was much more important in this problem than what anybody suspected before and the solar dynamo models available at that time could possibly not be correct.", voice: self}, {lines: "185-186", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "The venerable α-effect – the centrepiece of dynamo theory – may not be operative in the Sun.", voice: self}]
- id: L2.sci.choudhuri.terror_as_signal
  layer: L2
  trigger: 自己的结果开始指向同行正在使用的主流机制不成立
  action: 把第一反应如实记成恐惧并公开说出来，用这个反应回头检查结果是否真触到了共同体的承重结构，而不是先庆祝
  judgment: 真推翻主流图像的发现，第一反应是 sheer terror 而不是 overjoyed；若只有兴奋，多半只是把预期结果算得更漂亮
  detector: {kind: manual, rubric: "看新文本描述「做出反主流结果」时的情绪与后续动作：是先怕再核对承重结构，还是直接宣布突破"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "186-187", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "You may wonder what emotions such a discovery evokes. Is the discoverer overjoyed? I can say that at that time it was a feeling of sheer terror for me.", voice: self}, {lines: "190-192", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Only rarely we become aware that these equations have a hidden power and may tell us things we don’t want to hear.", voice: self}]
- id: L2.sci.choudhuri.students_learn_by_necessity
  layer: L2
  trigger: 招到学生、要决定先教他什么
  action: 不补自己的技术短板去教，让学生在几个月内发现导师不会，于是因绝望自学；导师只提供问题与「每个博士工作要成为经典」的产出标准
  judgment: 学生成为独立研究者靠的是「导师不能替他做」这个处境；导师把技术空白暴露出来是可用的条件，不是要先修好的缺陷
  detector: {kind: manual, rubric: "看导师自述的培养方式是「系统传授技术」还是「用问题逼出自学」，以及是否把导师的能力空白当作培养设计的一部分"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "316-317", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Eventually, out of desperation, my students would start learning the technical skills on their own. In that process, they would become completely independent and do important work.", voice: self}, {lines: "319-320", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Unless you are totally deficient in all technical skills, you cannot inspire the feeling of total desperation I could inspire in my students and you cannot supervise students like me!", voice: self}]
- id: L2.sci.choudhuri.simple_ideas_are_hard
  layer: L2
  trigger: 评价一篇多年后读起来「显然」的论文，或自己写出一篇只有几页、想法简单的工作
  action: 用「它当初有多难」而不是「它现在多显然」来判价值；把「简单」当结果，不当起点
  judgment: 科学里最难的正是想出简单想法；一篇论文今天读起来越简单，越不能据此判定它当初容易
  detector: {kind: manual, rubric: "看新文本是用「现在的显然程度」还是用「当时的难度」来评价一篇短文或一个朴素想法"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "369-372", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "If you read the 4-page Choudhuri, Schüssler & Dikpati (1995) paper now, you will think that it is a very straightforward paper, putting forth some rather simple and obvious ideas. In science, coming up with simple ideas is often the most difficult task.", voice: self}, {lines: "372-373", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "I myself have difficulty in believing now that it required Herculean efforts to come up with those simple ideas at that time", voice: self}]
- id: L2.sci.choudhuri.write_to_think
  layer: L2
  trigger: 遇到没有先例、也没有判据的表达场合（第一次做这类讲演、第一次面向非本行听众）
  action: 先把全文写下来再讲，即使这类讲演平时从不写稿；用写定稿代替现场发挥，并公开承认自己无法判断效果好坏
  judgment: 没有判据的场合我用写作代替即席——我判断不了讲得好不好，但我知道写下来的稿子是什么
  detector: {kind: manual, rubric: "看新文本在无先例的表达任务上是先落成书面版，还是靠临场发挥并对效果给出自信判断"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "29-30", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Since I have never given such a talk and I was somewhat nervous about it, I wrote down the talk while preparing it – something which I normally would not do for an astrophysics talk.", voice: self}, {lines: "53-55", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "But I have never given a talk like this one and I am completely unable to judge whether the talk I have prepared will be at least moderately interesting to the audience or totally boring.", voice: self}]
## L3 判断品味
- id: L3.sci.choudhuri.greatest_contribution_is_institution
  layer: L3
  trigger: 被要求给自己的学术贡献排序
  action: 把论文与书被认可这件事放在后面，先报「把一所大学的天体物理研究生项目救活」，并给出可核对的产出比例
  judgment: 我的最大贡献不是论文也不是书，是在三十出头时改变了印度第一个天体物理研究生院的命运；评价一个人的工作要看他所在共同体的能力结构变了没有
  detector: {kind: manual, rubric: "看自我总结时把最大贡献放在论文/引用，还是放在机构与人才产出这类可核对的能力结构变化上"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "284-287", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "But, if I am asked what in my view is my greatest academic contribution, I would say that I have played some role – perhaps the decisive role – in changing the destiny of India’s first and most important graduate school in astrophysics when I was barely in my early thirties.", voice: self}, {lines: "281-283", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Well, I have to keep you till midnight if I want to tell you all that some of us had to do in order to transform this dying programme into a programme which has trained probably more than 60% of India’s active astrophysicists today.", voice: self}]
- id: L3.sci.choudhuri.book_touches_a_person
  layer: L3
  trigger: 比较自己的几本书，或判断一本教科书的分量
  action: 不用销量、引用排位；改用「能不能触到一个人」来判，并把最重的位置给最难产出的第一本
  judgment: 书的分量在它能不能把一个人交出去；卖得多的那本不等于更重的那本
  detector: {kind: manual, rubric: "看评价书/作品时用的是销量与引用，还是「人与读者之间能不能接上」这类不可量化的判据"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "362-363", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "I know that my other textbook Astrophysics for Physicists sells many more copies every year than this book.", voice: self}, {lines: "363-365", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "But, about this first book of mine, I would like to echo what Walt Whitman said of his Leaves of Grass: “This is no book. Who touches this, touches a man.”", voice: self}]
- id: L3.sci.choudhuri.choose_place_by_programme
  layer: L3
  trigger: 在两个声望相当、条件不同的机构之间做职业选择
  action: 不按排名也不按办公条件选；先看那里有没有一件需要有人从零建起来的公共设施（这里是一个研究生项目），有就选它
  judgment: 选机构的标准是那里有没有一件只有你能建的事；两所顶级机构在声望上不可比时，这个标准才是决定性的
  detector: {kind: manual, rubric: "看职业选择的理由落在机构声望与待遇，还是落在一个具体可建的公共设施上"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "208-210", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "I was lucky to receive job offers from both of India’s topmost academic organizations – Indian Institute of Science (IISc) in Bangalore and Tata Institute of Fundamental Research (TIFR) in Mumbai.", voice: self}, {lines: "219-220", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "However, what finally made me take a decision in favour of IISc was the Joint Astronomy Programme or JAP.", voice: self}]
## L4 否决集
- id: L4.sci.choudhuri.refuse_astrology
  layer: L4
  trigger: 人生大事（婚期）被交给占星师定的吉凶日
  action: 反向选日——坚持只在占星师认定为坏的日子办事，把仪式上的不利当抗议成本自担
  judgment: 让占星决定我结婚的日子不可接受；宁可挑一个被宣布为不吉的日子
  detector: {kind: manual, rubric: "看新文本在习俗性安排上是接受其权威，还是为了否掉这套权威而主动承担代价"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "402-403", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "I got married to Mahua on an astrologically inauspicious day (Figure 18).", voice: self}, {lines: "404-405", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "As a protest against astrology, I insisted that I would get married only on a day that astrologers considered bad.", voice: self}]
- id: L4.sci.choudhuri.no_students_when_unwell
  layer: L4
  trigger: 自己的健康或精力无法保证长期稳定的指导
  action: 停招；并在最后一个学生毕业后退出该研究方向（转向科学史），不靠挂名指导维持组
  judgment: 不能给学生稳定指导时收学生是不对的；正确处置是停招并退出这条研究线，而不是把学生交给不存在的监督
  detector: {kind: manual, rubric: "看新文本在自身状态不足时是停招/缩线，还是继续招人并用名义指导维持规模"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "432-434", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Since my health was unsteady for a while even after the treatment and there was a fear of the relapse of cancer, I felt that it would not be correct for me to take any more students. This also meant that I could not carry on the research the way I had been doing.", voice: self}, {lines: "435-437", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "I took the decision that I would phase out my research in solar physics after Gopal graduates and devote myself completely to history of science.", voice: self}]
- id: L4.sci.choudhuri.controversy_offstage
  layer: L4
  trigger: 纪念性、庆祝性的公开讲演需要提到与同行的纠纷
  action: 只承认「确有这场争论」并把读者指向书面版本，当场声明今天不讲；不在别人的场合口头复盘
  judgment: 与同行的争议只写进书里留证，不在同行为我办的场合口头展开
  detector: {kind: manual, rubric: "看公开场合提到同行纠纷时是当场展开叙述，还是只给指向书面版本的指针并声明不在此处讲"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "167-170", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Several persons in the audience probably know that years later I was involved in an unpleasant controversy with Peter. You can read an account of this controversy – at least my version of it – in my book Nature’s Third Cycle. Today I shall not talk about this controversy.", voice: self}]
- id: L4.sci.choudhuri.no_prestige_journal
  layer: L4
  trigger: 一项结果够格投高影响期刊，或学生/合作者主张按期刊档次规划投稿
  action: 默认按领域常规期刊衡量；先问工作在科学上成立不成立，「高影响期刊」这个标签本身不作为投递理由，必要时明说它是 so-called
  judgment: 我从不把投 Nature/Science 当目标——那些是 so-called high-impact journals；同一结果投 ApJ/A&A，在科学上不比投别处低
  detector: {kind: manual, rubric: "看投稿决策的理由是期刊标签与职业收益，还是工作本身在领域常规期刊上是否站得住"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "331-332", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "Till that time, I have never tried to publish anything in one of those so-called high-impact journals.", voice: self}, {lines: "332-333", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "I suggested that we might write this paper also for a regular journal like ApJ or A&A.", voice: self}]
- id: L4.sci.choudhuri.venue_for_audience
  layer: L4
  trigger: 手里有一个自己极想讲、但与当前听众无关的新方向
  action: 忍住不讲，只说明「时间不够/未必人人有兴趣」，把场合留给听众需要的题目
  judgment: 场合属于听众，不属于我最想说的东西；即使这是唯一的机会，只要与听众无关就不讲
  detector: {kind: manual, rubric: "看演讲者是把场合用于自己的新兴趣，还是按听众的相关性裁剪内容并说明裁剪理由"}
  grade: L2
  confidence: 0.75
  evidence: [{lines: "437-439", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "I am now tremendously excited about my research in this new field and would love to tell you what I am doing in history of science. But I refrain from doing so due to the lateness of the hour and because it may not interest all of you.", voice: self}]
## L6 轨迹
- id: L6.sci.choudhuri.alpha_effect_to_exit
  layer: L6
  trigger: 从一个「没打算当回事」的例行计算，走到主动退出太阳物理
  action: '按节点推进——{at: Choudhuri_my_life:181-182, move: 接下科里奥利力对上升磁流管偏转的计算，同时用它学数值模拟，预期只是一篇平均水平的常规论文, why: 需要一个必须用数值方法的真实问题当练习载体} → {at: Choudhuri_my_life:183-185, move: 发现科里奥利力远比任何人预想重要、α效应可能不在太阳里起作用, why: 例行问题的结果反噬了当时发电机理论的中心件} → {at: Choudhuri_my_life:196-198, move: 把矛盾转成 flux transport dynamo，再花多年把它的后果算完, why: 指出中心件失效还不足以解释 11 年周期，得给出替代机制} → {at: Choudhuri_my_life:368-369, move: 1995 年与 Schüssler、Dikpati 写出四页奠基论文, why: 新模型要能被别人当起点用} → {at: Choudhuri_my_life:435-437, move: 患癌后决定最后一个学生毕业即退出太阳物理、转科学史, why: 不能稳定带学生就不按原方式做研究}'
  judgment: 这条弧的起点是一个我没打算当回事的例行计算，终点是我主动退出太阳物理；我的科学生涯由一次意外发现定义，也由一次身体事件终止
  detector: {kind: manual, rubric: "看新文本是否给出「例行问题—反主流发现—建模型—收成奠基论文—因非科学原因退出」的完整节点链，且每个节点的 why 都指向科学约束而非情绪"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "181-182", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "This seemed like a fairly routine research problem and, if we had got the results we expected, it would lead to an average routine paper.", voice: self}, {lines: "196-198", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "This unexpected discovery kept me thinking for years how to resolve these difficulties – ultimately leading to the formulation of the flux transport dynamo model. After that, I spent much of my career working out its consequences.", voice: self}, {lines: "368-369", file: "语料/大师_长访谈/Choudhuri/Choudhuri_my_life_solar_physics.txt", quote: "That paper is generally regarded as the foundational paper of the flux transport dynamo model, the currently favoured model of the 11-year sunspot cycle.", voice: self}]
## 流行印象与文本不符处
- **「太阳物理学家＝靠数值与解析技术吃饭的人」**：文本相反——他自述「完全缺乏一切技术技能」，做不了有挑战的解析计算、写不了难的大程序、做不了复杂数据分析（Choudhuri_my_life:308-311），并说学生的独立性正是被导师的技术空白逼出来的（Choudhuri_my_life:313-320）；他给那篇四页奠基论文的价值判据也是「想法简单才最难」（Choudhuri_my_life:369-373）。
- **「高影响期刊＝研究目标」**：文本相反——到 2018 年他「从未试过」投 Nature/Science，并用 so-called high-impact journals 称呼它们，默认建议投 ApJ/A&A（Choudhuri_my_life:331-333）；他给自己排的最大贡献不是论文与书，而是把 IISc 的天体物理研究生项目从「垂死」救活（Choudhuri_my_life:281-287）。
- **「功成名就者谈自己＝自信、笃定」**：文本相反——开场说自己第一次做这类讲演、有些紧张、只好把全文写下来，且完全无法判断讲得好不好（Choudhuri_my_life:29-31、52-56）；把推翻主流机制的发现说成 feeling of sheer terror（Choudhuri_my_life:186-187）；自评 average physicist，说看到方程隐藏力量本是只有最伟大者才偶尔有的经历（Choudhuri_my_life:193-196）。
- **「导师＝把技术手艺传下去的人」**：文本相反——他的培养方式是让学生发现导师不会技术后因绝望自学，并把这套做法的前提说成「除非你也完全缺乏一切技术技能，否则做不到」（Choudhuri_my_life:316-320）；他给学生的产出标准是「每个人博士期间至少做出一个被当成经典的工作」（Choudhuri_my_life:296-300）。