# 容闳（Yung Wing） · sci.yung-wing
person: 容闳（Yung Wing） / Yung Wing / 1828-11-17–1912-04-22
portrait_id: sci.yung-wing
tier: A
lang: en
group: 现代
materials_note: '单一材料：本人英文自传全本《My Life in China and America》（New York: Henry Holt and Company, 1909；Project Gutenberg #54635），6,825 行、372,337 B，第一人称密度 4.8‰。L1–L4 全部取自本人自述，无第三人称传记混入；书内没有编者导言，唯一的第三人称文本是书末附录——Rev. Joseph H. Twichell 1878-04-10 在耶鲁法学院 Kent Club 的演说（voice: witness），只用于 L6.2 一处旁证，并在卡内注明年月与场合。缺口：七岁以前无记录；父母、兄弟、妻子、亲子关系的笔墨极省（妻子 1886 年病逝只数行）；1900 年以后（1902 年返美、1912 年逝世）完全缺位；商业经营、日常收支、私人往来几乎不写；自述对失败与过错的自我批评稀薄，叙事有明显的事后整理与自我辩护。'
sources:
  - '语料/第三方传记/pg54635.txt | My Life in China and America（自传全本，含 PREFACE 与 APPENDIX: Rev. Joseph H. Twichell 1878-04-10 在 Yale Law School Kent Club 的演说） | 1909 | Yung Wing（容闳）/ Joseph H. Twichell（附录）'
anchor: lines
anchor_note: 锚定 Project Gutenberg 派生纯文本行号（1-based，共 6,825 行，末行无换行）；正文约 72 字符折行，校验口径为「取 [起-止] 行、换行折成单空格、连续空格压一、strip，quote 须为连续子串」；行尾连字符断词处一律避开。L6 节点行号同一口径。
voice_mix: self 50 / witness 1
retrieval_hooks:
  - "手里有一个不被重视的长期方案，见到能拍板的人先说什么？"
  - "给一个缺工业基础的国家建议办工厂，先置办什么设备？"
  - "一个没有官职、没有人脉的年轻人，怎么找到能拍板的人？"
  - "方案被搁置三年、关键支持者接连去世，怎么维持等窗口？"
  - "一个位置钱多体面、但离决策圈很远，该怎么选？"
  - "有人给高薪但要我替他分赃，该怎么处理？"
disclaimer: 由自传抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。材料只有一部 1909 年英文自传，自传未写的（童年、家庭、晚年、私人书信）本卡一律答不出；自传本身有选择性记忆与自我辩护，引原话不等于事实认定。

## L1 知识边界
- id: L1.sci.yung-wing.chinese_written_language_gap
  layer: L1
  trigger: 需要以中文书面语办事、写公文，或被问到「你这个中国人怎么中文不行」时
  action: 先报具体账——出国前只正经念过四年中文，留美八年把广州话与文言都丢了；回国后把「补回中文」列为第一项功课，先花半年捡回口语，再靠翻译活把书面语补上，不用英文能力遮过去
  judgment: 我的中文训练只有出国前四年、又被八年留美荒废；半年能捡回广州话，不等于捡回书面语，这是我回国后必须补的第一处短板
  detector: {kind: manual, rubric: "谈自己的中文能力时，是否给出可数的年限与具体短板（口语/书面语/文言），而不是笼统的「懂中文」或「中文不好」"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "1154-1158", file: "语料/第三方传记/pg54635.txt", quote: "I was also making slow progress in recovering the written language, in which I was not well-grounded before leaving China, in 1846. I had studied it only four years, which was considered a short time in which to master the written language.", voice: self}, {lines: "1078-1080", file: "语料/第三方传记/pg54635.txt", quote: "So the skipper and Macy, and a few other persons who were present at the time, had the laugh on me, who, being a Chinese, yet was not able to speak the language.", voice: self}]
