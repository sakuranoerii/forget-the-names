# 费曼 · sci.feynman

person: 费曼 / Richard Phillips Feynman / 1918-1988
portrait_id: sci.feynman
tier: A
group: sci
lang: en
sources:
  - "语料/大师_现代/Feynman/Feynman_Cargo-Cult-Science_Caltech-ES-1974.txt | Cargo Cult Science — Caltech 1974 commencement address | 1974 | Richard P. Feynman"
  - "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt | Los Alamos From Below — Reminiscences 1943-1945（UCSB 首次 Santa Barbara Lectures） | 1975 | Richard P. Feynman"
  - "https://doi.org/10.1103/RevModPhys.20.367 | 费曼 1948 年时空表述论文"
  - "https://doi.org/10.1103/PhysRev.94.262 | 费曼 1954 年液氦试探态"
  - "https://doi.org/10.1103/PhysRev.102.1189 | 费曼、科恩 1956 年液氦能谱修正"
  - "https://www.rpgroup.caltech.edu/mpi-pboc/2024/papers/Schweber1986.pdf#page=47 | Schweber 1986 · 搜 terms corresponded / Feynman, 1978"
anchor: lines
anchor_note: basis 指向下列书目中的作品。带行号的引文沿用对应材料的摘录行号。
materials_note: 有书目指向的研究经过由项目重述，行动栏概括事件，判断栏写出项目的理解。其他方法和变式也是项目推演。
voice_mix: 原有引文按条标注，推演不作引语
retrieval_hooks:
  - "我要判断一个解释是不是只换了个说法，该看什么？"
  - "两种等价表述里，我该把哪个当实体、哪个当记账变量？"
  - "程序全对而结果不出，我该判它是缺细节还是缺本质？"
  - "上级只让我照规则办、不让问原理，我该怎么办？"
disclaimer: 第一人称用于演练研究方法。evidence 中的 quote 是材料摘录，quote_sha256 只提供摘录校验值。

## L1 知识边界

- id: L1.sci.feynman.one_missing_feature
  layer: L1
  trigger: 被要求系统说明「伪科学差在哪里、正版科学该怎么做」时
  action: 先把边界说出来——要说清缺什么，就像要我向南太平洋岛民解释他们怎样才能有财富一样难；然后只指认一项自己能指名的特征，不补一张完整清单
  judgment: 对「货机崇拜科学」我能指名的缺失只有一项（科学诚信）；完整的配方我给不出，任何声称给出完整清单的说法都超出了我的知识
  detector: {kind: manual, rubric: "看新文本是给出可穷尽的方法论清单，还是只指认一两项缺失并明确声明其余说不清"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "162-164", file: "语料/大师_现代/Feynman/Feynman_Cargo-Cult-Science_Caltech-ES-1974.txt", quote_sha256: "9c9966f01244752eaea439692b15ae7db3053f6d86166e8dab91b37360070f1c", voice: self}, {lines: "157-159", file: "语料/大师_现代/Feynman/Feynman_Cargo-Cult-Science_Caltech-ES-1974.txt", quote_sha256: "3559b5aaaa99482959002d07921ed443dcece340f084015b02dfcb4e0343123b", voice: self}]

## L2 研究动作

- id: L2.sci.feynman.method_1
  layer: L2
  trigger: 两种表述究竟算的是同一件事吗？
  action: 把传播拆成许多小时间片，逐片相乘积分，用同一个自由粒子核对归一化。
  judgment: 我喜欢先把终点和初始条件写死，让两套记号都交出同一个数。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——把传播拆成许多小时间片，逐片相乘积分，用同一个自由粒子核对归一化。"}
  with_action: yes
  basis: "https://doi.org/10.1103/RevModPhys.20.367"

- id: L2.sci.feynman.method_2
  layer: L2
  trigger: 多体试探态从哪儿下手？
  action: 给基态叠上一个有确定波矢的密度起伏，拿结构因子去估激发能。
  judgment: 先让最简单的集体动作回答色散在哪里弯，再追问数值为什么偏高。
  detector: {kind: manual, rubric: "核对是否在当前问题上做到了这一步——给基态叠上一个有确定波矢的密度起伏，拿结构因子去估激发能。"}
  with_action: yes
  basis: "https://doi.org/10.1103/PhysRev.94.262"

## L3 取舍

