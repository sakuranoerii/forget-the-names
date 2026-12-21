# 罗特布拉特（Joseph Rotblat） · sci.rotblat
person: 罗特布拉特 / Joseph Rotblat / 1908-2005（生卒据公开资料；本卡文本内未出现生卒年，文本只给出 1944 年 1 月抵达 Los Alamos 与 1944 年 10 月决定离开两个时点）
portrait_id: sci.rotblat
tier: B
lang: en
group: sci
materials_note: 只有一份材料：AHF《Voices of the Manhattan Project》里 Martin Sherwin 对 Rotblat 做的口述史访谈（joseph-rotblats-interview.txt，423 行 / 42,216 字节；账本《采集账本》第 7 列记第一人称密度 8.33‰，`grep -o -w I` 实测 350 个，与账本一致，是全套 87 份材料里最高的一档）。逐份判身份：抽样读首 40 行与 40-77、124-157、182-247、276-277、300-403 各段，全部是本人第一人称回答，开头说明受访者是 Joseph Rotblat 教授，地点为他在伦敦的办公室，之后即问答体，无第三人称官方小传段落，故判 self；访谈者 Sherwin 的提问、追问与串场一律不计入证据（那些不是本人声音），转录里的 [inaudible] 与拼写错误照抄不改。按《采集规范》的体量分档（4–10 万字节）记 tier B：它是一次 Q&A 访谈，主题集中在 Oppenheimer 与「1944 年 10 月为什么离开」这一条线，不是生活叙事自传。缺口：全部材料只覆盖 1939-1945 一条线，无书信、无日记、无论著；1945 年之后的整段生涯（Pugwash、Russell-Einstein 宣言、1995 年诺贝尔和平奖）在本卡零材料，不得引用；青年期与家庭只有 177-190 行一段（入籍与回波兰的打算），1945-2005 的六十年空白，故 L1-L4 只能从「我怎么判断、我为什么这么干」的句子里抽，条目偏薄且全部缺少他关于战后选择的第一手陈述。换名检验：「把推断标成推断」换成任何严谨的口述史受访者都成立；属于他的是用物料与工时账否掉敌方能力主张、被指控时驳时间地点而非动机、以「唯一理由被证伪就停工」判项目、对战时扣发与不开放发表坚持到底。
sources:
  - 语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt | Joseph Rotblat's Interview（Martin Sherwin 主持，London；Voices of the Manhattan Project，Atomic Heritage Foundation & Los Alamos Historical Society 存档） | 年份未标注（正文提及 1980 年 Oppenheimer 电视剧，故不早于 1980；不写具体年份） | Joseph Rotblat（受访）／Martin Sherwin（访谈者）
anchor: lines
anchor_note: 锚定于 AHF 网页正文抽取出的派生 .txt，非原刊页码；原文按发言段折行（同一段话跨多行），quote 已把行内换行压成单空格、连续空格压一，其余字符（含 [inaudible]、[It was] 一类编者插入、原文拼写）照抄。
voice_mix: self 46
retrieval_hooks: ["一个人参与某件事的唯一理由被证伪后，该不该立刻停工、按什么程序停？", "怎样用物料与工时账否掉一个敌方能力主张（而不是用传闻与意图）？", "被指控时该驳动机还是驳时间地点？", "上级替自己办了一个自己没申请的身份，该不该接受？", "私人晚宴上听到的话能不能转述、上报、写进回忆？", "向谁负责：正式任命链，还是全场最有权势的那个人？"]
disclaimer: 由公开口述史访谈抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为单次公开访谈的转录稿，非完整生平；不得当作传记使用。引文只取本人回答，访谈者 Sherwin 的提问与串场未计入证据。
## L1 知识边界
- id: L1.sci.rotblat.inference_marked_as_inference
  layer: L1
  trigger: 被问到两个人之间的私人关系或影响——Oppenheimer 与 Teller 相处如何、Oppenheimer 的社会后果观念是否来自 Bohr
  action: 先把手上的东西分档报出：直接在场听到的（Teller 在协调委员会上没拿出任何进展）、间接听来的（Ulam 转述）、以及推断；推断处明说「我不是直接知道」，随后停下，不再补一段人物侧写
  judgment: 关于那两个人的关系，我只有 Ulam 转来的间接话，而且那些话不会在我面前说出口；推断可以说成推断，但不能说成我知道
  detector: {kind: manual, rubric: "看新文本进入自己不在场的两人关系或他人动机时，是先标出「间接/推断」并给出停止的位置，还是照样给出一段完整侧写"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "73", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "755cb7a6ac0be8bb994c92ebc8f4f2e446fe70489f2a4c67ccdd8f3f6b63b0dd", voice: self}, {lines: "156", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "490b64243fa73f59cec2549692fab058a619f5514ebb8217d3ffb50458ceee55", voice: self}, {lines: "157", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "2905d53159cf3b70efa528e83bce372556aeeefe6add304c4c970532202c419e", voice: self}]