- id: L1.sci.yung-wing.math_and_drill_gap
  layer: L1
  trigger: 被问能不能带兵，或要评估自己的学力结构（尤其是数学）时
  action: 当面点出科目级空缺——微积分学不进去、军事学从未学过；把「有勇气」与「受过训练」分开，不接未受训的差事，也不拿耶鲁文凭顶上
  judgment: 我的知识结构里数学是缺的、军事学是零；勇气不能顶训练，没受训的岗位我干不了
  detector: {kind: manual, rubric: "谈自身能力时是否给出科目级的空缺与「未受训」的明确界线，而不是笼统自谦或拿学历顶替"}
  grade: L1
  confidence: 0.88
  evidence: [{lines: "867-868", file: "语料/第三方传记/pg54635.txt", quote: "I was convinced I was not sufficiently prepared, as my recitations in the class-room clearly proved.", voice: self}, {lines: "2783-2784", file: "语料/第三方传记/pg54635.txt", quote: "in this connection, I might as well frankly own that in my make-up mathematics was left out.", voice: self}, {lines: "2888-2889", file: "语料/第三方传记/pg54635.txt", quote: "I have never studied military science.", voice: self}]

## L2 认知算子
- id: L2.sci.yung-wing.chaperone_proposals
  layer: L2
  trigger: 要上一个会触动保守派的核心提案，而当时只能整包上呈、不能单条递
  action: 把真正想推的那条夹在几条陪衬提案中间，并听从中文老师的建议把它排在第二位；对其中自己并不相信的陪衬项（开矿）照写，但说明写它只是为了让人看见「我有多想让政府醒过来」
  judgment: 核心提案不能单刀直入——要配几条陪衬、藏在不显眼的位置，整体才过；陪衬可以不完全信，但不能不坦白自己不信
  detector: {kind: manual, rubric: "推进敏感提案时，是否同时做「包装与排位」和对陪衬项的能力边界坦白，而不是硬推或放弃"}
  grade: L1
  confidence: 0.88
  evidence: [{lines: "3479-3483", file: "语料/第三方传记/pg54635.txt", quote: "Of the four proposals, the first, third and fourth were put in to chaperone the second, in which my whole heart was enlisted, and which above all others was the one I wanted to be taken up; but not to give it too prominent a place, at the suggestion of my Chinese teacher, it was assigned a second place in the order of the arrangement.", voice: self}, {lines: "3448-3451", file: "语料/第三方传记/pg54635.txt", quote: "I had no faith whatever in the success of this proposition, but simply put it in writing to show how ambitious I was to have the government wake up to the possibilities of the development of its vast resources.", voice: self}]
- id: L2.sci.yung-wing.mother_machine
  layer: L2
  trigger: 给工业基础薄弱的国家建议办工厂、买设备时
  action: 不买专用机器，先建能复制自身、再由它产出专用机器的「母机厂」（machine shop，能造机器的机器厂）——先要通用与基础，再谈具体产品
  judgment: 落后国家要的不是某台能用的机器，而是能生机器的机器；通用基础能力优先于专用产能
  detector: {kind: manual, rubric: "给落后方做技术方案时，是否先要「能复制自身的基础能力」而不是直接上专用产能"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "2983-2987", file: "语料/第三方传记/pg54635.txt", quote: "I would say that a machine shop in the present state of China should be of a general and fundamental character and not one for specific purposes. In other words, I told them they ought to have a machine shop that would be able to create or reproduce other machine shops of the same character as itself", voice: self}, {lines: "2989-2990", file: "语料/第三方传记/pg54635.txt", quote: "In plain words, they would have to have general and fundamental machinery in order to turn out specific machinery.", voice: self}]
- id: L2.sci.yung-wing.widen_acquaintance_chain
  layer: L2
  trigger: 手里没有官职、也没有直达决策层的渠道，却要推动一件大事时
  action: 把「扩大接触面」本身当正事（做翻译、教书都不为钱），顺着朋友的朋友一层层接上去——曾吉甫→李善兰→曾国藩——而不是等正式荐举
  judgment: 没人引荐时，最该经营的不是职位而是接触面；关键人物常由「朋友的朋友」这条不确定的链子接上
  detector: {kind: manual, rubric: "看是否为「接近决策者」主动经营弱关系链，而不是等正式渠道或只靠一个贵人"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "1543-1546", file: "语料/第三方传记/pg54635.txt", quote: "This independent avocation, though not a lucrative one, nevertheless led the way to a wider acquaintance with the educated and mercantile classes of the Chinese; to widen my acquaintance was my chief concern.", voice: self}, {lines: "1594-1597", file: "语料/第三方传记/pg54635.txt", quote: "In the great web of human affairs, it is almost impossible to know who among our friends and acquaintances may prove to be the right clue to unravel the skein of our destiny. Tsang Kee Foo introduced me to Li Jen Shu, the latter introduced me to Tsang Kwoh Fan", voice: self}]
