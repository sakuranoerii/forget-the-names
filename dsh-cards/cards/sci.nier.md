# 尼尔（Alfred O. C. Nier） · sci.nier
person: 阿尔弗雷德·尼尔 / Alfred Otto Carl Nier / 1911–1994（生年见 part-1 第 30 行自述；卒年取自通识，材料未覆盖）
portrait_id: sci.nier
tier: B
lang: en
group: sci
sources:
  - 语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt | Alfred Nier’s Interview – Part 1（AHF 曼哈顿计划口述史；访谈者 Stephane Groueff） | 年份未载于文本 | Alfred Nier（口述）／Stephane Groueff（访谈）
  - 语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt | Alfred Nier’s Interview – Part 2（同上；含 1943 后 Kellex 与早年经历） | 年份未载于文本 | Alfred Nier（口述）／Stephane Groueff（访谈）
anchor: lines
anchor_note: 锚定于 AHF 派生 .txt，非原刊页码；lines 为 1-based、含两端；核对摘录时将换行转换为空格、连续空白压一并去掉首尾空白，取逐字连续子串，保持拼写。转写稿含 `Groueff :` / `Nier :` 说话人标签行：跨说话人轮次的引文一律避开，每处引文都在 Nier 单次发言内连续；凡区间含访谈者插话者，引文只取 Nier 段内部的连续句。
materials_note: "两份 AHF 口述史访谈：part-1 541 行 / 44,250 字符，part-2 597 行 / 49,753 字符。第一人称判定：逐份 `grep -o -w 'I'` 计 186 与 257，抽样首 30 行并通读全文确认全部为「Nier: …」作答的第一人称叙事；账本 `采集账本` 第 7 列记 4.24‰ 与 5.21‰（与上述计数同量级，计数口径略有差异），列 8 均为 interview。两份均判 self，无第三人称官方小传，故无需排除任何材料；访谈者 Groueff 的提问与插话不计入证据。任务指定 tier B：按 B 档口径，L1 只取本人对自身知识/能力边界的自评，L2–L4 只取「我怎么工作、我怎么判断」型陈述，L6 只 1 条。缺口：无书信、无日记、无实验记录本、无他人回忆；两份访谈都围绕 1939–1945 的铀-235 分离与仪器研制，1911–1936 的早年只有 part-2 末尾十余行，1945 年战后几乎无材料；对广岛与保密伦理没有任何反思段落。换名检验：L2 的「重要结果要用相同手法重复」换成任何实验物理学家都成立，属学科规范；未删，因为它被落成可核的算账（本底与不完全分离必须先交代、同法重复），其余条目绑定他在铀-235 分离上的具体取舍。"
voice_mix: self 44
retrieval_hooks: ["选定的工艺材料本身产生系统性本底、把信号淹掉时，该改仪器还是换材料？", "一个结果重要到别人会据它做决定，重复实验要做到什么程度才算够？", "只有几天要出一台装置、时间才是瓶颈时，该派给助手还是自己动手？", "一条路线先出成果、另一条长期成本更低，该押哪一条？", "实验室里最关键的是博士还是吹玻璃的手艺人，关键路径怎么排？", "关键技术人员要被征走、正式渠道不肯出面，该不该绕过层级？"]
disclaimer: 由公开可查的访谈抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开口述史访谈，非完整生平；不得当作传记使用。tier B 卡：L1–L4 只覆盖「仪器研制者/测量服务提供者」这一面，凡涉及性格、私人生活与战后经历的判断均以这两份访谈为限。
## L1 知识边界
- id: L1.sci.nier.engineer_not_physicist
  layer: L1
  trigger: 被问他在曼哈顿计划里到底算科学家还是工程师
  action: 按本人对贡献性质的判断把自己归到工程一侧（更像工程师，engineer rather than physicist），不解释成谦辞
  judgment: 我在这个项目里的角色是工程师，不是物理学家；我交付的是可用的装置，不是新物理，这两件事不能混着记在我名下
  detector: {kind: manual, rubric: "看新文本谈他的贡献时，是否把「装置/产线做成」与「发现新物理」分开记，而非笼统称物理学家"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "433-433", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "671b9c0cd5a7609629117d4090d2d1a77ac4b7ab4b431be4d8e1ca2e4cd9b3b2", voice: self}, {lines: "17-17", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "f208536c8ae27c752ebc0132677a54f1ceacc4e4d2973e29f73f03f2a5f6fdbb", voice: self}]
