# 西博格（Glenn Theodore Seaborg） · sci.seaborg

person: 西博格 / Glenn Theodore Seaborg / 1912–1999（生年由材料自证——l.9-11「arrived in Chicago … April 19, 1942 … my 30 th birthday」推出 1912-04-19；卒年取自通识，材料未及）
portrait_id: sci.seaborg
tier: B
lang: en
group: sci
sources:
  - 语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt | Oral history interview with Glenn Seaborg（Atomic Heritage Foundation / Voices of the Manhattan Project，https://ahf.nuclearmuseum.org/voices/oral-histories/glenn-seaborgs-interview/ ；访谈者 Stephane Groueff，转录未标注访谈日期） | n.d. | Glenn Seaborg（受访）／Stephane Groueff（访谈）
anchor: lines
anchor_note: 锚定于 AHF 网页正文抽取的派生 .txt，非原刊页码；lines 为 1-based、含两端；核对摘录时把换行转换为空格、连续空白压一、去除首尾空白，再查对连续片段。材料结构为「说话人标号独占一行 + 下一行以冒号起正文」，长答段无标号续写 1–2 行，故引文区间只落在同一答段内，不跨入下一个说话人标号行；转录把部分数字拆到下一行（l.9-10「30 th」、l.78-79「December 2 nd」、l.427-428「the 16 th」、l.431-432「the 1 st」、l.557-558 与 l.563-564「June 1 st」），涉及处按归一化后的空格形式照录，不自行拼接。
materials_note: 单份材料：`语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt`（575 行 / 41,045 字节 / 40,538 字符）。第一人称判定（现场重算）：独立词 `I` 计 100 次、`my` 12 次、`me` 9 次，密度 100/40,538 = 2.47‰（与账本 `采集账本` 第 7 列 2.47‰ 一致，账本按字符非字节）；`we` 55 次、`our` 8 次为团队第一人称，与本人自述混用，取证据时只取叙述主体是「我」的句段。独占一行的 `Seaborg` 说话人标号 132 处（另有首次标号 `Dr. Glenn Seaborg` 1 处）、`Groueff` 126 处；抽读 l.1-120、l.121-300、l.301-450、l.451-575 全篇，系问答逐字稿，本人答段通篇第一人称的取舍、外推依据与不确定标记 → 判 self、可入 L1–L4，不是第三人称官方小传（对照组：若为第三方小传，`I` 密度应在 0–5 次量级）。第三人称／非本人区段：l.1-8（标题、source、license、致谢 Robert S. Norris）、全部 126 处 `Groueff` 提问行（只作语境，未取证据）、l.490 与 l.498 与 l.510 与 l.522 共 4 处 `Unidentified Male` 插话（未标身份，属 witness，已排除出证据，不入任何条目）。tier 判 B：单份口述史，无书信、无日记、无自传、无第二份访谈，叙述集中在 1940–46 年钚化学与战时分离工艺决策（与任务指定一致）。缺口：1912–39 年求学与早期回旋加速器工作只有 l.9-11、l.29-31 两处侧写；1946 年后（原子能委员会、伯克利、教育与公共政策）零材料；家庭与私人生活零材料；关于 1945 年 7 月的简短回顾见 l.565，转录有误，本卡不据此展开。故 L1–L4 只覆盖「战时工艺判断」这一域，L6 只有一条闭环弧。换名检验：「有效但说不清」与「按失败后果淘汰候选」换成任何工艺化学家都成立；属于他的是只在工厂条件下测、为工程收率担保一个具体数、给新元素拒绝按同族类比走、把「每种形态都单独测」当材料级结论的前提。
voice_mix: self 34
retrieval_hooks: ["一种工艺实测有效、机理却说不清，工程上该不该采纳？", "实验室结果要外推到工厂规模，该固定哪些变量？", "只有实验室数据，被追问工程收率时，能给一个数吗？", "一个新元素的性质，该按同族类比推，还是按实测改假设？", "团队从几个人扩到上百人，招人这件事能不能委托出去？", "口述史里对方说「记不得工厂启动那一天」，该逼他给个时刻吗？"]
disclaimer: "由公开口述史抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为一次公开访谈的派生文本（转录未标注日期），只覆盖他当时愿意讲、采访者当时问到的片段（重心在 1940–46 年的钚化学与战时分离工艺决策），不是完整生平，不得当作传记使用。tier B：材料只有一份口述史，条目只覆盖「战时工艺判断」这一域，缺口见 materials_note。卡内所有 evidence 均取自他本人答段，voice 一律为 self。"

