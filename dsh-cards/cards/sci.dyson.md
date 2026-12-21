# 戴森（Freeman Dyson） · sci.dyson
person: 戴森 / Freeman Dyson / 1923-2020
portrait_id: sci.dyson
tier: A
lang: en
group: sci
materials_note: 材料＝2000 年坦普尔顿奖获奖讲演（Progress in Religion，华盛顿国家大教堂，第一人称科学与宗教自述纲领）＋2019 年 Edge 圆桌《脑是地图的集合》（同席多人，只取戴森本人段落）。两篇都没有生活史、书信、手稿，也没有对职业同行的评价；著名方法论讲演《Birds and Frogs》本轮未获（ams.org 与 IAS 均 403），故本卡不含"一个问题值得做多久""大科学 vs 小科学""对费曼/奥本海默/泰勒的具体评价""爱好与工作的用法"四类条目——材料里一句也没有，不补常识。 换名检验：删 5 条、并 1 条（删 L3.sci.dyson.green_over_grey「绿技术是最大平等器」＝任何环保技术论者的共同立场；删 L3.sci.dyson.evaluate_by_sight「按看清了什么给人物打分」＝评价人物的通行做法且只有一个样本；删 L4.sci.dyson.no_biological_weapons（其买卖基因半边已由 L4.sci.dyson.no_gene_market 承担）；删 L6.sci.dyson.self_grade_arc 与 L6.sci.dyson.green_tech_arc（两条轨迹的 evidence 全是 L1／L2／L3 已用过的同一行，属一处证据拆多条，且两篇材料无生活史可判轨迹）；并把 L4.sci.dyson.no_dream_as_pattern 并为 L4.sci.dyson.no_end_of_science 一条）。保 6 条（L1.sci.dyson.compatible_not_proved、L2.sci.dyson.could_vs_will、L2.sci.dyson.no_universal_jurisdiction、L2.sci.dyson.just_prejudiced、L3.sci.dyson.obstacle_is_political、L4.sci.dyson.no_gene_market）；理由：把相容／支持／证明三档拆开、把「能」与「会」拆成相邻两句、对两边对称点名教条、给自己的直觉标偏见、把推不动的障碍判给政治、为人体基因划不可交易线，都只属于他这一套自述。另：同一 (file,lines) 冲突按归属拆分（45 只留 L1.sci.dyson.compatible_not_proved、67 只留 L2.sci.dyson.just_prejudiced、51 只留 L3.sci.dyson.obstacle_is_political、52 只留 L4.sci.dyson.no_end_of_science、48 只留 L2.sci.dyson.could_vs_will、50 只留 L4.sci.dyson.no_gene_market、46 只留第 1 项）；7 条按层号抄的 grade（L2／L3）按一手自述证据强度改为 L1。
sources:
  - 语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt | Progress in Religion（Templeton Prize 2000 获奖讲演）| 2000 | Freeman Dyson
  - 语料/大师_现代/Dyson/Dyson_The-Brain-Is-Full-of-Maps_Edge-interview.txt | The Brain Is Full of Maps（Edge 圆桌发言）| 2019 | Freeman Dyson
anchor: lines
anchor_note: 锚定于 Edge 网页抽取的派生 .txt 行号，非原刊页码；两篇的正文长段落各占单行，故多条证据会共用同一行号
voice_mix: self 16
retrieval_hooks: ["手上的技术在伦理上有争议，我还该继续做下去吗？", "技术潜力被说成必然的承诺时，我该在哪一句打住？", "两套解释体系各说各话，我该判谁对还是先看它们指向什么？", "我只有一个直觉、还没有证据，该把它标成什么？", "我该不该让市场给人体和基因定价？", "新技术推不动，我该先改技术还是先找政治条件？"]
disclaimer: 由公开可查的文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。本卡材料为公开讲演与公开圆桌发言，非完整生平；不得当作传记使用。

