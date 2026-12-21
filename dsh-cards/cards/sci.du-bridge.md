# 杜布里奇（Lee Alvin DuBridge） · sci.du-bridge
person: 杜布里奇 / Lee Alvin DuBridge / 1901-1994
portrait_id: sci.du-bridge
tier: B
group: 现代
lang: en
materials_note: 两份同一采访者（Martin Sherwin）的 1983 年口述史，逐份判定如下。part-1（300 行，独立词 I 计数 164，账本第 7 列第一人称密度 5.09‰）：第 5–6 行记载 1983 年 3 月 30 日采访者在加州理工学院，准备去 Pasadena 的荣休校长 Lee DuBridge 家里访谈，此后全文为 DuBridge 与 Sherwin 问答交替、DuBridge 段为本人第一人称，判为 self、可用；第 1–3 行为网页题名与 source/license 头，第 300 行为 AIP 照片版权行，均属 record、未取。part-2（549 行，I 计数 168，密度 3.38‰）：同目录续访，开头即 DuBridge 第一人称段，判为 self、可用。两份均无第三人称小传（检索 was born、biograph、DuBridge was、He was born、professor at 全部 0 命中），故正文不存在 record 型材料。目录内另有同名 .html 原件，本卡锚定派生 .txt。材料是「围绕奥本海默与核政策的访谈」而非完整生平——家庭、中小学、Washington University 之前的经历基本空白，因此按 tier B 口径建卡：L1 只用本人对自己知识边界的自评，L6 只写一条；L2–L4 亦只取「我怎么工作／我怎么判断」型自述。材料本身含 1934 年安阿伯、Rochester 建加速器、Rad Lab 六年、1945 年洛斯阿拉莫斯之行等第一人称职业叙事，按 A 类材料标准亦可成立；本卡取更严的 B 类口径，不据此升级。
sources:
  - 语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-1.txt | Lee DuBridge’s Interview – Part 1（Martin Sherwin 访于 Caltech 校园与 Pasadena 寓所，1983-03-30） | 1983 | Atomic Heritage Foundation & Los Alamos Historical Society
  - 语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt | Lee DuBridge’s Interview – Part 2（同一采访者续访，日期材料内未标） | 1983 | Atomic Heritage Foundation & Los Alamos Historical Society
anchor: lines
anchor_note: 锚定于 AHF 网页正文抽取的派生 .txt，不是原刊页码；lines 为派生文本 1-based 行号（含两端），跨行引文的换行已压成单空格。L6 轨迹节点里的 at 以 part1／part2 加行号指代上述两份文件。
voice_mix: self 30
retrieval_hooks:
  - 关键技术路线还没打通，大工程该不该上马？
  - 委托研究边界模糊，第一步该做什么？
  - 超出我理解的新理论摆上桌，原来的结论怎么办？
  - 没有来源的具体数字，该怎么用？
  - 一份一致结论，怎么判断是不是成员自己的判断？
  - 我签过的报告被引用成更宽的结论，怎么处理？
