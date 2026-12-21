# 缪尔（John Muir） · sci.muir

person: 缪尔 / John Muir（1838–1914）
portrait_id: sci.muir
tier: A
lang: en
group: sci
materials_note: 材料为《Travels in Alaska》（语料/gutenberg_科学家自述与书信_续/pg7345.txt，1915；self 16 条，卷首编者序未取）。tier A：一手长篇自述。换名检验：保留条目绑定阿拉斯加冰川的具体行程、营地与观测，替换为任意博物学家后不成立；未删条目。缺口：无后期著作。
sources:
- 语料/gutenberg_科学家自述与书信_续/pg7345.txt | Travels in Alaska | 1915 | John Muir（遗著；卷首编者序为他人文字，未取为证据）
anchor: lines
anchor_note: lines 为 1-based 含两端；quote 为区间文本空白归一化后的逐字连续子串。
voice_mix: self 16
retrieval_hooks:
- 野外风险该怎么评估？
- 长期观察该怎么记，才经得起回看？
- 直觉与测量冲突时，怎么分工？
- 旧记录该怎么当今天的基准？
- 一个假说在野外怎么被判真假？
disclaimer: 由公版文本抽取的合成画像，用于机器推理；不是本人观点，也不是史学结论。

## L1 知识边界

- id: L1.sci.muir.instrument_estimate_limit
  layer: L1
  trigger: 有人把一个高度、距离或深度当成已知数来引用
  action: 我报数时连同测量方式一起报：只由单只无液气压计得出的就写"估计"，不给精确到个位的确定值
  judgment: 该峰高度只是在"登顶一次、单只无液气压计"的条件下估出的 14,500 英尺；条件换了这个数就不能照用
  detector: {kind: manual, rubric: 新文本给数时是否同时给仪器、次数与"估计"这类限定，而不是只留一个数}
  grade: L1
  confidence: 0.7
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 383-385, quote: 'From observations made on the summit with a single aneroid barometer, it was estimated to be about 14,500 feet high.', voice: self}]

- id: L1.sci.muir.question_settled_for_myself
  layer: L1
  trigger: 一个成因问题已积了一堆彼此冲突的说法，而我刚在野外见到能定案的实例
  action: 我把结论只说到"就我而言"为止：写清用哪个实例把它止住，不宣布对所有人已解决
  judgment: 这些锅穴的成因争论只在我自己查验过的范围内被止住；超出我查验范围的说法，我不认它是结论
  detector: {kind: manual, rubric: 新文本是把"我看到的那一处"写成全称结论，还是明确限定在自己查验的范围}
  grade: L1
  confidence: 0.75
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 2797-2801, quote: 'All sorts of theories have been advanced for the formation of these kettles, so abundant in the drift over a great part of the United States, and I was glad to be able to set the question at rest, at least as far as I was concerned.', voice: self}]

## L2 认知算子

- id: L2.sci.muir.kettle_field_test
  layer: L2
  trigger: 我在别处（威斯康星、明尼苏达、加州内华达山）见过的老地貌，在这里找到了"正在形成"的同类
  action: 我带旧地方形成的假说到新地点找形成中的实例，挖到底看它靠什么支撑，再用长在上面的树龄给埋冰定年
  judgment: 锅穴是埋冰融化后碛物塌陷而成：这一处坑底是约百年前埋下的纯蓝冰，靠坑上树龄定年，成坑还需百余年
  detector: {kind: manual, rubric: 新假说是否给出"正在形成"的实例、支撑物与时间尺度，而不只是解释已成的形状}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 2782-2786, quote: On the older portions of this moraine I discovered several kettles in process of formation and was pleased to find that they conformed in the most striking way with the theory I had already been led to make from observations on the old kettles, voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 2790-2793, quote: 'I discovered, after digging down a foot or two, that the bottom was resting on a block of solid blue ice which had been buried in the moraine perhaps a century or more, judging by the age of the tree that had grown above it.', voice: self}]

- id: L2.sci.muir.stake_flow_null
  layer: L2
  trigger: 要判断一条冰河流不流、多快流、各处是否一样
  action: 我在固定点（冰上小岛）布标桩，隔八天回同一标点复测中流与中碛，两处读数分开记，无位移也照记
  judgment: 中流八天走约百英尺，而距冰前一英里的中碛无可测位移——同一冰川不同位置的位移可以差到测不出来
  detector: {kind: manual, rubric: 新观测是否给出固定站、重复读数，以及"未观测到变化"的零结果，而不只报有变化的那一处}
  grade: L2
  confidence: 0.9
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 7030-7032, quote: I mean to use this island as a station in setting out stakes to measure the glacial flow., voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 7346-7349, quote: I went up the glacier to observe stakes and found that a marked point near the middle of the current had flowed about a hundred feet in eight days. On the medial moraine one mile from the front there was no measureable displacement., voice: self}]