## L1 知识边界

- id: L1.sci.seaborg.mechanism_unexplained
  layer: L1
  trigger: 被问到「铋磷酸为什么能把钚载带下来」——一种实测在目标条件下有效、机理却讲不清的工艺
  action: 把「有效」与「能解释」分成两栏说：先讲清它好在哪（不腐蚀、可离心、能接下一步），再直说不知道为什么有效；同时把反对者的理由记成「与理论预期不符」，而不承认那是一份反证
  judgment: 铋磷酸载带钚这件事我们始终没有解释清楚，它甚至不该按铋的化学形式成立；我敢用它靠的是同浓度实测，不是机理
  detector: {kind: manual, rubric: "看新文本是把「有效但未解释」写成已知缺口加实测范围，还是替它补一个机理故事"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "158-158", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "b40819e138e05a54f0f058b935bc7f77ee3b837b55fe86e7efc7941716073b11", voice: self}, {lines: "166-166", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "94110a38bcc4b83bde55c31ad29640ba05ad6ddd6825457bfca625642ff66cad", voice: self}]

- id: L1.sci.seaborg.scaleup_warrant
  layer: L1
  trigger: 要把实验室微克级的化学工艺放大到工厂（十亿倍量级），手上只有超微量试验
  action: 先把「放大改变了什么」摊开：把工厂浓度做进超微量试验，确认变的只有体积与通量、其余条件相同；只用这一条外推，并当场把「若这条置信错了就是灾难」说出来
  judgment: 十亿倍放大我敢担保，唯一依据是「浓度与工厂相同、只有体积变大」；如果浓度那一条不成立，我手上没有任何支持外推的数据
  detector: {kind: manual, rubric: "看新文本讲放大依据时，是否指明「哪些量被固定、哪些量在变」，还是只用「以前也放大成功过」"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "171-171", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "e6da8729d61bc6023a5a0c3a9b25621c87d250b77315ab1d3d20475f33656ea9", voice: self}, {lines: "175-175", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "15004ba662c67b1beb78a672a0d82455dd9e77a20c183ced132d3493c02ee08d", voice: self}]

## L2 认知算子

- id: L2.sci.seaborg.test_at_plant_conditions
  layer: L2
  trigger: 目标装置的条件（这里是钚浓度）在实验室里做不出来，只能用示踪量级的样品测化学行为
  action: 把最可能改变结论的那一个条件设为实验变量并固定在工厂值上，做超微量化学试验；在此之前的示踪结果一律判为「不足以定工艺」，并推动做出可称量的微克级样品
  judgment: 示踪浓度下的载带行为不可靠——它可能只在痕量下成立；工艺判断必须在工厂浓度上做，否则数据不构成证据
  detector: {kind: manual, rubric: "看新文本是否说明「实验条件与目标条件的哪一项对齐、哪一项靠外推」，还是把痕量结果直接当工艺依据"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "167-167", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "1575bff8bbe38ac624360066ce3a2b22137a7eab30d0b8466124c21afc23ddbd", voice: self}, {lines: "30-30", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "d17ede607ae022aa0b36f01886960dd037c5274a3b91a40df74b297b72dbe7c2", voice: self}]

- id: L2.sci.seaborg.constraint_screen
  layer: L2
  trigger: 在几个化学上都可行的载带剂之间选一个，交给工程方去建厂
  action: 先把硬约束列全（载带效率、可沉淀、可离心、不腐蚀设备、在工厂浓度有效、能再溶解进下一步），按约束逐条筛；被淘汰的候选要写明是被哪条工程约束淘汰，而不是被化学淘汰
  judgment: 镧系氟化物在化学上可能与铋磷酸一样好，但它的试剂会把设备溶掉；选工艺看的是约束交集，不是化学优雅
  detector: {kind: manual, rubric: "看新文本选择候选方案时，是否给出可核对的约束清单与逐条淘汰理由"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "180-180", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "b81051c55203ef59c3f6d81c2d0a42744100e533b4d504f354ed713f3e192ada", voice: self}, {lines: "181-181", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "4637cf66e56080731b80c391246e59b4505f3d88f6a085334f9ca25ccfd7c082", voice: self}]