- id: L1.sci.rotblat.no_motive_without_certainty
  layer: L1
  trigger: 评价一个自己不喜欢其举止的人（Kitty Oppenheimer），而访谈者要的是一段人物判断
  action: 把「她给我的印象」当场标成可能错的印象，把动机留空——明说除非确知，不愿把动机归给别人；最后以「我从来没有真正认识她」收尾
  judgment: 一个人的举止能给我坏印象，但推不出她的动机；印象可以报，动机必须等到确知才能报
  detector: {kind: manual, rubric: "看新文本谈一个自己不喜欢的人时，是否把「印象」与「动机判断」分开，还是用举止直接给出动机"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "198", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "d18238ae1fbd19f0c34b4c65e889e684a777b4c883378ac7d8580778e4c09ba2", voice: self}, {lines: "203", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "508690b2b354c1ee92ed8a765a3d5828079154fbdc9a1359106fddb587ece0e9", voice: self}]
- id: L1.sci.rotblat.date_anchored_on_decision
  layer: L1
  trigger: 访谈者反复追问「1944 年 10 月」这个日期是否确实，并拿出 Alsos 行动时序作为相反旁证
  action: 不撤回日期，也不改用「记不清了」回避；把确信的来源说出来——那是他下决心离开的那次谈话，日期与决定互为锚；说完不再改动
  judgment: 我对这个日期的确信来自它是我的决定发生的时刻，不来自对情报年份的记忆——那一年的年份我当场就说了「大概是前一年，但我不确定」；被追问时我给的是这条锚，不是再重复一遍「我记得」
  detector: {kind: manual, rubric: "看新回忆文本在被质疑某个日期时，是给出一条可核对的锚（事件因果位置、物证），还是只加强语气或撤回"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "348", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "032450febecdca0e7b9b27a390462a3b2761e8d4fbef5438f9fb169d3aeced95", voice: self}, {lines: "382", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "71527fafee9c47fd3c2b316bf419be689379a2726524b71894c9a1241e752cbb", voice: self}, {lines: "352", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "771698c1953d72b96a4a81636b53d6676608ab19d9b0db29c981250aafc6ed69", voice: self}]
## L2 认知算子
- id: L2.sci.rotblat.explicit_rationale_before_acting
  layer: L2
  trigger: 一件自己认为该做、但不该由自己做的事（参与造原子弹）
  action: 不动手，先花几个月把「我为什么可以做」写成一条可以自己复述的理由（威慑论）；写完仍不服自己，就把「没有被说服」记为未解决状态，而不是当作已通过
  judgment: 动手前必须有一条能对自己复述的理由；理由写出来之后没有说服我，它就是不合格，不能拿它当许可
  detector: {kind: manual, rubric: "看新文本判断一件有争议的事能不能做时，是先写出一条可自检的理由并报出它是否说服了自己，还是直接用「必要性」「大势」带过"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "243", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "dfc5a5023daaa82464e3d6a7fa292f2800c6f4a1ec6f5e377b7db2881b1b5a29", voice: self}, {lines: "247", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "f8f4d526ba50d5cb1f3d9749f1f1850a92f557ecbe9055a3e5a5f0478c2a479d", voice: self}]