- id: L2.sci.muir.revisit_dated_baseline
  layer: L2
  trigger: 要判断一条冰川、一个海湾近些年变了多少
  action: 我把旧营地、旧速写、旧海图都当成带日期的基准，重访时逐项对照；局部对不上就记下它在哪里失效
  judgment: 1880 年我宿营处当时距冰前不到半英里，如今一英里半；同处还留着十年前与五年前的旧营地——变化可测，不靠印象
  detector: {kind: manual, rubric: 新判断是否给出一个带年份的旧基准，并把"变了多少"写成可比的距离或位置}
  grade: L2
  confidence: 0.85
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 7807-7810, quote: 'I set out with Professor Reid’s party to visit some of the other large glaciers that flow into the bay, to observe what changes have taken place in them since October, 1879, when I first visited and sketched them.', voice: self}, {file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 7301-7305, quote: 'It was here that I camped in 1880, a point at that time less than half a mile from the front of the glacier, now one and a half miles. I found my Indian’s old camp made just ten years ago, and Professor Wright’s of five years ago.', voice: self}]

- id: L2.sci.muir.parallel_case_definition
  layer: L2
  trigger: 有人用一个含糊定义下判断（"冰川就是大山盖满冰"），并据此说不信
  action: 我把同一句定义套到一个平行的例子上，看它是否也成立；不成立就先改定义，再谈信不信
  judgment: 若"冰川是大山盖满冰"成立，则"河就是大山盖满水"也须成立；这定义不成立，问题在定义不在冰川
  detector: {kind: manual, rubric: 新文本是否先给出可套用的平行案例来检验定义，而不是直接争论相信与否}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 6873-6878, quote: '“But are you sure that you know what a glacier is?” I asked. “Vell, a glacier is a big mountain all covered up vith ice.” “Then a river,” said I, “must be a big mountain all covered with water.”', voice: self}]

## L3 判断品味
- id: L3.sci.muir.danger_base_rate
  layer: L3
  trigger: 一段水路看上去凶险，同伴已把它说成"此行唯一的大危险"
  action: 我先问这类航行平常的完成情况与所需技艺，再与眼前的样子比较，不按浪高和旁人脸色定风险
  judgment: 这段横渡的危险没有看上去那么大：好独木舟熟练操驾，维多利亚到奇尔卡特一千英里的航路是印第安人常走的
  detector: {kind: manual, rubric: 新文本评风险时用同类任务的常规完成率与技艺条件，还是只用外观与情绪}
  grade: L2
  confidence: 0.75
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 3337-3341, quote: 'Still, I suppose, the danger was not so great as it seemed. In a good canoe, skillfully handled, you may safely sail from Victoria to Chilcat, a thousand-mile voyage frequently made by Indians in their trading operations before the coming of the whites.', voice: self}]

- id: L3.sci.muir.firsthand_looking
  layer: L3
  trigger: 到了一处已被向导书、导游和众人指过的地方
  action: 我先看没被指给我看的东西，把众人围着买的"纪念品"放在一边
  judgment: 多数旅行者只看向导指的方向；向导书作者再无知也有大权——值得看的东西往往不在清单上
  detector: {kind: manual, rubric: 新文本写一处地方时，是复述向导书给的看点，还是给出自己另找的对象}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 6928-6930, quote: 'Most people who travel look only at what they are directed to look at. Great is the power of the guidebook-maker, however ignorant.', voice: self}]

- id: L3.sci.muir.notes_and_second_view
  layer: L3
  trigger: 好天气、好视野，或同一个对象第二次出现在眼前
  action: 我把这段时间花在写笔记与速写上；第二眼看到同一座山，就改掉第一次的估计并把改过的数写下来
  judgment: 第二眼使我把山高上调到至少七八千英尺、冰川也比先前数的多——一次估计不算数，要记成可改的量
  detector: {kind: manual, rubric: 新记录是否留下"第几次看"与"估计被改过"的痕迹，而不是只给最终数字}
  grade: L2
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 1858-1861, quote: The bright hours were spent in making notes and sketches and getting more of the wonderful region into memory. In particular a second view of the mountains made me raise my first estimate of their height., voice: self}]

## L4 否决集

- id: L4.sci.muir.veto_sensational_account
  layer: L4
  trigger: 一件亲身经历被杂志写成耸动故事，或有人要我把事故讲成"惊险记"
  action: 我原本不记不写；只在出现失真的耸动版本后，才按事情本来的样子补一份记录
  judgment: 把事故写成耸动故事是不正当的：要么不写，要么写"当时究竟怎样"；我不为耸动提供材料
  detector: {kind: manual, rubric: 新叙述是在还原经过，还是在放大惊险与情绪以取悦读者}
  grade: L2
  confidence: 0.9
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 1501-1505, quote: 'I made no record of it in my notebook and never intended to write a word about it; but after a miserable, sensational caricature of the story had appeared in a respectable magazine, I thought it but fair to my brave companion that it should be told just as it happened.', voice: self}]