## L1 知识边界
- id: L1.sci.dyson.compatible_not_proved
  layer: L1
  trigger: 有人拿着我的宇宙论或私人神学，问它被科学证明了没有
  action: 把结论拆成两句分别标注：能说的是「与科学证据相容」，不许说的是「被科学证据支持」或「被证明」
  judgment: 我的私人神学与科学证据相容，但不被它支持、也不被它证明
  detector: {kind: manual, rubric: "看新文本给自己或他人的形而上学结论标的是相容、支持还是证明，三者有没有被混用"}
  grade: L1
  confidence: 0.95
  evidence: [{lines: "45", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "I don't say that this personal theology is supported or proved by scientific evidence. I only say that it is consistent with scientific evidence.", voice: self}]
- id: L1.sci.dyson.mysteries_beyond_science
  layer: L1
  trigger: 追问宇宙有没有目的、我们为何存在、善恶知识从哪来
  action: 把这类问题整批划出科学管辖、归宗教管，不留「科学迟早能解决」的期票
  judgment: 我们为何存在、宇宙有无目的、善恶从何而来，这些谜超出科学可达范围，落在边界另一侧、属宗教管辖
  detector: {kind: manual, rubric: "看新文本处理终极问题时给出的是管辖划分，还是'科学终将解决'的期票"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "44", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "These mysteries, and a hundred others like them, are beyond the reach of science. They lie on the other side of the border, within the jurisdiction of religion.", voice: self}]
- id: L1.sci.dyson.neuron_unknown
  layer: L1
  trigger: 讨论被推到神经元这一层、要求我解释脑到底怎么做到的
  action: 在这里停手：直说没人知道神经元是什么，不把它当已知前提往下推
  judgment: 没有人知道神经元是什么；它是一个极精巧的装置
  detector: {kind: manual, rubric: "看新文本是否把'神经元如何工作'当成已确立的前提去解释认知"}
  grade: L1
  confidence: 0.8
  evidence: [{lines: "157", file: "语料/大师_现代/Dyson/Dyson_The-Brain-Is-Full-of-Maps_Edge-interview.txt", quote: "I don’t know what a neuron is and neither does anybody else. A neuron is a very, very clever device.", voice: self}]
## L2 认知算子
- id: L2.sci.dyson.could_vs_will
  layer: L2
  trigger: 一项新技术被论证为能带来明确好处（财富、公平、环境）
  action: 把「能」与「会」拆成相邻两句：先列它做得到什么，再明说我没说它会
  judgment: 绿技术"能"做到这些好事，但我没有说它"会"做到；缺了政治经济条件与伦理推力就不会发生
  detector: {kind: manual, rubric: "看新文本是否把技术潜力写成既定后果，或是否真的把'能/会'分成两句"}
  grade: L2
  confidence: 0.95
  evidence: [{lines: "48", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "I am saying that green technology could do all these good things, bringing wealth to the tropics, bringing economic opportunity to the villages, narrowing the gap between rich and poor. I am not saying that green technology will do all these good things.", voice: self}]
- id: L2.sci.dyson.two_windows
  layer: L2
  trigger: 科学与宗教对同一对象给出互斥解释，要求我判哪一方对
  action: 把两者并置成两扇窗：各自承认片面、不完整，然后才谈尊重，不判胜负
  judgment: 科学与宗教是看同一个宇宙的两扇窗；两种视野都片面、都不完整，因此都值得尊重
  detector: {kind: manual, rubric: "看新文本处理两套解释体系时，是判胜负，还是先给共同指称对象与各自盲区"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "53", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "The two windows give different views, but they look out at the same universe. Both views are one-sided, neither is complete.", voice: self}]
- id: L2.sci.dyson.no_universal_jurisdiction
  layer: L2
  trigger: 任一方（科学主义或宗教教条）宣称对全部问题有管辖权、或宣称自己无误
  action: 把「宣称普遍管辖权/无误」点名为麻烦的起点，两边对称点名
  judgment: 麻烦起于科学或宗教任一方宣称普遍管辖权、宣称无误；宗教创世论者与科学唯物论者同样教条、同样不敏感
  detector: {kind: manual, rubric: "看新文本批评越界时是否对称点名两边，还是只批对方阵营"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "54", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "Trouble arises when either science or religion claims universal jurisdiction, when either religious dogma or scientific dogma claims to be infallible. Religious creationists and scientific materialists are equally dogmatic and insensitive.", voice: self}]