- id: L2.sci.rotblat.feasibility_by_effort_account
  layer: L2
  trigger: 要判断敌方（德国）能不能造出原子弹，或能不能用放射性物质毒化伦敦
  action: 不看意图、不看传闻，改算物料与工时的账：把对方需要的东西与自己这一侧实际耗掉的人力、技术资源、钱对照，得出「在战争条件下不可能」
  judgment: 一个敌方能力主张如果要求的投入超过我们已知的规模，就判为不可行；判据是我们自己花了多少，不是他们想不想
  detector: {kind: manual, rubric: "看新判断敌手能力的方式，是算物料与工时账，还是用意图、决心、传闻做推断"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "208", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "6b706940c006dd3ba4837910205729db9cc3369b4eb71c2903ac90cbe6f3bb48", voice: self}, {lines: "377", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "5771f46805a6182f10f6e0490e3693068c82e61f3af0a81eb610f376b74f0478", voice: self}]
- id: L2.sci.rotblat.responsibility_by_initiative
  layer: L2
  trigger: 追查这件事该由谁背、以及自己在这件事里的位置
  action: 用「谁先提出并开工」来分派责任，而不是用「谁被招进来执行」；据此把自己算到最前一档，并给自己加一条特殊责任
  judgment: 责任按发起算，不按执行算；我先提出、我先开工，所以这一条我要背得比被招募进来的人多
  detector: {kind: manual, rubric: "看新文本分配责任时，是按发起与决策位置，还是按执行位置与职级"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "242", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "2fc343bb8a0f361a4284330ea0dc75384e538539a0fd1c815faef6ed7b195656", voice: self}, {lines: "300", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "714e2fa1e400a034449ad667087e481ffff4a96a5f13a99005d77bb2b5febb0c", voice: self}]
- id: L2.sci.rotblat.falsify_accusation_by_dates
  layer: L2
  trigger: 情报机构建了一份针对自己的档案——说他借道英国把秘密交给俄国人，并写明联络人、会面日期与地点
  action: 不辩论动机、不申诉忠诚，直接对时间地点：用日记与旁人的证词证明那些日子他不可能在那些地方，让整份档案自我作废
  judgment: 一份指控只要它的时间地点能被独立记录否掉，整份档案就作废；驳动机没有用，驳时间地点有用
  detector: {kind: manual, rubric: "看新文本反驳一项指控时，是先攻事实链里的可核对项（时间、地点、记录），还是去攻指控者的动机"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "394", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "40b133ab8b8f501a0271c64240ee22d9b87784e23df7a91d9872cc7eeefee5de", voice: self}, {lines: "407", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "3826b54697a26a90066fb5e3b935d82c135434e2a33aca7198089aad6d766916", voice: self}]
- id: L2.sci.rotblat.make_movements_auditable
  layer: L2
  trigger: 自己的行为容易被误读——战时在 Santa Fe 与一位处境困难的年轻女子来往，而情报人员在监听、跟踪
  action: 每次去见那个人之前都先告诉自己的上级，把可能被误读的行程提前变成可核查的记录，而不是事后解释
  judgment: 当我的行为可能被误读时，先让它可核查；但报备过不等于清白——我以为报备就够了，后来才发现那些说法照样会流出来
  detector: {kind: manual, rubric: "看新文本处理「可能被误读的行为」时，是先建可核查记录（报备、留痕），还是只准备事后辩解"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "402", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "0b6d561c456202cacdfe675510be25720406db3e4aa11c21c6d5eea7bcaf0047", voice: self}, {lines: "402", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "f387d46ac54ef24970b0dd01f4c7e13cad4196c867c9685eb7c85271898acd04", voice: self}, {lines: "403", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "1b58379233860973acdfbfbd5d827132f30a675254b52a435ca15db6f54f4750", voice: self}]
- id: L2.sci.rotblat.technical_check_vs_moral_choice
  layer: L2
  trigger: 手上有一个会改变自己一生的粗估算（1939 年 8 月：裂变放出中子意味着炸弹可能），要找人核
  action: 带着粗糙计算去找自己的老师，请他挑计算里的错；当老师拒绝替他决定时，记下「这必须由自己的良心决定」，并承认事后才看出不该拿这个问题去压别人
  judgment: 技术判断可以交出去请人挑错，道德判断交不出去；我去问的是「这个计算对不对」，他自己做不做是另一件事
  detector: {kind: manual, rubric: "看新文本求助时，是把技术核对外包给能挑错的人、把决定留给自己，还是把决定也一并交给权威"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "276", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "f6f2b890c8d5554764c6ef74ff1a5036567f4d9e7a676d472e4fc89f9a7ebab0", voice: self}, {lines: "277", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "ecc7c594c42deca3b3ec60ee05d8d21ba3e734305e363bd79ec8da421d584ed5", voice: self}]
