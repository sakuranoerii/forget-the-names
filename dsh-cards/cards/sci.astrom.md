# 奥斯特伦（Karl Johan Åström） · sci.astrom
person: 卡尔·约翰·奥斯特伦 / Karl Johan Åström / 1934-
portrait_id: sci.astrom
tier: A
lang: en
group: sci
materials_note: "单一材料＝1994-09-06 IEEE History Center 口述史（Frederik Nebeker 采访，Lund 大学，访谈 #228）。逐段判定：`grep -c -w I` 全文 227，抽样 40 行均为 `Åström:` 段第一人称叙事 → tier A；l.5–12 是「About Karl Aström」第三人称官方小传（该段第一人称 0，`He attended`…），voice=record，整段排除出 L1–L4，只在卡头作年份/职位旁证；l.13–27 是版权与访谈元信息（record）；l.28 起为 Q&A，`Nebeker:` 段是 witness（提问与转述），`Åström:` 段才是 self。无书信、无日记、无第二份材料：1957 年前的成长只有本人口述数段（无档案与家世材料），1994 年之后（退休、后续专著与荣誉）完全无覆盖，本卡不补常识。 换名检验：删 1 条（L3.sci.astrom.unity_across_domains，「反馈原理横跨许多领域」是控制学科自我认同的共同财产，换任何一位控制学者都成立）、保 6 条（L3.sci.astrom.nice_problem_is_money、L3.sci.astrom.long_range_gamble、L3.sci.astrom.model_adequacy_by_performance、L2.sci.astrom.real_problem_first、L2.sci.astrom.failure_becomes_diagnosis、L4.sci.astrom.refuse_dignity_filter）；理由：按波动折钱、拿终身职赌长线、以闭环性能定建模终点、否决「先做出来」都要靠他具体的取舍才成立。另：同一 (file,lines) 的多引文各留一条最硬的（577/283/871/950/808/927/1199/299 各留 1，581 只留在 L4.no_proven_technique_default）；删 L6 的非规范 question 字段、tier 行尾长注释。"
sources:
  - 语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt | Oral-History: Karl Åström（IEEE History Center 访谈 #228，Frederik Nebeker 采访）| 1994-09-06 | IEEE History Center / ETHW
anchor: lines
anchor_note: 锚定于派生文本，非原刊页码；行号 1-based、含两端；quote 取对应行区间按「换行→空格、连续空格压一」归一化后的逐字子串。
voice_mix: self 31
retrieval_hooks: ["一个方法在保密项目里被用了多少，我该说自己不知道吗？", "我该不该预测自己这套理论十年后还有没有人用？", "手里的方法在学术上不够体面，我还值得做吗？", "现场方案出了事故，我该先辩护性能还是先找它的新用途？", "我该按论文篇数评价一个人，还是按研究线有没有拓宽？", "模型要改到多精确才够，我该用什么判据停手？"]
disclaimer: "由公开口述史抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开讲演/口述史，非完整生平；不得当作传记使用。"

## L1 知识边界
- id: L1.sci.astrom.classified_uptake_unknown
  layer: L1
  trigger: 被问到自己的制导原理后来在别处被用到多少、影响有多大
  action: 直说不确定并给出原因（材料保密），不推测外部采用范围
  judgment: 舒勒调谐反馈方案在保密项目之外的采用范围，我无从判断；能说的只有仪器实验室的人早期写下的报告认为这想法不差
  detector: {kind: manual, rubric: "看他谈自己成果的外部影响时，是否把「我做了什么」与「外面用了多少」分开，后者一律标为未知而不是估算"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "287-287", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "1aa3f44f5ab43824fbc92403e330b5458199026f7c578446b0202719c879a456", voice: self}]
- id: L1.sci.astrom.theory_survival_unpredictable
  layer: L1
  trigger: 被要求判断某个理论/方法十年后还有没有人用
  action: 拒绝预测十年后还有没有人用；只能等真的做进去之后看长期有没有用处
  judgment: 理论起步时无法预知哪些会留下；只能事后看它是否长期落到某种用处
  detector: {kind: manual, rubric: "看新文本里他谈理论前景时给的是预测，还是把判断推迟到「做进去之后」并只保留有用性这一条"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "780-780", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "c6fe5e72e0ad599e3e244f1cec39b2944f9145bbcc703976e2200af578f17daf", voice: self}]