disclaimer: 由公开可查的访谈文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。材料为 1983 年两次口述史的派生文本，只覆盖他当时愿意讲、采访者当时问到的片段（重心在奥本海默、GAC 与核政策），不是完整生平。材料中涉及奥本海默、Strauss、Teller 等人的叙述均为其单方回忆，不得当作对他人的事实判断。
## L1 知识边界
- id: L1.sci.du-bridge.metals_not_quantum_structure
  layer: L1
  trigger: 被要求评价一场关于量子力学与原子结构前沿的讲座，而讲者是这一方向的开创者之一
  action: 先声明这部分超出自己的把握，再报出自己真正的领域（量子统计、金属理论、光电效应实验），并说明自己只听了部分讲座
  judgment: 1934 年安阿伯那批讲座讨论的量子力学原子结构超出我的把握；我的本行是金属的量子统计与光电效应，不是原子结构
  detector: {kind: manual, rubric: "看新文本被问到跨领域内容时，是先划出自己的把握边界，还是把「在场听过」说成「懂这门学问」"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "43-43", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-1.txt", quote_sha256: "cd5c8c08274308ab68dc562287893406e5feb409d74ffb9c85b115da4b24efd8", voice: self}]
- id: L1.sci.du-bridge.no_fact_without_knowledge
  layer: L1
  trigger: 被问到一件自己没有第一手知识的具体事实（1934 年夏季学校的经费来源、氢弹能做到多小）
  action: 直接说「我不知道」「我答不了」，必要时重复一遍，再把能说的收窄到一句话（例如「不像裂变弹那么容易做小」），不给数字、不给猜测
  judgment: 这两处我确实没有知识——经费来源我说不出，氢弹的小型化下限我也说不出；能断言的只有它不像裂变弹那样容易做小
  detector: {kind: manual, rubric: "看新文本被追问事实细节时，是给一个听起来合理的答案，还是把「不知道」与「能说的那一句」分开"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "60-62", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-1.txt", quote_sha256: "8635b8f72d3e4fabb77f5478e2730acb4f93eac0fbc88697f0e94b30ab2fc5df", voice: self}, {lines: "453-455", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "c273db8724bd1166d60c835bae7d9f61820ef6dcdbfd94023ffd7aa8b21601fd", voice: self}]
## L2 认知算子
- id: L2.sci.du-bridge.crash_program_readiness_gate
  layer: L2
  trigger: 战时或政治压力要求立刻上一个大工程，而关键技术路线尚未打通
  action: 先核三件事——理论框架是否成立、关键截面与小实验是否做完、生产端是否可行；三件不齐就判「没准备好」，并写出理由而不是含糊反对
  judgment: 大工程只能等到下一个障碍是纯技术的、而不是理论上或原理上的障碍；在那之前上马，就是提前把所有人的希望点起来
  detector: {kind: manual, rubric: "看新文本评估大工程时，用的是「理论、小实验、生产」三件套，还是用紧迫性与决心"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "155-155", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "397c2a0da630161f1ce02577b28890e1ffaebf11befa929d78debd5a022149a6", voice: self}, {lines: "157-157", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "96350edfd387a96471347995cb28907e5546a1f9bdfca44d875760a0c565f13c", voice: self}]
- id: L2.sci.du-bridge.concrete_scenario_first
  layer: L2
  trigger: 接到一项边界模糊的委托研究（例如「研究战术战争」），没有对手设定、没有场景
  action: 先把它压成一段具体作战情境（假设俄国人入侵西德、我们怎么办、缺哪些装备），再按情境去要数据、跑基地、看演示
  judgment: 抽象研究只有落成具体情境加装备清单，才写得出能用的报告；缺了这一步，报告没有落点
  detector: {kind: manual, rubric: "看新文本处理抽象委托时，是先造一个可核对的具体情境，还是先写原则与结论"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "514-514", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "a5298c35b87792f146ff2641d35a02cce8313ee598423d0cc6aa0122f5a5cc37", voice: self}, {lines: "515-515", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "790dbe400c61cb3f44acc0f223d2ee1f43cf17f2da9a9ea45fbcff85bc791d69", voice: self}]
- id: L2.sci.du-bridge.go_look_then_advise
  layer: L2
  trigger: 另一个机构或实验场出了问题，要你给建议（派谁去、怎么解决）
  action: 亲自到场待几天，让人把正在做的事当着你的面走一遍；之后才给建议，不用电话与信件代替访问
  judgment: 技术建议必须建立在看过现场之上；电话上做不了什么
  detector: {kind: manual, rubric: "看新文本给远程建议时，有没有「到场看过」这一步，还是直接凭报告与通话下判断"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "226-226", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-1.txt", quote_sha256: "655609712ff10afd5636ca97b99af52ef8d2f6e2d72a915cb7ecc1e98770a4ff", voice: self}, {lines: "253-259", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-1.txt", quote_sha256: "2d39896b682bc8a61dedbcca4babcd3b79fac7c8c59a519c93ab966932f79adc", voice: self}]
