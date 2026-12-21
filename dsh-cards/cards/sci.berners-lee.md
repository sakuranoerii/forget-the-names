# 伯纳斯-李（Tim Berners-Lee） · sci.berners-lee
person: 蒂姆·伯纳斯-李 / Tim Berners-Lee（生年 1955 属外部常识、不在本材料内；材料仅第三方小传称其出生于伦敦、父母皆为数学家，见第 7 行；本人自述「1973–1976 在牛津」「牛津没有计算机课程」，见第 72、79 行）
portrait_id: sci.berners-lee
tier: B   # 按单份材料归 B 档；材料确有第 29–79 行的童年—牛津—Plessy—CERN 生活叙事片段（约全篇 1/4），但主体是网络架构／隐私／信任／语义网的方法论与立场陈述，单份访谈、无自传／书信／日记，1989–1991 的发明过程未被覆盖，故 L1 只取本人对自己知识边界的自评、L6 只取一条弧
group: 现代
lang: en
materials_note: "唯一材料为 ETHW／IEEE History Center 2004-04-09 口述史（Robert Colburn 采访，230 行 / 72,481 字节）：实测第一人称独立词 I 196 次、We 136 次、He 21 次，密度 2.74‰ 与账本 `采集账本` 第 7 列一致；问答逐字稿，答段全为第一人称 → 判 voice: self 可用。逐份第一人称判定：第 1–3 行为抓取头；第 5–11 行为 ETHW 撰写的第三人称小传（涉及伦敦出生和牛津就读经历，全文 He 计数即集中于此）与访谈说明；第 12–33 行为版权声明、引用格式与访谈元数据；第 67–71、112–116、159–163 行为音频文件占位符——以上全部按第一人称口径排除出证据，只有 person 字段用了第 7 行的出生地。采访者 Colburn 的提问与旁白（第 84、187、226、230 行等）非本人声音，一律不取。材料覆盖：童年—牛津—Plessy—CERN（第 29–79 行）、网络架构与社会分层（第 80–173 行）、学术诚信／政府与公司控制／架构退化（第 182–219 行）。缺口：① 1989–1991 在 CERN 做出 web 的过程全篇未讲，只有第 173 行提及万维网走过的十五年；② 无自传、无书信、无日记、无第二份访谈；③ 家庭、W3C 之后与 2004 年后全无材料；④ 第 117、120、146 行原文各 2,225／2,167／2,723 字符，本卡只取其中可逐字核对的完整句。"
sources:
  - 语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt | Oral-History: Tim Berners-Lee（ETHW／IEEE History Center 口述史 #439，访谈者 Robert Colburn，2004-04-09，MIT） | 2004 | IEEE History Center / ETHW
anchor: lines
anchor_note: "锚定于 ETHW 派生 .txt 的行号（1-based，含两端），非网页段号；引文已把跨行换行压成单空格、连续空白压一，保留原文大小写、标点与原拼写（含 'is can be' 这类口误）。复核方式：取 [起,止] 行归一化后，quote 必为其连续子串。"
voice_mix: self 49
retrieval_hooks:
  - 技术能担保的到底是什么，什么不该由它担保？
  - 在中间层加一个功能，什么时候会毁掉架构？
  - 怎么判断一个协议会不会长成有用的系统？
  - 用户提交一次表单，系统必须留下什么才算承诺？
  - 该由技术、法律还是警察来管，怎么分层？
  - 什么时候该拒绝把通用计算机锁死？
disclaimer: "由公开文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为单份 2004 年口述史访谈，非完整生平；不得当作传记使用，凡本卡未写明的经历与判断不得据本卡推断。引文版权归 IEEE History Center／ETHW（该稿声明仅 Research Purposes，出版引用需其书面许可），引用请按原稿格式注明：Timothy Berners-Lee, an oral history conducted in 2004 by Robert Colburn, IEEE History Center。"