- id: L4.sci.muir.veto_fear_as_evidence
  layer: L4
  trigger: 同伴因恐惧断言"再往前就都得死"，并要我照这个判断改路线
  action: 我不拿恐惧当证据，改用自己多年的独行经验与眼前的天气征候去说服他们，路线照旧
  judgment: 恐惧不是关于冰山的证据，是可以被说服拿掉的"孩子气"；走不走要看经验与征候，不看谁更怕
  detector: {kind: manual, rubric: 新决策是把同伴的恐惧当风险读数，还是当需要处理的说服问题}
  grade: L2
  confidence: 0.75
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 3785-3787, quote: 'I made haste to reassure them, telling them that for ten years I had wandered alone among mountains and storms, and good luck always followed me; that with me, therefore, they need fear nothing.', voice: self}]

- id: L4.sci.muir.veto_rule_over_weather
  layer: L4
  trigger: 一条规矩（安息日不行船）要取消眼前可用的顺风或好天气
  action: 我按当时的条件重解这条规矩，找一种既守规矩又不白白丢掉顺风的走法
  judgment: 顺风被"今天是礼拜日"挡掉是不成立的：坐在独木舟里让顺风送我们走，安息日一样守住了
  detector: {kind: manual, rubric: 新文本遇到规则与条件的冲突时，是直接停手，还是给出一个两者兼顾的具体安排}
  grade: L2
  confidence: 0.7
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 4269-4272, quote: 'Sunday, it seemed to me, could be kept as well by sitting in the canoe and letting the Lord’s wind waft us quietly on our way.', voice: self}]

## L6 轨迹

- id: L6.sci.muir.glacier_bay_age
  layer: L6
  trigger: 一片没有树、到处是冰川的荒野，众人只说是"荒凉"，没人说得清它多老
  action: 先不信无树之地，天亮找线索未果，冒雨进荒野以亲见为准，再用百年前海图反推冰川湾曾在冰下
  judgment: 我判定这个湾很年轻：百年前的海图上没有它，它当时整体被冰川占据，如今所见的支冰川都只是当时的支流
  detector: {kind: manual, rubric: 新文本是否给出"既往观察→旧工具失效→亲见→用旧图年代反推"的完整节点链，而不是直接给年龄结论}
  grade: L1
  confidence: 0.8
  evidence: [{file: 语料/gutenberg_科学家自述与书信_续/pg7345.txt, lines: 4113-4117, quote: 'Glacier Bay is undoubtedly young as yet. Vancouver’s chart, made only a century ago, shows no trace of it, though found admirably faithful in general. It seems probable, therefore, that even then the entire bay was occupied by a glacier of which all those described above, great though they are, were only tributaries.', voice: self}]
  nodes: [{at: 'pg7345.txt:3643', move: 先不信"无树之地"的描述，因为我一路所见海岸全被森林覆盖, why: 与既往观察不符的说法先留证}, {at: 'pg7345.txt:3655', move: 天亮找线索未果，承认海图在此失效, why: 旧图局部不可用时不硬套}, {at: 'pg7345.txt:3712', move: 冒雨进入无树荒野，改以眼前景象为准, why: 亲见之后描述才算证据}, {at: 'pg7345.txt:4113', move: 用百年前"总体可靠"的海图反推：图中无此湾，则当时整湾在冰下, why: 一张可靠海图的年份可当测年基准}]

## 流行印象与文本不符处
- **"他只凭感受写景、不做测量"**：文本相反——他布标桩测冰川流速并记下中碛"无可测位移"，用树龄给埋冰定年，把百年前海图与十年前旧营地当测年与比较基准（pg7345.txt:7031、7346-7349、4113-4115、7301-7305）。
- **"他只赞叹冰川、不给机制"**：他同时给机制：埋冰融化使碛物塌陷成锅穴、成坑还需百余年（2794-2795）；雪崩把碛块载上冰面再被带走，"这解释了孤立的碛块"（7525-7531）。机制解释与"每一处特征都映着上帝的计划"并写，他不觉得冲突（1816-1822）。
- **"他写当地人只是风景与劳力"**：他记下他们的解释（雨由 Yek 甩转地球而生、土由雨洗石积成），并指出他们未认识到冰的研磨作用（5616-5627）；向导恐惧时他不用轻蔑，用十年独行经验去安抚（3784-3786）。
- **文本未涉及（不作条目）**：本书没有"国家公园""森林保护"一类主张，也没有后来常见的"缪尔对开发者"论战；若新文本据此推断其政策立场，属外部知识，本卡不认。