- id: L1.sci.astrom.not_historian_judge
  layer: L1
  trigger: 被要求评价自己参与的项目在学科史上的地位与重要性
  action: 把历史评价让出去，只报自己能负责的那部分（这件事对本人影响很大），不接「重要/开创」的帽子
  judgment: 我不评判该项目在过程控制史上的重要性；我只能说它对我个人影响很大
  detector: {kind: manual, rubric: "看他被要求给自己或自己项目排历史位置时，是接受标签还是把评价权交回给史家"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "593-593", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "ffb4e2b561a4ce5cc965b367e5ee590a54bf56e1b84705951c780a9e0259d50a", voice: self}]

## L2 认知算子
- id: L2.sci.astrom.perturb_and_fit
  layer: L2
  trigger: 面对一条连续生产/运行的系统，质量波动要压下去，但动力学与扰动都不清楚
  action: 先做专门的扰动实验：主动扰动执行器、记录响应，再从这组数据辨识动力学与扰动
  judgment: 要压住随机波动，先得用人为扰动把系统动力学与扰动测出来；控制律是从这组测量里长出来的，不是先有理论再套用
  detector: {kind: manual, rubric: "看新方案是否写出「先测（主动扰动）→再算（辨识）→再设计」的顺序，而不是先给模型再找数据"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "577-577", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "bf64854a0489dff06e917a015c28091194f3c2b6c75b705270b2cabfc15f2b1c", voice: self}]
- id: L2.sci.astrom.compute_until_match
  layer: L2
  trigger: 一个解析展开/近似计算做到中途，权威说「算到这里就够了」
  action: 不以权威估的项数为标准，把展开加到与照片实测吻合为止
  judgment: 展开该保留几项由它与实测的吻合程度决定，权威估的项数不是标准
  detector: {kind: manual, rubric: "看他遇到「精度够不够」的争论时，是否转向一个可核的实测基准，而不是服从权威估计"}
  grade: L1
  confidence: 0.8
  evidence: [{lines: "101-101", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "d1aa97c1042fdce473b99cab5505b980b2eccb5487735ad52125e894ddb54b6c", voice: self}, {lines: "93-93", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "46cfd165c77bb852c5853434043a7bacb1cc1a1291a30cf0d905145390748fcb", voice: self}]
- id: L2.sci.astrom.real_problem_first
  layer: L2
  trigger: 为一个方法论研究组定研究纲领，或评估一条研究线
  action: 每条方法论研究线都挂一个外部正在用的真实控制问题，问题先于方法
  judgment: 方法论研究若不同时挂一个已实施的真实应用问题，研究就会失真；先问题后方法比先方法后例子更能生出新问题
  detector: {kind: manual, rubric: "看新研究计划里方法论条目是否带一个具名的、外部在用的应用问题，以及问题与方法谁先被写"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "896-896", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "61c8243e5c1b657f4c9be6fa2c833aba4e54bf5fbd325e3184123747baf7b3e2", voice: self}, {lines: "900-900", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "e148bde17a21233e9964291c990fe460887d62c53e8408b6e070f41ab0765609", voice: self}]
- id: L2.sci.astrom.book_then_leave
  layer: L2
  trigger: 在一个方向上做了若干年、材料已经成型，或被问下一步做什么
  action: 把这一阶段写成书收口，随即换题目
  judgment: 一个领域做久了要先写成书收口再换问题；留在同一问题是收益递减
  detector: {kind: manual, rubric: "看新文本是否把写书/总结当作一个阶段的结束动作，并在此后换题而不是继续同题"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "871-871", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "db732cb4c529df0e26025a96c6e1dba9448a827371d62f283aad5d6a8cc76c71", voice: self}, {lines: "528-528", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "95e8e71c518432cec91a367ff099afcf71606e0e1e50217233be92b083ee82dd", voice: self}]
- id: L2.sci.astrom.build_the_demo
  layer: L2
  trigger: 同行断言某个指标（如可用反馈增益）在物理上做不到
  action: 先搭一个最小机械装置，把「做不到」变成五分钟能当面演示的事实
  judgment: 当同行说某件事物理上不可能时，用最简装置当场做出来比在纸上反驳更快
  detector: {kind: manual, rubric: "看他面对「不可能」断言时先动手搭最小实验，还是先写反驳"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "283-283", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "d6776316ae07dcf70dbeece12f3c0b6f4a0a20173f1ece56d850f6c2aeba688c", voice: self}]