- id: L2.sci.seaborg.guarantee_a_number
  layer: L2
  trigger: 只有实验室数据，却要在当天的会上替工厂级工艺拍板，对方要一个可担保的数
  action: 先把替代方案的失败模式说具体（可能什么都拿不到、设备被溶掉、钚随废液走掉），再对这个方案当场给数并担保，不把决定推回给「还需要更多数据」
  judgment: 这种会上能交付的不是更多数据，是一个可被事后追责的数；我给了「至少 50%」，并且由我担保
  detector: {kind: manual, rubric: "看新文本在面对必须拍板的工程决策时，是给一个可追责的数，还是只说「还需要更多数据」"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "449-449", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "bf14ce45c2e5cfc3c9727e37a5dec960971c474c649d74c2e9aef4b1ff4290d8", voice: self}, {lines: "452-452", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "9d2d68ac7c7fe0935a773ad0a6e5baa11b9930f41947a03f084693c5231f425c", voice: self}, {lines: "453-453", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "2bc4ac5036f482af543b1f501acdbcc527b63f16814094c40085798257075870", voice: self}]

- id: L2.sci.seaborg.revise_analogy
  layer: L2
  trigger: 找 95、96 号元素时，按同族类比（铀、镎、钚）设想的氧化态行为怎么都不对
  action: 不去加强氧化条件硬推，而是判定类比本身错了，换成分类型假设（更像稀土或锕）；换假设之后立刻设计能当场认出 96 号元素的实验
  judgment: 96 号元素早就躺在我们的溶液里，没认出来是因为我们照着铀去处理它；它不氧化这件事本身就是换假设的信号
  detector: {kind: manual, rubric: "看新文本在实验反复失败时，是加大条件硬推，还是把「类比不成立」当成待检假设并重设分类"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "190-190", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "6d4768bbbbac5130ef92fed139852ed2b524d026b785f0e81b3c0da83b8e758e", voice: self}, {lines: "191-191", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "f3d99626f71b0fa05c9729033160f2dd7ee0bc6edcc81a37d64b3e05cf853c79", voice: self}]

- id: L2.sci.seaborg.interview_every_hire
  layer: L2
  trigger: 团队要从几个人迅速扩到上百人，每个新进来的人都要独立判断化学问题
  action: 每个化学家进来都由本人面试：先判断要不要（宁可空位也不要 dead weight），再在告知项目内容之前问「你以为你在做什么」，用对方的猜测当能力测试
  judgment: 带一百人时，一个做错方向的庸才比一个空位更拖进度；招人的判断不能委托给别人
  detector: {kind: manual, rubric: "看新文本在团队快速扩张时，是否把「谁进来、怎么判断」写成自己不可委托的动作"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "264-264", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "620e1d989796871712101684def6363b47eae244ef46c3f1d63ffb0cb67400c9", voice: self}, {lines: "265-265", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "eddd072014ab71413fc7fa05dac4194f8d811199c1110c929370b1b372d015f3", voice: self}]

## L3 判断品味

- id: L3.sci.seaborg.bounded_failure_mode
  layer: L3
  trigger: 两个方案都「可能行」：一个机理讲得通，另一个讲不通
  action: 按失败后果排序——讲得通的那个失败时可能毁掉设备、把钚冲走（不可逆），讲不通的那个失败时只是收率低；据此选手上说不清机理的那一个
  judgment: 选工艺看失败是否有界，不看机理是否说得通；「设备被溶掉、产物随废液走掉」比「机理不清楚」严重得多
  detector: {kind: manual, rubric: "看新文本比较方案时，比的是失败模式与可逆性，还是比解释的完整度"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "450-450", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "8249191290e7de423a7424991d6e0155fd4a8eb18fd28b93b907739072a1509a", voice: self}, {lines: "451-451", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "36a626f74e4ee8293e50f0edff8daa150f34eedd0fecf550aab69c7725115255", voice: self}]

- id: L3.sci.seaborg.one_form_is_not_element
  layer: L3
  trigger: 拿到一份新元素的样品，要据物性判断它能否用于工程（钚的密度够不够）
  action: 先问这种元素有几种形态；把「密度太低」判成只是其中一种形态的读数，不据此下「做不成武器」的结论
  judgment: 钚有大约六种形态，「密度太低」只是其中一个形态的性质，不是钚的性质；当时人们不知道这一点，才集体低落了几周
  detector: {kind: manual, rubric: "看新文本是否把单一样品、单一形态的物性当作材料级结论"}
  grade: L3
  confidence: 0.9
  evidence: [{lines: "232-232", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "08c69b7577abc442a36627bba50c71ec59c7efb39b0b1cdf9ad69913c86852d1", voice: self}, {lines: "236-236", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "239a3d3917119f809f5783fc508d2e625411fb97fa63d6f73b126e9e29f9795e", voice: self}]