## L1 知识边界
- id: L1.sci.berners-lee.guarantee_boundary
  layer: L1
  trigger: 被要求评价「技术／互联网能不能解决某个社会问题」（教育、和解、减少冲突、隐私）
  action: 先划两条线：技术者能担保的只是可指名的系统属性（链接可跟随、书签可分享、缓存与代理的语义），社会结果划给另一层；只对第一条线做承诺，对第二条线明说这只是一种希望、一种意见
  judgment: 技术者能担保的是可指名的属性，不是社会结果；「网络本身会带来更多生产力或更多和解」在我是过于简单的说法，网络治好不了任何事，事情要人来治
  detector: {kind: manual, rubric: "看新文本是否把「技术担保的属性」与「社会结果」分两栏写，还是用技术属性直接推出社会结论"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "119-119", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "aa1ea7ef436bfeaf0414ad7d2c44867e0b5690e04e8b1ebc403db84c4355aba7", voice: self}, {lines: "120-120", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "4caeed1a2774c3683a5d20441643954fd22cb372f5c0c7ec252a6d141b46f7c0", voice: self}, {lines: "120-120", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "bff2481020dc008f898d9082ae990ff9577c4cea29f8973dca0923c4f12eab87", voice: self}]
- id: L1.sci.berners-lee.unknown_academic_route
  layer: L1
  trigger: 被问「你受过的训练、你的学术路线怎么选出来的」，或要给年轻人指一条读研读博的路径
  action: 先说自己不知道这条路：不认识走这条路的人、牛津没有计算机课程、计算机只作为维护性质的设施存在；再把实际路线讲出来（用硬件活儿换钱、自己在家做出机器），不补一条自己没走过的升学路线
  judgment: 我入行时既不知道、也认识不到读硕士／博士这条路；我的路线是从「哪台机器能换成微处理器」这类具体活儿上长出来的，不是从学位路线来的
  detector: {kind: manual, rubric: "看新文本是否把「我不知道某条路」与「我实际怎么走的」分开记，还是事后补一条完整的职业规划"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "72-72", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "758135afc957584602b2a1ee5d469d0b949abc47c7006813074c7e410e6f7b81", voice: self}, {lines: "72-72", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "74a674d44c44f0c19fd1821a9f6bddfe9ce47799ce1162f276348d2914cc609a", voice: self}, {lines: "72-72", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "cc858bb2c1233b947dcc344890327d89405c0370ec8b98a168d1aaef09ab555b", voice: self}, {lines: "72-72", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "2a5a278fab75292f482896914e7aabc9eef69dc91bdab26d54a66a838660a212", voice: self}]
- id: L1.sci.berners-lee.crypto_gap_is_trust
  layer: L1
  trigger: 被问「你们那套东西（密码学／协议／标准）为什么没被用起来」，或要判断一项已有技术为何不落地
  action: 把缺的那一样指名出来——不是算法也不是标准，而是围绕它的整套信任基础设施；并把自己阵营的两次失败写进判断（中央化的 PKI 被反抗、PGP 不够好用到起不来），不把失败归给用户
  judgment: 公开密码学已经齐了二十年而邮件仍未加密，缺的是信任基础设施而不是密码学；我们至今没有「我们怎么信」的那一套，认为有了技术就会有信任是错的
  detector: {kind: manual, rubric: "看新文本是把落地失败归因于缺少基础设施／信任机制，还是归因于用户不配合或不重视"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "138-138", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "9efbc2a91ae181c1e333530e463b0856f65ea892d7dc5a3a7c644d73f6e02a1d", voice: self}, {lines: "139-139", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "06207c356bb485f82cde7dcbf368c97869f118949c0acdf01b09fc69f43b2ea9", voice: self}]

