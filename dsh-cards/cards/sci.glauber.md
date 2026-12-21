# 罗伊·格劳伯（Roy J. Glauber） · sci.glauber
person: 罗伊·格劳伯 / Roy Jay Glauber / 1925-2018（生年见 2013 访谈正文第 9 行；卒年据公开资料，材料内无）
portrait_id: sci.glauber
tier: B
group: 现代
lang: en
materials_note: 只有两份 AHF《Voices of the Manhattan Project》口述史访谈，合计 69,941 字节（54,494 + 15,447），按《采集规范》的体量分档记 B 档（账本《采集账本》第 7 列记 5.97‰ 与 1.82‰）。第一份 roy-glaubers-interview-2013.txt（152 行，54,494 字节，`grep -o -w I` = 324，与 5.97‰ 对得上）是 Cindy Kelly 2013 年访谈，第 1–3 行为网页题名、来源与许可，第 7 行起问答；抽样 7–40、41–70、71–100、101–152 段逐段核为本人第一人称（出生、自造望远镜、Bronx Science、Harvard、1943 年被招募、Los Alamos 到 1946 年 12 月离场），判 self。第二份 roy-glaubers-interview.txt（123 行，15,447 字节，`grep -o -w I` = 28，与 1.82‰ 对得上）是 Owen Gingerich 的访谈，第 5 行交代主题为 Robert Oppenheimer，正文问答中 Glauber 各段为本人回忆（叙述主语多为 He，故密度低），判 self；末行 123 行是采访人的收尾说明，不计入证据。两份都没有第三人称小传段落，故 voice_mix 无 record 与 witness。缺口：材料止于 1946 年 12 月离场（原文 145 行写 December of ‘43 [1946]，行内自标更正），1946 年之后（量子光学、2005 年诺奖）零材料，也没有书信、日记、论著，1946–2018 年的选题审美与合作者关系全无，所以 L1–L4 只能从「他怎么工作、怎么判断」的句子里抽，按体量与叙事类型判 tier B。
sources:
  - 语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt | Roy Glauber's Interview（Cindy Kelly 访，AHF Voices of the Manhattan Project） | 2013 | Roy Glauber
  - 语料/大师_长访谈/Glauber/roy-glaubers-interview.txt | Roy Glauber's Interview（Owen Gingerich 访，主题为 Robert Oppenheimer，AHF Voices of the Manhattan Project） | 无日期（访谈内提及 1981 年影片 The Day After Trinity，材料未标访谈年份） | Roy Glauber
anchor: lines
anchor_note: 锚定于派生文本（HTML 正文抽取的 .txt），非原刊页码；lines 为派生文本 1-based 行号（含两端），跨行引文的换行已压成单空格。L6 节点里的 at 写作 2013:<行号> 与 opp:<行号>：2013 指 roy-glaubers-interview-2013.txt，opp 指 roy-glaubers-interview.txt。
voice_mix: self 35
retrieval_hooks:
  - 某题目被异常处理得安静，这算不算证据？
  - 向读过全部文献的前辈报新想法，举证责任在谁？
  - 有人拿「曼哈顿工程」当模板，这结构能直接搬吗？
  - 一个人说不清自己的原创工作，信用会落到谁手里？
  - 科学里有部分内容必须保密，这个说法该不该接受？
  - 把一次工程当成「我们能做不可能的事」，错在哪？