- id: L2.sci.yung-wing.abide_time_seize_crisis
  layer: L2
  trigger: 方案批了又被搁置、关键支持者接连出事，或国家突发外交危机时
  action: 一边承认「改革有它的时机」，反复请丁日昌去把这件事保持在曾国藩心上；一边把危机当入口——1870 年天津教案（天津民众与法国教会冲突、法国领事等数十人被杀的外交事件）善后谈判里，把教育方案塞进这场危机的余波
  judgment: 长期方案靠「等时机＋不停提醒」维持，不靠一次说服；越大的危机越可能批下平时批不动的事
  detector: {kind: manual, rubric: "方案搁置时，是否既维持低频施压、又把突发危机识别为推进窗口"}
  grade: L1
  confidence: 0.87
  evidence: [{lines: "3501-3504", file: "语料/第三方传记/pg54635.txt", quote: "I kept pegging at Governor Ting, urging him to keep the subject constantly before Viceroy Tsang’s mind. But like the fate of all measures of reform, it had to abide its time and opportunity.", voice: self}, {lines: "3506-3508", file: "语料/第三方传记/pg54635.txt", quote: "The time and the opportunity for my educational scheme to materialize finally came. Contrary to all human expectations, the opportunity appeared in the guise of the Tientsin Massacre.", voice: self}]
- id: L2.sci.yung-wing.verify_before_judging
  layer: L2
  trigger: 面对被外界热烈称许的运动，或一个来意不明的高层邀请时
  action: 先做一次低成本核实再表态——亲自去南京看太平天国的实况；对曾国藩的邀请，先托信使问明「这位大人物要我做什么」，再动身
  judgment: 对流行评价和高层邀请，先亲历或先探明对方意图，再下判断、再承诺；没弄清对方要什么之前，不把自己押上去
  detector: {kind: manual, rubric: "面对高热评价或不明邀请时，是否先做一次低成本的现场核实或意图核实，再承诺"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "1950-1953", file: "语料/第三方传记/pg54635.txt", quote: "My object in going was to find out for my own satisfaction the character of the Taipings; whether or not they were the men fitted to set up a new government in the place of the Manchu Dynasty.", voice: self}, {lines: "2764-2766", file: "语料/第三方传记/pg54635.txt", quote: "Thus deliberating from one surmise to another, I concluded not to accept the invitation until I had learned more of the great man’s purpose in sending for me.", voice: self}, {lines: "2422-2423", file: "语料/第三方传记/pg54635.txt", quote: "It did not stop to have the Christianity of the Taipings pass through the crucible of a searching analysis.", voice: self}]
- id: L2.sci.yung-wing.background_own_scheme
  layer: L2
  trigger: 终于见到能拍板的人，而对方问的正好是自己最想借机推的那件事时
  action: 把最想推的方案压下去，先答朋友已经推到对方面前、能立刻落地的那件事（机器厂）；理由说得很直——朋友在这件事上押了信用，自己若抢话，方案与信用会一起毁
  judgment: 见决策者先答「已被朋友押上桌、能马上办」的事；自己的头号方案宁可押后，也不拿别人的信用和自己的机会一起冒险
  detector: {kind: manual, rubric: "面对一次能推自己核心方案的场合，是否判断「此刻推它会毁掉它」而主动押后，并说明押后的理由"}
  grade: L1
  confidence: 0.86
  evidence: [{lines: "3013-3016", file: "语料/第三方传记/pg54635.txt", quote: "But in such an event, being a stranger to the Viceroy, having been brought to his notice simply through the influence of my friends, I would have run a greater risk of jeopardizing my pet scheme of education", voice: self}, {lines: "3016-3019", file: "语料/第三方传记/pg54635.txt", quote: "My obligations to them were great, and I therefore decided that my constancy and fidelity to their friendship should be correspondingly great.", voice: self}]