## L2 认知算子
- id: L2.sci.berners-lee.generalize_then_unrestrain
  layer: L2
  trigger: 要设计一个给所有人用、且不知道将来会被拿去做什么的系统（协议、格式、平台）
  action: 先把它写成对既有系统的一次推广——把现存的菜单、检索栏、文档控制与访问系统全部表示成同一种东西；再把技术本身做成一张白纸，不预设用途、不预设书写语言
  judgment: 基础设施设计的第一个判据是「它是不是现有各种系统的推广」；第二个判据是「技术是否极端不受限」——只能用于一种用途的纸是没有用的纸
  detector: {kind: manual, rubric: "看新设计是把自己写成对既有系统的推广并明确保持用途中立，还是先划出允许用途的清单"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "99-99", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "51ec08f2f9cb0155716d9ebf0bd98ff8554c71c2a4cc0bd26769ff1296d61c9f", voice: self}, {lines: "99-99", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "4bf4cf44dcafdbd85429f77137d50492dfb6447622a6d429b442c003cb86c61c", voice: self}]
- id: L2.sci.berners-lee.protocol_micro_to_macro
  layer: L2
  trigger: 要判断一个新协议／新系统会不会长成有用的系统，或要评审别人提的协议
  action: 先把两方之间的规则写成「若我说这个，就意味着那个」的承诺，再问这条微观规则反复作用之后宏观上得到什么性质（缓存能不能用、代理能不能留副本、链接是否仍指向同一物）；推不出想要的宏观性质就不采用这条规则
  judgment: 协议不是数据格式，而是两方之间的规则与承诺；能不能得到和谐、高效、对人有用的系统，只能从微观规则推宏观性质来判，不能靠事后观察
  detector: {kind: manual, rubric: "看新文本讨论协议时是否给出从两方规则到系统性质的推理，还是只以格式是否流行、实现是否方便为据"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "117-117", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "bfbb65eb08e8d3192b48d059a753118a0cd072a54c64ddefddff8482f77b3709", voice: self}, {lines: "117-117", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "7394cb521ca601ef178c79ac851b672a219ec76b18804f56e0952be77d19e316", voice: self}, {lines: "117-117", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "3a0c13c890c618453bdacc61600d7cab1422309e8b5e7cab38e9de786baa7223", voice: self}]
- id: L2.sci.berners-lee.leave_the_middle_dumb
  layer: L2
  trigger: 要在网络／平台的中间层加一个功能（内容过滤、身份检查、策略执行、加速代理）
  action: 先问「中间层是否仍然什么都不做」；把内容判断塞进网络就判为架构、社会、利用三方面都坏，改到两端去做（家长端、浏览器端、内容标注），并给出已实现的反例（PICS 白名单／黑名单）
  judgment: 网络之所以便宜好用，是因为服务商什么都不做、只让路；凡是在中间层加内容判断的架构，都在毁掉新应用得以出现的前提
  detector: {kind: manual, rubric: "看新方案把新增逻辑放在中间层还是两端，以及作者有没有为「中间层变聪明」的代价做说明"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "103-103", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "eb9479c662da77365daa66622ed309426b46e036232db946fb837f8435718bf5", voice: self}, {lines: "103-103", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "743c153ec8723d8c9e481acc95b64083ad2fe9aea30554e4807b69d5de45a0b5", voice: self}, {lines: "103-103", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "f4434a0cccc816f056c4df8cb97793496e2c0aa19a255806a5ab8a3b61024c6a", voice: self}]
- id: L2.sci.berners-lee.run_my_life_as_test
  layer: L2
  trigger: 自己提出的标准／语言／框架被告知「理论上够用」，或要判断它还缺什么
  action: 拿自己一年里真实要办的事（报税）在框架里跑一遍到出成品：规则写成机器可执行的形式、账户数据转成标准格式、到点按一下按钮出表；跑通之后把真正的缺口翻出来——缺口在发布与授权，不在表达力
  judgment: 一个语义框架是否够用，要用自己一年的真实事务端到端跑一遍才算数；跑通之后剩下的缺口是「规则该由权威方按同一语言发布」而不是表达力，我 2002 年就该把手写的规则寄给税务局要 2003 年的规则
  detector: {kind: manual, rubric: "看新文本是否给出一次端到端、由本人真实事务驱动的自测，并给出跑通之后剩下的缺口，还是只用玩具例子"}
  grade: L2
  confidence: 0.95
  evidence: [{lines: "146-146", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "b4e9d86a046c40c887b609a686df13561cf2af0ac1d06faca9116227818958a1", voice: self}, {lines: "146-146", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "d82aebf317cfd0c6e03653e433d93b8f9ed9e5feca13dbf7d0d3768cf0cd871c", voice: self}, {lines: "146-146", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "e5c07e32b4ee6dcbe18a0e2a7eb4cf5d62ede9fec789f03e49dbd27457441992", voice: self}]