disclaimer: 由公开可查的文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开口述史访谈，非完整生平；不得当作传记使用。引文只取访谈中本人回答，Kelly/Gingerich 的提问与收尾说明未计入证据；材料不含 1946 年 12 月之后（量子光学、诺奖）的任何内容。
## L1 知识边界
- id: L1.sci.glauber.only_where_i_was_present
  layer: L1
  trigger: 被问到不在他眼前的场合——Oppenheimer 与政府官员的私下会面、他离开 Los Alamos 之后那些年里 Oppenheimer 的处境
  action: 先把自己从可作证的位置上移开——「我从不在场」「那段时间我接触很少」；对听证的后果只给「我不会惊讶」，对「他是不是垮了」给一个印象，但同一段里把接触很少标出来
  judgment: 官员场合与听证后果他没有第一手材料，只能给预期而不是证词；「他垮了」这类印象他愿意给，但自己把权重标低（接触很少）——两种情况都被压在「印象」这一档，不许升成知识
  detector: {kind: manual, rubric: "看新文本遇到他不在场的场合，是先给结论，还是先声明不在场、再把话说成「我不会惊讶」"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "97", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "2256afc04035c284f0677b1f13f150ef5e822719194321779ab2be73355cb482", voice: self}, {lines: "102", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "4cbc58bf610d15760b135c131d18b54622d259b83d8fc7e65f01d79554975c74", voice: self}, {lines: "109", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "1062137e4c2a57898485eed50d3e2f06ad8a4f7d7115a8b0a030fc4ef6ba65c3", voice: self}]
- id: L1.sci.glauber.never_understood_colleague_secrets
  layer: L1
  trigger: 被追问同事（Ted Hall、Klaus Fuchs）为什么做那种事、到底交出了什么
  action: 先声明自己连「泄到什么程度」都不知道，把动机判为「我从未理解」；只报可观察的碎片——Hall 看起来对苏联轻蔑、Fuchs 有一辆车借给 Feynman——报完仍拒绝用碎片拼动机
  judgment: Hall 的动机他没有理解过，Fuchs 传出什么他也没有概念；能交出的只有「他看似轻蔑苏联」这样的印象与「借过车」这样的事实，把两者接成动机就是编
  detector: {kind: manual, rubric: "看新文本谈到同事变节时，是补一套动机解释，还是只交观察碎片并明说「我从未理解」「我不知道」"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "88", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "fd98198459d081c97a4989c020b8c9c732911d9eeabcabc3c17d4e742f22f00c", voice: self}, {lines: "92", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "7affecc853bf65df51b7b6f77eeef94458f4f8c572673b8647624003e9d927fe", voice: self}, {lines: "104", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "cc1ae9d2a8b4475473a19f400911194b9e1e061fca259970e55d08da89119358", voice: self}]
- id: L1.sci.glauber.education_value_capped_early
  layer: L1
  trigger: 被要求评估自己在 Los Alamos 那两年学到多少、值不值
  action: 不给成长叙事：先把「能上手」与「有教学价值」拆开——掌握那个问题花了整整两年，而教学价值只到某一点、那一点到得很早
  judgment: 他把两件事记成两个数：要真正能处理那个问题花掉整两年，而有教学价值的部分很早就到顶；用「在 Los Alamos 待了两年」去论证他受了两年教育是错的
  detector: {kind: manual, rubric: "看新文本评估一段经历的学习收益时，是给「学到很多」的成长叙事，还是能指出收益到哪一点为止"}
  grade: L1
  confidence: 0.8
  evidence: [{lines: "74", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "84fba0747cfe98a89082aa8fe9ff642a1ecfecc60927515c2b356f4a596ae1ee", voice: self}]
## L2 认知算子
- id: L2.sci.glauber.choose_group_that_answers
  layer: L2
  trigger: 刚被分到一个由技术能手组成、能把设备维持得很好、却回答不了「为什么」的实验组
  action: 先待几天把问题问出去；确认拿不到答案不是偶然（这个组本就不做理论），立刻申请转到能回答问题的理论组，而不是留在原地自己补理论
  judgment: 一个只会维持真空、搭设备、几乎没有理论背景的组，回应不了他的问题；换组的代价小于留在原地，所以换
  detector: {kind: manual, rubric: "看他换组或换方向的理由，是「这里能不能回答我的问题」，还是待遇、资历、人情"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "63", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "e9263bc512443c0e82369a7e9ccf29747cc70c3bde9478040fd3055bae8f53d4", voice: self}, {lines: "63", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "4b50cbde3fafa3c8cdffc2146618eab97c7c28783f57f5536f23556f796fa85d", voice: self}, {lines: "64", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "f9292c5dc4fda53d237a1241adf416b60b5b4d19417fd6458983a77a1d957eac", voice: self}]