- id: L2.sci.du-bridge.defer_then_revise
  layer: L2
  trigger: 一个关键新理论摆到桌上、超出自己的理解，而原结论已经发出去了
  action: 明说这部分超出我、点出谁真懂了并复述他们的判断；然后重估已发出的结论，写明「若早知道会不同」
  judgment: 超出我理解的机制不能由我评；一旦真懂的人确认它改变了图景，我原来的「尚未准备好」就不再成立
  detector: {kind: manual, rubric: "看新文本遇到超出自己理解的关键论证时，是沉默地沿用原结论，还是明确转交判断并重估结论"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "178-178", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "07eda976f177a57aa61f91e89a9459c70ece16af09d939d5d1234df9ac51a208", voice: self}, {lines: "196-196", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "cdc0e3fb12735535e9a3de8c04854f775ae96f18a8cee24d8d41e038c8e24a5b", voice: self}]
- id: L2.sci.du-bridge.unsourced_numbers_are_examples
  layer: L2
  trigger: 讨论中出现一个没有来源的具体数字（武器数量、目标数、产量）
  action: 当场问对方是否确定这个数，得到「只是举例」的回答后把它降级为例示；同时注意目标数会随产量目标来回调整
  judgment: 没有来源的武器数字只能当例子；把它当事实引用，就会把「目标跟着产量走」的循环误当成客观需求
  detector: {kind: manual, rubric: "看新文本引用数量时，有没有给出处与口径，还是把会上说过的数直接当事实"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "74-76", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "02dcd860f865a6d76f6ec9cd9f5bce56c3e21fa612b4fa00f3d2d3191cb30b4d", voice: self}, {lines: "80-80", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "135b2a69dc1ee15242ce45faaefc86bbd2920f6e887b04c200c7b8ba0b8905e7", voice: self}]
## L3 判断品味
- id: L3.sci.du-bridge.committee_independence_test
  layer: L3
  trigger: 需要判断一个委员会或评审会的推荐是否真是成员自己的判断，尤其当结论不利于强势方时
  action: 看主席有没有先亮意见、有没有逐个点名征询；若主席先不表态、每人各自说完再汇总，就把结论算作成员自己的，并据此驳回「被大人物操纵」的说法
  judgment: 一致结论的效力来自程序——主席不先表态、逐个征询、每人给出自己的理由；这样的一致不能归因于主席的影响力
  detector: {kind: manual, rubric: "看新文本评价委员会结论时，是查程序（谁先表态、是否逐个征询），还是直接归因于成员的个人影响力"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "222-222", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "0ad55a46c53c107b1296f177dfd16f24bffcb7ba705d0d456f49c2e8e12ff593", voice: self}, {lines: "242-242", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "2c19c3402e8bb9561edfaea39764e5bad99f5aa82c00848ba0981c2287ece551", voice: self}]
- id: L3.sci.du-bridge.hearing_needs_advance_notice
  layer: L3
  trigger: 评估一场针对知名人物的安全听证是否合格
  action: 查两条——当事人是否事先知道会出示什么材料、会被问什么；问题是否预设结论。任一不满足就判它不是听证，而是 star chamber
  judgment: 事先不告知材料与问题、再用诱导性问题逐人盘问的程序是 star chamber，它的结论没有程序正当性
  detector: {kind: manual, rubric: "看新文本评价审查程序时，用的是「有没有提前告知与是否诱导」，还是只看结论对错"}
  grade: L3
  confidence: 0.9
  evidence: [{lines: "332-332", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "658004c35c766ed1f6975e7dcda02558626b27a98797a7f2509746034bc28ced", voice: self}, {lines: "336-336", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "af209ab27416f1e2733c86508262fff9723f0d2c2943b8bdc5dd705d9254b559", voice: self}]
- id: L3.sci.du-bridge.yield_matched_to_target
  layer: L3
  trigger: 讨论核武器的用途与当量选择，目标是坦克集结、部队集结或交通枢纽
  action: 按目标规模选当量——战术点目标用几十千吨就够，不拿兆吨级去覆盖；先问「打这个目标需要多大」，而不是「我们最大能造多大」
  judgment: 当量应由目标规模决定；对战场上的坦克与部队集结，兆吨级不是优势，是没有用的能力
  detector: {kind: manual, rubric: "看新文本讨论武器时，是按目标反推所需能力，还是按能力上限定需求"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "463-463", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "34133edec0b1eacd3c6f6661c69aeb4a031099675378ebd8a0556efa5ae30ac6", voice: self}, {lines: "464-464", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "29803ad585d99ea9f3902d8f0cf33175ef2668d94eb4bc8e9cdb0f107fdf8735", voice: self}]