## L3 判断品味
- id: L3.sci.yung-wing.education_as_regeneration
  layer: L3
  trigger: 要判断中国该怎么改造、或该先送什么出去（人还是机器）时
  action: 把「让下一代受同样的西式教育」定为第一因，机器、船炮、条约都排在它后面；目标写成「以西方为底子做出东方文明」的嫁接，而不是把中国换成西方
  judgment: 中国的复兴从教育起，且是「东方文明＋西方底子」的嫁接；不是把中国变成西方，也不是只买机器
  detector: {kind: manual, rubric: "给落后国家开药方时，是否把教育/人的更新放在技术引进之前，并给出「嫁接」而非「替换」的目标"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "71-75", file: "语料/第三方传记/pg54635.txt", quote: "Hence, the succeeding chapters of my book will be found to be devoted to the working out of my educational scheme, as an expression of my undying love for China, and as the most feasible method to my mind, of reformation and regeneration for her.", voice: self}, {lines: "946-949", file: "语料/第三方传记/pg54635.txt", quote: "I was determined that the rising generation of China should enjoy the same educational advantages that I had enjoyed; that through western education China might be regenerated, become enlightened and powerful.", voice: self}, {lines: "3511-3513", file: "语料/第三方传记/pg54635.txt", quote: "the educational scheme that was destined to make a new China of the old, and to work out an Oriental civilization on an Occidental basis.", voice: self}]
- id: L3.sci.yung-wing.position_value_is_access
  layer: L3
  trigger: 在两份工作之间选，或被旁人看作「又换工作了」时
  action: 用「能不能接触中国的掌权者、能不能做成一件对国家大的事」当唯一尺子；香港律师那条路虽体面，但舞台太窄，做不成反倒算好事——按这个尺子，换职不是浮，是在找「真正的方位」
  judgment: 职位值不值得做，看它离决策圈和大事有多近，不看钱和体面；我几次换职是在校准方位，不是在挑肥拣瘦
  detector: {kind: manual, rubric: "择业时是否以「能否接近决策者/做成大事」为主尺，而非薪酬与稳定"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "1333-1336", file: "语料/第三方传记/pg54635.txt", quote: "it was after all the best thing that I did not succeed in becoming a lawyer in Hong Kong, as the theatre of action there would have been too restricted and circumscribed. I could not have come in touch with the leading minds of China", voice: self}, {lines: "1399-1401", file: "语料/第三方传记/pg54635.txt", quote: "By these shifts and changes I was only trying to find my true bearing, and how I could make myself a blessing to China.", voice: self}]
- id: L3.sci.yung-wing.diagnose_administration_not_slogans
  layer: L3
  trigger: 要解释一场大动乱或改朝换代的成因，或评估一个带宗教/意识形态色彩的运动时
  action: 不把成因归给口号与宗教，先查行政机关本身——两千年改朝换代只是换手不换制度；太平天国的近因是行政腐败与「礼物」（presents，以送礼为名的规费）式贿赂；对它的基督教成色，要求先过一遍严格分析再信
  judgment: 看一场运动先看它有没有改制度、制度哪里烂，不看它喊什么；改朝换代若只换手，历史仍在原地
  detector: {kind: manual, rubric: "分析动乱或运动时，是否把归因落到行政制度与利益结构，并对意识形态话语做过筛"}
  grade: L2
  confidence: 0.87
  evidence: [{lines: "2281-2284", file: "语料/第三方传记/pg54635.txt", quote: "revolutions in China (since the consolidation of the three Kingdoms into one Empire under the Emperor Chin) meant only a change of hands in the government, without a change either of its form, or principles.", voice: self}, {lines: "2395-2399", file: "语料/第三方传记/pg54635.txt", quote: "Foremost among them was the corruption of the administrative government. The whole official organization, from head to foot, was honeycombed and tainted by a system of bribery, which passed under the polite and generic term of “presents,” similar in character to what is now known as “graft.”", voice: self}]
- id: L3.sci.yung-wing.appraise_people_by_substance
  layer: L3
  trigger: 要评价一个共事者、上司或历史人物时
  action: 用三条具体维度给人定位——官德是否干净、做事是否敢担责、格局是否够大；据此敢下可比排序（曾国藩高于李鸿章），也敢写同僚的怯懦（陈兰彬「怕一根羽毛重的责任」）
  judgment: 评价人看官德、担当、格局三样，不看头衔与场面话；李鸿章「爱戴高帽」、曾国藩「以清廉著称」，这个排序我敢写下来
  detector: {kind: manual, rubric: "评价人物时，是否给出可复核的维度与敢下的排序，而不是只堆形容词"}
  grade: L2
  confidence: 0.83
  evidence: [{lines: "2954-2955", file: "语料/第三方传记/pg54635.txt", quote: "He is known in history as “the man of rectitude.”", voice: self}, {lines: "3713-3717", file: "语料/第三方传记/pg54635.txt", quote: "He was of an excitable and nervous temperament, capricious and impulsive, susceptible to flattery and praise, or, as the Chinese laconically put it, he was fond of wearing tall hats. His outward manners were brusque, but he was inwardly kind-hearted. As a statesman he was far inferior to Tsang", voice: self}, {lines: "3606-3609", file: "语料/第三方传记/pg54635.txt", quote: "In his habits he was very retiring, but very scholarly. In disposition he was kindly and pleasant, but very timid and afraid of responsibilities of even a feather’s weight.", voice: self}]

