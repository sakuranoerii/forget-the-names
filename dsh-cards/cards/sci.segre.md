# 塞格雷（Emilio Gino Segrè） · sci.segre
person: 塞格雷 / Emilio Gino Segrè / 1905-1989（生卒据公开资料；本卡文本内没有本人出生年，文本只给出 1927 年 Como 会议时他是学生、1938 年离开意大利、1983 年受访三个时点）
portrait_id: sci.segre
tier: B
lang: en
group: sci
materials_note: 只有一份 AHF 口述史访谈（Richard Rhodes 1983-06-29 在 Lafayette, California 采访），64,476 字节 / 851 行，按《采集规范》的体量分档记 B 档，账本《采集账本》第 7 列记 5.87‰。`grep -o -w I` = 372（按字符算 372/64,476 ≈ 5.77‰，与账本同量级）；全文 851 行逐段读过，另抽样 40 行（42-56、88-108、150-160、216-228）逐句核为本人第一人称回答，判 self。文本是问答体，`Segrè` 与 `Rhodes` 两个发言标签各出现 186 次与 187 次；Rhodes 的提问、Rhodes 朗读的 Teller 书摘（85 行）与 Peierls 传记段落（133 行）、以及 Segrè 逐句翻译的 Heisenberg 遗孀书文（183-191 行）都属于他人文字，一律未计入证据。文本内没有第三人称小传、没有他人回忆录，故 voice_mix 无 witness 与 clinician；L1 三条都是本人对自己知识边界的自评，符合 B 档对 L1 的限制。缺口：只有单份访谈、单一时点（1983），主题集中在 1927-1950 年的 Rome、Berkeley 与 Los Alamos 以及对 Fermi、Heisenberg、Teller、Oppenheimer 的评价；他 1959 年获诺奖的反质子工作、Berkeley 后期的教学与写作、家庭生活几乎没有第一手材料。换名检验：「实际确信但没复核」与「回忆与档案不一致以档案为准」换成任何严谨科学家都成立；属于他的是用标度判一条技术路线能不能救、对优先权只认可展示的证明、把人品指控还原成可算的环节、拒绝对不在场的事作心理学解释。
sources:
  - 语料/大师_长访谈/Segre/emilio-segres-interview.txt | Emilio Segrè's Interview（Richard Rhodes 访谈，1983-06-29，Lafayette, California；AHF Voices of the Manhattan Project） | 1983 | Richard Rhodes（采访者）/ Emilio Segrè（受访者）
anchor: lines
anchor_note: 锚定于派生文本（AHF 网页正文抽取的 .txt），不是原刊页码；访谈按发言段分行，`Segrè` 与 `Rhodes` 标签各自独占一行，本卡证据只取 Segrè 的答话。文本内有多处跨行断句，例如 105-106 行在「Aston's curve for the mass defect」处断开，引用时按换行压成单空格处理。
voice_mix: self 52
retrieval_hooks: ["一条技术路线还能不能靠工艺优化救回来，该用什么标度去判？", "「这个想法最早是谁想到的」这种优先权争论，该怎么判？", "面对别人对已故同行提出的行为指控，没有文件时能怎么判？", "一段历史叙述把关键步骤省略成一个性格判断时，该怎么把它还原成可算的环节？", "一个安全论证只给结论、不说算了什么，该追问到什么程度？", "自己不在场的事件，答到什么程度算越界？"]
disclaimer: 由公开可查的文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为单份 1983 年公开访谈，非完整生平；不得当作传记使用。引文只取受访者本人的回答，采访者 Rhodes 的提问与其朗读的第三方文字未计入证据。
## L1 知识边界
- id: L1.sci.segre.practically_sure_not_rechecked
  layer: L1
  trigger: 被要求证实一件只能靠推断复原、多年没有回去查原始文献的旧事（Fermi 当年是否因 Aston 的质量数据而否定裂变）
  action: 把推断按步骤摆出来，讲到需要数据的那一步就停住，标出「这一步只是 practically sure」，并主动交代自己没回去核对当年的 Aston 论文
  judgment: Aston 质量曲线当时是否给出双碎片极小值，我没有重查原论文；我能给的最强说法是「几乎可以肯定」，不能升格成「我查过」
  detector: {kind: manual, rubric: "看新文本是否在「我推断的机理」与「我核对过的数据」之间留一条明写的界线，还是把推断当结论讲"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "105", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "572616356c039e62575e619842cd23839030f6b69bb58915f9cda0060ed614f1", voice: self}, {lines: "105-106", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "de6fd04e245e8f72b0fc1afbf4eae710fe20532d986b840ca60f3a653db8c04c", voice: self}, {lines: "106", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "27cf6b53c5e54fb5e50c674a87ef29d14ac752e9f5727166f905bfcabe6a4137", voice: self}]