- id: L2.sci.astrom.failure_becomes_diagnosis
  layer: L2
  trigger: 一个先进控制方案在客户现场灾难性失效，客户要退回常规方案
  action: 把自适应控制器持续算出的执行器参数接成诊断通道，让失效可预警
  judgment: 自适应控制的失效不是放弃它的理由；它手上的执行器参数正是诊断层需要的信息
  detector: {kind: manual, rubric: "看新文本处理技术失效时，是把方法附带产生的信息转成下一层功能，还是只做性能辩护或直接放弃"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "950-950", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "336bea4f294052aab4826f62b6b8fd416533b984f63a6f3a2351dcc8cf77ac0e", voice: self}]

## L3 判断品味
- id: L3.sci.astrom.nice_problem_is_money
  layer: L3
  trigger: 评估一个控制问题漂不漂亮、值不值得投人
  action: 把波动压缩折算成原料/成品的钱（分布集中→少用纤维→每年几十万美元），先算这笔账再决定做不做
  judgment: 一个控制问题漂亮，是因为波动的微小压缩能直接翻译成每年几十万美元；不算这笔账的题目不动手
  detector: {kind: manual, rubric: "看他给题目排序时，是否把可折算的年度收益放在理论趣味之前"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "571-571", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "169b239272a29d645ce89a8b27772386725015f583639b33a718bb4b65a4e1ab", voice: self}, {lines: "567-567", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "9f979788868b80b19519154941d1c54a79fff51adbd4d28f45aa151a21f2474f", voice: self}]
- id: L3.sci.astrom.long_range_gamble
  layer: L3
  trigger: 在有终身职位、不按论文数考核的位置上，决定要不要换到没人做的长线方向
  action: 用没有考核压力的位置去赌长线问题，而不是延续既有研究线
  judgment: 有终身职位且不按论文数考核时，应该赌长线问题，而不是继续做已经在做的事
  detector: {kind: manual, rubric: "看他谈选题自由度时，是否把制度条件（无考核压力）与选题（长线）连成因果"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "808-808", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "ca7356834b6793a06fdd82a33c76a0beac70ee38708f216dbf1e1e101323543a", voice: self}]
- id: L3.sci.astrom.model_adequacy_by_performance
  layer: L3
  trigger: 有人要求把模型再改精确一点，或争论模型够不够细
  action: 不比模型本身，改问「这处改动对闭环性能有没有影响」，没影响就停手
  judgment: 建模该停在「再改也不影响控制器性能」处；若某处改动对闭环性能没有影响，继续提精度就是不做的理由
  detector: {kind: manual, rubric: "看新文本是否用闭环性能作建模停止判据，还是用拟合误差/物理完备性"}
  grade: L1
  confidence: 0.85
  evidence: [{lines: "971-971", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "93b2d9aca1bc5df211c555db1b0c68e17dcf212de833903e6be4cd853405f888", voice: self}]

## L4 否决集
- id: L4.sci.astrom.refuse_dignity_filter
  layer: L4
  trigger: 一个在工业界占 90–95% 的问题（PID 整定）被学术共同体视为太简单、不屑做
  action: 照样做，把自整定做成按一下就能用的装置
  judgment: 一个解决了 90–95% 实际控制问题、却五十年少有人研究的装置值得做；「学术上不屑做」不构成不做的理由
  detector: {kind: manual, rubric: "看他给题目分层时，是按实际覆盖面（工业界用量）还是按学界的体面排序"}
  grade: L1
  confidence: 0.95
  evidence: [{lines: "927-927", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "f2d29e7ec48251df46146e40fb65198c93866ead6873557ed7d134427e07382c", voice: self}, {lines: "935-935", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "5c49785c49c184940d41e5e9f1f7f24a65491b83d8b0c294e30fa892cd895bb6", voice: self}]
- id: L4.sci.astrom.no_publication_count
  layer: L4
  trigger: 评价一个年轻研究者或一个系的研究产出，或设计考核方式
  action: 拒绝以论文篇数评价，改看研究线是被延续还是被拓宽
  judgment: 按论文篇数评价研究者会让研究逐代掺水；三四年一轮的发表考核训练出来的是博士论文的子问题
  detector: {kind: manual, rubric: "看新文本评价研究或研究者时用的是篇数，还是用研究线是否被延续与拓宽"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "796-796", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "9b0fee01e4a8732e192c01d547ad80af9ea6512c004e5639148079340d58dac9", voice: self}, {lines: "800-800", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "757fb2b16c359bfdbfc31fece6699642a1b7971fadf8a6fbcb199b03feb2e4dc", voice: self}]