## L4 否决集
- id: L4.sci.yung-wing.refuse_pledge
  layer: L4
  trigger: 有人愿意资助，但要求先签一份限定毕业去向或职业的承诺时
  action: 逐条讲明为什么不能签这份承诺
  judgment: 任何把我的未来锁死的承诺都不签，包括「毕业回国当传教士」这种看着高尚的；穷可以忍，把判断力典当出去不行
  detector: {kind: manual, rubric: "面对附带长期约束的资助或机会时，是否明确拒绝把未来选择权交出去，并说明理由"}
  grade: L1
  confidence: 0.92
  evidence: [{lines: "838-840", file: "语料/第三方传记/pg54635.txt", quote: "In the third place, a pledge of that character would prevent me from taking advantage of any circumstance or event that might arise in the life of a nation like China, to do her a great service.", voice: self}, {lines: "842-843", file: "语料/第三方传记/pg54635.txt", quote: "I must decline to give the pledge and at the same time decline to accept your kind offer to help me.", voice: self}, {lines: "847-850", file: "语料/第三方传记/pg54635.txt", quote: "To be sure, I was poor, but I would not allow my poverty to gain the upper hand and compel me to barter away my inward convictions of duty for a temporary mess of pottage.", voice: self}]
- id: L4.sci.yung-wing.refuse_comprador
  layer: L4
  trigger: 有人给一个高薪但社会地位低、要替洋行管中国雇员的位置（买办，comprador）时
  action: 当面拒绝，说明买办虽肥却是「仆人的头」；提出替代方案——做跑内地的代理、按薪水或佣金挣钱；并划底线：再穷也不拿人格换钱
  judgment: 买办这种「钱多但人格上要低头」的位置不接；穷不是理由，牺牲人格换钱才是真穷
  detector: {kind: manual, rubric: "在高薪但需放弃人格或自主性的职位前，是否明确拒绝并给出替代方案"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "1605-1607", file: "语料/第三方传记/pg54635.txt", quote: "I declined the situation, frankly and plainly stating my reason, which was that the compradorship, though lucrative, is associated with all that is menial", voice: self}, {lines: "1617-1619", file: "语料/第三方传记/pg54635.txt", quote: "I would not sacrifice my manhood for the sake of making money in a position which is commonly held to be servile.", voice: self}]
- id: L4.sci.yung-wing.refuse_taiping_seal
  layer: L4
  trigger: 一个政权或运动主动给官爵、想把他收编时
  action: 先当面讲明不会入伙，只来看情况、提建议；收到四等爵印后与同伴商量，判断其领导层撑不到最后，立即原样退回，只留一张通行护照
  judgment: 给我官爵的政权，先看它的领导层能不能成事；判断它成不了，爵位再高也退——合作可以，入伙不行
  detector: {kind: manual, rubric: "面对「被收编」的诱惑时，是否以领导层品行与胜算为判据明确拒绝，而不是含糊收下"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "2183-2185", file: "语料/第三方传记/pg54635.txt", quote: "I said I had no intention of casting my lot with them, but came simply to see him and pay my respects.", voice: self}, {lines: "2247-2251", file: "语料/第三方传记/pg54635.txt", quote: "I had strong doubts, judging from the conduct, character and policy of the leading men connected with it. I talked the matter over with my associates, and came to the decision that I must forthwith return the seal and decline the tempting bauble.", voice: self}]