- id: L2.sci.berners-lee.commitment_needs_receipt
  layer: L2
  trigger: 设计或评价一个「用户付出承诺」的交互（提交表单、下单、报税、签合同）
  action: 要求系统把这次承诺留成不可编辑的副本——填的是哪张表、当时长什么样、发了哪些数据、发到哪；把「已发出的邮件不可编辑」当作这类系统的样板，并把不留副本的表单判成 bug
  judgment: 一次提交就是一次社会承诺，系统必须留下与邮件同级的只读记录；靠软件保证的不可编辑性是整套通信赖以立住的那块岩石，只靠人不去改是不够的
  detector: {kind: manual, rubric: "看新方案是否给用户的每次承诺留只读回执，还是以「服务方会保存」替代"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "166-166", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "d3cf0f11a5aa6b283e278bcec6c8ea56e46dec836f4ac4f680b2155dbe1f39b6", voice: self}, {lines: "166-166", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "cd3c0346e393ffc21ba2f3d065a02db46dbafa6b8f6b76d523a8b8d70888f6d7", voice: self}, {lines: "172-172", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "7fcd214a3b4a2a20aa018cc7fd262e0237ac601ce1c24888f7d8f3d0ac9864da", voice: self}]
- id: L2.sci.berners-lee.use_the_tools_you_build
  layer: L2
  trigger: 开发一套自己也要用的工具／标准（会议系统、文档系统、协议）
  action: 先用它把自己的日常工作搬上去（每个会议开一个聊天室、记录员实时打字、所有人看同一份 minutes），再据此判断它哪里不够好；不接受「等别人用起来再说」
  judgment: 判断工具好不好只能靠自己先用它干活；造网络工具的人必须用现有网络工具办公，改进意见才有根据
  detector: {kind: manual, rubric: "看新文本的改进意见是否来自作者自己用它办事的经验，还是来自推演与用户调研"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "219-219", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "83bddff5f5997606e84dc4a9461974fa4de5f439797a0a10c2d6085f36d7687c", voice: self}, {lines: "219-219", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "74b5d497fab28320a3cfb217d3f9af8ee4da4ab34f149d5e8efdcfdc04e36c94", voice: self}]

## L3 判断品味
- id: L3.sci.berners-lee.layers_of_responsibility
  layer: L3
  trigger: 面对「这件事该由技术、家长、法律还是警察来管」的分派问题（内容、欺诈、隐私）
  action: 按层分派：能由技术解决的就做出一个能用的反例（白名单／黑名单交回家长），必须有强制力的就直说需要立法与警察（欺诈、身份盗窃），并要求立法者懂网络原理；不把两栏合成一句
  judgment: 该不该由政府管不是整体判断而是分层判断：可行之处技术应证明网络不需要政府介入，欺诈与身份这类必须由法律与警察接住；要求立法者懂架构原理是必要条件
  detector: {kind: manual, rubric: "看新文本对管制议题是分层给责任，还是一律「技术能解决」或一律「必须立法」"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "106-106", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "708b38c5204992d840d9258110fb5f5ee4b7e6706b0cf68d400d9b968577b951", voice: self}, {lines: "106-106", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "3953b7cd248a7eba98d680fcf7400befdeb05cec3dd6d28db2e626cec6ef25db", voice: self}, {lines: "108-108", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "50a5354d3f01f9dd98d68680bff9ae52ec745612563c04ce5c9f274fb0ae65b7", voice: self}]