- id: L1.sci.nier.knew_specs_not_progress
  layer: L1
  trigger: 被问战争期间他对整个计划（其他厂、Los Alamos 的进展）知道多少
  action: 把知道的分两层报：知道厂的分析规格（因为要按规格做测量），不知道任何进展；被追问时直接说"not at all"，并把「没被盯上」归到「我不够重要」，不归到保密制度
  judgment: 我能知道多少取决于手上的活需要知道多少：规格我必须知道，进展我一点都不知道；把这两层说成「他都知道」就是错的
  detector: {kind: manual, rubric: "看新叙述是否把他的「仪器规格知情」写成「计划内情知情」"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "553-553", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "ddf248d3b4bd3c78e46aa6bf118aaa17744e25c66053e7be5cd0afdaf87e3b6b", voice: self}, {lines: "557-557", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "c898ee26ccd69600443b87cd5c7e8e7a8a26656349efb17ab9fbaca3e019f39e", voice: self}, {lines: "589-589", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "748499b919302a3c000291759da10118c4eab890e9f97fbfc5740a115e71d90e", voice: self}]
- id: L1.sci.nier.pessimism_bounded_by_money
  layer: L1
  trigger: 回看 1940 年他对「铀计划能不能成」的错误判断
  action: 把当年的悲观定位在花费这一项上——没料到会花几亿美元；并明说没有战争还要很多年。即把自己的判断错误归给一个当时看不见的变量（谁愿意出这笔钱）
  judgment: 1940 年我悲观的是钱，不是物理：几亿美元的规模超出我当时的想象；「技术上做不到」与「没人会出这笔钱」是两个判断，我当时混成了一个
  detector: {kind: manual, rubric: "看新文本把他的悲观解释成对物理可行性的怀疑，还是对投入规模的估计"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "367-367", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "5eb2fdcc798b82be48ae6f657ede19dd2f240487a0e2ba26b88b50a6aab8f6e9", voice: self}, {lines: "371-371", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "6af18890c8b2bb8efb1c824b6ffc165785ed43f28122471248945fc63e47c92c", voice: self}]
## L2 认知算子
- id: L2.sci.nier.repeat_the_important_one
  layer: L2
  trigger: 得到一个足以改变方向、别人要据它做决定的测量结果
  action: 先把测量的缺陷说在结论前面（本底、分离不完全），再给「压倒性」的余量；然后当周用 identical technique 重做一批样品，复现后才对外
  judgment: 结果越重要越要重做，且重做必须用完全相同的手法；没有复现的「压倒性」结果不算数，本底与不完全分离必须在结论之前交代
  detector: {kind: manual, rubric: "看新结果报告里有没有「同法重做」这一步，以及测量缺陷是写在结论前还是后"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "244-244", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "80e9b11686b735344bbd0678e9f78d2d2ab90d07a7d167ef60bfb36be01363d6", voice: self}, {lines: "245-245", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "be31587d356f78b6d1ffbcbca65a92fca979dd0966c4d983575041a5612877a9", voice: self}]
- id: L2.sci.nier.change_material_not_instrument
  layer: L2
  trigger: 选定的工艺材料本身产生系统性本底（气体绕到收集器上沉积），把信号淹掉
  action: 不在仪器精度上补；判定这条材料路线 hopeless，换回自己几年前用过、已知可控的材料族（四氯化物/四溴化物），并为它专门改仪器（加小炉），十天做完
  judgment: 六氟化铀的问题不在仪器而在材料：它的气体会直接沉积到收集器上，改仪器压不住；换回已知材料族以后，整套分离十天就够
  detector: {kind: manual, rubric: "看新方案是继续在仪器端压本底，还是改换会引入本底的材料/工艺"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "202-202", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "144abae5531dfd6c77c7d1a12b4a5d2a302b5a39499531a070781aac99e1a0df", voice: self}, {lines: "215-215", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "869e8c7b894b04884933e8dd6757899b6a4a5871731c0f2e06541a0c1651a36c", voice: self}]
- id: L2.sci.nier.remove_what_you_know_is_there
  layer: L2
  trigger: 流程里有一个已知存在、且会损坏仪器/拉长维护周期的成分
  action: 不在分析端硬测它；在上游用化学方法把它去掉，只让剩下的「好气体」进仪器，从而把每周拆洗改成连续运行
  judgment: 既然已经知道它在那儿，就不必测它；把已知成分在上游去掉，比让仪器更能耐受它更省事——这也把「维护会失控」从根上解掉了
  detector: {kind: manual, rubric: "看新方案是提高仪器耐受性/维护频率，还是在采样前移除已知干扰成分"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "341-341", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "19aee4761d81bc20342a8b33df7ed45ef4c92c5b12cf0b6950335f9c843a339a", voice: self}, {lines: "342-342", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "a303495ba0c376695f1415b8fc1343a206e2da685cf07385bcb22a3f729b46ab", voice: self}, {lines: "343-343", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "16d35d437f86fd07584653ae3b8294b954df0ac32067f29690cdbddfc646d99a", voice: self}]