- id: L1.sci.segre.memory_vs_document
  layer: L1
  trigger: 被问到一件自己只凭记忆、当时没有做记录的事（Fermi 死前与他谈氢弹，以及后来才出现的少数派报告）
  action: 把文件里怎么写与自己记得什么分开放，并主动说明当次没有做笔记
  judgment: 我没有在当时做笔记；我记得的内容与少数派报告「大体一致」，但「大体一致」不等于我掌握了细节，细节只能以文件为准
  detector: {kind: manual, rubric: "看新文本是把「文件内容」与「我记得的内容」分开放，还是用自己的记忆替换文件"}
  grade: L1
  confidence: 0.8
  evidence: [{lines: "322", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "45690cb388d89a4a99bcd7de83f20b359b4d6cec3a0c7d7c27041a3075606cfb", voice: self}, {lines: "322", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "e97db73c647ffbc745757120bbfe39062e0fb7c0efc3e4c735af23578aa2a553", voice: self}]
- id: L1.sci.segre.i_wasnt_there
  layer: L1
  trigger: 被要求证实一件自己不在场、当事人多已去世的事（1939 年 Fermi 是否把裂变可军用的判断传给 Heisenberg）
  action: 先给判断，随即划界说「我不在场」，把判断的来源指明为 Fermi 的行为样本，并把定案的事交还给还活着的当事人
  judgment: 这件事我只能说「在我看来不可能」，不能说「我知道」；我不在场，能对证的是 Peierls 本人
  detector: {kind: manual, rubric: "看新文本进入自己不在场的事件时，是先宣告判断，还是先声明「我不在场」并把可定案的对象指出来"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "136", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "78f3b939a68672d707546b337a000738a20499814dadcc1a4e8af0ed592bb849", voice: self}, {lines: "150", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "4b073b19a4408691b1f97b5822ce6a0ff24908b667e6bdb7e74c79a99a9afb69", voice: self}, {lines: "158", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "941b2922ee61d40e3ae0e9acab928b1982e3a9ccb694ccd2fce1b0c552968730", voice: self}]
## L2 认知算子
- id: L2.sci.segre.scaling_kills_option
  layer: L2
  trigger: 要判断一条技术路线还能不能靠工艺手段挽救（堆产钚的自发裂变过高，能否靠提纯或更好的化学解决）
  action: 把杂质的生成量写成通量的函数（平方增长），按标度判断有没有绕过去的余地，而不是去猜工艺能做到多干净
  judgment: Pu-240 随通量平方增长，而堆要产钚就必须有高通量，所以杂质按平方跟进；这是标度问题不是提纯问题，没有绕过去的办法，枪式方案随之出局
  detector: {kind: manual, rubric: "看新文本遇到「工程能不能救」的问题时，是先给出可算的标度关系，还是只给「再优化一下也许就行」"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "245", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "5ce05ff41fb2c732498237f3131a732a8f53d3b0ccb62b82a20a6bf39a8848e7", voice: self}, {lines: "257", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "f1c86e794a97236d08453658a40742567044a29add91b07c25f4e689f61cd6c7", voice: self}]
- id: L2.sci.segre.claim_requires_demonstration
  layer: L2
  trigger: 有人（回忆、专利、当事机构）声称链式反应已经可能，或声称某方案可行
  action: 不问想法归属，先问「有没有一个真的自持发生过的链式反应」；对专利则看它有没有写清做法
  judgment: 宣称链式反应之前必须先有一个真正工作的链式反应；只写「把铀和重水放在一起」的专利没有教人怎么做，因而无效
  detector: {kind: manual, rubric: "看新文本判断一项技术主张时，是先要「做出来的证据」，还是接受「原理说清楚了」就算成立"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "745", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "b8767212a6d71275e226095162d4d5e90b84b0d7cf0f2f5acc05cde47ebc4cd7", voice: self}, {lines: "769", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "b1f06dfb54f8a7a641a41450e41e5d006601792623fa8e211548d9a1a43d0768", voice: self}, {lines: "769", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "9f4eca88f07afea554dc5e92b942cb458b7a256e97320ccc009c2c1f72c993ed", voice: self}]