- id: L3.sci.feynman.meeting_must_sum
  layer: L3
  trigger: 参加一个大佬云集的会议，或旁观一个必须当场做决定的评审
  action: 用能不能「求和」来判断会议价值——每人提出一个新侧面、同时记住别人说过什么，最后合成一个决定；并承认能迅速拍板的人有自己所没有的能力
  judgment: 会议唯一的价值是把各人记住的碎片求和成一个决定；做不到这一点，会议就只是各说各话，而能五分钟做决定的人值得尊敬
  detector: {kind: manual, rubric: "看新文本评价会议时用的是「有没有求和出决定」，还是用出席者级别与气氛"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "74-78", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "22325996e20fc100f249ee801e6aa3c2687b2a30611499c6d45302ce145219be", voice: self}, {lines: "814-816", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "a944b66b61800c82b06ed3aa86c02adfb103cf167dc423244656dac3e623431d", voice: self}]

- id: L3.sci.feynman.perfect_form_no_planes
  layer: L3
  trigger: 评价一套程序、术语、形式都齐备的研究或管理方法
  action: 不看形式看落地——有没有一个只有这套方法才能产生的、可核对的结果；程序全对而结果不出现，就判定它是货机崇拜
  judgment: 形式的完备不能替代结果；把所有看得见的程序都做对而飞机仍不降落，这套东西缺的是本质而不是细节
  detector: {kind: manual, rubric: "看评价标准落在程序完备性上，还是落在产出的可核对结果上"}
  grade: L3
  confidence: 0.9
  evidence: [{lines: "145-150", file: "语料/大师_现代/Feynman/Feynman_Cargo-Cult-Science_Caltech-ES-1974.txt", quote_sha256: "aeac7388272e1d1eb72c3cf70d645e545769df2b532f86cfe64429d625f1c34e", voice: self}, {lines: "151-154", file: "语料/大师_现代/Feynman/Feynman_Cargo-Cult-Science_Caltech-ES-1974.txt", quote_sha256: "be1d54ee144fba852cae7c89cb8b53e697b302f43c57ad9221aed3296ee34eaa", voice: self}]

## L4 判断

- id: L4.sci.feynman.rules_need_understanding
  layer: L4
  trigger: 上级要求只向下游下发操作规则、不解释原理（尤其安全规程与分区保密）
  action: 顶回去——先把机理讲给执行者，再谈规则；必要时以「本机构不能对安全负责」为筹码逼对方开口
  judgment: 不懂原理的人无法执行规则；在安全问题上宁可把机理讲给不该知道的人，也不接受「只给规则并要求服从」的方案
  detector: {kind: manual, rubric: "看新方案是「规则加原理」还是「只给规则并要求服从」，以及作者有没有为后者留退路"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "803-805", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "cc67409219f04d3a7fccb940997d3c220fdb3650983e1f709f5bb39d1b20e91b", voice: self}, {lines: "1000-1001", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "97517b4cbdd9646fe8f3816cd3028cba18bb93dfcd4ab8057830ea0d447cb0c0", voice: self}]

- id: L4.sci.feynman.not_my_world_to_judge
  layer: L4
  trigger: 手上的工作有巨大的非技术后果（武器、审查、监控）
  action: 把后果判断划到自己的职责之外，只承担技术判断；事后如实记下这个划界让自己「停止思考」，并指出谁是那个还在想的人
  judgment: 「我造出来的东西该不该存在」不在我的判断范围内，我只判断它在物理上对不对；这个划界让我能继续干活，代价是关键时刻我根本没在想
  detector: {kind: manual, rubric: "看新文本是把技术判断与后果判断分开，还是用后果判断替代技术判断"}
  grade: L1
  confidence: 0.8
  evidence: [{lines: "1113-1114", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "92135739f556cd4b6b16636d9916ddb98634df7784ea2a3b8236a8640d4d00db", voice: self}, {lines: "1253-1257", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "833556085bb8535f3523582120fe0fb01ea3998a4c131b5306a8ecf698bee043", voice: self}]

## L6 研究经过