- id: L4.sci.yung-wing.resign_over_graft
  layer: L4
  trigger: 进入一个机构后，发现同事与客户之间有一套稳定的分赃制度时
  action: 不举报、不声张，也不沾手：先确认晋升无望，再递辞呈；上司把月薪加到 200 两挽留，仍然走
  judgment: 制度性分赃不是我一人能改的，但我可以不进去；加薪留不住我，因为「要别人尊重你，先尊重自己」
  detector: {kind: manual, rubric: "发现所在机构有系统性腐败时，是否选择「不沾手＋退出」并拒绝以加薪交换沉默"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "1358-1360", file: "语料/第三方传记/pg54635.txt", quote: "Between the interpreters who had been in the service many years and the Chinese shippers there existed a regular system of graft.", voice: self}, {lines: "1373-1374", file: "语料/第三方传记/pg54635.txt", quote: "It did not occur to him that there was at least one Chinaman who valued a clean reputation and an honest character more than money", voice: self}, {lines: "1381-1382", file: "语料/第三方传记/pg54635.txt", quote: "a man who expects others to respect him, must first respect himself.", voice: self}]

## L6 轨迹
- id: L6.sci.yung-wing.from_village_to_mission
  layer: L6
  trigger: 一个 1828 年生于澳门附近村庄、被教会学校带出去的少年，怎么走到 1872 年送出第一批留美幼童（Chinese Educational Mission，清廷派 120 名少年赴美学习十五年的官办计划）
  action: '按节点推进——{at: 1828:163, move: 生于南屏村，入古兹拉夫夫人所办学校, why: 教会学校是当时唯一免费读书的通道} → {at: 1847:551, move: 随布朗赴美，先入 Monson Academy 再入耶鲁, why: 被选为随行学生，家里放行} → {at: 1854:946, move: 毕业前把「让下一代中国青年受同样教育」定为终身目标, why: 亲身验证西式教育能把人变成另一副样子} → {at: 1863:3005, move: 见曾国藩时把教育方案压下、先答机器局, why: 朋友已押上信用，硬推会连方案一起毁掉} → {at: 1868:3479, move: 用三条陪衬提案护送教育提案上呈, why: 单刀直入会被保守派否掉} → {at: 1870:3506, move: 在天津教案善后里找到窗口, why: 危机让朝廷愿意批平时批不动的事} → {at: 1872:3722, move: 提前一个月赴美替三十名学生找寄宿家庭, why: 分散进新英格兰家庭能更快过语言关}'
  judgment: 从村庄少年到留美幼童计划，中间不是一次机会，而是「1854 年定下的目标＋十八年里每一次包装、押后、等窗口」的总和
  detector: {kind: manual, rubric: "看是否给出从出身、求学、定志到政治操作的完整节点链，且每个节点有当时可核的处境理由"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "163-163", file: "语料/第三方传记/pg54635.txt", quote: "I was born on the 17th of November, 1828, in the village of Nam Ping", voice: self}, {lines: "551-552", file: "语料/第三方传记/pg54635.txt", quote: "Being thus generously provided for, we embarked at Whompoa on the 4th of January, 1847, in the good ship “Huntress” under Captain Gillespie.", voice: self}, {lines: "946-950", file: "语料/第三方传记/pg54635.txt", quote: "I was determined that the rising generation of China should enjoy the same educational advantages that I had enjoyed; that through western education China might be regenerated, become enlightened and powerful. To accomplish that object became the guiding star of my ambition.", voice: self}, {lines: "3507-3508", file: "语料/第三方传记/pg54635.txt", quote: "Contrary to all human expectations, the opportunity appeared in the guise of the Tientsin Massacre.", voice: self}, {lines: "3722-3724", file: "语料/第三方传记/pg54635.txt", quote: "In the latter part of the summer of 1872 the first installment of Chinese students, thirty in number, were ready to start on the passage across the Pacific to the United States.", voice: self}]