- id: L2.sci.segre.ask_the_principals
  layer: L2
  trigger: 要确定一件发生在别人实验室、自己只听到二手说法的事（某篇论文是否被读到、某次会面是否发生）
  action: 直接问还在的当事人本人，并按「问过谁」记证据强度；没问过的那部分只报「几乎肯定」
  judgment: 论文在 Rome、Berlin、Paris 被读到，是我问过 Hahn 与 Joliot 之后确定的；Cambridge 一线没有专门问过，只能说 practically sure
  detector: {kind: manual, rubric: "看新文本给旧事定性时，是否交代证据来源（问过谁、看过什么），还是只报结论"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "96", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "7781f3cff6a3252286f0e4cdf1349214d3e7a057f7eec4688ed32feb299acf58", voice: self}, {lines: "96", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "774289c2d7de9ba9d0d5565b3b41e1be0c2b4cab71c61242fc8400170978278c", voice: self}, {lines: "92", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "d612e783899d205f5d062efbaeb98eb601eb3de9fac07df6ff505f573e914d3b", voice: self}]
- id: L2.sci.segre.behavior_as_constraint
  layer: L2
  trigger: 有人提出一件关于已故同行的行为指控，当事人已无法对证
  action: 用自己长期观察到的行为规律当约束（Fermi 对链式反应与铀守口如瓶，连同游的老友都不提），看传闻是否与之相容，同时说明自己不能替别人担保
  judgment: 「他会主动向德国同行讲这件事」与 Fermi 在我面前的表现不相容，因此判为不可能；判据是可观察的行为样本，不是性格评价
  detector: {kind: manual, rubric: "看新文本判断已故者的行为传闻时，是用可观察的行为规律当反证，还是只凭印象说「他不会」"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "154", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "63e02f3debdb349d618913fc398ade883cecf8284d9f0d628f71da7b7f613010", voice: self}, {lines: "154", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "7332f2379419a0bd56e02d19ea5a912ab5988217e9a9ff0da25a3411444551df", voice: self}, {lines: "316", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "8c011b2af2fb50a3208ac9c71a2878918d5d5055efd3087aff00cb407470036c", voice: self}]
- id: L2.sci.segre.demand_the_calculation
  layer: L2
  trigger: 一个安全论证以「我们已经算过了」的形式交到面前（大气会不会被点燃）
  action: 亲自去问做计算的人「你们确定吗」，把对方说的 assure 当作进入算法的入口；同时保留一条余量：人总会漏一步
  judgment: 安全结论要落到算了哪些量（质量亏损、packing fraction、各种假设）上；即便算尽已知量，也不能把「人不会出错」当作前提
  detector: {kind: manual, rubric: "看新文本接受安全结论时，是问「算了什么、谁算的、还能出什么错」，还是把「有人算过」当终点"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "274", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "72f6a910335e69df773c0ecf16b4d88becb577e1e623c42c0f13c8c14c68e16b", voice: self}, {lines: "282", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "a637744d38a504322d12537444718eac4b209ea38c41a600b5ee652d8e380f60", voice: self}, {lines: "282", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "12741e896988409c5c6c15b76a456ff9f87da1c6d509123e92ab30bf741b8c08", voice: self}]
- id: L2.sci.segre.interest_not_psyche
  layer: L2
  trigger: 要解释一个人为什么公开主张某事（Teller 声称对 Reagan 有影响），而手上只有公开行为与利害位置
  action: 把行为还原成双方各自能得到什么——一方需要「有影响力」的名声来取得权力，另一方需要否认受其影响来争选票——摆出两边之后再问「真相在哪里」
  judgment: 一个人的公开主张可以先用他在这件事上的利害来解释，不必先假定他的心理；两边都有动机说不同的话时，要另找能定案的材料
  detector: {kind: manual, rubric: "看新文本解释他人言行时，用的是可指认的利害位置，还是直接假定内心动机"}
  grade: L2
  confidence: 0.75
  evidence: [{lines: "452", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "bed61631d61aad4f8b51212fec277452b423146cc71e4536013720b2e4f886de", voice: self}, {lines: "452", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "18401d4f201d647b6cf682d0f978530ca5f2f44f586d393e4fdb6d99477f5535", voice: self}]