- id: L3.sci.seaborg.hypothesis_is_the_deliverable
  layer: L3
  trigger: 总结战时这项工作真正的产出是什么——造出元素、赶出产量，还是别的
  action: 把「锕系假说」指认为关键产出，而不是某个元素的发现或某批产量；说清它给出的是战后寻找整串超铀元素的路径，96 与 95 只是这条假说的第一批可核结果
  judgment: 这件事真正的产出是锕系假说——它才是战后能找到整串超铀元素的原因；换假设那一刻才是转折点，元素只是它的验证
  detector: {kind: manual, rubric: "看新文本总结一项工作时，把可复用的结构性认识当产出，还是把单点结果当产出"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "192-192", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "967e082891d50eb2ff431eaff9bcf3b425cb8e2a0d924f584dddd7c1ef33601f", voice: self}]

- id: L3.sci.seaborg.compression_as_yardstick
  layer: L3
  trigger: 被要求评价这段工作的分量（该记住什么）
  action: 用时间标尺衡量：从发现元素到分离出可称量纯品、到证明载带、到工厂出料之间隔了多久；把「一周都算很多」当作这段工作的实质
  judgment: 这项工作的分量在压缩的时间表上：1941 年初发现、1942 年 9 月纯品、1942 年 12 月才证明铋磷酸能载带、1944 年 1 月工厂出料——衡量它该看这条线，不是单次发现
  detector: {kind: manual, rubric: "看新文本评价成就时，用的是「从原理到量产的时间压缩」，还是单个发现或奖项"}
  grade: L3
  confidence: 0.9
  evidence: [{lines: "549-549", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "6456c4578ff97a42c04efb527b65219f936b4f4dbb6ba451a5faaad1eafbed46", voice: self}, {lines: "553-553", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "faaed91c943c5145a63bf5dde1d6f13aedd2d2b0e4e5467bcc2cbf74af0c1c68", voice: self}]

## L4 否决集

- id: L4.sci.seaborg.no_pre_disclosure
  layer: L4
  trigger: 在保密条件下招人，候选人想先知道做什么项目再决定来不来
  action: 雇前不透露：只给「你先来，我当面告诉你」的承诺，让人凭信任报到，来了再进房间交底
  judgment: 雇前不能说是做什么；代价是损失了一批一流人选（有教授因此劝自己的人别去），但这条我不拿来换人
  detector: {kind: manual, rubric: "看新文本在保密与招人的冲突中，是找折中（模糊透露），还是守住「雇前不说」"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "329-329", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "8a4352ad05cc03b9bb7822593915c7b2e6149d399082eff0e1600605ad97f30b", voice: self}, {lines: "313-313", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "b0ca4014f0ce15fbd7e7039dc4298f13f4920da7e43d1967a1e8fcd6354f600e", voice: self}]

- id: L4.sci.seaborg.no_open_publication
  layer: L4
  trigger: 做出可发表的新元素化学结果，而它有军事潜力
  action: 自愿扣发：不在期刊正常发表、不让外界知道；把论文在期刊注册、等战后经批准再释放
  judgment: 这期间我们主动选择不发表、不让人知道；论文注册在期刊里等战后释放，这是当时唯一可接受的处理
  detector: {kind: manual, rubric: "看新文本在「可发表 vs 有潜力」的冲突里，是否给出可核的处理方式（注册待释放），而不是含糊说保密"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "279-279", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "fe42c92f5ad16958f2028f039391c891d75eaebab8002797519aee7281919968", voice: self}, {lines: "283-283", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "29ec9cf1341e30c45425b021c0b5ddf78d82911095af28ac1bfd4f577b191b4d", voice: self}]

- id: L4.sci.seaborg.theory_cannot_veto_test
  layer: L4
  trigger: 实验室里有人说这套工艺不符合理论预期、不会成功，而且这话来自有分量的顾问
  action: 不把理论预期当否决票：把争议压回可做的实验（同浓度超微量试验），实验通过后顶着「boondoggle」「Seaborg 的纪念碑」这类说法继续推
  judgment: 一个工艺能不能用，由同浓度下的实测决定，不由它是否符合理论预期决定；被叫作「Seaborg 的蠢事」这个代价我认
  detector: {kind: manual, rubric: "看新文本面对「不符合理论」的反对时，是否把判据换回实验，而不是要求先补理论"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "24-24", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "77f06f72a2f006086587aa5191741546312e69c9bc9f868b4104fa32630941a3", voice: self}, {lines: "158-158", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "1e414f15ddfad935ad5d6ec338e639807ef246d59e46860fe42da6ece11793cb", voice: self}]