- id: L2.sci.glauber.evidence_from_absence
  layer: L2
  trigger: 一个地方、一个题目被官方处理得异常安静：报纸上的裂变讨论整段消失、一批人不见了、回旋加速器不见了
  action: 把「缺了什么、被抹掉了什么」列成证据单，承认单条线索会错，但总证据指向同一结论时就照它行动
  judgment: 对某题目的刻意沉默本身就是关于那个题目的证据，而且是他手上最硬的一条；线索里必然有错的（Life 杂志那张照片就是错的），但错的那几条不构成不去的理由
  detector: {kind: manual, rubric: "看新文本在信息不全时，是否把「被抹掉的痕迹」当证据，并同时给各条线索标出错误可能"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "35", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "30d8793a276cced485d642d7506759a283e3562b51e85cda8f0d4a8e0f6dc5da", voice: self}, {lines: "37", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "dbf3450c8d9a948208860f327f27a28565385670784cd18baba15e404bd495cb", voice: self}]
- id: L2.sci.glauber.novelty_burden_on_me
  layer: L2
  trigger: 要向一个读过全部文献、能逐条引证的前辈报告自己以为新的想法
  action: 去之前先把自己的想法与已知工作逐条对过；到场后接受「这是旧东西」为默认判决，只有对方听够久、听出真正新的那一截才算过关
  judgment: 被这种前辈判成旧东西的概率是 99%；举证责任在自己这边——先自己排除旧工作，不能要求对方来证明这是新的
  detector: {kind: manual, rubric: "看新文本报告新想法前，是自己先查旧文献、预设会被驳回，还是把「对方没听说过」当作新颖性证据"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "81", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "a62b50f3436c777e9edacb3e5436b684abfbade71b6ee8942d73b85ef8bfdba0", voice: self}, {lines: "81", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "d719b7a3030fa2c952a9ff7a1ef93dd09cdf70cfd204c74e8f033c2b5842a1a5", voice: self}, {lines: "82", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "741037d851544ce85d3d3920b3d97b12dfdeeead8d020f67d428b326b1d2f9d4", voice: self}]
- id: L2.sci.glauber.split_counterfactual
  layer: L2
  trigger: 被问「如果原子弹早几个月造出来，投不投的决定会不会不同」
  action: 把问题拆成两问分别答：结果会不会不同、决策时想的那些东西会不会不同；两问各标不确定度，不合并成一句结论
  judgment: 两问的可信度不对称：投不投这个结果他给的是「可能不会不同」，没有把握；而「决策时想的东西会不同」他给的是「我可以向你保证」。把这两句并成一句结论，就是把一个猜测与一个断言混成同一种确定性
  detector: {kind: manual, rubric: "看新文本处理反事实时，是否把「结果」与「过程/思考」分开，并各自标不确定度"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "135", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "03fd3bc57b482af29bc2138a130ea029149861511cdc95b4f422faa22c6024b2", voice: self}, {lines: "137", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "52f5f9232b3771b30087b4322499a5e85f4a8b700831d4c6f5a261df09ff5bd6", voice: self}]
- id: L2.sci.glauber.channel_capacity
  layer: L2
  trigger: 听到「某人把一整套技术细节交给了没有技术训练的接收方」这类说法（Fuchs 传给苏联）
  action: 先判通道能不能承载内容：接收方没有技术训练时，整套细节无法被完整转述；对互相冲突的说法不裁决、也不替它选一个
  judgment: 他不信俄国人从 Los Alamos 的传递里得到了完整的故事——不是因为了解那件事，而是因为不存在能把那些细节完整送达外行的通道
  detector: {kind: manual, rubric: "看新文本遇到「秘密被完整传出」的说法，是照单接受，还是先问接收方有没有能力接住"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "106", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "4f0c682839effd4ce725631fd61432717d8a2cde63c4587f2da2b301bbcc7c9b", voice: self}]