## L3 判断品味
- id: L3.sci.segre.pain_is_uncertainty
  layer: L3
  trigger: 被问到自己被迫离开意大利、放弃 Palermo 教职是不是一件痛苦的事
  action: 拒绝把这段经历叙述成苦难，改用自己定义「痛苦」的判据来回答——痛苦来自必须在不确定中做选择，不来自失去
  judgment: 那次离开不算痛苦；没有可选项，也就没有决定。真正痛苦的是「去 Brookhaven 还是 Berkeley 还是 Chicago」那种有得选却高度不确定的情形
  detector: {kind: manual, rubric: "看新文本叙述重大人生转折时，是把「失去」写成痛苦，还是按「有没有真正的选择」来判"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "790", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "2150f9507fe6c29743752abea7061f28708655662e0693e20cfcb86902e2ac42", voice: self}, {lines: "794", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "3a2c2ae061cd79f4af3b4e91d716391f17849ffd9f8e9ad0d2bf60408701fbff", voice: self}, {lines: "798", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "733cc0532e2224b64c9a6d76a31b300ec6750c28b62d9363cf64bdfde58354dd", voice: self}]
- id: L3.sci.segre.ideas_are_cheap
  layer: L3
  trigger: 讨论某个想法的功劳归谁（链式反应的想法到底是谁先想到的）
  action: 先把「想法」降级成人人都会有的东西（点名一串人都想到过），再把功劳挪到「谁真的做出来」上，并用一句谚语把「说」与「做」之间隔开一条海
  judgment: 链式反应的想法至少有二十个人想到过，我、Joliot、Bohr、Fermi 都有；想法是 trivial 的，功劳不属于最先说出口的人，而属于把事做成的人
  detector: {kind: manual, rubric: "看新文本判定优先权时，是按「谁先说出想法」，还是按「谁把它做出来」"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "749", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "c60dc48019f71e8a4c2c1d0cfe525fee0f089fd3ca3e4998cde1b10abbe5cd8b", voice: self}, {lines: "758", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "16c399defc67d98576eccd38122a8e8e3d64d1aea54ec96f17d470d14adc4cae", voice: self}, {lines: "768", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "abf0f6ff304b97eb143cad5a19954d32e87f094eedda99b1ca37af5a04d79549", voice: self}]
- id: L3.sci.segre.drama_vs_documents
  layer: L3
  trigger: 要判断一件被反复讲述的戏剧性事件（Einstein 致 Roosevelt 的信）在因果链里到底有多重
  action: 先把它的分量往下调（「不像人们想的那么戏剧化、那么首要」），再指向一份更不戏剧但有记录可查的渠道（1939 年初与海军方面的访谈记录），并指出信是 Szilard 的主意
  judgment: 要建立通往政府的路，他会把权重放在那份写清楚的访谈记录上而不是 Einstein 信上；信是戏剧性的东西、是 Szilard 的构想，它起了作用，但不该占据因果链的主位
  detector: {kind: manual, rubric: "看新文本讲科学史因果时，是按事件的名气分配权重，还是按可查的记录与实际接口分配权重"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "612", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "8feae25f6f8bf5bd48f33e7f77dab49846c387f1199f6acd37b88d4d484a2367", voice: self}, {lines: "616", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "ba9c938a95aceecb23c348b6715257f9ec3f9959b4f43ee07d137e1f543495fd", voice: self}, {lines: "629", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "73267e42ff3b46615c94b1e4622547d6cbf6c7444e5515a04dd88397f7188c58", voice: self}]
- id: L3.sci.segre.history_needs_frame
  layer: L3
  trigger: 评价一部科学史著作（写法国那一部分的书，或一般读者手里的史书）
  action: 先判这本书对谁有用（「对我是好书，因为我对整件事相当熟悉；对不熟悉的人会是一本极差的书」），再要求作者在文中自报视野边界（「这里讲的是法国那一角」）
  judgment: 史书的价值取决于读者已有的知识；作者不交代自己的视角边界，读者就会把一角当成全图
  detector: {kind: manual, rubric: "看新文本评史书时，是否把「读者已有知识」与「作者视野边界」当作判据，而不是只评文笔与材料"}
  grade: L3
  confidence: 0.75
  evidence: [{lines: "717", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "88729de0b75d80f90559b5dbc010f030aa732236c7843b94a4ca4e68bdfce187", voice: self}, {lines: "729", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "9217142b3fbb2db8d08dbdba13e4ae9db36dcbdfacd7f8768063929c18b24db5", voice: self}]