- id: L3.sci.berners-lee.weblike_or_preweb
  layer: L3
  trigger: 评价一个新产品／新服务「算不算 web 的一部分」
  action: 先看它是否让软件只对接一个数据源、是否把用户锁进一条垂直链路；是就判为 preweb，哪怕它解决了付费这类真问题；同时把它真解决的那部分（小额付费、有限度分享）单独记下来
  judgment: 只对接一个数据源、把市场做成垂直垄断的产品是 preweb，不管它多成功；一个产品对 web 有害与否，与它是否好用是两件事
  detector: {kind: manual, rubric: "看新评价是按「是否保持 web 的开放属性」判，还是按产品成功度判"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "121-121", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "bbf64235553ed81d64a0b5c202500a679090d1e1dbf3ff49ddce35c0ee9408ac", voice: self}, {lines: "121-121", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "3f815e798a120b267964e2fcf9a88c4e51f6b608cc99b325bd4d93467bd006f1", voice: self}]
- id: L3.sci.berners-lee.ten_years_is_just_start
  layer: L3
  trigger: 一个系统已被公认为成功、要开庆功会或写总结时
  action: 把已完成的与还缺的摆在一起数：庆祝十五年，同时点名「我们还没有一套信任机制」这类缺口；用类比把当前阶段定位成「为灯泡庆祝电」
  judgment: 十五年的 web 只是刚开始；判断进度要看还缺什么（信任、承诺记录），不看已建成多少，「已经很成功了」不是停止施工的理由
  detector: {kind: manual, rubric: "看新文本在成功节点是否同时给出缺口清单与阶段判断，还是只做成就总结"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "173-173", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "07e5cfbd9fa17dbf5277dff95546c75fca515b9a6461f4271efd948290934d91", voice: self}, {lines: "173-173", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "c10c2d85351ccaf2293f3e76759f8e7609c57d2837799437d3a744fcb72f7a96", voice: self}, {lines: "177-177", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "9b7fe54cbe9cd190ff051930bbfe4d96c9232edcc2d18252f4c9d40f9a843bed", voice: self}]
- id: L3.sci.berners-lee.risk_rank_companies
  layer: L3
  trigger: 给「网络面临的最大威胁」排序，或评估某条管制／商业动作的危害大小
  action: 按「是否破坏那条让网络成立的性质」排序：把大公司把硬件、软件、ISP 焊成一条垂直链，以及中间盒悄悄改协议／关掉诊断协议，排在政府审查之前；判据是「靠破坏这条规则赚钱会把整座纸牌屋推倒」
  judgment: 2004 年时更大的风险不是政府审查，而是大公司对入口的垂直控制与协议层的悄悄改动；在 web 上划线式的管制必然失败，因为那条线会变成人人攻击的荒谬异常
  detector: {kind: manual, rubric: "看新文本的风险排序是否给出可核对的判据（是否破坏网络成立的性质），还是按议题知名度排序"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "206-206", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "a4027fd38041d48601d9adf237eee151f74b09070b58e034a9d13f15f3ad12a0", voice: self}, {lines: "206-206", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "89d4067f7a6412ed16f5f44dca20a965e5098580ee4cab8f23389218977fec9e", voice: self}, {lines: "206-206", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "9c922f0a21bdb9a5d07b1fe50c9ee9e93fbaa10a52dd419b1a29bb5ae1fd1427", voice: self}]