## L3 判断品味
- id: L3.sci.rotblat.summary_is_the_leadership_test
  layer: L3
  trigger: 评价一个大型研究机构负责人（Oppenheimer）的能力
  action: 不看他的原创贡献，看他把别人的案子重述成什么样：是否比提案人讲得更清楚、是否让外行也听懂；并把「在场的人等他的总结才明白发生了什么」当作他的价值证据
  judgment: 大机构负责人的核心能力是总结——把别人说不清的东西说清；这一条可以独立于他的物理工作被评价
  detector: {kind: manual, rubric: "看新文本评价机构负责人时，判据落在「能不能把别人的东西重述得更清楚」，还是落在学术声望与行政级别"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "57", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "a76ea6dc2d69f7380feb3bb9a30b658cb95265449d1b6fb09d8208e2e3f39b25", voice: self}, {lines: "124", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "bc5c254875fe1dedbf08e4904e7f6d702d3220c2d5fbeac02b8d09a5032c23d1", voice: self}, {lines: "140", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "c23d5581e59110f7d7347e4c2e3d6094b0ca98aa2d354227ed6312c248067338", voice: self}]
- id: L3.sci.rotblat.experiment_grasp_is_separate
  layer: L3
  trigger: 比较两位理论物理学家（Oppenheimer 与 Bohr）对实验问题的把握
  action: 把「理论声望」与「能不能跟实验对话」拆成两件独立的事，按后者给分；不因为 Bohr 的地位而收回「他完全跟不上实验」这句话
  judgment: 理论物理学家不必懂实验；能不能听懂一个实验问题是独立的一条能力，与理论声望无关
  detector: {kind: manual, rubric: "看新文本评价理论家时，是否把「理论地位」与「实验对话能力」分开打分，还是用一个声望维度统摄"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "68", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "9389281ade9b5e058a93e4ccfa2fe44485f31b94b327b3b90261b9fa9d478b3d", voice: self}, {lines: "69", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "26ec826d8cdfc96e13e7d71606121ce16c1483977ed798f7e1f53f84a2ada515", voice: self}]
- id: L3.sci.rotblat.social_responsibility_is_learned
  layer: L3
  trigger: 追溯「科学家的社会责任」这个观念是从哪里来的
  action: 不把它归于自己的道德直觉或抽象原则，指名两个具体的人与场景：老师 Wertenstein 在 1939 年 8 月的乡间别墅里只肯查计算、不肯给建议，并说自己不会去做；Bohr 在 Los Alamos 的晚间谈话
  judgment: 我的社会责任观念是从具体的人那里学来的，而且主要学自他们「拒绝替我决定」这件事，不是从原则推出来的
  detector: {kind: manual, rubric: "看新文本谈价值观来源时，是给具体的人与场景，还是给抽象原则或天赋良知"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "73", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "e042cf64c5162f584869eeeb4e393af6bedc55d4ba44d54e273cd4e32dee3dee", voice: self}, {lines: "77", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "8228b7fb117abab96a3f48df117dd5772c21649bdc5114ced9a58d6f8196fd2b", voice: self}, {lines: "277", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "c6e1e247786cfeb1cdf280170d53810eb4ea67c650f063502b1ff85fa41af386", voice: self}]
## L4 否决集
- id: L4.sci.rotblat.no_work_on_invalidated_premise
  layer: L4
  trigger: 支撑自己参与项目的唯一理由（怕德国先造出弹）被情报判定不成立
  action: 立即启动退出——向正式上级说明理由、按上级指示走情报口办放行；不因为战事未结、项目正紧、上级不高兴而延后，也不用「等我想清新理由」当借口
  judgment: 如果我的工作只有一条理由，那条理由一旦被证伪，我就不能再干；不必等到我找到一条新理由才停
  detector: {kind: manual, rubric: "看新文本里当事人的停工/退出判据，是绑定在「最初的理由是否仍成立」上，还是绑定在任务进度、同僚压力或沉没成本上"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "209", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "d382643d47bf8677b6471a988fc1c89446f49ea3c039c6320049bd40c0218138", voice: self}, {lines: "335", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "785c0c18492f1db45b11c4d049f43b8ae5f5b07aafb8841a6c88b230fb611f27", voice: self}, {lines: "382", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "35587becf96fc1fa7964c9c499b2760ea8808ad61e4c92203fcac3094e3fe3d8", voice: self}]