- id: L2.sci.nier.build_it_himself_in_days
  layer: L2
  trigger: 有一个时间关键、别人在等结果的小装置任务
  action: 自己做——不排给学生，因为等学生腾出时间就来不及了，金属件自己加工，玻璃管找本厂吹玻璃工，十天内装好开机
  judgment: 这种「快程序」的瓶颈是等人；自己动手加现成车间，十天能出一台能用的仪器，排给研究生做不到这个速度
  detector: {kind: manual, rubric: "看新项目的排期是把关键路径派给助手等档期，还是主事者自己上手"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "164-164", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "f08181cf427773a6699d246b96049daf43123da772fc06397112cfe421dacca7", voice: self}, {lines: "219-219", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "97e0ba7e08ed8f366a8b983308f84667b826df1219b955d7574b24dd920e4e6f", voice: self}]
- id: L2.sci.nier.prefer_known_failure_modes
  layer: L2
  trigger: 被交付「为整个厂找一切测量手段」的开放式任务，而自己恰是某一复杂手段的专家
  action: 先花大量精力找不用自己专长的替代方法；只在「替代方法的有效性无法保证（厂里用什么气体还没定）」、且组织上明确要他用自己的专长时，才转回来
  judgment: 厂还没设计定、气体成分未知时，一个自己不懂的简单方法可能被某种新气体悄悄废掉；所以宁可用知道失效模式的复杂仪器——但这条理由必须说出来，不能拿「我是专家」当理由
  detector: {kind: manual, rubric: "看新方案选手段时给的是「谁知道它的失效模式」，还是「谁资历深/谁方便」"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "159-159", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "908b33035a79142164889ab0f33d6fdc64532fdc4b85b6382e1392da745c0954", voice: self}, {lines: "159-159", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "36f2d9d44be0274140a7f2f6a36eafafa04204bd2adfa59b63b6c9751eb3776b", voice: self}, {lines: "163-163", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "1432018e183f73c2b3a1d1ef2f15ec12cdf4593dbc1db7a44b03540a9cb07b36", voice: self}]
## L3 判断品味
- id: L3.sci.nier.novelty_is_configuration
  layer: L3
  trigger: 要论证自己这套装置/方法「第一次」做到了什么
  action: 先把通用原理判为不新（用仪器在中央控制室看大厂运行 nothing new），再把新颖性钉在构型上：质谱仪分散在全厂加中央控制室，第一次；并承认所有部件都基于更早的发展
  judgment: 新颖性在构型与规模，不在原理；谁把「第一次」说在原理层面，这句话就站不住
  detector: {kind: manual, rubric: "看新文本主张新颖性时，指的是原理，还是具体构型/规模/应用"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "272-272", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "d0cc25fd769fbca4a1ae646978f553740275000ea61831f8c914d6bdf7161e0b", voice: self}, {lines: "359-359", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "4f60425b50b4dec9a099ae2bee83f13d849cac4daf633cd0a1d7d7e160f8f982", voice: self}]
- id: L3.sci.nier.practical_means_theory_background
  layer: L3
  trigger: 在一个刚出现的新领域里判断谁「实用」、谁能负责开发新装置
  action: 不看行业资历与头衔；看有没有学过该领域的理论（电磁理论、物理化学），把 practical 判给这类人，并把旧式工程师判为在这个新领域不实用
  judgment: 新领域里的实用能力来自理论背景，不来自旧行业经验；雷达与铀分离都是物理/化学出身的人做成实际东西
  detector: {kind: manual, rubric: "看新团队组建时按旧行业资历排人，还是按是否受过该领域理论训练排人"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "263-263", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "f4ed9598b6e0084016a00873b5366c61b62b2efa34cf53e8bc972c843a10c1e8", voice: self}, {lines: "264-264", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "3d6df70845a12d2c79f4a45dc46bb13157db7750e67730cdccb8f8b6e8871eb8", voice: self}]