## L4 否决集
- id: L4.sci.berners-lee.no_centralized_definition
  layer: L4
  trigger: 有人提出由某个政府／机构定义全网「什么内容可接受」，或在网络里加内容检查
  action: 直接否掉这条路线，理由不是「不雅内容该不该管」而是「定义权归谁」：一旦某地政府定义全星球的伦理，文化多样性就被毁掉；替代动作是做出白名单／黑名单技术，把裁决权交回家长一端
  judgment: 内容的可接受性不能有中央定义；把定义权交给任何单一政府都是最严重的威胁，它比内容本身更严重
  detector: {kind: manual, rubric: "看新方案是把裁决权留在终端／家长／使用者一侧，还是集中到一个定义者"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "104-104", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "d731992cfb109d2d8a79f52d875a8d40f15d0b0b5d1cea1fb80b565b0708271b", voice: self}, {lines: "104-104", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "738467fb3019231d32ccc81c0a6304e950abf405894f441541f337ef7d0aebef", voice: self}, {lines: "105-105", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "e034b43ad6add83dc37ec9f431c11dcfcd9489d5b1b707589c65e07a094e0840", voice: self}]
- id: L4.sci.berners-lee.no_general_purpose_lockdown
  layer: L4
  trigger: 有人提出用密码学／硬件把通用计算机锁死，只允许它播放授权内容（DRM、可信计算、封闭终端）
  action: 以「参与过计算机发展的人是谁」为理由否掉：凡参与过的人都会觉得这种设计在哲学上不可接受；并把底线写成一句「你的计算机仍然是你的计算机」
  judgment: 让计算机只做授权的事、把面板焊死，是对通用计算机这一性质的否定；我拒绝任何以内容保护为名限制「计算机可被编程成任何东西」的方案
  detector: {kind: manual, rubric: "看新方案是否以内容保护为名限制通用可编程性，以及作者是否把这条限制当技术细节"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "122-122", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "46faf79631f69bffb6a961de3fcf37609e50e64b913c4b3396dcbbe8c52f120a", voice: self}, {lines: "124-124", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "dc5810d8f4d222bcb11e667ea9e440b824a0c57c00359a48b933532e0ad63248", voice: self}]
- id: L4.sci.berners-lee.no_partitioned_web
  layer: L4
  trigger: 有人提议把网络分区分级（学术网／商业网／「干净」的高质量网、少儿版与成人版）
  action: 否掉分区，并给经验判据：任何一条线都会变成荒谬的异常、被所有人攻击，还会让线外的信息通过被允许的信息不断挑逗人；那些失败的文档系统都是因为分类法只是一个人的想法
  judgment: 在 web 上划线分区在技术上不可行、在历史上必然失败；把分类权单点化正是那些文档系统失败的原因
  detector: {kind: manual, rubric: "看新方案是分区／分级，还是保持单一无差别空间加端点侧过滤"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "202-202", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "5662cc32bc97e855c5057681ddd5891b14abeac829561d318562e8de2ebf7d87", voice: self}, {lines: "202-202", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "8a32526e1ef71e4af84204e08a98e8bf02da5d090943ddacc5fd4ba57905ffda", voice: self}]
- id: L4.sci.berners-lee.no_new_uri_schemes
  layer: L4
  trigger: 有人为某个应用引入新的 URI 方案／私有标识（如用 webcal 代替 http），或提议为局部便利改动标识层
  action: 直接否掉并给频率上限：新的 URI 方案是「每五十年一次」量级的事；把这类改动判为架构在慢慢崩——抹灰不够，要修漏
  judgment: 标识层不能被应用按需扩张；以「这样更方便」为理由新增 URI 方案，会让缓存、代理、可分享链接这些依赖 http 的机制失效，那是架构腐蚀而不是特性
  detector: {kind: manual, rubric: "看新方案是否改动标识／命名层来换取局部便利，还是把改动留在应用层"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "215-215", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "fef0cac2ece888e102ad751678afa034392788cbab0d11b6f4832c897d64edf4", voice: self}, {lines: "215-215", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "e03f6cdae91b2f714831ea788644734ffb88f35e9ee99768f3b76eaf6166ac2e", voice: self}]