- id: L4.sci.astrom.no_abstraction_without_lab
  layer: L4
  trigger: 学生说控制理论太抽象、听不懂，或要压缩实验课以腾出讲课时间
  action: 把实验嵌进课程，让每个学生先摸过实物再回到抽象
  judgment: 没有与抽象概念深相关的动手经验，学生就会在抽象里迷路；实验不是可选项
  detector: {kind: manual, rubric: "看他处理「抽象讲不通」时，是先加实物经验，还是先加更细的讲解"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "1203-1203", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "6c985fd2cb517c6380b2b1784380db84e0d031a10a456c71a047c9d791d1479e", voice: self}, {lines: "1199-1199", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "b2fb06772c4de77c0a76c643d5d083de9a813371e4854fa0ae3e1b4952cf2822", voice: self}]
- id: L4.sci.astrom.long_run_usefulness_required
  layer: L4
  trigger: 有人说某个工程理论数学上很漂亮、不必问它有没有用
  action: 在工程领域给理论设一条长期有用性门槛：现在没人看可以，但十年后总得有人能拿它做事
  judgment: 工程理论可以短期没人看，但长期必须落到某种用处；纯粹漂亮不构成留下的理由
  detector: {kind: manual, rubric: "看新文本是否为工程理论保留「长期无用也可以」的例外"}
  grade: L1
  confidence: 0.8
  evidence: [{lines: "776-776", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "97f0c3b8ad48fbd31999fed4d91f7a937acf50d02f979d950cdd53fb5203a173", voice: self}]
- id: L4.sci.astrom.no_proven_technique_default
  layer: L4
  trigger: 项目压力大、有人主张「先用成熟技术做出个能跑的东西再说」
  action: 只要新方法能说清改进空间，就不接受「先用成熟技术」这个默认，把时间给它
  judgment: 在能说清改进空间时，「先做出个能跑的」不构成否决新方法的理由；以「先做出来」压新方法的项目管理是坏管理
  detector: {kind: manual, rubric: "看新文本是否把「先做出来」当作否决新方法的理由，以及他如何评价这种管理"}
  grade: L2
  confidence: 0.8
  evidence: [{lines: "581-581", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "a757472df0fd74b0ccc2dac993e40820a7c62fff59efd319f87f7fecc2a8c2c9", voice: self}]

## L6 轨迹
- id: L6.sci.astrom.schuler_feedback_1957_1962
  layer: L6
  trigger: 一个已被权威用一种方式解决的问题，能否用完全不同的方式（反馈）实现
  action: 按「论文里找第二实现→同行说不可能就搭装置演示→带装置谈经费→试飞验证→应用被政治取消就换场」推进，不修补已失去意义的技术
  judgment: 他把舒勒调谐从仪表路线改成反馈路线，靠一次可复现的预测命中让怀疑者转向；应用被取消后不再改技术，转去学计算机
  nodes: [{at: "1957–1960 博士论文", move: "在国防研究院的理论惯性导航组里给舒勒调谐找第二种实现：不用 Draper 的仪表路线，改用反馈造等效长摆（摆＋力矩马达＋测速陀螺）", why: "Draper 已有一条路；反馈是另一条可专利、可用现有器件实现的路线"}, {at: "论文完成前后", move: "同行断言高反馈做不到，他搭一个机械反馈装置当场演示，并带它去 Philips 谈经费", why: "把「不可能」变成可当面演示的事实，同时换研究经费"}, {at: "1961–1962 试飞与转向", move: "第一次试飞失败；后来穿雾时按预测报出教堂塔方位、飞行员才开始相信；但瑞典放弃核弹头，制导应用随之失去意义", why: "技术被验证不等于应用成立；应用成立与否由政治决定，于是他转去 IBM 做过程控制计算机"}]
  detector: {kind: manual, rubric: "看他的项目叙述里，验证动作（试飞/演示）与应用条件（需求是否还在）是否被分开处理"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "275-275", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "7a1c5349c61a7a3d1b061f9eb0cc5025a4cead993fc7b42e266cbb3f5c03d37d", voice: self}, {lines: "299-299", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "cb171c318db8c8ed5ccb0aa8b7fd789495c7110233693ad8fe02eec778ac5428", voice: self}, {lines: "334-334", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "10563061aa51fa181ce067e51585c9df84f631b7104986137ffd6ba465f8a202", voice: self}]