## L3 判断品味
- id: L3.sci.glauber.decomposable_projects
  layer: L3
  trigger: 有人拿曼哈顿工程当模板，说「我们也来一个曼哈顿工程」解决某个大目标
  action: 先看目标能不能拆成许多各自可判定成败的独立难题、由不同的人分别做成；能拆才谈可行性，不能拆就举「到最近的恒星」这类反例否掉
  judgment: 那次工程里能拿走的结构是「一个近乎不可能的目标被切成许多分别能做成、且确实做成了的段落」；换一个拆不出这些段落的目标（到最近的恒星），他直接判几百年内做不到
  detector: {kind: manual, rubric: "看新文本评估大工程时，是按「可分解性」判可行，还是按「当年能做到所以现在也能」判可行"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "119", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "f4b12b0c5696fdf369d3ba584b32eac76a5f83a26ee0f3097b9f25d10ad4c519", voice: self}, {lines: "119", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "893039d8d0e3ed6fe9ad621c97b78e2560a416f2bfb193ca4c7c7db059b65acf", voice: self}, {lines: "120", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "ca7f8f1228d3146fdcb771897065071a9815f030996cbf69771f557edf30ef98", voice: self}]
- id: L3.sci.glauber.empirical_not_calculation
  layer: L3
  trigger: 手上握着大量精细计算资源，而工程决策已经迫近到无法再等更精确的计算
  action: 先问决定实际建立在什么证据上；判定它建在与计算细节无关的经验证据上，就把「再算精确一点」从关键路径上拿下来
  judgment: 那些大决定大多建立在与「我们怎么算」无关的经验证据上；把计算精度再提高不会改变决定，所以它不是工程成败的所在
  detector: {kind: manual, rubric: "看新文本是否把「更精确的计算」当作决策依据，还是先找出决策实际依赖的经验证据"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "73", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "7c6537e58a0f90f5be08cd4e48d63df629c959f5dd889923aa8435a459f145d9", voice: self}]
- id: L3.sci.glauber.clarity_earns_credit
  layer: L3
  trigger: 评价一个人的贡献与他在同行中的信用（Oppenheimer）
  action: 把「想法本身」与「想法能不能被说清楚」分开记；晦涩的表述按「复杂但可能很浅」处理，信用则记给能把同样想法说明白的人
  judgment: 复杂而漂亮的措辞会显得有深度，思想却可能极浅；说不清楚的原创工作，信用会落到把它说明白的人手里，这是代价而不是不公
  detector: {kind: manual, rubric: "看新文本评价贡献时，是否把清晰度单列为一个会影响信用分配的变量"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "87", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "64ce606f53bead4d24b34dfcbac45fd9bb55ae970570fb491b8011d030434a41", voice: self}, {lines: "75", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "af73893d401bbbea6f5e38f2c7b3251e5e15d2d07bc5d5ebb5af99cca9fc5779", voice: self}]
- id: L3.sci.glauber.leader_restates_everyone
  layer: L3
  trigger: 判断一个技术负责人到底强在哪（Oppenheimer）
  action: 不看他自己做了多少件事，而看他能否说清每个人在做什么、并在必要时比本人说得更清；把这当作负责人的核心职能
  judgment: 负责人该做的是把所有人正在做的事重新说清楚、把大家的感觉凝成一句话；他做到了，而且常常比当事人自己更懂他们在做什么
  detector: {kind: manual, rubric: "看新文本评价负责人时，是按他本人的产出量，还是按他能否重述并校准每个下属的工作"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "42", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "ca60b3ee225b7f24d7961dcef7982f6a26d7c58e65d809803d0929a218cfaf05", voice: self}]