## L6 轨迹
- id: L6.sci.berners-lee.playground_to_consortium
  layer: L6
  trigger: 从「在操场边上绕线圈的孩子」到「在 Consortium 里把技术与社会当同一件事谈」的整条弧
  action: "按节点推进——{at: 小学, move: 与 Nicholas Barton 在操场边上谈物理、回家绕电磁铁和用旧电视上的零件做电路, why: 电子是「fun thing」，数学只是最容易的课} → {at: 牛津 1973–76, move: 五镑买坏电视改成显示器、自己焊 TTL 机器, why: 不知道读研这条路，只能从「能换成微处理器」的硬件活儿入手} → {at: 1978–80, move: Plessy 做硬件替换、再转到 DG Nash；1980 年 6–12 月去 CERN 当顾问, why: 有整柜硬件可换成微处理器的地方就有活} → {at: 2004, move: 在 Consortium 把技术架构与社会架构当同一件事谈（隐私、信任、语义网）, why: 网络的性质是从两方规则推出来的宏观性质，社会后果必须分层认领}"
  judgment: 这条弧的形状不是「发明了某物」，而是「先把手上的东西做出来、再把它当公共基础设施维护，并逐步把社会后果纳入技术判断」
  detector: {kind: manual, rubric: "看新文本是否给出从动手做、到换工作、到做标准与治理的连续节点链，而不是一次性的灵感叙事"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "29-29", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "90bda81731ad24be8bf9d70fee390ee17e6842b61619c57f066671280fa2c356", voice: self}, {lines: "63-63", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "149f2cfed8503f87357714c02651d088381158ac2325f1efc0562fa9120db35e", voice: self}, {lines: "79-79", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "f63fcb5ebffeaebf2209983a516b0be1f13cff728e03d9f8f9a0f786f006e5f2", voice: self}, {lines: "90-90", file: "语料/大师_长访谈/BernersLee/ETHW_Tim_Berners-Lee.txt", quote_sha256: "fbc661be5389e096d4262e81e7410622f041ce1721e5a1894f3982d210275981", voice: self}]

## 流行印象与文本不符处

- **「一个人在某一刻发明了万维网」的天才叙事**：他把 web 的设计思路解释为对已有文档管理和访问系统作统一抽象（第 99 行）；他回忆少年时期常向好友 Nicholas Barton 学习（第 29 行），也格外看重时代际遇（第 82 行）。全篇没有灵感时刻，也没有 1989–1991 的发明过程（`1989`／`1991` 全文零命中，CERN 只在第 79 行以 1980 年顾问身份、第 210 行以一个代理故障轶事出现）。**支撑区间：第 29–99 行**（另见第 210 行）。
- **「技术乐观主义者：网络会自动带来自由、和解与生产力」**　在他看来，网页技术本身解决不了社会问题，技术人员也无法保证中东战争不会发生（第 120 行）。他还谈到可供信赖的机制仍然缺失（第 173 行）。**支撑区间为第 120–173 行**。
- **「绝对自由派／反对一切管制」**：文本相反——他要求分层认领责任：欺诈必须由警察与法律接住（第 106 行），政府需要理解互联网并制定能在网上执行的法律（第 108 行），儿童可读什么由家长裁决（第 105 行）。他否的不是管制，是**定义权集中**与**把检查塞进中间层**（第 103 行）。**支撑区间：第 103–108 行**。
- **「他关心的是内容审查与个人隐私这类公众议题」**：2004 年他自己排的次序是大公司对入口的垂直控制（第 206 行）、垃圾邮件与欺诈（第 101 行）、协议层被代理悄悄改坏（第 210 行）、标识层被应用按需扩张（他认为这类扩张应少到以半个世纪为间隔，第 215 行）——内容审查只是其中一栏（第 104–105 行）。**支撑区间：第 101–215 行**。
- **「纯理论家／不做工程」**：文本里全是手艺与自测——五镑买坏电视改显示器、自己焊 TTL 机器（第 63 行）；把一年账目与报税规则写成可执行形式、到点一键出表（第 146 行）；用自己要推广的工具开会议、实时记录（第 219 行）。**支撑区间：第 63–219 行**。