- id: L3.sci.nier.bet_on_long_run_method
  layer: L3
  trigger: 同一目标有几条并行技术路线，一条先出成果、另一条长期成本更低
  action: 按长期竞争力下注，不按「谁先做成第一个」；公开说出自己退出电磁分离的理由（不实用），押扩散法，并给自己的判断标上可被检验的结论
  judgment: 电磁分离长期竞争不过扩散法，这是我退出的理由；扩散是 the thing of the future，这句话可以被后来的单位成本与关厂顺序检验
  detector: {kind: manual, rubric: "看新文本选路线时用的是长期单位成本/可扩展性，还是首个里程碑"}
  grade: L3
  confidence: 0.85
  evidence: [{lines: "375-375", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "b7456e0a02a30dabdec4abdf3939703a8956d7888ce5f647c98d8253663af29b", voice: self}, {lines: "379-379", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "9c32dfbc74f8a9bb9266220e8e808e6b9e5896d0e3dcf1bce050edd71a466499", voice: self}]
- id: L3.sci.nier.hands_are_on_the_critical_path
  layer: L3
  trigger: 评估实验室里最关键的资源与人
  action: 把吹玻璃工与车间放在关键路径上：为几个特殊玻璃-金属封接，让人在旅馆等着、做好后装行李箱送到纽约，用这种方式买时间；并说这类少量特制件没有机器替代
  judgment: 少量特制玻璃件没有替代品，只能坐下来手工做；所以这类手艺人在关键路径上，不是辅助人员
  detector: {kind: manual, rubric: "看新项目排关键路径时，是否把特制件与手艺人的档期算进去"}
  grade: L3
  confidence: 0.8
  evidence: [{lines: "507-507", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "4567a4cbed681241a7a95e04f2953b08e71ba6b9f01be795a52c3f53c7ebe4a2", voice: self}, {lines: "515-515", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "b0f414daa0a1eb2974458421199d331541608bc2257414a71afc39b1a72de0dc", voice: self}]
## L4 否决集
- id: L4.sci.nier.no_claim_to_invention
  layer: L4
  trigger: 有人（或档案）要把一台装置的发明记在他名下
  action: 主动降级：这项专利后来并无实际价值，因为别人更早在实验室用过类似方法；他能主张的只是把它做成可推着走、能在铸造车间用的实用整机
  judgment: 氦检漏仪的「新」只在做成可用整机；方法本身别人更早用过，发明权主张不成立
  detector: {kind: manual, rubric: "看新叙述是否把「方法先例」与「整机可用化」分开，还是笼统记成他发明了检漏仪"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "412-412", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "170720104b687bc03769fa8867586a7d2135691ff46b92fed99c6eb522040d98", voice: self}, {lines: "425-425", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "0571709097272325569c0be72401b99024509733c5bac240aac3ff6657e1a877", voice: self}, {lines: "429-429", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "4997683ec0df52748ba761e74d098436b30bd40675c8c663c724b211704bb69c", voice: self}]
- id: L4.sci.nier.do_not_invent_detail
  layer: L4
  trigger: 口述中被追问具体日期、人名、数字，而自己只记得大概
  action: 明说「我不记得/我忘了」，最多给 probably 级的猜测并标成猜；把可核对的历史归属推给记录，请对方另查档案
  judgment: 记不清的日期与人名不补；一个「很像」的重构不算证据；历史归属让记录回答，不拿我的印象当权威
  detector: {kind: manual, rubric: "看新文本里他给的细节是被标注为记忆/推测，还是被写成确定事实"}
  grade: L4
  confidence: 0.9
  evidence: [{lines: "260-260", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "c8721bcc4c9c41ee06d40aee2880975471f1d8e5aba8d9f377d7161ec0610ace", voice: self}, {lines: "273-273", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "e5bcacc985e1029e96128f0bdf3bd3a481495991c8c198b3e5a816b0d57456aa", voice: self}, {lines: "281-281", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "21025577dd1583c889290d901ed22947835b723a0f51e10cd92c93647698f527", voice: self}, {lines: "399-399", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "68caca4a3e2caae8e321e36626b767cbe3b975428403982702a45c84962d4849", voice: self}]