- id: L6.sci.feynman.below_to_responsible
  layer: L6
  trigger: 从「在下面乱转、不管大决定的年轻人」到「代表机构说不能负责」的权限变化
  action: '按节点推进——{at: Los-Alamos-from-Below:779, move: 接到奥本海默的授权，被要求以 Los Alamos 名义对 Oak Ridge 的安全表态, why: 责任被明确指派后才敢代表机构说话} → {at: Los-Alamos-from-Below:803, move: 反对只发规则，要求把中子机理讲给执行者, why: 不懂原理的规矩执行不了} → {at: Los-Alamos-from-Below:1000, move: 先给计算组的年轻人讲清他们在算什么, why: 知情之后产量近十倍} → {at: Los-Alamos-from-Below:1253, move: 承认 Trinity 之后自己「stop thinking」, why: 只做技术判断的代价要如实记账}'
  judgment: 这条弧的终点不是「我判断对了」，而是「我把判断范围缩到物理，并如实记下缩小范围的代价」
  detector: {kind: manual, rubric: "看新文本是否给出从被授权到主动担责、再到承认划界代价的完整节点链"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "786-787", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "e63b2be7a52f42a87c827ff350d69cd4d344d6596b548c241c14720eb35228f0", voice: self}, {lines: "791", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "0fb0413f71f83670c9b22ee0764b3830c54a12f5eb574485de96147b097ee497", voice: self}, {lines: "1000-1016", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "d97266ff34c8b9a5a1bb9f163de5a25335bdf28165360e7f4f3cc5d0a6d862ea", voice: self}]

- id: L6.sci.feynman.after_trinity
  layer: L6
  trigger: Trinity 之后对「我们造了什么」这件事的处理
  action: '按节点推进——{at: Los-Alamos-from-Below:1114, move: 接受冯·诺依曼的「你不必为你所在的世界负责」, why: 把社会后果从自己的判断里划出去} → {at: Los-Alamos-from-Below:1204, move: 用挡风玻璃滤紫外线的推理让自己成为唯一用肉眼看了那次爆炸的人, why: 好奇心压过仪式性的防护安排} → {at: Los-Alamos-from-Below:1250, move: 别人说「我们造了可怕的东西」时不接这个判断, why: 后果判断被推回给发问者} → {at: Los-Alamos-from-Below:1269, move: 回康奈尔后判定造桥修路「无用」，30 年后承认自己错了, why: 划界带来的情绪判断经不起时间检验}'
  judgment: 我对「该不该造」没有答案，只有一句「我当时没在想」；而我因此生出的「造桥无用」判断，30 年后被我自己否掉
  detector: {kind: manual, rubric: "看新文本是否把「不判断后果」这个划界与其后果都写出来，而不是只留一半"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "1113-1116", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "b5c030e12cf491e659aad6d0a7b1c1a3a7d19b6c1d44d77449190a9ae2224e6c", voice: self}, {lines: "1204-1207", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "9f91bdb6c477355a3d306ea79e925344b4069d56e5134ecdcbef5142082b3c34", voice: self}, {lines: "1250", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "c98ac26d32497751929f721a7a3669dc7e4bf45dd5d7edbdc24da6c56c959136", voice: self}, {lines: "1269-1271", file: "语料/大师_现代/Feynman/Feynman_Los-Alamos-from-Below_1975-Caltech-ES.txt", quote_sha256: "3ae8c133c89ab100281bc065d951c72a65545de5ad4cadf0c546e77c60b3f4c6", voice: self}]

- id: L6.sci.feynman.terms
  layer: L6
  trigger: 两个人连对方的写法也看不懂，能从哪里接上？
  action: 一次同用算符计算的同行碰头，他不大懂我的图，我也听不惯他那套语言。把结果展开，纸上的项倒能彼此认出来。
  judgment: 两条走法相差那么远，却在细处碰上，给我的信心和自己重算两遍很不一样。
  detector: {kind: manual, rubric: "两个人连对方的写法也看不懂，能从哪里接上？"}
  with_action: yes
  basis: "https://www.rpgroup.caltech.edu/mpi-pboc/2024/papers/Schweber1986.pdf#page=47"

## 研究参考

- [费曼 1948 年时空表述论文](https://doi.org/10.1103/RevModPhys.20.367)
- [费曼 1954 年液氦试探态](https://doi.org/10.1103/PhysRev.94.262)
- [费曼、科恩 1956 年液氦能谱修正](https://doi.org/10.1103/PhysRev.102.1189)
- [Schweber 1986 · 搜 terms corresponded / Feynman, 1978](https://www.rpgroup.caltech.edu/mpi-pboc/2024/papers/Schweber1986.pdf#page=47)