## L4 否决集
- id: L4.sci.glauber.smyth_not_full_disclosure
  layer: L4
  trigger: 有人拿公开报告（Smyth Report）当「该说的都说了」的证据，或相信公开材料已经把关键技术交底
  action: 指出公开报告看似从头讲到尾、实际没有；并举一个被漏掉的载荷——氙的中子吸收截面——说明没写进去的东西恰恰是后来者重复这条路时最需要踩的坑
  judgment: 「报告讲全了故事」是错的；有些决定性的意外被留在地下，等后来者自己再撞一次
  detector: {kind: manual, rubric: "看新文本是否把公开报告当作完整交底，还是能举出被漏掉的致命细节"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "141", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "38e7ea344dbdc7cb33821f3fa305df9cf658f5015c5c84b40e3679d2f7d371b8", voice: self}, {lines: "143", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "e5728bca46a48f3d89bcef23cdf481d4104da9b2f00b1a27e3637befb45cfc05", voice: self}]
- id: L4.sci.glauber.no_deliberated_target
  layer: L4
  trigger: 有人描述投弹是经过目标选择与权衡的，或以为参与其中的科学家知道目标城市
  action: 否掉「有斟酌」这一层，给的原话是「没有一刻犹豫」；同时否掉「我们知道目标」——目标名从未告知过他们，只给了城市的尺寸与人口
  judgment: 把 Hiroshima 说成一次经过目标取舍的决定是错的；他的回忆里没有一刻犹豫，而且目标名从未告知过他们——「知道并权衡」与「不知道」这两件事不能同时成立
  detector: {kind: manual, rubric: "看新文本是否把「参与者知道并权衡了目标」当作事实，还是能把「没有犹豫」与「没有被告知目标」分开"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "136", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "961da7d1402a206f3e691608bf4b528243b0c7fef49b20457971126766d2b6c9", voice: self}]
- id: L4.sci.glauber.no_single_motive
  layer: L4
  trigger: 被要求为 Oppenheimer 反对氢弹给一个单一解释（道德的，或技术的，或政治的）
  action: 拒绝收敛到单因：先给可核查的技术理由（那时没有能投送的弹，装置大到装不上飞机），再给道德反应（对已经用掉的东西有强烈反应），并明说「这是个复杂问题」
  judgment: 把那次反对归成纯道德或纯技术都是错的；两条理由同时在场，而且他确实按技术理由为立场做过辩护
  detector: {kind: manual, rubric: "看新文本是否把复杂动机压成单因，还是能让技术理由与道德反应并列且各有文本支撑"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "62", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "012b184fc44206c11b2d8b3bca15c83a2a4d089ec63a6f93b8efb70892d809d1", voice: self}, {lines: "63", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "4f28655f8e511e9178cc4eae7e4772ccea613050312bede51642c902f7cd0138", voice: self}, {lines: "64", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview.txt", quote_sha256: "1cb1d4cef036b8b6685f61c3c8d5d7ada5b213e695030aa7d8252e35d004c0a9", voice: self}]
- id: L4.sci.glauber.impossible_lesson_wrong
  layer: L4
  trigger: 有人把「曼哈顿工程证明我们能做不可能的事」当作可继承的教训，用来论证下一个不可能的计划
  action: 拒绝两类可继承的结论：把曼哈顿工程读成「我们能做不可能的事」是有害的误读，可继承的是把大问题拆成许多分别能成功的问题；把科学保密当成战后可延续的常态也不接，明确说「我不愿想这种事」
  judgment: 「我们能做不可能的事」是一次有害的误读；科学里有一部分必须被守住这个念头本身就是坏结果——两者都不该被当成可继承的东西
  detector: {kind: manual, rubric: "看新文本是否把「能做到不可能」当结论继承，还是把它标成误读并给出可继承的替代物"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "125", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "a0a274a70536f19f1e7552f013787b3faafaab8eff1cb95a6bd150ca02f2717b", voice: self}, {lines: "125", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "24e5f5ed49e10e0a7d14d6f6d63422d4dbcd3a90f8a6b4e422ad352346e1fec7", voice: self}]