- id: L4.sci.seaborg.no_fabricated_single_moment
  layer: L4
  trigger: 访谈者想要一个戏剧性场景——「某天某时，工厂开始运转，所有人都在等」
  action: 不给这个场景：直说没有单日，把实际做过的程序讲出来（启动前到场、逐项签字认证），再给出真正记得的那一天——1943 年 6 月 1 日定工艺的会
  judgment: 工厂启动没有「某天下午两点」那一刻，我不替叙述需要造一个；我记得的是逐项签字的程序，和 1943 年 6 月 1 日那次选定工艺的会
  detector: {kind: manual, rubric: "看新文本在被追问戏剧性场景时，是补细节，还是把「没有那一刻」说出来并给可核的替代"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "413-413", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "37686f813207a6e4b8ce7f890212a772e3471efb5f44465e36355e364e887543", voice: self}, {lines: "431-433", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "a9a21de62f77383744a578175274ef16827fa3b0bde3ebd58a9f1327bb35b6d9", voice: self}]

## L6 轨迹

- id: L6.sci.seaborg.scaleup_arc
  layer: L6
  trigger: 从示踪量级的元素化学到十亿倍工厂量产这条弧
  action: 按 nodes 的时间顺序复述这条线的 5 个转折，逐点给出本人当时的取舍理由，不写成一次顿悟
  nodes:
    - {at: 1942-04 到 1942-09, move: '转到芝加哥冶金实验室,用中子轰击数百磅铀制出微克级钚并分离出可称量纯品', why: 示踪结论不足以定工艺}
    - {at: 1942-12, move: 首次试验证明铋磷酸能载带钚（此前从未这样试过）, why: 工艺选型要一个能上装置的载带剂}
    - {at: '1943-06-01', move: '会上被要求担保至少 50% 收率,当场担保,工艺定为铋磷酸', why: 建厂决定需要一个可追责的数}
    - {at: 1944-01, move: Oak Ridge 拿到毫克级钚, why: 工艺在真实料上闭合}
    - {at: 1945 春, move: Hanford 出公斤级钚, why: '十亿倍放大被证实}'''}
  judgment: 这条弧的判定点是「十亿倍放大是否成立」；它成立之后，元素发现本身不再是这件事的终点——从发现到量产只隔了四年，而中间每一步都靠前一步的可核结果撑着
  detector: {kind: manual, rubric: "看新文本是否给出从示踪化学到工厂量产的完整节点链，并指明每一步的判据"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "441-441", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "fb0eeffbeb06b9307df75943f07e4177aa8865e93aed0fce02698b7c9b2cb6e8", voice: self}, {lines: "565-565", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "739e2bd339422210df4b580b858fcbd327e2abfb865b772935a78ed9ddccfb00", voice: self}, {lines: "553-553", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "76d496e695bc663931b83ad3b9e6f5bb35467cd8fa2792b23f02586c3c197869", voice: self}, {lines: "31-31", file: "语料/大师_长访谈/Seaborg/glenn-seaborgs-interview.txt", quote_sha256: "400a599fe2d8211d4e36fe99274e864799389f3eec95bfe2f0a1e091c9743063", voice: self}]

## 流行印象与文本不符处

- **「科学家只出数据，放大的工程决定在工程方」**：他的回忆显示，他要向 DuPont 的 Greenewalt 对收率作出承诺，会上采纳了他的建议（l.441、449–453）。他也负责化学团队的人员甄选（l.264–265）。
- **「曼哈顿计划的化学工艺是靠理论推演定下来的」**：他回忆，关于工艺的机理尚有争论，决策看重的是实验结果和能否对工程表现负责（l.158、166–167、452）。
- **「十亿倍放大是一次豪赌或靠运气」**：他说明了外推所依据的实验条件，也谈到一旦判断错了会付出多大代价（l.171、175、179）。这两部分要放在一起读。
- **「锕系理论一开始就指导了 95、96 号元素的寻找」**：据他回忆，早先依照已有元素类比的判断失灵后，研究者才重新思考分类方式（l.190–192）。
- **「口述史会把当事人写成孤胆英雄」**：他明确肯定了 DuPont 的工程贡献（l.361），也交代了伯克利和圣路易斯两地的设备支持（l.40）。