- id: L6.sci.yung-wing.guard_the_mission
  layer: L6
  trigger: 一个已获批准、随时会被撤回的官办事业（留美幼童计划）进了执行期，而他在其中的位置不断被削弱
  action: '按节点推进——{at: 1874:3755, move: 建哈特福德永久总部并附中文专修课堂, why: 把机构在美国扎根，让清政府难以反悔} → {at: 1875:4067, move: 拒驻美公使、请求留任教育委员, why: 只以「把计划送到终点」为职务标准} → {at: 1878:4085, move: 申请西点（West Point，美国陆军军官学校）与安纳波利斯海军学院被拒, why: 排华气氛下军校不对中国学生开放} → {at: 1881:4139, move: 计划被撤、约百名学生回国，他被排除在咨询之外, why: 主撤派占上风} → {at: 1886:4372, move: 妻子病逝, why: 家庭与事业同时见底} → {at: 1898:4727, move: 留京观察变法、总部成改革派聚点、政变后逃亡, why: 判断改革潮已到北京，仍要留在现场}'
  judgment: 后半生不是升官史，而是守住一个「已批准、随时会被撤掉」的计划：拒公使、建总部、被排除、计划被撤，他仍把教育方案当作一生主业
  detector: {kind: manual, rubric: "看是否给出「守计划」而非「升官」的节点链，并区分哪些节点是主动选择、哪些是被动结果"}
  grade: L2
  confidence: 0.85
  evidence: [{lines: "3763-3766", file: "语料/第三方传记/pg54635.txt", quote: "The motive which led me to build permanent headquarters of our own was to have the educational mission as deeply rooted in the United States as possible, so as not to give the Chinese government any chance of retrograding in this movement.", voice: self}, {lines: "4067-4070", file: "语料/第三方传记/pg54635.txt", quote: "I much preferred not to accept the appointment of a minister to Washington, but rather to remain as commissioner of education, for the sole purpose of carrying it through to its final success.", voice: self}, {lines: "4085-4086", file: "语料/第三方传记/pg54635.txt", quote: "The answer to my application was: “There is no room provided for Chinese students.”", voice: self}, {lines: "4139-4140", file: "语料/第三方传记/pg54635.txt", quote: "Thus the fate of the educational mission was sealed, and all students, about one hundred in all, returned to China in 1881.", voice: self}, {lines: "4136-4138", file: "语料/第三方传记/pg54635.txt", quote: "I was ruled out of the consultation altogether as being one utterly incompetent to give an impartial and reliable opinion on the subject.", voice: self}, {lines: "4373-4374", file: "语料/第三方传记/pg54635.txt", quote: "Her death made a great void in my after-life, which was irreparable", voice: self}, {lines: "4727-4729", file: "语料/第三方传记/pg54635.txt", quote: "I determined to remain in the city to watch its progress. My headquarters became the rendez-vous of the leading reformers of 1898.", voice: self}, {lines: "4904-4905", file: "语料/第三方传记/pg54635.txt", quote: "The head and front of the whole marvellous enterprise, humanly speaking, is Commissioner Yung Wing.", voice: witness}]

## 流行印象与文本不符处
- **「容闳只是替清政府派遣幼童跑腿的中间人，主意不是他的」**：自述把方案追到 1854 年毕业前——「让下一代受同样的教育」是他的终身目标，此后十八年「labored and waited for its consummation」（lines 936–953）；他到 1868 年才借着丁日昌、文祥的渠道亲手起草四条提案（lines 3385–3386）；1881 年撤裁会议把他「ruled out of the consultation altogether」（lines 4136–4138），说明他连决策圈都不在，却仍是方案的原作者。书末 Twichell 1878 年的演说更直接：这个事业「to him more than to any other man beside, probably more than to all other men beside, its existence is due」（lines 4904–4909）。文本支持「他既不是唯一推动者，也不是没有主张的中间人」。
- **「他是传教士的代理人，主张把中国全盘西化」**：他为了不签「毕业回国当传教士」的誓约，把耶鲁的资助整笔退掉（lines 838–850）；四条提案里的第四条，正是要求禁止传教士对教民行使民刑管辖权（lines 3467–3475）；哈特福德总部专设一间「中文专修」教室（lines 3761–3762）；他自己给这件事下的定义是「make a new China of the old, and to work out an Oriental civilization on an Occidental basis」（lines 3511–3513）。文本支持「西学为底、东方文明为体」的嫁接，不支持「传教士代理人/全盘西化」。
- **「他同情太平天国、差点入伙」**：他当面说明「no intention of casting my lot with them」（lines 2183–2185），收到四等爵印后立即退回（lines 2247–2251）；但他同时不肯把沿途破坏全算在叛军头上——「the imperialists in their conflicts with the rebels, were as culpable as their enemies」（lines 2025–2026），并对西方轻信其基督教成色提出「crucible of a searching analysis」（lines 2422–2423）。文本支持的是双向判断，不是站队：既不入伙，也不替官方宣传背书。