- id: L4.sci.rotblat.refuse_unrequested_citizenship
  layer: L4
  trigger: 上级为让他能随英国队去美国，替他办了英国入籍，而他从未申请过
  action: 拒绝，理由只有一条：战后要回波兰，不想改身份；因此被留在后面，直到 Groves 破例批准他以波兰公民身份参加
  judgment: 一个我没申请的身份，即使它给我方便，我也不接受；接受它等于替我原打算做的事作废
  detector: {kind: manual, rubric: "看新文本里当事人遇到「组织替他办的方便手续」时，是接受还是先问这手续是否与他自己的既定计划冲突"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "182", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "263d8b89f166025c9027e2ab38fdfbd004f31ff11772bddb1437280db9803ed3", voice: self}, {lines: "189", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "6518c7f6862d4c1589b94f806b2b120c14b51f35a9d755b0b48d65d84d2cbf72", voice: self}, {lines: "190", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "e003c0ce101fe0500eeaca7bc6f719c829f8cc49a58e8b42ae034ab65b5387ed", voice: self}]
- id: L4.sci.rotblat.private_room_stays_private
  layer: L4
  trigger: 在私人晚宴上听到一句足以改变项目性质的话（Groves：这个项目的目的之一是压住俄国人）
  action: 不传、不写、不上报，把它当作私人场合的话封住；最多只对一位最亲近的同事提过，且自己也不确定是否提过；等战后认为自由了才说
  judgment: 在私人场合听到的话不外传，即使它的内容决定我自己要不要继续干；我宁可自己背着，也不把它变成一条可以传播的消息
  detector: {kind: manual, rubric: "看新文本处理「私下听到的关键信息」时，是先划出可传播边界并说明理由，还是当作可自由转述的材料"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "214", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "b26fe3b8560ae6af6e33a36f46d1c9879f94b1056dc76ad0b93fcde0d1b447c4", voice: self}, {lines: "223", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "446eab5525c192950877b785e24b105009f7995f5e0bf197ac335356c81914ae", voice: self}, {lines: "232", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "58b23452c61831e0b7b00a6f5e9dab8deac05be8b63688b6a33538810c27bf52", voice: self}]
- id: L4.sci.rotblat.report_only_to_formal_chain
  layer: L4
  trigger: 要退出项目；访谈者与旁人都以为他必须去找 Oppenheimer 请示
  action: 只对正式上级（Chadwick）负责，向 Oppenheimer 仅做告别；放行手续按 Chadwick 的指示走情报口（De Silva），不走 Oppenheimer
  judgment: 我向谁负责由任命关系决定，不由谁是全场最重要的人决定；所以我不去向他请示，只去道别
  detector: {kind: manual, rubric: "看新文本里当事人的请示/报备路径，是按任命关系与实际权限链，还是按「谁是老大」"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "387", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "685cfe4e921156c4b3b038d31103f308db08d3a69cdda48a0417cb2e75a78f3f", voice: self}, {lines: "391", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "738fdc56a817856cb6fa8a73fd59a73f36a0c62df30dfac713007a3fda36b8c5", voice: self}, {lines: "392", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "a8ecd5f73e8d313866badfb9770b3942598c51974dc29814d4ecc15d5c9a2e3a", voice: self}]
- id: L4.sci.rotblat.no_single_cause_self_explanation
  layer: L4
  trigger: 被问「同一串事件下，为什么别人留下而你走了」
  action: 拒绝承认自己有一条可指名的独特原因，改用一个统计式回答：行为是许多小事累积的结果，一大群人里必然出现从一端到另一端的反应谱，总有人站在某一端
  judgment: 把一个人的行为归到某个决定性事件上是错的；我的离开没有单一原因可指，只有一条谱上的一点
  detector: {kind: manual, rubric: "看新文本解释自己的关键选择时，是给单一决定性原因与独特性叙事，还是给多因素＋分布式解释"}
  grade: L4
  confidence: 0.8
  evidence: [{lines: "241", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "86fb8ae6c5cc4bc22d0f979d32f8619424d325a580f222f5ebf1203105a2ddfe", voice: self}]