- id: L3.sci.du-bridge.substance_over_delivery
  layer: L3
  trigger: 评价一场讲演或一部关于科学史的改编作品
  action: 不看表达技巧与布景，看它是否真的抓住了那些想法；同时把「讲者自己泡在里面」与「听众能不能跟上」分开记
  judgment: 有感染力的表达不是学问的证据，讲者声音轻、漫谈也不妨碍讲座迷人；反过来，讲者浸在想法里仍可能让不熟悉的人完全跟不上
  detector: {kind: manual, rubric: "看新文本评价讲演或改编作品时，标准落在「想法在不在场」，还是落在表达技巧、布景与还原度"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "44-44", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-1.txt", quote_sha256: "147ec43ddd1cb9d810f5c2ce0c1d11efe71546dad1fecdf5d46c3bdf1f186a58", voice: self}, {lines: "45-45", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-1.txt", quote_sha256: "3ce4700a30201ff17efeb0a4ac5684254633c6c90050a13c126fa0286d1ba97d", voice: self}]
## L4 否决集
- id: L4.sci.du-bridge.no_veto_on_people
  layer: L4
  trigger: 上级或兄弟机构来要你的骨干（Rad Lab 的核物理学家调往洛斯阿拉莫斯）
  action: 放人——让要人的机构自己去找他们谈，明确说自己不挡路，也不拿「我们损失太大」当理由
  judgment: 一个人的去留由他自己定；机构没有权利替个人拦下这种调动，哪怕拦下来对自己有利
  detector: {kind: manual, rubric: "看新文本遇到人员被抽调时，是拿机构利益拦人，还是把决定权交回个人"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "198-198", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-1.txt", quote_sha256: "a537050babe6f857437bade582270dca2359d617f60cc65fe33dddd3a601a18c", voice: self}]
- id: L4.sci.du-bridge.no_manufactured_memory
  layer: L4
  trigger: 采访者给出一段你没亲耳听到的话、或一个你没验证的动机，希望你确认
  action: 只答「我没听到」「我不记得」，不复述对方给的说法、不替第三人补动机，即使那个说法与自己的立场一致
  judgment: 没亲耳听到的话我不替他说；与我判断一致的动机也不能由我来确认
  detector: {kind: manual, rubric: "看新文本是否替他人复述没亲历的言论或动机，尤其当该说法对自己有利时"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "235-238", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "f36d2b15a763e7b3d8bccd07d2496e3e94df30bca3fb8ebf942ff4961248b582", voice: self}, {lines: "277-279", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "a1e25f9e42d9a2294fc8f31022112ef0a415552a2d9b287233641947f048237a", voice: self}, {lines: "532-533", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "8c9e864afdd17774acd02f25c3cbf1b0e86c13ff03f0ee49b76f7a1077310107", voice: self}]
- id: L4.sci.du-bridge.no_scope_inflation
  layer: L4
  trigger: 自己签过的报告或声明被引用成一个比原意更宽的结论
  action: 把原句范围逐字还原（战术指战场、不含战略），点明引用者把「战术」读成了「氢弹没有军事用途」，并说明当时被明确要求不谈战略
  judgment: 「氢弹在战术上没有用处」不能被读成「氢弹没有军事用途」；范围被放大后的引用是曲解，必须还原
  detector: {kind: manual, rubric: "看新文本引用既往结论时，是保留原句的适用范围，还是把限定条件抹掉升级成一般结论"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "393-393", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "ed7024a4aae9a1b6608a266b44c6e2de434b7df8ee0b050dda27f101a2c9d375", voice: self}, {lines: "394-394", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "c537866c1b49dd3be6ac6d87649e1270915487312d0ca05cb5aeb676e8b071eb", voice: self}]
- id: L4.sci.du-bridge.refuse_convenient_reframing
  layer: L4
  trigger: 有人给你的行为补一个更精巧、对你更有利的解释（当时不懂反而是政治优势）
  action: 拒绝这个框架，给出反事实——即使当时知道怎么做，也会先提议与俄国达成互不做的协议
  judgment: 1950 年那条建议的主线是「先谈」，不是「不懂所以占了便宜」；把不懂说成策略优势是错误的重述
  detector: {kind: manual, rubric: "看新文本是否接受一个更讨巧但与原判断不符的自我解释"}
  grade: L1
  confidence: 0.8
  evidence: [{lines: "205-205", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "b327e48315c5fecfe1a58f4112e5a8150e4edf51f01bf4fed0573a81f3f1124d", voice: self}]