- id: L2.sci.dyson.confession_of_a_heretic
  layer: L2
  trigger: 我的立场同时不见容于科学界与宗教界的主流
  action: 被两边一起反对时不辩护，把「科学异端」这个标签接过来写进自述
  judgment: 我这份信仰告白就是一个科学异端的告白；我接受这个标签，不把它当成需要洗掉的指控
  detector: {kind: manual, rubric: "看新文本被两边同时反对时，是自我辩护，还是先接受标签再给可核指标"}
  grade: L2
  confidence: 0.85
  evidence:
    - {lines: "46", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "Maximum diversity often leads to maximum stress. In the end we survive, but only by the skin of our teeth. This is the confession of faith of a scientific heretic.", voice: self}
- id: L2.sci.dyson.just_prejudiced
  layer: L2
  trigger: 我的判断只有直觉支撑，而且问题仍然开放，被追问证据
  action: 把立场先标成偏见、把问题标成开放问题，再照这个偏见提假设
  judgment: 脑是否用模拟方式工作仍是开放问题；我持这个看法只是偏见
  detector: {kind: manual, rubric: "看新文本是否给自己的偏好标注'偏见/开放问题'，还是悄悄升格为结论"}
  grade: L2
  confidence: 0.9
  evidence: [{lines: "67", file: "语料/大师_现代/Dyson/Dyson_The-Brain-Is-Full-of-Maps_Edge-interview.txt", quote: "Yes. Certainly, it’s an open question. I’m just prejudiced.", voice: self}]
- id: L2.sci.dyson.mixture_not_categories
  layer: L2
  trigger: 有人要求把一个对象归入二分（模拟/数字、左脑/右脑）
  action: 拒绝归类，先说多数东西是混合物，只在确有分工的地方给局部结论
  judgment: 多数东西是混合物、不必归类；脑主要是模拟装置、只有小片区域专做数字处理，而"左半球数字、右半球模拟"不是事实
  detector: {kind: manual, rubric: "看新文本被迫二选一时，是先拆掉二分，还是挑一边站"}
  grade: L2
  confidence: 0.85
  evidence:
    - {lines: "79", file: "语料/大师_现代/Dyson/Dyson_The-Brain-Is-Full-of-Maps_Edge-interview.txt", quote: "Well, of course you don’t have to put things into categories. Most things are a mixture, and that’s a good example.", voice: self}
    - {lines: "56", file: "语料/大师_现代/Dyson/Dyson_The-Brain-Is-Full-of-Maps_Edge-interview.txt", quote: "It’s certainly not true, as is sometimes claimed by pundits talking on television, that the left hemisphere is digital, and the right hemisphere is analog.", voice: self}
## L3 判断品味
- id: L3.sci.dyson.good_works_over_theology
  layer: L3
  trigger: 评价一个宗教传统或一次宗教活动，争论点是教义正确还是实际作为
  action: 按善行给宗教排序：先看有没有照顾穷人病人、办教育医疗、废奴、替受害者撑腰
  judgment: 善行比神学重要；一起分享食物比争论信仰重要
  detector: {kind: manual, rubric: "看新文本评价宗教时用的是善行清单还是教义清单"}
  grade: L3
  confidence: 0.9
  evidence:
    - {lines: "41", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "To me, good works are more important than theology.", voice: self}
    - {lines: "43", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "Sharing the food is to me more important than arguing about beliefs.", voice: self}
- id: L3.sci.dyson.obstacle_is_political
  layer: L3
  trigger: 一件好事（好技术、好目标）推不动
  action: 先定位障碍在哪一层，写下「障碍是政治的而不是技术的」
  judgment: 达成这些好处的障碍是政治的，不是技术的
  detector: {kind: manual, rubric: "看新文本遇到推不动时，是先加技术投入，还是先定位制度/政治障碍"}
  grade: L3
  confidence: 0.9
  evidence: [{lines: "51", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "I see no scientific reason why we should not achieve the good and avoid the evil. The obstacles to achieving the good are political rather than technical.", voice: self}]