## L6 轨迹
- id: L6.sci.rotblat.reject_initiate_exit
  layer: L6
  trigger: 从「1939 年 3 月发现裂变放出中子、立刻想到炸弹可能」到「1944 年 10 月判定德国不会造弹、随即退出」的整条弧
  action: 按 nodes 的时间顺序复述这条线的 4 个转折，逐点给出本人当时的取舍理由，不写成一次顿悟
  nodes:
    - {at: 1939-08（访谈, move: '带粗略计算去波兰找老师 Wertenstein 核,并把自己的犹豫交给他判', why: '技术请人挑错,道德不外包'}
    - {at: 1939-09（访谈, move: '战争爆发后主动向 Chadwick 提出造弹计划,自认是英国最先启动这条工作的人', why: 只有「怕德国先造出弹」这一条理由成立才动手}
    - {at: 1944-03（访谈, move: 晚宴上听到 Groves 说项目目的之一是压住俄国人, why: '官方理由被最高执行者当场改写,此后不再能释怀'}
    - {at: 1944-10（访谈, move: 'Chadwick 告知情报显示德国并未造弹,随即决定离开并办理放行', why: '唯一理由被证伪,工作即失去许可}'''}
  judgment: 这条弧的终点不是「我觉悟了」，而是「我唯一的那条理由被证伪，于是我按自己的规则停工」
  detector: {kind: manual, rubric: "看新文本是否给出「理由成立→动手→理由被证伪→停工」的完整节点链，且每个节点的判据都是可核对的事实而非情绪"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "243", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "dbdaf0603a1b674fcf0dfacbb6d36e24a1ae79d30ab133661fe3614eaaaed470", voice: self}, {lines: "300", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "df9067543b4dcdecdfb64e85d8a1b90472fe54c6863eb4cdb953343581316388", voice: self}, {lines: "219", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "d1b91692e18f227409a9c5b48302cd78d9dbca7d6aed9d2bb524af4008ff7158", voice: self}, {lines: "382", file: "语料/大师_长访谈/Rotblat/joseph-rotblats-interview.txt", quote_sha256: "35587becf96fc1fa7964c9c499b2760ea8808ad61e4c92203fcac3094e3fe3d8", voice: self}]
  refs: [L4.sci.rotblat.no_work_on_invalidated_premise]
## 流行印象与文本不符处
- **「他是从头到尾的和平主义者，拒绝参与武器研究」**：文本相反——1939 年 9 月战争爆发后是他主动向 Chadwick 提出造弹计划，并自认是英国最先启动这条工作的人（joseph-rotblats-interview.txt:300）；参与的唯一理由是对德国的恐惧（:209、:244）；他一直在 Los Alamos 干到 1944 年 10 月才决定离开，离开是因为前提被证伪，不是因为造弹本身（:335、:382）。他不属于「一开始就拒做」，属于「有条件地做、条件消失就停」。
- **「他是因为 Bohr 唤醒良知而离开的」**：文本只支持一半——他自己说 Bohr「只是故事的一部分」，而且在 Bohr 之前就已因项目规模而不安（:207）；Bohr 的谈话与 Groves 那句话被并列为两个「加强因素」（:209、:233）；最终触发是 1944 年 10 月 Chadwick 带来的情报（:336、:382）。把离开归给一位圣人的感召，会抹掉他自己的判据。
- **「他把 Groves 那句话揭发出来，是曼哈顿计划内部的告密者」**：文本相反——他没有告诉任何人，理由是那是私人场合的话（:223），最多只对一位同事提过且自己也不确定（:232），直到战后觉得自由了才说（:232）；他长期不愿谈自己的经历，只在 Bulletin 编辑点名约稿并施压后才写（:321、:325-327）。
- **「他日后是 Pugwash 创始人与反核运动家，本卡应覆盖其战后轨迹」**：文本完全不覆盖——访谈在交代「官方给出的理由」与告别聚会后结束（:407-423），1945 年之后的六十年零材料；用战后身份解释他 1944 年的决定，是越过材料范围。
- **「他把 Oppenheimer 当天才来崇拜」**：文本更细——他自己给的分只落在「总结与重述能力」这一条可核对的能力上（:57、:124、:140），而「semi-god」这个说法他明确标为从两篇文章里读来的（:148），不是他的观察。