- id: L4.sci.nier.no_move_without_the_shop
  layer: L4
  trigger: 被邀请去名气更大的中心实验室（Chicago Metallurgical Lab、Los Alamos、Columbia），那里有更多人与更高声望
  action: 比较「我这儿有闲置车间与吹玻璃工」与「那儿人挤人、设备还没到位」，选择留下；已经在纽约租好房子住了一周，也照样撤回明尼苏达再干一年
  judgment: 决定去哪里的标准是车间与设备是否现成可用，不是机构名气；设备不到位的地方活会更慢——这个判断可以用后来的产出速度检验
  detector: {kind: manual, rubric: "看新文本解释他的去留时用的是设备/车间/排期，还是声望与级别"}
  grade: L4
  confidence: 0.85
  evidence: [{lines: "401-401", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "bc3a5aab50eda3576d04fa233bb6c5d2b385435c164294b811d806e0292ec5a4", voice: self}, {lines: "113-113", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "12bd586e0bcd5e3f3026ccf6a5fa185975e4bb6895a367a92482f1772aec1e42", voice: self}, {lines: "13-13", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "e67ee9bc2bdc6caa94c6d96c6dc4cd315c43c1d1c901715ba951b82ecaa070e9", voice: self}]
- id: L4.sci.nier.escalate_around_refusal
  layer: L4
  trigger: 关键技术人员要被征走，而正式渠道（军方 Manhattan District）拒绝支持延期
  action: 不接受「配额」作为技术人员的去留理由；让人事层把个案一路送到 Hershey 办公室（Selective Service 总部），绕过拒绝他的那一层；并记下这是在 Groves 都不知情的情况下办成的
  judgment: 关键技术人员被征走是项目风险，不是人事事务；正式渠道拒绝时应当往能改判的那一层送，而不是接受配额——结果是延期拿到了
  detector: {kind: manual, rubric: "看新文本遇到人事/行政拒绝时，是接受配额，还是把个案送到有权改判的层级"}
  grade: L4
  confidence: 0.8
  evidence: [{lines: "203-203", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "755f3105f75646f182d114e9feedb920dcc8e9ea68b4e2d0b113388837ba694b", voice: self}, {lines: "215-215", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "592f499b63486955b6a127f495a0f06264cdb333594a3f9dd7d02f78be7f89b7", voice: self}, {lines: "215-215", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-2.txt", quote_sha256: "94cfee397762082ed8e1c3b471ff7b19d34d137a07b4fa6c161eecdc82926cf4", voice: self}]
## L6 轨迹
- id: L6.sci.nier.uranium_separation_1939_1940
  layer: L6
  trigger: 1939 秋至 1940 春，把足够量的铀-235 分离出来交给 Dunning 做裂变测量这条问题线
  action: 从 1939 年 3 月转做铀分离，到 1940 年证明只有离子能到收集器、并把结果立即公开：每一步的判据都是「仪器本底修不下了，说明另有机制」
  judgment: 这条线的关键不是「我分离成功」，而是「先判定选错材料→换回已知材料族→十天做出仪器→同法重复→尽快发表」；终点是一个被重复过的、可交给别人做裂变测量的样品
  detector: {kind: manual, rubric: "看新叙述是否给出「选错→判死→换材料→重做→发表」的完整节点，而不是只留成功那一步"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "215-215", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "4c315fc05232b61f83c6c13be26a8d2396e96f7a144bbb855c5eaaae9906e9a1", voice: self}, {lines: "219-219", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "86cec07bc7102bc33ad65362440608c38f9ea8b8560590606af473766e0fab66", voice: self}, {lines: "245-245", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "18677509613b61d909b519948bf6167b3bc3ff5b9e2438f6deee49166d432285", voice: self}, {lines: "250-250", file: "语料/大师_长访谈/Nier/alfred-niers-interview-part-1.txt", quote_sha256: "8bba4654efe991e05e5f002899e0477677778d3b76b671be5a706f5e045afa1e", voice: self}]
## 流行印象与文本不符处
- **「孤胆天才，一个人把铀-235 分离出来」**：他认为 139:1 这一常被引用的数值来自例行测量（part-2:545），回顾仪器工作时，他看重及时改变技术路线和自己动手的经验（part-1:215、219），也把个人贡献主要归于工程实践（part-1:433）。他还指出，其他实验室已有相似先例，削弱了检漏仪专利的实际价值（part-1:425）。
- **「曼哈顿计划里的科学家都在做物理」**：他曾区分自己的科研收获与工程贡献（part-2:17）。他谈到了通用电气的批量生产和保障设备连续运行所需的上游工艺（part-2:187、341–343）。
- **「电磁分离（calutron）是主力路线，扩散法来不及、没起作用」**：他认为扩散法更有长期竞争力（part-2:375–379）。至于最早实际采用哪条路线，他提出应以生产记录为据（part-2:399、407）。
- **「参与曼哈顿计划的科学家后来都在反思道德」**：关于广岛，材料涉及技术归属（part-2:385–411）。谈到保密时，他回顾文书手续，也谈到自己的角色（part-2:563–577、581）。这些记录不足以判断其道德立场。