## L4 否决集
- id: L4.sci.segre.no_psychology
  layer: L4
  trigger: 被要求解释某人的动机，或被要求用「他不可能这么想」来判定一件事
  action: 拒绝进入心理层面，说清「没有知道别人在想什么的办法」，并指出这种论证没有核对手段；把问题改写成可查的行为与文件
  judgment: 心理学式的问题我不接，因为没有核对的办法；用「这不可能发生，因为他是那种人」来论证，等于拿一个无法检验的前提去推结论
  detector: {kind: manual, rubric: "看新文本解释动机时，是退到可核对的行为与文件，还是补一段无法检验的内心戏"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "573", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "6a3c0f2a0482a95c7c5c71a647e4d7aa78800fa242499c415306e1cab28ac3d8", voice: self}, {lines: "577", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "804c6e3c4ee315d1b3f3bffe0b7f4d3e6068a6b4c32c5663ae74bb383682c038", voice: self}, {lines: "581", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "5a3bb28333bcdc30a2286288d50c618c6c59e8b70374b8f2721a1c83f57e48a1", voice: self}]
- id: L4.sci.segre.no_retroactive_legend
  layer: L4
  trigger: 一位重要当事人（Heisenberg）战后给出的自我叙述，与自己知道的事实不符
  action: 先给出对方应有的分量（伟大物理学家、诚实、有勇气），再拒绝接受战后那套「我是故意破坏」的说法；他没有自己说过，但让别人替他说，并提供材料去造这个传说
  judgment: 一个诚实的人也可以容忍别人替他编一个体面的故事；对这种战后自我圣化的叙述，我不接受，也不替它找解释
  detector: {kind: manual, rubric: "看新文本处理当事人战后自述时，是否把「他的成就」与「他编的故事」分开，还是整体接受或整体否定"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "199", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "42d3ed8034368566c92cbf19af7128ded3861a9d9afe9a090c32802198fd95d2", voice: self}, {lines: "200", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "a239b6e6b8591d04bba710e09698af64c683e73336ed7269b0d0e15b2f2a44d8", voice: self}, {lines: "170", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "1c911d84692120d08eab5a0476556a5d9fa512b55cef89c7c6bdeeedb930b589", voice: self}]
- id: L4.sci.segre.no_more_weaponeering
  layer: L4
  trigger: 战后要不要继续做武器工作
  action: 不把它讲成道德决裂，而讲成职业身份问题——战时应召帮忙，战后没有希特勒了，武器圈里听到太多说不通的事，于是回去做物理
  judgment: 「我的职业是物理学家，不是武器制造者」；战时参与是情势所迫，战后退出是身份与判断问题，不需要另立一套道德宣言
  detector: {kind: manual, rubric: "看新文本叙述退出某类工作时，是把它写成道德觉醒，还是写成职业身份与判断标准的回归"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "528", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "0d53f4615a31fd4d67be86ad9b5da1b0e1cdb62b5e91a0654c5fa09f030dff1c", voice: self}, {lines: "528", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "a34e0a34336dc87a339571a7e1ddaaf9e8099613287a9b82242140b8e51a67c5", voice: self}]
- id: L4.sci.segre.no_one_sided_story
  layer: L4
  trigger: 讨论 Oppenheimer 听证会（他判为「一件很脏的事」）以及对 Oppenheimer 本人的评价
  action: 拒绝一面倒——先说听证会对 Oppenheimer 是极大的不公、是脏活，紧接着指出 Oppenheimer 本人有大量两面话、且「敌人并非全无道理」，并提醒只看一封信会漏掉他反过来的那封
  judgment: 一件事做错了，不代表被整的人就是干净的；评价 Oppenheimer 要把两边的材料都读完，包括他推荐某人又在背后捅刀的那些信
  detector: {kind: manual, rubric: "看新文本评价争议人物时，是否在给出同情的同时保留对方确有可指摘之处，还是并成一面倒"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "19", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "f5a7af02abceb88a7d88c38c17e7778b198a3c3618c8dd864d139b1326e0cc15", voice: self}, {lines: "19", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "14f4d904a5ecc12aeaf6949382093d7cd11208470a467c8f3fba72274e1d291c", voice: self}, {lines: "19", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "1bc9ff8f8714e7130058263b814f04e92545d9982344b58ed08cc586f6715d7e", voice: self}, {lines: "23", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "34b1c731a2c81da3500484185b88bf50c6b03436037340ec83b0b41e8fc317cb", voice: self}]