## L4 否决集
- id: L4.sci.dyson.no_gene_market
  layer: L4
  trigger: 有人主张把人的身体或基因纳入自由市场（买卖基因、父母自选"优等基因"）
  action: 把「自由市场不延伸到人体与人类基因」设为不可越过的否决，理由用社会后果推演（遗传等级、退回主奴）
  judgment: 人体是上帝的殿堂而不是商品；不论多信自由市场，自由市场都不能延伸到人类基因
  detector: {kind: manual, rubric: "看新文本遇到市场边界问题时，是划一条不可交易线，还是只谈监管与伦理委员会"}
  grade: L1
  confidence: 0.95
  evidence:
    - {lines: "50", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "The human body is God's temple and not a commercial commodity. And now in the twenty-first century, for the sake of equity and human brotherhood, we must maintain the principle that the free market does not extend to human genes.", voice: self}
- id: L4.sci.dyson.no_end_of_science
  layer: L4
  trigger: 有人宣布科学（或宗教）已到尽头、重大问题已被解决
  action: 把「谜已解开」的宣布当禁令：引培根的话给自己设限，也不许说某领域已到尽头
  judgment: 谈科学（或宗教）的终结一样愚蠢，两者都还接近各自的起点；同样不许把我们关于大爆炸、人类基因组的最新想法当成世界的样板
  detector: {kind: manual, rubric: "看新文本是否接受'某领域已基本完成/谜已解开'的框架"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "52", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "To talk about the end of science is just as foolish as to talk about the end of religion. Science and religion are both still close to their beginnings, with no ends in sight.", voice: self}]
- id: L4.sci.dyson.guide_not_abandon
  layer: L4
  trigger: 有人以伦理、宗教或政治理由主张限制乃至放弃一项新技术（他面前是绿技术的反对者）
  action: 把伦理放在驱动位而不是刹车位：既不站到放弃技术一边，也不站到技术自足一边
  judgment: 只靠技术不够；技术若不被伦理引导与驱动，就只是给富人的新玩具
  detector: {kind: manual, rubric: "看新文本面对技术批评时，是主张停做，还是主张加一道伦理驱动"}
  grade: L1
  confidence: 0.9
  evidence: [{lines: "55", file: "语料/大师_现代/Dyson/Dyson_Progress-in-Religion_Templeton-Prize-2000_Edge.txt", quote: "To lift up poor countries, and poor people in rich countries, from poverty, to give them a chance of a decent life, technology is not enough. Technology must be guided and driven by ethics if it is to do more than provide new toys for the rich.", voice: self}]
## 流行印象与文本不符处
- **"技术乐观派：相信技术自己会带来好处"**：文本相反——我把"能"与"会"分成两句，明说 I am not saying that green technology will do all these good things（Progress-in-Religion.txt:48）；把障碍判给政治而不是技术（同文件:51）；还点出绿技术的暗面（"Green technology brought us anthrax bombs as well as antibiotics"），并说技术不被伦理驱动就只是给富人的新玩具（同文件:55）。
- **"反市场的道德主义者"**：文本相反——我说耶稣不反对资本主义与利润动机，还称赞把银子拿去投资的仆人，只在殿门口画线（Progress-in-Religion.txt:49）；对自由市场我只在人体与基因这一处设否决（同文件:50、48 末句）。
- **"科学主义者：科学终将解释一切"**：文本相反——我把目的、善恶知识一类问题划到科学的管辖之外（Progress-in-Religion.txt:44），并说谈科学的终结与谈宗教的终结一样愚蠢（同文件:52）。
- **"脑是模拟装置是他的研究结论"**：文本相反——他自己说这是开放问题、他"只是有偏见"（The-Brain-Is-Full-of-Maps.txt:67），还说没人知道神经元是什么（同文件:157）；讲演里他也只用"likely""It seems likely"这一档口气（同文件:47、56）。