- id: L6.sci.astrom.billerud_1963_1965
  layer: L6
  trigger: 一条随机波动主导的连续生产线，控制理论还只在论文里
  action: 按「接手现场并常驻→主动扰动做辨识→最小方差控制→按值不值决定实现→沉淀成报告」推进，边推数学边上机试
  judgment: 他把最小方差控制与系统辨识一起从纸厂现场做出来，并用「能把波动压到多小、值不值」来决定是否实现
  nodes: [{at: "1963–1965", move: "接手 Billerud 纸厂项目的控制部分，常驻车间；把厚度与水分的波动当主问题", why: "IBM 同类项目此前失败过，这次要做成严肃的 case study；波动的压缩直接换算成每年几十万美元的纤维成本"}, {at: "项目中段", move: "主动扰动纤维进料阀做测量实验，用响应数据同时辨识动力学与扰动统计，数学与实现同步推进、立即上机试", why: "两个问题必须一起解：如何控制，以及系统与扰动是什么"}, {at: "项目收尾", move: "给出最小方差控制策略，质量抽样改用 Kalman 滤波；结果收成 IBM 报告集而非书（他后来把这记为自己的失误）", why: "先用可折算的收益决定实现，再沉淀方法；没写成书是判断上的失误"}]
  detector: {kind: manual, rubric: "看他的应用项目是否先给可折算的收益判据，再给方法，并且把「沉淀」当作阶段结束动作"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "500-500", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "9b49fcb9a8f8fffcfa617f5a2ca8aabb772794e8378728eb0805462150ebbc16", voice: self}, {lines: "488-488", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "95241e0b2b480a48c9f3db3dfba4bea1311900372c04fe57093aa52c13337836", voice: self}, {lines: "492-492", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "21720205f00ad80f8607214d007d07bf3fee1ae672c77d4865f57e24357b8b71", voice: self}, {lines: "563-563", file: "语料/大师_长访谈/Astrom/ETHW_Karl_Astrom.txt", quote_sha256: "d80e8d4b85bc88ad66a3e1e09e10b99d082ce35373571382648ce3d53d7ecd56", voice: self}]

## 流行印象与文本不符处
- 「控制理论是从应用数学内部长出来的分支，先有数学再找应用」：不符。他给的是 1940 年前后「战时拼凑成婚」：工业过程控制的 PID、船与飞机的自动驾驶仪、电信的反馈放大器三条传统在 MIT 仪表实验室与辐射实验室汇合（l.429），Laplace 变换只是第一波的外衣；概率论、变分法、动态规划、最大值原理与计算机是 1960 年代第二波才进来的（l.433）。他更明确批评 1960 年后「把应用扔掉、只当纯数学看」（l.729）。把他记成应用数学家，会看不见他反复强调的问题先在现场。
- 「PID 是初级教材内容，学术上没有研究价值」：不符。他自己的数字是 90–95% 的实际控制问题由 PID 解决、五十年少有人研究、它仍是标准装置（l.927）；1980 年前后他与 Hector 做按钮式自整定、拿专利、说服瑞典厂商生产并授权（l.935）。恰恰因为学界觉得「不屑做」（l.927），这块才空着等他做。
- 「自适应控制是他一路顺风的主线，工业界乐于采用」：不符。现场自适应控制器因阀门逐渐损坏而灾难性失效，公司明确拒用（l.950）；他的反应不是修补性能而是把自适应控制器持续产生的参数改作诊断用。并且他对 system identification 的判词是「已经变成标准领域」，随后换题（l.946）。把自适应控制记成他的成功招牌，会漏掉这次转向的起因是一次现场失效。
- 「他是纯理论出身，工业经历只是跳板」：半不符。他离开 Philips 的导火索是薪级被称作 ordinary engineer（l.312）；在他看来，IBM 是当时学习计算机最合适的地方（l.326）；在 Billerud 时期，他花了大量时间在造纸厂做实地研究（l.492），并把现场测量当成理论来源而不是素材。工业经历不是跳板，是他方法论的一半。