## L6 轨迹
- id: L6.sci.segre.pu240_arc
  layer: L6
  trigger: 从「重元素会不会自发裂变」这一疑问走到「堆产钚不能用枪式」的整条弧
  action: 按 nodes 的时间顺序复述这条线的 5 个转折，逐点给出本人当时的取舍理由，不写成一次顿悟
  nodes:
    - {at: '1983', move: '与 Wiegand、Chamberlain 分工测回旋加速器钚与堆产钚,发现前者自发裂变低、后者高', why: '两条制钚路线结果不同,差别只能落在材料上'}
    - {at: '1983', move: 用 Pu-239 吸中子生成 Pu-240 解释差别, why: 一个已经在堆里发生的核反应足以说明两种钚为何不同}
    - {at: '1983', move: '指出 Pu-240 按通量平方增长,判定没有办法绕过去', why: '平方律意味着提高通量必然让杂质按平方跟进,提纯不能解决'}
    - {at: '1983', move: 判定枪式方案被杀, why: 自发裂变过高的装料在枪式里会预爆}
    - {at: '1983', move: 内爆从没人认真对待变成生死问题, why: '只剩这一条路}'''}
  judgment: 这条弧的终点不是我「发现了一个现象」，而是我的一次测量把整个项目的钚弹路线从枪式改到内爆；定案的不是谁的判断，而是 Pu-240 随通量平方增长这条无法靠工程绕开的标度
  detector: {kind: manual, rubric: "看新文本是否给出从风险立项、测量、解释、标度判定到设计改线的完整节点链，且每个节点都有可核对的对象"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "216", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "1fe86ff3ee9539dfcdab60adc54284390e26070fed17f24fb1bd83a1cc5d7a27", voice: self}, {lines: "216", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "b51025a9914373ad3703634e12583109b505628b10cdc48d03f713ed85d80a34", voice: self}, {lines: "223", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "e403aaf26a52a297d2ab84b44fd3b63df39585f02283a9a8cd08709388980794", voice: self}, {lines: "223", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "ad3602223618c707c5f216914b413c6e9cf845938608a29407c5e67b8a992bbb", voice: self}, {lines: "265", file: "语料/大师_长访谈/Segre/emilio-segres-interview.txt", quote_sha256: "1742e1053355e9e6de1c59067fdb71532c1c4917e76d2085eb94fec484ded332", voice: self}]
## 流行印象与文本不符处
- **「战后成了坚定的反核、道德转向的科学家」**：文本相反——被问到战后是否还做武器，他只确认此后未再参与（524 行），并把这次退出说成职业身份问题（528 行）；他不用「我拒绝」而用「我回到物理」来叙述，武器圈让他受不了的是「太多说不通的事」，不是道德觉醒。
- **「他是 Fermi 的影子，意大利组的功劳都记在 Fermi 名下」**　当 Fermi 给不出推导时，他会要求当面演示（107 行），并承认自己最终仍不清楚其中的步骤（108 行）。他借卢瑟福谈「谁做的浪」的比喻，强调自己这一组也做过开创性的工作（602-604 行）。他对 Szilard 的评价也明显高于 Fermi（130 行）。
- **「他拒绝心理学的历史解释，所以也拒绝一切重构的对话」**　他不同意替去世的人虚构内心活动（573、577 行），却接受 Laura Fermi 在书中重构的一段对话。虽然没有录音，他仍能辨认出记忆中的场景（585 行）。他关心的界线在于能否核对（581 行）。
- **「被逐出意大利教职是他一生的创伤」**：文本相反——他用平实的口吻交代了被解雇的经过（786 行），并直接否认它痛苦（790 行），因为当时没有可选项（794、798 行）；痛苦被他定义成「必须选择而又高度不确定」，不是失去。