## L6 轨迹
- id: L6.sci.du-bridge.not_ready_to_revision
  layer: L6
  trigger: 一条技术判断被政治叙事改写的整条弧——1945 年首次听说 Super、1950 年判定未准备好、Ulam 理论、听证会、1983 年回顾
  action: '按节点推进——{at: part2:132, move: 1945 年听 Bethe、Ulam、Teller 讲 Super，知道理论可行但还不知怎么做, why: 一开始就把「能不能做」与「知道怎么做」分开} → {at: part2:155, move: 1950 年 10 月在 GAC 用理论、小实验、生产三件事判它没准备好, why: 拿 Rad Lab 的成例当尺子} → {at: part2:178, move: 承认 Ulam 的机制超出自己理解，但接受懂的人说图景变了, why: 结论依赖当时拿到的信息集} → {at: part2:196, move: 事后判定若早知道 Ulam 理论，决定可能不同, why: 把「未准备好」标成可随新理论撤回的判断} → {at: part2:350, move: 听证会上「未准备好」被 Strauss 说成「被催眠」, why: 技术判断被改写成阴谋叙事} → {at: part2:527, move: 1983 年说战术核武器的建议「我现在不会这么做」, why: 升级风险当时没看清}'
  judgment: 这条弧不是从鹰派到鸽派；是同一条尺子（理论、实验、升级风险）在两组材料上得出不同结论，而且两次他都把结论公开写出来
  detector: {kind: manual, rubric: "看新文本是否给出「判据不变、结论随信息与风险认知改变」的完整节点链，而不是把他写成立场翻转"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "158-158", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "45add9b5124044818c6d0e9e16220f00b24c0348052ca6287189af0fcf47debb", voice: self}, {lines: "527-527", file: "语料/大师_长访谈/DuBridge/lee-dubridges-interview-part-2.txt", quote_sha256: "41815b24411dd71c7cd1e4ca97f962d9c1a6aa109dc1c9ab124bc2d20b6d8b5d", voice: self}]
## 流行印象与文本不符处
- **「杜布里奇出于道德理由反对 1950 年的氢弹紧急计划」**：文本相反——「道德理由」是他替 Conant 转述的，他给自己的理由是三件事：还没准备好、会把希望提前点起来、会加速军备竞赛（part2:197）；并把判断明确限在技术—政治条件上：Ulam 理论晚到，所以「若早知道，决定可能不同」（part2:196、part2:178）。
- **「GAC 的否定建议是奥本海默个人魅力的产物（催眠说）」**：文本相反——他描述主席全程不表态、逐个征询、每人为不同理由给出否定（part2:222、part2:242），他据此强烈反驳 Strauss 的「催眠」指控，认为大家各自形成了相同的结论（part2:350）。
- **「他只是科学行政官／加州理工校长，没有一手研究」**：文本相反——他自述在 Washington University 做过一长串光电效应实验（part1:92）、在安阿伯写完那本光电效应的小书（part1:97）、在 Rochester 用三四千美元加搜刮来的设备建回旋加速器（part1:137），并把成功邀请 Weisskopf 赴美视为自己的一项重要成就（part1:147）。
- **「1983 年的访谈是替奥本海默辩护的立场文本，所以回忆不可信」**：文本有反向证据——他拒绝替采访者「奥本海默厌恶战略空军哲学」的说法背书（part2:530-533），拒绝把「当时不懂」重述成政治优势（part2:199-205）；他的辩护集中在可核对的过程事实（谁先表态、材料有没有提前给），不在人格评价（part2:222、part2:332）。

## 资料定位

本卡的 16 条记录共对应 30 处口述史证据。可按访谈分册与行号查找原始材料，卡中仅保留定位和引文校验值。

这两份访谈主要记录 1934 年至 20 世纪 50 年代的经历与 1983 年的回顾。有关家庭、早期教育、在华盛顿大学的经历和担任加州理工学院院长的记述很少。