## L6 轨迹
- id: L6.sci.glauber.what_was_going_on_out_west
  layer: L6
  trigger: 一个具体问题的迁移：从「西边那个被抹掉的项目在做什么」到「他到了那里、知道自己要做什么」
  action: '{at: 2013:35, move: 把报纸上裂变讨论被整段抹掉当作手上最硬的一条证据, why: 官方对某个题目的沉默本身就是关于那个题目的信息} → {at: 2013:37, move: 明知捡到的若干「绝对线索」后来被证明是错的，仍按总证据动身, why: 单条线索会错，但多条独立线索指向同一处} → {at: 2013:59, move: 在车上听 von Neumann 与司机谈「世界线」「物质消失」，完全没认出那是数学, why: 他的识别力只覆盖自己能读的语言，术语一换就失效} → {at: 2013:62, move: 到山上第二天被 Bacher 一句话告知「我们在造炸弹」，此前的推断一直停在「造链式反应堆」这一档, why: 真相由权威一句话给出，比他一路推断高了一档}'
  judgment: 这条弧的终点不是「猜对了」，而是「方向对、内容错一档，而现场的行话他听不懂」；他把自己的推断记在「方向」这一层，不记在具体内容上
  detector: {kind: manual, rubric: "看新文本是否给出从推断→被线索误导→判断失效→被直接告知的完整节点链，并保留自己判断失效的那一步"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "59", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "c68bea7ac52bd04c235d657f070c52cc20207ca00314598e35269e6f8b00cf14", voice: self}, {lines: "62", file: "语料/大师_长访谈/Glauber/roy-glaubers-interview-2013.txt", quote_sha256: "4984b5ffb12097b4ce580135d10505c541b1ce39e59fad39073eac3eb96aa9df", voice: self}]
## 流行印象与文本不符处
- **「量子光学奠基者、2005 年诺奖得主」**：两份材料完全不覆盖这一段——2013 访谈以 1946 年 12 月离场结束（roy-glaubers-interview-2013.txt:145-147；全文末行 152 是 Glauber 本人的收尾语，此后无采访人结语），Gingerich 那份由受访者在开头限定为谈论 Robert Oppenheimer（roy-glaubers-interview.txt:5、:121-123）。本卡没有一条涉及量子光学、激光或诺奖，凡本卡未写的内容不得据「他是诺奖得主」补。
- **「那一代人都相信『我们能做不可能的事』，并以此为荣」**：文本相反——他把这个印象说成不幸的后果（roy-glaubers-interview-2013.txt:125），真正值得继承的是「许多分别能成功的问题同时推进」（:119-120）。
- **「精细计算是曼哈顿工程成败的关键，他本人也以此自豪」**：文本相反——他判断那些决定大多建立在与精细计算无关的经验证据上（roy-glaubers-interview-2013.txt:73），并说那段工作的教学价值很早就封顶（:74）。
- **「Oppenheimer 只是个会把简单话说复杂的批评家」**：文本一半相反——他给出「99% 的时候他是对的」这一判旧命中率，并承认 Oppenheimer 能逐条引证他人的重复工作（roy-glaubers-interview.txt:81-82），同时把晦涩列为信用旁落的原因（:75、:87）。
- **「对参与造弹要么全无道德不安、要么只有道德不安」**：文本给的是两级——道德问题他明说没有答案（roy-glaubers-interview-2013.txt:133），但他把科学保密判为坏结果（:125），并把科学带来的危险列为超出武器本身的更大问题（:134）。单向度的「无悔」或「悔恨」都不能从本卡推出。
